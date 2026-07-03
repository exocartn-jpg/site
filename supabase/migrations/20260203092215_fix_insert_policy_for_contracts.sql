/*
  # Fix INSERT policy to allow existing contracts

  1. Policy Changes
    - Allow INSERT for contracts with null user_id (existing data)
    - Allow INSERT for authenticated users creating new contracts
*/

DROP POLICY IF EXISTS "Authenticated users can insert contracts" ON contracts;

CREATE POLICY "Authenticated users can insert contracts"
  ON contracts FOR INSERT
  TO authenticated
  WITH CHECK (user_id IS NULL OR user_id = auth.uid());
