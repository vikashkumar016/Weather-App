// WeatherCard.tsx
import { Sun, Cloud, CloudRain, Snowflake, Wind } from 'lucide-react';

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

interface WeatherCardProps {
  weatherData: WeatherData;
  isCelsius: boolean;
  convertTemperature: (temp: number) => number;
  lastUpdated: Date | null;
}

const WeatherCard = ({ weatherData, isCelsius, convertTemperature, lastUpdated }: WeatherCardProps) => {
  const getWeatherIcon = (iconCode: string) => {
    const iconMap: { [key: string]: JSX.Element } = {
      '01d': <Sun className="w-16 h-16 text-yellow-500" />,
      '01n': <Sun className="w-16 h-16 text-yellow-400" />,
      '02d': <Cloud className="w-16 h-16 text-blue-400" />,
      '02n': <Cloud className="w-16 h-16 text-blue-300" />,
      '03d': <Cloud className="w-16 h-16 text-gray-400" />,
      '03n': <Cloud className="w-16 h-16 text-gray-300" />,
      '04d': <Cloud className="w-16 h-16 text-gray-500" />,
      '04n': <Cloud className="w-16 h-16 text-gray-400" />,
      '09d': <CloudRain className="w-16 h-16 text-blue-500" />,
      '09n': <CloudRain className="w-16 h-16 text-blue-400" />,
      '10d': <CloudRain className="w-16 h-16 text-blue-600" />,
      '10n': <CloudRain className="w-16 h-16 text-blue-500" />,
      '11d': <CloudRain className="w-16 h-16 text-purple-500" />,
      '11n': <CloudRain className="w-16 h-16 text-purple-400" />,
      '13d': <Snowflake className="w-16 h-16 text-blue-200" />,
      '13n': <Snowflake className="w-16 h-16 text-blue-100" />,
      '50d': <Wind className="w-16 h-16 text-gray-400" />,
      '50n': <Wind className="w-16 h-16 text-gray-300" />,
    };

    return iconMap[iconCode] || <Sun className="w-16 h-16 text-yellow-500" />;
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString([], { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="weather-card">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-4 mb-4">
            {getWeatherIcon(weatherData.icon)}
            <div>
              <div className="text-5xl md:text-6xl font-bold text-foreground">
                {convertTemperature(weatherData.temperature)}°
                <span className="text-2xl text-muted-foreground">
                  {isCelsius ? 'C' : 'F'}
                </span>
              </div>
              <div className="text-lg text-muted-foreground">
                Feels like {convertTemperature(weatherData.feelsLike)}°
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <h2 className="text-2xl font-semibold text-foreground">
              {weatherData.name}
              {weatherData.country && (
                <span className="text-muted-foreground text-lg ml-2">
                  {weatherData.country}
                </span>
              )}
            </h2>
            <p className="text-lg text-muted-foreground capitalize">
              {weatherData.description}
            </p>
          </div>
        </div>

        <div className="text-center md:text-right space-y-4">
          <div>
            <div className="text-3xl font-bold text-foreground">
              {lastUpdated && formatTime(lastUpdated)}
            </div>
            <div className="text-muted-foreground">
              {lastUpdated && formatDate(lastUpdated)}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;
