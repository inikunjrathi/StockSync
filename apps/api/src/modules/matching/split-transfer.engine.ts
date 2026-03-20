import { BundleLeg, Match } from '@stocksync/shared-types';

/**
 * Greedy bin-packing: given a ranked list of buyer matches and a total
 * excess quantity, allocate units top-down until the lot is fully cleared.
 *
 * Returns the bundle legs (each representing one seller→buyer transfer).
 */
export function buildSplitTransferBundle(
  rankedMatches: Match[],
  totalExcessQuantity: number
): BundleLeg[] {
  const legs: BundleLeg[] = [];
  let remaining = totalExcessQuantity;

  for (const match of rankedMatches) {
    if (remaining <= 0) break;

    const allocated = Math.min(match.quantity, remaining);
    remaining -= allocated;

    legs.push({
      matchId: match.id,
      buyerId: match.buyerId,
      buyerName: '',      // populated by matching.service from distributor lookup
      buyerCity: '',
      buyerRating: 0,
      quantity: allocated,
      transferPrice: match.transferPrice,
      estimatedSavings: (allocated / match.quantity) * match.estimatedSavings,
      score: match.score.total,
      status: 'PENDING',
    });
  }

  return legs;
}

/**
 * Check if the bundle fully clears the excess lot.
 */
export function isBundleComplete(legs: BundleLeg[], totalQuantity: number): boolean {
  const allocated = legs.reduce((sum, leg) => sum + leg.quantity, 0);
  return allocated >= totalQuantity;
}
