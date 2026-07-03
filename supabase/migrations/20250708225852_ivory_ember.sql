/*
  # Create contracts table for rental car contract management

  1. New Tables
    - `contracts`
      - `id` (uuid, primary key)
      - `contract_number` (text, unique contract identifier)
      - Driver information fields for first and second driver
      - Vehicle information fields (make, registration, dates, location, pricing)
      - Mileage tracking fields
      - Agent information
      - Timestamps for creation and updates

  2. Security
    - Enable RLS on `contracts` table
    - Add policy for authenticated users to manage contracts
    - Add policy for anonymous users (if needed for the application)
*/

CREATE TABLE IF NOT EXISTS contracts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contract_number text UNIQUE NOT NULL,
  
  -- First driver information
  first_driver_name text NOT NULL,
  first_driver_birth_date text NOT NULL,
  first_driver_birth_place text NOT NULL,
  first_driver_cin text NOT NULL,
  first_driver_passport text DEFAULT '',
  first_driver_license_number text NOT NULL,
  first_driver_license_issue_date text NOT NULL,
  first_driver_address text NOT NULL,
  first_driver_phone text NOT NULL,
  
  -- Second driver information (optional)
  second_driver_name text,
  second_driver_birth_date text,
  second_driver_birth_place text,
  second_driver_cin text,
  second_driver_passport text,
  second_driver_license_number text,
  second_driver_license_issue_date text,
  second_driver_address text,
  second_driver_phone text,
  
  -- Vehicle information
  vehicle_make_type text NOT NULL,
  vehicle_registration_number text NOT NULL,
  vehicle_departure_date text NOT NULL,
  vehicle_departure_time text NOT NULL,
  vehicle_return_date text NOT NULL,
  vehicle_return_time text NOT NULL,
  vehicle_location text NOT NULL,
  vehicle_prolongation text,
  vehicle_price numeric NOT NULL DEFAULT 0,
  vehicle_deposit numeric NOT NULL DEFAULT 0,
  
  -- Mileage information
  mileage_departure numeric DEFAULT 0,
  mileage_return numeric DEFAULT 0,
  mileage_distance numeric DEFAULT 0,
  mileage_daily_average numeric DEFAULT 0,
  
  -- Agent information
  agent_name text NOT NULL,
  
  -- Timestamps
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE contracts ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations for now (you can restrict this later based on your authentication needs)
CREATE POLICY "Allow all operations on contracts"
  ON contracts
  FOR ALL
  TO anon, authenticated
  USING (true)
  WITH CHECK (true);

-- Create index on contract_number for faster lookups
CREATE INDEX IF NOT EXISTS idx_contracts_contract_number ON contracts(contract_number);

-- Create index on created_at for sorting
CREATE INDEX IF NOT EXISTS idx_contracts_created_at ON contracts(created_at DESC);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at on row updates
CREATE TRIGGER update_contracts_updated_at
    BEFORE UPDATE ON contracts
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();