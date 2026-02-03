/**
 * useRequests Hook Tests
 *
 * Unit tests for the custom useRequests hook.
 * Tests state management, CRUD operations, and edge cases.
 */

import { renderHook, act } from '@testing-library/react';
import { useRequests } from '@/hooks/useRequests';
import type { Request, RequestFormData } from '@/types/request';

describe('useRequests Hook', () => {
  const validFormData: RequestFormData = {
    requestTitle: 'Test Request',
    destinationEntity: 'Test Entity',
    startDate: '2024-01-01',
    endDate: '2024-01-15',
    notes: 'Test notes',
  };

  describe('Initial State', () => {
    it('initializes with empty requests array by default', () => {
      const { result } = renderHook(() => useRequests());

      expect(result.current.requests).toEqual([]);
      expect(result.current.hasRequests).toBe(false);
      expect(result.current.requestCount).toBe(0);
    });

    it('initializes with provided initial requests', () => {
      const initialRequests: Request[] = [
        {
          id: 'test-id-1',
          requestTitle: 'Initial Request',
          destinationEntity: 'Initial Entity',
          startDate: '2024-01-01',
          endDate: '2024-01-15',
          notes: 'Initial notes',
          createdAt: '2024-01-01T00:00:00.000Z',
        },
      ];

      const { result } = renderHook(() => useRequests(initialRequests));

      expect(result.current.requests).toHaveLength(1);
      expect(result.current.hasRequests).toBe(true);
      expect(result.current.requestCount).toBe(1);
    });
  });

  describe('addRequest', () => {
    it('adds a valid request successfully', () => {
      const { result } = renderHook(() => useRequests());

      act(() => {
        const addResult = result.current.addRequest(validFormData);
        expect(addResult.success).toBe(true);
      });

      expect(result.current.requests).toHaveLength(1);
      expect(result.current.hasRequests).toBe(true);
      expect(result.current.requestCount).toBe(1);

      const addedRequest = result.current.requests[0];
      expect(addedRequest.requestTitle).toBe(validFormData.requestTitle);
      expect(addedRequest.destinationEntity).toBe(validFormData.destinationEntity);
      expect(addedRequest.startDate).toBe(validFormData.startDate);
      expect(addedRequest.endDate).toBe(validFormData.endDate);
      expect(addedRequest.notes).toBe(validFormData.notes);
      expect(addedRequest.id).toBeDefined();
      expect(addedRequest.createdAt).toBeDefined();
    });

    it('trims whitespace from request title and destination entity', () => {
      const { result } = renderHook(() => useRequests());

      act(() => {
        result.current.addRequest({
          ...validFormData,
          requestTitle: '  Test Request  ',
          destinationEntity: '  Test Entity  ',
        });
      });

      const addedRequest = result.current.requests[0];
      expect(addedRequest.requestTitle).toBe('Test Request');
      expect(addedRequest.destinationEntity).toBe('Test Entity');
    });

    it('handles empty notes by setting them to undefined', () => {
      const { result } = renderHook(() => useRequests());

      act(() => {
        result.current.addRequest({
          ...validFormData,
          notes: '',
        });
      });

      const addedRequest = result.current.requests[0];
      expect(addedRequest.notes).toBeUndefined();
    });

    it('trims whitespace from notes', () => {
      const { result } = renderHook(() => useRequests());

      act(() => {
        result.current.addRequest({
          ...validFormData,
          notes: '  Test notes  ',
        });
      });

      const addedRequest = result.current.requests[0];
      expect(addedRequest.notes).toBe('Test notes');
    });

    it('fails to add request with missing required fields', () => {
      const { result } = renderHook(() => useRequests());

      act(() => {
        const addResult = result.current.addRequest({
          ...validFormData,
          requestTitle: '',
        });
        expect(addResult.success).toBe(false);
        expect(addResult.error).toBeDefined();
      });

      expect(result.current.requests).toHaveLength(0);
    });

    it('fails to add request with invalid date range', () => {
      const { result } = renderHook(() => useRequests());

      act(() => {
        const addResult = result.current.addRequest({
          ...validFormData,
          startDate: '2024-01-15',
          endDate: '2024-01-01',
        });
        expect(addResult.success).toBe(false);
        expect(addResult.error).toBe('End Date must be on or after Start Date');
      });

      expect(result.current.requests).toHaveLength(0);
    });

    it('adds multiple requests', () => {
      const { result } = renderHook(() => useRequests());

      act(() => {
        result.current.addRequest({
          ...validFormData,
          requestTitle: 'First Request',
        });
      });

      act(() => {
        result.current.addRequest({
          ...validFormData,
          requestTitle: 'Second Request',
        });
      });

      expect(result.current.requests).toHaveLength(2);
      expect(result.current.requestCount).toBe(2);
    });

    it('generates unique IDs for each request', () => {
      const { result } = renderHook(() => useRequests());

      act(() => {
        result.current.addRequest(validFormData);
      });

      act(() => {
        result.current.addRequest({
          ...validFormData,
          requestTitle: 'Another Request',
        });
      });

      const [firstRequest, secondRequest] = result.current.requests;
      expect(firstRequest.id).not.toBe(secondRequest.id);
    });
  });

  describe('removeRequest', () => {
    it('removes a request by ID', () => {
      const { result } = renderHook(() => useRequests());

      act(() => {
        result.current.addRequest(validFormData);
      });

      const requestId = result.current.requests[0].id;

      act(() => {
        result.current.removeRequest(requestId);
      });

      expect(result.current.requests).toHaveLength(0);
      expect(result.current.hasRequests).toBe(false);
    });

    it('does nothing when removing non-existent ID', () => {
      const { result } = renderHook(() => useRequests());

      act(() => {
        result.current.addRequest(validFormData);
      });

      act(() => {
        result.current.removeRequest('non-existent-id');
      });

      expect(result.current.requests).toHaveLength(1);
    });
  });

  describe('clearAllRequests', () => {
    it('removes all requests', () => {
      const { result } = renderHook(() => useRequests());

      act(() => {
        result.current.addRequest(validFormData);
      });

      act(() => {
        result.current.addRequest({
          ...validFormData,
          requestTitle: 'Another Request',
        });
      });

      expect(result.current.requests).toHaveLength(2);

      act(() => {
        result.current.clearAllRequests();
      });

      expect(result.current.requests).toHaveLength(0);
      expect(result.current.hasRequests).toBe(false);
      expect(result.current.requestCount).toBe(0);
    });

    it('works when there are no requests', () => {
      const { result } = renderHook(() => useRequests());

      act(() => {
        result.current.clearAllRequests();
      });

      expect(result.current.requests).toHaveLength(0);
    });
  });
});
