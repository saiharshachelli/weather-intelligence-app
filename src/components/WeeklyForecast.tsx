import React from 'react';
import { Calendar, CloudRain, ChevronRight } from 'lucide-react';
import { DailyForecast, TemperatureUnit } from '../types';
import {
  getWeatherCondition,
  formatTemp,
  formatDayNameShort,
  celsiusToFahrenheit,
} from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface WeeklyForecastProps {
  daily: DailyForecast;
  unit: TemperatureUnit;
  selectedDayIndex: number;
  onSelectDayIndex: (index: number) => void;
}

export const WeeklyForecast: React.FC<WeeklyForecastProps> = ({
  daily,
  unit,
  selectedDayIndex,
  onSelectDayIndex,
}) => {
  // Find global week minimum and maximum for the visual temperature range bar
  const weekMinRaw = Math.min(...daily.temperature_2m_min);
  const weekMaxRaw = Math.max(...daily.temperature_2m_max);

  const convertVal = (c: number) => (unit === 'F' ? celsiusToFahrenheit(c) : c);
  const weekMin = convertVal(weekMinRaw);
  const weekMax = convertVal(weekMaxRaw);
  const totalRange = Math.max(1, weekMax - weekMin);

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-5 sm:p-7 backdrop-blur-xl shadow-xl">
      <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-100">7-Day Weather Forecast</h2>
            <p className="text-xs text-slate-400">Select a day to inspect intelligence & planning</p>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {daily.time.map((timeStr, idx) => {
          const rawMin = daily.temperature_2m_min[idx];
          const rawMax = daily.temperature_2m_max[idx];
          const min = convertVal(rawMin);
          const max = convertVal(rawMax);
          const code = daily.weathercode[idx];
          const condition = getWeatherCondition(code);
          const precipProb = daily.precipitation_probability_max[idx] ?? 0;
          const isSelected = selectedDayIndex === idx;

          // Calculate percentage width and offset for visual temperature bar
          const leftPercent = Math.max(0, Math.min(100, ((min - weekMin) / totalRange) * 100));
          const widthPercent = Math.max(10, Math.min(100 - leftPercent, ((max - min) / totalRange) * 100));

          return (
            <button
              key={timeStr}
              type="button"
              id={`daily-card-${idx}`}
              onClick={() => onSelectDayIndex(idx)}
              className={`w-full p-3.5 sm:p-4 rounded-2xl border transition-all duration-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-left group ${
                isSelected
                  ? 'bg-sky-950/60 border-sky-500/60 shadow-lg ring-1 ring-sky-500/30'
                  : 'bg-slate-950/50 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
              }`}
            >
              {/* Left Section: Day Name & Date */}
              <div className="flex items-center gap-3 min-w-[150px]">
                <div className={`p-2 rounded-xl transition-colors ${isSelected ? 'bg-sky-500/20 text-sky-300' : 'bg-slate-800/80 text-slate-400 group-hover:text-sky-400'}`}>
                  <WeatherIcon name={condition.icon} className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-100 flex items-center gap-2">
                    {formatDayNameShort(timeStr)}
                    {idx === 0 && (
                      <span className="text-[10px] bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded-full font-semibold border border-sky-500/30">
                        Today
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-400 font-medium">
                    {condition.label}
                  </div>
                </div>
              </div>

              {/* Middle Section: Precipitation Chance */}
              <div className="flex items-center gap-2 min-w-[100px]">
                {precipProb > 15 ? (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-sky-400 bg-sky-950/80 border border-sky-800/60 px-2.5 py-1 rounded-full">
                    <CloudRain className="w-3.5 h-3.5" /> {precipProb}%
                  </span>
                ) : (
                  <span className="text-xs text-slate-500 pl-1 font-medium">Dry day</span>
                )}
              </div>

              {/* Right Section: Low Temp, Visual Range Bar, High Temp */}
              <div className="flex items-center gap-3 flex-1 max-w-xs w-full justify-end">
                <span className="text-xs font-bold text-slate-400 w-10 text-right">
                  {formatTemp(rawMin, unit)}
                </span>

                {/* Relative Temp Bar */}
                <div className="flex-1 bg-slate-800 h-2 rounded-full overflow-hidden relative min-w-[80px]">
                  <div
                    className="absolute h-full rounded-full bg-gradient-to-r from-sky-400 via-amber-400 to-orange-500"
                    style={{
                      left: `${leftPercent}%`,
                      width: `${widthPercent}%`,
                    }}
                  />
                </div>

                <span className="text-xs font-bold text-slate-100 w-10 text-left">
                  {formatTemp(rawMax, unit)}
                </span>

                <ChevronRight className={`w-4 h-4 transition-transform ${isSelected ? 'text-sky-400 translate-x-1' : 'text-slate-600 group-hover:text-slate-400'}`} />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
