# Burger Palace Restaurant Website

## Overview

This is a full-stack restaurant website for "Burger Palace" built with React, TypeScript, Express.js, and PostgreSQL. The application features a modern single-page restaurant website with menu display, contact form functionality, and a responsive design using Tailwind CSS and shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript in SPA configuration
- **Routing**: Wouter for lightweight client-side routing
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom restaurant theme (warm colors: reds, oranges, yellows)
- **State Management**: TanStack React Query for server state and form handling with React Hook Form
- **Build Tool**: Vite for development and production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js REST API
- **Database ORM**: Drizzle ORM with type-safe schema definitions
- **Validation**: Zod schemas for runtime type validation
- **Storage Pattern**: Interface-based storage layer with in-memory implementation (MemStorage) for development

### Database Schema
- **Menu Items**: id, name, description, price, category, imageUrl, featured flag
- **Contact Submissions**: id, name, email, phone, subject, message, timestamp
- **Users**: id, username, password (prepared for future authentication)

### API Endpoints
- `GET /api/menu` - Retrieve all menu items
- `GET /api/menu/category/:category` - Filter menu items by category
- `GET /api/menu/featured` - Get featured menu items only
- `POST /api/contact` - Submit contact form with validation

### Development Setup
- **Database**: PostgreSQL with Drizzle Kit for migrations
- **Development Server**: Vite dev server with Express API proxy
- **Error Handling**: Runtime error overlay for development
- **Code Quality**: TypeScript strict mode with path aliases

## External Dependencies

### Core Technologies
- **Database**: PostgreSQL via @neondatabase/serverless
- **ORM**: Drizzle ORM with Drizzle Kit for schema management
- **Frontend**: React, TypeScript, Vite
- **Backend**: Express.js, Node.js

### UI and Styling
- **Component Library**: shadcn/ui with Radix UI primitives
- **Styling**: Tailwind CSS with PostCSS
- **Icons**: Lucide React icons, React Icons for social media
- **Fonts**: Google Fonts (Inter, custom restaurant fonts)

### Form and Data Management
- **Forms**: React Hook Form with Hookform Resolvers
- **Validation**: Zod for schema validation
- **HTTP Client**: TanStack React Query for API communication
- **Date Handling**: date-fns for timestamp formatting

### Development Tools
- **Build**: Vite with React plugin
- **TypeScript**: Full type safety across frontend/backend
- **Session Management**: connect-pg-simple for future session handling
- **Development**: Replit integration with runtime error handling

### Image Assets
- **External Images**: Unsplash for menu item photos and restaurant imagery
- **Image Optimization**: Browser-native lazy loading and responsive images