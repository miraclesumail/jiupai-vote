import type { Request, Response } from 'express';

const MOCK_USERS = [
  { id: 1, name: 'Alice', role: 'admin' },
  { id: 2, name: 'Bob', role: 'editor' },
  { id: 3, name: 'Carol', role: 'viewer' },
];

export function usersHandler(_req: Request, res: Response) {
  res.json({
    code: 0,
    data: MOCK_USERS,
    total: MOCK_USERS.length,
  });
}
