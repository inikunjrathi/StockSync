CREATE TYPE match_status AS ENUM ('PENDING', 'ACCEPTED', 'REJECTED', 'EXPIRED');
CREATE TYPE bundle_status AS ENUM ('PENDING', 'ACCEPTED_ALL', 'PARTIAL', 'REJECTED');

CREATE TABLE matches (
  id                  UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id           UUID NOT NULL REFERENCES distributors(id),
  buyer_id            UUID NOT NULL REFERENCES distributors(id),
  inventory_item_id   UUID NOT NULL REFERENCES inventory_items(id),
  quantity            INTEGER NOT NULL,
  transfer_price      NUMERIC(10,2) NOT NULL,
  estimated_savings   NUMERIC(12,2) NOT NULL,
  distance_km         NUMERIC(8,2) NOT NULL,
  score_urgency       NUMERIC(4,3) NOT NULL,
  score_proximity     NUMERIC(4,3) NOT NULL,
  score_margin        NUMERIC(4,3) NOT NULL,
  score_demand        NUMERIC(4,3) NOT NULL,
  score_relationship  NUMERIC(4,3) NOT NULL,
  score_total         NUMERIC(4,3) NOT NULL,
  status              match_status NOT NULL DEFAULT 'PENDING',
  bundle_id           UUID,               -- null if standalone match
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE split_transfer_bundles (
  id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  seller_id             UUID NOT NULL REFERENCES distributors(id),
  inventory_item_id     UUID NOT NULL REFERENCES inventory_items(id),
  total_quantity        INTEGER NOT NULL,
  total_savings         NUMERIC(12,2) NOT NULL,
  total_recovered_value NUMERIC(12,2) NOT NULL,
  auto_accept_eligible  BOOLEAN NOT NULL DEFAULT FALSE,
  status                bundle_status NOT NULL DEFAULT 'PENDING',
  created_at            TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE matches ADD CONSTRAINT fk_matches_bundle
  FOREIGN KEY (bundle_id) REFERENCES split_transfer_bundles(id);

CREATE INDEX idx_matches_seller ON matches(seller_id);
CREATE INDEX idx_matches_buyer ON matches(buyer_id);
CREATE INDEX idx_matches_status ON matches(status);
CREATE INDEX idx_matches_score ON matches(score_total DESC);
