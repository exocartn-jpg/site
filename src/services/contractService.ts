import { supabase } from '../lib/supabase';
import { api, isLocalDb } from '../lib/database';
import { Contract } from '../types/Contract';
import { incrementContractCounter } from '../types/Contract';

export class DatabaseConnectionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'DatabaseConnectionError';
  }
}

const isSupabaseAvailable = () => {
  if (isLocalDb()) {
    return false;
  }

  try {
    const url = import.meta.env.VITE_SUPABASE_URL;
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY;

    return !!(url && key &&
             url !== 'your_supabase_url_here' &&
             key !== 'your_supabase_anon_key_here' &&
             url.startsWith('https://') &&
             key.length > 20);
  } catch {
    return false;
  }
};

const testConnection = async () => {
  if (isLocalDb()) {
    try {
      await api.get('/health');
    } catch (error: any) {
      throw new DatabaseConnectionError(`Erreur de connexion au serveur local: ${error.message}`);
    }
  } else {
    if (!isSupabaseAvailable()) {
      throw new DatabaseConnectionError('Configuration Supabase manquante');
    }

    try {
      const { error } = await supabase.from('contracts').select('count', { count: 'exact', head: true });
      if (error) {
        throw new DatabaseConnectionError(`Erreur de connexion: ${error.message}`);
      }
    } catch (error) {
      if (error instanceof DatabaseConnectionError) {
        throw error;
      }
      throw new DatabaseConnectionError('Impossible de se connecter à la base de données');
    }
  }
};

export const saveContract = async (contract: Contract): Promise<string> => {
  await testConnection();

  const contractData = {
    contract_number: contract.contractNumber,
    first_driver_name: contract.firstDriver.name,
    first_driver_birth_date: contract.firstDriver.birthDate,
    first_driver_birth_place: contract.firstDriver.birthPlace,
    first_driver_cin: contract.firstDriver.cin,
    first_driver_cin_issue_date: contract.firstDriver.cinIssueDate,
    first_driver_passport: contract.firstDriver.passport || null,
    first_driver_passport_issue_date: contract.firstDriver.passportIssueDate || null,
    first_driver_license_number: contract.firstDriver.licenseNumber,
    first_driver_license_issue_date: contract.firstDriver.licenseIssueDate,
    first_driver_address: contract.firstDriver.address,
    first_driver_phone: contract.firstDriver.phone,
    second_driver_name: contract.secondDriver.name || null,
    second_driver_birth_date: contract.secondDriver.birthDate || null,
    second_driver_birth_place: contract.secondDriver.birthPlace || null,
    second_driver_cin: contract.secondDriver.cin || null,
    second_driver_cin_issue_date: contract.secondDriver.cinIssueDate || null,
    second_driver_passport: contract.secondDriver.passport || null,
    second_driver_passport_issue_date: contract.secondDriver.passportIssueDate || null,
    second_driver_license_number: contract.secondDriver.licenseNumber || null,
    second_driver_license_issue_date: contract.secondDriver.licenseIssueDate || null,
    second_driver_address: contract.secondDriver.address || null,
    second_driver_phone: contract.secondDriver.phone || null,
    vehicle_make_type: contract.vehicle.makeType,
    vehicle_registration_number: contract.vehicle.registrationNumber,
    vehicle_departure_date: contract.vehicle.departureDate,
    vehicle_departure_time: contract.vehicle.departureTime,
    vehicle_return_date: contract.vehicle.returnDate,
    vehicle_return_time: contract.vehicle.returnTime,
    vehicle_departure_location: contract.vehicle.departureLocation,
    vehicle_return_location: contract.vehicle.returnLocation,
    vehicle_location: contract.vehicle.location,
    vehicle_prolongation_date: contract.vehicle.prolongationDate || null,
    vehicle_prolongation_time: contract.vehicle.prolongationTime || null,
    vehicle_prolongation_location: contract.vehicle.prolongationLocation || 'TUNIS',
    vehicle_price: contract.vehicle.price,
    vehicle_deposit: contract.vehicle.deposit,
    mileage_departure: contract.mileage.departure,
    mileage_return: contract.mileage.return,
    mileage_distance: contract.mileage.distance,
    mileage_daily_average: contract.mileage.dailyAverage,
    agent_name: contract.agentName,
    payment_status: contract.paymentStatus,
    paid_amount: contract.paidAmount,
    remaining_amount: contract.remainingAmount,
  };

  if (isLocalDb()) {
    try {
      const result = await api.post('/contracts', contractData);
      incrementContractCounter();
      return result.id;
    } catch (error: any) {
      throw new Error(`Erreur lors de la sauvegarde: ${error.message}`);
    }
  } else {
    const { data, error } = await supabase
      .from('contracts')
      .insert(contractData)
      .select('id')
      .single();

    if (error) {
      throw new Error(`Erreur lors de la sauvegarde: ${error.message}`);
    }

    incrementContractCounter();
    return data.id;
  }
};

export const updateContract = async (contractNumber: string, contract: Contract): Promise<void> => {
  await testConnection();

  const contractData = {
    first_driver_name: contract.firstDriver.name,
    first_driver_birth_date: contract.firstDriver.birthDate,
    first_driver_birth_place: contract.firstDriver.birthPlace,
    first_driver_cin: contract.firstDriver.cin,
    first_driver_cin_issue_date: contract.firstDriver.cinIssueDate,
    first_driver_passport: contract.firstDriver.passport || null,
    first_driver_passport_issue_date: contract.firstDriver.passportIssueDate || null,
    first_driver_license_number: contract.firstDriver.licenseNumber,
    first_driver_license_issue_date: contract.firstDriver.licenseIssueDate,
    first_driver_address: contract.firstDriver.address,
    first_driver_phone: contract.firstDriver.phone,
    second_driver_name: contract.secondDriver.name || null,
    second_driver_birth_date: contract.secondDriver.birthDate || null,
    second_driver_birth_place: contract.secondDriver.birthPlace || null,
    second_driver_cin: contract.secondDriver.cin || null,
    second_driver_cin_issue_date: contract.secondDriver.cinIssueDate || null,
    second_driver_passport: contract.secondDriver.passport || null,
    second_driver_passport_issue_date: contract.secondDriver.passportIssueDate || null,
    second_driver_license_number: contract.secondDriver.licenseNumber || null,
    second_driver_license_issue_date: contract.secondDriver.licenseIssueDate || null,
    second_driver_address: contract.secondDriver.address || null,
    second_driver_phone: contract.secondDriver.phone || null,
    vehicle_make_type: contract.vehicle.makeType,
    vehicle_registration_number: contract.vehicle.registrationNumber,
    vehicle_departure_date: contract.vehicle.departureDate,
    vehicle_departure_time: contract.vehicle.departureTime,
    vehicle_return_date: contract.vehicle.returnDate,
    vehicle_return_time: contract.vehicle.returnTime,
    vehicle_departure_location: contract.vehicle.departureLocation,
    vehicle_return_location: contract.vehicle.returnLocation,
    vehicle_location: contract.vehicle.location,
    vehicle_prolongation_date: contract.vehicle.prolongationDate || null,
    vehicle_prolongation_time: contract.vehicle.prolongationTime || null,
    vehicle_prolongation_location: contract.vehicle.prolongationLocation || 'TUNIS',
    vehicle_price: contract.vehicle.price,
    vehicle_deposit: contract.vehicle.deposit,
    mileage_departure: contract.mileage.departure,
    mileage_return: contract.mileage.return,
    mileage_distance: contract.mileage.distance,
    mileage_daily_average: contract.mileage.dailyAverage,
    agent_name: contract.agentName,
    payment_status: contract.paymentStatus,
    paid_amount: contract.paidAmount,
    remaining_amount: contract.remainingAmount,
  };

  if (isLocalDb()) {
    try {
      await api.put(`/contracts/${contractNumber}`, contractData);
    } catch (error: any) {
      throw new Error(`Erreur lors de la modification: ${error.message}`);
    }
  } else {
    const { error } = await supabase
      .from('contracts')
      .update({ ...contractData, updated_at: new Date().toISOString() })
      .eq('contract_number', contractNumber);

    if (error) {
      throw new Error(`Erreur lors de la modification: ${error.message}`);
    }
  }
};

export const getAllContracts = async () => {
  await testConnection();

  if (isLocalDb()) {
    try {
      const contracts = await api.get('/contracts');
      return contracts;
    } catch (error: any) {
      throw new DatabaseConnectionError(`Erreur lors du chargement: ${error.message}`);
    }
  } else {
    try {
      // Remove the default limit by using range
      const { data, error } = await supabase
        .from('contracts')
        .select('*')
        .order('created_at', { ascending: false })
        .range(0, 999999);

      if (error) {
        throw new Error(`Erreur lors du chargement: ${error.message}`);
      }

      return data;
    } catch (error) {
      if (error instanceof DatabaseConnectionError) {
        throw error;
      }
      throw new DatabaseConnectionError(`Erreur lors du chargement: ${error.message || 'Failed to fetch'}`);
    }
  }
};

export const getContractsPaginated = async (
  page: number = 1,
  pageSize: number = 20,
  searchTerm: string = '',
  sortBy: 'date' | 'name' = 'date'
) => {
  await testConnection();

  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  if (isLocalDb()) {
    try {
      let endpoint = `/contracts?limit=${pageSize}&offset=${from}&search=${encodeURIComponent(searchTerm)}&sort=${sortBy}`;
      const contracts = await api.get(endpoint);

      // Get total count from a separate endpoint
      const countResponse = await api.get('/contracts/count');
      const totalCount = countResponse.count || 0;

      return {
        data: contracts,
        totalCount,
        page,
        pageSize,
        totalPages: Math.ceil(totalCount / pageSize)
      };
    } catch (error: any) {
      throw new DatabaseConnectionError(`Erreur lors du chargement: ${error.message}`);
    }
  } else {
    try {
      let query = supabase
        .from('contracts')
        .select('*', { count: 'exact' });

      // Apply search filter
      if (searchTerm) {
        query = query.or(
          `first_driver_name.ilike.%${searchTerm}%,` +
          `contract_number.ilike.%${searchTerm}%,` +
          `first_driver_cin.ilike.%${searchTerm}%,` +
          `vehicle_make_type.ilike.%${searchTerm}%,` +
          `vehicle_registration_number.ilike.%${searchTerm}%`
        );
      }

      // Apply sorting
      if (sortBy === 'date') {
        query = query.order('created_at', { ascending: false });
      } else {
        query = query.order('first_driver_name', { ascending: true });
      }

      // Apply pagination
      const { data, error, count } = await query.range(from, to);

      if (error) {
        throw new Error(`Erreur lors du chargement: ${error.message}`);
      }

      return {
        data: data || [],
        totalCount: count || 0,
        page,
        pageSize,
        totalPages: Math.ceil((count || 0) / pageSize)
      };
    } catch (error) {
      if (error instanceof DatabaseConnectionError) {
        throw error;
      }
      throw new DatabaseConnectionError(`Erreur lors du chargement: ${error.message || 'Failed to fetch'}`);
    }
  }
};

export const getTodayContractsCount = async () => {
  await testConnection();

  const todayDate = new Date().toISOString().split('T')[0];

  if (isLocalDb()) {
    try {
      const response = await api.get(`/contracts/count?return_date=${todayDate}`);
      return response.count || 0;
    } catch (error: any) {
      console.error('Error fetching today count:', error);
      return 0;
    }
  } else {
    try {
      const { count, error } = await supabase
        .from('contracts')
        .select('*', { count: 'exact', head: true })
        .eq('vehicle_return_date', todayDate);

      if (error) {
        console.error('Error fetching today count:', error);
        return 0;
      }

      return count || 0;
    } catch (error) {
      console.error('Error fetching today count:', error);
      return 0;
    }
  }
};

export const getTodayContractsPaginated = async (
  page: number = 1,
  pageSize: number = 20,
  sortBy: 'date' | 'name' = 'date'
) => {
  await testConnection();

  const todayDate = new Date().toISOString().split('T')[0];
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  if (isLocalDb()) {
    try {
      let endpoint = `/contracts?limit=${pageSize}&offset=${from}&return_date=${todayDate}&sort=${sortBy}`;
      const contracts = await api.get(endpoint);

      const countResponse = await api.get(`/contracts/count?return_date=${todayDate}`);
      const totalCount = countResponse.count || 0;

      return {
        data: contracts,
        totalCount,
        page,
        pageSize,
        totalPages: Math.ceil(totalCount / pageSize)
      };
    } catch (error: any) {
      throw new DatabaseConnectionError(`Erreur lors du chargement: ${error.message}`);
    }
  } else {
    try {
      let query = supabase
        .from('contracts')
        .select('*', { count: 'exact' })
        .eq('vehicle_return_date', todayDate);

      // Apply sorting
      if (sortBy === 'date') {
        query = query.order('created_at', { ascending: false });
      } else {
        query = query.order('first_driver_name', { ascending: true });
      }

      // Apply pagination
      const { data, error, count } = await query.range(from, to);

      if (error) {
        throw new Error(`Erreur lors du chargement: ${error.message}`);
      }

      return {
        data: data || [],
        totalCount: count || 0,
        page,
        pageSize,
        totalPages: Math.ceil((count || 0) / pageSize)
      };
    } catch (error) {
      if (error instanceof DatabaseConnectionError) {
        throw error;
      }
      throw new DatabaseConnectionError(`Erreur lors du chargement: ${error.message || 'Failed to fetch'}`);
    }
  }
};

export const getContractById = async (id: string) => {
  await testConnection();

  if (isLocalDb()) {
    const contract = await api.get(`/contracts/${id}`);
    return contract;
  } else {
    const { data, error } = await supabase
      .from('contracts')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      throw new Error(`Erreur lors du chargement: ${error.message}`);
    }

    return data;
  }
};

export const deleteContract = async (id: string) => {
  await testConnection();

  if (isLocalDb()) {
    await api.delete(`/contracts/${id}`);
  } else {
    const { error } = await supabase
      .from('contracts')
      .delete()
      .eq('id', id);

    if (error) {
      throw new Error(`Erreur lors de la suppression: ${error.message}`);
    }
  }
};

export const convertDbToContract = (dbContract: any): Contract => {
  return {
    contractNumber: dbContract.contract_number,
    firstDriver: {
      name: dbContract.first_driver_name,
      birthDate: dbContract.first_driver_birth_date,
      birthPlace: dbContract.first_driver_birth_place,
      cin: dbContract.first_driver_cin,
      cinIssueDate: dbContract.first_driver_cin_issue_date || '',
      passport: dbContract.first_driver_passport || '',
      passportIssueDate: dbContract.first_driver_passport_issue_date || '',
      licenseNumber: dbContract.first_driver_license_number,
      licenseIssueDate: dbContract.first_driver_license_issue_date,
      address: dbContract.first_driver_address,
      phone: dbContract.first_driver_phone,
    },
    secondDriver: {
      name: dbContract.second_driver_name || '',
      birthDate: dbContract.second_driver_birth_date || '',
      birthPlace: dbContract.second_driver_birth_place || '',
      cin: dbContract.second_driver_cin || '',
      cinIssueDate: dbContract.second_driver_cin_issue_date || '',
      passport: dbContract.second_driver_passport || '',
      passportIssueDate: dbContract.second_driver_passport_issue_date || '',
      licenseNumber: dbContract.second_driver_license_number || '',
      licenseIssueDate: dbContract.second_driver_license_issue_date || '',
      address: dbContract.second_driver_address || '',
      phone: dbContract.second_driver_phone || '',
    },
    vehicle: {
      makeType: dbContract.vehicle_make_type,
      registrationNumber: dbContract.vehicle_registration_number,
      departureDate: dbContract.vehicle_departure_date,
      departureTime: dbContract.vehicle_departure_time,
      returnDate: dbContract.vehicle_return_date,
      returnTime: dbContract.vehicle_return_time,
      departureLocation: dbContract.vehicle_departure_location || 'TUNIS',
      returnLocation: dbContract.vehicle_return_location || 'TUNIS',
      location: dbContract.vehicle_location || 'TUNIS',
      prolongationDate: dbContract.vehicle_prolongation_date || '',
      prolongationTime: dbContract.vehicle_prolongation_time || '',
      prolongationLocation: dbContract.vehicle_prolongation_location || 'TUNIS',
      price: dbContract.vehicle_price,
      deposit: dbContract.vehicle_deposit,
    },
    mileage: {
      departure: dbContract.mileage_departure || 0,
      return: dbContract.mileage_return || 0,
      distance: dbContract.mileage_distance || 0,
      dailyAverage: dbContract.mileage_daily_average || 0,
    },
    fuel: {
      departure: '',
      return: '',
    },
    agentName: dbContract.agent_name,
    agentSignature: '',
    paymentStatus: dbContract.payment_status || 'unpaid',
    paidAmount: dbContract.paid_amount || 0,
    remainingAmount: dbContract.remaining_amount || 0,
  };
};
