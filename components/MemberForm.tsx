import React, { useState, useEffect } from 'react';
import { X, Loader2, Upload, Camera } from 'lucide-react';
import { Member, MemberStatus, MembershipType, MaritalStatus } from '../types';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import FormCheckbox from './FormCheckbox';
import FormGroupSelector from './FormGroupSelector';
import { validateMember } from '../utils/validators';

interface MemberFormProps {
  member?: Member | null;
  availableGroups: string[];
  onSubmit: (member: Omit<Member, 'id'>, photo?: File) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

const MemberForm: React.FC<MemberFormProps> = ({
  member,
  availableGroups,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<Partial<Member>>(
    member || {
      status: MemberStatus.ACTIVE,
      membershipType: MembershipType.FULL,
      maritalStatus: MaritalStatus.SINGLE,
      groups: [],
    }
  );

  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>(member?.photo || '');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    // Clear errors when form data changes (after submission)
    if (submitted) {
      const validation = validateMember(formData);
      setErrors(validation.errors);
    }
  }, [formData, submitted]);

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setPhotoFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInputChange = (
    field: keyof Member,
    value: string | number | string[] | boolean
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Validate form
    const validation = validateMember(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    try {
      await onSubmit(formData as Omit<Member, 'id'>, photoFile || undefined);
    } catch (error) {
      console.error('[v0] Form submission error:', error);
      setErrors({ submit: 'Failed to save member. Please try again.' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6" noValidate>
      {/* Photo upload */}
      <div className="flex flex-col items-center justify-center">
        <div className="relative w-24 h-24 rounded-full bg-slate-200 overflow-hidden flex items-center justify-center">
          {photoPreview ? (
            <img src={photoPreview} alt="Member" className="w-full h-full object-cover" />
          ) : (
            <Camera size={40} className="text-slate-400" />
          )}
        </div>
        <label className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg cursor-pointer hover:bg-blue-600 transition-colors flex items-center gap-2 text-sm font-medium">
          <Upload size={16} />
          Upload Photo
          <input
            type="file"
            accept="image/*"
            onChange={handlePhotoChange}
            className="hidden"
            aria-label="Upload member photo"
          />
        </label>
        <p className="text-xs text-slate-500 mt-2">JPG or PNG, max 2MB</p>
      </div>

      {/* Error message */}
      {errors.submit && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm flex items-start gap-2">
          <span className="mt-0.5">⚠️</span>
          {errors.submit}
        </div>
      )}

      {/* Name fields */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="First Name"
          id="firstName"
          type="text"
          value={formData.firstName || ''}
          onChange={(value) => handleInputChange('firstName', value)}
          placeholder="John"
          error={errors.firstName}
          required
          onBlur={() => setSubmitted(true)}
        />
        <FormInput
          label="Last Name"
          id="lastName"
          type="text"
          value={formData.lastName || ''}
          onChange={(value) => handleInputChange('lastName', value)}
          placeholder="Doe"
          error={errors.lastName}
          required
          onBlur={() => setSubmitted(true)}
        />
      </div>

      {/* Contact information */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="Phone Number"
          id="phone"
          type="tel"
          value={formData.phone || ''}
          onChange={(value) => handleInputChange('phone', value)}
          placeholder="+254712345678"
          error={errors.phone}
          onBlur={() => setSubmitted(true)}
        />
        <FormInput
          label="Email Address"
          id="email"
          type="email"
          value={formData.email || ''}
          onChange={(value) => handleInputChange('email', value)}
          placeholder="john@example.com"
          error={errors.email}
          onBlur={() => setSubmitted(true)}
        />
      </div>

      {/* Location and Groups */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="Location/City"
          id="location"
          type="text"
          value={formData.location || ''}
          onChange={(value) => handleInputChange('location', value)}
          placeholder="Nairobi"
          error={errors.location}
          required
          onBlur={() => setSubmitted(true)}
        />
        <FormGroupSelector
          label="Groups"
          id="groups"
          selectedGroups={formData.groups || []}
          onChange={(groups) => handleInputChange('groups', groups)}
          availableGroups={availableGroups}
          helpText="Select up to 5 groups for this member"
          maxGroups={5}
        />
      </div>

      {/* Status and Membership Type */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormSelect
          label="Member Status"
          id="status"
          value={formData.status || MemberStatus.ACTIVE}
          onChange={(value) => handleInputChange('status', value)}
          options={Object.values(MemberStatus).map((status) => ({
            value: status,
            label: status,
          }))}
          required
        />
        <FormSelect
          label="Membership Type"
          id="membershipType"
          value={formData.membershipType || MembershipType.FULL}
          onChange={(value) => handleInputChange('membershipType', value)}
          options={Object.values(MembershipType).map((type) => ({
            value: type,
            label: type,
          }))}
          required
        />
      </div>

      {/* Personal Information */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <FormInput
          label="Age"
          id="age"
          type="number"
          value={formData.age || ''}
          onChange={(value) => handleInputChange('age', value ? parseInt(String(value)) : '')}
          placeholder="25"
          min={0}
          max={150}
        />
        <FormSelect
          label="Gender"
          id="gender"
          value={formData.gender || ''}
          onChange={(value) => handleInputChange('gender', value)}
          options={[
            { value: 'Male', label: 'Male' },
            { value: 'Female', label: 'Female' },
            { value: 'Other', label: 'Other' },
          ]}
          placeholder="Select gender"
        />
        <FormSelect
          label="Marital Status"
          id="maritalStatus"
          value={formData.maritalStatus || MaritalStatus.SINGLE}
          onChange={(value) => handleInputChange('maritalStatus', value)}
          options={Object.values(MaritalStatus).map((status) => ({
            value: status,
            label: status,
          }))}
        />
      </div>

      {/* Join Date */}
      <FormInput
        label="Join Date"
        id="joinDate"
        type="date"
        value={formData.joinDate || new Date().toISOString().split('T')[0]}
        onChange={(value) => handleInputChange('joinDate', value)}
      />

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
          {member ? 'Update Member' : 'Add Member'}
        </button>
      </div>
    </form>
  );
};

export default MemberForm;
