# Overview

This is an AI-powered business intelligence platform with two main services: (1) AI Opportunity Intelligence - analyzes retail/consumer goods companies to generate color-coded heat maps of AI implementation opportunities, and (2) Cloud Adoption Strategy - an AI-powered customer success tool that creates personalized SaaS adoption strategies by analyzing target companies, products, and specific audiences (Finance, HR, Operations, IT, etc.), enhanced with SEC 10-K filing analysis for deeper business intelligence, complete with interactive chat assistance for strategy refinement.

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
- **SEC Integration**: Enhanced company analysis with official SEC EDGAR 10-K filing data
- **Dual Intelligence Sources**: Parallel processing of web scraping and SEC filing analysis

## Data Processing Pipeline
The analysis engine follows a structured 4-step process:
1. **Web Research (Collector)**: Scrapes public company information from various sources
2. **Company Profiling (Summarizer)**: Creates structured business profiles from collected data
3. **Opportunity Matching (Matcher)**: Maps company profiles to predefined AI opportunity library
4. **Scoring (Scorer)**: Evaluates opportunities on impact, effort, readiness, and fit metrics

## SEC Filing Analysis Pipeline
The cloud strategy engine features enhanced business intelligence through SEC EDGAR integration:
1. **Company CIK Lookup**: Maps company names/tickers to SEC Central Index Keys using official database (10,112+ companies)
2. **10-K Filing Retrieval**: Fetches latest annual reports with robust fallback mechanisms for different document formats
3. **Business Intelligence Extraction**: Parses filings for business strategy, technology investments, board priorities, and risk factors
4. **Strategic Analysis**: AI prompts explicitly factor in SEC filing insights for authoritative business intelligence

## Database Design
- **ORM**: Drizzle ORM configured for PostgreSQL with type-safe schema definitions
- **Schema**: Separate tables for users and analyses with JSON fields for flexible data storage
- **Migration Strategy**: Drizzle Kit for schema migrations and database management

## AI Integration
- **Provider**: OpenAI GPT-4o for natural language processing and analysis
- **Services**: Modular service architecture for web scraping, SEC filing analysis, AI processing, and analysis coordination
- **Content Processing**: Cheerio for HTML parsing and data extraction from scraped pages
- **SEC Data Processing**: Official 10-K filing analysis for business strategy, technology investments, and board priorities
- **Enhanced Prompting**: AI analysis explicitly factors in authoritative SEC filing data alongside web research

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
- **SEC EDGAR API**: Official SEC filing data for enhanced business intelligence (10-K annual reports)
- **Regulatory Data**: Authoritative corporate strategy, technology investments, and governance insights

## Development Tools
- **Build System**: Vite with React plugin and error overlay
- **Type Safety**: TypeScript with strict configuration, Zod for runtime validation
- **Code Quality**: ESLint configuration, path mapping for clean imports
- **Deployment**: Replit-specific plugins for development environment integration