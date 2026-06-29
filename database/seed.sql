INSERT INTO roles (name) VALUES ('admin'), ('citizen') ON CONFLICT DO NOTHING;
INSERT INTO departments (name) VALUES ('Civil Registry'), ('Commerce') ON CONFLICT DO NOTHING;
INSERT INTO services (name, department_id, status) VALUES ('Birth Certificate', 1, 'Active'), ('Business License', 2, 'Active') ON CONFLICT DO NOTHING;
