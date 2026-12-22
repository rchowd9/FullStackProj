-- Code Quest Academy relational persistence schema.
-- The current prototype uses localStorage and Redis; this schema is ready for a database-backed migration.

CREATE TABLE IF NOT EXISTS quests (
  id VARCHAR(120) PRIMARY KEY,
  title VARCHAR(160) NOT NULL,
  difficulty VARCHAR(30) NOT NULL CHECK (difficulty IN ('Beginner', 'Intermediate', 'Advanced')),
  xp INTEGER NOT NULL CHECK (xp >= 0),
  category VARCHAR(80) NOT NULL,
  concept VARCHAR(120) NOT NULL,
  prompt TEXT NOT NULL,
  choices JSONB NOT NULL CHECK (
    jsonb_typeof(choices) = 'array' AND jsonb_array_length(choices) >= 2
  ),
  correct_answer TEXT NOT NULL,
  explanation TEXT NOT NULL,
  choice_explanations JSONB NOT NULL DEFAULT '{}'::jsonb CHECK (
    jsonb_typeof(choice_explanations) = 'object'
  )
);

CREATE TABLE IF NOT EXISTS learner_progress (
  learner_id VARCHAR(120) NOT NULL,
  quest_id VARCHAR(120) NOT NULL REFERENCES quests(id) ON DELETE CASCADE,
  status VARCHAR(20) NOT NULL CHECK (status IN ('completed', 'missed')),
  attempts INTEGER NOT NULL DEFAULT 1 CHECK (attempts > 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (learner_id, quest_id)
);

CREATE TABLE IF NOT EXISTS coding_challenges (
  id VARCHAR(120) PRIMARY KEY,
  mission VARCHAR(120) NOT NULL,
  title VARCHAR(160) NOT NULL,
  language VARCHAR(30) NOT NULL CHECK (language IN ('Python', 'JavaScript', 'Java', 'C++', 'C#', 'Kotlin', 'R', 'SQL')),
  difficulty VARCHAR(30) NOT NULL CHECK (difficulty IN ('Easy', 'Medium', 'Hard')),
  prompt TEXT NOT NULL,
  starter_code TEXT NOT NULL,
  reference_solution TEXT NOT NULL,
  examples JSONB NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(examples) = 'array'),
  checklist JSONB NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(checklist) = 'array'),
  keywords JSONB NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(keywords) = 'array'),
  tags JSONB NOT NULL DEFAULT '[]'::jsonb CHECK (jsonb_typeof(tags) = 'array'),
  hint TEXT NOT NULL DEFAULT '',
  acceptance VARCHAR(20),
  time_complexity TEXT NOT NULL,
  space_complexity TEXT NOT NULL,
  complexity_notes TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS leaderboard_entries (
  id BIGSERIAL PRIMARY KEY,
  learner_name VARCHAR(120) NOT NULL,
  xp INTEGER NOT NULL CHECK (xp >= 0),
  streak INTEGER NOT NULL DEFAULT 0 CHECK (streak >= 0),
  badge VARCHAR(120) NOT NULL DEFAULT 'Rookie',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS peer_code_review_submissions (
  id UUID PRIMARY KEY,
  author_name VARCHAR(40) NOT NULL,
  title VARCHAR(120) NOT NULL,
  language VARCHAR(30) NOT NULL CHECK (language IN ('Python', 'JavaScript', 'Java', 'C++', 'C#', 'Kotlin', 'R', 'SQL')),
  review_prompt VARCHAR(500) NOT NULL,
  source_code TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS peer_code_reviews (
  id UUID PRIMARY KEY,
  submission_id UUID NOT NULL REFERENCES peer_code_review_submissions(id) ON DELETE CASCADE,
  author_name VARCHAR(40) NOT NULL,
  rating SMALLINT NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment VARCHAR(1000) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS learner_progress_status_idx
  ON learner_progress (learner_id, status);

CREATE INDEX IF NOT EXISTS quests_category_difficulty_idx
  ON quests (category, difficulty);

CREATE INDEX IF NOT EXISTS coding_challenges_mission_difficulty_idx
  ON coding_challenges (mission, difficulty);

CREATE INDEX IF NOT EXISTS leaderboard_xp_idx
  ON leaderboard_entries (xp DESC, created_at ASC);

CREATE INDEX IF NOT EXISTS peer_code_review_submissions_created_idx
  ON peer_code_review_submissions (created_at DESC);

CREATE INDEX IF NOT EXISTS peer_code_reviews_submission_created_idx
  ON peer_code_reviews (submission_id, created_at ASC);
