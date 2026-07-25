import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  BarChart,
  Bar,
} from 'recharts';
import { Thermometer, CloudRain, Wind, Calendar, Clock } from 'lucide-react';
import { DailyForecast, HourlyForecast, TemperatureUnit } from '../types';
import {
  celsiusToFahrenheit,
  formatDayNameShort,
  formatHourShort,
  getWeatherCondition,
} from '../utils/weatherUtils';

interface WeatherChartsProps {
  daily: DailyForecast;
  hourly: HourlyForecast;
  unit: TemperatureUnit;
  selectedDayIndex: number;
  onSelectDayIndex: (index: number) => void;
}

type ChartMode = '7day-temp' | '24h-temp' | '24h-precip' | '24h-wind';

export const WeatherCharts: React.FC<WeatherChartsProps> = ({
  daily,
  hourly,
  unit,
  selectedDayIndex,
  onSelectDayIndex,
}) => {
  const [chartMode, setChartMode] = useState<ChartMode>('7day-temp');

  // Convert Daily Data for Recharts
  const dailyChartData = daily.time.map((timeStr, idx) => {
    const rawMax = daily.temperature_2m_max[idx];
    const rawMin = daily.temperature_2m_min[idx];
    const rawApparent = daily.apparent_temperature_max[idx];

    const max = unit === 'F' ? celsiusToFahrenheit(rawMax) : rawMax;
    const min = unit === 'F' ? celsiusToFahrenheit(rawMin) : rawMin;
    const apparent = unit === 'F' ? celsiusToFahrenheit(rawApparent) : rawApparent;
    const condition = getWeatherCondition(daily.weathercode[idx]);

    return {
      index: idx,
      dateStr: timeStr,
      dayName: formatDayNameShort(timeStr),
      MaxTemp: Math.round(max),
      MinTemp: Math.round(min),
      ApparentTemp: Math.round(apparent),
      PrecipProb: daily.precipitation_probability_max[idx] ?? 0,
      PrecipSum: daily.precipitation_sum[idx] ?? 0,
      WindMax: daily.wind_speed_10m_max[idx] ?? 0,
      conditionLabel: condition.label,
    };
  });

  // Convert Hourly Data (First 24 Hours) for Recharts
  const hourlyChartData = hourly.time.slice(0, 24).map((timeStr, idx) => {
    const rawTemp = hourly.temperature_2m[idx];
    const rawApparent = hourly.apparent_temperature[idx];
    const temp = unit === 'F' ? celsiusToFahrenheit(rawTemp) : rawTemp;
    const apparent = unit === 'F' ? celsiusToFahrenheit(rawApparent) : rawApparent;
    const wind = hourly.wind_speed_10m[idx] ?? 0;
    const precipProb = hourly.precipitation_probability[idx] ?? 0;

    return {
      hourLabel: formatHourShort(timeStr),
      Temp: Math.round(temp),
      FeelsLike: Math.round(apparent),
      PrecipProb: precipProb,
      WindSpeed: Math.round(unit === 'F' ? wind * 0.621371 : wind),
    };
  });

  // Custom Tooltip for 7-Day Chart
  const CustomDailyTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900/95 border border-slate-700/90 rounded-2xl p-3.5 shadow-2xl backdrop-blur-xl text-xs space-y-1.5 min-w-[170px]">
          <div className="font-bold text-slate-100 flex items-center justify-between">
            <span>{data.dayName}</span>
            <span className="text-sky-400 font-medium">{data.conditionLabel}</span>
          </div>
          <div className="text-amber-400 flex items-center justify-between">
            <span>Max High:</span>
            <span className="font-bold">{data.MaxTemp}°{unit}</span>
          </div>
          <div className="text-sky-300 flex items-center justify-between">
            <span>Min Low:</span>
            <span className="font-bold">{data.MinTemp}°{unit}</span>
          </div>
          <div className="text-indigo-300 flex items-center justify-between">
            <span>Feels Like:</span>
            <span className="font-bold">{data.ApparentTemp}°{unit}</span>
          </div>
          <div className="text-blue-400 flex items-center justify-between border-t border-slate-800 pt-1">
            <span>Rain Chance:</span>
            <span className="font-bold">{data.PrecipProb}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  // Custom Tooltip for Hourly Chart
  const CustomHourlyTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900/95 border border-slate-700/90 rounded-2xl p-3 shadow-2xl backdrop-blur-xl text-xs space-y-1 min-w-[140px]">
          <div className="font-bold text-slate-100 border-b border-slate-800 pb-1 mb-1">{data.hourLabel}</div>
          <div className="text-amber-400 flex justify-between">
            <span>Temp:</span>
            <span className="font-bold">{data.Temp}°{unit}</span>
          </div>
          <div className="text-sky-300 flex justify-between">
            <span>Feels:</span>
            <span className="font-bold">{data.FeelsLike}°{unit}</span>
          </div>
          <div className="text-blue-400 flex justify-between">
            <span>Precip:</span>
            <span className="font-bold">{data.PrecipProb}%</span>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-slate-900/70 border border-slate-800 rounded-3xl p-5 sm:p-7 backdrop-blur-xl shadow-xl space-y-5">
      {/* Chart Header & View Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-xl font-extrabold text-slate-100 flex items-center gap-2">
            Interactive Forecast Visualizer
          </h2>
          <p className="text-xs text-slate-400">
            Click any day on the graph or cards to inspect daily intelligence
          </p>
        </div>

        {/* View Mode Buttons */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar bg-slate-950/60 p-1.5 border border-slate-800 rounded-2xl">
          <button
            type="button"
            id="chart-mode-7day"
            onClick={() => setChartMode('7day-temp')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap ${
              chartMode === '7day-temp'
                ? 'bg-sky-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Calendar className="w-3.5 h-3.5" /> 7-Day Trend
          </button>

          <button
            type="button"
            id="chart-mode-24h-temp"
            onClick={() => setChartMode('24h-temp')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap ${
              chartMode === '24h-temp'
                ? 'bg-amber-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Clock className="w-3.5 h-3.5" /> 24h Hourly Temp
          </button>

          <button
            type="button"
            id="chart-mode-24h-precip"
            onClick={() => setChartMode('24h-precip')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap ${
              chartMode === '24h-precip'
                ? 'bg-blue-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <CloudRain className="w-3.5 h-3.5" /> 24h Rain Chance
          </button>

          <button
            type="button"
            id="chart-mode-24h-wind"
            onClick={() => setChartMode('24h-wind')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-200 flex items-center gap-1.5 whitespace-nowrap ${
              chartMode === '24h-wind'
                ? 'bg-teal-500 text-slate-950 shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Wind className="w-3.5 h-3.5" /> 24h Wind
          </button>
        </div>
      </div>

      {/* Chart Canvas Area */}
      <div className="w-full h-72 sm:h-80 pt-2">
        {chartMode === '7day-temp' && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={dailyChartData}
              onClick={(e: any) => {
                if (e && e.activeTooltipIndex !== undefined) {
                  onSelectDayIndex(e.activeTooltipIndex);
                }
              }}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="gradMaxTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="gradMinTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#38bdf8" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="dayName" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 12 }} />
              <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} unit={`°${unit}`} />
              <Tooltip content={<CustomDailyTooltip />} />
              <Area
                type="monotone"
                dataKey="MaxTemp"
                name="Max Temp"
                stroke="#f59e0b"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#gradMaxTemp)"
                activeDot={{ r: 7, stroke: '#fbbf24', strokeWidth: 2, fill: '#0f172a' }}
              />
              <Area
                type="monotone"
                dataKey="MinTemp"
                name="Min Temp"
                stroke="#38bdf8"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#gradMinTemp)"
                activeDot={{ r: 6, stroke: '#38bdf8', strokeWidth: 2, fill: '#0f172a' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {chartMode === '24h-temp' && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradHourlyTemp" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#fbbf24" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="hourLabel" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} unit={`°${unit}`} />
              <Tooltip content={<CustomHourlyTooltip />} />
              <Area
                type="monotone"
                dataKey="Temp"
                stroke="#fbbf24"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#gradHourlyTemp)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}

        {chartMode === '24h-precip' && (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={hourlyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="hourLabel" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} unit="%" domain={[0, 100]} />
              <Tooltip content={<CustomHourlyTooltip />} />
              <Bar dataKey="PrecipProb" fill="#3b82f6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        )}

        {chartMode === '24h-wind' && (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={hourlyChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="gradWind" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.4} />
              <XAxis dataKey="hourLabel" stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <YAxis stroke="#94a3b8" tick={{ fill: '#94a3b8', fontSize: 11 }} unit={unit === 'F' ? ' mph' : ' km/h'} />
              <Tooltip content={<CustomHourlyTooltip />} />
              <Area
                type="monotone"
                dataKey="WindSpeed"
                stroke="#14b8a6"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#gradWind)"
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>

      {/* Selected Day Indicator Bar */}
      <div className="flex items-center justify-between text-xs text-slate-400 bg-slate-950/40 p-3 rounded-2xl border border-slate-800/80">
        <span className="flex items-center gap-1.5">
          <Thermometer className="w-4 h-4 text-amber-400" />
          Active selected day:{' '}
          <strong className="text-sky-300 font-bold">
            {formatDayNameShort(daily.time[selectedDayIndex])} ({daily.time[selectedDayIndex]})
          </strong>
        </span>
        <span className="text-[11px] text-slate-500 hidden sm:inline">
          Highlighting day {selectedDayIndex + 1} of 7
        </span>
      </div>
    </div>
  );
};
