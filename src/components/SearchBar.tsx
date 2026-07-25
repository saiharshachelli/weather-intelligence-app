import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Navigation, X, Star, Loader2, Sparkles } from 'lucide-react';
import { GeocodingResult, LocationItem, TemperatureUnit } from '../types';
import { searchCities, POPULAR_CITIES, reverseGeocode, CityNotFoundError } from '../services/weatherApi';

interface SearchBarProps {
  onSelectLocation: (location: LocationItem) => void;
  selectedLocation: LocationItem | null;
  unit: TemperatureUnit;
  onToggleUnit: () => void;
  favoritesCount: number;
  onOpenFavorites: () => void;
  onError: (errorMsg: string | null) => void;
  isLoadingForecast: boolean;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  onSelectLocation,
  selectedLocation,
  unit,
  onToggleUnit,
  favoritesCount,
  onOpenFavorites,
  onError,
  isLoadingForecast,
}) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<GeocodingResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isLocating, setIsLocating] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Debounced search
  useEffect(() => {
    const trimmed = query.trim();
    if (trimmed.length < 2) {
      setResults([]);
      setIsSearching(false);
      return;
    }

    setIsSearching(true);
    const timer = setTimeout(async () => {
      try {
        const searchResults = await searchCities(trimmed);
        setResults(searchResults);
        setIsOpen(true);
        onError(null);
      } catch (err) {
        setResults([]);
        if (err instanceof CityNotFoundError) {
          // Show dropdown empty state or pass to error handler if explicitly requested on submit
        } else {
          console.error(err);
        }
      } finally {
        setIsSearching(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [query, onError]);

  // Handle outside click to close dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectCityResult = (item: GeocodingResult) => {
    const locationItem: LocationItem = {
      id: item.id.toString(),
      name: item.name,
      admin1: item.admin1,
      country: item.country,
      countryCode: item.country_code,
      latitude: item.latitude,
      longitude: item.longitude,
      timezone: item.timezone,
    };
    setQuery(`${item.name}${item.admin1 ? `, ${item.admin1}` : ''}`);
    setIsOpen(false);
    onError(null);
    onSelectLocation(locationItem);
  };

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    try {
      const searchResults = await searchCities(query.trim());
      if (searchResults.length > 0) {
        handleSelectCityResult(searchResults[0]);
      }
    } catch (err: any) {
      setResults([]);
      setIsOpen(false);
      onError(err.message || `City "${query}" not found.`);
    } finally {
      setIsSearching(false);
    }
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      onError('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    onError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          const locationInfo = await reverseGeocode(lat, lon);
          setQuery(locationInfo.name);
          onSelectLocation(locationInfo);
        } catch {
          onSelectLocation({
            name: 'Current Location',
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        } finally {
          setIsLocating(false);
        }
      },
      (error) => {
        setIsLocating(false);
        if (error.code === error.PERMISSION_DENIED) {
          onError('Location access was denied. Please search for a city manually.');
        } else {
          onError('Unable to determine your current location. Please search for a city.');
        }
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-3">
      <div className="flex flex-col sm:flex-row items-center gap-3">
        {/* Main Search Input Container */}
        <div className="relative flex-1 w-full" ref={dropdownRef}>
          <form onSubmit={handleSearchSubmit} className="relative flex items-center">
            <div className="absolute left-4 text-slate-400 flex items-center pointer-events-none">
              {isSearching ? (
                <Loader2 className="w-5 h-5 animate-spin text-sky-500" />
              ) : (
                <Search className="w-5 h-5 text-slate-400" />
              )}
            </div>

            <input
              ref={inputRef}
              type="text"
              id="city-search-input"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIsOpen(true);
              }}
              onFocus={() => {
                if (results.length > 0) setIsOpen(true);
              }}
              placeholder="Search city name (e.g., Tokyo, London, Paris, New York)..."
              className="w-full pl-11 pr-24 py-3.5 bg-slate-900/70 border border-slate-700/70 rounded-2xl text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500/50 shadow-lg backdrop-blur-xl transition-all duration-200 text-base"
              autoComplete="off"
            />

            <div className="absolute right-3 flex items-center gap-1.5">
              {query && (
                <button
                  type="button"
                  id="clear-search-btn"
                  onClick={() => {
                    setQuery('');
                    setResults([]);
                    setIsOpen(false);
                    inputRef.current?.focus();
                  }}
                  className="p-1.5 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 rounded-xl transition-colors"
                  title="Clear input"
                >
                  <X className="w-4 h-4" />
                </button>
              )}

              <button
                type="submit"
                id="search-submit-btn"
                disabled={!query.trim() || isSearching}
                className="px-3 py-1.5 bg-sky-500 hover:bg-sky-400 disabled:opacity-50 text-slate-950 font-medium text-xs rounded-xl transition-all duration-200 shadow-md flex items-center gap-1"
              >
                Search
              </button>
            </div>
          </form>

          {/* Autocomplete Dropdown */}
          {isOpen && (
            <div className="absolute z-50 left-0 right-0 mt-2 bg-slate-900/95 border border-slate-700/80 rounded-2xl shadow-2xl backdrop-blur-2xl overflow-hidden max-h-80 overflow-y-auto divide-y divide-slate-800">
              {results.length > 0 ? (
                results.map((item) => (
                  <button
                    key={`${item.id}-${item.latitude}-${item.longitude}`}
                    type="button"
                    onClick={() => handleSelectCityResult(item)}
                    className="w-full px-4 py-3 text-left hover:bg-sky-950/40 focus:bg-sky-950/40 flex items-center justify-between group transition-colors duration-150"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-xl bg-slate-800/80 text-sky-400 group-hover:bg-sky-500/20 group-hover:text-sky-300 transition-colors">
                        <MapPin className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-slate-100 group-hover:text-sky-300 transition-colors">
                          {item.name}
                        </div>
                        <div className="text-xs text-slate-400">
                          {[item.admin1, item.country].filter(Boolean).join(', ')}
                        </div>
                      </div>
                    </div>
                    {item.population && (
                      <span className="text-[10px] text-slate-500 bg-slate-800 px-2 py-0.5 rounded-full font-mono">
                        Pop: {(item.population / 1000).toFixed(0)}k
                      </span>
                    )}
                  </button>
                ))
              ) : query.trim().length >= 2 && !isSearching ? (
                <div className="p-4 text-center text-slate-400 text-sm flex flex-col items-center gap-1">
                  <span className="font-semibold text-amber-400">City not found</span>
                  <span className="text-xs text-slate-500">No matching places found for "{query}"</span>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Action Controls: Location Button, Favorites, Unit Toggle */}
        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
          {/* Current Location GPS Button */}
          <button
            type="button"
            id="use-my-location-btn"
            onClick={handleGetCurrentLocation}
            disabled={isLocating || isLoadingForecast}
            className="flex-1 sm:flex-initial px-3.5 py-3.5 bg-slate-900/70 hover:bg-slate-800/80 border border-slate-700/70 rounded-2xl text-slate-200 hover:text-sky-400 transition-all duration-200 flex items-center justify-center gap-2 text-xs font-medium shadow-lg backdrop-blur-xl group"
            title="Use current device location"
          >
            {isLocating ? (
              <Loader2 className="w-4 h-4 animate-spin text-sky-400" />
            ) : (
              <Navigation className="w-4 h-4 text-sky-400 group-hover:scale-110 transition-transform" />
            )}
            <span className="hidden md:inline">My Location</span>
          </button>

          {/* Favorites Drawer Toggle */}
          <button
            type="button"
            id="open-favorites-btn"
            onClick={onOpenFavorites}
            className="px-3.5 py-3.5 bg-slate-900/70 hover:bg-slate-800/80 border border-slate-700/70 rounded-2xl text-amber-400 transition-all duration-200 flex items-center justify-center gap-2 text-xs font-medium shadow-lg backdrop-blur-xl relative"
            title="Saved Favorite Cities"
          >
            <Star className="w-4 h-4 fill-amber-400/20 text-amber-400" />
            <span className="hidden sm:inline text-slate-200">Favorites</span>
            {favoritesCount > 0 && (
              <span className="bg-amber-500 text-slate-950 font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                {favoritesCount}
              </span>
            )}
          </button>

          {/* Temperature Unit Toggle Button (°C / °F) */}
          <div className="bg-slate-900/80 border border-slate-700/70 p-1 rounded-2xl flex items-center shadow-lg backdrop-blur-xl">
            <button
              type="button"
              id="unit-toggle-c"
              onClick={() => unit !== 'C' && onToggleUnit()}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                unit === 'C'
                  ? 'bg-sky-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              °C
            </button>
            <button
              type="button"
              id="unit-toggle-f"
              onClick={() => unit !== 'F' && onToggleUnit()}
              className={`px-3 py-2 rounded-xl text-xs font-bold transition-all duration-200 ${
                unit === 'F'
                  ? 'bg-sky-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              °F
            </button>
          </div>
        </div>
      </div>

      {/* Popular Cities Quick Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar text-xs">
        <span className="text-slate-400 flex items-center gap-1 font-medium whitespace-nowrap text-[11px] uppercase tracking-wider">
          <Sparkles className="w-3 h-3 text-sky-400" /> Popular:
        </span>
        <div className="flex items-center gap-1.5">
          {POPULAR_CITIES.map((city) => {
            const isSelected = selectedLocation?.name.toLowerCase() === city.name.toLowerCase();
            return (
              <button
                key={city.name}
                type="button"
                id={`city-chip-${city.name.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => {
                  setQuery(`${city.name}, ${city.country}`);
                  onSelectLocation(city);
                }}
                className={`px-2.5 py-1 rounded-xl text-xs whitespace-nowrap border transition-all duration-150 ${
                  isSelected
                    ? 'bg-sky-500/20 text-sky-300 border-sky-500/50 font-semibold'
                    : 'bg-slate-900/50 text-slate-300 border-slate-800 hover:border-slate-700 hover:bg-slate-800/60'
                }`}
              >
                {city.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
