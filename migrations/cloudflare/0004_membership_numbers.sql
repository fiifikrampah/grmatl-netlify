-- Allocate one permanent, sequential number for each membership submission.
CREATE TABLE IF NOT EXISTS membership_numbers (
  member_number INTEGER PRIMARY KEY,
  response_id TEXT NOT NULL UNIQUE REFERENCES event_responses(id) ON DELETE CASCADE
);

-- Assign earlier submissions in the order they were received.
INSERT INTO membership_numbers (member_number, response_id)
SELECT ROW_NUMBER() OVER (ORDER BY created_at ASC, id ASC), id FROM event_responses
WHERE event_slug = 'membership'
  AND NOT EXISTS (SELECT 1 FROM membership_numbers WHERE response_id = event_responses.id)
ORDER BY created_at ASC, id ASC;

-- Keep the high-water mark in an ordinary table so SQL backups preserve it,
-- even after the most recently assigned submission is deleted.
CREATE TABLE IF NOT EXISTS membership_sequence (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  last_number INTEGER NOT NULL CHECK (last_number >= 0)
);
INSERT INTO membership_sequence (id, last_number)
VALUES (1, (SELECT COALESCE(MAX(member_number), 0) FROM membership_numbers));

CREATE TRIGGER IF NOT EXISTS assign_membership_number
AFTER INSERT ON event_responses
WHEN NEW.event_slug = 'membership'
BEGIN
  UPDATE membership_sequence SET last_number = last_number + 1 WHERE id = 1;
  INSERT INTO membership_numbers (member_number, response_id)
  SELECT last_number, NEW.id FROM membership_sequence WHERE id = 1;
END;
