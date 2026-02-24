export default function HotelSuggestions({ hotels }) {
  if (!hotels || hotels.length === 0) return null;

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-3">
        🏨 Hotel Recommendations
      </h3>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {hotels.map((hotel, idx) => (
          <div
            key={idx}
            className="bg-white border border-gray-200 rounded-xl p-4 hover:shadow-md transition"
          >
            <h4 className="font-semibold text-gray-800 mb-1">{hotel.name}</h4>
            <p className="text-sm text-gray-500 mb-2">{hotel.description}</p>
            <div className="flex items-center justify-between text-sm">
              <span className="text-blue-600 font-semibold">
                ${hotel.price_per_night}
                <span className="text-gray-400 font-normal"> / night</span>
              </span>
              {hotel.rating && (
                <span className="text-yellow-500 font-medium">
                  ⭐ {hotel.rating}
                </span>
              )}
            </div>
            {hotel.address && (
              <p className="text-xs text-gray-400 mt-2">📍 {hotel.address}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
