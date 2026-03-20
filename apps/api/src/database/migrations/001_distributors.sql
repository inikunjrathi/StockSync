CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";

CREATE TYPE plan_type AS ENUM ('FREE', 'PRO', 'ENTERPRISE');
CREATE TYPE distributor_tier AS ENUM ('TIER1', 'TIER2', 'TIER3');

CREATE TABLE distributors (
  id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name          TEXT NOT NULL,
  owner_name    TEXT NOT NULL,
  email         TEXT UNIQUE NOT NULL,
  phone         TEXT NOT NULL,
  gstin         TEXT UNIQUE NOT NULL,
  address_line1 TEXT NOT NULL,
  address_line2 TEXT,
  city          TEXT NOT NULL,
  state         TEXT NOT NULL,
  pincode       TEXT NOT NULL,
  location      GEOGRAPHY(POINT, 4326) NOT NULL,  -- PostGIS geo point
  tier          distributor_tier NOT NULL DEFAULT 'TIER1',
  rating        NUMERIC(3,2) NOT NULL DEFAULT 0.00 CHECK (rating BETWEEN 0 AND 5),
  total_transactions INTEGER NOT NULL DEFAULT 0,
  plan_type     plan_type NOT NULL DEFAULT 'FREE',
  credit_limit  NUMERIC(12,2) NOT NULL DEFAULT 200000.00,
  password_hash TEXT NOT NULL,
  is_active     BOOLEAN NOT NULL DEFAULT TRUE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_distributors_location ON distributors USING GIST(location);
CREATE INDEX idx_distributors_city ON distributors(city);
CREATE INDEX idx_distributors_state ON distributors(state);
CREATE INDEX idx_distributors_rating ON distributors(rating);
