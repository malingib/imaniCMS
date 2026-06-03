import React, { useState, useEffect } from 'react';
import { Loader2, AlertCircle, MapPin } from 'lucide-react';
import { ChurchEvent, ChurchEventType } from '../types';
import FormInput from './FormInput';
import FormSelect from './FormSelect';
import { validateEvent } from '../utils/validators';

interface EventFormProps {
  event?: ChurchEvent | null;
  onSubmit: (event: Omit<ChurchEvent, 'id'>) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

const EVENT_TYPES: { value: ChurchEventType; label: string }[] = [
  { value: 'WORSHIP', label: 'Worship Service' },
  { value: 'BIBLE_STUDY', label: 'Bible Study' },
  { value: 'PRAYER', label: 'Prayer Meeting' },
  { value: 'OUTREACH', label: 'Outreach' },
  { value: 'YOUTH', label: 'Youth Program' },
  { value: 'OTHER', label: 'Other' },
];

const EventForm: React.FC<EventFormProps> = ({
  event,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const [formData, setFormData] = useState<Partial<ChurchEvent>>(
    event || {
      type: 'WORSHIP',
      attendance: [],
      date: new Date().toISOString().split('T')[0],
      time: '10:00',
    }
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) {
      const validation = validateEvent(formData);
      setErrors(validation.errors);
    }
  }, [formData, submitted]);

  const handleInputChange = (field: keyof ChurchEvent, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const validation = validateEvent(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    try {
      await onSubmit(formData as Omit<ChurchEvent, 'id'>);
    } catch (error) {
      console.error('[v0] Event form submission error:', error);
      setErrors({ submit: 'Failed to save event. Please try again.' });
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

      {/* Event Title */}
      <FormInput
        label="Event Title"
        id="title"
        type="text"
        value={formData.title || ''}
        onChange={(value) => handleInputChange('title', value)}
        placeholder="Sunday Worship Service"
        error={errors.title}
        required
        onBlur={() => setSubmitted(true)}
        helpText="Enter a descriptive event title"
      />

      {/* Event Type and Coordinator */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormSelect
          label="Event Type"
          id="type"
          value={formData.type || 'WORSHIP'}
          onChange={(value) => handleInputChange('type', value)}
          options={EVENT_TYPES}
          required
        />
        <FormInput
          label="Coordinator"
          id="coordinator"
          type="text"
          value={formData.coordinator || ''}
          onChange={(value) => handleInputChange('coordinator', value)}
          placeholder="Pastor John"
          helpText="Person responsible for this event"
        />
      </div>

      {/* Date and Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="Date"
          id="date"
          type="date"
          value={formData.date || new Date().toISOString().split('T')[0]}
          onChange={(value) => handleInputChange('date', value)}
          error={errors.date}
          required
          onBlur={() => setSubmitted(true)}
        />
        <FormInput
          label="Time"
          id="time"
          type="time"
          value={formData.time || '10:00'}
          onChange={(value) => handleInputChange('time', value)}
          error={errors.time}
          required
          onBlur={() => setSubmitted(true)}
        />
      </div>

      {/* Location */}
      <FormInput
        label="Location"
        id="location"
        type="text"
        value={formData.location || ''}
        onChange={(value) => handleInputChange('location', value)}
        placeholder="Main Sanctuary"
        error={errors.location}
        required
        onBlur={() => setSubmitted(true)}
        helpText="Physical location or venue name"
      />

      {/* Contact Person */}
      <FormInput
        label="Contact Person"
        id="contactPerson"
        type="text"
        value={formData.contactPerson || ''}
        onChange={(value) => handleInputChange('contactPerson', value)}
        placeholder="Phone or email for inquiries"
        helpText="How attendees can contact about this event"
      />

      {/* Description */}
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-slate-700 mb-2">
          Description
        </label>
        <textarea
          id="description"
          value={formData.description || ''}
          onChange={(e) => handleInputChange('description', e.target.value)}
          placeholder="Describe the event, agenda, expectations, etc."
          rows={4}
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 outline-none transition-all"
          aria-label="Event description"
        />
      </div>

      {/* RSVP Deadline */}
      <FormInput
        label="RSVP Deadline (optional)"
        id="rsvpDeadline"
        type="date"
        value={formData.rsvpDeadline || ''}
        onChange={(value) => handleInputChange('rsvpDeadline', value)}
        helpText="Latest date for members to confirm attendance"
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
          {event ? 'Update Event' : 'Create Event'}
        </button>
      </div>
    </form>
  );
};

export default EventForm;
