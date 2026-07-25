import React from 'react';
import { Sparkles, CheckCircle2, AlertCircle, Info, Calendar } from 'lucide-react';
import { DailyForecast, CurrentWeather, TemperatureUnit } from '../types';
import { generateDailyRecommendations, formatDateLabel } from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface DailyRecommendationsProps {
  dayIndex: number;
  daily: DailyForecast;
  current?: CurrentWeather;
  unit: TemperatureUnit;
  selectedDateStr: string;
}

export const DailyRecommendations: React.FC<DailyRecommendationsProps> = ({
  dayIndex,
  daily,
  current,
  unit,
  selectedDateStr,
}) => {
  const recommendations = generateDailyRecommendations(dayIndex, daily, current, unit);
  const dayLabel = formatDateLabel(selectedDateStr);

  const getLevelBadge = (level: string) => {
    switch (level) {
      case 'urgent':
        return {
          bg: 'bg-red-500/15 border-red-500/30 text-red-300',
          icon: <AlertCircle className="w-4 h-4 text-red-400" />,
          label: 'Important',
        };
      case 'recommended':
        return {
          bg: 'bg-amber-500/15 border-amber-500/30 text-amber-300',
          icon: <CheckCircle2 className="w-4 h-4 text-amber-400" />,
          label: 'Recommended',
        };
      default:
        return {
          bg: 'bg-sky-500/15 border-sky-500/30 text-sky-300',
          icon: <Info className="w-4 h-4 text-sky-400" />,
          label: 'Smart Tip',
        };
    }
  };

  return (
    <div className="bg-gradient-to-br from-indigo-900/90 via-slate-900 to-slate-950 border border-indigo-500/30 rounded-3xl p-6 sm:p-8 backdrop-blur-xl shadow-2xl relative overflow-hidden">
      {/* Subtle Indigo Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-indigo-500/20 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-2xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 shadow-md">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-[0.25em] text-indigo-400">
              Personalized Planning
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-slate-50 tracking-tight flex items-center gap-2">
              Daily Intelligence Recommendations
            </h2>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-indigo-950/80 text-xs font-bold text-indigo-200 border border-indigo-500/30 self-start sm:self-auto shadow-sm">
          <Calendar className="w-3.5 h-3.5 text-indigo-400" />
          <span>{dayLabel}</span>
        </div>
      </div>

      {recommendations.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {recommendations.map((item) => {
            const levelStyle = getLevelBadge(item.level);
            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-slate-800 text-sky-400 group-hover:bg-sky-500/20 transition-colors">
                        <WeatherIcon name={item.icon} className="w-5 h-5 text-sky-300" />
                      </div>
                      <h3 className="text-base font-bold text-slate-100 group-hover:text-sky-300 transition-colors">
                        {item.title}
                      </h3>
                    </div>

                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${levelStyle.bg}`}>
                      {levelStyle.icon}
                      {levelStyle.label}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed pl-11">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="p-6 text-center text-slate-400 bg-slate-950/40 rounded-2xl border border-slate-800 text-sm">
          No special weather precautions needed for {dayLabel}. Conditions are calm and pleasant!
        </div>
      )}
    </div>
  );
};
