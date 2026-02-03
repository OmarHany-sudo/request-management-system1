/**
 * RequestForm Component
 *
 * A form component for creating new request records.
 * Features:
 * - Real-time field validation
 * - Accessible form controls with proper labels
 * - Error display for invalid fields
 * - Success callback after submission
 * - Form reset after successful submission
 *
 * Architecture:
 * - Controlled components for all form fields
 * - Validation handled by utility functions
 * - State managed locally, submission handled via callback
 */

import React, { useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CalendarIcon } from 'lucide-react';
import type { RequestFormData, RequestFormErrors } from '@/types/request';
import { validateRequestForm } from '@/utils/validators';

/**
 * Props for the RequestForm component.
 */
export interface RequestFormProps {
  /** Callback fired when form is successfully submitted */
  onSubmit: (formData: RequestFormData) => void;
  /** Optional additional CSS classes */
  className?: string;
}

/**
 * Initial empty state for the form.
 */
const INITIAL_FORM_DATA: RequestFormData = {
  requestTitle: '',
  destinationEntity: '',
  startDate: '',
  endDate: '',
  notes: '',
};

/**
 * RequestForm Component
 *
 * @param onSubmit - Callback function called with form data on successful submission
 * @param className - Optional CSS class names
 */
export const RequestForm: React.FC<RequestFormProps> = ({ onSubmit, className = '' }) => {
  const [formData, setFormData] = useState<RequestFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<RequestFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  /**
   * Updates form data for a specific field.
   * Clears any existing error for that field.
   */
  const handleFieldChange = useCallback(
    (field: keyof RequestFormData, value: string) => {
      setFormData((prev) => ({ ...prev, [field]: value }));

      // Clear error for this field when user starts typing
      if (errors[field]) {
        setErrors((prev) => {
          const newErrors = { ...prev };
          delete newErrors[field];
          return newErrors;
        });
      }
    },
    [errors]
  );

  /**
   * Validates all form fields and returns validation result.
   */
  const validateForm = useCallback((): boolean => {
    const validation = validateRequestForm(formData);
    setErrors(validation.errors);
    return validation.isValid;
  }, [formData]);

  /**
   * Handles form submission.
   * Validates fields, calls onSubmit callback, and resets form on success.
   */
  const handleSubmit = useCallback(
    (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();

      // Validate form
      if (!validateForm()) {
        return;
      }

      setIsSubmitting(true);

      try {
        // Call the submit handler
        onSubmit({ ...formData });

        // Reset form after successful submission
        setFormData(INITIAL_FORM_DATA);
        setErrors({});
      } finally {
        setIsSubmitting(false);
      }
    },
    [formData, onSubmit, validateForm]
  );

  /**
   * Determines the input border color based on error state.
   */
  const getInputClassName = useCallback(
    (fieldName: keyof RequestFormData): string => {
      const baseClasses =
        'w-full transition-colors focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500';
      const errorClasses = errors[fieldName]
        ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
        : 'border-slate-200';
      return `${baseClasses} ${errorClasses}`;
    },
    [errors]
  );

  return (
    <form
      onSubmit={handleSubmit}
      className={`bg-white rounded-lg border border-slate-200 p-6 shadow-sm ${className}`}
      aria-label="Request Form"
      noValidate
    >
      <h2 className="text-xl font-semibold text-slate-800 mb-6">New Request</h2>

      <div className="space-y-5">
        {/* Request Title Field */}
        <div className="space-y-2">
          <Label htmlFor="requestTitle" className="text-sm font-medium text-slate-700">
            Request Title <span className="text-red-500">*</span>
          </Label>
          <Input
            id="requestTitle"
            type="text"
            value={formData.requestTitle}
            onChange={(e) => handleFieldChange('requestTitle', e.target.value)}
            placeholder="Enter request title"
            className={getInputClassName('requestTitle')}
            aria-invalid={!!errors.requestTitle}
            aria-describedby={errors.requestTitle ? 'requestTitle-error' : undefined}
          />
          {errors.requestTitle && (
            <p id="requestTitle-error" className="text-sm text-red-500 mt-1" role="alert">
              {errors.requestTitle}
            </p>
          )}
        </div>

        {/* Destination Entity Field */}
        <div className="space-y-2">
          <Label htmlFor="destinationEntity" className="text-sm font-medium text-slate-700">
            Destination Entity <span className="text-red-500">*</span>
          </Label>
          <Input
            id="destinationEntity"
            type="text"
            value={formData.destinationEntity}
            onChange={(e) => handleFieldChange('destinationEntity', e.target.value)}
            placeholder="Enter destination entity"
            className={getInputClassName('destinationEntity')}
            aria-invalid={!!errors.destinationEntity}
            aria-describedby={errors.destinationEntity ? 'destinationEntity-error' : undefined}
          />
          {errors.destinationEntity && (
            <p id="destinationEntity-error" className="text-sm text-red-500 mt-1" role="alert">
              {errors.destinationEntity}
            </p>
          )}
        </div>

        {/* Date Fields Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Start Date Field */}
          <div className="space-y-2">
            <Label htmlFor="startDate" className="text-sm font-medium text-slate-700">
              Start Date <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => handleFieldChange('startDate', e.target.value)}
                className={getInputClassName('startDate')}
                aria-invalid={!!errors.startDate}
                aria-describedby={errors.startDate ? 'startDate-error' : undefined}
              />
              <CalendarIcon
                className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none"
                aria-hidden="true"
              />
            </div>
            {errors.startDate && (
              <p id="startDate-error" className="text-sm text-red-500 mt-1" role="alert">
                {errors.startDate}
              </p>
            )}
          </div>

          {/* End Date Field */}
          <div className="space-y-2">
            <Label htmlFor="endDate" className="text-sm font-medium text-slate-700">
              End Date <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => handleFieldChange('endDate', e.target.value)}
                className={getInputClassName('endDate')}
                aria-invalid={!!errors.endDate}
                aria-describedby={errors.endDate ? 'endDate-error' : undefined}
              />
              <CalendarIcon
                className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none"
                aria-hidden="true"
              />
            </div>
            {errors.endDate && (
              <p id="endDate-error" className="text-sm text-red-500 mt-1" role="alert">
                {errors.endDate}
              </p>
            )}
          </div>
        </div>

        {/* Notes Field */}
        <div className="space-y-2">
          <Label htmlFor="notes" className="text-sm font-medium text-slate-700">
            Notes <span className="text-slate-400 font-normal">(optional)</span>
          </Label>
          <Textarea
            id="notes"
            value={formData.notes}
            onChange={(e) => handleFieldChange('notes', e.target.value)}
            placeholder="Add any additional notes..."
            rows={3}
            className={`${getInputClassName('notes')} resize-none`}
            aria-invalid={!!errors.notes}
            aria-describedby={errors.notes ? 'notes-error' : undefined}
          />
          {errors.notes && (
            <p id="notes-error" className="text-sm text-red-500 mt-1" role="alert">
              {errors.notes}
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full md:w-auto px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </Button>
        </div>
      </div>
    </form>
  );
};

export default RequestForm;
