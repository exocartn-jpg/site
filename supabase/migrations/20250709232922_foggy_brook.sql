/*
  # Ajouter les champs de dates de délivrance

  1. Nouvelles colonnes
    - `first_driver_cin_issue_date` (date de délivrance CIN premier conducteur)
    - `first_driver_passport_issue_date` (date de délivrance passeport premier conducteur)
    - `second_driver_cin_issue_date` (date de délivrance CIN deuxième conducteur)
    - `second_driver_passport_issue_date` (date de délivrance passeport deuxième conducteur)
*/

-- Ajouter les nouvelles colonnes pour les dates de délivrance
DO $$
BEGIN
  -- Dates de délivrance pour le premier conducteur
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'first_driver_cin_issue_date'
  ) THEN
    ALTER TABLE contracts ADD COLUMN first_driver_cin_issue_date text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'first_driver_passport_issue_date'
  ) THEN
    ALTER TABLE contracts ADD COLUMN first_driver_passport_issue_date text;
  END IF;

  -- Dates de délivrance pour le deuxième conducteur
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'second_driver_cin_issue_date'
  ) THEN
    ALTER TABLE contracts ADD COLUMN second_driver_cin_issue_date text;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'second_driver_passport_issue_date'
  ) THEN
    ALTER TABLE contracts ADD COLUMN second_driver_passport_issue_date text;
  END IF;
END $$;