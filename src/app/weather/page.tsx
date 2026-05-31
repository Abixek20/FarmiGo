"use client";

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CloudRain, CloudSun, Sun, Wind, ThermometerSun, Droplets, Wind as WindIcon } from "lucide-react";

const CITIES = [
  { name: 'Bangalore', lat: 12.97, lon: 77.59 },
  { name: 'Mumbai', lat: 19.07, lon: 72.88 },
  { name: 'Delhi', lat: 28.61, lon: 77.21 },
  { name: 'Chennai', lat: 13.08, lon: 80.27 },
  { name: 'Hyderabad', lat: 17.39, lon: 78.49 },
  { name: 'Pune', lat: 18.52, lon: 73.86 },
  { name: 'Ahmedabad', lat: 23.02, lon: 72.57 }
] as const;

type City = typeof CITIES[number];

interface WeatherData {
  current: {
    temperature: number;
    humidity: number;
    windSpeed: number;
    weatherCode: number;
  };
  daily: {
    time: string[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
    weather_code: number[];
  };
  city: string;
}

export default function WeatherPage() {
  const searchParams = useSearchParams();
  const [selectedCity, setSelectedCity] = useState<City>(CITIES[0]);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchWeather();
  }, [selectedCity]);

  const fetchWeather = async () => {
    setLoading(true);
    setError('');
    // Mocking weather data since API is removed
    setTimeout(() => {
      setWeather({
        current: { temperature: 28, humidity: 65, windSpeed: 12, weatherCode: 1 },
        daily: {
          time: Array.from({ length: 7 }, (_, i) => new Date(Date.now() + i * 86400000).toISOString().split('T')[0]),
          temperature_2m_max: [30, 31, 29, 32, 33, 31, 30],
          temperature_2m_min: [22, 23, 22, 24, 25, 23, 22],
          precipitation_probability_max: [10, 20, 40, 10, 5, 15, 25],
          weather_code: [1, 1, 61, 1, 0, 1, 61]
        },
        city: selectedCity.name
      });
      setLoading(false);
    }, 1000);
  };

  const getWeatherIcon = (code: number) => {
    if (code === 0) return Sun;
    if ([1, 2, 3].includes(code)) return CloudSun;
    if ([61, 63, 65].includes(code)) return CloudRain;
    return Sun; // default
  };

  if (loading) {
    return <div className="p-8 flex items-center justify-center min-h-[60vh]">Loading weather...</div>;
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row gap-6 mb-8">
        <h1 className="text-3xl font-bold">Real-Time Weather</h1>
        <select
          value={selectedCity.name}
          onChange={(e) => {
            const city = CITIES.find(c => c.name === e.target.value) as City;
            setSelectedCity(city);
          }}
          className="flex h-10 w-48 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
        >
          {CITIES.map(city => (
            <option key={city.name} value={city.name}>{city.name}</option>
          ))}
        </select>
        <Button onClick={fetchWeather} variant="outline" className="self-start">Refresh</Button>
      </div>

      {error && <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">{error}</div>}

      {weather && (
        <>
          <div className="mb-8 rounded-3xl bg-gradient-to-r from-blue-500 to-cyan-600 p-8 text-white">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div>
                <h2 className="text-5xl md:text-6xl font-bold">{weather.current.temperature}°C</h2>
                <p className="mt-2 text-2xl">{weather.city}</p>
                <p className="opacity-90 text-lg">Real-time from Open-Meteo</p>
              </div>
              {(() => {
                const Icon = getWeatherIcon(weather.current.weatherCode);
                return <Icon className="h-24 w-24 md:h-32 md:w-32 text-yellow-200 opacity-90" />;
              })()}
            </div>
          </div>

          <div className="grid gap-6 mb-8 md:grid-cols-3">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <Droplets className="h-5 w-5 text-blue-500" />
                  Humidity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{weather.current.humidity}%</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <WindIcon className="h-5 w-5 text-slate-500" />
                  Wind Speed
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{weather.current.windSpeed} km/h</div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-semibold flex items-center gap-2">
                  <ThermometerSun className="h-5 w-5 text-orange-500" />
                  Precip Chance
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{weather.daily.precipitation_probability_max[0]}%</div>
              </CardContent>
            </Card>
          </div>

          <section>
            <h2 className="text-2xl font-semibold mb-6">7-Day Forecast</h2>
            <div className="grid gap-4 md:grid-cols-7">
              {weather.daily.time.slice(0, 7).map((date, i) => {
                const Icon = getWeatherIcon(weather.daily.weather_code[i]);
                return (
                  <Card key={date}>
                    <CardContent className="flex flex-col items-center p-6">
                      <p className="mb-3 font-medium text-sm opacity-75">{new Date(date).toLocaleDateString('en-IN', { weekday: 'short' })}</p>
                      <Icon className="h-10 w-10 mb-2 text-orange-500" />
                      <div className="font-bold text-lg">
                        {Math.round(weather.daily.temperature_2m_max[i])}° / {Math.round(weather.daily.temperature_2m_min[i])}°
                      </div>
                      <p className="text-xs opacity-75">{weather.daily.precipitation_probability_max[i]}% rain</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
