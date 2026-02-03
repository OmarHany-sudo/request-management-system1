/**
 * Validation Utilities Module
 *
 * This module provides centralized validation logic for forms and data.
 * Separating validation concerns ensures consistency and reusability
 * across the application.
 */

import type { RequestFormData, RequestFormErrors, ValidationResult } from '@/types/request';

/**
 * Validates that a string is not empty after trimming whitespace.
 *
 * @param value - The string to validate
 * @returns true if the string is non-empty
 */
export const isNonEmptyString = (value: string): boolean => {
  return value.trim().length > 0;
};

/**
 * Validates that a date string is in valid ISO 8601 format (YYYY-MM-DD).
 *
 * @param dateString - The date string to validate
 * @returns true if the date string is valid
 */
export const isValidISODate = (dateString: string): boolean => {
  if (!dateString) return false;

  // Check format using regex (YYYY-MM-DD)
  const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
  if (!isoDateRegex.test(dateString)) return false;

  // Verify it's a valid date
  const date = new Date(dateString);
  const timestamp = date.getTime();

  if (isNaN(timestamp)) return false;

  // Ensure the date components match (prevents invalid dates like 2024-02-30)
  const [year, month, day] = dateString.split('-').map(Number);
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() + 1 === month &&
    date.getUTCDate() === day
  );
};

/**
 * Validates that the end date is not before the start date.
 *
 * @param startDate - The start date string (ISO 8601)
 * @param endDate - The end date string (ISO 8601)
 * @returns true if the date range is valid
 */
export const isValidDateRange = (startDate: string, endDate: string): boolean => {
  if (!isValidISODate(startDate) || !isValidISODate(endDate)) return false;

  const start = new Date(startDate);
  const end = new Date(endDate);

  return end.getTime() >= start.getTime();
};

/**
 * Maximum length for notes field to prevent abuse.
 */
export const MAX_NOTES_LENGTH = 1000;

/**
 * Validates the notes field length.
 *
 * @param notes - The notes string to validate
 * @returns true if notes is valid (empty or within length limit)
 */
export const isValidNotes = (notes: string): boolean => {
  return notes.length <= MAX_NOTES_LENGTH;
};

/**
 * Validates the entire request form.
 * Returns a ValidationResult with isValid flag and any field errors.
 *
 * @param formData - The form data to validate
 * @returns ValidationResult containing isValid flag and errors object
 */
export const validateRequestForm = (formData: RequestFormData): ValidationResult => {
  const errors: RequestFormErrors = {};

  // Validate Request Title (required)
  if (!isNonEmptyString(formData.requestTitle)) {
    errors.requestTitle = 'Request Title is required';
  }

  // Validate Destination Entity (required)
  if (!isNonEmptyString(formData.destinationEntity)) {
    errors.destinationEntity = 'Destination Entity is required';
  }

  // Validate Start Date (required)
  if (!isNonEmptyString(formData.startDate)) {
    errors.startDate = 'Start Date is required';
  } else if (!isValidISODate(formData.startDate)) {
    errors.startDate = 'Please enter a valid date';
  }

  // Validate End Date (required)
  if (!isNonEmptyString(formData.endDate)) {
    errors.endDate = 'End Date is required';
  } else if (!isValidISODate(formData.endDate)) {
    errors.endDate = 'Please enter a valid date';
  }

  // Validate date range (only if both dates are valid individually)
  if (!errors.startDate && !errors.endDate) {
    if (!isValidDateRange(formData.startDate, formData.endDate)) {
      errors.endDate = 'End Date must be on or after Start Date';
    }
  }

  // Validate Notes (optional but has max length)
  if (!isValidNotes(formData.notes)) {
    errors.notes = `Notes must not exceed ${MAX_NOTES_LENGTH} characters`;
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

/**
 * Error messages for common validation scenarios.
 * Centralized for consistency and i18n support in the future.
 */
export const ERROR_MESSAGES = {
  REQUIRED: 'This field is required',
  INVALID_DATE: 'Please enter a valid date',
  INVALID_DATE_RANGE: 'End Date must be on or after Start Date',
  MAX_LENGTH_EXCEEDED: (max: number) => `Must not exceed ${max} characters`,
} as const;
