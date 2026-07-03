ALTER TABLE contracts
ADD COLUMN IF NOT EXISTS payment_status TEXT NOT NULL DEFAULT 'unpaid',
ADD COLUMN IF NOT EXISTS paid_amount NUMERIC NOT NULL DEFAULT 0,
ADD COLUMN IF NOT EXISTS remaining_amount NUMERIC NOT NULL DEFAULT 0;

COMMENT ON COLUMN contracts.payment_status IS 'Payment status: paid, partial, or unpaid';
COMMENT ON COLUMN contracts.paid_amount IS 'Amount paid for this contract';
COMMENT ON COLUMN contracts.remaining_amount IS 'Remaining amount to be paid';