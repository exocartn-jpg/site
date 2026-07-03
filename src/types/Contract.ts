export interface Driver {
  name: string;
  birthDate: string;
  birthPlace: string;
  cin: string;
  cinIssueDate: string;
  passport: string;
  passportIssueDate: string;
  licenseNumber: string;
  licenseIssueDate: string;
  address: string;
  phone: string;
}

export interface Vehicle {
  makeType: string;
  registrationNumber: string;
  departureDate: string;
  departureTime: string;
  returnDate: string;
  returnTime: string;
  departureLocation: string;
  returnLocation: string;
  location: string;
  prolongationDate: string;
  prolongationTime: string;
  prolongationLocation: string;
  price: number;
  deposit: number;
}

export interface Mileage {
  departure: number;
  return: number;
  distance: number;
  dailyAverage: number;
}

export interface Fuel {
  departure: string;
  return: string;
}

export type PaymentStatus = 'paid' | 'partial' | 'unpaid';

export interface Contract {
  contractNumber: string;
  firstDriver: Driver;
  secondDriver: Driver;
  vehicle: Vehicle;
  mileage: Mileage;
  fuel: Fuel;
  agentName: string;
  agentSignature: string;
  paymentStatus: PaymentStatus;
  paidAmount: number;
  remainingAmount: number;
}

export const generateContractNumber = (): string => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0'); // 01-12
  const year = now.getFullYear();

  // Get the current counter from localStorage
  const currentPeriod = `${month}/${year}`;
  const lastPeriodKey = 'contract_last_period';
  const counterKey = 'contract_counter';

  const lastPeriod = localStorage.getItem(lastPeriodKey);
  let counter = parseInt(localStorage.getItem(counterKey) || '0', 10);

  // Reset counter if we're in a new month/year period
  if (lastPeriod !== currentPeriod) {
    counter = 0;
    localStorage.setItem(lastPeriodKey, currentPeriod);
  }

  // Format as 5-digit number (00001, 00002, etc.)
  const sequentialNumber = (counter + 1).toString().padStart(5, '0');

  return `${month}/${year}/${sequentialNumber}`;
};

export const incrementContractCounter = (): void => {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const year = now.getFullYear();
  const currentPeriod = `${month}/${year}`;
  const lastPeriodKey = 'contract_last_period';
  const counterKey = 'contract_counter';

  const lastPeriod = localStorage.getItem(lastPeriodKey);
  let counter = parseInt(localStorage.getItem(counterKey) || '0', 10);

  // Reset counter if we're in a new month/year period
  if (lastPeriod !== currentPeriod) {
    counter = 0;
    localStorage.setItem(lastPeriodKey, currentPeriod);
  }

  // Increment counter
  counter += 1;
  localStorage.setItem(counterKey, counter.toString());
};

export const initializeCounterFromDatabase = async (contracts: any[]): Promise<void> => {
  const now = new Date();
  const currentMonth = String(now.getMonth() + 1).padStart(2, '0');
  const currentYear = now.getFullYear();
  const currentPeriod = `${currentMonth}/${currentYear}`;
  const lastPeriodKey = 'contract_last_period';
  const counterKey = 'contract_counter';

  // Filter contracts for current month/year
  const currentMonthContracts = contracts.filter(c => {
    if (!c.contract_number) return false;
    return c.contract_number.startsWith(`${currentMonth}/${currentYear}`);
  });

  if (currentMonthContracts.length > 0) {
    // Find the maximum sequential number
    let maxNumber = 0;
    currentMonthContracts.forEach(contract => {
      const parts = contract.contract_number.split('/');
      const sequentialNumber = parseInt(parts[2], 10);
      if (sequentialNumber > maxNumber) {
        maxNumber = sequentialNumber;
      }
    });
    localStorage.setItem(counterKey, maxNumber.toString());
    localStorage.setItem(lastPeriodKey, currentPeriod);
  } else {
    // No contracts in current period, reset counter
    localStorage.setItem(counterKey, '0');
    localStorage.setItem(lastPeriodKey, currentPeriod);
  }
};

export const createEmptyContract = (): Contract => ({
  contractNumber: generateContractNumber(),
  firstDriver: {
    name: '',
    birthDate: '',
    birthPlace: '',
    cin: '',
    cinIssueDate: '',
    passport: '',
    passportIssueDate: '',
    licenseNumber: '',
    licenseIssueDate: '',
    address: '',
    phone: ''
  },
  secondDriver: {
    name: '',
    birthDate: '',
    birthPlace: '',
    cin: '',
    cinIssueDate: '',
    passport: '',
    passportIssueDate: '',
    licenseNumber: '',
    licenseIssueDate: '',
    address: '',
    phone: ''
  },
  vehicle: {
    makeType: '',
    registrationNumber: '',
    departureDate: '',
    departureTime: '',
    returnDate: '',
    returnTime: '',
    departureLocation: 'TUNIS',
    returnLocation: 'TUNIS',
    location: 'TUNIS',
    prolongationDate: '',
    prolongationTime: '',
    prolongationLocation: 'TUNIS',
    price: 0,
    deposit: 0
  },
  mileage: {
    departure: 0,
    return: 0,
    distance: 0,
    dailyAverage: 0
  },
  fuel: {
    departure: '',
    return: ''
  },
  agentName: '',
  agentSignature: '',
  paymentStatus: 'unpaid',
  paidAmount: 0,
  remainingAmount: 0
});