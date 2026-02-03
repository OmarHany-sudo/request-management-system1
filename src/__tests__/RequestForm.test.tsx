/**
 * RequestForm Component Tests
 *
 * Unit tests for the RequestForm component.
 * Tests rendering, user interactions, validation, and submission behavior.
 */

import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RequestForm } from '@/components/RequestForm';

describe('RequestForm Component', () => {
  const mockOnSubmit = jest.fn();

  beforeEach(() => {
    mockOnSubmit.mockClear();
  });

  describe('Rendering', () => {
    it('renders all form fields', () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      expect(screen.getByLabelText(/Request Title/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Destination Entity/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Start Date/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/End Date/i)).toBeInTheDocument();
      expect(screen.getByLabelText(/Notes/i)).toBeInTheDocument();
    });

    it('renders the submit button', () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      expect(screen.getByRole('button', { name: /Submit Request/i })).toBeInTheDocument();
    });

    it('marks required fields with asterisk', () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const requestTitleLabel = screen.getByText('Request Title');
      const destinationEntityLabel = screen.getByText('Destination Entity');
      const startDateLabel = screen.getByText('Start Date');
      const endDateLabel = screen.getByText('End Date');

      expect(requestTitleLabel.parentElement).toContainHTML('*');
      expect(destinationEntityLabel.parentElement).toContainHTML('*');
      expect(startDateLabel.parentElement).toContainHTML('*');
      expect(endDateLabel.parentElement).toContainHTML('*');
    });

    it('marks notes field as optional', () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      expect(screen.getByText('(optional)')).toBeInTheDocument();
    });
  });

  describe('Form Input', () => {
    it('updates request title field on input', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const input = screen.getByLabelText(/Request Title/i);
      await userEvent.type(input, 'Test Request');

      expect(input).toHaveValue('Test Request');
    });

    it('updates destination entity field on input', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const input = screen.getByLabelText(/Destination Entity/i);
      await userEvent.type(input, 'Test Entity');

      expect(input).toHaveValue('Test Entity');
    });

    it('updates start date field on input', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const input = screen.getByLabelText(/Start Date/i);
      await userEvent.type(input, '2024-01-01');

      expect(input).toHaveValue('2024-01-01');
    });

    it('updates end date field on input', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const input = screen.getByLabelText(/End Date/i);
      await userEvent.type(input, '2024-01-15');

      expect(input).toHaveValue('2024-01-15');
    });

    it('updates notes field on input', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const input = screen.getByLabelText(/Notes/i);
      await userEvent.type(input, 'Test notes');

      expect(input).toHaveValue('Test notes');
    });
  });

  describe('Validation', () => {
    it('shows error when submitting with empty request title', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const submitButton = screen.getByRole('button', { name: /Submit Request/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Request Title is required')).toBeInTheDocument();
      });
    });

    it('shows error when submitting with empty destination entity', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const submitButton = screen.getByRole('button', { name: /Submit Request/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Destination Entity is required')).toBeInTheDocument();
      });
    });

    it('shows error when submitting with empty start date', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const submitButton = screen.getByRole('button', { name: /Submit Request/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Start Date is required')).toBeInTheDocument();
      });
    });

    it('shows error when submitting with empty end date', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const submitButton = screen.getByRole('button', { name: /Submit Request/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('End Date is required')).toBeInTheDocument();
      });
    });

    it('shows error when end date is before start date', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      await userEvent.type(screen.getByLabelText(/Request Title/i), 'Test');
      await userEvent.type(screen.getByLabelText(/Destination Entity/i), 'Test');
      await userEvent.type(screen.getByLabelText(/Start Date/i), '2024-01-15');
      await userEvent.type(screen.getByLabelText(/End Date/i), '2024-01-01');

      const submitButton = screen.getByRole('button', { name: /Submit Request/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('End Date must be on or after Start Date')).toBeInTheDocument();
      });
    });

    it('clears error when user starts typing in a field with error', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const submitButton = screen.getByRole('button', { name: /Submit Request/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByText('Request Title is required')).toBeInTheDocument();
      });

      await userEvent.type(screen.getByLabelText(/Request Title/i), 'Test');

      await waitFor(() => {
        expect(screen.queryByText('Request Title is required')).not.toBeInTheDocument();
      });
    });
  });

  describe('Submission', () => {
    it('calls onSubmit with form data when all fields are valid', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      await userEvent.type(screen.getByLabelText(/Request Title/i), 'Test Request');
      await userEvent.type(screen.getByLabelText(/Destination Entity/i), 'Test Entity');
      await userEvent.type(screen.getByLabelText(/Start Date/i), '2024-01-01');
      await userEvent.type(screen.getByLabelText(/End Date/i), '2024-01-15');
      await userEvent.type(screen.getByLabelText(/Notes/i), 'Test notes');

      const submitButton = screen.getByRole('button', { name: /Submit Request/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalledWith({
          requestTitle: 'Test Request',
          destinationEntity: 'Test Entity',
          startDate: '2024-01-01',
          endDate: '2024-01-15',
          notes: 'Test notes',
        });
      });
    });

    it('calls onSubmit without notes when notes field is empty', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      await userEvent.type(screen.getByLabelText(/Request Title/i), 'Test Request');
      await userEvent.type(screen.getByLabelText(/Destination Entity/i), 'Test Entity');
      await userEvent.type(screen.getByLabelText(/Start Date/i), '2024-01-01');
      await userEvent.type(screen.getByLabelText(/End Date/i), '2024-01-15');

      const submitButton = screen.getByRole('button', { name: /Submit Request/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockOnSubmit).toHaveBeenCalledWith({
          requestTitle: 'Test Request',
          destinationEntity: 'Test Entity',
          startDate: '2024-01-01',
          endDate: '2024-01-15',
          notes: '',
        });
      });
    });

    it('does not call onSubmit when validation fails', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const submitButton = screen.getByRole('button', { name: /Submit Request/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(mockOnSubmit).not.toHaveBeenCalled();
      });
    });

    it('clears form fields after successful submission', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      await userEvent.type(screen.getByLabelText(/Request Title/i), 'Test Request');
      await userEvent.type(screen.getByLabelText(/Destination Entity/i), 'Test Entity');
      await userEvent.type(screen.getByLabelText(/Start Date/i), '2024-01-01');
      await userEvent.type(screen.getByLabelText(/End Date/i), '2024-01-15');

      const submitButton = screen.getByRole('button', { name: /Submit Request/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByLabelText(/Request Title/i)).toHaveValue('');
        expect(screen.getByLabelText(/Destination Entity/i)).toHaveValue('');
        expect(screen.getByLabelText(/Start Date/i)).toHaveValue('');
        expect(screen.getByLabelText(/End Date/i)).toHaveValue('');
      });
    });
  });

  describe('Accessibility', () => {
    it('has proper form labeling', () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      expect(screen.getByLabelText(/Request Title/i)).toHaveAttribute('id', 'requestTitle');
      expect(screen.getByLabelText(/Destination Entity/i)).toHaveAttribute(
        'id',
        'destinationEntity'
      );
    });

    it('sets aria-invalid on fields with errors', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const submitButton = screen.getByRole('button', { name: /Submit Request/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        expect(screen.getByLabelText(/Request Title/i)).toHaveAttribute('aria-invalid', 'true');
      });
    });

    it('associates error messages with inputs via aria-describedby', async () => {
      render(<RequestForm onSubmit={mockOnSubmit} />);

      const submitButton = screen.getByRole('button', { name: /Submit Request/i });
      fireEvent.click(submitButton);

      await waitFor(() => {
        const input = screen.getByLabelText(/Request Title/i);
        const errorId = input.getAttribute('aria-describedby');
        expect(errorId).toBeDefined();
        expect(document.getElementById(errorId!)).toHaveTextContent('Request Title is required');
      });
    });
  });
});
