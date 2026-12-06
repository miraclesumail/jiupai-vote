import type { Request, Response } from 'express';

export function healthHandler(_req: Request, res: Response) {
  res.json({
    ok: true,
    status: 'healthy',
    service: 'render-demo-api',
    timestamp: new Date().toISOString(),
  });
}
