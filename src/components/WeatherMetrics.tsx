// WeatherMetrics.tsx
import { Droplets, Wind, Gauge, Eye } from 'lucide-react';

interface WeatherData {
  name: string;
  country: string;
  temperature: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
  pressure: number;
  feelsLike: number;
}

interface WeatherMetricsProps {
  weatherData: WeatherData;
  isCelsius: boolean;
  convertTemperature: (temp: number) => number;
}

const WeatherMetrics = ({ weatherData }: WeatherMetricsProps) => {
  const metrics = [
    {
      icon: <Droplets className="w-6 h-6 text-blue-500" />,
      label: 'Humidity',
      value: `${weatherData.humidity}%`,
      description: 'Moisture in air'
    },
    {
      icon: <Wind className="w-6 h-6 text-green-500" />,
      label: 'Wind Speed',
      value: `${weatherData.windSpeed} m/s`,
      description: 'Current wind'
    },
    {
      icon: <Gauge className="w-6 h-6 text-purple-500" />,
      label: 'Pressure',
      value: `${weatherData.pressure} hPa`,
      description: 'Atmospheric pressure'
    },
    {
      icon: <Eye className="w-6 h-6 text-orange-500" />,
      label: 'Visibility',
      value: '10 km',
      description: 'How far you can see'
    }
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {metrics.map((metric, index) => (
        <div key={index} className="metric-card">
          <div className="flex items-center gap-3 mb-3">
            {metric.icon}
            <span className="font-medium text-foreground">{metric.label}</span>
          </div>
          <div className="space-y-1">
            <div className="text-2xl font-bold text-foreground">
              {metric.value}
            </div>
            <div className="text-sm text-muted-foreground">
              {metric.description}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default WeatherMetrics;
