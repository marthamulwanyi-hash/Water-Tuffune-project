# TUFFUNE Frontend

A modern, high-performance React TypeScript music streaming application built with Vite and Tailwind CSS.

## Features

- **Modern Music Streaming**: Browse, search, and stream music
- 🎨 **Beautiful UI**: Dark theme with gradient accents and smooth animations
- ⚡ **Fast Performance**: Built with Vite for lightning-fast development and builds
- 🎯 **Type-Safe**: Full TypeScript support for reliability
- 🎧 **Music Player**: Integrated player with controls and progress tracking
- 🔍 **Search**: Advanced search functionality for songs, artists, and albums
- 📱 **Responsive**: Works seamlessly on desktop and mobile devices

## Project Structure

```
src/
├── components/          # Reusable React components
│   ├── Layout.tsx      # Main layout component
│   ├── Navbar.tsx      # Top navigation bar
│   ├── Sidebar.tsx     # Side navigation
│   └── Player.tsx      # Music player
├── pages/              # Page components
│   ├── HomePage.tsx    # Home page
│   ├── BrowsePage.tsx  # Browse music by category
│   ├── PlaylistPage.tsx # Playlist details
│   └── SearchPage.tsx  # Search results
├── services/           # API services
│   └── musicService.ts # Music API client
├── hooks/              # Custom React hooks
│   └── useMusic.ts     # Music-related hooks
├── types/              # TypeScript type definitions
│   └── index.ts        # Types and interfaces
├── utils/              # Utility functions
│   └── helpers.ts      # Helper functions
├── index.css           # Global styles
├── App.tsx             # Root app component
└── main.tsx            # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev
```

The application will be available at `http://localhost:3000`

### Build

```bash
# Build for production
npm run build

# Preview production build
npm run preview
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run type-check` - Check TypeScript types

## Technologies Used

- **React 18** - UI library
- **React Router** - Client-side routing
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Next generation frontend tooling
- **Axios** - HTTP client
- **PostCSS** - CSS processing
- **ESLint** - Code linting

## API Integration

The application connects to a TUFFUNE backend API. Set the API URL using the `REACT_APP_API_URL` environment variable:

```bash
REACT_APP_API_URL=https://api.tuffune.com
```

## Styling

The application uses Tailwind CSS for styling with custom components:

- `.btn-primary` - Primary call-to-action button
- `.btn-secondary` - Secondary button
- `.card` - Card component with hover effects
- `.badge` - Badge for labels

Custom colors are defined in `tailwind.config.js`.

## Contributing

1. Create a feature branch
2. Make your changes
3. Run linting and type checking
4. Submit a pull request

## License

MIT

## Support

For issues and questions, please open an issue on the project repository.
