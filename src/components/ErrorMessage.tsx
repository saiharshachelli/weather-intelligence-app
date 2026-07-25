import React from 'react';
import { AlertTriangle, Search, RefreshCw, MapPin, Sparkles } from 'lucide-react';
import { POPULAR_CITIES } from '../services/weatherApi';
import { LocationItem } from '../types';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  onSelectPopularCity?: (location: LocationItem) => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  message,
  onRetry,
  onSelectPopularCity,
}) => {
  const isNotFound = message.toLowerCase().includes('not found') || message.toLowerCase().includes('city');

  return (
    <div className="w-full max-w-3xl mx-auto my-6 p-6 sm:p-8 rounded-3xl bg-slate-900/90 border border-amber-500/30 shadow-2xl backdrop-blur-2xl text-center space-y-5 animate-in fade-in duration-300">
      <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
        {isNotFound ? <Search className="w-8 h-8 text-amber-400" /> : <AlertTriangle className="w-8 h-8 text-amber-400" />}
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-black text-slate-100 tracking-tight">
          {isNotFound ? 'City Not Found' : 'Weather Service Notice'}
        </h2>
        <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
          {message}
        </p>
      </div>

      <div className="bg-slate-950/60 rounded-2xl p-4 border border-slate-800 text-xs text-slate-400 text-left max-w-lg mx-auto space-y-1.5">
        <div className="font-bold text-slate-200 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-sky-400" /> Suggestions:
        </div>
        <ul className="list-disc list-inside space-y-1 pl-1">
          <li>Check spelling (e.g. "San Francisco" instead of "SanFran").</li>
          <li>Search with state or country name (e.g. "Paris, France").</li>
          <li>Select from popular cities below or use current device location.</li>
        </ul>
      </div>

      {/* Action Buttons & Popular City Shortcuts */}
      <div className="space-y-4 pt-2">
        {onRetry && (
          <button
            type="button"
            id="error-retry-btn"
            onClick={onRetry}
            className="px-5 py-2.5 bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all duration-200 inline-flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" /> Try Again
          </button>
        )}

        {onSelectPopularCity && (
          <div className="pt-2 border-t border-slate-800">
            <span className="text-xs text-slate-400 font-medium block mb-2">
              Or pick a featured location:
            </span>
            <div className="flex flex-wrap justify-center gap-2">
              {POPULAR_CITIES.slice(0, 5).map((city) => (
                <button
                  key={city.name}
                  type="button"
                  id={`error-chip-${city.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => onSelectPopularCity(city)}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-semibold border border-slate-700 transition-colors flex items-center gap-1"
                >
                  <MapPin className="w-3 h-3 text-sky-400" /> {city.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
