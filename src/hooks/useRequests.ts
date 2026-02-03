/**
 * useRequests Hook
 *
 * A custom React hook that manages the state and operations for requests.
 * This hook encapsulates all request-related logic, providing a clean API
 * for components to interact with request data.
 *
 * Architecture Notes:
 * - Separates state management from UI components
 * - Provides CRUD operations for requests
 * - Uses in-memory state (can be replaced with API calls for backend integration)
 * - Generates unique IDs using crypto.randomUUID (fallback to timestamp)
 */

import { useState, useCallback, useMemo } from 'react';
import type { Request, RequestFormData } from '@/types/request';
import { validateRequestForm } from '@/utils/validators';

/**
 * Return type for the useRequests hook.
 * Provides requests data and operations for managing them.
 */
export interface UseRequestsReturn {
  /** Array of all requests */
  requests: Request[];
  /** Function to add a new request */
  addRequest: (formData: RequestFormData) => { success: boolean; error?: string };
  /** Function to remove a request by ID */
  removeRequest: (id: string) => void;
  /** Function to clear all requests */
  clearAllRequests: () => void;
  /** Whether there are any requests */
  hasRequests: boolean;
  /** Total count of requests */
  requestCount: number;
}

/**
 * Generates a unique identifier for requests.
 * Uses crypto.randomUUID when available, falls back to timestamp + random.
 *
 * @returns A unique string identifier
 */
const generateId = (): string => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
};

/**
 * Creates a new Request object from form data.
 *
 * @param formData - The validated form data
 * @returns A complete Request object with generated ID and timestamp
 */
const createRequestFromFormData = (formData: RequestFormData): Request => {
  return {
    id: generateId(),
    requestTitle: formData.requestTitle.trim(),
    destinationEntity: formData.destinationEntity.trim(),
    startDate: formData.startDate,
    endDate: formData.endDate,
    notes: formData.notes.trim() || undefined,
    createdAt: new Date().toISOString(),
  };
};

/**
 * Custom hook for managing request state and operations.
 *
 * @param initialRequests - Optional array of initial requests (for testing/hydration)
 * @returns UseRequestsReturn object with requests and operations
 *
 * @example
 * ```tsx
 * const { requests, addRequest, hasRequests } = useRequests();
 *
 * const handleSubmit = (formData: RequestFormData) => {
 *   const result = addRequest(formData);
 *   if (result.success) {
 *     // Handle success
 *   }
 * };
 * ```
 */
export const useRequests = (initialRequests: Request[] = []): UseRequestsReturn => {
  const [requests, setRequests] = useState<Request[]>(initialRequests);

  /**
   * Adds a new request after validating the form data.
   * Returns success status and any validation errors.
   */
  const addRequest = useCallback((formData: RequestFormData): { success: boolean; error?: string } => {
    // Validate form data
    const validation = validateRequestForm(formData);

    if (!validation.isValid) {
      const firstError = Object.values(validation.errors)[0];
      return { success: false, error: firstError };
    }

    // Create and add the new request
    const newRequest = createRequestFromFormData(formData);

    setRequests((prevRequests) => [newRequest, ...prevRequests]);

    return { success: true };
  }, []);

  /**
   * Removes a request by its ID.
   */
  const removeRequest = useCallback((id: string): void => {
    setRequests((prevRequests) => prevRequests.filter((request) => request.id !== id));
  }, []);

  /**
   * Clears all requests from the state.
   */
  const clearAllRequests = useCallback((): void => {
    setRequests([]);
  }, []);

  // Derived state for convenience
  const hasRequests = useMemo(() => requests.length > 0, [requests]);
  const requestCount = useMemo(() => requests.length, [requests]);

  return {
    requests,
    addRequest,
    removeRequest,
    clearAllRequests,
    hasRequests,
    requestCount,
  };
};

export default useRequests;
