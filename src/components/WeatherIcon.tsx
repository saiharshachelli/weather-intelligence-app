import React from 'react';
import {
  Sun,
  SunDim,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudSnow,
  Snowflake,
  CloudLightning,
  Umbrella,
  Wind,
  Zap,
  Glasses,
  Shirt,
  Footprints,
  Car,
  Activity,
  SunMedium,
  Droplets,
  Compass,
  Eye,
  Gauge,
  Sunrise,
  Sunset,
  MapPin,
  Search,
  Star,
  RefreshCw,
  X,
  Plus,
  Check,
  Calendar,
  Clock,
  Navigation,
  Thermometer,
  ShieldAlert,
  Info,
} from 'lucide-react';

interface WeatherIconProps {
  name: string;
  className?: string;
  size?: number;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ name, className = 'w-6 h-6', size }) => {
  const iconProps = { className, size };

  switch (name) {
    case 'Sun':
      return <Sun {...iconProps} />;
    case 'SunDim':
      return <SunDim {...iconProps} />;
    case 'CloudSun':
      return <CloudSun {...iconProps} />;
    case 'Cloud':
      return <Cloud {...iconProps} />;
    case 'CloudFog':
      return <CloudFog {...iconProps} />;
    case 'CloudDrizzle':
      return <CloudDrizzle {...iconProps} />;
    case 'CloudRain':
      return <CloudRain {...iconProps} />;
    case 'CloudRainWind':
      return <CloudRainWind {...iconProps} />;
    case 'CloudSnow':
      return <CloudSnow {...iconProps} />;
    case 'Snowflake':
      return <Snowflake {...iconProps} />;
    case 'CloudLightning':
      return <CloudLightning {...iconProps} />;
    case 'Umbrella':
      return <Umbrella {...iconProps} />;
    case 'Wind':
      return <Wind {...iconProps} />;
    case 'Zap':
      return <Zap {...iconProps} />;
    case 'Glasses':
      return <Glasses {...iconProps} />;
    case 'Shirt':
      return <Shirt {...iconProps} />;
    case 'Footprints':
      return <Footprints {...iconProps} />;
    case 'Car':
      return <Car {...iconProps} />;
    case 'Activity':
      return <Activity {...iconProps} />;
    case 'SunMedium':
      return <SunMedium {...iconProps} />;
    case 'Droplets':
      return <Droplets {...iconProps} />;
    case 'Compass':
      return <Compass {...iconProps} />;
    case 'Eye':
      return <Eye {...iconProps} />;
    case 'Gauge':
      return <Gauge {...iconProps} />;
    case 'Sunrise':
      return <Sunrise {...iconProps} />;
    case 'Sunset':
      return <Sunset {...iconProps} />;
    case 'MapPin':
      return <MapPin {...iconProps} />;
    case 'Search':
      return <Search {...iconProps} />;
    case 'Star':
      return <Star {...iconProps} />;
    case 'RefreshCw':
      return <RefreshCw {...iconProps} />;
    case 'X':
      return <X {...iconProps} />;
    case 'Plus':
      return <Plus {...iconProps} />;
    case 'Check':
      return <Check {...iconProps} />;
    case 'Calendar':
      return <Calendar {...iconProps} />;
    case 'Clock':
      return <Clock {...iconProps} />;
    case 'Navigation':
      return <Navigation {...iconProps} />;
    case 'Thermometer':
      return <Thermometer {...iconProps} />;
    case 'ShieldAlert':
      return <ShieldAlert {...iconProps} />;
    case 'Info':
      return <Info {...iconProps} />;
    default:
      return <Cloud {...iconProps} />;
  }
};
