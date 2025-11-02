import { useState, useEffect } from 'react';
import { Search, MapPin, RefreshCw, Thermometer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import WeatherCard from './WeatherCard';
import WeatherMetrics from './WeatherMetrics';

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

const WeatherApp = () => {
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isCelsius, setIsCelsius] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const { toast } = useToast();

  // Sample weather data to show when the app loads
  const sampleWeatherData: WeatherData = {
    name: 'London',
    country: 'GB',
    temperature: 15,
    description: 'Partly cloudy',
    icon: '02d', // Example: Partly cloudy
    humidity: 72,
    windSpeed: 5,
    pressure: 1012,
    feelsLike: 14,
  };

  // Set the initial weather data to sample data
  useEffect(() => {
    setWeatherData(sampleWeatherData);
    setLastUpdated(new Date()); // Show that the data was fetched at some point
  }, []);

  const fetchWeatherData = async (query: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${query}&units=metric&appid=a30cacba4df33c6dcc11c9975f18de63`);
      const data = await response.json();

      setWeatherData({
        name: data.name,
        country: data.sys.country,
        temperature: data.main.temp,
        description: data.weather[0].description,
        icon: data.weather[0].icon,
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        pressure: data.main.pressure,
        feelsLike: data.main.feels_like,
      });

      setLastUpdated(new Date());

      toast({
        title: "Weather Updated",
        description: `Showing weather for ${query}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch weather data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    fetchWeatherData(query);
  };

  const handleGeolocation = () => {
    if (!navigator.geolocation) {
      toast({
        title: "Not Supported",
        description: "Geolocation is not supported by this browser.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        fetchWeatherData(`${latitude},${longitude}`);
      },
      () => {
        setIsLoading(false);
        toast({
          title: "Location Error",
          description: "Unable to retrieve your location.",
          variant: "destructive",
        });
      }
    );
  };

  const toggleTemperatureUnit = () => {
    setIsCelsius(!isCelsius);
  };

  const convertTemperature = (temp: number) => {
    return isCelsius ? temp : Math.round((temp * 9/5) + 32);
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold gradient-text mb-4">
            Weather Now
          </h1>
          <p className="text-muted-foreground text-lg">
            Beautiful weather information at your fingertips
          </p>
        </div>

        <div className="search-container mb-8">
          <div className="flex gap-2 p-2 bg-card/90 backdrop-blur-md rounded-2xl border border-card-glass-border">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <Input
                type="text"
                placeholder="Search for a city..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
                className="pl-10 bg-transparent border-none focus:ring-2 focus:ring-primary/20"
              />
            </div>
            <Button 
              onClick={() => handleSearch(searchQuery)}
              disabled={isLoading || !searchQuery.trim()}
              className="bg-primary hover:bg-primary-dark text-primary-foreground"
            >
              {isLoading ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Search'}
            </Button>
            <Button
              onClick={handleGeolocation}
              disabled={isLoading}
              variant="outline"
              size="icon"
              className="border-card-glass-border hover:bg-secondary/50"
            >
              <MapPin className="w-4 h-4" />
            </Button>
            <Button
              onClick={toggleTemperatureUnit}
              variant="outline"
              size="icon"
              className="border-card-glass-border hover:bg-secondary/50"
            >
              <Thermometer className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {weatherData && (
          <div className="space-y-6">
            <WeatherCard 
              weatherData={weatherData}
              isCelsius={isCelsius}
              convertTemperature={convertTemperature}
              lastUpdated={lastUpdated}
            />
            <WeatherMetrics 
              weatherData={weatherData}
              isCelsius={isCelsius}
              convertTemperature={convertTemperature}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default WeatherApp;
