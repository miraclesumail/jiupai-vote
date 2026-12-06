import type { Request, Response } from 'express';
import { getDb } from '../db/mongo.js';

type UserDoc = {
  name: string;
  password: string;
  passwordAny?: boolean;
};

const OPTION_KEYS = new Set(['A', 'B', 'C', 'D']);

function matchPassword(user: UserDoc, password: string): boolean {
  if (!password) return false;
  if (user.passwordAny) return true;
  return user.password === password;
}

/** POST /api/vote  { name, password, option }  一人仅一票，不可改投 */
export async function voteHandler(req: Request, res: Response) {
  try {
    const name = String(req.body?.name || '').trim();
    const password = String(req.body?.password || '');
    const option = String(req.body?.option || '')
      .trim()
      .toUpperCase();

    if (!name || !password) {
      res.status(400).json({ code: 1, message: '请先登录（需要用户名和密码）' });
      return;
    }
    if (!OPTION_KEYS.has(option)) {
      res.status(400).json({ code: 1, message: '选项无效，请选择 A/B/C/D' });
      return;
    }

    const db = await getDb();
    const user = (await db.collection('users').findOne({ name })) as UserDoc | null;
    if (!user || !matchPassword(user, password)) {
      res.status(401).json({ code: 1, message: '用户名或密码错误' });
      return;
    }

    const existing = await db.collection('vote').findOne({ name });
    if (existing) {
      res.status(409).json({
        code: 1,
        message: '你已经投过票了，不能重复投票',
        data: {
          name: existing.name,
          option: existing.option,
          votedAt: existing.votedAt,
        },
      });
      return;
    }

    const now = new Date();
    await db.collection('vote').insertOne({
      name,
      option,
      votedAt: now,
      createdAt: now,
    });

    res.json({
      code: 0,
      message: '投票成功',
      data: { name, option, votedAt: now.toISOString() },
    });
  } catch (err: unknown) {
    // 唯一索引冲突（并发重复投）
    if (err && typeof err === 'object' && 'code' in err && (err as { code: number }).code === 11000) {
      res.status(409).json({ code: 1, message: '你已经投过票了，不能重复投票' });
      return;
    }
    console.error('[api/vote]', err);
    res.status(500).json({
      code: 1,
      message: err instanceof Error ? err.message : '投票失败',
    });
  }
}

/** GET /api/vote/results — 各选项票数 + 明细 */
export async function voteResultsHandler(_req: Request, res: Response) {
  try {
    const db = await getDb();
    const votes = await db
      .collection('vote')
      .find({})
      .project({ _id: 0, name: 1, option: 1, votedAt: 1 })
      .sort({ votedAt: -1 })
      .toArray();

    const summary: Record<string, number> = { A: 0, B: 0, C: 0, D: 0 };
    for (const v of votes) {
      const key = String(v.option || '');
      if (key in summary) summary[key] += 1;
    }

    res.json({
      code: 0,
      data: {
        summary,
        total: votes.length,
        records: votes,
      },
    });
  } catch (err) {
    console.error('[api/vote/results]', err);
    res.status(500).json({
      code: 1,
      message: err instanceof Error ? err.message : '获取结果失败',
    });
  }
}

/** GET /api/vote/me?name=xxx — 查某人是否已投 */
export async function myVoteHandler(req: Request, res: Response) {
  try {
    const name = String(req.query.name || '').trim();
    if (!name) {
      res.status(400).json({ code: 1, message: '缺少 name' });
      return;
    }
    const db = await getDb();
    const record = await db.collection('vote').findOne(
      { name },
      { projection: { _id: 0, name: 1, option: 1, votedAt: 1 } },
    );
    res.json({ code: 0, data: record });
  } catch (err) {
    console.error('[api/vote/me]', err);
    res.status(500).json({
      code: 1,
      message: err instanceof Error ? err.message : '查询失败',
    });
  }
}
