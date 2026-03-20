export interface DistributorAnalytics {
  distributorId: string;
  period: 'WEEK' | 'MONTH' | 'QUARTER' | 'YEAR';
  totalTransfers: number;
  totalValueRecovered: number;      // INR saved vs. expiry
  totalInventorySaved: number;      // units
  totalLogisticsSaved: number;      // INR via consolidation
  co2Avoided: number;               // kg CO2
  expiredInventoryValue: number;    // INR — what still expired (for comparison)
  stockoutReductionPercent: number;
  averageTransferTime: number;      // hours
  bundleAcceptanceRate: number;     // 0–1
  consolidationAcceptanceRate: number;
}

export interface PlatformAnalytics {
  gmv: number;                      // Gross Merchandise Value INR
  totalDistributors: number;
  activeDistributors: number;
  totalTransfers: number;
  totalWastePrevented: number;      // kg
  totalCo2Avoided: number;          // kg
  revenueTransactionFees: number;
  revenueSubscriptions: number;
  revenueConsolidationFees: number;
}
