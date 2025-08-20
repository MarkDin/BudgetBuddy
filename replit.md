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

## Multi-Page Architecture for Figma Projects
When working with Figma projects that have multiple layers/pages, here's the recommended approach:

1. **Page Organization**: Each Figma layer becomes a React component in `client/src/pages/`
2. **Routing Setup**: Use Wouter for client-side routing with proper URL patterns
3. **Shared Components**: Common elements (headers, footers) go in `client/src/pages/sections/`
4. **Asset Management**: Figma assets are stored in `client/public/figmaAssets/`
5. **State Management**: Use TanStack Query for data sharing between pages

## Current Pages Implementation
- `/` - Product List (商品列表页)
- `/product/:id` - Product Detail (商品详情页)
- Additional pages can be added following the same pattern

## Recent Changes
- Project migrated from Figma to Replit environment  
- Fixed React warnings and key issues in components
- Added ProductDetail page with proper routing
- Implemented clickable product cards with navigation
- Set up multi-page architecture for Figma layers
- Created comprehensive product detail layout

## User Preferences
- Multi-language support (Chinese/English)
- Focus on proper Figma-to-React migration patterns
- Emphasis on clean, maintainable multi-page structure

## Next Steps  
- Add more Figma layers as additional pages
- Implement proper data flow between pages
- Add page transitions and animations
- Complete responsive design for all pages