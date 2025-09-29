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

## Project Structure

src/
├── components/
│   ├── features/           # Feature modules
│   │   ├── Home/
│   │   │   ├── ArticleCard.tsx
│   │   │   ├── ArticleFeed.tsx
│   │   │   └── HomeTabs.tsx
│   │   └── Notifications/
│   ├── icons/              # SVG icon components
│   │   ├── MenuIcon.tsx
│   │   ├── SearchIcon.tsx
│   │   ├── WriteIcon.tsx
│   │   ├── BellIcon.tsx
│   │   ├── ClapIcon.tsx
│   │   ├── CommentIcon.tsx
│   │   ├── BookmarkIcon.tsx
│   │   ├── DismissIcon.tsx
│   │   ├── MoreIcon.tsx
│   │   ├── StarFilledIcon.tsx
│   │   ├── DocumentIcon.tsx
│   │   ├── SettingsIcon.tsx
│   │   ├── StarIcon.tsx
│   │   ├── HandshakeIcon.tsx
│   │   └── HelpIcon.tsx
│   ├── layout/             # Layout components
│   │   ├── Header.tsx
│   │   └── sidebar/
│   │       ├── Sidebar.tsx
│   │       ├── StaffPicks.tsx
│   │       ├── RecommendedTopics.tsx
│   │       ├── WhoToFollow.tsx
│   │       └── ReadingList.tsx
│   └── ui/                 # Reusable UI components
│       ├── Avatar.tsx
│       ├── Button.tsx
│       ├── IconButton.tsx
│       ├── Logo.tsx
│       ├── Popover.tsx
│       ├── SearchBar.tsx
│       ├── Tabs.tsx
│       ├── TabsWithUrlState.tsx
│       └── Tooltip.tsx
├── pages/
│   └── Home.tsx
├── routes.tsx              # Route configuration
├── App.tsx                 # Root component with layout
├── main.tsx               # Entry point
└── GlobalStyles.tsx       # Global styles and resets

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

# Preview production build
npm run preview
Styling Approach
Uses Styled Components with:

Component-scoped styles
Media queries for responsive design
TypeScript props for dynamic styling
No global CSS pollution

Example:
typescriptconst Card = styled.article`
  padding: 32px 0;
  border-bottom: 1px solid #F2F2F2;

  @media (max-width: 768px) {
    padding: 24px 0;
  }
`;

Typography

Headings: Sohne, "Helvetica Neue", Helvetica, Arial, sans-serif
Body: source-serif-pro, Georgia, Cambria, "Times New Roman", Times, serif
UI Elements: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif

Browser Support

Chrome (latest)
Firefox (latest)
Safari (latest)
Edge (latest)

Performance Optimizations

Lazy loading for images
Component code splitting
Optimized re-renders with React.memo where appropriate
CSS-in-JS with no runtime overhead in production

Future Enhancements

 Infinite scroll for article feed
 Article detail page
 User authentication
 Dark mode support
 Search functionality
 Bookmark/save functionality with persistence
 Real API integration
 Comments section
 User profiles
 Writing/publishing articles

Contributing
Contributions are welcome! Please feel free to submit a Pull Request.

License
MIT

Acknowledgments
Design inspired by Medium.com