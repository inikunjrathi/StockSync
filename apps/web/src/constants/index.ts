// Expiry urgency thresholds (days)
export const EXPIRY_BANDS = {
  RED: 30,
  ORANGE: 60,
  YELLOW: 90,
} as const;

// Matching score weights (must sum to 1.0)
export const SCORE_WEIGHTS = {
  urgency: 0.30,
  proximity: 0.25,
  profitMargin: 0.20,
  demandConfidence: 0.15,
  relationshipScore: 0.10,
} as const;

// Platform fees
export const COMMISSION_RATE = 0.025;           // 2.5%
export const CONSOLIDATION_FEE = 50;             // ₹50 per manifest
export const PRO_PLAN_MONTHLY = 5000;            // ₹5,000/month

export const RULE_TYPE_LABELS: Record<string, string> = {
  COUNTERPARTY_RATING_FLOOR: 'Minimum Buyer Rating',
  SHELF_LIFE_MINIMUM_DAYS: 'Minimum Shelf Life (days)',
  SAVINGS_THRESHOLD_AUTO_ACCEPT: 'Auto-Accept Savings Threshold (₹)',
  CATEGORY_WHITELIST: 'Allowed Categories',
  CATEGORY_BLACKLIST: 'Blocked Categories',
  GEOGRAPHY_RESTRICTION: 'Geography Limit',
  MOQ_FLOOR: 'Minimum Transfer Quantity (units)',
  CREDIT_EXPOSURE_CAP: 'Max Credit per Buyer (₹)',
};
