import React, { useState, useEffect } from 'react';
import { Loader2, AlertCircle } from 'lucide-react';
import { Transaction } from '../types';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import { validateTransaction } from '../utils/validators';

interface TransactionFormProps {
  transaction?: Transaction | null;
  members: Array<{ id: string; firstName: string; lastName: string }>;
  onSubmit: (transaction: Omit<Transaction, 'id'>) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

const TRANSACTION_TYPES = [
  'Tithe',
  'Offering',
  'Project',
  'Harambee',
  'Benevolence',
  'Expense',
  'Salary',
  'Utility',
  'Maintenance',
];

const PAYMENT_METHODS = ['M-Pesa', 'Cash', 'Bank Transfer', 'Cheque'];

const TransactionForm: React.FC<TransactionFormProps> = ({
  transaction,
  members,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<Partial<Transaction>>(
    transaction || {
      type: 'Tithe',
      paymentMethod: 'Cash',
      category: 'Income',
      source: 'MANUAL',
      date: new Date().toISOString().split('T')[0],
    }
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) {
      const validation = validateTransaction(formData);
      setErrors(validation.errors);
    }
  }, [formData, submitted]);

  const handleInputChange = (field: keyof Transaction, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleMemberChange = (memberId: string) => {
    const member = members.find((m) => m.id === memberId);
    if (member) {
      setFormData((prev) => ({
        ...prev,
        memberId,
        memberName: `${member.firstName} ${member.lastName}`,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const validation = validateTransaction(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    try {
      await onSubmit(formData as Omit<Transaction, 'id'>);
    } catch (error) {
      console.error('[v0] Transaction form submission error:', error);
      setErrors({ submit: 'Failed to save transaction. Please try again.' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Error message */}
      {errors.submit && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-start gap-3">
          <AlertCircle size={18} className="mt-0.5 flex-shrink-0" />
          <span>{errors.submit}</span>
        </div>
      )}

      {/* Member selection */}
      <FormSelect
        label="Member"
        id="memberId"
        value={formData.memberId || ''}
        onChange={(value) => handleMemberChange(String(value))}
        options={members.map((m) => ({
          value: m.id,
          label: `${m.firstName} ${m.lastName}`,
        }))}
        placeholder="Select a member (optional)"
        helpText="Leave empty for non-member donations"
      />

      {/* Member name (if no member selected) */}
      {!formData.memberId && (
        <FormInput
          label="Donor/Payer Name"
          id="memberName"
          type="text"
          value={formData.memberName || ''}
          onChange={(value) => handleInputChange('memberName', value)}
          placeholder="John Doe"
          error={errors.memberName}
          required
          onBlur={() => setSubmitted(true)}
        />
      )}

      {/* Amount and Type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="Amount (KES)"
          id="amount"
          type="number"
          value={formData.amount || ''}
          onChange={(value) => handleInputChange('amount', parseFloat(String(value)) || 0)}
          placeholder="0.00"
          error={errors.amount}
          required
          min={0}
          step={0.01}
          onBlur={() => setSubmitted(true)}
        />
        <FormSelect
          label="Transaction Type"
          id="type"
          value={formData.type || 'Tithe'}
          onChange={(value) => handleInputChange('type', value)}
          options={TRANSACTION_TYPES.map((type) => ({
            value: type,
            label: type,
          }))}
          required
        />
      </div>

      {/* Payment Method and Category */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormSelect
          label="Payment Method"
          id="paymentMethod"
          value={formData.paymentMethod || 'Cash'}
          onChange={(value) => handleInputChange('paymentMethod', value)}
          options={PAYMENT_METHODS.map((method) => ({
            value: method,
            label: method,
          }))}
          required
        />
        <FormSelect
          label="Category"
          id="category"
          value={formData.category || 'Income'}
          onChange={(value) => handleInputChange('category', value)}
          options={[
            { value: 'Income', label: 'Income' },
            { value: 'Expense', label: 'Expense' },
          ]}
          required
        />
      </div>

      {/* Date and Reference */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="Transaction Date"
          id="date"
          type="date"
          value={formData.date || new Date().toISOString().split('T')[0]}
          onChange={(value) => handleInputChange('date', value)}
          error={errors.date}
          required
          onBlur={() => setSubmitted(true)}
        />
        <FormInput
          label="Reference Number (M-Pesa/Cheque)"
          id="reference"
          type="text"
          value={formData.reference || ''}
          onChange={(value) => handleInputChange('reference', value)}
          placeholder="e.g., MPESA123456 or CHK001"
          helpText="Optional, helps track specific payments"
        />
      </div>

      {/* Phone Number (for M-Pesa) */}
      {formData.paymentMethod === 'M-Pesa' && (
        <FormInput
          label="Phone Number"
          id="phoneNumber"
          type="tel"
          value={formData.phoneNumber || ''}
          onChange={(value) => handleInputChange('phoneNumber', value)}
          placeholder="+254712345678"
          helpText="Phone number used for M-Pesa transaction"
        />
      )}

      {/* Notes */}
      <div>
        <label htmlFor="notes" className="block text-sm font-medium text-slate-700 mb-2">
          Notes
        </label>
        <textarea
          id="notes"
          value={formData.notes || ''}
          onChange={(e) => handleInputChange('notes', e.target.value)}
          placeholder="Add any additional notes..."
          rows={3}
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
          aria-label="Transaction notes"
        />
      </div>

      {/* Form Actions */}
      <div className="flex gap-3 justify-end pt-4 border-t">
        <button
          type="button"
          onClick={onCancel}
          disabled={isLoading}
          className="px-6 py-2 border border-slate-300 rounded-lg text-slate-700 hover:bg-slate-50 transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 flex items-center gap-2"
        >
          {isLoading && <Loader2 size={16} className="animate-spin" />}
          {transaction ? 'Update Transaction' : 'Add Transaction'}
        </button>
      </div>
    </form>
  );
};

export default TransactionForm;
