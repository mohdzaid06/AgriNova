import React, { useState, useEffect } from "react";

const WeatherPanel = ({ onClose, initialCity }) => {
  const [city, setCity] = useState(initialCity || 'Bangalore')
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const apiKey = '6272c412ffe141ecab092940252710'

  const fetchWeather = async (cityName) => {
    const query = cityName?.trim()
    if (!query) {
      setWeatherData(null)
      setError('')
      return
    }
    setLoading(true)
    setError('')
    try {
      const res = await fetch(
        `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${encodeURIComponent(query)}&days=7&aqi=no&alerts=yes`
      )
      if (!res.ok) throw new Error(`HTTP error ${res.status}`)
      const data = await res.json()
      setWeatherData(data)
    } catch (err) {
      console.error('Weather API error:', err)
      setWeatherData(null)
      setError(err?.message || 'Failed to fetch weather data')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchWeather(city)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    fetchWeather(city)
  }

  return (
    <div className="p-4 text-white overflow-y-auto h-full">
      <div className="flex items-start justify-between gap-3 mb-4">
        <h2 className="text-2xl font-semibold">🌤️ 7-Day Weather Forecast</h2>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full border border-white/30 bg-white/10 px-3 py-1 text-sm text-white transition hover:bg-white/20"
        >
          ✕
        </button>
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
          className="flex-1 px-3 py-2 rounded-lg bg-white/20 text-white placeholder-gray-300 outline-none"
          onKeyDown={(e) => e.key === 'Enter' && fetchWeather(city)}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 rounded-lg hover:bg-blue-600 transition disabled:opacity-60"
          disabled={loading}
        >
          {loading ? 'Loading…' : 'Search'}
        </button>
      </form>

      {error && (
        <div className="mb-4 rounded-lg border border-red-300/40 bg-red-500/20 px-3 py-2 text-sm text-red-100">
          {error}
        </div>
      )}

      {!loading && !error && !weatherData && (
        <p className="text-center text-gray-300">Enter a city to view the forecast.</p>
      )}

      {weatherData && (
        <div className="space-y-3">
          {weatherData.forecast?.forecastday?.map((day) => (
            <div
              key={day.date}
              className="bg-white/10 rounded-xl p-3 backdrop-blur-md border border-white/10 hover:bg-white/20 transition"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-semibold text-lg">{day.date}</p>
                  <p className="text-sm">{day.day.condition.text}</p>
                </div>
                <img
                  src={day.day.condition.icon}
                  alt="Forecast icon"
                  className="w-12 h-12"
                />
              </div>
              <p className="text-sm mt-2">
                🌡️ {day.day.avgtemp_c}°C &nbsp; | &nbsp; ☔ {day.day.daily_chance_of_rain}% Rain
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default WeatherPanel
