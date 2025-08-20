-- Create vehicles table for van, car, and bus
CREATE TABLE IF NOT EXISTS vehicles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  vehicle_type VARCHAR(20) NOT NULL CHECK (vehicle_type IN ('van', 'car', 'bus')),
  vehicle_name VARCHAR(100) NOT NULL,
  vehicle_number VARCHAR(20) UNIQUE NOT NULL,
  seating_capacity INTEGER NOT NULL,
  price_per_km DECIMAL(10,2) NOT NULL,
  base_price DECIMAL(10,2) NOT NULL,
  features TEXT[], -- Array of features like AC, WiFi, etc.
  image_url VARCHAR(500),
  is_available BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample vehicles
INSERT INTO vehicles (vehicle_type, vehicle_name, vehicle_number, seating_capacity, price_per_km, base_price, features) VALUES
('car', 'Swift Dzire', 'AP09AB1234', 4, 12.00, 500.00, ARRAY['AC', 'Music System']),
('van', 'Innova Crysta', 'AP09CD5678', 7, 18.00, 800.00, ARRAY['AC', 'WiFi', 'Comfortable Seats']),
('bus', 'Volvo Multi-Axle', 'AP09EF9012', 45, 25.00, 2000.00, ARRAY['AC', 'Reclining Seats', 'Entertainment System', 'Washroom']),
('car', 'Honda City', 'AP09GH3456', 4, 14.00, 600.00, ARRAY['AC', 'GPS Navigation']),
('van', 'Mahindra Scorpio', 'AP09IJ7890', 8, 16.00, 750.00, ARRAY['AC', 'Music System']),
('bus', 'Tata Ultra', 'AP09KL2345', 32, 20.00, 1500.00, ARRAY['AC', 'Comfortable Seats'])
ON CONFLICT (vehicle_number) DO NOTHING;

CREATE INDEX IF NOT EXISTS idx_vehicles_type ON vehicles(vehicle_type);
CREATE INDEX IF NOT EXISTS idx_vehicles_available ON vehicles(is_available);
