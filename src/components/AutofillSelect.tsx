import React, { useState, useEffect, useRef } from 'react';
import { getAllContracts, DatabaseConnectionError } from '../services/contractService';
import { ChevronDown, User } from 'lucide-react';

interface AutofillSelectProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onClientSelect?: (clientData: any) => void;
  required?: boolean;
  className?: string;
  placeholder?: string;
  fieldPath: string;
  type?: 'client' | 'agent' | 'regular';
  predefinedOptions?: string[];
}

export const AutofillSelect: React.FC<AutofillSelectProps> = ({
  label,
  value,
  onChange,
  onClientSelect,
  required = false,
  className = '',
  placeholder,
  fieldPath,
  type = 'regular',
  predefinedOptions = []
}) => {
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [allValues, setAllValues] = useState<any[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (type === 'agent') {
      // For agents, use predefined options
      setAllValues(predefinedOptions.map(option => ({ value: option, data: null })));
      return;
    }

    if (type === 'client') {
      const loadPreviousClients = async () => {
        try {
          const contracts = await getAllContracts();
          const isSecondDriver = fieldPath.includes('second_driver');

          const clients = contracts
            .filter(contract => {
              const nameField = isSecondDriver ? contract.second_driver_name : contract.first_driver_name;
              return nameField && nameField.trim() !== '';
            })
            .map(contract => {
              const prefix = isSecondDriver ? 'second_driver' : 'first_driver';
              return {
                value: contract[`${prefix}_name`],
                data: {
                  name: contract[`${prefix}_name`],
                  birthDate: contract[`${prefix}_birth_date`],
                  birthPlace: contract[`${prefix}_birth_place`],
                  cin: contract[`${prefix}_cin`],
                  cinIssueDate: contract[`${prefix}_cin_issue_date`],
                  passport: contract[`${prefix}_passport`],
                  passportIssueDate: contract[`${prefix}_passport_issue_date`],
                  licenseNumber: contract[`${prefix}_license_number`],
                  licenseIssueDate: contract[`${prefix}_license_issue_date`],
                  address: contract[`${prefix}_address`],
                  phone: contract[`${prefix}_phone`],
                }
              };
            });

          // Remove duplicates based on CIN
          const uniqueClients = clients.filter((client, index, self) =>
            index === self.findIndex(c => c.data.cin === client.data.cin)
          );

          setAllValues(uniqueClients);
        } catch (error) {
          if (error instanceof DatabaseConnectionError) {
            console.warn('Supabase not configured, client autofill disabled');
          } else {
            console.error('Error loading previous clients:', error);
          }
        }
      };

      loadPreviousClients();
    }
  }, [fieldPath, type, predefinedOptions]);

  const handleInputChange = (inputValue: string) => {
    onChange(inputValue);

    if (inputValue.length > 0) {
      const filtered = allValues.filter(item =>
        item.value.toLowerCase().includes(inputValue.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 10));
      setShowSuggestions(filtered.length > 0);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: any) => {
    onChange(suggestion.value);
    setShowSuggestions(false);
    setIsOpen(false);
    
    if (type === 'client' && onClientSelect && suggestion.data) {
      onClientSelect(suggestion.data);
    }
  };

  const handleDropdownToggle = () => {
    if (type === 'agent') {
      setIsOpen(!isOpen);
      if (!isOpen) {
        setSuggestions(allValues);
        setShowSuggestions(true);
      } else {
        setShowSuggestions(false);
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setShowSuggestions(false);
      setIsOpen(false);
    }
  };

  const handleBlur = (e: React.FocusEvent) => {
    setTimeout(() => {
      if (!dropdownRef.current?.contains(document.activeElement)) {
        setShowSuggestions(false);
        setIsOpen(false);
      }
    }, 150);
  };

  return (
    <div className={`flex flex-col relative ${className}`}>
      <label className="text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={value}
          placeholder={placeholder}
          onChange={(e) => handleInputChange(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleBlur}
          onFocus={() => {
            if (type === 'client' && value.length > 0 && allValues.length > 0) {
              const filtered = allValues.filter(item =>
                item.value.toLowerCase().includes(value.toLowerCase())
              );
              setSuggestions(filtered);
              setShowSuggestions(filtered.length > 0);
            }
          }}
          required={required}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors pr-10"
        />
        
        {type === 'agent' && (
          <button
            type="button"
            onClick={handleDropdownToggle}
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
          </button>
        )}
        
        {type === 'client' && allValues.length > 0 && (
          <User className="absolute right-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
        )}
      </div>
      
      {showSuggestions && suggestions.length > 0 && (
        <div
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-lg z-20 max-h-60 overflow-y-auto"
        >
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              type="button"
              className="w-full text-left px-3 py-2 hover:bg-blue-50 focus:bg-blue-50 focus:outline-none text-sm flex items-center justify-between"
              onClick={() => handleSuggestionClick(suggestion)}
            >
              <span>{suggestion.value}</span>
              {type === 'client' && suggestion.data && (
                <span className="text-xs text-gray-500">
                  CIN: {suggestion.data.cin}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};