import React from 'react';
import { AlertCircle, ChevronDown } from 'lucide-react';

interface FormSelectOption {
  value: string | number;
  label: string;
}

interface FormSelectProps {
  label: string;
  id: string;
  value: string | number;
  onChange: (value: string | number) => void;
  onBlur?: () => void;
  options: FormSelectOption[];
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  helpText?: string;
  multiple?: boolean;
}

const FormSelect: React.FC<FormSelectProps> = ({
  label,
  id,
  value,
  onChange,
  onBlur,
  options,
  placeholder = 'Select an option',
  error,
  required,
  disabled,
  className = '',
  helpText,
  multiple = false,
}) => {
  return (
    <div className="space-y-2 w-full">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-slate-700"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          disabled={disabled}
          multiple={multiple}
          aria-label={label}
          aria-describedby={error ? `${id}-error` : helpText ? `${id}-help` : undefined}
          aria-invalid={!!error}
          aria-required={required}
          className={`
            w-full px-4 py-2.5 rounded-lg border transition-all focus:outline-none focus:ring-2
            appearance-none bg-right pr-10
            ${
              error
                ? 'border-red-500 bg-red-50 focus:ring-red-200'
                : 'border-slate-300 bg-white focus:border-blue-500 focus:ring-blue-200'
            }
            ${disabled ? 'bg-slate-100 text-slate-500 cursor-not-allowed' : ''}
            ${className}
          `}
          style={{
            backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 0.7rem center',
            backgroundSize: '1.2em 1.2em',
            paddingRight: '2.5rem',
          }}
        >
          {!value && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {/* Chevron icon */}
        <ChevronDown
          size={18}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none"
        />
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
    </div>
  );
};

export default FormSelect;
