import { MatchScore } from '@stocksync/shared-types';

// Weights from spec: Urgency×0.30 + Proximity×0.25 + Margin×0.20 + Demand×0.15 + Relationship×0.10
const WEIGHTS = {
  urgency: 0.30,
  proximity: 0.25,
  profitMargin: 0.20,
  demandConfidence: 0.15,
  relationshipScore: 0.10,
};

interface ScoringInput {
  daysToExpiry: number;
  expiryThresholdDays: number;  // typically 90
  distanceKm: number;
  sellingPrice: number;
  transferCost: number;         // logistics cost
  demandConfidence: number;     // 0–1, from ML engine (or rule-based fallback)
  pastSuccessfulTransactions: number; // count
  maxTransactionsForFullScore: number; // normalisation ceiling (e.g. 50)
}

export function computeMatchScore(input: ScoringInput): MatchScore {
  const urgency = Math.max(
    0,
    1 - input.daysToExpiry / input.expiryThresholdDays
  );

  const proximity = 1 / (input.distanceKm + 1);

  const profitMargin =
    input.sellingPrice > 0
      ? (input.sellingPrice - input.transferCost) / input.sellingPrice
      : 0;

  const demandConfidence = Math.min(1, Math.max(0, input.demandConfidence));

  const relationshipScore = Math.min(
    1,
    input.pastSuccessfulTransactions / input.maxTransactionsForFullScore
  );

  const total =
    urgency * WEIGHTS.urgency +
    proximity * WEIGHTS.proximity +
    profitMargin * WEIGHTS.profitMargin +
    demandConfidence * WEIGHTS.demandConfidence +
    relationshipScore * WEIGHTS.relationshipScore;

  return {
    urgency,
    proximity,
    profitMargin,
    demandConfidence,
    relationshipScore,
    total: Math.min(1, total),
  };
}
