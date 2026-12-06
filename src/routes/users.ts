import type { Request, Response } from 'express';
import { getDb } from '../db/mongo.js';

/** GET /api/users — 从 MongoDB users 读取（不含密码） */
export async function usersHandler(_req: Request, res: Response) {
  try {
    const db = await getDb();
    const users = await db
      .collection('users')
      .find({})
      .project({ _id: 0, name: 1 })
      .sort({ name: 1 })
      .toArray();

    res.json({
      code: 0,
      data: users,
      total: users.length,
    });
  } catch (err) {
    console.error('[api/users]', err);
    res.status(500).json({
      code: 1,
      message: err instanceof Error ? err.message : '获取用户失败',
    });
  }
}
