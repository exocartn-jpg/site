/*
  # Ajouter les colonnes de dates de délivrance CIN et Passeport

  1. Nouvelles colonnes
    - `first_driver_cin_issue_date` (text) - Date de délivrance du CIN du premier conducteur
    - `first_driver_passport_issue_date` (text) - Date de délivrance du passeport du premier conducteur
    - `second_driver_cin_issue_date` (text) - Date de délivrance du CIN du deuxième conducteur
    - `second_driver_passport_issue_date` (text) - Date de délivrance du passeport du deuxième conducteur

  2. Modifications
    - Ajout des colonnes manquantes à la table contracts
    - Les colonnes sont optionnelles (nullable) pour maintenir la compatibilité
*/

-- Ajouter les colonnes de dates de délivrance pour le premier conducteur
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'first_driver_cin_issue_date'
  ) THEN
    ALTER TABLE contracts ADD COLUMN first_driver_cin_issue_date text;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'first_driver_passport_issue_date'
  ) THEN
    ALTER TABLE contracts ADD COLUMN first_driver_passport_issue_date text;
  END IF;
END $$;

-- Ajouter les colonnes de dates de délivrance pour le deuxième conducteur
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'second_driver_cin_issue_date'
  ) THEN
    ALTER TABLE contracts ADD COLUMN second_driver_cin_issue_date text;
  END IF;
END $$;

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contracts' AND column_name = 'second_driver_passport_issue_date'
  ) THEN
    ALTER TABLE contracts ADD COLUMN second_driver_passport_issue_date text;
  END IF;
END $$;