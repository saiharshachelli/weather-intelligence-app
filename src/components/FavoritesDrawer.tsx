import React from 'react';
import { Star, X, MapPin, Trash2, ArrowRight } from 'lucide-react';
import { LocationItem } from '../types';

interface FavoritesDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  favorites: LocationItem[];
  onSelectFavorite: (location: LocationItem) => void;
  onRemoveFavorite: (locationName: string) => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  onClose,
  favorites,
  onSelectFavorite,
  onRemoveFavorite,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="w-full max-w-md bg-slate-900 border border-slate-700/80 rounded-3xl p-6 shadow-2xl relative space-y-5 max-h-[85vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
              <Star className="w-5 h-5 fill-amber-400/30" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-100">Saved Favorites</h2>
              <p className="text-xs text-slate-400">Quick access to your preferred cities</p>
            </div>
          </div>

          <button
            type="button"
            id="close-favorites-drawer-btn"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-100 hover:bg-slate-800 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Favorites List */}
        <div className="overflow-y-auto flex-1 space-y-2.5 pr-1">
          {favorites.length > 0 ? (
            favorites.map((city) => (
              <div
                key={`${city.name}-${city.latitude}`}
                className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-colors flex items-center justify-between gap-3 group"
              >
                <button
                  type="button"
                  id={`select-favorite-${city.name.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => {
                    onSelectFavorite(city);
                    onClose();
                  }}
                  className="flex-1 flex items-center gap-3 text-left"
                >
                  <div className="p-2 rounded-xl bg-slate-900 text-sky-400 group-hover:bg-sky-500/20 transition-colors">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-100 group-hover:text-sky-300 transition-colors">
                      {city.name}
                    </div>
                    <div className="text-xs text-slate-400">
                      {[city.admin1, city.country].filter(Boolean).join(', ')}
                    </div>
                  </div>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    id={`select-favorite-arrow-${city.name.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => {
                      onSelectFavorite(city);
                      onClose();
                    }}
                    className="p-2 text-sky-400 hover:bg-sky-500/20 rounded-xl transition-colors"
                    title="View Weather"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    id={`remove-favorite-${city.name.toLowerCase().replace(/\s+/g, '-')}`}
                    onClick={() => onRemoveFavorite(city.name)}
                    className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-colors"
                    title="Remove from favorites"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-slate-400 space-y-2">
              <Star className="w-10 h-10 mx-auto text-slate-600 stroke-1" />
              <p className="text-sm font-medium text-slate-300">No favorite cities saved yet</p>
              <p className="text-xs text-slate-500">
                Click the star icon on any city card to save it for quick lookup.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
