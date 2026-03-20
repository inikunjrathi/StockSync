export type MatchStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED';
export type BundleStatus = 'PENDING' | 'ACCEPTED_ALL' | 'PARTIAL' | 'REJECTED';

export interface MatchScore {
  urgency: number;           // 0–1
  proximity: number;         // 0–1
  profitMargin: number;      // 0–1
  demandConfidence: number;  // 0–1 (ML model output)
  relationshipScore: number; // 0–1
  total: number;             // weighted sum using formula from spec
}

// Single match between one seller and one buyer
export interface Match {
  id: string;
  sellerId: string;
  buyerId: string;
  inventoryItemId: string;
  quantity: number;
  transferPrice: number;
  estimatedSavings: number;  // INR recovered vs. expiry scenario
  distanceKm: number;
  score: MatchScore;
  status: MatchStatus;
  createdAt: string;
}

// One seller → multiple buyers, presented as a single decision
export interface SplitTransferBundle {
  id: string;
  sellerId: string;
  inventoryItemId: string;
  totalQuantity: number;
  legs: BundleLeg[];
  totalEstimatedSavings: number;
  totalRecoveredValue: number;
  status: BundleStatus;
  autoAcceptEligible: boolean;  // true if all legs pass seller's Rule Engine
  createdAt: string;
}

export interface BundleLeg {
  matchId: string;
  buyerId: string;
  buyerName: string;
  buyerCity: string;
  buyerRating: number;
  quantity: number;
  transferPrice: number;
  estimatedSavings: number;
  score: number;
  status: MatchStatus;
}
