CREATE TYPE shipment_status AS ENUM ('PENDING', 'BOOKED', 'IN_TRANSIT', 'DELIVERED', 'FAILED');
CREATE TYPE logistics_provider AS ENUM ('DELHIVERY', 'PORTER', 'SHADOWFAX', 'MOCK');
CREATE TYPE document_type AS ENUM ('CHALLAN', 'INVOICE', 'EWAY_BILL', 'POD');

CREATE TABLE shipments (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  match_id            UUID NOT NULL REFERENCES matches(id),
  seller_id           UUID NOT NULL REFERENCES distributors(id),
  buyer_id            UUID NOT NULL REFERENCES distributors(id),
  status              shipment_status NOT NULL DEFAULT 'PENDING',
  provider            logistics_provider NOT NULL DEFAULT 'MOCK',
  tracking_id         TEXT,
  destination_city    TEXT NOT NULL,
  distance_km         NUMERIC(8,2) NOT NULL,
  estimated_cost      NUMERIC(10,2) NOT NULL,
  actual_cost         NUMERIC(10,2),
  estimated_delivery  DATE NOT NULL,
  actual_delivery     DATE,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE shipment_documents (
  id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  shipment_id  UUID NOT NULL REFERENCES shipments(id) ON DELETE CASCADE,
  type         document_type NOT NULL,
  url          TEXT NOT NULL,
  generated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE consolidation_suggestions (
  id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id         UUID NOT NULL REFERENCES distributors(id),
  destination_city  TEXT NOT NULL,
  individual_cost   NUMERIC(10,2) NOT NULL,
  consolidated_cost NUMERIC(10,2) NOT NULL,
  savings           NUMERIC(10,2) NOT NULL,
  savings_percent   INTEGER NOT NULL,
  deadline          TIMESTAMPTZ NOT NULL,
  status            TEXT NOT NULL DEFAULT 'PENDING',
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE consolidation_shipments (
  suggestion_id UUID REFERENCES consolidation_suggestions(id) ON DELETE CASCADE,
  shipment_id   UUID REFERENCES shipments(id) ON DELETE CASCADE,
  PRIMARY KEY (suggestion_id, shipment_id)
);

CREATE INDEX idx_shipments_seller ON shipments(seller_id);
CREATE INDEX idx_shipments_buyer ON shipments(buyer_id);
CREATE INDEX idx_shipments_city ON shipments(destination_city);
CREATE INDEX idx_shipments_status ON shipments(status);
