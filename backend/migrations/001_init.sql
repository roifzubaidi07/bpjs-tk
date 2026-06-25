CREATE TABLE IF NOT EXISTS profiles (
  profile_code BIGINT PRIMARY KEY,
  wanted_job_title VARCHAR(255),
  first_name VARCHAR(255),
  last_name VARCHAR(255),
  email VARCHAR(255),
  phone VARCHAR(50),
  country VARCHAR(100),
  city VARCHAR(100),
  address TEXT,
  postal_code INTEGER,
  driving_license VARCHAR(100),
  nationality VARCHAR(100),
  place_of_birth VARCHAR(100),
  date_of_birth VARCHAR(20),
  working_experience TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS photos (
  profile_code BIGINT PRIMARY KEY REFERENCES profiles(profile_code) ON DELETE CASCADE,
  file_path VARCHAR(500) NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS employments (
  id SERIAL PRIMARY KEY,
  profile_code BIGINT NOT NULL REFERENCES profiles(profile_code) ON DELETE CASCADE,
  job_title VARCHAR(255),
  employer VARCHAR(255),
  start_date VARCHAR(20),
  end_date VARCHAR(20),
  city VARCHAR(100),
  description TEXT
);

CREATE TABLE IF NOT EXISTS educations (
  id SERIAL PRIMARY KEY,
  profile_code BIGINT NOT NULL REFERENCES profiles(profile_code) ON DELETE CASCADE,
  school VARCHAR(255),
  degree VARCHAR(255),
  start_date VARCHAR(20),
  end_date VARCHAR(20),
  city VARCHAR(100),
  description TEXT
);

CREATE TABLE IF NOT EXISTS skills (
  id SERIAL PRIMARY KEY,
  profile_code BIGINT NOT NULL REFERENCES profiles(profile_code) ON DELETE CASCADE,
  skill VARCHAR(255) NOT NULL,
  level VARCHAR(50)
);

CREATE INDEX IF NOT EXISTS idx_employments_profile ON employments(profile_code);
CREATE INDEX IF NOT EXISTS idx_educations_profile ON educations(profile_code);
CREATE INDEX IF NOT EXISTS idx_skills_profile ON skills(profile_code);
