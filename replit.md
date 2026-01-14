# replit.md

## Overview

This is a full-stack TypeScript web application using React on the frontend and Express on the backend. The project follows a monorepo structure with separate `client`, `server`, and `shared` directories. It's currently an empty starter template ready for feature development.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight React router)
- **State Management**: TanStack React Query for server state
- **Styling**: Tailwind CSS with CSS variables for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives with custom styling)
- **Build Tool**: Vite with HMR support

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **Runtime**: Node.js with tsx for TypeScript execution
- **API Pattern**: RESTful API routes registered in `server/routes.ts`
- **Static File Serving**: Production builds served from `dist/public`

### Data Storage
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` contains database table definitions
- **Migrations**: Drizzle Kit for schema migrations (`db:push` command)
- **Validation**: Zod schemas generated from Drizzle schemas via `drizzle-zod`

### Build System
- **Development**: Vite dev server with Express backend (tsx)
- **Production**: 
  - Frontend: Vite builds to `dist/public`
  - Backend: esbuild bundles server to `dist/index.cjs`
  - Common dependencies are bundled to reduce cold start times

### Project Structure
```
├── client/           # React frontend
│   └── src/
│       ├── components/ui/  # shadcn/ui components
│       ├── hooks/          # Custom React hooks
│       ├── lib/            # Utilities and query client
│       └── pages/          # Page components
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   └── storage.ts    # Data storage abstraction
├── shared/           # Shared code between client/server
│   ├── schema.ts     # Drizzle database schema
│   └── routes.ts     # Shared route definitions
└── migrations/       # Database migrations (generated)
```

### Path Aliases
- `@/*` → `./client/src/*`
- `@shared/*` → `./shared/*`

## External Dependencies

### Database
- **PostgreSQL**: Primary database, configured via `DATABASE_URL` environment variable
- **connect-pg-simple**: Session storage in PostgreSQL

### Key Libraries
- **@tanstack/react-query**: Data fetching and caching
- **drizzle-orm**: Type-safe database ORM
- **zod**: Runtime schema validation
- **Radix UI**: Accessible UI primitives (accordion, dialog, dropdown, etc.)

### Development Tools
- **Vite**: Frontend dev server and bundler
- **tsx**: TypeScript execution for Node.js
- **esbuild**: Production bundling for server
- **drizzle-kit**: Database migration tooling