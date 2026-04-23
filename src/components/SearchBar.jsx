import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Search, MapPin, X, Loader2 } from 'lucide-react';

const SearchBar = ({ onSearch, onLocationSearch, searchCity }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isOpen, setIsOpen] = useState(false);
  const [searching, setSearching] = useState(false);
  const [locating, setLocating] = useState(false);
  const debounceRef = useRef(null);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  const handleInput = useCallback((val) => {
    setQuery(val);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    if (val.length < 2) { setSuggestions([]); setIsOpen(false); return; }
    debounceRef.current = setTimeout(async () => {
      setSearching(true);
      const results = await searchCity(val);
      setSuggestions(results);
      setIsOpen(results.length > 0);
      setSearching(false);
    }, 350);
  }, [searchCity]);

  const handleSelect = (city) => {
    setQuery(city.display);
    setSuggestions([]);
    setIsOpen(false);
    onSearch(city.lat, city.lon, city.name);
  };

  const handleGeolocate = () => {
    if (!navigator.geolocation) return;
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        onLocationSearch(pos.coords.latitude, pos.coords.longitude);
        setLocating(false);
        setQuery('');
      },
      () => setLocating(false),
      { timeout: 8000 }
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && suggestions.length > 0) handleSelect(suggestions[0]);
    if (e.key === 'Escape') { setIsOpen(false); setSuggestions([]); }
  };

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div ref={containerRef} className="relative w-full max-w-xl mx-auto">
      <div className="glass-card flex items-center gap-3 px-4 py-3 shadow-lg">
        {searching
          ? <Loader2 size={20} className="text-white/70 animate-spin flex-shrink-0" />
          : <Search size={20} className="text-white/70 flex-shrink-0" />
        }
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={e => handleInput(e.target.value)}
          onKeyDown={handleKeyDown}
          onFocus={() => suggestions.length > 0 && setIsOpen(true)}
          placeholder="Search city or location..."
          className="search-input flex-1 bg-transparent text-white placeholder-white/50 text-sm font-medium border-none outline-none"
        />
        {query && (
          <button onClick={() => { setQuery(''); setSuggestions([]); setIsOpen(false); }}>
            <X size={16} className="text-white/50 hover:text-white transition-colors" />
          </button>
        )}
        <button
          onClick={handleGeolocate}
          title="Use my location"
          className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 transition-colors rounded-xl px-3 py-1.5 text-white text-xs font-medium flex-shrink-0"
        >
          {locating
            ? <Loader2 size={14} className="animate-spin" />
            : <MapPin size={14} />
          }
          <span className="hidden sm:inline">My Location</span>
        </button>
      </div>

      {/* Suggestions Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute top-full mt-2 w-full glass-card shadow-2xl z-50 overflow-hidden">
          {suggestions.map((city, i) => (
            <button
              key={i}
              onClick={() => handleSelect(city)}
              className="w-full flex items-center gap-3 px-4 py-3 text-left hover:bg-white/15 transition-colors border-b border-white/10 last:border-0"
            >
              <MapPin size={16} className="text-white/60 flex-shrink-0" />
              <div>
                <div className="text-white font-medium text-sm">{city.name}</div>
                <div className="text-white/50 text-xs">{city.state ? `${city.state}, ` : ''}{city.country}</div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
