export default function WeatherInfo({ weather }) {
  if (!weather || weather.error) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 text-yellow-700 text-sm">
        Weather data unavailable. {weather?.error || ""}
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-3">
        🌤 Weather Forecast — {weather.city}
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {weather.forecasts?.map((day) => (
          <div
            key={day.date}
            className="bg-gradient-to-br from-blue-50 to-sky-50 rounded-xl p-3 text-center"
          >
            <p className="text-xs text-gray-500 font-medium">{day.date}</p>
            <img
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
              alt={day.description}
              className="w-12 h-12 mx-auto"
            />
            <p className="text-sm font-semibold text-gray-700 capitalize">
              {day.description}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {Math.round(day.temp_min)}° / {Math.round(day.temp_max)}°C
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
