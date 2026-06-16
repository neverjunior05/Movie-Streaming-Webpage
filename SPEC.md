# Project 18: Movie Streaming Homepage #1 — Specification

## 1. Concept & Vision

A sleek, Netflix-inspired movie streaming platform that feels premium and immersive. The dark theme creates a cinematic atmosphere while red accents drive user action. The experience should feel like stepping into a private theater — luxurious, focused, and exciting.

## 2. Design Language

### Aesthetic Direction
Cinema-grade dark UI inspired by premium streaming platforms. Rich blacks with subtle gradients, bold typography, and vibrant call-to-action buttons.

### Color Palette
- **Primary Background**: `#0f0f0f` (deep black)
- **Secondary Background**: `#1a1a1a` (card backgrounds)
- **Tertiary Background**: `#141414` (hover states)
- **Primary Accent**: `#e50914` (Netflix red - buttons, highlights)
- **Secondary Accent**: `#b20710` (darker red - hover states)
- **Text Primary**: `#ffffff` (white)
- **Text Secondary**: `#a1a1a1` (muted gray)
- **Text Tertiary**: `#808080` (subtle labels)
- **Success**: `#46d369` (rating good)
- **Warning**: `#f5c518` (rating average)
- **Border**: `#2d2d2d` (subtle borders)

### Typography
- **Primary Font**: 'Bebas Neue', sans-serif (headings, hero)
- **Secondary Font**: 'Inter', sans-serif (body, UI elements)
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Spatial System
- Base unit: 4px
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96px
- Border radius: 4px (buttons), 8px (cards), 12px (modals)

### Motion Philosophy
- **Hover transitions**: 200ms ease-out for color/scale
- **Modal animations**: 300ms ease-out for open/close
- **Card hover**: scale(1.05) with shadow elevation
- **Smooth scrolling**: CSS scroll-behavior smooth

## 3. Layout & Structure

### Page Structure
1. **Header** (fixed): Logo, navigation, search, profile
2. **Hero Section**: Featured movie with large backdrop, gradient overlay, CTA
3. **Content Rows**: 
   - Continue Watching (if applicable)
   - Popular on StreamFlix
   - New Releases
   - Action Movies
   - Drama Movies
   - Web Series
4. **Footer**: Links, social, copyright

### Responsive Strategy
- **Mobile (< 768px)**: Single column, 2 movies per row, hamburger menu
- **Tablet (768px - 1199px)**: 3-4 movies per row, expanded nav
- **Desktop (≥ 1200px)**: 5-6 movies per row, full navigation

## 4. Features & Interactions

### Core Features
1. **Hero Carousel**: Auto-rotating featured movies (5 second intervals)
2. **Movie Grid**: Lazy-loaded poster display with infinite scroll simulation
3. **Category Filtering**: Click categories to filter movie grid
4. **Real-time Search**: Filter movies as user types (debounced 300ms)
5. **Movie Modal**: Full details with play functionality
6. **Video Player**: Inline player with basic controls
7. **Favorites**: Add/remove movies to local storage
8. **Pagination**: Load more movies button

### Interaction Details
- **Movie Card Hover**: Scale to 1.05, elevate shadow, show play icon overlay
- **Play Button Click**: Opens video player modal with iframe/video
- **Add to Favorites**: Heart icon toggles, persists to localStorage
- **Search Input**: Expands on focus, shows clear button when has value
- **Category Pills**: Horizontal scroll on mobile, active state highlighting

### Edge Cases
- Empty search results: Show "No movies found" message with illustration
- Failed image load: Show placeholder with movie icon
- No favorites: Show "Start adding favorites" prompt

## 5. Component Inventory

### Navigation Bar
- **Default**: Semi-transparent black, logo left, nav center, actions right
- **Scrolled**: Solid black background with shadow
- **Mobile**: Hamburger menu with slide-out drawer

### Movie Card
- **Default**: Poster image, title below, rating badge top-right
- **Hover**: Scale up, shadow, play icon overlay center
- **Active**: Pressed state with slight scale down

### Hero Slide
- **Default**: Full-width backdrop, gradient overlay, title, description, buttons
- **Transitioning**: Crossfade between slides

### Search Bar
- **Default**: Icon + input field
- **Focused**: Expanded width, highlighted border
- **With Value**: Clear button visible

### Modal
- **Closed**: Hidden
- **Opening**: Fade in backdrop, slide up content
- **Open**: Scrollable content area
- **Closing**: Reverse animation

### Category Pill
- **Default**: Dark background, light text
- **Hover**: Red background
- **Active**: Red background, white text

### Button (Primary)
- **Default**: Red background, white text
- **Hover**: Darker red
- **Active**: Even darker, slight scale
- **Disabled**: Gray, no pointer

### Button (Secondary)
- **Default**: Transparent, white border, white text
- **Hover**: White background, dark text

## 6. Technical Approach

### Architecture
- Single HTML file with semantic structure
- Modular CSS with custom properties
- Vanilla JavaScript with ES6+ features
- JSON data structure for movies

### Data Model
```javascript
Movie {
  id: number,
  title: string,
  year: number,
  rating: number,
  genre: string[],
  plot: string,
  poster: string,
  backdrop: string,
  duration: string,
  director: string,
  cast: string[],
  category: string
}
```

### State Management
- Current category filter
- Search query
- Favorites list (localStorage)
- Current page number
- Modal open/closed state
- Video playing state

### Performance Optimizations
- Lazy loading images with Intersection Observer
- Debounced search input
- CSS will-change for animated elements
- Efficient DOM updates (batch operations)
