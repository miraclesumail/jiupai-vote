import type { Request, Response } from 'express';
import { getDb } from '../db/mongo.js';

export async function studentsHandler(_req: Request, res: Response) {
  try {
    const db = await getDb();
    const students = await db.collection('students').find({}).toArray();
    res.json({
      code: 0,
      data: students,
      total: students.length,
    });
  } catch (err) {
    console.error('[api/students]', err);
    res.status(500).json({
      code: 1,
      message: err instanceof Error ? err.message : 'failed to load students',
    });
  }
}
