/*
  # Fix UPDATE and DELETE policies

  1. Policy Changes
    - Allow UPDATE for contracts with null user_id (existing data)
    - Allow UPDATE for authenticated users managing their contracts
    - Allow DELETE for contracts with null user_id (existing data)
    - Allow DELETE for authenticated users managing their contracts
*/

DROP POLICY IF EXISTS "Users can update own contracts" ON contracts;
DROP POLICY IF EXISTS "Users can delete own contracts" ON contracts;

CREATE POLICY "Users can update own contracts"
  ON contracts FOR UPDATE
  TO authenticated
  USING (user_id IS NULL OR user_id = auth.uid())
  WITH CHECK (user_id IS NULL OR user_id = auth.uid());

CREATE POLICY "Users can delete own contracts"
  ON contracts FOR DELETE
  TO authenticated
  USING (user_id IS NULL OR user_id = auth.uid());
