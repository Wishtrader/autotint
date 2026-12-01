CREATE TABLE IF NOT EXISTS parsed_organizations (
  id BIGSERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT,
  emails TEXT[] DEFAULT '{}',
  representative_name TEXT,
  representative_surname TEXT,
  phone TEXT,
  website TEXT,
  address TEXT,
  city TEXT,
  region TEXT,
  category TEXT,
  source_url TEXT UNIQUE,
  selected_for_kp BOOLEAN DEFAULT TRUE,
  kp_sent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_parsed_organizations_city ON parsed_organizations(city);
CREATE INDEX IF NOT EXISTS idx_parsed_organizations_region ON parsed_organizations(region);
CREATE INDEX IF NOT EXISTS idx_parsed_organizations_email ON parsed_organizations(email);
CREATE INDEX IF NOT EXISTS idx_parsed_organizations_selected ON parsed_organizations(selected_for_kp);
