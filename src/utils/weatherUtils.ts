import { WeatherCondition, Recommendation, DailyForecast, CurrentWeather, TemperatureUnit } from '../types';

/**
 * WMO Weather Interpretation Codes (WW)
 * https://open-meteo.com/en/docs
 */
export const WMO_WEATHER_MAP: Record<number, WeatherCondition> = {
  0: {
    code: 0,
    label: 'Clear Sky',
    description: 'Bright sunshine and completely clear skies.',
    category: 'clear',
    icon: 'Sun',
    themeGradient: 'from-amber-500/20 via-sky-500/10 to-blue-600/20',
    accentColor: 'text-amber-500',
  },
  1: {
    code: 1,
    label: 'Mainly Clear',
    description: 'Mostly sunny with faint, high scattered clouds.',
    category: 'clear',
    icon: 'SunDim',
    themeGradient: 'from-amber-400/20 via-sky-400/10 to-blue-500/20',
    accentColor: 'text-amber-400',
  },
  2: {
    code: 2,
    label: 'Partly Cloudy',
    description: 'Sun intermittently peeking through passing clouds.',
    category: 'cloudy',
    icon: 'CloudSun',
    themeGradient: 'from-sky-400/20 via-slate-400/10 to-indigo-500/20',
    accentColor: 'text-sky-400',
  },
  3: {
    code: 3,
    label: 'Overcast',
    description: 'Dense cloud cover blocking direct sunlight.',
    category: 'cloudy',
    icon: 'Cloud',
    themeGradient: 'from-slate-500/25 via-slate-600/15 to-zinc-700/25',
    accentColor: 'text-slate-400',
  },
  45: {
    code: 45,
    label: 'Foggy',
    description: 'Thick fog reducing outdoor atmospheric visibility.',
    category: 'fog',
    icon: 'CloudFog',
    themeGradient: 'from-slate-400/20 via-zinc-500/15 to-neutral-600/20',
    accentColor: 'text-zinc-400',
  },
  48: {
    code: 48,
    label: 'Depositing Rime Fog',
    description: 'Freezing fog forming frost crystals on surfaces.',
    category: 'fog',
    icon: 'CloudFog',
    themeGradient: 'from-cyan-500/20 via-slate-500/15 to-blue-700/20',
    accentColor: 'text-cyan-300',
  },
  51: {
    code: 51,
    label: 'Light Drizzle',
    description: 'Gentle, fine mist water droplets.',
    category: 'drizzle',
    icon: 'CloudDrizzle',
    themeGradient: 'from-teal-500/20 via-sky-600/15 to-blue-700/20',
    accentColor: 'text-teal-400',
  },
  53: {
    code: 53,
    label: 'Moderate Drizzle',
    description: 'Consistent light drizzle with high ambient humidity.',
    category: 'drizzle',
    icon: 'CloudDrizzle',
    themeGradient: 'from-cyan-600/20 via-sky-600/15 to-blue-700/20',
    accentColor: 'text-cyan-400',
  },
  55: {
    code: 55,
    label: 'Dense Drizzle',
    description: 'Heavy drizzle creating damp wet surfaces.',
    category: 'drizzle',
    icon: 'CloudDrizzle',
    themeGradient: 'from-sky-600/25 via-blue-600/20 to-slate-800/25',
    accentColor: 'text-sky-400',
  },
  56: {
    code: 56,
    label: 'Light Freezing Drizzle',
    description: 'Supercooled drizzle freezing on ground contact.',
    category: 'drizzle',
    icon: 'CloudSnow',
    themeGradient: 'from-cyan-400/25 via-blue-500/20 to-indigo-800/25',
    accentColor: 'text-cyan-300',
  },
  57: {
    code: 57,
    label: 'Dense Freezing Drizzle',
    description: 'Freezing drizzle forming slippery icy patches.',
    category: 'drizzle',
    icon: 'CloudSnow',
    themeGradient: 'from-cyan-500/30 via-indigo-600/25 to-slate-900/30',
    accentColor: 'text-cyan-200',
  },
  61: {
    code: 61,
    label: 'Slight Rain',
    description: 'Light rainfall showers.',
    category: 'rain',
    icon: 'CloudRain',
    themeGradient: 'from-blue-500/20 via-indigo-500/15 to-slate-700/20',
    accentColor: 'text-blue-400',
  },
  63: {
    code: 63,
    label: 'Moderate Rain',
    description: 'Steady rain accumulation outdoors.',
    category: 'rain',
    icon: 'CloudRain',
    themeGradient: 'from-blue-600/25 via-indigo-600/20 to-slate-800/25',
    accentColor: 'text-blue-400',
  },
  65: {
    code: 65,
    label: 'Heavy Rain',
    description: 'Pouring heavy rainfall with wet conditions.',
    category: 'rain',
    icon: 'CloudRainWind',
    themeGradient: 'from-indigo-600/30 via-blue-700/25 to-slate-900/30',
    accentColor: 'text-indigo-400',
  },
  66: {
    code: 66,
    label: 'Light Freezing Rain',
    description: 'Rain droplets turning into ice glaze on impact.',
    category: 'rain',
    icon: 'CloudRain',
    themeGradient: 'from-sky-500/25 via-indigo-600/20 to-slate-900/25',
    accentColor: 'text-sky-300',
  },
  67: {
    code: 67,
    label: 'Heavy Freezing Rain',
    description: 'Severe freezing rain creating hazardous ice layers.',
    category: 'rain',
    icon: 'CloudRainWind',
    themeGradient: 'from-sky-600/30 via-slate-700/25 to-indigo-950/35',
    accentColor: 'text-sky-200',
  },
  71: {
    code: 71,
    label: 'Slight Snow Fall',
    description: 'Light fluttering snowflakes.',
    category: 'snow',
    icon: 'Snowflake',
    themeGradient: 'from-sky-200/20 via-indigo-300/15 to-slate-700/20',
    accentColor: 'text-sky-200',
  },
  73: {
    code: 73,
    label: 'Moderate Snow Fall',
    description: 'Steady snow accumulation on paths and roofs.',
    category: 'snow',
    icon: 'Snowflake',
    themeGradient: 'from-indigo-200/25 via-sky-400/20 to-slate-800/25',
    accentColor: 'text-indigo-200',
  },
  75: {
    code: 75,
    label: 'Heavy Snow Fall',
    description: 'Dense snowfall with reduced visibility.',
    category: 'snow',
    icon: 'Snowflake',
    themeGradient: 'from-blue-300/30 via-slate-500/25 to-indigo-900/30',
    accentColor: 'text-blue-200',
  },
  77: {
    code: 77,
    label: 'Snow Grains',
    description: 'Very small white opaque ice grains.',
    category: 'snow',
    icon: 'Snowflake',
    themeGradient: 'from-slate-300/20 via-indigo-400/15 to-slate-800/20',
    accentColor: 'text-slate-200',
  },
  80: {
    code: 80,
    label: 'Slight Rain Showers',
    description: 'Passing brief rain showers with sunny breaks.',
    category: 'rain',
    icon: 'CloudRain',
    themeGradient: 'from-sky-500/20 via-blue-500/15 to-slate-700/20',
    accentColor: 'text-sky-400',
  },
  81: {
    code: 81,
    label: 'Moderate Rain Showers',
    description: 'Short bursts of moderate rain showers.',
    category: 'rain',
    icon: 'CloudRainWind',
    themeGradient: 'from-blue-600/25 via-sky-600/20 to-slate-800/25',
    accentColor: 'text-blue-400',
  },
  82: {
    code: 82,
    label: 'Violent Rain Showers',
    description: 'Sudden downpours with heavy gusty rain.',
    category: 'rain',
    icon: 'CloudRainWind',
    themeGradient: 'from-indigo-700/30 via-blue-800/25 to-slate-900/35',
    accentColor: 'text-indigo-400',
  },
  85: {
    code: 85,
    label: 'Slight Snow Showers',
    description: 'Intermittent brief snow flurries.',
    category: 'snow',
    icon: 'CloudSnow',
    themeGradient: 'from-sky-300/20 via-indigo-400/15 to-slate-800/20',
    accentColor: 'text-sky-300',
  },
  86: {
    code: 86,
    label: 'Heavy Snow Showers',
    description: 'Frequent heavy snow squalls.',
    category: 'snow',
    icon: 'CloudSnow',
    themeGradient: 'from-indigo-300/25 via-blue-600/20 to-slate-900/30',
    accentColor: 'text-indigo-200',
  },
  95: {
    code: 95,
    label: 'Thunderstorm',
    description: 'Thunderstorm activity with electrical discharge.',
    category: 'thunderstorm',
    icon: 'CloudLightning',
    themeGradient: 'from-amber-600/25 via-indigo-900/30 to-purple-950/35',
    accentColor: 'text-amber-400',
  },
  96: {
    code: 96,
    label: 'Thunderstorm & Slight Hail',
    description: 'Thunderstorm with small hail stones.',
    category: 'thunderstorm',
    icon: 'CloudLightning',
    themeGradient: 'from-orange-600/25 via-indigo-900/35 to-slate-950/40',
    accentColor: 'text-orange-400',
  },
  99: {
    code: 99,
    label: 'Thunderstorm & Heavy Hail',
    description: 'Severe thunderstorm with destructive heavy hail.',
    category: 'thunderstorm',
    icon: 'CloudLightning',
    themeGradient: 'from-red-600/30 via-purple-900/40 to-slate-950/50',
    accentColor: 'text-red-400',
  },
};

export function getWeatherCondition(code: number): WeatherCondition {
  return (
    WMO_WEATHER_MAP[code] || {
      code,
      label: 'Variable Weather',
      description: 'Mixed atmospheric conditions.',
      category: 'cloudy',
      icon: 'Cloud',
      themeGradient: 'from-slate-500/20 via-slate-600/15 to-zinc-800/20',
      accentColor: 'text-slate-300',
    }
  );
}

// Temperature Conversion
export function celsiusToFahrenheit(c: number): number {
  return (c * 9) / 5 + 32;
}

export function formatTemp(celsius: number, unit: TemperatureUnit): string {
  const value = unit === 'F' ? celsiusToFahrenheit(celsius) : celsius;
  return `${Math.round(value)}°${unit}`;
}

export function formatSpeed(kmh: number, unit: TemperatureUnit): string {
  if (unit === 'F') {
    // Convert km/h to mph
    const mph = kmh * 0.621371;
    return `${Math.round(mph)} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}

export function formatPrecipitation(mm: number, unit: TemperatureUnit): string {
  if (unit === 'F') {
    // mm to inches
    const inches = mm * 0.0393701;
    return `${inches.toFixed(2)} in`;
  }
  return `${mm.toFixed(1)} mm`;
}

// Date Formatters
export function formatDateLabel(dateStr: string): string {
  const date = new Date(dateStr + (dateStr.length === 10 ? 'T00:00:00' : ''));
  const today = new Date();
  
  if (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  ) {
    return 'Today';
  }

  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);
  if (
    date.getFullYear() === tomorrow.getFullYear() &&
    date.getMonth() === tomorrow.getMonth() &&
    date.getDate() === tomorrow.getDate()
  ) {
    return 'Tomorrow';
  }

  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
}

export function formatDayNameShort(dateStr: string): string {
  const date = new Date(dateStr + (dateStr.length === 10 ? 'T00:00:00' : ''));
  const today = new Date();
  if (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  ) {
    return 'Today';
  }
  return date.toLocaleDateString('en-US', { weekday: 'short' });
}

export function formatTime24To12(isoTimeStr: string): string {
  const date = new Date(isoTimeStr);
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
}

export function formatHourShort(isoTimeStr: string): string {
  const date = new Date(isoTimeStr);
  const now = new Date();
  if (date.getHours() === now.getHours() && date.getDate() === now.getDate()) {
    return 'Now';
  }
  return date.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
}

/**
 * Weather Intelligence Recommendations Engine
 * Generates tailored recommendations based on current condition, day forecast, UV index, wind speed, and precipitation.
 */
export function generateDailyRecommendations(
  dayIndex: number,
  daily: DailyForecast,
  current?: CurrentWeather,
  unit: TemperatureUnit = 'C'
): Recommendation[] {
  const recommendations: Recommendation[] = [];

  const weatherCode = daily.weathercode[dayIndex] ?? 0;
  const tempMaxC = daily.temperature_2m_max[dayIndex] ?? 20;
  const tempMinC = daily.temperature_2m_min[dayIndex] ?? 10;
  const precipProb = daily.precipitation_probability_max[dayIndex] ?? 0;
  const precipSum = daily.precipitation_sum[dayIndex] ?? 0;
  const uvMax = daily.uv_index_max[dayIndex] ?? 0;
  const windMaxKmh = daily.wind_speed_10m_max[dayIndex] ?? 10;

  const condition = getWeatherCondition(weatherCode);

  // 1. GEAR / RAIN / SNOW RECOMMENDATION
  if (precipProb >= 60 || precipSum >= 2 || ['rain', 'drizzle', 'thunderstorm'].includes(condition.category)) {
    recommendations.push({
      id: 'rain-gear',
      type: 'gear',
      title: 'Carry Rain Protection',
      description: `High precipitation probability (${precipProb}% / ${formatPrecipitation(precipSum, unit)}). Don't forget a sturdy umbrella or waterproof rain coat!`,
      icon: 'Umbrella',
      level: precipProb > 80 ? 'urgent' : 'recommended',
    });
  } else if (precipProb >= 35) {
    recommendations.push({
      id: 'rain-possible',
      type: 'gear',
      title: 'Pack a Compact Umbrella',
      description: `Scattered showers possible (${precipProb}% chance). Having a small umbrella or hoodie in your bag is a smart precaution.`,
      icon: 'CloudRain',
      level: 'tip',
    });
  } else if (condition.category === 'snow') {
    recommendations.push({
      id: 'snow-gear',
      type: 'gear',
      title: 'Snow & Ice Footwear',
      description: 'Snowfall expected. Wear insulated waterproof boots with non-slip treads for outdoor walking.',
      icon: 'Footprints',
      level: 'recommended',
    });
  }

  // 2. SUN SAFETY & UV INDEX
  if (uvMax >= 8) {
    recommendations.push({
      id: 'uv-extreme',
      type: 'sun',
      title: 'Very High UV Protection Required',
      description: `Peak UV Index reaches ${uvMax.toFixed(1)}. Apply SPF 50+ broad-spectrum sunscreen every 2 hours, wear UV400 sunglasses and a wide-brim hat. Seek shade between 11 AM and 3 PM.`,
      icon: 'SunMedium',
      level: 'urgent',
    });
  } else if (uvMax >= 5) {
    recommendations.push({
      id: 'uv-moderate',
      type: 'sun',
      title: 'Sun Protection Advised',
      description: `Moderate to high UV Index (${uvMax.toFixed(1)}). Wear sunscreen (SPF 30+) and sunglasses if spending more than 20 minutes outdoors.`,
      icon: 'Sun',
      level: 'recommended',
    });
  }

  // 3. CLOTHING SUGGESTIONS
  const avgTempC = (tempMaxC + tempMinC) / 2;
  if (tempMinC <= 0) {
    recommendations.push({
      id: 'clothing-freezing',
      type: 'clothing',
      title: 'Heavy Winter Insulation',
      description: `Freezing temperatures ahead (Min: ${formatTemp(tempMinC, unit)}). Wear thermal base layers, a heavy winter down coat, thermal socks, beanie, and gloves.`,
      icon: 'Shirt',
      level: 'urgent',
    });
  } else if (tempMinC < 10) {
    recommendations.push({
      id: 'clothing-cold',
      type: 'clothing',
      title: 'Warm Layers & Jacket',
      description: `Chilly weather (Low: ${formatTemp(tempMinC, unit)}, High: ${formatTemp(tempMaxC, unit)}). Layer a fleece or cozy sweater with a wind-resistant outer jacket.`,
      icon: 'Shirt',
      level: 'recommended',
    });
  } else if (tempMaxC > 30) {
    recommendations.push({
      id: 'clothing-hot',
      type: 'clothing',
      title: 'Breathable Hot Weather Wear',
      description: `Sweltering heat (Max: ${formatTemp(tempMaxC, unit)}). Choose loose, light-colored cotton or linen clothing. Stay well hydrated!`,
      icon: 'Glasses',
      level: 'recommended',
    });
  } else if (tempMaxC >= 18 && tempMaxC <= 26) {
    recommendations.push({
      id: 'clothing-mild',
      type: 'clothing',
      title: 'Comfortable Everyday Attire',
      description: `Pleasant thermal range (${formatTemp(tempMinC, unit)} - ${formatTemp(tempMaxC, unit)}). T-shirt or light long-sleeve shirt with pants/jeans will feel comfortable.`,
      icon: 'Shirt',
      level: 'tip',
    });
  }

  // 4. WIND & SEVERE WEATHER WARNINGS
  if (windMaxKmh >= 40) {
    recommendations.push({
      id: 'wind-gale',
      type: 'warning',
      title: 'Strong Wind Warning',
      description: `Wind gusts up to ${formatSpeed(windMaxKmh, unit)}. Secure loose outdoor items, exercise caution driving high-profile vehicles, and watch for tree branches.`,
      icon: 'Wind',
      level: 'urgent',
    });
  } else if (condition.category === 'thunderstorm') {
    recommendations.push({
      id: 'thunderstorm-warning',
      type: 'warning',
      title: 'Thunderstorm Advisory',
      description: 'Lightning activity likely. Stay indoors during storm bursts and avoid open fields or tall trees.',
      icon: 'Zap',
      level: 'urgent',
    });
  }

  // 5. OUTDOOR ACTIVITIES & COMMUTE
  if (precipProb < 20 && uvMax < 7 && tempMaxC >= 15 && tempMaxC <= 27 && windMaxKmh < 25) {
    recommendations.push({
      id: 'activity-great',
      type: 'activity',
      title: 'Excellent Conditions for Outdoor Activities',
      description: 'Ideal weather window for running, cycling, outdoor dining, or a walk in the park.',
      icon: 'Activity',
      level: 'tip',
    });
  } else if (condition.category === 'fog') {
    recommendations.push({
      id: 'commute-fog',
      type: 'warning',
      title: 'Drive Safely - Low Visibility',
      description: 'Dense fog will reduce visibility during morning and evening travel. Drive with low beams and extra distance.',
      icon: 'Car',
      level: 'recommended',
    });
  }

  return recommendations;
}
