CREATE TYPE payment_status AS ENUM ('PENDING', 'HELD_ESCROW', 'RELEASED', 'REFUNDED', 'FAILED');
CREATE TYPE payment_method AS ENUM ('UPI', 'NEFT', 'NET_SETTLEMENT', 'ESCROW');

CREATE TABLE payments (
  id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  match_id        UUID NOT NULL REFERENCES matches(id),
  payer_id        UUID NOT NULL REFERENCES distributors(id),
  payee_id        UUID NOT NULL REFERENCES distributors(id),
  amount          NUMERIC(12,2) NOT NULL,
  platform_fee    NUMERIC(10,2) NOT NULL,  -- 2.5% commission
  method          payment_method NOT NULL DEFAULT 'ESCROW',
  status          payment_status NOT NULL DEFAULT 'PENDING',
  gateway_ref     TEXT,
  released_at     TIMESTAMPTZ,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE ratings (
  id             UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  transaction_id UUID NOT NULL REFERENCES matches(id),
  rater_id       UUID NOT NULL REFERENCES distributors(id),
  ratee_id       UUID NOT NULL REFERENCES distributors(id),
  score          INTEGER NOT NULL CHECK (score BETWEEN 1 AND 5),
  comment        TEXT,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (transaction_id, rater_id)
);

CREATE INDEX idx_payments_match ON payments(match_id);
CREATE INDEX idx_ratings_ratee ON ratings(ratee_id);
