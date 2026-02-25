# Tax Calculator Application

## Description

This is a project based on a Technical Assessment for Points company.
This is a public repository with a small piece of code with a Production
Architecture, ready to scalate and feature development.

This application is based on [repository](https://github.com/points/interview-test-server) and complete the task.

This project designs a UI form with a simple interface using Client and Server
Components to renders a table everytime a form is filled and submited with
information regarding Tax Rates.
The user inputs a salary and tax rate year and the table should be rendered,
with its calculation to define how much the salary needs to pay for taxes
and compares with other similar salaries.

The projects needs API Docker Image **ptsdocker16/interview-test-server** to be functional running in 5001 port. Either, the API
URL should be defined in the .env file as the instructions below.

### Scalability and Feature Development

If I have more time, I would ask if we can compare the salary we input comparing
with the real demand on official sites or hiring companies average to see,
if the salary is competitive or which other roles have similar salaries.

Another great feature would be to compare tax rate year selected with a history chart how in years taxes are being changes due to inflation and other causes.

This project can be run locally or even build an image to run in a pod using
Containers or Kubernetes or a service on demand for containers.

---

## Project Overview

This is a Next.js-based tax calculator application that demonstrates modern React development practices with server-side and client-side component separation, state management with Zustand, and form handling with React Hook Form.

---

## Project Structure

```
.
├── app/                           # Next.js App Router directory
│   ├── layout.tsx                 # Root layout with providers
│   ├── page.tsx                   # Home page
│   └── globals.css                # Global styles
├── src/
│   ├── components/
│   │   ├── Home/
│   │   │   ├── home.component.tsx       # Main home container (client)
│   │   │   ├── tax-form.component.tsx   # Form for tax input (client)
│   │   │   └── tax-table.component.tsx  # Display results table (client)
│   │   └── Footer/
│   │       └── footer.component.tsx     # Footer component (client)
│   ├── config/                    # Configuration files
│   ├── server/
│   │   └── home.actions.ts        # Server actions (calculateTax)
│   ├── shared/
│   │   ├── functions/
│   │   │   └── numbers.function.ts      # Utility functions (format, calculate)
│   │   └── types/
│   │       └── taxes.type.ts      # TypeScript type definitions
│   └── store/
│       └── useTax.store.ts        # Zustand store for tax state
├── __tests__/
│   ├── components/                # Component tests
│   ├── pages/                     # Page tests
│   ├── server/                    # Server action tests
│   ├── shared/                    # Utility function tests
│   └── store/                     # Store tests
├── jest.config.mjs                # Jest configuration
├── jest.setup.js                  # Jest setup file
└── package.json                   # Dependencies and scripts
```

---

## Folder Structure Rationale

### `/src/components`

- **Reason**: Encapsulates all UI components for better organization and maintainability
- **Benefit**: Easy to locate and modify component logic without affecting business logic

### `/src/server`

- **Reason**: Separates server-side logic (Next.js Server Actions) from client-side code
- **Benefit**: Clear separation of concerns; server actions are isolated and secure
- **Note**: Files marked with `'use server'` directive are executed only on the server

### `/src/shared`

- **Reason**: Contains code used by both client and server components
- **Subfolders**:
  - `functions/`: Reusable utility functions (formatting, calculations)
  - `types/`: Shared TypeScript type definitions for type safety across the app

### `/src/store`

- **Reason**: Centralizes global state management using Zustand
- **Benefit**: Single source of truth for tax-related state; reduces prop drilling

### `/__tests__`

- **Reason**: Co-located tests near source code for easier discovery and maintenance
- **Structure**: Mirrors `/src` folder structure for intuitive navigation
- **Coverage**: Unit tests for functions, components, and server actions with >95% coverage

---

## Server and Client Component Alignment

### Architecture Overview

```
User Interaction (Client)
    ↓
TaxForm Component
    ↓
calculateTax Server Action
    ↓
API Fetch to Tax Service
    ↓
Zustand Store Update
    ↓
TaxTable Component Renders
```

### How Components Work Together

1. **TaxForm (Client Component)**
   - Renders form inputs (income, tax year)
   - Uses React Hook Form for form state and validation
   - On submit, calls `calculateTax` server action with user input

2. **calculateTax (Server Action)**
   - Marked with `'use server'` directive
   - Executes only on the server for security
   - Fetches data from backend tax API
   - Returns tax brackets and calculated values

3. **Zustand Store (Client State)**
   - Receives response from server action
   - Updates global state with:
     - Tax brackets
     - Salary
     - Loading state
     - Error messages

4. **TaxTable (Client Component)**
   - Subscribes to Zustand store
   - Re-renders automatically when store updates
   - Displays formatted tax information
   - Shows highlighted row for user's salary bracket

### Data Flow

```
Input Data (income, taxYear)
    ↓
React Hook Form captures form state
    ↓
onSubmit calls calculateTax(taxYear)
    ↓
Server Action fetches data & processes
    ↓
Response: { tax_brackets: [...] }
    ↓
Zustand store: setTaxBrackets() + setSalary()
    ↓
TaxTable component subscribes to store updates
    ↓
Component re-renders with new data
```

---

## Best Practices Implemented

### 1. **Type Safety**

- ✅ Full TypeScript usage across the project
- ✅ Shared types in `/src/shared/types/`
- ✅ Type-safe form inputs with React Hook Form
- ✅ Type-safe store with Zustand

### 2. **Component Organization**

- ✅ Functional components with hooks
- ✅ Clear separation: Server Components (`'use server'`) vs Client Components (`'use client'`)
- ✅ Single Responsibility Principle: each component has one purpose
- ✅ Props drilling avoided with Zustand store

### 3. **Code Reusability**

- ✅ Shared utility functions in `/src/shared/functions/`
- ✅ Shared types in `/src/shared/types/`
- ✅ Reusable formatting and calculation functions

### 4. **Testing & Coverage**

- ✅ Jest configuration with >95% code coverage
- ✅ Unit tests for utilities, components, and server actions
- ✅ Integration tests for form submission workflow
- ✅ Mocking strategies for dependencies (store, server actions)

### 5. **State Management**

- ✅ Single source of truth (Zustand store)
- ✅ Predictable state transitions with setter functions
- ✅ Loading and error states managed globally
- ✅ Components react to state changes automatically

### 6. **Error Handling**

- ✅ Try-catch in server actions with error state management
- ✅ Error display in UI through Zustand store
- ✅ Validation errors from React Hook Form
- ✅ Loading states for async operations

### 7. **Performance Optimization**

- ✅ Selective store subscriptions (only needed fields)
- ✅ React Hook Form with uncontrolled components
- ✅ CSS Tailwind for minimal bundle size
- ✅ Server-side data fetching for secure operations

---

## Scripts & Development

### Available Scripts

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Build for production
npm start            # Start production server

# Linting & Testing
npm run lint         # Run ESLint
npm test             # Run tests (watch mode)
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Generate coverage report
```

---

## Installation & Setup

1. **Clone the repository**

   ```bash
   git clone <repo-url>
   cd points-interview-test
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   ```bash
   cp .env.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Run the development server**

   ```bash
   npm run dev
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

---

## Environment Variables

```env
# API Configuration
NEXT_API_URL=http://localhost:5001

# Other configurations as needed
```

---

## Technology Stack

| Category         | Technology                                |
| ---------------- | ----------------------------------------- |
| Framework        | Next.js 16.1.6                            |
| UI Library       | React 19.2.3                              |
| State Management | Zustand 5.0.11                            |
| Form Management  | React Hook Form 7.71.2                    |
| Styling          | Tailwind CSS 4                            |
| Testing          | Jest 30.2.0, React Testing Library 16.3.2 |
| Language         | TypeScript 5                              |
| Linting          | ESLint 9                                  |

---
