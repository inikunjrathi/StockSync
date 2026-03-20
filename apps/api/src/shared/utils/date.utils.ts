import { ExpiryBandColor } from '@stocksync/shared-types';

export function daysUntilExpiry(expiryDate: string): number {
  const now = new Date();
  const expiry = new Date(expiryDate);
  const diffMs = expiry.getTime() - now.getTime();
  return Math.floor(diffMs / (1000 * 60 * 60 * 24));
}

export function urgencyScore(daysToExpiry: number, thresholdDays = 90): number {
  return Math.max(0, 1 - daysToExpiry / thresholdDays);
}

export function expiryBand(daysToExpiry: number): ExpiryBandColor {
  if (daysToExpiry <= 0) return 'RED';
  if (daysToExpiry <= 30) return 'RED';
  if (daysToExpiry <= 60) return 'ORANGE';
  if (daysToExpiry <= 90) return 'YELLOW';
  return 'GREEN';
}
