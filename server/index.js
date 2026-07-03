import express from 'express';
import cors from 'cors';
import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;
const app = express();
const PORT = process.env.PORT || 3001;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '5432'),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

app.use(cors());
app.use(express.json());

app.get('/api/health', async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.json({ status: 'ok', message: 'Database connection successful' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

app.get('/api/contracts', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM contracts ORDER BY created_at DESC');
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching contracts:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/contracts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM contracts WHERE id = $1', [id]);

    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Contract not found' });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching contract:', error);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/contracts', async (req, res) => {
  try {
    const contract = req.body;

    const result = await pool.query(`
      INSERT INTO contracts (
        contract_number, first_driver_name, first_driver_birth_date, first_driver_birth_place,
        first_driver_cin, first_driver_cin_issue_date, first_driver_passport, first_driver_passport_issue_date,
        first_driver_license_number, first_driver_license_issue_date, first_driver_address, first_driver_phone,
        second_driver_name, second_driver_birth_date, second_driver_birth_place, second_driver_cin,
        second_driver_cin_issue_date, second_driver_passport, second_driver_passport_issue_date,
        second_driver_license_number, second_driver_license_issue_date, second_driver_address, second_driver_phone,
        vehicle_make_type, vehicle_registration_number, vehicle_departure_date, vehicle_departure_time,
        vehicle_return_date, vehicle_return_time, vehicle_departure_location, vehicle_return_location,
        vehicle_location, vehicle_prolongation_date, vehicle_prolongation_time, vehicle_prolongation_location,
        vehicle_price, vehicle_deposit, mileage_departure, mileage_return, mileage_distance,
        mileage_daily_average, agent_name
      ) VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20,
        $21, $22, $23, $24, $25, $26, $27, $28, $29, $30, $31, $32, $33, $34, $35, $36, $37, $38, $39, $40, $41, $42
      ) RETURNING id
    `, [
      contract.contract_number, contract.first_driver_name, contract.first_driver_birth_date,
      contract.first_driver_birth_place, contract.first_driver_cin, contract.first_driver_cin_issue_date,
      contract.first_driver_passport, contract.first_driver_passport_issue_date, contract.first_driver_license_number,
      contract.first_driver_license_issue_date, contract.first_driver_address, contract.first_driver_phone,
      contract.second_driver_name, contract.second_driver_birth_date, contract.second_driver_birth_place,
      contract.second_driver_cin, contract.second_driver_cin_issue_date, contract.second_driver_passport,
      contract.second_driver_passport_issue_date, contract.second_driver_license_number,
      contract.second_driver_license_issue_date, contract.second_driver_address, contract.second_driver_phone,
      contract.vehicle_make_type, contract.vehicle_registration_number, contract.vehicle_departure_date,
      contract.vehicle_departure_time, contract.vehicle_return_date, contract.vehicle_return_time,
      contract.vehicle_departure_location, contract.vehicle_return_location, contract.vehicle_location,
      contract.vehicle_prolongation_date, contract.vehicle_prolongation_time, contract.vehicle_prolongation_location,
      contract.vehicle_price, contract.vehicle_deposit, contract.mileage_departure, contract.mileage_return,
      contract.mileage_distance, contract.mileage_daily_average, contract.agent_name
    ]);

    res.json({ id: result.rows[0].id, message: 'Contract created successfully' });
  } catch (error) {
    console.error('Error creating contract:', error);
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/contracts/:contractNumber', async (req, res) => {
  try {
    const { contractNumber } = req.params;
    const contract = req.body;

    await pool.query(`
      UPDATE contracts SET
        first_driver_name = $1, first_driver_birth_date = $2, first_driver_birth_place = $3,
        first_driver_cin = $4, first_driver_cin_issue_date = $5, first_driver_passport = $6,
        first_driver_passport_issue_date = $7, first_driver_license_number = $8, first_driver_license_issue_date = $9,
        first_driver_address = $10, first_driver_phone = $11, second_driver_name = $12, second_driver_birth_date = $13,
        second_driver_birth_place = $14, second_driver_cin = $15, second_driver_cin_issue_date = $16,
        second_driver_passport = $17, second_driver_passport_issue_date = $18, second_driver_license_number = $19,
        second_driver_license_issue_date = $20, second_driver_address = $21, second_driver_phone = $22,
        vehicle_make_type = $23, vehicle_registration_number = $24, vehicle_departure_date = $25,
        vehicle_departure_time = $26, vehicle_return_date = $27, vehicle_return_time = $28,
        vehicle_departure_location = $29, vehicle_return_location = $30, vehicle_location = $31,
        vehicle_prolongation_date = $32, vehicle_prolongation_time = $33, vehicle_prolongation_location = $34,
        vehicle_price = $35, vehicle_deposit = $36, mileage_departure = $37, mileage_return = $38,
        mileage_distance = $39, mileage_daily_average = $40, agent_name = $41, updated_at = NOW()
      WHERE contract_number = $42
    `, [
      contract.first_driver_name, contract.first_driver_birth_date, contract.first_driver_birth_place,
      contract.first_driver_cin, contract.first_driver_cin_issue_date, contract.first_driver_passport,
      contract.first_driver_passport_issue_date, contract.first_driver_license_number,
      contract.first_driver_license_issue_date, contract.first_driver_address, contract.first_driver_phone,
      contract.second_driver_name, contract.second_driver_birth_date, contract.second_driver_birth_place,
      contract.second_driver_cin, contract.second_driver_cin_issue_date, contract.second_driver_passport,
      contract.second_driver_passport_issue_date, contract.second_driver_license_number,
      contract.second_driver_license_issue_date, contract.second_driver_address, contract.second_driver_phone,
      contract.vehicle_make_type, contract.vehicle_registration_number, contract.vehicle_departure_date,
      contract.vehicle_departure_time, contract.vehicle_return_date, contract.vehicle_return_time,
      contract.vehicle_departure_location, contract.vehicle_return_location, contract.vehicle_location,
      contract.vehicle_prolongation_date, contract.vehicle_prolongation_time, contract.vehicle_prolongation_location,
      contract.vehicle_price, contract.vehicle_deposit, contract.mileage_departure, contract.mileage_return,
      contract.mileage_distance, contract.mileage_daily_average, contract.agent_name, contractNumber
    ]);

    res.json({ message: 'Contract updated successfully' });
  } catch (error) {
    console.error('Error updating contract:', error);
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/contracts/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM contracts WHERE id = $1', [id]);
    res.json({ message: 'Contract deleted successfully' });
  } catch (error) {
    console.error('Error deleting contract:', error);
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/api/health`);
});
