# Corrections Payroll App

A TypeScript-based payroll management application with correction functionality.

## Project Structure

The application has been refactored into a modular component-based architecture:

```
src/
├── types/
│   └── payroll.ts          # TypeScript interfaces and types
├── utils/
│   └── formatters.ts       # Utility functions for formatting
├── services/
│   └── PayrollManager.ts   # Data management and persistence
├── components/
│   ├── StatusDisplay.ts    # Status message display component
│   ├── PayrollTable.ts     # Payroll table rendering and interactions
│   └── CorrectionMode.ts   # Correction mode logic and UI updates
├── data/
│   └── sampleData.ts       # Sample payroll data
├── app.ts                  # Main application coordinator
└── index.ts               # Application entry point
```

## Components

### Types (`src/types/`)
- **payroll.ts**: Defines the `Payroll` interface and related types

### Utils (`src/utils/`)
- **formatters.ts**: Contains utility functions for date and currency formatting

### Services (`src/services/`)
- **PayrollManager.ts**: Handles payroll data management, CRUD operations, and localStorage persistence

### Components (`src/components/`)
- **StatusDisplay.ts**: Manages status message display with auto-dismiss functionality
- **PayrollTable.ts**: Renders the payroll table with correction mode support and selection handling
- **CorrectionMode.ts**: Manages correction mode state and UI updates for the correction workflow

### Data (`src/data/`)
- **sampleData.ts**: Contains sample payroll data for initial app population

### App (`src/app.ts`)
- **PayrollApp**: Main application class that coordinates all components and manages the overall application state

## Features

- **Payroll Management**: Add, view, and delete payroll records
- **Correction Mode**: Select multiple payrolls for correction
- **Data Persistence**: Automatic localStorage saving and loading
- **Responsive Design**: Mobile-friendly interface
- **Type Safety**: Full TypeScript support with proper type definitions

## Development

```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

## Architecture Benefits

The refactored structure provides:

1. **Separation of Concerns**: Each component has a single responsibility
2. **Reusability**: Components can be easily reused or extended
3. **Maintainability**: Code is organized logically and easy to navigate
4. **Testability**: Individual components can be tested in isolation
5. **Scalability**: New features can be added as new components or services
