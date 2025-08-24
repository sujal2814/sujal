# Overview

This is a personal portfolio website for Sujal B Murkute, an Electronics & Communication Engineering student. The application is built as a full-stack React application showcasing education, professional experience, projects, skills, and courses. It features a modern, responsive design with smooth scrolling navigation and includes functionality to download a resume PDF.

The portfolio highlights expertise in embedded systems, PCB fabrication design, and VLSI ASIC development, with sections for education at Jain College of Engineering, professional experience including internships at DRDO and other organizations, and various engineering projects related to EV charging systems and IoT applications.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Components**: Radix UI primitives with custom styling through shadcn/ui
- **Build System**: Vite with custom configuration for development and production builds

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful endpoints with Express route handlers
- **File Serving**: Custom middleware for static file serving and resume downloads
- **Development**: Hot module replacement and error handling through Vite integration

## Data Storage Solutions
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL connection
- **Schema Management**: Drizzle Kit for migrations and schema synchronization
- **Temporary Storage**: In-memory storage implementation for development with interface for production database integration

## Authentication and Authorization
- **Current State**: Basic user schema defined but not implemented in the UI
- **Session Management**: Express sessions with PostgreSQL session store configured
- **Future Implementation**: Ready for user authentication with proper session handling

## External Dependencies

### Core Technologies
- **Database**: Neon Database (PostgreSQL serverless)
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **File Storage**: Local filesystem for resume PDF storage in `attached_assets` directory

### Frontend Libraries
- **UI Framework**: React with TypeScript
- **Styling**: Tailwind CSS with PostCSS processing
- **Component Library**: shadcn/ui built on Radix UI primitives
- **State Management**: TanStack React Query for API data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Icons**: Lucide React for consistent iconography
- **Form Handling**: React Hook Form with Zod validation (configured but not actively used)

### Development Tools
- **Build Tool**: Vite with React plugin and runtime error overlay
- **Development Environment**: Replit-specific plugins for cartographer and error handling
- **Code Quality**: TypeScript for type safety with strict configuration
- **Package Management**: npm with lockfile for dependency consistency

### Third-party Integrations
- **Fonts**: Google Fonts (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **Development Banner**: Replit development environment banner script
- **Asset Management**: Local file system for resume PDF with download endpoint

The architecture follows a modern full-stack pattern with clear separation between frontend and backend concerns, type safety throughout the stack, and a scalable foundation for future enhancements.