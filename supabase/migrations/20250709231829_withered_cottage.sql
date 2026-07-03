/*
  # Update contract fields

  1. Changes
    - Remove expiry date fields for CIN and license
    - Split prolongation into date and time fields
    - Update existing data structure

  2. New Fields
    - `vehicle_prolongation_date` (date for prolongation)
    - `vehicle_prolongation_time` (time for prolongation)

  3. Removed Fields
    - `first_driver_cin_expiry`
    - `first_driver_license_expiry`
    - `second_driver_cin_expiry`
    - `second_driver_license_expiry`
    - `vehicle_prolongation` (replaced with date/time split)
*/

-- Add new prolongation fields
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'vehicle_prolongation_date'
  ) THEN
    ALTER TABLE contracts ADD COLUMN vehicle_prolongation_date text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'vehicle_prolongation_time'
  ) THEN
    ALTER TABLE contracts ADD COLUMN vehicle_prolongation_time text;
  END IF;
END $$;

-- Remove expiry date columns if they exist
DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'first_driver_cin_expiry'
  ) THEN
    ALTER TABLE contracts DROP COLUMN first_driver_cin_expiry;
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'first_driver_license_expiry'
  ) THEN
    ALTER TABLE contracts DROP COLUMN first_driver_license_expiry;
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'second_driver_cin_expiry'
  ) THEN
    ALTER TABLE contracts DROP COLUMN second_driver_cin_expiry;
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'second_driver_license_expiry'
  ) THEN
    ALTER TABLE contracts DROP COLUMN second_driver_license_expiry;
  END IF;

  -- Remove old prolongation field if it exists
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'vehicle_prolongation'
  ) THEN
    ALTER TABLE contracts DROP COLUMN vehicle_prolongation;
  END IF;
END $$;

-- Create index on first driver CIN for filtering
CREATE INDEX IF NOT EXISTS idx_contracts_first_driver_cin ON contracts(first_driver_cin);

-- Create index on second driver CIN for filtering
CREATE INDEX IF NOT EXISTS idx_contracts_second_driver_cin ON contracts(second_driver_cin);