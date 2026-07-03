import React, { useState, useEffect, useCallback } from 'react';
import { getContractsPaginated, getTodayContractsPaginated, deleteContract, convertDbToContract, DatabaseConnectionError } from '../services/contractService';
import { Contract } from '../types/Contract';
import { generateContractPDF } from '../services/pdfGenerator';
import { DatabaseError } from './DatabaseError';
import { Trash2, Download, Eye, Calendar, User, Search, CreditCard as Edit, Clock, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface ContractsListProps {
  onSelectContract: (contract: Contract) => void;
  onEditContract: (contract: Contract) => void;
  refreshTrigger: number;
}

export const ContractsList: React.FC<ContractsListProps> = ({ onSelectContract, onEditContract, refreshTrigger }) => {
  const [contracts, setContracts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'date' | 'name'>('date');
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'all' | 'today'>('all');
  const [returnedContracts, setReturnedContracts] = useState<Set<string>>(new Set());

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const pageSize = 500;

  const loadContracts = useCallback(async (page: number = 1, search: string = '', sort: 'date' | 'name' = 'date', tab: 'all' | 'today' = 'all') => {
    try {
      setLoading(true);
      setError(null);

      const result = tab === 'today'
        ? await getTodayContractsPaginated(page, pageSize, sort)
        : await getContractsPaginated(page, pageSize, search, sort);

      setContracts(result.data);
      setTotalCount(result.totalCount);
      setTotalPages(result.totalPages);
      setCurrentPage(result.page);

    } catch (err) {
      console.error('Erreur lors du chargement des contrats:', err);
      if (err instanceof DatabaseConnectionError) {
        setError(err.message);
      } else {
        setError('Erreur lors du chargement des contrats');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  // Initial load and refresh
  useEffect(() => {
    loadContracts(1, '', 'date', activeTab);

    // Load returned contracts from localStorage
    const saved = localStorage.getItem('returnedContracts');
    if (saved) {
      setReturnedContracts(new Set(JSON.parse(saved)));
    }
  }, [refreshTrigger]);

  // Handle tab change
  useEffect(() => {
    setCurrentPage(1);
    setSearchTerm('');
    loadContracts(1, '', sortBy, activeTab);
  }, [activeTab]);

  // Debounced search effect (only for 'all' tab)
  useEffect(() => {
    if (activeTab !== 'all') return;

    const timer = setTimeout(() => {
      loadContracts(1, searchTerm, sortBy, 'all');
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm, sortBy]);

  const handleRetry = () => {
    loadContracts(currentPage, searchTerm, sortBy, activeTab);
  };

  const handleReturnToggle = (contractId: string) => {
    const newReturned = new Set(returnedContracts);
    if (newReturned.has(contractId)) {
      newReturned.delete(contractId);
    } else {
      newReturned.add(contractId);
    }
    setReturnedContracts(newReturned);
    // Save to localStorage
    localStorage.setItem('returnedContracts', JSON.stringify([...newReturned]));
  };

  if (error) {
    return <DatabaseError onRetry={handleRetry} />;
  }

  const handleDelete = async (id: string) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce contrat ?')) {
      try {
        await deleteContract(id);
        await loadContracts(currentPage, searchTerm, sortBy, activeTab);
      } catch (error) {
        console.error('Erreur lors de la suppression:', error);
        alert('Erreur lors de la suppression du contrat');
      }
    }
  };

  const handleView = (dbContract: any) => {
    const contract = convertDbToContract(dbContract);
    onSelectContract(contract);
  };

  const handleEdit = (dbContract: any) => {
    const contract = convertDbToContract(dbContract);
    onEditContract(contract);
  };

  const handleDownload = async (dbContract: any) => {
    const contract = convertDbToContract(dbContract);
    await generateContractPDF(contract);
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      loadContracts(newPage, searchTerm, sortBy, activeTab);
    }
  };

  const handleSortChange = (newSort: 'date' | 'name') => {
    setSortBy(newSort);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const handleTabChange = (tab: 'all' | 'today') => {
    setActiveTab(tab);
    setSearchTerm('');
    setCurrentPage(1);
  };

  if (loading) {
    return (
      <div className="bg-gray-950 border border-gray-800 rounded-lg shadow-md p-6">
        <div className="flex items-center justify-center h-32">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-red-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-950 border border-gray-800 rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">
          {activeTab === 'today' ? 'Contrats se terminant aujourd\'hui' : 'Contrats Enregistrés'}
        </h2>
        <div className="text-sm text-gray-400">
          {totalCount.toLocaleString('fr-FR')} contrat{totalCount !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-gray-900 p-1 rounded-lg">
        <button
          onClick={() => handleTabChange('all')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors flex-1 justify-center ${
            activeTab === 'all'
              ? 'bg-red-700 text-white shadow-sm'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Calendar className="h-4 w-4" />
          <span>Tous les contrats</span>
        </button>
        <button
          onClick={() => handleTabChange('today')}
          className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors flex-1 justify-center ${
            activeTab === 'today'
              ? 'bg-red-700 text-white shadow-sm'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          <Clock className="h-4 w-4" />
          <span>Retour</span>
        </button>
      </div>

      {/* Search and Sort */}
      {activeTab === 'all' && (
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Rechercher par nom, numéro de contrat, CIN, véhicule ou matricule..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 placeholder-gray-500"
            />
          </div>
          <select
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value as 'date' | 'name')}
            className="px-4 py-2 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600"
          >
            <option value="date">Trier par date</option>
            <option value="name">Trier par nom</option>
          </select>
        </div>
      )}

      {/* Sort option when showing today's contracts */}
      {activeTab === 'today' && (
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-gray-400">
            Contrats retournant le {format(new Date(), 'dd MMMM yyyy', { locale: fr })}
          </div>
          <select
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value as 'date' | 'name')}
            className="px-4 py-2 bg-gray-800 border border-gray-700 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 text-sm"
          >
            <option value="date">Trier par date</option>
            <option value="name">Trier par nom</option>
          </select>
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mb-6">
          <div className="text-sm text-gray-400">
            Affichage {(currentPage - 1) * pageSize + 1} - {Math.min(currentPage * pageSize, totalCount)} sur {totalCount.toLocaleString('fr-FR')}
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-gray-800 text-gray-300 rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              Premier
            </button>
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="p-1 bg-gray-800 text-gray-300 rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center space-x-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                let pageNum;
                if (totalPages <= 5) {
                  pageNum = i + 1;
                } else if (currentPage <= 3) {
                  pageNum = i + 1;
                } else if (currentPage >= totalPages - 2) {
                  pageNum = totalPages - 4 + i;
                } else {
                  pageNum = currentPage - 2 + i;
                }

                return (
                  <button
                    key={pageNum}
                    onClick={() => handlePageChange(pageNum)}
                    className={`px-3 py-1 rounded text-sm ${
                      currentPage === pageNum
                        ? 'bg-red-700 text-white'
                        : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    {pageNum}
                  </button>
                );
              })}
            </div>

            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="p-1 bg-gray-800 text-gray-300 rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-gray-800 text-gray-300 rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm"
            >
              Dernier
            </button>
          </div>
        </div>
      )}

      {contracts.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          {activeTab === 'today' ? 'Aucun contrat ne se termine aujourd\'hui' : (searchTerm ? 'Aucun contrat trouvé pour cette recherche' : 'Aucun contrat enregistré')}
        </div>
      ) : (
        <div className="space-y-4">
          {contracts.map((contract) => {
          return (
            <div key={contract.id} className="border border-gray-800 rounded-lg p-4 hover:bg-gray-900 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-4 mb-2">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4 text-red-500" />
                      <span className="font-semibold text-white">{contract.first_driver_name}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-gray-500" />
                      <span className="text-sm text-gray-400">
                        {format(new Date(contract.created_at), 'dd MMMM yyyy à HH:mm', { locale: fr })}
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-gray-400">
                    <div>
                      <span className="font-medium text-gray-300">Contrat:</span> {contract.contract_number}
                    </div>
                    <div>
                      <span className="font-medium text-gray-300">Véhicule:</span> {contract.vehicle_make_type}
                    </div>
                    <div>
                      <span className="font-medium text-gray-300">Prix:</span> {contract.vehicle_price} TND
                    </div>
                    <div>
                      <span className="font-medium text-gray-300">Matricule:</span> {contract.vehicle_registration_number}
                    </div>
                    <div className={`font-medium flex items-center ${
                      activeTab === 'today' ? 'text-red-400' : 'text-gray-300'
                    }`}>
                      <Clock className="h-4 w-4 inline mr-1" />
                      <span className="font-medium">Retour:</span> {contract.vehicle_return_date} à {contract.vehicle_return_time}
                      {activeTab === 'today' && (
                        <label className="ml-2 flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={returnedContracts.has(contract.id)}
                            onChange={() => handleReturnToggle(contract.id)}
                            className="sr-only"
                          />
                          <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${
                            returnedContracts.has(contract.id)
                              ? 'bg-green-500 border-green-500'
                              : 'border-gray-600 hover:border-red-500'
                          }`}>
                            {returnedContracts.has(contract.id) && (
                              <Check className="w-3 h-3 text-white" />
                            )}
                          </div>
                        </label>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={() => handleView(contract)}
                    className="p-2 text-red-500 hover:bg-red-950 rounded-lg transition-colors"
                    title="Voir le contrat"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleEdit(contract)}
                    className="p-2 text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg transition-colors"
                    title="Modifier le contrat"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDownload(contract)}
                    className="p-2 text-gray-400 hover:bg-gray-800 hover:text-white rounded-lg transition-colors"
                    title="Télécharger PDF"
                  >
                    <Download className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(contract.id)}
                    className="p-2 text-red-700 hover:bg-red-950 hover:text-red-400 rounded-lg transition-colors"
                    title="Supprimer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        </div>
      )}

      {/* Bottom Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-800">
          <div className="text-sm text-gray-400">
            Page {currentPage} sur {totalPages}
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
              className="px-3 py-1 bg-gray-800 text-gray-300 rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm flex items-center space-x-1"
            >
              <ChevronLeft className="h-4 w-4" />
              <span>Précédent</span>
            </button>
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="px-3 py-1 bg-gray-800 text-gray-300 rounded hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed text-sm flex items-center space-x-1"
            >
              <span>Suivant</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
