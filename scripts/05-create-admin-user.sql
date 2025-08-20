-- Create default admin user for Annam Travels
-- Note: In production, use proper password hashing
INSERT INTO users (email, password_hash, full_name, phone, role) VALUES
('admin@annamtravels.com', '$2b$10$rQZ8kHWKtGKVQ.uQZ8kHWKtGKVQ.uQZ8kHWKtGKVQ.uQZ8kHWKtG', 'Annam Travels Admin', '+91-9876543210', 'admin')
ON CONFLICT (email) DO NOTHING;

-- Create a sample user for testing
INSERT INTO users (email, password_hash, full_name, phone, role) VALUES
('user@example.com', '$2b$10$rQZ8kHWKtGKVQ.uQZ8kHWKtGKVQ.uQZ8kHWKtGKVQ.uQZ8kHWKtG', 'Test User', '+91-9876543211', 'user')
ON CONFLICT (email) DO NOTHING;
