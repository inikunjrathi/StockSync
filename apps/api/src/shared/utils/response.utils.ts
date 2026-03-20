import { Response } from 'express';
import { ApiResponse } from '@stocksync/shared-types';

export function sendSuccess<T>(res: Response, data: T, statusCode = 200): void {
  const body: ApiResponse<T> = { success: true, data };
  res.status(statusCode).json(body);
}

export function sendPaginated<T>(
  res: Response,
  data: T[],
  meta: { page: number; limit: number; total: number }
): void {
  const body: ApiResponse<T[]> = {
    success: true,
    data,
    meta: { ...meta, hasNext: meta.page * meta.limit < meta.total },
  };
  res.json(body);
}
