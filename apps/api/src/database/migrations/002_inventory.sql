CREATE TYPE product_category AS ENUM (
  'FMCG_FOOD', 'FMCG_BEVERAGE', 'FMCG_PERSONAL_CARE',
  'PHARMA', 'ELECTRONICS', 'AUTO', 'FASHION'
);

CREATE TYPE inventory_status AS ENUM ('NORMAL', 'EXCESS', 'SHORTAGE', 'CRITICAL');

CREATE TABLE skus (
  id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name        TEXT NOT NULL,
  brand       TEXT NOT NULL,
  category    product_category NOT NULL,
  barcode     TEXT UNIQUE,
  mrp         NUMERIC(10,2) NOT NULL,
  unit        TEXT NOT NULL,
  image_url   TEXT,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE inventory_items (
  id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  distributor_id   UUID NOT NULL REFERENCES distributors(id) ON DELETE CASCADE,
  sku_id           UUID NOT NULL REFERENCES skus(id),
  quantity         INTEGER NOT NULL CHECK (quantity >= 0),
  transfer_price   NUMERIC(10,2) NOT NULL,
  expiry_date      DATE NOT NULL,
  manufacture_date DATE NOT NULL,
  batch_number     TEXT NOT NULL,
  status           inventory_status NOT NULL DEFAULT 'NORMAL',
  urgency_score    NUMERIC(4,3) NOT NULL DEFAULT 0.000 CHECK (urgency_score BETWEEN 0 AND 1),
  sales_velocity   NUMERIC(8,2) NOT NULL DEFAULT 0.00,  -- units/week
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_inventory_distributor ON inventory_items(distributor_id);
CREATE INDEX idx_inventory_expiry ON inventory_items(expiry_date);
CREATE INDEX idx_inventory_status ON inventory_items(status);
CREATE INDEX idx_inventory_sku ON inventory_items(sku_id);
