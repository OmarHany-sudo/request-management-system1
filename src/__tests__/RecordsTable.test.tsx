/**
 * RecordsTable Component Tests
 *
 * Unit tests for the RecordsTable component.
 * Tests rendering, empty state, data display, and formatting.
 */

import { render, screen, within } from '@testing-library/react';
import { RecordsTable } from '@/components/RecordsTable';
import type { Request } from '@/types/request';

describe('RecordsTable Component', () => {
  const mockRequests: Request[] = [
    {
      id: 'test-id-1',
      requestTitle: 'First Request',
      destinationEntity: 'Entity A',
      startDate: '2024-01-01',
      endDate: '2024-01-15',
      notes: 'First notes',
      createdAt: '2024-01-01T10:00:00.000Z',
    },
    {
      id: 'test-id-2',
      requestTitle: 'Second Request',
      destinationEntity: 'Entity B',
      startDate: '2024-02-01',
      endDate: '2024-02-28',
      notes: undefined,
      createdAt: '2024-01-02T10:00:00.000Z',
    },
    {
      id: 'test-id-3',
      requestTitle: 'Third Request',
      destinationEntity: 'Entity C',
      startDate: '2024-03-01',
      endDate: '2024-03-31',
      notes: 'Third notes with longer text',
      createdAt: '2024-01-03T10:00:00.000Z',
    },
  ];

  describe('Empty State', () => {
    it('renders empty state when no requests are provided', () => {
      render(<RecordsTable requests={[]} />);

      expect(screen.getByTestId('empty-state')).toBeInTheDocument();
      expect(screen.getByText('No Data Available')).toBeInTheDocument();
      expect(
        screen.getByText('Submit a new request using the form above to see records here.')
      ).toBeInTheDocument();
    });

    it('does not render table when empty', () => {
      render(<RecordsTable requests={[]} />);

      expect(screen.queryByRole('table')).not.toBeInTheDocument();
    });

    it('shows correct heading in empty state', () => {
      render(<RecordsTable requests={[]} />);

      expect(screen.getByText('Submitted Requests')).toBeInTheDocument();
    });
  });

  describe('With Data', () => {
    it('renders table when requests are provided', () => {
      render(<RecordsTable requests={mockRequests} />);

      expect(screen.getByRole('table')).toBeInTheDocument();
    });

    it('renders correct table headers', () => {
      render(<RecordsTable requests={mockRequests} />);

      const headers = screen.getAllByRole('columnheader');
      expect(headers).toHaveLength(5);
      expect(headers[0]).toHaveTextContent('Request Title');
      expect(headers[1]).toHaveTextContent('Destination Entity');
      expect(headers[2]).toHaveTextContent('Start Date');
      expect(headers[3]).toHaveTextContent('End Date');
      expect(headers[4]).toHaveTextContent('Notes');
    });

    it('renders correct number of rows', () => {
      render(<RecordsTable requests={mockRequests} />);

      const rows = screen.getAllByTestId('record-row');
      expect(rows).toHaveLength(3);
    });

    it('displays request titles correctly', () => {
      render(<RecordsTable requests={mockRequests} />);

      expect(screen.getByText('First Request')).toBeInTheDocument();
      expect(screen.getByText('Second Request')).toBeInTheDocument();
      expect(screen.getByText('Third Request')).toBeInTheDocument();
    });

    it('displays destination entities correctly', () => {
      render(<RecordsTable requests={mockRequests} />);

      expect(screen.getByText('Entity A')).toBeInTheDocument();
      expect(screen.getByText('Entity B')).toBeInTheDocument();
      expect(screen.getByText('Entity C')).toBeInTheDocument();
    });

    it('formats dates correctly', () => {
      render(<RecordsTable requests={mockRequests} />);

      // Dates should be formatted as "Jan 1, 2024" etc.
      expect(screen.getByText('Jan 1, 2024')).toBeInTheDocument();
      expect(screen.getByText('Jan 15, 2024')).toBeInTheDocument();
      expect(screen.getByText('Feb 1, 2024')).toBeInTheDocument();
      expect(screen.getByText('Feb 28, 2024')).toBeInTheDocument();
    });

    it('displays notes when present', () => {
      render(<RecordsTable requests={mockRequests} />);

      expect(screen.getByText('First notes')).toBeInTheDocument();
      expect(screen.getByText('Third notes with longer text')).toBeInTheDocument();
    });

    it('shows dash for empty notes', () => {
      render(<RecordsTable requests={mockRequests} />);

      const rows = screen.getAllByTestId('record-row');
      const secondRow = rows[1];

      expect(within(secondRow).getByText('—')).toBeInTheDocument();
    });

    it('shows record count in header', () => {
      render(<RecordsTable requests={mockRequests} />);

      expect(screen.getByText('3 records found')).toBeInTheDocument();
    });

    it('shows singular "record" when only one item', () => {
      render(<RecordsTable requests={[mockRequests[0]]} />);

      expect(screen.getByText('1 record found')).toBeInTheDocument();
    });
  });

  describe('Sorting', () => {
    it('sorts requests by createdAt in descending order (newest first)', () => {
      render(<RecordsTable requests={mockRequests} />);

      const rows = screen.getAllByTestId('record-row');

      // Newest first (Third Request was created last)
      expect(within(rows[0]).getByText('Third Request')).toBeInTheDocument();
      expect(within(rows[1]).getByText('Second Request')).toBeInTheDocument();
      expect(within(rows[2]).getByText('First Request')).toBeInTheDocument();
    });
  });

  describe('Accessibility', () => {
    it('has proper aria-label', () => {
      render(<RecordsTable requests={mockRequests} />);

      expect(screen.getByLabelText('Records Table')).toBeInTheDocument();
    });

    it('table has proper structure with headers', () => {
      render(<RecordsTable requests={mockRequests} />);

      const table = screen.getByRole('table');
      expect(table).toBeInTheDocument();

      const headers = screen.getAllByRole('columnheader');
      expect(headers.length).toBeGreaterThan(0);
    });

    it('rows have data-testid for testing', () => {
      render(<RecordsTable requests={mockRequests} />);

      const rows = screen.getAllByTestId('record-row');
      expect(rows).toHaveLength(3);
    });
  });

  describe('Edge Cases', () => {
    it('handles requests with very long notes', () => {
      const longNoteRequest: Request = {
        ...mockRequests[0],
        notes: 'a'.repeat(500),
      };

      render(<RecordsTable requests={[longNoteRequest]} />);

      expect(screen.getByText('a'.repeat(500))).toBeInTheDocument();
    });

    it('handles requests with special characters in text', () => {
      const specialCharRequest: Request = {
        ...mockRequests[0],
        requestTitle: 'Request with <special> & "characters"',
        destinationEntity: 'Entity <script>alert("xss")</script>',
      };

      render(<RecordsTable requests={[specialCharRequest]} />);

      expect(screen.getByText('Request with <special> & "characters"')).toBeInTheDocument();
      expect(screen.getByText('Entity <script>alert("xss")</script>')).toBeInTheDocument();
    });

    it('handles invalid date strings gracefully', () => {
      const invalidDateRequest: Request = {
        ...mockRequests[0],
        startDate: 'invalid-date',
        endDate: 'also-invalid',
      };

      render(<RecordsTable requests={[invalidDateRequest]} />);

      // Should display the original string if parsing fails
      expect(screen.getByText('invalid-date')).toBeInTheDocument();
    });
  });
});
