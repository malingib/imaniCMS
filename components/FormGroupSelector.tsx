import React, { useState } from 'react';
import { X, Plus, AlertCircle } from 'lucide-react';

interface FormGroupSelectorProps {
  label: string;
  id: string;
  selectedGroups: string[];
  onChange: (groups: string[]) => void;
  availableGroups: string[];
  error?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  helpText?: string;
  maxGroups?: number;
}

const FormGroupSelector: React.FC<FormGroupSelectorProps> = ({
  label,
  id,
  selectedGroups,
  onChange,
  availableGroups,
  error,
  required,
  disabled = false,
  className = '',
  helpText,
  maxGroups = 5,
}) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const unselectedGroups = availableGroups.filter(
    (group) => !selectedGroups.includes(group)
  );

  const filteredGroups = unselectedGroups.filter((group) =>
    group.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddGroup = (group: string) => {
    if (selectedGroups.length < maxGroups) {
      onChange([...selectedGroups, group]);
      setSearchTerm('');
      setShowDropdown(false);
    }
  };

  const handleRemoveGroup = (group: string) => {
    onChange(selectedGroups.filter((g) => g !== group));
  };

  return (
    <div className="space-y-2 w-full">
      <label className="block text-sm font-medium text-slate-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {/* Selected tags */}
      <div className="flex flex-wrap gap-2 mb-2">
        {selectedGroups.map((group) => (
          <div
            key={group}
            className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium"
          >
            {group}
            <button
              type="button"
              onClick={() => handleRemoveGroup(group)}
              disabled={disabled}
              className="hover:text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-300 rounded p-0.5"
              aria-label={`Remove ${group}`}
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>

      {/* Add group dropdown */}
      <div className="relative">
        <div
          className={`
            relative border rounded-lg transition-all focus-within:ring-2
            ${
              error
                ? 'border-red-500 focus-within:ring-red-200'
                : 'border-slate-300 focus-within:ring-blue-200 focus-within:border-blue-500'
            }
            ${disabled ? 'bg-slate-100' : 'bg-white'}
          `}
        >
          <input
            type="text"
            placeholder={
              selectedGroups.length >= maxGroups
                ? `Maximum ${maxGroups} groups reached`
                : 'Search and add groups...'
            }
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowDropdown(true);
            }}
            onFocus={() => setShowDropdown(true)}
            onBlur={() => setTimeout(() => setShowDropdown(false), 200)}
            disabled={disabled || selectedGroups.length >= maxGroups}
            className="w-full px-4 py-2.5 bg-transparent outline-none text-sm"
            aria-label={`${label} search`}
            aria-expanded={showDropdown}
            aria-controls={`${id}-dropdown`}
            aria-describedby={error ? `${id}-error` : helpText ? `${id}-help` : undefined}
            aria-invalid={!!error}
            aria-required={required}
          />
        </div>

        {/* Dropdown list */}
        {showDropdown && filteredGroups.length > 0 && (
          <div
            id={`${id}-dropdown`}
            className="absolute top-full left-0 right-0 mt-1 bg-white border border-slate-300 rounded-lg shadow-lg z-50 max-h-48 overflow-y-auto"
            role="listbox"
          >
            {filteredGroups.map((group) => (
              <button
                key={group}
                type="button"
                onClick={() => handleAddGroup(group)}
                className="w-full text-left px-4 py-2.5 hover:bg-blue-50 focus:bg-blue-50 focus:outline-none transition-colors"
                role="option"
              >
                <div className="flex items-center gap-2">
                  <Plus size={16} className="text-slate-400" />
                  {group}
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Error message */}
      {error && (
        <div
          id={`${id}-error`}
          className="flex items-center gap-2 text-red-600 text-sm mt-1"
          role="alert"
        >
          <AlertCircle size={16} />
          {error}
        </div>
      )}

      {/* Help text */}
      {helpText && !error && (
        <p
          id={`${id}-help`}
          className="text-slate-500 text-sm mt-1"
        >
          {helpText}
        </p>
      )}

      {/* Group count */}
      <p className="text-xs text-slate-500">
        {selectedGroups.length} of {maxGroups} groups selected
      </p>
    </div>
  );
};

export default FormGroupSelector;
