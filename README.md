# Request Management System

A production-ready React application for creating and managing requests. Built with modern best practices, clean architecture, and comprehensive testing.

## Overview

This application provides a simple yet powerful interface for submitting requests and viewing them in a records table. It demonstrates professional frontend development patterns including separation of concerns, custom hooks for state management, and thorough unit testing.

## Features

### Request Form
- **Request Title** (required): Title or description of the request
- **Destination Entity** (required): Target department or entity for the request
- **Start Date** (required): Beginning date of the request period
- **End Date** (required): Ending date of the request period
- **Notes** (optional): Additional comments or details

**Form Behavior:**
- Real-time validation with clear error messages
- Date range validation (end date must be on or after start date)
- Form reset after successful submission
- Accessible form controls with proper ARIA attributes

### Records Table
- Displays all submitted requests in a clean, readable table
- Formatted dates for better readability
- Shows notes with icon indicator when present
- Empty state message when no data is available
- Record count display
- Sorted by creation date (newest first)

## Tech Stack

| Category | Technology |
|----------|------------|
| Framework | React 19 |
| Language | TypeScript (strict mode) |
| Build Tool | Vite 7 |
| Styling | Tailwind CSS 3.4 |
| UI Components | shadcn/ui |
| Testing | Jest + React Testing Library |
| Linting | ESLint + TypeScript ESLint |

## Project Structure

```
src/
├── components/
│   ├── RequestForm/          # Form component with validation
│   │   ├── RequestForm.tsx
│   │   └── index.ts
│   ├── RecordsTable/         # Table component with empty state
│   │   ├── RecordsTable.tsx
│   │   └── index.ts
│   └── ui/                   # shadcn/ui components
├── hooks/
│   └── useRequests.ts        # Custom hook for request state management
├── types/
│   └── request.ts            # TypeScript interfaces and types
├── utils/
│   └── validators.ts         # Form validation utilities
├── __tests__/
│   ├── setup.ts              # Jest setup configuration
│   ├── validators.test.ts    # Validation utility tests
│   ├── useRequests.test.ts   # Hook tests
│   ├── RequestForm.test.tsx  # Form component tests
│   └── RecordsTable.test.tsx # Table component tests
├── App.tsx                   # Main application component
└── main.tsx                  # Application entry point
```

## Architecture Patterns

### Separation of Concerns
- **Components**: Handle UI rendering and user interactions
- **Hooks**: Encapsulate state management and business logic
- **Utils**: Pure functions for validation and data transformation
- **Types**: Centralized TypeScript definitions

### Custom Hooks
The `useRequests` hook provides:
- Request state management
- CRUD operations (add, remove, clear)
- Derived state (hasRequests, requestCount)
- Validation integration

### Component Design
- **Presentational Components**: Focus on rendering and styling
- **Controlled Components**: Form inputs managed via React state
- **Reusable Components**: Small, focused components with clear APIs

## How to Run

### Prerequisites
- Node.js 20+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd request-management-system

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

Production files will be in the `dist/` directory.

## How to Test

### Run All Tests

```bash
npm test
```

### Run Tests in Watch Mode

```bash
npm test -- --watch
```

### Run Tests with Coverage

```bash
npm test -- --coverage
```

### Test Structure

| Test File | Coverage |
|-----------|----------|
| `validators.test.ts` | Form validation logic |
| `useRequests.test.ts` | State management and CRUD operations |
| `RequestForm.test.tsx` | Component rendering, validation, submission |
| `RecordsTable.test.tsx` | Empty state, data display, formatting |

## Scalability Considerations

### Backend Integration

To integrate with a backend API:

1. **API Layer**: Create an `api/` directory with service functions:
   ```typescript
   // src/api/requests.ts
   export const fetchRequests = async (): Promise<Request[]> => {
     const response = await fetch('/api/requests');
     return response.json();
   };

   export const createRequest = async (data: CreateRequestDTO): Promise<Request> => {
     const response = await fetch('/api/requests', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify(data),
     });
     return response.json();
   };
   ```

2. **Hook Enhancement**: Extend `useRequests` to use React Query or SWR:
   ```typescript
   import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

   export const useRequests = () => {
     const queryClient = useQueryClient();

     const { data: requests = [] } = useQuery({
       queryKey: ['requests'],
       queryFn: fetchRequests,
     });

     const addRequest = useMutation({
       mutationFn: createRequest,
       onSuccess: () => {
         queryClient.invalidateQueries({ queryKey: ['requests'] });
       },
     });

     return { requests, addRequest };
   };
   ```

3. **Loading States**: Add skeleton loaders and optimistic updates

4. **Error Handling**: Implement retry logic and error boundaries

### State Management Evolution

**Current**: Local React state with `useState`

**For larger applications**:

1. **Zustand**: Lightweight state management for medium apps
   ```typescript
   import { create } from 'zustand';

   interface RequestStore {
     requests: Request[];
     addRequest: (request: Request) => void;
     // ...
   }
   ```

2. **Redux Toolkit**: For complex state with many features
   - Centralized store with slices
   - Redux DevTools integration
   - Middleware for side effects

3. **React Query/TanStack Query**: For server state
   - Caching and background refetching
   - Pagination and infinite scroll support
   - Optimistic updates

### Table Performance Improvements

**Current**: Simple table rendering all records

**For large datasets**:

1. **Pagination**: Server-side or client-side
   ```typescript
   const [page, setPage] = useState(1);
   const pageSize = 10;
   const paginatedRequests = requests.slice((page - 1) * pageSize, page * pageSize);
   ```

2. **Virtualization**: Use `react-window` or `@tanstack/react-virtual`
   ```typescript
   import { FixedSizeList as List } from 'react-window';

   <List
     height={400}
     itemCount={requests.length}
     itemSize={50}
   >
     {Row}
   </List>
   ```

3. **Sorting & Filtering**: Client-side for small datasets, server-side for large

4. **Debounced Search**: For filtering large record sets

## Best Practices Demonstrated

### TypeScript
- Strict mode enabled with no `any` types
- Centralized type definitions in `types/` directory
- Proper interface segregation
- Generic types for reusable components

### Component Design
- Small, single-responsibility components
- Props interface documentation
- Default props and prop destructuring
- Forward refs where needed

### Testing
- Unit tests for all utilities
- Component tests with user interactions
- Mock external dependencies
- Test coverage for edge cases

### Accessibility
- Semantic HTML elements
- ARIA labels and descriptions
- Keyboard navigation support
- Focus management
- Screen reader compatibility

### Performance
- Memoization with `useMemo` and `useCallback`
- Lazy loading for large components
- Optimized re-renders
- Proper dependency arrays

### Code Quality
- ESLint with TypeScript rules
- Consistent naming conventions
- JSDoc comments for complex functions
- Clean code principles

## Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)

## License

MIT License - feel free to use this as a reference for your own projects.

---

**Built with attention to detail and production-ready standards.**
