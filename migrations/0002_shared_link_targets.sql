ALTER TABLE shared_links
  ADD COLUMN target_path TEXT NOT NULL DEFAULT '/';
