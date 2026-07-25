import React from 'react';
import { Clock, CloudRain, Wind } from 'lucide-react';
import { HourlyForecast, TemperatureUnit } from '../types';
import {
  getWeatherCondition,
  formatTemp,
  formatHourShort,
  formatSpeed,
} from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';

interface HourlyTimelineProps {
  hourly: HourlyForecast;
  unit: TemperatureUnit;
}

export const HourlyTimeline: React.FC<HourlyTimelineProps> = ({ hourly, unit }) => {
  // Display next 24 hours
  const hoursSlice = hourly.time.slice(0, 24);

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-5 sm:p-7 backdrop-blur-xl shadow-xl">
      <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-slate-800">
        <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
          <Clock className="w-5 h-5" />
        </div>
        <div>
          <h2 className="text-xl font-extrabold text-slate-100">Hourly Forecast</h2>
          <p className="text-xs text-slate-400">Conditions expected over the next 24 hours</p>
        </div>
      </div>

      <div className="flex items-center gap-3 overflow-x-auto pb-3 pt-1 no-scrollbar scroll-smooth">
        {hoursSlice.map((timeStr, idx) => {
          const rawTemp = hourly.temperature_2m[idx];
          const code = hourly.weathercode[idx];
          const condition = getWeatherCondition(code);
          const precipProb = hourly.precipitation_probability[idx] ?? 0;
          const wind = hourly.wind_speed_10m[idx] ?? 0;
          const label = formatHourShort(timeStr);
          const isNow = label === 'Now';

          return (
            <div
              key={timeStr}
              className={`flex-shrink-0 w-24 p-3.5 rounded-2xl border text-center flex flex-col items-center justify-between gap-2.5 transition-all duration-200 ${
                isNow
                  ? 'bg-sky-950/70 border-sky-500/70 shadow-lg ring-1 ring-sky-500/30'
                  : 'bg-slate-950/50 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/60'
              }`}
            >
              <span className={`text-xs font-bold ${isNow ? 'text-sky-300' : 'text-slate-300'}`}>
                {label}
              </span>

              <div className="p-2 rounded-xl bg-slate-900 text-sky-400">
                <WeatherIcon name={condition.icon} className="w-6 h-6" />
              </div>

              <span className="text-base font-extrabold text-slate-100">
                {formatTemp(rawTemp, unit)}
              </span>

              <div className="w-full space-y-1 pt-1 border-t border-slate-800/80">
                <div className="flex items-center justify-center gap-1 text-[11px] text-sky-400 font-semibold">
                  <CloudRain className="w-3 h-3 text-sky-400" />
                  <span>{precipProb}%</span>
                </div>
                <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400">
                  <Wind className="w-2.5 h-2.5 text-teal-400" />
                  <span>{formatSpeed(wind, unit)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
