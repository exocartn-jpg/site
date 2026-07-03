import React from 'react';
import { Driver } from '../types/Contract';
import { FormSection } from './FormSection';
import { AutofillInput } from './AutofillInput';
import { AutofillSelect } from './AutofillSelect';

interface DriverFormProps {
  driver: Driver;
  onChange: (driver: Driver) => void;
  title: string;
  isFirstDriver?: boolean;
}

export const DriverForm: React.FC<DriverFormProps> = ({ driver, onChange, title, isFirstDriver = false }) => {
  const handleChange = (field: keyof Driver, value: string) => {
    onChange({ ...driver, [field]: value });
  };

  const handleClientSelect = (clientData: any) => {
    onChange({
      name: clientData.name,
      birthDate: clientData.birthDate,
      birthPlace: clientData.birthPlace,
      cin: clientData.cin,
      cinIssueDate: clientData.cinIssueDate || '',
      passport: clientData.passport || '',
      passportIssueDate: clientData.passportIssueDate || '',
      licenseNumber: clientData.licenseNumber,
      licenseIssueDate: clientData.licenseIssueDate,
      address: clientData.address,
      phone: clientData.phone,
    });
  };
  const driverPrefix = title.includes('Premier') ? 'first_driver' : 'second_driver';
  
  return (
    <FormSection title={title}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AutofillSelect
          label="Nom et Prénom / Name"
          value={driver.name}
          onChange={(value) => handleChange('name', value)}
          onClientSelect={handleClientSelect}
          fieldPath={`${driverPrefix}_name`}
          type="client"
          placeholder="Sélectionner ou saisir un client..."
          required={isFirstDriver}
        />
        <AutofillInput
          label="Date de naissance / Birth Date"
          value={driver.birthDate}
          onChange={(value) => handleChange('birthDate', value)}
          fieldPath={`${driverPrefix}_birth_date`}
          type="date"
          required
        />
        <AutofillInput
          label="Lieu de naissance / Birth Place"
          value={driver.birthPlace}
          onChange={(value) => handleChange('birthPlace', value)}
          fieldPath={`${driverPrefix}_birth_place`}
          required
        />
        <AutofillInput
          label="CIN"
          value={driver.cin}
          onChange={(value) => handleChange('cin', value)}
          fieldPath={`${driverPrefix}_cin`}
          onClientSelect={handleClientSelect}
          type="cin"
          required
        />
        <AutofillInput
          label="CIN délivré le / CIN Issued"
          value={driver.cinIssueDate}
          onChange={(value) => handleChange('cinIssueDate', value)}
          fieldPath={`${driverPrefix}_cin_issue_date`}
          type="date"
          required
        />
        <AutofillInput
          label="Passeport / Passport"
          value={driver.passport}
          onChange={(value) => handleChange('passport', value)}
          fieldPath={`${driverPrefix}_passport`}
        />
        <AutofillInput
          label="Passeport délivré le / Passport Issued"
          value={driver.passportIssueDate}
          onChange={(value) => handleChange('passportIssueDate', value)}
          fieldPath={`${driverPrefix}_passport_issue_date`}
          type="date"
        />
        <AutofillInput
          label="Permis de Conduire N° / License Number"
          value={driver.licenseNumber}
          onChange={(value) => handleChange('licenseNumber', value)}
          fieldPath={`${driverPrefix}_license_number`}
          required
        />
        <AutofillInput
          label="Permis délivré le / License Issued"
          value={driver.licenseIssueDate}
          onChange={(value) => handleChange('licenseIssueDate', value)}
          fieldPath={`${driverPrefix}_license_issue_date`}
          type="date"
          required
        />
        <AutofillInput
          label="Téléphone"
          value={driver.phone}
          onChange={(value) => handleChange('phone', value)}
          fieldPath={`${driverPrefix}_phone`}
          required
        />
        <AutofillInput
          label="Adresse"
          value={driver.address}
          onChange={(value) => handleChange('address', value)}
          fieldPath={`${driverPrefix}_address`}
          required
        />
      </div>
    </FormSection>
  );
};