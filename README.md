# StreamFlix - Movie Streaming Homepage

A modern, professional movie streaming homepage built with React, TypeScript, and Tailwind CSS. Inspired by Netflix's design language, StreamFlix delivers a premium cinematic experience with smooth animations, intuitive navigation, and a vast library of movies.

![StreamFlix Banner](https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=1920&h=400&fit=crop)

## 🚀 Features

### Core Features
- **Responsive Hero Section** - Auto-rotating featured movies with smooth transitions
- **Dynamic Movie Grid** - Browse movies by category with lazy-loaded images
- **Real-time Search** - Filter movies instantly as you type (debounced)
- **Category Filtering** - Filter by Action, Drama, Sci-Fi, Thriller, Romance, Horror, and more
- **Movie Details Modal** - View comprehensive information about any movie
- **Favorites System** - Save movies to your favorites list (persisted to localStorage)
- **Video Player Simulation** - "Play Now" functionality with custom video player UI
- **Infinite Scroll Rows** - Horizontally scrollable movie rows with navigation arrows

### Interactive Features
- Smooth hover effects on movie cards (scale, shadow, play icon overlay)
- Clickable movie posters with detailed modal views
- Animated category pills with horizontal scroll
- Mobile-friendly hamburger menu
- Sticky navigation with scroll-aware styling
- Hero carousel with manual navigation dots

### Technical Implementation
- **React 18** with TypeScript for type safety
- **Tailwind CSS** for styling
- **Custom Hooks** - `useLocalStorage`, `useDebounce` for state management
- **Lazy Loading** - Images load as they enter the viewport
- **CSS Animations** - Modal in/out, slide-in menus, fade transitions
- **Responsive Design** - Mobile-first approach with breakpoints at 768px and 1200px

## 📂 File Structure

```
├── index.html              # HTML entry point with meta tags
├── src/
│   ├── main.tsx           # React application entry
│   ├── App.tsx            # Main application component
│   ├── index.css          # Global styles and animations
│   └── data/
│       └── movies.ts      # Movie database (50 movies)
├── package.json           # Dependencies and scripts
├── tailwind.config.js    # Tailwind CSS configuration
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts        # Vite build configuration
└── README.md              # Documentation
```

## 🛠️ Technology Stack

| Technology | Purpose |
|------------|---------|
| React 18 | UI library with hooks |
| TypeScript | Type safety |
| Tailwind CSS | Utility-first styling |
| Vite | Build tool and dev server |
| localStorage | Persistent favorites storage |

### Key Dependencies
- `react` / `react-dom` - Core React library
- `tailwindcss` - CSS framework
- `typescript` - TypeScript compiler
- `vite` - Next-generation frontend build tool

## 📦 Installation

### Prerequisites
- Node.js 16+ and npm

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd movie-streaming-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

5. **Preview production build**
   ```bash
   npm run preview
   ```

## 🎬 How to Use

### Navigation
- **Home** - Returns to the hero section and movie rows
- **Movies** - Filter by movie category
- **TV Series** - Browse television content
- **New & Popular** - Latest releases
- **My List** - View your saved favorites

### Searching
1. Click the search icon in the navigation bar
2. Type your search query
3. Results filter in real-time (debounced by 300ms)

### Movie Cards
- **Hover** - Scale up with play icon overlay
- **Click** - Opens detailed movie modal
- **Heart icon** - Add/remove from favorites

### Movie Modal
- View movie poster, title, year, rating, duration
- Read full synopsis
- See cast and director information
- **Play Now** - Opens video player
- **Add to Favorites** - Saves to your list

### Video Player
- Full-screen video player simulation
- Play/pause controls
- Volume control
- Fullscreen toggle

## 📱 Responsive Breakpoints

| Breakpoint | Screen Size | Layout |
|------------|-------------|--------|
| Mobile | < 768px | 2 columns, hamburger menu |
| Tablet | 768px - 1199px | 3-4 columns, expanded nav |
| Desktop | ≥ 1200px | 5-6 columns, full navigation |

## 🎨 Design System

### Color Palette
| Color | Hex | Usage |
|-------|-----|-------|
| Primary BG | `#0f0f0f` | Main background |
| Card BG | `#1a1a1a` | Cards and modals |
| Hover BG | `#141414` | Hover states |
| Accent Red | `#e50914` | Primary buttons |
| Dark Red | `#b20710` | Button hover |
| Text White | `#ffffff` | Primary text |
| Text Gray | `#a1a1a1` | Secondary text |
| Border | `#2d2d2d` | Dividers |

### Typography
- **Headings** - System font stack with tight tracking
- **Body** - Inter font (Google Fonts)
- **Weights** - 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

## 🔧 Customization

### Adding New Movies
Edit `src/data/movies.ts` and add new movie objects:

```typescript
{
  id: 51,
  title: "New Movie",
  year: 2024,
  rating: 8.5,
  genre: ["Action", "Thriller"],
  plot: "Movie description...",
  poster: "https://...",
  backdrop: "https://...",
  duration: "2h 15min",
  director: "Director Name",
  cast: ["Actor 1", "Actor 2"],
  category: "Action"
}
```

### Changing Categories
Update the `categories` array in `src/data/movies.ts`:

```typescript
export const categories = [
  "All", "Popular", "New Releases",
  "Action", "Drama", "Sci-Fi",
  "Thriller", "Romance", "Horror"
];
```

## 🚀 Future Enhancements

- [ ] **User Authentication** - Login/signup functionality
- [ ] **User Profiles** - Multiple profiles per account
- [ ] **Watchlist Sync** - Cloud-synced favorites across devices
- [ ] **Continue Watching** - Resume playback from last position
- [ ] **Ratings & Reviews** - Community reviews and ratings
- [ ] **Recommendations** - AI-powered suggestions based on viewing history
- [ ] **Download for Offline** - Save movies for offline viewing
- [ ] **Multiple Languages** - Internationalization support
- [ ] **Accessibility** - Screen reader support, closed captions
- [ ] **Dark/Light Mode** - Theme toggle
- [ ] **Live Chat Support** - In-app customer support

## 📄 License

This project is created for educational purposes. Movie posters and images are sourced from Unsplash and are subject to their respective licenses.

## 🙏 Credits

- **Design Inspiration** - Netflix
- **Images** - [Unsplash](https://unsplash.com/)
- **Icons** - Custom SVG icons
- **Framework** - [React](https://react.dev/)
- **Build Tool** - [Vite](https://vitejs.dev/)
- **Styling** - [Tailwind CSS](https://tailwindcss.com/)

---

Made with ❤️ and React
