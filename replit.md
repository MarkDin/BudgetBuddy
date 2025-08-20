# WPC Wall Panel Product Catalog

## Project Overview
A React-based product catalog application for WPC (Wood-Plastic Composite) wall panels with filtering and pagination capabilities. The project was migrated from Figma designs to a Replit environment using modern web technologies.

## Architecture
- **Frontend**: React + TypeScript with Vite
- **Backend**: Express.js with TypeScript
- **UI Components**: shadcn/ui + Tailwind CSS + Radix UI
- **Routing**: Wouter for client-side routing  
- **State Management**: TanStack Query for server state
- **Database**: PostgreSQL with Drizzle ORM
- **Styling**: Tailwind CSS with custom design system colors

## Project Structure
```
client/
├── src/
│   ├── App.tsx              # Main app component with routing
│   ├── pages/
│   │   ├── ProductList.tsx  # Main product catalog page
│   │   └── sections/        # Page sections
│   ├── components/ui/       # shadcn/ui components
│   └── lib/                 # Utilities and query client
server/
├── index.ts                 # Express server setup
├── routes.ts               # API routes
├── storage.ts              # Storage interface
└── vite.ts                 # Vite development setup
shared/
└── schema.ts               # Database schema and types
```

## Current Features
- Product catalog with grid layout
- Filtering by material, function, shape, color, and size
- Pagination with navigation controls
- Search functionality
- User authentication UI (login/wishlist/cart)
- Responsive design matching Figma specifications

## Development Setup
- Node.js 20 with TypeScript
- Express server running on port 5000
- Vite dev server for frontend hot reloading
- Development workflow: `npm run dev`

## Security & Best Practices
- Client/server separation with proper API routes
- Type safety with TypeScript and Zod validation
- Secure password handling (planned)
- Environment variable management
- CORS and security headers

## Recent Changes
- Project migrated from Figma to Replit environment
- Fixed React warnings and key issues
- Ensured proper component structure
- Set up development environment with all dependencies

## User Preferences
- N/A (to be updated as preferences are expressed)

## Next Steps
- Fix React warnings in ProductDisplaySection pagination
- Implement actual API endpoints for product data
- Add database integration for products
- Complete authentication system