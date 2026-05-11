import React, { useState } from 'react';
import { Search, Wind, Droplets, Cloud, Sun, CloudRain, CloudLightning, Thermometer } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getWeatherData } from '@/mock';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';

const WeatherIcon = ({ condition, className }: { condition: string; className?: string }) => {
  switch (condition.toLowerCase()) {
    case 'sunny': return <Sun className={`${className} text-orange-400`} />;
    case 'cloudy': return <Cloud className={`${className} text-gray-400`} />;
    case 'rain': return <CloudRain className={`${className} text-blue-400`} />;
    case 'partly cloudy': return <Cloud className={`${className} text-blue-200`} />;
    default: return <Sun className={`${className} text-orange-400`} />;
  }
};

const Index = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    try {
      const data = await getWeatherData(city);
      setWeather(data);
    } catch (error) {
      toast.error("Failed to fetch weather data");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/10 via-background to-background">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md space-y-8"
      >
        <div className="text-center space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-foreground">SkyCast</h1>
          <p className="text-muted-foreground">Minimalist weather tracking</p>
        </div>

        <form onSubmit={handleSearch} className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input 
              placeholder="Enter city name..." 
              className="pl-10 h-12 bg-card border-none shadow-sm transition-all focus:ring-2 focus:ring-primary/20"
              value={city}
              onChange={(e) => setCity(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={loading} className="h-12 px-6 font-medium">
            {loading ? "..." : "Search"}
          </Button>
        </form>

        <AnimatePresence mode="wait">
          {weather && (
            <motion.div
              key={weather.city}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="border-none shadow-xl bg-card/50 backdrop-blur-md overflow-hidden">
                <CardHeader className="text-center pb-2">
                  <CardTitle className="text-2xl font-semibold">{weather.city}</CardTitle>
                  <p className="text-muted-foreground">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                </CardHeader>
                <CardContent className="space-y-8">
                  <div className="flex flex-col items-center justify-center py-4">
                    <WeatherIcon condition={weather.condition} className="h-24 w-24 mb-4 drop-shadow-lg" />
                    <div className="text-6xl font-bold tracking-tighter mb-1">
                      {weather.temp}°
                    </div>
                    <div className="text-xl font-medium text-muted-foreground">
                      {weather.condition}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-primary/5">
                      <Droplets className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase font-semibold">Humidity</p>
                        <p className="font-bold">{weather.humidity}%</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-4 rounded-2xl bg-primary/5">
                      <Wind className="h-5 w-5 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground uppercase font-semibold">Wind</p>
                        <p className="font-bold">{weather.wind} km/h</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t border-border/50">
                    <p className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">5-Day Forecast</p>
                    <div className="flex justify-between">
                      {weather.forecast.map((day: any, i: number) => (
                        <div key={i} className="flex flex-col items-center gap-2">
                          <span className="text-xs font-medium text-muted-foreground">{day.day}</span>
                          <WeatherIcon condition={day.condition} className="h-5 w-5" />
                          <span className="text-sm font-bold">{day.temp}°</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

export default Index;
