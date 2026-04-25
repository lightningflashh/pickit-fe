# PickIt - Frontend

A modern, full-stack e-commerce platform built with React, TypeScript, and Vite. PickIt provides users with an intuitive shopping experience featuring product discovery, intelligent filtering, secure authentication, and cart management.

## Overview

PickIt Frontend is a responsive web application designed to deliver a seamless shopping experience. The application features advanced product browsing capabilities, user authentication with email verification, a persistent shopping cart system, and state management powered by Redux.

## Key Features

- **Product Discovery**: Browse and search through a comprehensive product catalog with real-time filtering
- **User Authentication**: Secure registration and login with email account verification
- **Shopping Cart**: Add, remove, and manage items with persistent cart state
- **Advanced Filtering**: Filter products by category and apply multiple search criteria
- **Responsive Design**: Optimized user interface for desktop and mobile devices
- **State Management**: Centralized state management using Redux for cart and user data
- **Type Safety**: Built with TypeScript for improved code quality and maintainability

## Technology Stack

- **Frontend Framework**: [React 18](https://react.dev)
- **Language**: [TypeScript](https://www.typescriptlang.org)
- **Build Tool**: [Vite](https://vitejs.dev)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org)
- **Styling**: CSS3
- **Linting**: [ESLint](https://eslint.org)
- **HTTP Client**: Axios

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page-level components
├── redux/              # Redux store and slices
├── utils/              # Utility functions and helpers
├── apis/               # API integration layer
├── mock/               # Mock data for development
└── types.ts            # TypeScript type definitions
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pickit-fe
```

2. Install dependencies:
```bash
yarn install
```

3. Start the development server:
```bash
yarn dev
```

The application will be available at `http://localhost:5173`

## Available Scripts

- `yarn dev` - Start the development server with hot module replacement
- `yarn build` - Build the application for production
- `yarn preview` - Preview the production build locally
- `yarn lint` - Run ESLint to check code quality
- `yarn lint:fix` - Automatically fix ESLint issues

## Development

### Code Quality

This project follows strict code quality standards with ESLint configuration for TypeScript and React. Run linting before committing changes:

```bash
yarn lint:fix
```

### Environment Setup

Configure environment variables by creating a `.env` file in the project root with the necessary API endpoints and authentication settings.

## Performance Optimizations

- React Compiler enabled for automatic memoization and optimization
- Code splitting via Vite for optimal bundle sizes
- Lazy loading for route-based code splitting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit your changes: `git commit -am 'Add your feature'`
3. Push to the branch: `git push origin feature/your-feature`
4. Submit a pull request

## License

This project is proprietary and confidential.

## Support

For issues, questions, or suggestions, please open an issue in the repository or contact the development team.
