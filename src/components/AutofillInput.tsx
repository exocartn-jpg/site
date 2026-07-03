import React, { useState, useEffect, useRef } from 'react';
import { getAllContracts, DatabaseConnectionError } from '../services/contractService';

interface AutofillInputProps {
  label: string;
  value: string | number;
  onChange: (value: string) => void;
  onClientSelect?: (clientData: any) => void;
  type?: string;
  required?: boolean;
  className?: string;
  placeholder?: string;
  fieldPath: string; // e.g., 'first_driver_name', 'vehicle_make_type'
  formatValue?: (value: string) => string;
  suffix?: string;
}

export const AutofillInput: React.FC<AutofillInputProps> = ({
  label,
  value,
  onChange,
  onClientSelect,
  type = 'text',
  required = false,
  className = '',
  placeholder,
  fieldPath,
  formatValue,
  suffix
}) => {
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [allValues, setAllValues] = useState<any[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const loadPreviousValues = async () => {
      try {
        const contracts = await getAllContracts();

        if (fieldPath.includes('cin') && onClientSelect) {
          // For CIN fields, load client data for autofill
          const isSecondDriver = fieldPath.includes('second_driver');

          const clients = contracts
            .filter(contract => {
              const cinField = isSecondDriver ? contract.second_driver_cin : contract.first_driver_cin;
              return cinField && cinField.trim() !== '';
            })
            .map(contract => {
              const prefix = isSecondDriver ? 'second_driver' : 'first_driver';
              return {
                value: isSecondDriver ? contract.second_driver_cin : contract.first_driver_cin,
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
            index === self.findIndex(c => c.value === client.value)
          );

          setAllValues(uniqueClients);
        } else {
          // For regular fields, load simple values
          const values = contracts
            .map(contract => getNestedValue(contract, fieldPath))
            .filter(val => val && val.toString().trim() !== '')
            .map(val => ({ value: val.toString(), data: null }));

          // Remove duplicates and sort
          const uniqueValues = [...new Set(values.map(v => v.value))]
            .sort()
            .map(val => ({ value: val, data: null }));
          setAllValues(uniqueValues);
        }
      } catch (error) {
        if (error instanceof DatabaseConnectionError) {
          // Silently handle Supabase configuration issues for autofill
          console.warn('Supabase not configured, autofill disabled');
        } else {
          console.error('Error loading previous values:', error);
        }
      }
    };

    loadPreviousValues();
  }, [fieldPath]);

  const getNestedValue = (obj: any, path: string) => {
    return path.split('_').reduce((current, key) => {
      if (current && typeof current === 'object') {
        return current[key];
      }
      return current;
    }, obj);
  };

  const handleInputChange = (inputValue: string) => {
    let formattedValue = inputValue;
    
    // Apply custom formatting if provided
    if (formatValue) {
      formattedValue = formatValue(inputValue);
    }
    
    onChange(formattedValue);

    if (inputValue.length > 0) {
      const filtered = allValues.filter(val =>
        val.value.toLowerCase().includes(inputValue.toLowerCase())
      );
      setSuggestions(filtered.slice(0, 5)); // Limit to 5 suggestions
      setShowSuggestions(filtered.length > 0);
    } else {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: any) => {
    onChange(suggestion.value);
    setShowSuggestions(false);
    
    // If this is a CIN field with client data, auto-fill all client fields
    if (fieldPath.includes('cin') && onClientSelect && suggestion.data) {
      onClientSelect(suggestion.data);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  const handleBlur = (e: React.FocusEvent) => {
    // Delay hiding suggestions to allow clicking on them
    setTimeout(() => {
      if (!suggestionsRef.current?.contains(document.activeElement)) {
        setShowSuggestions(false);
      }
    }, 150);
  };

  return (
    <div className={`flex flex-col relative ${className}`}>
      <label className="text-sm font-medium text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
        {suffix && <span className="text-gray-500 ml-1">({suffix})</span>}
      </label>
      <input
        ref={inputRef}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(e) => handleInputChange(e.target.value)}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        onFocus={() => {
          if (value.toString().length > 0 && suggestions.length > 0) {
            setShowSuggestions(true);
          }
        }}
        required={required}
        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
      />
      
      {showSuggestions && suggestions.length > 0 && (
        <div
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 bg-white border border-gray-300 rounded-md shadow-lg z-20 max-h-40 overflow-y-auto"
        >
          {suggestions.map((suggestion, index) => (
            <button
              key={index}
              type="button"
              className="w-full text-left px-3 py-2 hover:bg-blue-50 focus:bg-blue-50 focus:outline-none text-sm flex items-center justify-between"
              onClick={() => handleSuggestionClick(suggestion)}
            >
              <span>{suggestion.value}</span>
              {fieldPath.includes('cin') && suggestion.data && (
                <span className="text-xs text-gray-500">
                  {suggestion.data.name}
                </span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};