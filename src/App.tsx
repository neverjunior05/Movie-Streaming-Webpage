import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { movies, categories, featuredMovies, Movie } from './data/movies';

// Custom hook for localStorage
function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    const valueToStore = value instanceof Function ? value(storedValue) : value;
    setStoredValue(valueToStore);
    window.localStorage.setItem(key, JSON.stringify(valueToStore));
  };

  return [storedValue, setValue] as const;
}

// Debounce hook
function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debouncedValue;
}

// Icons as components
const PlayIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M8 5v14l11-7z" />
  </svg>
);

const SearchIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <circle cx="11" cy="11" r="8" />
    <path d="M21 21l-4.35-4.35" />
  </svg>
);

const CloseIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <path d="M6 18L18 6M6 6l12 12" />
  </svg>
);

const MenuIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <path d="M3 12h18M3 6h18M3 18h18" />
  </svg>
);

const HeartIcon = ({ filled, className = "w-5 h-5" }: { filled?: boolean; className?: string }) => (
  <svg viewBox="0 0 24 24" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" className={className}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

const StarIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={`text-yellow-400 ${className}`}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const ChevronLeftIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <path d="M15 18l-6-6 6-6" />
  </svg>
);

const ChevronRightIcon = ({ className = "w-6 h-6" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <path d="M9 18l6-6-6-6" />
  </svg>
);

const VolumeIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
    <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07" />
  </svg>
);

const ExpandIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
  </svg>
);

// Image with fallback component
function LazyImage({ 
  src, 
  alt, 
  className,
  aspectRatio = "aspect-[2/3]"
}: { 
  src: string; 
  alt: string; 
  className?: string;
  aspectRatio?: string;
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    // Reset state when src changes
    setIsLoaded(false);
    setHasError(false);
  }, [src]);

  // Fallback gradient backgrounds for when images fail to load
  const fallbackGradients = [
    'from-gray-700 to-gray-900',
    'from-red-900/50 to-gray-900',
    'from-purple-900/50 to-gray-900',
    'from-blue-900/50 to-gray-900',
  ];
  const gradientIndex = alt.length % fallbackGradients.length;

  if (hasError) {
    return (
      <div className={`${aspectRatio} ${fallbackGradients[gradientIndex]} bg-gradient-to-br flex items-center justify-center rounded-lg overflow-hidden ${className || ''}`}>
        <div className="text-center p-4">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12 mx-auto text-gray-500 mb-2">
            <path d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
          </svg>
          <p className="text-gray-400 text-xs truncate max-w-full">{alt}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${aspectRatio} ${className || ''}`}>
      {/* Loading skeleton */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-gray-800 animate-pulse rounded-lg" />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={`w-full h-full object-cover transition-all duration-500 rounded-lg ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        loading="lazy"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
      />
    </div>
  );
}

// Rating component
function RatingBadge({ rating }: { rating: number }) {
  const color = rating >= 8 ? 'text-green-400' : rating >= 6 ? 'text-yellow-400' : 'text-red-400';
  return (
    <div className={`flex items-center gap-1 px-2 py-0.5 rounded bg-black/70 ${color}`}>
      <StarIcon />
      <span className="text-xs font-semibold">{rating.toFixed(1)}</span>
    </div>
  );
}

// Movie Card component
function MovieCard({ movie, onClick, isFavorite, onToggleFavorite }: {
  movie: Movie;
  onClick: () => void;
  isFavorite: boolean;
  onToggleFavorite: (e: React.MouseEvent) => void;
}) {
  return (
    <div
      className="group relative flex-shrink-0 w-[calc((100vw-3rem)/2)] sm:w-[calc((100vw-4rem)/3)] md:w-[calc((100vw-5rem)/4)] lg:w-[calc((100vw-6rem)/5)] xl:w-[180px] cursor-pointer transition-all duration-200 hover:scale-105 hover:z-20"
      onClick={onClick}
    >
      <div className="relative rounded-lg overflow-hidden bg-gray-800">
        <LazyImage
          src={movie.poster}
          alt={movie.title}
          className="w-full h-full transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
        
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-red-600 flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-200 shadow-lg shadow-red-600/50">
            <PlayIcon className="w-6 h-6" />
          </div>
        </div>

        {/* Rating badge */}
        <div className="absolute top-2 right-2">
          <RatingBadge rating={movie.rating} />
        </div>

        {/* Favorite button */}
        <button
          className={`absolute top-2 left-2 p-1.5 sm:p-2 rounded-full transition-all duration-200 ${
            isFavorite ? 'bg-red-600 text-white' : 'bg-black/50 text-white/70 hover:bg-black/70'
          } opacity-0 group-hover:opacity-100 z-10`}
          onClick={onToggleFavorite}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <HeartIcon filled={isFavorite} className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>
      
      <div className="mt-2 px-0.5">
        <h3 className="text-xs sm:text-sm font-semibold text-white truncate">{movie.title}</h3>
        <div className="flex items-center gap-1 text-xs text-gray-400 mt-0.5">
          <span>{movie.year}</span>
          <span>•</span>
          <span className="truncate max-w-[80px]">{movie.genre[0]}</span>
        </div>
      </div>
    </div>
  );
}

// Hero Section component
function HeroSection({ movie, onPlay }: { movie: Movie; onPlay: () => void }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] min-h-[350px] sm:min-h-[400px] md:min-h-[500px] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        {!imageError ? (
          <img
            src={movie.backdrop}
            alt={movie.title}
            className={`w-full h-full object-cover object-center transition-opacity duration-700 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-800 via-gray-900 to-black" />
        )}
        {/* Fallback gradient while loading */}
        {!imageLoaded && !imageError && (
          <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black animate-pulse" />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent" />
      </div>
      
      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
        <div className="w-full max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl">
          <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
            <span className="px-2 sm:px-3 py-0.5 sm:py-1 bg-red-600 text-white text-xs sm:text-sm font-semibold rounded">NEW</span>
            <span className="text-gray-300 text-xs sm:text-sm hidden sm:block">{movie.genre.slice(0, 2).join(' • ')}</span>
          </div>
          
          <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-2 sm:mb-4 tracking-tight leading-tight">
            {movie.title}
          </h1>
          
          <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-3 sm:mb-4 text-xs sm:text-sm text-gray-300">
            <RatingBadge rating={movie.rating} />
            <span>{movie.year}</span>
            <span className="hidden sm:inline">{movie.duration}</span>
          </div>
          
          <p className="text-gray-300 text-xs sm:text-sm md:text-base mb-4 sm:mb-6 line-clamp-2 sm:line-clamp-3 lg:line-clamp-4">
            {movie.plot}
          </p>
          
          <div className="flex flex-wrap gap-2 sm:gap-3">
            <button
              onClick={onPlay}
              className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition-colors duration-200 text-sm sm:text-base"
            >
              <PlayIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              Play Now
            </button>
            <button className="flex items-center gap-1.5 sm:gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-gray-600/50 hover:bg-gray-600 text-white font-semibold rounded-md transition-colors duration-200 text-sm sm:text-base">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4 sm:w-5 sm:h-5">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4M12 8h.01" />
              </svg>
              More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Movie Modal component
function MovieModal({ movie, isOpen, onClose, isFavorite, onToggleFavorite, onPlay }: {
  movie: Movie | null;
  isOpen: boolean;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onPlay: () => void;
}) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Reset image state when movie changes
  useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [movie?.id]);

  if (!isOpen || !movie) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
      
      <div 
        className="relative w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl max-h-[95vh] sm:max-h-[90vh] bg-[#1a1a1a] rounded-xl overflow-hidden shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 sm:top-4 sm:right-4 z-20 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors"
        >
          <CloseIcon className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>
        
        <div className="flex flex-col md:flex-row max-h-[95vh] sm:max-h-[90vh]">
          {/* Poster */}
          <div className="relative w-full md:w-2/5 flex-shrink-0">
            <div className="aspect-[2/3] md:aspect-auto md:h-full bg-gray-800">
              {!imageError ? (
                <img
                  src={movie.poster}
                  alt={movie.title}
                  className={`w-full h-full object-cover transition-opacity duration-300 ${
                    imageLoaded ? 'opacity-100' : 'opacity-0'
                  }`}
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                  <p className="text-gray-400 text-sm p-4 text-center">{movie.title}</p>
                </div>
              )}
              {!imageLoaded && !imageError && (
                <div className="absolute inset-0 bg-gray-800 animate-pulse" />
              )}
            </div>
            {/* Gradient for mobile */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#1a1a1a] via-transparent to-transparent md:hidden" />
          </div>
          
          {/* Details */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8">
            <div className="flex items-start justify-between gap-2 sm:gap-4 mb-3 sm:mb-4">
              <div>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-white mb-1 sm:mb-2">{movie.title}</h2>
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-gray-400">
                  <RatingBadge rating={movie.rating} />
                  <span>{movie.year}</span>
                  <span>•</span>
                  <span className="hidden sm:inline">{movie.duration}</span>
                </div>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
              {movie.genre.map((g) => (
                <span key={g} className="px-2 sm:px-3 py-0.5 sm:py-1 bg-gray-700 text-gray-200 text-xs sm:text-sm rounded-full">
                  {g}
                </span>
              ))}
            </div>
            
            <p className="text-gray-300 text-xs sm:text-sm md:text-base mb-4 sm:mb-6 leading-relaxed">
              {movie.plot}
            </p>
            
            <div className="space-y-2 sm:space-y-3 mb-4 sm:mb-6">
              <div className="flex items-start gap-2">
                <span className="text-gray-500 text-xs sm:text-sm w-16 sm:w-20 flex-shrink-0">Director:</span>
                <span className="text-white text-xs sm:text-sm">
                  {Array.isArray(movie.director) ? movie.director.join(', ') : movie.director}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-gray-500 text-xs sm:text-sm w-16 sm:w-20 flex-shrink-0">Cast:</span>
                <span className="text-white text-xs sm:text-sm leading-tight">
                  {movie.cast.join(', ')}
                </span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
              <button
                onClick={onPlay}
                className="flex items-center justify-center gap-2 px-4 sm:px-6 sm:px-8 py-2.5 sm:py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-md transition-colors duration-200 text-sm sm:text-base"
              >
                <PlayIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                Play Now
              </button>
              <button
                onClick={onToggleFavorite}
                className={`flex items-center justify-center gap-2 px-4 sm:px-6 py-2.5 sm:py-3 rounded-md font-semibold transition-colors duration-200 text-sm sm:text-base ${
                  isFavorite 
                    ? 'bg-red-600/20 text-red-500 border border-red-600' 
                    : 'bg-gray-700 hover:bg-gray-600 text-white'
                }`}
              >
                <HeartIcon filled={isFavorite} className="w-4 h-4 sm:w-5 sm:h-5" />
                {isFavorite ? 'Remove' : 'Add to Favorites'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Video Player Modal
function VideoPlayerModal({ isOpen, onClose, movieTitle }: { 
  isOpen: boolean; 
  onClose: () => void;
  movieTitle: string;
}) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-5xl aspect-video bg-black rounded-lg overflow-hidden shadow-2xl animate-modal-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Video player controls UI */}
        <div className="absolute inset-0 flex flex-col">
          {/* Top bar */}
          <div className="flex items-center justify-between p-3 sm:p-4 bg-gradient-to-b from-black/80 to-transparent">
            <h3 className="text-white font-semibold text-sm sm:text-base truncate max-w-[70%]">{movieTitle}</h3>
            <button
              onClick={onClose}
              className="p-2 text-white hover:text-red-500 transition-colors flex-shrink-0"
            >
              <CloseIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>
          
          {/* Video area */}
          <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-gray-900 to-black">
            <div className="text-center px-4">
              <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mx-auto mb-4 sm:mb-6 rounded-full bg-red-600/20 flex items-center justify-center animate-pulse-glow">
                <PlayIcon className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-red-500" />
              </div>
              <p className="text-gray-400 text-xs sm:text-sm mb-2">Video Player Simulation</p>
              <p className="text-white font-medium mb-3 sm:mb-4 text-sm sm:text-base">{movieTitle}</p>
              <div className="flex items-center justify-center gap-3 sm:gap-4">
                <button className="p-2 sm:p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                  <ChevronLeftIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
                <button className="p-3 sm:p-4 bg-red-600 rounded-full hover:bg-red-700 transition-colors">
                  <PlayIcon className="w-6 h-6 sm:w-8 sm:h-8" />
                </button>
                <button className="p-2 sm:p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors">
                  <ChevronRightIcon className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>
            </div>
          </div>
          
          {/* Bottom controls */}
          <div className="flex items-center justify-between p-3 sm:p-4 bg-gradient-to-t from-black/80 to-transparent">
            <div className="flex items-center gap-3 sm:gap-4">
              <button className="p-2 text-white hover:text-red-500 transition-colors">
                <VolumeIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <span className="text-white text-xs sm:text-sm">0:00 / 2:18:00</span>
            </div>
            <button className="p-2 text-white hover:text-red-500 transition-colors">
              <ExpandIcon className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Category Pills component
function CategoryPills({ 
  categories, 
  activeCategory, 
  onSelect 
}: { 
  categories: string[]; 
  activeCategory: string; 
  onSelect: (cat: string) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative">
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 px-4 sm:px-6 lg:px-8"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelect(cat)}
            className={`flex-shrink-0 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
              activeCategory === cat
                ? 'bg-red-600 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
}

// Movie Row component
function MovieRow({ 
  title, 
  movies, 
  onMovieClick,
  favorites,
  onToggleFavorite
}: { 
  title: string; 
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
  favorites: number[];
  onToggleFavorite: (movie: Movie, e: React.MouseEvent) => void;
}) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const scroll = useCallback((direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = Math.min(300, window.innerWidth * 0.6);
      const newScrollLeft = scrollRef.current.scrollLeft + (direction === 'left' ? -scrollAmount : scrollAmount);
      scrollRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
    }
  }, []);

  const handleScroll = useCallback(() => {
    if (scrollRef.current) {
      setShowLeftArrow(scrollRef.current.scrollLeft > 10);
      setShowRightArrow(
        scrollRef.current.scrollLeft < scrollRef.current.scrollWidth - scrollRef.current.clientWidth - 10
      );
    }
  }, []);

  // Update arrow visibility on resize
  useEffect(() => {
    const handleResize = () => handleScroll();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [handleScroll]);

  if (movies.length === 0) return null;

  return (
    <div className="relative group">
      <h2 className="text-lg sm:text-xl font-bold text-white mb-3 sm:mb-4 px-4 sm:px-6 lg:px-8">{title}</h2>
      
      {showLeftArrow && (
        <button
          onClick={() => scroll('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-black/80 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 -translate-x-1 sm:-translate-x-2 hover:scale-110 hover:bg-red-600"
          aria-label="Scroll left"
        >
          <ChevronLeftIcon className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      )}
      
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex gap-3 sm:gap-4 overflow-x-auto px-4 sm:px-6 lg:px-8 pb-4 scrollbar-hide"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {movies.map((movie) => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onClick={() => onMovieClick(movie)}
            isFavorite={favorites.includes(movie.id)}
            onToggleFavorite={(e) => onToggleFavorite(movie, e)}
          />
        ))}
      </div>
      
      {showRightArrow && (
        <button
          onClick={() => scroll('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-black/80 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 translate-x-1 sm:translate-x-2 hover:scale-110 hover:bg-red-600"
          aria-label="Scroll right"
        >
          <ChevronRightIcon className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      )}
    </div>
  );
}

// Navigation component with integrated search
function Navigation({ 
  isScrolled, 
  onMenuClick,
  searchQuery,
  onSearchChange,
  onSearchSubmit
}: { 
  isScrolled: boolean; 
  onMenuClick: () => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSearchSubmit: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearchClick = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
      isScrolled ? 'bg-black/95 shadow-lg' : 'bg-gradient-to-b from-black/90 to-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <div className="flex items-center gap-4 sm:gap-8">
            <button 
              className="lg:hidden p-2 text-white -ml-2"
              onClick={onMenuClick}
              aria-label="Open menu"
            >
              <MenuIcon className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 sm:w-8 sm:h-8 bg-red-600 rounded flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4 sm:w-5 sm:h-5">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <span className="text-xl sm:text-2xl font-bold text-white tracking-tight">StreamFlix</span>
            </div>
            
            <div className="hidden xl:flex items-center gap-6">
              <a href="#home" className="text-white hover:text-red-500 transition-colors font-medium text-sm">Home</a>
              <a href="#movies" className="text-gray-300 hover:text-red-500 transition-colors text-sm">Movies</a>
              <a href="#series" className="text-gray-300 hover:text-red-500 transition-colors text-sm">TV Series</a>
              <a href="#new" className="text-gray-300 hover:text-red-500 transition-colors text-sm">New & Popular</a>
              <a href="#my-list" className="text-gray-300 hover:text-red-500 transition-colors text-sm">My List</a>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Search bar */}
            <div className="relative flex items-center">
              <input
                ref={inputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && onSearchSubmit()}
                placeholder="Search..."
                className="w-0 sm:w-32 md:w-48 lg:w-64 bg-gray-800/50 border border-gray-600 rounded-full py-1.5 sm:py-2 pl-8 sm:pl-10 pr-4 text-white placeholder-gray-400 focus:outline-none focus:border-red-500 focus:w-full sm:focus:w-full transition-all duration-300 text-sm"
              />
              <button
                onClick={handleSearchClick}
                className="absolute left-2 sm:left-3 text-gray-400 hover:text-white transition-colors"
              >
                <SearchIcon className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              {searchQuery && (
                <button
                  onClick={() => onSearchChange('')}
                  className="absolute right-2 text-gray-400 hover:text-white transition-colors p-1"
                >
                  <CloseIcon className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              )}
            </div>
            
            <button className="p-2 text-gray-400 hover:text-white transition-colors hidden sm:block" aria-label="Notifications">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-5 h-5">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0" />
              </svg>
            </button>
            
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded bg-gradient-to-br from-red-600 to-purple-600 flex items-center justify-center text-white font-semibold text-xs sm:text-sm cursor-pointer hover:ring-2 hover:ring-red-500 transition-all" aria-label="User profile">
              JD
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

// Footer component
function Footer() {
  const footerLinks = [
    { title: 'Explore', links: ['Genres', 'New Releases', 'Popular', 'Staff Picks'] },
    { title: 'Help', links: ['Help Center', 'Supported Devices', 'Account', 'Accessibility'] },
    { title: 'Company', links: ['About', 'Press', 'Careers', 'Terms of Service'] },
    { title: 'Legal', links: ['Privacy Policy', 'Cookie Preferences', 'Corporate Information'] },
  ];

  return (
    <footer className="bg-black border-t border-gray-800 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 mb-8">
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-gray-400 font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{section.title}</h4>
              <ul className="space-y-1.5 sm:space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-500 hover:text-gray-300 text-xs sm:text-sm transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 sm:pt-8 border-t border-gray-800">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 sm:w-6 sm:h-6 bg-red-600 rounded flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-3 h-3 sm:w-4 sm:h-4">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <span className="text-gray-500 text-xs sm:text-sm">StreamFlix</span>
          </div>
          
          <p className="text-gray-500 text-xs sm:text-sm text-center">
            © 2024 StreamFlix, Inc. All rights reserved.
          </p>
          
          <div className="flex items-center gap-3 sm:gap-4">
            <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors" aria-label="Twitter">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5">
                <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors" aria-label="Instagram">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
            </a>
            <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors" aria-label="YouTube">
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 sm:w-5 sm:h-5">
                <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Empty State component
function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 sm:py-20 px-4">
      <div className="w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24 mb-4 sm:mb-6 rounded-full bg-gray-800 flex items-center justify-center">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 text-gray-600">
          <path d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
        </svg>
      </div>
      <p className="text-gray-400 text-sm sm:text-base md:text-lg text-center">{message}</p>
    </div>
  );
}

// Mobile Menu component
function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 xl:hidden">
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />
      <div className="absolute left-0 top-0 bottom-0 w-64 sm:w-72 bg-[#1a1a1a] p-6 animate-slide-in">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-white">StreamFlix</span>
          </div>
          <button onClick={onClose} className="p-2 text-white hover:text-red-500 transition-colors">
            <CloseIcon className="w-6 h-6" />
          </button>
        </div>
        
        <nav className="space-y-1">
          {['Home', 'Movies', 'TV Series', 'New & Popular', 'My List', 'Favorites'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-')}`}
              className="block text-gray-300 hover:text-white hover:bg-gray-800/50 transition-colors py-3 px-4 rounded-lg"
              onClick={onClose}
            >
              {item}
            </a>
          ))}
        </nav>
        
        <div className="mt-8 pt-8 border-t border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-gradient-to-br from-red-600 to-purple-600 flex items-center justify-center text-white font-semibold text-sm">
              JD
            </div>
            <div>
              <p className="text-white font-medium">John Doe</p>
              <p className="text-gray-400 text-sm">Manage Profile</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main App component
export default function App() {
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [favorites, setFavorites] = useLocalStorage<number[]>('streamflix-favorites', []);
  const [displayedMovies, setDisplayedMovies] = useState(20);
  const [showSearchResults, setShowSearchResults] = useState(false);
  
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Scroll handling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Auto-rotate hero
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % featuredMovies.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // Filter movies based on category and search
  const filteredMovies = useMemo(() => {
    let result = movies;
    
    if (activeCategory !== 'All') {
      result = result.filter((m) => {
        if (activeCategory === 'Popular') return m.rating >= 8;
        if (activeCategory === 'New Releases') return m.year >= 2024;
        return m.category === activeCategory || m.genre.includes(activeCategory);
      });
    }
    
    if (debouncedSearch) {
      const query = debouncedSearch.toLowerCase();
      result = result.filter(
        (m) =>
          m.title.toLowerCase().includes(query) ||
          m.genre.some((g) => g.toLowerCase().includes(query)) ||
          m.year.toString().includes(query)
      );
    }
    
    return result;
  }, [activeCategory, debouncedSearch]);

  // Show search results when there's a search query
  useEffect(() => {
    if (debouncedSearch) {
      setShowSearchResults(true);
      setActiveCategory('All');
    } else {
      setShowSearchResults(false);
    }
  }, [debouncedSearch]);

  // Categorized movies for rows
  const categorizedMovies = useMemo(() => {
    return {
      'Continue Watching': movies.slice(0, 6),
      'Popular on StreamFlix': movies.filter((m) => m.rating >= 8).slice(0, 10),
      'New Releases': movies.filter((m) => m.year >= 2024).slice(0, 10),
      'Action & Adventure': movies.filter((m) => m.category === 'Action' || m.genre.includes('Action')).slice(0, 10),
      'Drama': movies.filter((m) => m.category === 'Drama' || m.genre.includes('Drama')).slice(0, 10),
      'Sci-Fi & Fantasy': movies.filter((m) => m.category === 'Sci-Fi' || m.genre.includes('Sci-Fi')).slice(0, 10),
      'Thrillers': movies.filter((m) => m.category === 'Thriller' || m.genre.includes('Thriller')).slice(0, 10),
    };
  }, []);

  const handleMovieClick = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };

  const handlePlay = () => {
    setIsVideoPlaying(true);
    setIsModalOpen(false);
  };

  const handleToggleFavorite = useCallback((movie: Movie, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setFavorites((prev) => {
      if (prev.includes(movie.id)) {
        return prev.filter((id) => id !== movie.id);
      } else {
        return [...prev, movie.id];
      }
    });
  }, [setFavorites]);

  const handleLoadMore = () => {
    setDisplayedMovies((prev) => Math.min(prev + 10, filteredMovies.length));
  };

  const handleSearchChange = useCallback((query: string) => {
    setSearchQuery(query);
  }, []);

  const handleSearchSubmit = useCallback(() => {
    // Search is already handled by debounce, but we can add additional logic here
  }, []);

  const currentHeroMovie = featuredMovies[currentHeroIndex];

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      {/* Navigation */}
      <Navigation 
        isScrolled={isScrolled} 
        onMenuClick={() => setIsMobileMenuOpen(true)}
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        onSearchSubmit={handleSearchSubmit}
      />

      {/* Mobile Menu */}
      <MobileMenu 
        isOpen={isMobileMenuOpen} 
        onClose={() => setIsMobileMenuOpen(false)} 
      />

      {/* Hero Section */}
      <section id="home" className="relative">
        <HeroSection 
          movie={currentHeroMovie} 
          onPlay={() => {
            setSelectedMovie(currentHeroMovie);
            setIsVideoPlaying(true);
          }}
        />
        
        {/* Hero navigation dots */}
        <div className="absolute bottom-4 sm:bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {featuredMovies.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentHeroIndex(idx)}
              className={`w-2 h-2 sm:h-2.5 rounded-full transition-all duration-300 ${
                idx === currentHeroIndex ? 'bg-red-600 w-6 sm:w-8' : 'bg-white/50 hover:bg-white/70'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </section>

      {/* Main Content */}
      <main className="pb-16 -mt-20 sm:-mt-28 md:-mt-32 relative z-10">
        {/* Search Results Section */}
        {showSearchResults && (
          <section id="search" className="mb-8">
            <div className="px-4 sm:px-6 lg:px-8 mb-4">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Search Results for "{searchQuery}"
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                Found {filteredMovies.length} {filteredMovies.length === 1 ? 'movie' : 'movies'}
              </p>
            </div>
            
            {filteredMovies.length > 0 ? (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8">
                  {filteredMovies.slice(0, displayedMovies).map((movie) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      onClick={() => handleMovieClick(movie)}
                      isFavorite={favorites.includes(movie.id)}
                      onToggleFavorite={(e) => handleToggleFavorite(movie, e)}
                    />
                  ))}
                </div>
                
                {filteredMovies.length > displayedMovies && (
                  <div className="flex justify-center mt-8 px-4">
                    <button
                      onClick={handleLoadMore}
                      className="px-6 sm:px-8 py-2.5 sm:py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-md transition-colors text-sm sm:text-base"
                    >
                      Load More
                    </button>
                  </div>
                )}
              </>
            ) : (
              <EmptyState message={`No movies found for "${searchQuery}"`} />
            )}
          </section>
        )}

        {/* Category Pills */}
        {!showSearchResults && (
          <div className="mb-4 sm:mb-6 sticky top-14 sm:top-16 z-30 bg-[#0f0f0f]/95 backdrop-blur-sm py-3 sm:py-4">
            <CategoryPills
              categories={categories}
              activeCategory={activeCategory}
              onSelect={(cat) => {
                setActiveCategory(cat);
                setDisplayedMovies(20);
              }}
            />
          </div>
        )}

        {/* Category Filter Results */}
        {!showSearchResults && activeCategory !== 'All' && (
          <section id="movies" className="mb-8">
            <div className="px-4 sm:px-6 lg:px-8 mb-4">
              <h2 className="text-lg sm:text-xl font-bold text-white">
                {activeCategory === 'Popular' && 'Top Rated Movies'}
                {activeCategory === 'New Releases' && 'Latest Releases'}
                {activeCategory !== 'Popular' && activeCategory !== 'New Releases' && activeCategory}
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                {filteredMovies.length} {filteredMovies.length === 1 ? 'movie' : 'movies'}
              </p>
            </div>
            
            {filteredMovies.length > 0 ? (
              <>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 px-4 sm:px-6 lg:px-8">
                  {filteredMovies.slice(0, displayedMovies).map((movie) => (
                    <MovieCard
                      key={movie.id}
                      movie={movie}
                      onClick={() => handleMovieClick(movie)}
                      isFavorite={favorites.includes(movie.id)}
                      onToggleFavorite={(e) => handleToggleFavorite(movie, e)}
                    />
                  ))}
                </div>
                
                {filteredMovies.length > displayedMovies && (
                  <div className="flex justify-center mt-8 px-4">
                    <button
                      onClick={handleLoadMore}
                      className="px-6 sm:px-8 py-2.5 sm:py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-md transition-colors text-sm sm:text-base"
                    >
                      Load More
                    </button>
                  </div>
                )}
              </>
            ) : (
              <EmptyState message={`No ${activeCategory} movies found`} />
            )}
          </section>
        )}

        {/* Default Movie Rows (when no filter active) */}
        {!showSearchResults && activeCategory === 'All' && (
          <>
            {Object.entries(categorizedMovies).map(([title, categoryMovies]) => (
              <div key={title} className="mb-8 sm:mb-10">
                <MovieRow
                  title={title}
                  movies={categoryMovies}
                  onMovieClick={handleMovieClick}
                  favorites={favorites}
                  onToggleFavorite={handleToggleFavorite}
                />
              </div>
            ))}
          </>
        )}

        {/* Favorites Section */}
        {favorites.length > 0 && (
          <section id="my-list" className="mb-8 sm:mb-10">
            <MovieRow
              title="My Favorites"
              movies={movies.filter((m) => favorites.includes(m.id))}
              onMovieClick={handleMovieClick}
              favorites={favorites}
              onToggleFavorite={handleToggleFavorite}
            />
          </section>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Movie Details Modal */}
      <MovieModal
        movie={selectedMovie}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        isFavorite={selectedMovie ? favorites.includes(selectedMovie.id) : false}
        onToggleFavorite={() => selectedMovie && handleToggleFavorite(selectedMovie)}
        onPlay={handlePlay}
      />

      {/* Video Player Modal */}
      <VideoPlayerModal
        isOpen={isVideoPlaying}
        onClose={() => setIsVideoPlaying(false)}
        movieTitle={selectedMovie?.title || ''}
      />
    </div>
  );
}
