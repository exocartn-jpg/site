import React from 'react';
import { AlertTriangle, RefreshCw, Database } from 'lucide-react';

interface DatabaseErrorProps {
  onRetry: () => void;
}

export const DatabaseError: React.FC<DatabaseErrorProps> = ({ onRetry }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-md text-center">
        <div className="flex items-center justify-center mb-6">
          <div className="relative">
            <Database className="h-16 w-16 text-red-500" />
            <AlertTriangle className="h-8 w-8 text-orange-500 absolute -top-2 -right-2" />
          </div>
        </div>
        
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Erreur de Connexion</h1>
        
        <p className="text-gray-600 mb-6">
          Impossible de se connecter à la base de données. Cela peut être dû à :
        </p>
        
        <div className="text-left bg-gray-50 rounded-lg p-4 mb-6">
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              Configuration Supabase manquante ou incorrecte
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              Variables d'environnement non définies
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              Problème de réseau temporaire
            </li>
            <li className="flex items-start">
              <span className="text-red-500 mr-2">•</span>
              Base de données indisponible
            </li>
          </ul>
        </div>
        
        <div className="space-y-3">
          <button
            onClick={onRetry}
            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Réessayer</span>
          </button>
          
          <div className="text-xs text-gray-500">
            Si le problème persiste, contactez l'administrateur système
          </div>
        </div>
      </div>
    </div>
  );
};