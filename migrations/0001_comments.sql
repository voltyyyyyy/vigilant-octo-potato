CREATE TABLE comments (
  id INTEGER PRIMARY KEY,
  course TEXT NOT NULL CHECK (course IN ('sc2500', 'sc1302')),
  display_name TEXT CHECK (display_name IS NULL OR length(display_name) BETWEEN 1 AND 60),
  body TEXT NOT NULL CHECK (length(body) BETWEEN 1 AND 1200),
  created_at INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected'))
);
CREATE INDEX comments_course_created ON comments (course, created_at DESC);
CREATE INDEX comments_feed ON comments (course, status, created_at DESC);
