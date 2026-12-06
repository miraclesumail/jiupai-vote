import type { Request, Response } from 'express';
import { getDb } from '../db/mongo.js';

type UserDoc = {
  name: string;
  password: string;
  passwordAny?: boolean;
};

function matchPassword(user: UserDoc, password: string): boolean {
  if (!password) return false;
  if (user.passwordAny) return true;
  return user.password === password;
}

/** POST /api/login  { name, password } */
export async function loginHandler(req: Request, res: Response) {
  try {
    const name = String(req.body?.name || '').trim();
    const password = String(req.body?.password || '');

    if (!name || !password) {
      res.status(400).json({ code: 1, message: '请填写用户名和密码' });
      return;
    }

    const db = await getDb();
    const user = (await db.collection('users').findOne({ name })) as UserDoc | null;
    if (!user || !matchPassword(user, password)) {
      res.status(401).json({ code: 1, message: '用户名或密码错误' });
      return;
    }

    res.json({
      code: 0,
      data: { name: user.name },
      message: '登录成功',
    });
  } catch (err) {
    console.error('[api/login]', err);
    res.status(500).json({
      code: 1,
      message: err instanceof Error ? err.message : '登录失败',
    });
  }
}
