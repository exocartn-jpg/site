import React from 'react';
import { Vehicle, Mileage, PaymentStatus } from '../types/Contract';
import { FormSection } from './FormSection';
import { AutofillInput } from './AutofillInput';
import { AutofillSelect } from './AutofillSelect';

interface VehicleFormProps {
  vehicle: Vehicle;
  onChange: (vehicle: Vehicle) => void;
  mileage: Mileage;
  onMileageChange: (field: string, value: number) => void;
  agentName: string;
  onAgentNameChange: (name: string) => void;
  paymentStatus: PaymentStatus;
  onPaymentStatusChange: (status: PaymentStatus) => void;
  paidAmount: number;
  onPaidAmountChange: (amount: number) => void;
}

export const VehicleForm: React.FC<VehicleFormProps> = ({
  vehicle,
  onChange,
  mileage,
  onMileageChange,
  agentName,
  onAgentNameChange,
  paymentStatus,
  onPaymentStatusChange,
  paidAmount,
  onPaidAmountChange
}) => {
  const handleChange = (field: keyof Vehicle, value: string | number) => {
    const updatedVehicle = { ...vehicle, [field]: value };
    
    // Auto-fill prolongation location when main location is set
    if (field === 'prolongationLocation' && typeof value === 'string') {
      updatedVehicle.location = value;
    }
    
    // Auto-fill return time when departure time is set
    if (field === 'departureTime' && typeof value === 'string' && value) {
      const departureTime = value;
      if (departureTime.match(/^\d{2}:\d{2}$/)) {
        const [hours, minutes] = departureTime.split(':').map(Number);
        const departureDate = new Date();
        departureDate.setHours(hours, minutes, 0, 0);
        
        // Add 15 minutes
        const returnDate = new Date(departureDate.getTime() + 15 * 60 * 1000);
        const returnTime = `${returnDate.getHours().toString().padStart(2, '0')}:${returnDate.getMinutes().toString().padStart(2, '0')}`;
        
        updatedVehicle.returnTime = returnTime;
      }
    }
    
    onChange(updatedVehicle);
  };

  // Format registration number to add "TU" after 4 digits
  const formatRegistrationNumber = (value: string) => {
    // Remove any existing "TU" to avoid duplication
    const cleanValue = value.replace(/TU/g, '');
    
    // If we have exactly 4 digits, add "TU"
    if (/^\d{4}$/.test(cleanValue)) {
      return cleanValue + 'TU';
    }
    
    // If we have 4 digits followed by other characters, keep as is
    if (/^\d{4}/.test(cleanValue)) {
      return value;
    }
    
    return cleanValue;
  };
  return (
    <div className="space-y-6">
      <FormSection title="Véhicule">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <AutofillInput
            label="Marque & Type"
            value={vehicle.makeType}
            onChange={(value) => handleChange('makeType', value)}
            fieldPath="vehicle_make_type"
            required
          />
          <AutofillInput
            label="Matricule"
            value={vehicle.registrationNumber}
            onChange={(value) => handleChange('registrationNumber', value)}
            fieldPath="vehicle_registration_number"
            formatValue={formatRegistrationNumber}
            required
          />
          <AutofillInput
            label="Date de départ"
            value={vehicle.departureDate}
            onChange={(value) => handleChange('departureDate', value)}
            fieldPath="vehicle_departure_date"
            type="date"
            required
          />
          <AutofillInput
            label="Heure de départ"
            value={vehicle.departureTime}
            onChange={(value) => handleChange('departureTime', value)}
            fieldPath="vehicle_departure_time"
            type="time"
            required
          />
          <AutofillInput
            label="Date de retour"
            value={vehicle.returnDate}
            onChange={(value) => handleChange('returnDate', value)}
            fieldPath="vehicle_return_date"
            type="date"
            required
          />
          <AutofillInput
            label="Heure de retour"
            value={vehicle.returnTime}
            onChange={(value) => handleChange('returnTime', value)}
            fieldPath="vehicle_return_time"
            type="time"
            required
          />
          <AutofillInput
            label="Lieu de départ / مكان المغادرة"
            value={vehicle.departureLocation}
            onChange={(value) => handleChange('departureLocation', value)}
            fieldPath="vehicle_departure_location"
            placeholder="TUNIS"
            required
          />
          <AutofillInput
            label="Lieu de retour / مكان العودة"
            value={vehicle.returnLocation}
            onChange={(value) => handleChange('returnLocation', value)}
            fieldPath="vehicle_return_location"
            placeholder="TUNIS"
            required
          />
          <AutofillInput
            label="Prolongation / مكان التمديد"
            value={vehicle.prolongationLocation}
            onChange={(value) => handleChange('prolongationLocation', value)}
            fieldPath="vehicle_prolongation_location"
            placeholder="TUNIS"
            required
          />
          <div className="grid grid-cols-2 gap-2">
            <AutofillInput
              label="Prolongation Date"
              value={vehicle.prolongationDate}
              onChange={(value) => handleChange('prolongationDate', value)}
              fieldPath="vehicle_prolongation_date"
              type="date"
            />
            <AutofillInput
              label="Prolongation Heure"
              value={vehicle.prolongationTime}
              onChange={(value) => handleChange('prolongationTime', value)}
              fieldPath="vehicle_prolongation_time"
              type="time"
            />
          </div>
          <AutofillInput
            label="Lieu / المكان"
            value={vehicle.location}
            onChange={(value) => handleChange('location', value)}
            fieldPath="vehicle_location"
            placeholder="TUNIS"
          />
          <AutofillInput
            label="Prix"
            value={vehicle.price}
            onChange={(value) => handleChange('price', parseFloat(value) || 0)}
            fieldPath="vehicle_price"
            type="text"
            suffix="TND"
            required
          />
          <AutofillInput
            label="Cautionnement"
            value={vehicle.deposit}
            onChange={(value) => handleChange('deposit', parseFloat(value) || 0)}
            fieldPath="vehicle_deposit"
            type="text"
            suffix="TND"
            required
          />
        </div>
      <FormSection title="Kilométrage">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <AutofillInput
            label="Départ"
            value={mileage.departure}
            onChange={(value) => onMileageChange('departure', parseFloat(value) || 0)}
            fieldPath="mileage_departure"
            type="text"
          />
          <AutofillInput
            label="Retour"
            value={mileage.return}
            onChange={(value) => onMileageChange('return', parseFloat(value) || 0)}
            fieldPath="mileage_return"
            type="text"
          />
          <AutofillInput
            label="Distance"
            value={mileage.distance}
            onChange={(value) => onMileageChange('distance', parseFloat(value) || 0)}
            fieldPath="mileage_distance"
            type="text"
          />
          <AutofillInput
            label="Moyen/Jour"
            value={mileage.dailyAverage}
            onChange={(value) => onMileageChange('dailyAverage', parseFloat(value) || 0)}
            fieldPath="mileage_daily_average"
            type="text"
          />
        </div>
      </FormSection>
      </FormSection>
      <FormSection title="Agent">
        <div className="max-w-md">
          <AutofillSelect
            label="Nom de l'agent"
            value={agentName}
            onChange={onAgentNameChange}
            fieldPath="agent_name"
            type="agent"
            predefinedOptions={['Ghazi Bouraoui', 'Firas Mejri','Nadhir Mrabti']}
            placeholder="Ghazi Bouraoui"
            required
          />
        </div>
      </FormSection>

      <FormSection title="Paiement">
        <div className="space-y-4">
          <div className="max-w-md">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Statut de paiement
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => {
                  onPaymentStatusChange('paid');
                  onPaidAmountChange(vehicle.price);
                }}
                className={`px-4 py-3 rounded-lg border transition-all ${
                  paymentStatus === 'paid'
                    ? 'bg-green-800 border-green-500 text-white'
                    : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <div className="text-center">
                  <div className="text-lg font-semibold">Payé</div>
                  <div className="text-xs mt-1">Totalité</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  onPaymentStatusChange('partial');
                  onPaidAmountChange(0);
                }}
                className={`px-4 py-3 rounded-lg border transition-all ${
                  paymentStatus === 'partial'
                    ? 'bg-orange-800 border-orange-500 text-white'
                    : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <div className="text-center">
                  <div className="text-lg font-semibold">Partiel</div>
                  <div className="text-xs mt-1">Tranche</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => {
                  onPaymentStatusChange('unpaid');
                  onPaidAmountChange(0);
                }}
                className={`px-4 py-3 rounded-lg border transition-all ${
                  paymentStatus === 'unpaid'
                    ? 'bg-red-800 border-red-500 text-white'
                    : 'bg-gray-800 border-gray-700 text-gray-300 hover:bg-gray-700'
                }`}
              >
                <div className="text-center">
                  <div className="text-lg font-semibold">Non Payé</div>
                  <div className="text-xs mt-1">En attente</div>
                </div>
              </button>
            </div>
          </div>

          {paymentStatus === 'partial' && (
            <div className="max-w-md mt-4">
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Montant payé
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={paidAmount}
                  onChange={(e) => onPaidAmountChange(parseFloat(e.target.value) || 0)}
                  className="w-full px-4 py-2 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 pr-16"
                  min="0"
                  max={vehicle.price}
                  step="0.01"
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
                  TND
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2">
                <div className="bg-green-900 bg-opacity-30 border border-green-700 rounded-lg p-3">
                  <div className="text-green-300 text-xs">Payé</div>
                  <div className="text-green-400 font-semibold">
                    {paidAmount.toLocaleString('fr-FR')} TND
                  </div>
                </div>
                <div className="bg-red-900 bg-opacity-30 border border-red-700 rounded-lg p-3">
                  <div className="text-red-300 text-xs">Reste à payer</div>
                  <div className="text-red-400 font-semibold">
                    {Math.max(0, vehicle.price - paidAmount).toLocaleString('fr-FR')} TND
                  </div>
                </div>
              </div>

              <div className="mt-2">
                <div className="bg-gray-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-orange-600 to-orange-400 transition-all"
                    style={{ width: `${Math.min(100, (paidAmount / vehicle.price) * 100)}%` }}
                  />
                </div>
                <div className="text-center text-xs text-gray-400 mt-1">
                  {((paidAmount / vehicle.price) * 100).toFixed(1)}% payé
                </div>
              </div>
            </div>
          )}

          {paymentStatus === 'paid' && (
            <div className="max-w-md mt-4 bg-green-900 bg-opacity-30 border border-green-700 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-green-300 text-sm">Contrat entièrement payé</div>
                  <div className="text-green-400 font-bold text-lg">
                    {vehicle.price.toLocaleString('fr-FR')} TND
                  </div>
                </div>
                <div className="flex items-center justify-center w-12 h-12 bg-green-600 rounded-full">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>
          )}

          {paymentStatus === 'unpaid' && (
            <div className="max-w-md mt-4 bg-red-900 bg-opacity-30 border border-red-700 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-red-300 text-sm">Paiement en attente</div>
                  <div className="text-red-400 font-bold text-lg">
                    {vehicle.price.toLocaleString('fr-FR')} TND
                  </div>
                </div>
                <div className="flex items-center justify-center w-12 h-12 bg-red-600 rounded-full">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
            </div>
          )}
        </div>
      </FormSection>
    </div>
  );
};