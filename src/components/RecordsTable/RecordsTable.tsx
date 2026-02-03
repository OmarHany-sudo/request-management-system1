/**
 * RecordsTable Component
 *
 * A table component for displaying request records.
 * Features:
 * - Clean, readable table UI with proper styling
 * - Empty state when no data is available
 * - Responsive design (horizontal scroll on mobile)
 * - Formatted date display
 * - Optional notes display
 *
 * Architecture:
 * - Presentational component (no internal state)
 * - Receives data via props
 * - Handles empty state internally
 */

import React, { useMemo } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { FileText, Inbox } from 'lucide-react';
import type { Request } from '@/types/request';

/**
 * Props for the RecordsTable component.
 */
export interface RecordsTableProps {
  /** Array of request records to display */
  requests: Request[];
  /** Optional additional CSS classes */
  className?: string;
}

/**
 * Formats an ISO date string to a human-readable format.
 *
 * @param dateString - ISO 8601 date string
 * @returns Formatted date string (e.g., "Jan 15, 2024")
 */
const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return dateString;
  }
};

/**
 * EmptyState Component
 *
 * Displayed when there are no records to show.
 */
const EmptyState: React.FC = () => (
  <div
    className="flex flex-col items-center justify-center py-16 px-4 text-center"
    data-testid="empty-state"
  >
    <div className="bg-slate-100 rounded-full p-4 mb-4">
      <Inbox className="h-8 w-8 text-slate-400" aria-hidden="true" />
    </div>
    <h3 className="text-lg font-medium text-slate-700 mb-1">No Data Available</h3>
    <p className="text-sm text-slate-500 max-w-sm">
      Submit a new request using the form above to see records here.
    </p>
  </div>
);

/**
 * RecordsTable Component
 *
 * @param requests - Array of request records to display
 * @param className - Optional CSS class names
 */
export const RecordsTable: React.FC<RecordsTableProps> = ({ requests, className = '' }) => {
  /**
   * Determines if the table should show the empty state.
   */
  const isEmpty = useMemo(() => requests.length === 0, [requests]);

  /**
   * Reverses the requests array to show newest first.
   * Memoized to prevent unnecessary re-renders.
   */
  const sortedRequests = useMemo(() => {
    return [...requests].sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }, [requests]);

  if (isEmpty) {
    return (
      <div
        className={`bg-white rounded-lg border border-slate-200 shadow-sm ${className}`}
        aria-label="Records Table"
      >
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-xl font-semibold text-slate-800">Submitted Requests</h2>
        </div>
        <EmptyState />
      </div>
    );
  }

  return (
    <div
      className={`bg-white rounded-lg border border-slate-200 shadow-sm ${className}`}
      aria-label="Records Table"
    >
      <div className="px-6 py-4 border-b border-slate-200">
        <h2 className="text-xl font-semibold text-slate-800">Submitted Requests</h2>
        <p className="text-sm text-slate-500 mt-1">
          {requests.length} {requests.length === 1 ? 'record' : 'records'} found
        </p>
      </div>

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-slate-50 hover:bg-slate-50">
              <TableHead className="text-slate-700 font-semibold">Request Title</TableHead>
              <TableHead className="text-slate-700 font-semibold">Destination Entity</TableHead>
              <TableHead className="text-slate-700 font-semibold">Start Date</TableHead>
              <TableHead className="text-slate-700 font-semibold">End Date</TableHead>
              <TableHead className="text-slate-700 font-semibold">Notes</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {sortedRequests.map((request) => (
              <TableRow
                key={request.id}
                className="hover:bg-slate-50 transition-colors"
                data-testid="record-row"
              >
                <TableCell className="font-medium text-slate-800">
                  {request.requestTitle}
                </TableCell>
                <TableCell className="text-slate-600">{request.destinationEntity}</TableCell>
                <TableCell className="text-slate-600">{formatDate(request.startDate)}</TableCell>
                <TableCell className="text-slate-600">{formatDate(request.endDate)}</TableCell>
                <TableCell className="text-slate-600">
                  {request.notes ? (
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-slate-400 flex-shrink-0" />
                      <span className="truncate max-w-[200px]" title={request.notes}>
                        {request.notes}
                      </span>
                    </div>
                  ) : (
                    <span className="text-slate-400 italic">—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default RecordsTable;
