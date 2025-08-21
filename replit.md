# Overview

This is an AI-powered business intelligence application that analyzes retail and consumer goods companies to identify AI implementation opportunities. The system performs automated web research on companies, creates business profiles, and matches these profiles against a curated library of AI opportunities (Customer Experience, Employee Empowerment, and Operational Agility). It generates visual heat maps showing scored opportunities based on impact, effort, readiness, and fit metrics, providing actionable insights for AI adoption strategies.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite for build tooling
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **State Management**: TanStack Query (React Query) for server state management and caching
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation for type-safe forms

## Backend Architecture
- **Runtime**: Node.js with Express.js REST API
- **Language**: TypeScript with ES modules
- **Architecture Pattern**: Service-oriented architecture with separation of concerns
- **Storage**: In-memory storage implementation with interface for future database migration
- **Analysis Engine**: Multi-stage pipeline processing (Collector → Summarizer → Matcher → Scorer)

## Data Processing Pipeline
The analysis engine follows a structured 4-step process:
1. **Web Research (Collector)**: Scrapes public company information from various sources
2. **Company Profiling (Summarizer)**: Creates structured business profiles from collected data
3. **Opportunity Matching (Matcher)**: Maps company profiles to predefined AI opportunity library
4. **Scoring (Scorer)**: Evaluates opportunities on impact, effort, readiness, and fit metrics

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Schema**: Separate tables for users and analyses with JSON fields for flexible data storage
- **Migration Strategy**: Drizzle Kit for schema migrations and database management

## AI Integration
- **Provider**: OpenAI GPT-4o for natural language processing and analysis
- **Services**: Modular service architecture for web scraping, AI processing, and analysis coordination
- **Content Processing**: Cheerio for HTML parsing and data extraction from scraped pages

# External Dependencies

## Core Framework Dependencies
- **Frontend**: React, Vite, TypeScript, Tailwind CSS
- **Backend**: Express.js, Node.js, TypeScript
- **Database**: PostgreSQL via Neon serverless, Drizzle ORM
- **UI Components**: Radix UI primitives, shadcn/ui component library

## Third-Party Services
- **AI Processing**: OpenAI API for company analysis and opportunity matching
- **Database Hosting**: Neon Database (serverless PostgreSQL)
- **Web Scraping**: Axios for HTTP requests, Cheerio for HTML parsing

## Development Tools
- **Build System**: Vite with React plugin and error overlay
- **Type Safety**: TypeScript with strict configuration, Zod for runtime validation
- **Code Quality**: ESLint configuration, path mapping for clean imports
- **Deployment**: Replit-specific plugins for development environment integration