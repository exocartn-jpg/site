# Local PostgreSQL Database Setup Guide

## Prerequisites
- PostgreSQL installed on your local machine
- PostgreSQL service running

## Step 1: Create the Database

Open your PostgreSQL terminal (psql) or use pgAdmin:

```bash
# Login as postgres user
psql -U postgres

# Create the database
CREATE DATABASE exotic_rent_a_car;

# Exit psql
\q
```

## Step 2: Run the Setup Script

Run the SQL setup script to create the tables:

```bash
psql -U postgres -d exotic_rent_a_car -f setup_local_db.sql
```

Or if you're already in psql:

```sql
\c exotic_rent_a_car
\i setup_local_db.sql
```

## Step 3: Configure Environment Variables

Update your `.env` file with your PostgreSQL credentials:

```env
VITE_USE_LOCAL_DB=true
VITE_DB_HOST=localhost
VITE_DB_PORT=5432
VITE_DB_NAME=exotic_rent_a_car
VITE_DB_USER=postgres
VITE_DB_PASSWORD=your_actual_postgres_password
```

**Important:** Replace `your_actual_postgres_password` with your actual PostgreSQL password!

## Step 4: Install Dependencies

If not already installed, make sure you have the PostgreSQL client library:

```bash
npm install
```

## Step 5: Test the Connection

Start your development server:

```bash
npm run dev
```

The application should now connect to your local PostgreSQL database instead of Supabase.

## Verify the Setup

1. Open the application in your browser
2. Try creating a new contract
3. Check that it saves successfully
4. View the contracts list to confirm data is being saved

## Troubleshooting

### Connection Errors

If you see connection errors:

1. **Check PostgreSQL is running:**
   ```bash
   # On Windows (if using services)
   services.msc  # Look for PostgreSQL service

   # On Linux/Mac
   sudo systemctl status postgresql
   # or
   pg_isready
   ```

2. **Verify credentials:**
   - Make sure the username and password in `.env` are correct
   - Try connecting manually with psql: `psql -U postgres -d exotic_rent_a_car`

3. **Check PostgreSQL is listening:**
   - Edit `postgresql.conf` (usually in PostgreSQL data directory)
   - Ensure `listen_addresses = 'localhost'` or `'*'`
   - Restart PostgreSQL service

4. **Check pg_hba.conf:**
   - Make sure local connections are allowed
   - Look for a line like: `host all all 127.0.0.1/32 md5`

### Port Conflicts

If port 5432 is already in use or PostgreSQL is on a different port:
- Update `VITE_DB_PORT` in `.env` file

### Permission Issues

If you get permission errors:
```sql
-- Grant necessary permissions (as postgres superuser)
GRANT ALL PRIVILEGES ON DATABASE exotic_rent_a_car TO your_user;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO your_user;
```

## Switching Back to Supabase

To switch back to Supabase, simply change in `.env`:

```env
VITE_USE_LOCAL_DB=false
```

Or remove/comment out the line entirely.

## Database Management

### View all contracts:
```sql
SELECT * FROM contracts ORDER BY created_at DESC;
```

### Delete all contracts (be careful!):
```sql
TRUNCATE TABLE contracts;
```

### Backup your database:
```bash
pg_dump -U postgres exotic_rent_a_car > backup.sql
```

### Restore from backup:
```bash
psql -U postgres -d exotic_rent_a_car -f backup.sql
```

## Next Steps

- Your data is now stored locally on your PC
- All contract operations (create, read, update, delete) work with local PostgreSQL
- Autofill functionality will work with locally stored data
- You have full control over your data
