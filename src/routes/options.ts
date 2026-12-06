import type { Request, Response } from 'express';
import { getDb } from '../db/mongo.js';

/** GET /api/options — 四个发薪时间选项 */
export async function optionsHandler(_req: Request, res: Response) {
  try {
    const db = await getDb();
    const options = await db
      .collection('options')
      .find({})
      .project({ _id: 0, key: 1, label: 1, range: 1 })
      .sort({ key: 1 })
      .toArray();

    res.json({ code: 0, data: options, total: options.length });
  } catch (err) {
    console.error('[api/options]', err);
    res.status(500).json({
      code: 1,
      message: err instanceof Error ? err.message : '获取选项失败',
    });
  }
}
