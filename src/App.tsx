import React, { useState, useEffect, useCallback } from 'react';
import { Cloud, Sparkles, RefreshCw, Layers } from 'lucide-react';
import { LocationItem, ForecastResponse, TemperatureUnit } from './types';
import { fetchForecast, POPULAR_CITIES } from './services/weatherApi';
import { SearchBar } from './components/SearchBar';
import { CurrentWeatherCard } from './components/CurrentWeatherCard';
import { DailyRecommendations } from './components/DailyRecommendations';
import { WeatherCharts } from './components/WeatherCharts';
import { WeeklyForecast } from './components/WeeklyForecast';
import { HourlyTimeline } from './components/HourlyTimeline';
import { ErrorMessage } from './components/ErrorMessage';
import { FavoritesDrawer } from './components/FavoritesDrawer';

const LOCAL_STORAGE_FAVORITES = 'weather_intel_favorites';
const LOCAL_STORAGE_UNIT = 'weather_intel_unit';

export default function App() {
  // Default Initial Location: London
  const [location, setLocation] = useState<LocationItem>(POPULAR_CITIES[0]);
  const [forecast, setForecast] = useState<ForecastResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  // Unit State ('C' or 'F')
  const [unit, setUnit] = useState<TemperatureUnit>(() => {
    const savedUnit = localStorage.getItem(LOCAL_STORAGE_UNIT);
    return (savedUnit as TemperatureUnit) || 'C';
  });

  // Favorites List
  const [favorites, setFavorites] = useState<LocationItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_FAVORITES);
      return saved ? JSON.parse(saved) : [POPULAR_CITIES[0], POPULAR_CITIES[1], POPULAR_CITIES[2]];
    } catch {
      return [POPULAR_CITIES[0], POPULAR_CITIES[1], POPULAR_CITIES[2]];
    }
  });

  const [isFavoritesOpen, setIsFavoritesOpen] = useState(false);

  // Save Unit to localStorage
  const handleToggleUnit = () => {
    const nextUnit = unit === 'C' ? 'F' : 'C';
    setUnit(nextUnit);
    localStorage.setItem(LOCAL_STORAGE_UNIT, nextUnit);
  };

  // Toggle Favorite
  const isFavorite = favorites.some(
    (item) => item.name.toLowerCase() === location.name.toLowerCase()
  );

  const handleToggleFavorite = () => {
    let updated: LocationItem[];
    if (isFavorite) {
      updated = favorites.filter(
        (item) => item.name.toLowerCase() !== location.name.toLowerCase()
      );
    } else {
      updated = [...favorites, location];
    }
    setFavorites(updated);
    localStorage.setItem(LOCAL_STORAGE_FAVORITES, JSON.stringify(updated));
  };

  const handleRemoveFavoriteByName = (cityName: string) => {
    const updated = favorites.filter(
      (item) => item.name.toLowerCase() !== cityName.toLowerCase()
    );
    setFavorites(updated);
    localStorage.setItem(LOCAL_STORAGE_FAVORITES, JSON.stringify(updated));
  };

  // Fetch Weather Forecast
  const loadWeather = useCallback(async (targetLocation: LocationItem) => {
    setIsLoading(true);
    setErrorMessage(null);
    setSelectedDayIndex(0); // Reset to today on location change

    try {
      const data = await fetchForecast(
        targetLocation.latitude,
        targetLocation.longitude,
        targetLocation.timezone || 'auto'
      );
      setForecast(data);
    } catch (err: any) {
      console.error('Weather load error:', err);
      setForecast(null);
      setErrorMessage(
        err.message || `Unable to fetch weather forecast for ${targetLocation.name}. Please check city name or network connection.`
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial load
  useEffect(() => {
    loadWeather(location);
  }, [location, loadWeather]);

  const handleSelectLocation = (newLoc: LocationItem) => {
    setLocation(newLoc);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-sky-500 selection:text-slate-950 pb-12 transition-colors duration-300">
      {/* Dynamic Background Backdrop Overlay */}
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-sky-900/20 via-slate-950 to-slate-950 z-0" />

      {/* Main Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Navigation / Header Brand */}
        <header className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div className="flex items-center gap-3.5">
            <div className="p-3 rounded-2xl bg-gradient-to-tr from-indigo-500 via-sky-500 to-amber-400 text-slate-950 shadow-xl shadow-indigo-500/20">
              <Cloud className="w-7 h-7 fill-slate-950" />
            </div>
            <div>
              <div className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">
                Precision Climate Analytics
              </div>
              <div className="flex items-center gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-50 uppercase">
                  Weather Intelligence
                </h1>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  Live
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-slate-300 bg-slate-900/90 px-4 py-2 rounded-2xl border border-slate-800 shadow-md">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Open-Meteo High Precision Forecasts</span>
          </div>
        </header>

        {/* Search Bar Section */}
        <section className="w-full">
          <SearchBar
            onSelectLocation={handleSelectLocation}
            selectedLocation={location}
            unit={unit}
            onToggleUnit={handleToggleUnit}
            favoritesCount={favorites.length}
            onOpenFavorites={() => setIsFavoritesOpen(true)}
            onError={(msg) => setErrorMessage(msg)}
            isLoadingForecast={isLoading}
          />
        </section>

        {/* Error Message Display */}
        {errorMessage ? (
          <ErrorMessage
            message={errorMessage}
            onRetry={() => loadWeather(location)}
            onSelectPopularCity={(city) => {
              setLocation(city);
              loadWeather(city);
            }}
          />
        ) : isLoading ? (
          /* Skeleton Loader */
          <div className="space-y-6 animate-pulse">
            <div className="h-80 rounded-3xl bg-slate-900/70 border border-slate-800" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-64 rounded-3xl bg-slate-900/70 border border-slate-800" />
              <div className="h-64 rounded-3xl bg-slate-900/70 border border-slate-800" />
            </div>
          </div>
        ) : forecast ? (
          /* Main Dashboard */
          <main className="space-y-6 animate-in fade-in duration-300">
            {/* Current Weather Hero */}
            <CurrentWeatherCard
              location={location}
              forecast={forecast}
              unit={unit}
              isFavorite={isFavorite}
              onToggleFavorite={handleToggleFavorite}
            />

            {/* Daily Intelligence & Recommendations */}
            <DailyRecommendations
              dayIndex={selectedDayIndex}
              daily={forecast.daily}
              current={forecast.current_weather}
              unit={unit}
              selectedDateStr={forecast.daily.time[selectedDayIndex]}
            />

            {/* Interactive Charts: 7-Day & 24h Trends */}
            <WeatherCharts
              daily={forecast.daily}
              hourly={forecast.hourly}
              unit={unit}
              selectedDayIndex={selectedDayIndex}
              onSelectDayIndex={(idx) => setSelectedDayIndex(idx)}
            />

            {/* 7-Day Forecast Grid & 24-Hour Timeline */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7">
                <WeeklyForecast
                  daily={forecast.daily}
                  unit={unit}
                  selectedDayIndex={selectedDayIndex}
                  onSelectDayIndex={(idx) => setSelectedDayIndex(idx)}
                />
              </div>

              <div className="lg:col-span-5">
                <HourlyTimeline hourly={forecast.hourly} unit={unit} />
              </div>
            </div>
          </main>
        ) : null}

        {/* Saved Favorites Drawer */}
        <FavoritesDrawer
          isOpen={isFavoritesOpen}
          onClose={() => setIsFavoritesOpen(false)}
          favorites={favorites}
          onSelectFavorite={(fav) => setLocation(fav)}
          onRemoveFavorite={handleRemoveFavoriteByName}
        />

        {/* Footer */}
        <footer className="pt-8 border-t border-slate-800/80 text-center text-xs text-slate-500 space-y-2">
          <p>
            Weather Intelligence App • Data provided by{' '}
            <a
              href="https://open-meteo.com/"
              target="_blank"
              rel="noreferrer"
              className="text-sky-400 underline hover:text-sky-300"
            >
              Open-Meteo
            </a>{' '}
            Geocoding & Forecast APIs.
          </p>
        </footer>
      </div>
    </div>
  );
}
