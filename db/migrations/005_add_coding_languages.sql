-- Expand the coding challenge language set without changing existing rows.
ALTER TABLE coding_challenges
  DROP CONSTRAINT IF EXISTS coding_challenges_language_check;

ALTER TABLE coding_challenges
  ADD CONSTRAINT coding_challenges_language_check
  CHECK (language IN ('Python', 'JavaScript', 'Java', 'C++', 'C#', 'Kotlin', 'R', 'SQL'));
