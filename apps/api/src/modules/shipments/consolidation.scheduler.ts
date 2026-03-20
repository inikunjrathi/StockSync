import { ConsolidationSuggestion, Shipment } from '@stocksync/shared-types';

const CONSOLIDATION_WINDOW_DAYS = 3;
const MOCK_RATE_PER_KM = 12;        // ₹/km — replaced by real 3PL API in Phase 2
const CONSOLIDATION_DISCOUNT = 0.4; // 40% savings on consolidated rate

interface PendingShipmentWithCity extends Shipment {
  destinationCity: string;
  distanceKm: number;
}

/**
 * Clusters a seller's pending accepted shipments by destination city + date window.
 * Returns consolidation suggestions where batching saves money.
 *
 * Phase 2: replace mock rate calc with Delhivery/Porter rate API call.
 */
export function buildConsolidationSuggestions(
  sellerId: string,
  pendingShipments: PendingShipmentWithCity[],
  deadlineHoursFromNow = 24
): ConsolidationSuggestion[] {
  // Group by destination city
  const cityGroups = new Map<string, PendingShipmentWithCity[]>();

  for (const shipment of pendingShipments) {
    const key = shipment.destinationCity.toLowerCase().trim();
    if (!cityGroups.has(key)) cityGroups.set(key, []);
    cityGroups.get(key)!.push(shipment);
  }

  const suggestions: ConsolidationSuggestion[] = [];

  for (const [city, shipments] of cityGroups) {
    if (shipments.length < 2) continue; // only suggest if batching 2+

    const totalDistanceKm = Math.max(...shipments.map((s) => s.distanceKm));
    const individualCost = shipments.reduce(
      (sum, s) => sum + (s.estimatedCost || totalDistanceKm * MOCK_RATE_PER_KM),
      0
    );
    const consolidatedCost = individualCost * (1 - CONSOLIDATION_DISCOUNT);
    const savings = individualCost - consolidatedCost;

    if (savings <= 0) continue;

    const deadline = new Date();
    deadline.setHours(deadline.getHours() + deadlineHoursFromNow);

    suggestions.push({
      id: `consol_${sellerId}_${city}_${Date.now()}`,
      sellerId,
      shipmentIds: shipments.map((s) => s.id),
      destinationCity: city,
      individualCost: Math.round(individualCost),
      consolidatedCost: Math.round(consolidatedCost),
      savings: Math.round(savings),
      savingsPercent: Math.round(CONSOLIDATION_DISCOUNT * 100),
      deadline: deadline.toISOString(),
      status: 'PENDING',
      createdAt: new Date().toISOString(),
    });
  }

  return suggestions;
}
