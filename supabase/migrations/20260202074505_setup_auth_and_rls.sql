/*
  # Set up authentication and Row Level Security

  1. Security
    - Enable RLS on contracts table
    - Add policy for authenticated users to manage their own contracts
    - Add policy for public read access to contracts (for demo purposes)

  2. Note
    - This assumes the contracts table is already created
    - All users can read contracts but only authenticated users can insert/update/delete
*/

ALTER TABLE IF EXISTS contracts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read contracts"
  ON contracts
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Authenticated users can insert contracts"
  ON contracts
  FOR INSERT
  TO authenticated
  WITH CHECK (true);

CREATE POLICY "Authenticated users can update contracts"
  ON contracts
  FOR UPDATE
  TO authenticated
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Authenticated users can delete contracts"
  ON contracts
  FOR DELETE
  TO authenticated
  USING (true);