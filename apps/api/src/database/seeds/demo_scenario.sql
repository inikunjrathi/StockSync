-- ─── DEMO SEED: Pune→Mumbai+Nashik scenario from spec ──────────────────────
-- Distributor A (Pune) has excess Parle-G expiring in 15 days.
-- Distributor B (Mumbai) needs 300 units. Rating 4.2.
-- Distributor C (Nashik) needs 200 units. Rating 4.5.
-- Expected: Split-Transfer Bundle + Consolidation Scheduler demo.

-- Clean slate for demo
TRUNCATE ratings, payments, consolidation_shipments, consolidation_suggestions,
         shipment_documents, shipments, split_transfer_bundles, matches,
         distributor_rules, inventory_items, skus, distributors
CASCADE;

-- ─── Distributors ────────────────────────────────────────────────────────────
INSERT INTO distributors
  (id, name, owner_name, email, phone, gstin,
   address_line1, city, state, pincode,
   location, tier, rating, total_transactions, plan_type, credit_limit, password_hash)
VALUES
  -- Distributor A — SELLER (Pune, Kothrud)
  ('11111111-1111-1111-1111-111111111111',
   'Rajesh Traders', 'Rajesh Sharma',
   'rajesh@rajeshtraders.in', '+919876543210', '27AABCR1234A1Z5',
   'Shop 12, Paud Road', 'Pune', 'Maharashtra', '411038',
   ST_SetSRID(ST_MakePoint(73.8077, 18.5074), 4326),
   'TIER1', 4.3, 47, 'PRO', 200000.00, '$2b$10$placeholder_hash_A'),

  -- Distributor B — BUYER (Mumbai, Andheri West)
  ('22222222-2222-2222-2222-222222222222',
   'Mumbai Fast Distributors', 'Priya Mehta',
   'priya@mumbaifast.in', '+919821012345', '27AACMF5678B1Z2',
   'Unit 5, Andheri Industrial Estate', 'Mumbai', 'Maharashtra', '400058',
   ST_SetSRID(ST_MakePoint(72.8697, 19.1136), 4326),
   'TIER1', 4.2, 61, 'PRO', 200000.00, '$2b$10$placeholder_hash_B'),

  -- Distributor C — BUYER (Nashik)
  ('33333333-3333-3333-3333-333333333333',
   'Nashik Wholesale Hub', 'Vikram Patil',
   'vikram@nashikwholesale.in', '+919765432109', '27AABNW9012C1Z8',
   'Near Satpur MIDC, Nashik', 'Nashik', 'Maharashtra', '422007',
   ST_SetSRID(ST_MakePoint(73.7898, 19.9975), 4326),
   'TIER2', 4.5, 33, 'PRO', 200000.00, '$2b$10$placeholder_hash_C');

-- ─── SKU ─────────────────────────────────────────────────────────────────────
INSERT INTO skus (id, name, brand, category, barcode, mrp, unit)
VALUES (
  'sku-parleg-500-001',
  'Parle-G Gold Biscuits', 'Parle', 'FMCG_FOOD',
  '8901719110039', 100.00, '500g'
);

-- ─── Inventory (Distributor A excess) ────────────────────────────────────────
INSERT INTO inventory_items
  (id, distributor_id, sku_id, quantity, transfer_price,
   expiry_date, manufacture_date, batch_number,
   status, urgency_score, sales_velocity)
VALUES (
  'inv-001-parleg-excess',
  '11111111-1111-1111-1111-111111111111',
  'sku-parleg-500-001',
  500, 80.00,
  (CURRENT_DATE + INTERVAL '15 days')::DATE,
  (CURRENT_DATE - INTERVAL '75 days')::DATE,
  'BATCH-2024-PG-001',
  'EXCESS', 0.833, 20.0   -- urgency = 1 - 15/90 ≈ 0.833
);

-- ─── Inventory (Distributor B shortage) ──────────────────────────────────────
INSERT INTO inventory_items
  (id, distributor_id, sku_id, quantity, transfer_price,
   expiry_date, manufacture_date, batch_number,
   status, urgency_score, sales_velocity)
VALUES (
  'inv-002-parleg-shortage',
  '22222222-2222-2222-2222-222222222222',
  'sku-parleg-500-001',
  50, 100.00,   -- wants to buy at MRP
  (CURRENT_DATE + INTERVAL '120 days')::DATE,
  CURRENT_DATE::DATE,
  'N/A',
  'SHORTAGE', 0.00, 80.0  -- 80 units/week demand velocity
);

-- ─── Rules for Distributor A (seller) ────────────────────────────────────────
INSERT INTO distributor_rules (distributor_id, type, value, label, enabled)
VALUES
  ('11111111-1111-1111-1111-111111111111',
   'COUNTERPARTY_RATING_FLOOR', '4.0',
   'Only transact with buyers rated ≥ 4.0 stars', TRUE),
  ('11111111-1111-1111-1111-111111111111',
   'SAVINGS_THRESHOLD_AUTO_ACCEPT', '8000',
   'Auto-accept matches saving ≥ ₹8,000', TRUE),
  ('11111111-1111-1111-1111-111111111111',
   'GEOGRAPHY_RESTRICTION', '["Maharashtra"]',
   'Only within Maharashtra', TRUE);
