# Medium Clone - React + TypeScript

A pixel-perfect, responsive clone of Medium.com's homepage built with React, TypeScript, and Styled Components.

## Features

- **Responsive Design**: Fully responsive layout that works seamlessly from mobile (320px) to desktop (1440px+)
- **Component Architecture**: Modular, reusable components following best practices
- **Type Safety**: Full TypeScript support for better developer experience and code reliability
- **URL State Management**: Tab navigation with URL query parameters using React Router v7
- **Interactive UI**: Tooltips, hover states, and smooth transitions throughout
- **Styled Components**: CSS-in-JS with full theming support and media queries

## Tech Stack

- **React 18** - UI library
- **TypeScript** - Type safety and better DX
- **React Router v7** - Routing and navigation
- **Styled Components** - CSS-in-JS styling solution
- **Vite** - Build tool and dev server


## Component Architecture

### Features (`components/features/`)
Feature-specific modules organized by pages/sections:
- **Home/**: Homepage components
  - `ArticleCard.tsx` - Individual article preview with metadata
  - `ArticleFeed.tsx` - List of articles with proper spacing
  - `HomeTabs.tsx` - Tab container for "For you" and "Featured" sections
- **Notifications/**: Notification-related components

### Layout Components (`components/layout/`)
Structural components that define the page layout:
- **Header**: Top navigation with logo, search, and user controls
- **Sidebar**: Right sidebar with modular sections (Staff Picks, Topics, etc.)

### UI Components (`components/ui/`)
Reusable building blocks:
- **Avatar**: User profile pictures with click handlers
- **Button**: Primary action buttons with icons
- **IconButton**: Icon-only buttons for actions
- **Popover**: Dropdown menus (e.g., user menu)
- **Tabs**: Tab navigation with URL state management
- **Tooltip**: Hover tooltips for better UX

### Icons (`components/icons/`)
All SVG icons as React components for easy customization and reusability.

## Key Features Implementation

### Responsive Design
- **Desktop**: 1336px max-width container with sidebar
- **Tablet**: Adjusted spacing, sidebar hidden below 1024px
- **Mobile**: Full-width content, compact header, optimized touch targets
- **Breakpoints**: 768px (mobile), 1024px (tablet)

### Tab Navigation with URL State
Uses React Router's `useSearchParams` to sync tab state with URL:
```typescript
// URL: /?tab=for-you or /?tab=featured
<TabsWithUrlState
  tabs={tabs}
  defaultTab="for-you"
  queryParam="tab"
/>
```
Tooltips
Interactive tooltips on hover for better UX:
typescript<Tooltip content="Save">
  <ActionButton>
    <BookmarkIcon />
  </ActionButton>
</Tooltip>
Article Card
Displays article metadata with interactive elements:

Author/publication information
Title and description (with line clamping)
Engagement metrics (claps, comments)
Action buttons (dismiss, save, more)
Featured image
Responsive sizing for mobile

Getting Started
Prerequisites

Node.js 18+
npm or yarn

Installation
bash# Clone the repository
git clone <your-repo-url>

# Navigate to project directory
cd medium-clone

# Install dependencies
npm install

# Start development server
npm run dev
The app will be available at http://localhost:5173
Build for Production
bash# Create production build
npm run build


Future Enhancements

- Infinite scroll for article feed
- Article detail page
- User authentication
- Dark mode support
- Search functionality
- Bookmark/save functionality with persistence
- Real API integration
- Comments section
- User profiles
- Writing/publishing articles

Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

License
MIT

Acknowledgments
Design inspired by Medium.com