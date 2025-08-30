# App Transport - SaaS Transportation Management Platform

## Overview

App Transport is a comprehensive SaaS platform designed to optimize the management and execution of moving and storage services. The application provides real-time vehicle tracking, commercial visit management, service scheduling, storage control, and complete business administration tools. Built with modern web technologies, it features a modular architecture supporting multiple subscription plans and multilingual capabilities (Portuguese, English, Spanish).

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Routing**: Wouter for lightweight client-side routing with support for public and admin routes
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent, accessible design
- **Styling**: Tailwind CSS with custom CSS variables for theme support (light/dark modes)
- **State Management**: TanStack React Query for server state management and caching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js server framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **API Design**: RESTful API architecture with structured route organization
- **Middleware**: Custom logging middleware for request tracking and error handling

### Data Layer
- **Database**: PostgreSQL configured for production use
- **ORM**: Drizzle ORM with type-safe schema definitions and migrations
- **Connection**: Neon Database serverless PostgreSQL for cloud deployment
- **Schema**: Comprehensive data model covering users, vehicles, clients, services, storage, stock, and employees

### Development & Build System
- **Package Manager**: npm with lockfile for dependency consistency
- **TypeScript**: Strict configuration with path mapping for clean imports
- **Code Quality**: ESLint and Prettier integration (configured via components.json)
- **Development Server**: Vite dev server with HMR and custom middleware integration
- **Production Build**: Separate client and server builds with esbuild for server bundling

### Authentication & Security
- **Authentication**: JWT-based authentication system with session management
- **Session Storage**: PostgreSQL session store with connect-pg-simple
- **Role-based Access**: User roles supporting Admin, Collaborator, and Client permissions
- **Data Validation**: Zod schemas for runtime type validation and API request/response validation

### Internationalization
- **Multi-language Support**: Built-in support for Portuguese, English, and Spanish
- **Context-based**: React Context API for language state management
- **Translation System**: Key-based translation with fallbacks and dynamic language switching

### Theme System
- **Dual Themes**: Light and dark mode support with CSS custom properties
- **Persistent Storage**: Local storage for theme preference persistence
- **Context Management**: React Context for theme state and toggle functionality

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Serverless PostgreSQL database connection for cloud deployment
- **drizzle-orm**: Type-safe ORM for database operations and query building
- **drizzle-kit**: Database migration and schema management tools

### UI & Styling
- **@radix-ui/react-***: Comprehensive set of accessible UI primitives for form controls, navigation, and layout
- **tailwindcss**: Utility-first CSS framework for rapid UI development
- **class-variance-authority**: Type-safe component variant management
- **clsx**: Conditional className utility for dynamic styling

### State Management & Data Fetching
- **@tanstack/react-query**: Server state management with caching, background updates, and optimistic updates
- **react-hook-form**: Form state management with validation
- **@hookform/resolvers**: Form validation resolvers for various schema libraries

### Development Tools
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay for better debugging experience
- **@replit/vite-plugin-cartographer**: Development tool for code navigation and project structure visualization
- **tsx**: TypeScript execution engine for development server

### Utilities & Enhancements
- **date-fns**: Date manipulation and formatting utilities
- **embla-carousel-react**: Carousel component for image galleries and content sliders
- **cmdk**: Command palette component for improved user navigation
- **nanoid**: Secure URL-friendly unique ID generator