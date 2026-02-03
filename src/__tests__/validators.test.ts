/**
 * Validator Utilities Tests
 *
 * Unit tests for the validation utility functions.
 * Ensures that all validation logic works correctly
 * and handles edge cases properly.
 */

import {
  isNonEmptyString,
  isValidISODate,
  isValidDateRange,
  isValidNotes,
  validateRequestForm,
  MAX_NOTES_LENGTH,
} from '@/utils/validators';
import type { RequestFormData } from '@/types/request';

describe('Validator Utilities', () => {
  describe('isNonEmptyString', () => {
    it('returns true for non-empty strings', () => {
      expect(isNonEmptyString('hello')).toBe(true);
      expect(isNonEmptyString('a')).toBe(true);
      expect(isNonEmptyString('  hello  ')).toBe(true);
    });

    it('returns false for empty strings', () => {
      expect(isNonEmptyString('')).toBe(false);
      expect(isNonEmptyString('   ')).toBe(false);
      expect(isNonEmptyString('\t\n')).toBe(false);
    });
  });

  describe('isValidISODate', () => {
    it('returns true for valid ISO date strings', () => {
      expect(isValidISODate('2024-01-15')).toBe(true);
      expect(isValidISODate('2024-12-31')).toBe(true);
      expect(isValidISODate('2024-02-29')).toBe(true); // Leap year
    });

    it('returns false for invalid date strings', () => {
      expect(isValidISODate('')).toBe(false);
      expect(isValidISODate('invalid')).toBe(false);
      expect(isValidISODate('2024-13-01')).toBe(false); // Invalid month
      expect(isValidISODate('2024-01-32')).toBe(false); // Invalid day
      expect(isValidISODate('2024-02-30')).toBe(false); // Invalid day for February
      expect(isValidISODate('01/15/2024')).toBe(false); // Wrong format
      expect(isValidISODate('2024/01/15')).toBe(false); // Wrong format
    });
  });

  describe('isValidDateRange', () => {
    it('returns true when end date is after start date', () => {
      expect(isValidDateRange('2024-01-01', '2024-01-15')).toBe(true);
      expect(isValidDateRange('2024-01-01', '2024-12-31')).toBe(true);
    });

    it('returns true when end date equals start date', () => {
      expect(isValidDateRange('2024-01-15', '2024-01-15')).toBe(true);
    });

    it('returns false when end date is before start date', () => {
      expect(isValidDateRange('2024-01-15', '2024-01-01')).toBe(false);
      expect(isValidDateRange('2024-12-31', '2024-01-01')).toBe(false);
    });

    it('returns false for invalid date strings', () => {
      expect(isValidDateRange('invalid', '2024-01-15')).toBe(false);
      expect(isValidDateRange('2024-01-15', 'invalid')).toBe(false);
    });
  });

  describe('isValidNotes', () => {
    it('returns true for empty notes', () => {
      expect(isValidNotes('')).toBe(true);
    });

    it('returns true for notes within length limit', () => {
      expect(isValidNotes('Short note')).toBe(true);
      expect(isValidNotes('a'.repeat(MAX_NOTES_LENGTH))).toBe(true);
    });

    it('returns false for notes exceeding length limit', () => {
      expect(isValidNotes('a'.repeat(MAX_NOTES_LENGTH + 1))).toBe(false);
      expect(isValidNotes('a'.repeat(MAX_NOTES_LENGTH + 100))).toBe(false);
    });
  });

  describe('validateRequestForm', () => {
    const validFormData: RequestFormData = {
      requestTitle: 'Test Request',
      destinationEntity: 'Test Entity',
      startDate: '2024-01-01',
      endDate: '2024-01-15',
      notes: '',
    };

    it('returns valid for complete and correct form data', () => {
      const result = validateRequestForm(validFormData);
      expect(result.isValid).toBe(true);
      expect(Object.keys(result.errors)).toHaveLength(0);
    });

    it('returns invalid when request title is empty', () => {
      const result = validateRequestForm({
        ...validFormData,
        requestTitle: '',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.requestTitle).toBe('Request Title is required');
    });

    it('returns invalid when request title is whitespace only', () => {
      const result = validateRequestForm({
        ...validFormData,
        requestTitle: '   ',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.requestTitle).toBe('Request Title is required');
    });

    it('returns invalid when destination entity is empty', () => {
      const result = validateRequestForm({
        ...validFormData,
        destinationEntity: '',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.destinationEntity).toBe('Destination Entity is required');
    });

    it('returns invalid when start date is empty', () => {
      const result = validateRequestForm({
        ...validFormData,
        startDate: '',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.startDate).toBe('Start Date is required');
    });

    it('returns invalid when start date is invalid', () => {
      const result = validateRequestForm({
        ...validFormData,
        startDate: 'invalid-date',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.startDate).toBe('Please enter a valid date');
    });

    it('returns invalid when end date is empty', () => {
      const result = validateRequestForm({
        ...validFormData,
        endDate: '',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.endDate).toBe('End Date is required');
    });

    it('returns invalid when end date is invalid', () => {
      const result = validateRequestForm({
        ...validFormData,
        endDate: 'invalid-date',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.endDate).toBe('Please enter a valid date');
    });

    it('returns invalid when end date is before start date', () => {
      const result = validateRequestForm({
        ...validFormData,
        startDate: '2024-01-15',
        endDate: '2024-01-01',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.endDate).toBe('End Date must be on or after Start Date');
    });

    it('returns valid when end date equals start date', () => {
      const result = validateRequestForm({
        ...validFormData,
        startDate: '2024-01-15',
        endDate: '2024-01-15',
      });
      expect(result.isValid).toBe(true);
    });

    it('returns invalid when notes exceed maximum length', () => {
      const result = validateRequestForm({
        ...validFormData,
        notes: 'a'.repeat(MAX_NOTES_LENGTH + 1),
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.notes).toBe(`Notes must not exceed ${MAX_NOTES_LENGTH} characters`);
    });

    it('returns multiple errors when multiple fields are invalid', () => {
      const result = validateRequestForm({
        requestTitle: '',
        destinationEntity: '',
        startDate: '',
        endDate: '',
        notes: '',
      });
      expect(result.isValid).toBe(false);
      expect(result.errors.requestTitle).toBeDefined();
      expect(result.errors.destinationEntity).toBeDefined();
      expect(result.errors.startDate).toBeDefined();
      expect(result.errors.endDate).toBeDefined();
    });
  });
});
