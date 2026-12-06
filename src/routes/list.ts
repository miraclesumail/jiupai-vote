import type { Request, Response } from 'express';

const MOCK_LIST = [
  { id: 1, title: '第一项', desc: '写死的列表数据 A' },
  { id: 2, title: '第二项', desc: '写死的列表数据 B' },
  { id: 3, title: '第三项', desc: '写死的列表数据 C' },
];

export function listHandler(_req: Request, res: Response) {
  res.json({
    code: 0,
    data: MOCK_LIST,
    total: MOCK_LIST.length,
  });
}
