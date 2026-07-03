-- Create database (run this as postgres superuser)
-- CREATE DATABASE exotic_rent_a_car;

-- Connect to the database and run the following:

-- Create contracts table
CREATE TABLE IF NOT EXISTS contracts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_number TEXT NOT NULL UNIQUE,

  -- First Driver Information
  first_driver_name TEXT NOT NULL,
  first_driver_birth_date TEXT NOT NULL,
  first_driver_birth_place TEXT NOT NULL,
  first_driver_cin TEXT NOT NULL,
  first_driver_cin_issue_date TEXT,
  first_driver_passport TEXT,
  first_driver_passport_issue_date TEXT,
  first_driver_license_number TEXT NOT NULL,
  first_driver_license_issue_date TEXT NOT NULL,
  first_driver_address TEXT NOT NULL,
  first_driver_phone TEXT NOT NULL,

  -- Second Driver Information (Optional)
  second_driver_name TEXT,
  second_driver_birth_date TEXT,
  second_driver_birth_place TEXT,
  second_driver_cin TEXT,
  second_driver_cin_issue_date TEXT,
  second_driver_passport TEXT,
  second_driver_passport_issue_date TEXT,
  second_driver_license_number TEXT,
  second_driver_license_issue_date TEXT,
  second_driver_address TEXT,
  second_driver_phone TEXT,

  -- Vehicle Information
  vehicle_make_type TEXT NOT NULL,
  vehicle_registration_number TEXT NOT NULL,
  vehicle_departure_date TEXT NOT NULL,
  vehicle_departure_time TEXT NOT NULL,
  vehicle_return_date TEXT NOT NULL,
  vehicle_return_time TEXT NOT NULL,
  vehicle_departure_location TEXT DEFAULT 'TUNIS',
  vehicle_return_location TEXT DEFAULT 'TUNIS',
  vehicle_location TEXT DEFAULT 'TUNIS',
  vehicle_prolongation_date TEXT,
  vehicle_prolongation_time TEXT,
  vehicle_prolongation_location TEXT DEFAULT 'TUNIS',
  vehicle_price NUMERIC NOT NULL DEFAULT 0,
  vehicle_deposit NUMERIC NOT NULL DEFAULT 0,

  -- Mileage Information
  mileage_departure NUMERIC DEFAULT 0,
  mileage_return NUMERIC DEFAULT 0,
  mileage_distance NUMERIC DEFAULT 0,
  mileage_daily_average NUMERIC DEFAULT 0,

  -- Agent Information
  agent_name TEXT NOT NULL,

  -- Timestamps
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_contracts_contract_number ON contracts(contract_number);
CREATE INDEX IF NOT EXISTS idx_contracts_first_driver_name ON contracts(first_driver_name);
CREATE INDEX IF NOT EXISTS idx_contracts_first_driver_cin ON contracts(first_driver_cin);
CREATE INDEX IF NOT EXISTS idx_contracts_created_at ON contracts(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_contracts_vehicle_return_date ON contracts(vehicle_return_date);

-- Create a function to automatically update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ language 'plpgsql';

-- Create a trigger to call the function
DROP TRIGGER IF EXISTS update_contracts_updated_at ON contracts;
CREATE TRIGGER update_contracts_updated_at
  BEFORE UPDATE ON contracts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
