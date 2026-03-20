export type RuleType =
  | 'COUNTERPARTY_RATING_FLOOR'      // never transact below X stars
  | 'SHELF_LIFE_MINIMUM_DAYS'        // only accept stock with >= X days left
  | 'SAVINGS_THRESHOLD_AUTO_ACCEPT'  // auto-accept if saving >= ₹X
  | 'CATEGORY_WHITELIST'             // only these categories
  | 'CATEGORY_BLACKLIST'             // never these categories
  | 'GEOGRAPHY_RESTRICTION'          // only within these states/cities
  | 'MOQ_FLOOR'                      // minimum transfer quantity per SKU
  | 'CREDIT_EXPOSURE_CAP';           // max outstanding INR with one counterparty

export interface Rule {
  id: string;
  distributorId: string;
  type: RuleType;
  value: number | string | string[];
  label: string;       // human-readable description for UI
  enabled: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface RuleEvaluationResult {
  passed: boolean;
  failedRules: Array<{ rule: Rule; reason: string }>;
  passedRules: Rule[];
}
