import React, { useState, useEffect } from 'react';
import { Contract, createEmptyContract, generateContractNumber, initializeCounterFromDatabase } from '../types/Contract';
import { saveContract, updateContract, DatabaseConnectionError, getAllContracts } from '../services/contractService';
import { DriverForm } from './DriverForm';
import { VehicleForm } from './VehicleForm';
import { ContractPreview } from './ContractPreview';
import { ContractsList } from './ContractsList';
import { FinanceTab } from './FinanceTab';
import { DatabaseError } from './DatabaseError';
import { generateContractPDF } from '../services/pdfGenerator';
import { FileText, Download, Eye, EyeOff, Car, Users, Settings, Save, List, Plus, LogOut, BarChart3 } from 'lucide-react';

interface ContractFormProps {
  onLogout: () => void;
}

export const ContractForm: React.FC<ContractFormProps> = ({ onLogout }) => {
  const [contract, setContract] = useState<Contract>(createEmptyContract());
  const [editingContractId, setEditingContractId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'drivers' | 'vehicle' | 'preview' | 'contracts' | 'finance'>('drivers');
  const [showPreview, setShowPreview] = useState(false);
  const [saving, setSaving] = useState(false);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [previewContract, setPreviewContract] = useState<Contract | null>(null);

  useEffect(() => {
    const initializeCounter = async () => {
      try {
        const allContracts = await getAllContracts();
        await initializeCounterFromDatabase(allContracts);
        setContract(createEmptyContract());
      } catch (err) {
        console.error('Failed to initialize counter:', err);
      }
    };

    initializeCounter();
  }, []);

  const handleFirstDriverChange = (driver: any) => {
    setContract(prev => ({ ...prev, firstDriver: driver }));
  };

  const handleSecondDriverChange = (driver: any) => {
    setContract(prev => ({ ...prev, secondDriver: driver }));
  };

  const handleVehicleChange = (vehicle: any) => {
    setContract(prev => ({ ...prev, vehicle }));
  };

  const handleMileageChange = (field: string, value: number) => {
    setContract(prev => ({
      ...prev,
      mileage: { ...prev.mileage, [field]: value }
    }));
  };

  const handleAgentNameChange = (name: string) => {
    setContract(prev => ({ ...prev, agentName: name }));
  };

  const handlePaymentStatusChange = (status: 'paid' | 'partial' | 'unpaid') => {
    setContract(prev => ({ ...prev, paymentStatus: status }));
  };

  const handlePaidAmountChange = (amount: number) => {
    setContract(prev => ({
      ...prev,
      paidAmount: amount,
      remainingAmount: prev.vehicle.price - amount
    }));
  };

  const handleGeneratePDF = async () => {
    await generateContractPDF(contract);
  };

  const handleSaveContract = async () => {
    try {
      setSaving(true);
      setError(null);
      
      if (editingContractId) {
        // Update existing contract
        await updateContract(editingContractId, contract);
        alert('Contrat modifié avec succès !');
        setEditingContractId(null);
      } else {
        // Create new contract
        await saveContract(contract);
        alert('Contrat sauvegardé avec succès !');
      }
      
      setRefreshTrigger(prev => prev + 1);
      // Generate new contract number for next contract
      const newContract = createEmptyContract();
      // Update the contract number to reflect the new counter
      if (!editingContractId) {
        newContract.contractNumber = generateContractNumber();
      }
      setContract(newContract);
    } catch (err) {
      console.error('Erreur lors de la sauvegarde:', err);
      if (err instanceof DatabaseConnectionError) {
        setError(err.message);
      } else {
        alert(editingContractId ? 'Erreur lors de la modification du contrat' : 'Erreur lors de la sauvegarde du contrat');
      }
    } finally {
      setSaving(false);
    }
  };

  const handleSelectContract = (selectedContract: Contract) => {
    setPreviewContract(selectedContract);
    setShowPreview(true);
  };

  const handleEditContract = (selectedContract: Contract) => {
    setContract(selectedContract);
    setEditingContractId(selectedContract.contractNumber); // Use contract number as ID for editing
    setActiveTab('drivers');
  };

  const handleNewContract = () => {
    setContract(createEmptyContract());
    setEditingContractId(null);
    setPreviewContract(null);
    setShowPreview(false);
    setActiveTab('drivers');
  };

  const handleRetry = () => {
    setError(null);
    setRefreshTrigger(prev => prev + 1);
  };

  if (error) {
    return <DatabaseError onRetry={handleRetry} />;
  }

  const tabs = [
    { id: 'drivers', label: 'Conducteurs', icon: Users },
    { id: 'vehicle', label: 'Véhicule', icon: Car },
    { id: 'preview', label: 'Aperçu', icon: FileText },
    { id: 'contracts', label: 'Contrats', icon: List },
    { id: 'finance', label: 'Finance', icon: BarChart3 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black p-4">
      <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="bg-gray-950 border border-red-900 rounded-lg shadow-md p-6 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Car className="h-8 w-8 text-red-600" />
                <div>
                  <h1 className="text-2xl font-bold text-white">Générateur de Contrat</h1>
                  <p className="text-gray-400">Exotic Rent A Car - Contrat de Location</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={onLogout}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-lg hover:bg-gray-700 hover:text-white transition-colors"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Déconnexion</span>
                </button>
                <button
                  onClick={handleNewContract}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-800 border border-gray-700 text-gray-300 rounded-lg hover:bg-gray-700 hover:text-white transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  <span>Nouveau</span>
                </button>
                <button
                  onClick={handleSaveContract}
                  disabled={saving}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-800 text-white rounded-lg hover:bg-red-700 transition-colors disabled:opacity-50"
                >
                  <Save className="h-4 w-4" />
                  <span>
                    {saving
                      ? (editingContractId ? 'Modification...' : 'Sauvegarde...')
                      : (editingContractId ? 'Modifier' : 'Sauvegarder')
                    }
                  </span>
                </button>
                <button
                  onClick={() => setShowPreview(!showPreview)}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-600 transition-colors"
                >
                  {showPreview ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  <span>{showPreview ? 'Masquer' : 'Aperçu'}</span>
                </button>
                <button
                  onClick={handleGeneratePDF}
                  className="flex items-center space-x-2 px-4 py-2 bg-red-900 text-white rounded-lg hover:bg-red-800 transition-colors"
                >
                  <Download className="h-4 w-4" />
                  <span>Télécharger PDF</span>
                </button>
              </div>
            </div>
          </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Form Section */}
          <div className="space-y-6">
            {/* Tab Navigation */}
            <div className="bg-gray-950 border border-gray-800 rounded-lg shadow-md p-2">
              <div className="flex space-x-1">
                {tabs.map(tab => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as any)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors flex-1 justify-center ${
                        activeTab === tab.id
                          ? 'bg-red-700 text-white'
                          : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Content */}
            <div className="space-y-6">
              {activeTab === 'drivers' && (
                <>
                  <DriverForm
                    driver={contract.firstDriver}
                    onChange={handleFirstDriverChange}
                    title="Premier Conducteur"
                    isFirstDriver={true}
                  />
                  <DriverForm
                    driver={contract.secondDriver}
                    onChange={handleSecondDriverChange}
                    title="Deuxième Conducteur (Optionnel)"
                    isFirstDriver={false}
                  />
                </>
              )}

              {activeTab === 'vehicle' && (
                <VehicleForm
                  vehicle={contract.vehicle}
                  onChange={handleVehicleChange}
                  mileage={contract.mileage}
                  onMileageChange={handleMileageChange}
                  agentName={contract.agentName}
                  onAgentNameChange={handleAgentNameChange}
                  paymentStatus={contract.paymentStatus}
                  onPaymentStatusChange={handlePaymentStatusChange}
                  paidAmount={contract.paidAmount}
                  onPaidAmountChange={handlePaidAmountChange}
                />
              )}

              {activeTab === 'preview' && (
                <div id="contract-preview">
                  <ContractPreview contract={contract} />
                </div>
              )}

              {activeTab === 'contracts' && (
                <ContractsList
                  onSelectContract={handleSelectContract}
                  onEditContract={handleEditContract}
                  refreshTrigger={refreshTrigger}
                />
              )}

              {activeTab === 'finance' && (
                <FinanceTab refreshTrigger={refreshTrigger} />
              )}
            </div>
          </div>

        {/* Hidden contract preview for PDF generation - always present in DOM */}
        <div id="contract-preview-hidden" style={{ position: 'absolute', left: '-9999px', top: '-9999px' }}>
          <ContractPreview contract={previewContract || contract} />
        </div>

          {/* Preview Section */}
          {showPreview && (
            <div className="lg:sticky lg:top-4 lg:h-fit">
              <div className="bg-gray-950 border border-gray-800 rounded-lg shadow-md p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">
                    {previewContract ? 'Aperçu du contrat sélectionné' : 'Aperçu du contrat actuel'}
                  </h3>
                  <button
                    onClick={() => {
                      setShowPreview(false);
                      setPreviewContract(null);
                    }}
                    className="text-gray-400 hover:text-white"
                  >
                    <EyeOff className="h-5 w-5" />
                  </button>
                </div>
                <ContractPreview contract={previewContract || contract} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};