# Overview

This is a food delivery application built as a full-stack web application. The system allows users to browse restaurants, view menus, add items to cart, and place orders. It features a modern React frontend with a Node.js/Express backend, using PostgreSQL for data persistence and Drizzle ORM for database operations.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **React with TypeScript** - Single-page application built with Vite
- **Component Structure** - Uses shadcn/ui component library with Radix UI primitives
- **Styling** - Tailwind CSS with custom design tokens and CSS variables
- **State Management** - Zustand for cart state management with persistence
- **Data Fetching** - TanStack React Query for server state and caching
- **Routing** - Wouter for lightweight client-side routing

## Backend Architecture
- **Express.js Server** - RESTful API with TypeScript
- **Database Layer** - Drizzle ORM with PostgreSQL (Neon serverless)
- **Storage Pattern** - Abstracted storage interface with in-memory implementation for development
- **API Design** - Resource-based endpoints for restaurants, menu items, categories, and orders

## Data Models
The application manages four core entities:
- **Restaurants** - Basic info, cuisine type, ratings, delivery details
- **Menu Items** - Food items linked to restaurants with pricing and availability
- **Categories** - Food categories for browsing and filtering
- **Orders** - Customer orders with delivery information and order tracking

## Development Setup
- **Build System** - Vite for frontend bundling with React plugin
- **Development Server** - Express server with Vite middleware integration
- **TypeScript Configuration** - Shared types between frontend and backend via `/shared` directory
- **Database Management** - Drizzle Kit for schema migrations and database operations

## External Dependencies

- **Database** - Neon PostgreSQL serverless database
- **UI Components** - Radix UI primitives for accessible component foundation
- **Styling** - Tailwind CSS for utility-first styling
- **Icons** - Lucide React for consistent iconography
- **Image Hosting** - External services (Unsplash, Pixabay) for restaurant and food images
- **Development Tools** - Replit-specific plugins for development environment integration