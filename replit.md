# Overview

This is a modern full-stack portfolio application built for Rajan Mani Tripathi, a Data Scientist and AI Engineer. The application showcases professional experience, skills, projects, and includes interactive features like a mini-game and animated background effects. It uses a React frontend with TypeScript, Express.js backend, and PostgreSQL database with Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture

The frontend is built with **React 18** and **TypeScript**, using a component-based architecture with modern patterns:

- **Routing**: Uses Wouter for lightweight client-side routing
- **State Management**: React Query (TanStack Query) for server state management with local React state for UI
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **Animations**: Framer Motion for smooth transitions and interactive animations
- **UI Components**: Radix UI primitives wrapped with custom styling through shadcn/ui
- **Theme System**: Custom theme provider supporting light/dark modes with CSS variables

The application follows a single-page application (SPA) pattern with sections for Hero, About, Experience, Skills, Projects, and Contact. Interactive features include an animated background with floating particles and code snippets, plus a canvas-based mini-game.

## Backend Architecture

The backend uses **Express.js** with TypeScript in ESM format:

- **Server Setup**: Express server with middleware for JSON parsing, logging, and error handling
- **Development Environment**: Vite integration for hot module replacement and development tooling
- **Static Serving**: Serves the built React application in production
- **API Routes**: RESTful API structure with `/api` prefix (currently minimal implementation)
- **Storage Layer**: Abstracted storage interface with in-memory implementation for development

The server includes comprehensive request logging and error handling middleware, with support for both development and production environments.

## Data Storage Solutions

**Database**: PostgreSQL configured through Drizzle ORM with the following setup:

- **ORM**: Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL connection
- **Schema Management**: Centralized schema definition in `shared/schema.ts`
- **Migrations**: Drizzle Kit for database migrations and schema changes
- **Development Storage**: In-memory storage implementation for development/testing

Current schema includes a basic users table with UUID primary keys, username, and password fields. The storage interface is designed to be easily extended for additional CRUD operations.

## Authentication and Authorization

Currently implements a basic user schema foundation:

- **User Model**: Simple user structure with UUID, username, and password
- **Storage Interface**: Abstracted user operations (get by ID, get by username, create user)
- **Future Ready**: Structure in place for implementing authentication middleware and session management

The application is architected to easily add authentication features like JWT tokens, session management, or OAuth integration.

# External Dependencies

## Core Framework Dependencies

- **React Ecosystem**: React 18, React DOM, React Router (Wouter)
- **TypeScript**: Full TypeScript support across frontend and backend
- **Vite**: Build tool and development server with React plugin
- **Express.js**: Node.js web framework for backend API

## Database and ORM

- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: TypeScript ORM for database operations
- **Drizzle Kit**: Database migration and schema management tools
- **connect-pg-simple**: PostgreSQL session store for Express sessions

## UI and Styling

- **Tailwind CSS**: Utility-first CSS framework
- **shadcn/ui**: Pre-built component library based on Radix UI
- **Radix UI**: Unstyled, accessible UI primitives
- **Framer Motion**: Animation and gesture library
- **class-variance-authority**: Type-safe component variants
- **Lucide React**: Icon library

## Development and Build Tools

- **TSX**: TypeScript execution for development
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS processing with Autoprefixer
- **Replit Plugins**: Development environment integration for Replit

## Form and Data Management

- **React Hook Form**: Form state management and validation
- **Hookform Resolvers**: Integration with validation libraries
- **Zod**: Schema validation and type inference
- **TanStack React Query**: Server state management and caching

The application is designed with a clean separation of concerns, making it easy to extend functionality, swap implementations, or integrate additional services as needed.