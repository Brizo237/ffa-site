-- Google sign-in, GCE past papers (links) and extra GCE subjects.
ALTER TABLE users ADD COLUMN IF NOT EXISTS google_sub TEXT;
ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_url TEXT;
CREATE UNIQUE INDEX IF NOT EXISTS users_google_sub_idx ON users(google_sub) WHERE google_sub IS NOT NULL;

CREATE TABLE IF NOT EXISTS past_papers(
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 level TEXT NOT NULL CHECK(level IN ('OL','AL','TVEE_INTERMEDIATE','TVEE_ADVANCED','ACADEMY')),
 subject_id UUID NOT NULL REFERENCES subjects(id), exam_year INT NOT NULL CHECK(exam_year BETWEEN 1990 AND 2100),
 paper TEXT NOT NULL, topic TEXT, question_url TEXT NOT NULL, solution_url TEXT,
 published BOOLEAN NOT NULL DEFAULT true, created_by UUID REFERENCES users(id), created_at TIMESTAMPTZ DEFAULT now());
CREATE INDEX IF NOT EXISTS past_papers_filter_idx ON past_papers(level,subject_id,exam_year);

INSERT INTO subjects(name,level) SELECT v.n,v.l FROM (VALUES ('Food Science','OL'),('Food Science','AL')) AS v(n,l)
 WHERE NOT EXISTS (SELECT 1 FROM subjects s WHERE s.name=v.n AND s.level=v.l);
