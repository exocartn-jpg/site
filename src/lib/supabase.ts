import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Only create client if we have valid environment variables
let supabase: any;

if (supabaseUrl && supabaseAnonKey && 
    supabaseUrl !== 'your_supabase_url_here' && 
    supabaseAnonKey !== 'your_supabase_anon_key_here') {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
} else {
  // Create a mock client that will throw errors when used
  supabase = {
    from: () => ({
      select: () => Promise.reject(new Error('Supabase not configured')),
      insert: () => Promise.reject(new Error('Supabase not configured')),
      delete: () => Promise.reject(new Error('Supabase not configured')),
    })
  };
}

export { supabase };

export type Database = {
  public: {
    Tables: {
      contracts: {
        Row: {
          id: string;
          contract_number: string;
          first_driver_name: string;
          first_driver_birth_date: string;
          first_driver_birth_place: string;
          first_driver_cin: string;
          first_driver_cin_issue_date: string;
          first_driver_passport: string;
          first_driver_passport_issue_date: string;
          first_driver_license_number: string;
          first_driver_license_issue_date: string;
          first_driver_address: string;
          first_driver_phone: string;
          second_driver_name: string | null;
          second_driver_birth_date: string | null;
          second_driver_birth_place: string | null;
          second_driver_cin: string | null;
          second_driver_cin_issue_date: string | null;
          second_driver_passport: string | null;
          second_driver_passport_issue_date: string | null;
          second_driver_license_number: string | null;
          second_driver_license_issue_date: string | null;
          second_driver_address: string | null;
          second_driver_phone: string | null;
          vehicle_make_type: string;
          vehicle_registration_number: string;
          vehicle_departure_date: string;
          vehicle_departure_time: string;
          vehicle_return_date: string;
          vehicle_return_time: string;
          vehicle_departure_location: string;
          vehicle_return_location: string;
          vehicle_location: string;
          vehicle_prolongation_date: string | null;
          vehicle_prolongation_time: string | null;
          vehicle_price: number;
          vehicle_deposit: number;
          mileage_departure: number;
          mileage_return: number;
          mileage_distance: number;
          mileage_daily_average: number;
          agent_name: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          contract_number: string;
          first_driver_name: string;
          first_driver_birth_date: string;
          first_driver_birth_place: string;
          first_driver_cin: string;
          first_driver_cin_issue_date?: string;
          first_driver_passport?: string;
          first_driver_passport_issue_date?: string;
          first_driver_license_number: string;
          first_driver_license_issue_date: string;
          first_driver_address: string;
          first_driver_phone: string;
          second_driver_name?: string | null;
          second_driver_birth_date?: string | null;
          second_driver_birth_place?: string | null;
          second_driver_cin?: string | null;
          second_driver_cin_issue_date?: string | null;
          second_driver_passport?: string | null;
          second_driver_passport_issue_date?: string | null;
          second_driver_license_number?: string | null;
          second_driver_license_issue_date?: string | null;
          second_driver_address?: string | null;
          second_driver_phone?: string | null;
          vehicle_make_type: string;
          vehicle_registration_number: string;
          vehicle_departure_date: string;
          vehicle_departure_time: string;
          vehicle_return_date: string;
          vehicle_return_time: string;
          vehicle_departure_location?: string;
          vehicle_return_location?: string;
          vehicle_location: string;
          vehicle_prolongation_date?: string | null;
          vehicle_prolongation_time?: string | null;
          vehicle_price: number;
          vehicle_deposit: number;
          mileage_departure?: number;
          mileage_return?: number;
          mileage_distance?: number;
          mileage_daily_average?: number;
          agent_name: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          contract_number?: string;
          first_driver_name?: string;
          first_driver_birth_date?: string;
          first_driver_birth_place?: string;
          first_driver_cin?: string;
          first_driver_cin_issue_date?: string;
          first_driver_passport?: string;
          first_driver_passport_issue_date?: string;
          first_driver_license_number?: string;
          first_driver_license_issue_date?: string;
          first_driver_address?: string;
          first_driver_phone?: string;
          second_driver_name?: string | null;
          second_driver_birth_date?: string | null;
          second_driver_birth_place?: string | null;
          second_driver_cin?: string | null;
          second_driver_cin_issue_date?: string | null;
          second_driver_passport?: string | null;
          second_driver_passport_issue_date?: string | null;
          second_driver_license_number?: string | null;
          second_driver_license_issue_date?: string | null;
          second_driver_address?: string | null;
          second_driver_phone?: string | null;
          vehicle_make_type?: string;
          vehicle_registration_number?: string;
          vehicle_departure_date?: string;
          vehicle_departure_time?: string;
          vehicle_return_date?: string;
          vehicle_return_time?: string;
          vehicle_departure_location?: string;
          vehicle_return_location?: string;
          vehicle_location?: string;
          vehicle_prolongation_date?: string | null;
          vehicle_prolongation_time?: string | null;
          vehicle_price?: number;
          vehicle_deposit?: number;
          mileage_departure?: number;
          mileage_return?: number;
          mileage_distance?: number;
          mileage_daily_average?: number;
          agent_name?: string;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};