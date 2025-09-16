// src/components/WeatherCard.jsx
export default function WeatherCard({ weather }) {
  return (
    <div className="bg-white shadow-lg rounded-xl p-6 w-72 text-center">
      <p className="text-xl font-semibold">🌡️ {weather.temperature} °C</p>
      <p className="text-lg">💨 {weather.windspeed} km/h</p>
      <p className="text-sm text-gray-600">
        Last Updated: {new Date(weather.time).toLocaleTimeString()}
      </p>
    </div>
  );
}
