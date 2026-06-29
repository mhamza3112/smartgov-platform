-- ============================================================================
-- SmartGov Platform - Sample Data
-- ============================================================================
-- Seed database with default roles, permissions, and test users
-- ============================================================================

-- ============================================================================
-- Insert Default Roles
-- ============================================================================
INSERT INTO roles (name, description) VALUES
  ('admin', 'Administrator with full access'),
  ('manager', 'Service manager with moderation access'),
  ('citizen', 'Regular citizen with basic access')
ON CONFLICT (name) DO NOTHING;

-- ============================================================================
-- Insert Default Permissions
-- ============================================================================
INSERT INTO permissions (name, resource, action, description) VALUES
  ('users:read', 'users', 'read', 'View users'),
  ('users:create', 'users', 'create', 'Create new users'),
  ('users:update', 'users', 'update', 'Update user details'),
  ('users:delete', 'users', 'delete', 'Delete users'),
  
  ('applications:read', 'applications', 'read', 'View applications'),
  ('applications:create', 'applications', 'create', 'Submit applications'),
  ('applications:update', 'applications', 'update', 'Update applications'),
  ('applications:delete', 'applications', 'delete', 'Delete applications'),
  
  ('services:read', 'services', 'read', 'View available services'),
  ('services:manage', 'services', 'manage', 'Manage services'),
  
  ('audit:read', 'audit', 'read', 'View audit logs'),
  ('settings:manage', 'settings', 'manage', 'Manage system settings')
ON CONFLICT (name) DO NOTHING;

-- ============================================================================
-- Assign Permissions to Roles
-- ============================================================================

-- Admin gets all permissions
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r, permissions p WHERE r.name = 'admin'
ON CONFLICT (role_id, permission_id) DO NOTHING;

-- Manager gets specific permissions
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r, permissions p 
WHERE r.name = 'manager' AND p.name IN (
  'users:read',
  'applications:read',
  'applications:update',
  'services:read',
  'audit:read'
)
ON CONFLICT (role_id, permission_id) DO NOTHING;

-- Citizen gets basic permissions
INSERT INTO role_permissions (role_id, permission_id)
SELECT r.id, p.id FROM roles r, permissions p 
WHERE r.name = 'citizen' AND p.name IN (
  'applications:create',
  'applications:read',
  'services:read'
)
ON CONFLICT (role_id, permission_id) DO NOTHING;

-- ============================================================================
-- Insert Test Users
-- ============================================================================
-- Password hashes: 'password123' hashed with bcrypt (salt rounds: 12)
-- For development only - use real password hashing in production

INSERT INTO users (email, password_hash, full_name, role_id, is_active) VALUES
  (
    'admin@smartgov.local',
    '$2b$12$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36MMrOH2', -- password123
    'Admin User',
    (SELECT id FROM roles WHERE name = 'admin'),
    true
  ),
  (
    'manager@smartgov.local',
    '$2b$12$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36MMrOH2', -- password123
    'Manager User',
    (SELECT id FROM roles WHERE name = 'manager'),
    true
  ),
  (
    'citizen@smartgov.local',
    '$2b$12$N9qo8uLOickgx2ZMRZoMyeIjZAgcg7b3XeKeUxWdeS86E36MMrOH2', -- password123
    'Citizen User',
    (SELECT id FROM roles WHERE name = 'citizen'),
    true
  )
ON CONFLICT (email) DO NOTHING;
