/**
 * App Component
 *
 * Main application component that integrates the RequestForm and RecordsTable.
 * Manages the high-level layout and coordinates between form submissions
 * and table display.
 *
 * Architecture:
 * - Uses custom useRequests hook for state management
 * - Clean separation between form and table components
 * - Responsive layout with proper spacing
 */

import React, { useCallback } from 'react';
import { RequestForm } from '@/components/RequestForm';
import { RecordsTable } from '@/components/RecordsTable';
import { useRequests } from '@/hooks/useRequests';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';
import type { RequestFormData } from '@/types/request';
import { ClipboardList, FileCheck } from 'lucide-react';

/**
 * Header Component
 *
 * Displays the application header with title and description.
 */
const Header: React.FC = () => (
  <header className="bg-white border-b border-slate-200">
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center gap-3">
        <div className="bg-indigo-600 rounded-lg p-2">
          <ClipboardList className="h-6 w-6 text-white" aria-hidden="true" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Request Management</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Create and manage your requests efficiently
          </p>
        </div>
      </div>
    </div>
  </header>
);

/**
 * Main App Component
 *
 * Integrates all components and manages the application state.
 */
const App: React.FC = () => {
  const { requests, addRequest } = useRequests();

  /**
   * Handles form submission.
   * Adds the request and shows a success toast notification.
   */
  const handleFormSubmit = useCallback(
    (formData: RequestFormData) => {
      const result = addRequest(formData);

      if (result.success) {
        toast.success('Request submitted successfully', {
          description: `"${formData.requestTitle}" has been added to the records.`,
          icon: <FileCheck className="h-4 w-4" />,
        });
      } else {
        toast.error('Submission failed', {
          description: result.error || 'Please check your input and try again.',
        });
      }
    },
    [addRequest]
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <Header />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Request Form Section */}
          <section aria-labelledby="form-heading">
            <h2 id="form-heading" className="sr-only">
              New Request Form
            </h2>
            <RequestForm onSubmit={handleFormSubmit} />
          </section>

          {/* Records Table Section */}
          <section aria-labelledby="table-heading">
            <h2 id="table-heading" className="sr-only">
              Submitted Requests
            </h2>
            <RecordsTable requests={requests} />
          </section>
        </div>
      </main>

      {/* Toast notifications */}
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'white',
            border: '1px solid #e2e8f0',
          },
        }}
      />

      {/* Footer */}
      <footer className="border-t border-slate-200 mt-auto">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <p className="text-sm text-slate-400 text-center">
            Request Management System • Built with React & TypeScript
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
