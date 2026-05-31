-- TaskFlow Database Schema

CREATE TABLE IF NOT EXISTS tasks (
  id          SERIAL PRIMARY KEY,
  title       VARCHAR(255) NOT NULL,
  description TEXT,
  status      VARCHAR(50) DEFAULT 'todo',
  created_at  TIMESTAMP DEFAULT NOW(),
  updated_at  TIMESTAMP DEFAULT NOW()
);

-- Seed some sample tasks
INSERT INTO tasks (title, description, status) VALUES
  ('Set up Docker', 'Containerize frontend, backend, and database', 'done'),
  ('Write Kubernetes manifests', 'Create Deployment and Service YAMLs for each component', 'in-progress'),
  ('Test the full stack', 'Make sure frontend talks to backend and backend talks to DB', 'todo');