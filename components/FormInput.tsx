import React, { useState } from 'react';
import { AlertCircle, Eye, EyeOff } from 'lucide-react';

interface FormInputProps {
  label: string;
  id: string;
  type?: string;
  value: string | number;
  onChange: (value: string | number) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  maxLength?: number;
  min?: number;
  max?: number;
  step?: number;
  helpText?: string;
  readOnly?: boolean;
  autoComplete?: string;
}

const FormInput: React.FC<FormInputProps> = ({
  label,
  id,
  type = 'text',
  value,
  onChange,
  onBlur,
  placeholder,
  error,
  required,
  disabled,
  className = '',
  maxLength,
  min,
  max,
  step,
  helpText,
  readOnly,
  autoComplete,
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordType = type === 'password';
  const displayType = isPasswordType && showPassword ? 'text' : type;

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
        <input
          id={id}
          type={displayType}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          placeholder={placeholder}
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          min={min}
          max={max}
          step={step}
          autoComplete={autoComplete}
          aria-label={label}
          aria-describedby={error ? `${id}-error` : helpText ? `${id}-help` : undefined}
          aria-invalid={!!error}
          aria-required={required}
          className={`
            w-full px-4 py-2.5 rounded-lg border transition-all focus:outline-none focus:ring-2
            ${
              error
                ? 'border-red-500 bg-red-50 focus:ring-red-200'
                : 'border-slate-300 bg-white focus:border-blue-500 focus:ring-blue-200'
            }
            ${disabled ? 'bg-slate-100 text-slate-500 cursor-not-allowed' : ''}
            ${readOnly ? 'bg-slate-50 cursor-default' : ''}
            ${className}
          `}
        />

        {/* Password visibility toggle */}
        {isPasswordType && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-200 rounded p-1"
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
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
    </div>
  );
};

export default FormInput;
