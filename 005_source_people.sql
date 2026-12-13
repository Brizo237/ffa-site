-- Question source labels (for example "GCE 2022 Paper 1") used by bulk import.
ALTER TABLE quiz_questions ADD COLUMN IF NOT EXISTS source TEXT;
CREATE INDEX IF NOT EXISTS users_role_status_created_idx ON users(role, status, created_at DESC);
