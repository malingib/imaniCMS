import React from 'react';
import { Check } from 'lucide-react';

interface FormCheckboxProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
  helpText?: string;
  required?: boolean;
}

const FormCheckbox: React.FC<FormCheckboxProps> = ({
  id,
  label,
  checked,
  onChange,
  disabled = false,
  className = '',
  helpText,
  required,
}) => {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-3">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
          aria-label={label}
          aria-describedby={helpText ? `${id}-help` : undefined}
          aria-required={required}
          className="sr-only peer"
        />
        <label
          htmlFor={id}
          className={`
            flex items-center gap-3 cursor-pointer select-none
            ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
            ${className}
          `}
        >
          <div
            className={`
              w-5 h-5 rounded border-2 flex items-center justify-center transition-all
              ${
                checked
                  ? 'bg-blue-500 border-blue-500'
                  : 'border-slate-300 bg-white group-hover:border-blue-400'
              }
              ${disabled ? 'bg-slate-100 border-slate-300' : ''}
            `}
          >
            {checked && <Check size={16} className="text-white" />}
          </div>
          <span className="text-sm font-medium text-slate-700">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </span>
        </label>
      </div>

      {helpText && (
        <p id={`${id}-help`} className="text-slate-500 text-sm ml-8">
          {helpText}
        </p>
      )}
    </div>
  );
};

export default FormCheckbox;
