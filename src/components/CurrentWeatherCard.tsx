import React from 'react';
import {
  MapPin,
  Star,
  Wind,
  Droplets,
  Sun,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  CloudRain,
  Compass,
  ArrowUpRight,
} from 'lucide-react';
import { ForecastResponse, LocationItem, TemperatureUnit } from '../types';
import {
  getWeatherCondition,
  formatTemp,
  formatSpeed,
  formatPrecipitation,
  formatTime24To12,
} from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface CurrentWeatherCardProps {
  location: LocationItem;
  forecast: ForecastResponse;
  unit: TemperatureUnit;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export const CurrentWeatherCard: React.FC<CurrentWeatherCardProps> = ({
  location,
  forecast,
  unit,
  isFavorite,
  onToggleFavorite,
}) => {
  const current = forecast.current_weather;
  const condition = getWeatherCondition(current.weathercode);
  const dailyToday = {
    tempMax: forecast.daily.temperature_2m_max[0],
    tempMin: forecast.daily.temperature_2m_min[0],
    apparentMax: forecast.daily.apparent_temperature_max[0],
    apparentMin: forecast.daily.apparent_temperature_min[0],
    sunrise: forecast.daily.sunrise[0],
    sunset: forecast.daily.sunset[0],
    uvMax: forecast.daily.uv_index_max[0],
    precipSum: forecast.daily.precipitation_sum[0],
    precipProb: forecast.daily.precipitation_probability_max[0],
  };

  const hourlyNow = forecast.hourly;
  const currentHumidity = hourlyNow.relative_humidity_2m?.[0] ?? 60;
  const currentApparent = hourlyNow.apparent_temperature?.[0] ?? current.temperature;
  const currentVisibility = (hourlyNow.visibility?.[0] ?? 10000) / 1000; // convert to km
  const currentPressure = hourlyNow.surface_pressure?.[0] ?? 1013;

  // Format Cardinal Wind Direction
  const getWindDirection = (deg: number): string => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return directions[Math.round(deg / 45) % 8];
  };

  // Humidity status
  const getHumidityComfort = (humidity: number): string => {
    if (humidity < 30) return 'Dry';
    if (humidity <= 60) return 'Comfortable';
    if (humidity <= 80) return 'Humid';
    return 'Very Humid';
  };

  // UV Status
  const getUvLevel = (uv: number): { text: string; color: string } => {
    if (uv <= 2) return { text: 'Low', color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' };
    if (uv <= 5) return { text: 'Moderate', color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' };
    if (uv <= 7) return { text: 'High', color: 'text-orange-400 bg-orange-500/10 border-orange-500/20' };
    if (uv <= 10) return { text: 'Very High', color: 'text-red-400 bg-red-500/10 border-red-500/20' };
    return { text: 'Extreme', color: 'text-purple-400 bg-purple-500/10 border-purple-500/20' };
  };

  const uvInfo = getUvLevel(dailyToday.uvMax);

  // Time formatting for current location timezone
  const formattedDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className={`relative overflow-hidden rounded-3xl border border-slate-700/60 bg-gradient-to-br ${condition.themeGradient} p-6 sm:p-8 backdrop-blur-2xl shadow-2xl transition-all duration-300`}>
      {/* Decorative Glow */}
      <div className="absolute -top-24 -right-24 w-72 h-72 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header: Location & Favorite Toggle */}
      <div className="flex items-start justify-between gap-4 mb-6 relative z-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-xl bg-sky-500/20 text-sky-400">
              <MapPin className="w-5 h-5" />
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              {location.name}
            </h1>
          </div>
          <p className="text-sm text-slate-400 mt-1 pl-8">
            {[location.admin1, location.country].filter(Boolean).join(', ')} •{' '}
            <span className="text-slate-300 font-medium">{formattedDate}</span>
          </p>
        </div>

        <button
          type="button"
          id="toggle-favorite-star-btn"
          onClick={onToggleFavorite}
          className={`p-3 rounded-2xl border transition-all duration-200 flex items-center gap-2 text-xs font-semibold ${
            isFavorite
              ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 shadow-md'
              : 'bg-slate-900/60 border-slate-700/60 text-slate-400 hover:text-amber-400 hover:border-amber-500/30'
          }`}
          title={isFavorite ? 'Remove from favorites' : 'Save to favorites'}
        >
          <Star className={`w-5 h-5 ${isFavorite ? 'fill-amber-400 text-amber-400' : ''}`} />
          <span className="hidden sm:inline">{isFavorite ? 'Saved' : 'Save'}</span>
        </button>
      </div>

      {/* Main Temperature Hero Display */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-8 relative z-10">
        <div className="lg:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="p-4 rounded-3xl bg-slate-900/40 border border-slate-700/40 backdrop-blur-md shadow-inner flex items-center justify-center">
            <WeatherIcon name={condition.icon} className={`w-20 h-20 ${condition.accentColor} animate-pulse`} />
          </div>

          <div>
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
              <span className="text-7xl sm:text-8xl md:text-9xl font-black text-slate-50 tracking-tighter italic leading-none drop-shadow-md">
                {formatTemp(current.temperature, unit)}
              </span>
              <div className="text-slate-400 text-sm font-medium">
                Feels like{' '}
                <span className="text-indigo-300 font-extrabold text-base">
                  {formatTemp(currentApparent, unit)}
                </span>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-2.5">
              <span className={`px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider border bg-slate-900/80 ${condition.accentColor} border-slate-700 shadow-sm`}>
                {condition.label}
              </span>
              <span className="text-xs text-slate-300 font-bold tracking-tight">
                High: <strong className="text-amber-400">{formatTemp(dailyToday.tempMax, unit)}</strong> • Low:{' '}
                <strong className="text-sky-400">{formatTemp(dailyToday.tempMin, unit)}</strong>
              </span>
            </div>

            <p className="text-xs text-slate-300 mt-2.5 max-w-md font-medium leading-relaxed">
              {condition.description}
            </p>
          </div>
        </div>

        {/* Sunrise & Sunset Visual Bar */}
        <div className="lg:col-span-5 bg-slate-900/50 border border-slate-800 rounded-2xl p-4 sm:p-5 backdrop-blur-xl">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300 mb-3">
            <span className="flex items-center gap-1.5 text-amber-400">
              <Sunrise className="w-4 h-4" /> Sunrise: {formatTime24To12(dailyToday.sunrise)}
            </span>
            <span className="flex items-center gap-1.5 text-indigo-400">
              <Sunset className="w-4 h-4" /> Sunset: {formatTime24To12(dailyToday.sunset)}
            </span>
          </div>

          <div className="w-full bg-slate-800/80 rounded-full h-2 overflow-hidden p-0.5 relative">
            <div className="bg-gradient-to-r from-amber-400 via-sky-400 to-indigo-500 h-full rounded-full w-2/3" />
          </div>
          <div className="flex justify-between text-[11px] text-slate-400 mt-2">
            <span>Precipitation: <strong className="text-sky-300">{dailyToday.precipProb}%</strong> ({formatPrecipitation(dailyToday.precipSum, unit)})</span>
            <span>Daylight cycle</span>
          </div>
        </div>
      </div>

      {/* 6 Key Weather Metrics Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 relative z-10">
        {/* Metric 1: Humidity */}
        <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Humidity</span>
            <Droplets className="w-4 h-4 text-sky-400" />
          </div>
          <div className="text-xl font-bold text-slate-100">{currentHumidity}%</div>
          <div className="text-[11px] text-sky-300 mt-1">{getHumidityComfort(currentHumidity)}</div>
        </div>

        {/* Metric 2: Wind Speed & Direction */}
        <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Wind</span>
            <Wind className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-xl font-bold text-slate-100">{formatSpeed(current.windspeed, unit)}</div>
          <div className="text-[11px] text-teal-300 mt-1 flex items-center gap-1">
            <Compass className="w-3 h-3" /> {getWindDirection(current.winddirection)} ({current.winddirection}°)
          </div>
        </div>

        {/* Metric 3: UV Index */}
        <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider">UV Index</span>
            <Sun className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-xl font-bold text-slate-100">{dailyToday.uvMax.toFixed(1)}</div>
          <div className={`inline-block px-1.5 py-0.5 rounded text-[10px] font-semibold border mt-1 ${uvInfo.color}`}>
            {uvInfo.text}
          </div>
        </div>

        {/* Metric 4: Rain Chance */}
        <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Precip Chance</span>
            <CloudRain className="w-4 h-4 text-blue-400" />
          </div>
          <div className="text-xl font-bold text-slate-100">{dailyToday.precipProb}%</div>
          <div className="text-[11px] text-blue-300 mt-1">{formatPrecipitation(dailyToday.precipSum, unit)} total</div>
        </div>

        {/* Metric 5: Pressure */}
        <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Pressure</span>
            <Gauge className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-xl font-bold text-slate-100">{Math.round(currentPressure)} <span className="text-xs text-slate-400">hPa</span></div>
          <div className="text-[11px] text-indigo-300 mt-1">Barometric</div>
        </div>

        {/* Metric 6: Visibility */}
        <div className="p-3.5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-slate-700 transition-colors">
          <div className="flex items-center justify-between text-slate-400 mb-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider">Visibility</span>
            <Eye className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-xl font-bold text-slate-100">{currentVisibility.toFixed(1)} <span className="text-xs text-slate-400">km</span></div>
          <div className="text-[11px] text-purple-300 mt-1">Clear Horizon</div>
        </div>
      </div>
    </div>
  );
};
