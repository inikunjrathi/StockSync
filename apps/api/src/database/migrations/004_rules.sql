CREATE TYPE rule_type AS ENUM (
  'COUNTERPARTY_RATING_FLOOR',
  'SHELF_LIFE_MINIMUM_DAYS',
  'SAVINGS_THRESHOLD_AUTO_ACCEPT',
  'CATEGORY_WHITELIST',
  'CATEGORY_BLACKLIST',
  'GEOGRAPHY_RESTRICTION',
  'MOQ_FLOOR',
  'CREDIT_EXPOSURE_CAP'
);

CREATE TABLE distributor_rules (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  distributor_id UUID NOT NULL REFERENCES distributors(id) ON DELETE CASCADE,
  type           rule_type NOT NULL,
  value          JSONB NOT NULL,          -- number | string | string[]
  label          TEXT NOT NULL,
  enabled        BOOLEAN NOT NULL DEFAULT TRUE,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (distributor_id, type)           -- one rule per type per distributor
);

CREATE INDEX idx_rules_distributor ON distributor_rules(distributor_id);
CREATE INDEX idx_rules_enabled ON distributor_rules(distributor_id, enabled);
