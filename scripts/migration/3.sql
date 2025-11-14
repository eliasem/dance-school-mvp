CREATE TABLE IF NOT EXISTS enrolment(
  class_schedule_id TEXT NOT NULL,
  email TEXT NOT NULL,
  PRIMARY KEY (class_schedule_id, email)
);

CREATE INDEX IF NOT EXISTS idx_email ON enrolment (email);