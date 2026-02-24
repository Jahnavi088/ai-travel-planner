import { useState } from "react";

const PREFERENCE_OPTIONS = [
  "Adventure",
  "Relaxation",
  "Culture",
  "Food",
  "Nightlife",
  "Nature",
  "Shopping",
  "History",
];

export default function TripForm({ onSubmit, isLoading }) {
  const [destination, setDestination] = useState("");
  const [budget, setBudget] = useState(1500);
  const [numDays, setNumDays] = useState(5);
  const [preferences, setPreferences] = useState([]);

  const togglePreference = (pref) => {
    setPreferences((prev) =>
      prev.includes(pref) ? prev.filter((p) => p !== pref) : [...prev, pref]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!destination.trim()) return;
    onSubmit({
      destination: destination.trim(),
      budget,
      num_days: numDays,
      preferences: preferences.map((p) => p.toLowerCase()),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow-lg p-6 md:p-8 space-y-6"
    >
      <h2 className="text-2xl font-bold text-gray-800">Plan Your Trip</h2>

      {/* Destination */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Destination
        </label>
        <input
          type="text"
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="e.g. Paris, France"
          required
          className="w-full rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
        />
      </div>

      {/* Budget slider */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Budget: <span className="text-blue-600 font-semibold">${budget.toLocaleString()}</span>
        </label>
        <input
          type="range"
          min={200}
          max={10000}
          step={100}
          value={budget}
          onChange={(e) => setBudget(Number(e.target.value))}
          className="w-full accent-blue-600"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>$200</span>
          <span>$10,000</span>
        </div>
      </div>

      {/* Number of days */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Number of Days
        </label>
        <input
          type="number"
          min={1}
          max={30}
          value={numDays}
          onChange={(e) => setNumDays(Number(e.target.value))}
          className="w-24 rounded-lg border border-gray-300 px-4 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
        />
      </div>

      {/* Preferences */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Travel Preferences
        </label>
        <div className="flex flex-wrap gap-2">
          {PREFERENCE_OPTIONS.map((pref) => (
            <button
              key={pref}
              type="button"
              onClick={() => togglePreference(pref)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                preferences.includes(pref)
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {pref}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading || !destination.trim()}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white font-semibold py-3 rounded-xl transition flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <svg
              className="animate-spin h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
              />
            </svg>
            Generating your trip…
          </>
        ) : (
          "✨ Generate Trip Plan"
        )}
      </button>
    </form>
  );
}
