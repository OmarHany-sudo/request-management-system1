/**
 * Request Types Module
 *
 * This module defines all TypeScript interfaces and types related to the Request entity.
 * Centralizing types here ensures consistency across the application and makes
 * future refactoring easier as the application scales.
 */

/**
 * Represents the core Request entity.
 * This interface defines the shape of a request record in the system.
 *
 * @property id - Unique identifier for the request (UUID format)
 * @property requestTitle - Title/description of the request
 * @property destinationEntity - The target entity/department for the request
 * @property startDate - Start date of the request period (ISO 8601 format)
 * @property endDate - End date of the request period (ISO 8601 format)
 * @property notes - Optional additional notes or comments
 * @property createdAt - Timestamp when the request was created
 */
export interface Request {
  id: string;
  requestTitle: string;
  destinationEntity: string;
  startDate: string;
  endDate: string;
  notes?: string;
  createdAt: string;
}

/**
 * DTO for creating a new request.
 * Omits auto-generated fields (id, createdAt) that are set by the system.
 * This type is used for form submissions and API requests.
 */
export type CreateRequestDTO = Omit<Request, 'id' | 'createdAt'>;

/**
 * Form data structure for the request form.
 * All fields are strings to match HTML input values.
 * Notes is optional as per requirements.
 */
export interface RequestFormData {
  requestTitle: string;
  destinationEntity: string;
  startDate: string;
  endDate: string;
  notes: string;
}

/**
 * Validation error structure for form fields.
 * Each field can have an optional error message.
 */
export interface RequestFormErrors {
  requestTitle?: string;
  destinationEntity?: string;
  startDate?: string;
  endDate?: string;
  notes?: string;
}

/**
 * Form validation state.
 * Tracks whether the form is valid and any field-specific errors.
 */
export interface ValidationResult {
  isValid: boolean;
  errors: RequestFormErrors;
}

/**
 * Sort options for the records table.
 */
export type SortField = keyof Request;
export type SortDirection = 'asc' | 'desc';

export interface SortConfig {
  field: SortField;
  direction: SortDirection;
}
