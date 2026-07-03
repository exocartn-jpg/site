import React, { useState, useEffect } from 'react';
import { getAllContracts } from '../services/contractService';
import { DollarSign, TrendingUp, Calendar, CheckCircle, Clock, AlertCircle } from 'lucide-react';

interface FinanceStats {
  totalIncome: number;
  totalDeposits: number;
  totalContracts: number;
  averageRental: number;
  monthlyBreakdown: { [key: string]: number };
  paidAmount: number;
  unpaidAmount: number;
  partialAmount: number;
  paidContracts: number;
  unpaidContracts: number;
  partialContracts: number;
}

export const FinanceTab: React.FC<{ refreshTrigger: number }> = ({ refreshTrigger }) => {
  const [stats, setStats] = useState<FinanceStats>({
    totalIncome: 0,
    totalDeposits: 0,
    totalContracts: 0,
    averageRental: 0,
    monthlyBreakdown: {},
    paidAmount: 0,
    unpaidAmount: 0,
    partialAmount: 0,
    paidContracts: 0,
    unpaidContracts: 0,
    partialContracts: 0
  });
  const [loading, setLoading] = useState(true);
  const [selectedMonth, setSelectedMonth] = useState<string>('');

  useEffect(() => {
    const loadFinanceData = async () => {
      try {
        setLoading(true);
        const contracts = await getAllContracts();

        let totalIncome = 0;
        let totalDeposits = 0;
        let paidAmount = 0;
        let unpaidAmount = 0;
        let partialAmount = 0;
        let paidContracts = 0;
        let unpaidContracts = 0;
        let partialContracts = 0;
        const monthlyBreakdown: { [key: string]: number } = {};

        contracts.forEach((contract: any) => {
          const price = contract.vehicle_price || 0;
          const deposit = contract.vehicle_deposit || 0;
          const paymentStatus = contract.payment_status || 'unpaid';
          const contractPaidAmount = contract.paid_amount || 0;

          totalIncome += price;
          totalDeposits += deposit;

          // Payment tracking
          if (paymentStatus === 'paid') {
            paidAmount += price;
            paidContracts++;
          } else if (paymentStatus === 'partial') {
            partialAmount += contractPaidAmount;
            partialContracts++;
          } else {
            unpaidAmount += price;
            unpaidContracts++;
          }

          // Group by month
          const monthKey = contract.contract_number?.split('/').slice(0, 2).join('/') || 'Unknown';
          monthlyBreakdown[monthKey] = (monthlyBreakdown[monthKey] || 0) + price;
        });

        const averageRental = contracts.length > 0 ? totalIncome / contracts.length : 0;

        setStats({
          totalIncome,
          totalDeposits,
          totalContracts: contracts.length,
          averageRental,
          monthlyBreakdown,
          paidAmount,
          unpaidAmount,
          partialAmount,
          paidContracts,
          unpaidContracts,
          partialContracts
        });

        // Set default selected month to the latest
        const months = Object.keys(monthlyBreakdown).sort().reverse();
        if (months.length > 0) {
          setSelectedMonth(months[0]);
        }
      } catch (err) {
        console.error('Failed to load finance data:', err);
      } finally {
        setLoading(false);
      }
    };

    loadFinanceData();
  }, [refreshTrigger]);

  if (loading) {
    return (
      <div className="bg-gray-950 border border-gray-800 rounded-lg shadow-md p-6 text-center text-gray-400">
        Chargement des données...
      </div>
    );
  }

  const monthlyIncome = selectedMonth ? stats.monthlyBreakdown[selectedMonth] : 0;

  return (
    <div className="space-y-6">
      {/* Payment Summary Cards */}
      <div className="bg-gray-950 border border-gray-800 rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Statut des Paiements</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gradient-to-br from-green-900 to-green-800 border border-green-700 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <CheckCircle className="h-5 w-5 text-green-300" />
                  <p className="text-green-200 text-sm font-medium">Contrats Payés</p>
                </div>
                <p className="text-2xl font-bold text-white">
                  {stats.paidAmount.toLocaleString('fr-FR', { style: 'currency', currency: 'TND' })}
                </p>
                <p className="text-green-300 text-xs mt-1">{stats.paidContracts} contrat{stats.paidContracts !== 1 ? 's' : ''}</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-orange-900 to-orange-800 border border-orange-700 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Clock className="h-5 w-5 text-orange-300" />
                  <p className="text-orange-200 text-sm font-medium">Paiements Partiels</p>
                </div>
                <p className="text-2xl font-bold text-white">
                  {stats.partialAmount.toLocaleString('fr-FR', { style: 'currency', currency: 'TND' })}
                </p>
                <p className="text-orange-300 text-xs mt-1">{stats.partialContracts} contrat{stats.partialContracts !== 1 ? 's' : ''}</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-red-900 to-red-800 border border-red-700 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <AlertCircle className="h-5 w-5 text-red-300" />
                  <p className="text-red-200 text-sm font-medium">Contrats Non Payés</p>
                </div>
                <p className="text-2xl font-bold text-white">
                  {stats.unpaidAmount.toLocaleString('fr-FR', { style: 'currency', currency: 'TND' })}
                </p>
                <p className="text-red-300 text-xs mt-1">{stats.unpaidContracts} contrat{stats.unpaidContracts !== 1 ? 's' : ''}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Payment Progress Bar */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Progression des paiements</span>
            <span className="text-sm text-gray-400">
              {((stats.paidAmount + stats.partialAmount) / stats.totalIncome * 100).toFixed(1)}% collecté
            </span>
          </div>
          <div className="w-full bg-gray-800 rounded-full h-4 overflow-hidden flex">
            <div
              className="bg-green-600 h-full transition-all"
              style={{ width: `${(stats.paidAmount / stats.totalIncome) * 100}%` }}
            />
            <div
              className="bg-orange-600 h-full transition-all"
              style={{ width: `${(stats.partialAmount / stats.totalIncome) * 100}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500">
            <span>Payé: {stats.paidAmount.toLocaleString('fr-FR')} TND</span>
            <span>Partiel: {stats.partialAmount.toLocaleString('fr-FR')} TND</span>
            <span>Reste: {(stats.totalIncome - stats.paidAmount - stats.partialAmount).toLocaleString('fr-FR')} TND</span>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-green-900 to-green-800 border border-green-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-200 text-sm font-medium">Revenu Total</p>
              <p className="text-3xl font-bold text-white mt-2">
                {stats.totalIncome.toLocaleString('fr-FR', { style: 'currency', currency: 'TND' })}
              </p>
              <p className="text-green-300 text-xs mt-2">{stats.totalContracts} contrats</p>
            </div>
            <DollarSign className="h-12 w-12 text-green-300 opacity-50" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-900 to-blue-800 border border-blue-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-200 text-sm font-medium">Dépôts de Garantie</p>
              <p className="text-3xl font-bold text-white mt-2">
                {stats.totalDeposits.toLocaleString('fr-FR', { style: 'currency', currency: 'TND' })}
              </p>
              <p className="text-blue-300 text-xs mt-2">Fonds retenus</p>
            </div>
            <TrendingUp className="h-12 w-12 text-blue-300 opacity-50" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-900 to-purple-800 border border-purple-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-200 text-sm font-medium">Location Moyenne</p>
              <p className="text-3xl font-bold text-white mt-2">
                {stats.averageRental.toLocaleString('fr-FR', { style: 'currency', currency: 'TND', maximumFractionDigits: 0 })}
              </p>
              <p className="text-purple-300 text-xs mt-2">Par contrat</p>
            </div>
            <Calendar className="h-12 w-12 text-purple-300 opacity-50" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-900 to-orange-800 border border-orange-700 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-200 text-sm font-medium">Revenu Net</p>
              <p className="text-3xl font-bold text-white mt-2">
                {(stats.totalIncome - stats.totalDeposits).toLocaleString('fr-FR', { style: 'currency', currency: 'TND' })}
              </p>
              <p className="text-orange-300 text-xs mt-2">(Revenu - Dépôts)</p>
            </div>
            <DollarSign className="h-12 w-12 text-orange-300 opacity-50" />
          </div>
        </div>
      </div>

      {/* Monthly Breakdown */}
      <div className="bg-gray-950 border border-gray-800 rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold text-white mb-6">Revenu par Mois</h3>

        <div className="space-y-3">
          {Object.entries(stats.monthlyBreakdown)
            .sort()
            .reverse()
            .map(([month, income]) => {
              const isSelected = month === selectedMonth;
              const percentage = (income / stats.totalIncome) * 100;

              return (
                <div
                  key={month}
                  onClick={() => setSelectedMonth(month)}
                  className={`p-4 rounded-lg border cursor-pointer transition-all ${
                    isSelected
                      ? 'bg-red-900 border-red-600'
                      : 'bg-gray-900 border-gray-700 hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-medium ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                      {month}
                    </span>
                    <span className={`text-lg font-bold ${isSelected ? 'text-white' : 'text-green-400'}`}>
                      {income.toLocaleString('fr-FR', { style: 'currency', currency: 'TND' })}
                    </span>
                  </div>
                  <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${
                        isSelected ? 'bg-red-500' : 'bg-green-600'
                      }`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                  <p className={`text-xs mt-2 ${isSelected ? 'text-gray-200' : 'text-gray-400'}`}>
                    {percentage.toFixed(1)}% du total
                  </p>
                </div>
              );
            })}
        </div>
      </div>

      {/* Selected Month Details */}
      {selectedMonth && (
        <div className="bg-gray-950 border border-gray-800 rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold text-white mb-4">
            Détails de {selectedMonth}
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-800">
              <p className="text-gray-400 text-sm">Revenu</p>
              <p className="text-2xl font-bold text-green-400 mt-2">
                {monthlyIncome.toLocaleString('fr-FR', { style: 'currency', currency: 'TND' })}
              </p>
            </div>
            <div className="bg-gray-900 rounded-lg p-4 border border-gray-800">
              <p className="text-gray-400 text-sm">% du Total</p>
              <p className="text-2xl font-bold text-blue-400 mt-2">
                {((monthlyIncome / stats.totalIncome) * 100).toFixed(1)}%
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
