import { useState } from "react";
import TripForm from "./components/TripForm";
import WeatherInfo from "./components/WeatherInfo";
import Itinerary from "./components/Itinerary";
import HotelSuggestions from "./components/HotelSuggestions";
import PackingList from "./components/PackingList";

const TABS = [
  { id: "itinerary", label: "📅 Itinerary" },
  { id: "hotels", label: "🏨 Hotels" },
  { id: "packing", label: "🎒 Packing" },
];

export default function App() {
  const [tripData, setTripData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState("itinerary");

  const apiBase = import.meta.env.VITE_API_URL || "";

  const handleSubmit = async (formData) => {
    setIsLoading(true);
    setError(null);
    setTripData(null);

    try {
      const res = await fetch(`${apiBase}/api/plan-trip`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || `Server error (${res.status})`);
      }

      const data = await res.json();
      setTripData(data);
      setActiveTab("itinerary");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center gap-3">
          <span className="text-2xl">✈️</span>
          <h1 className="text-xl font-bold text-gray-800">
            AI Travel Planner
          </h1>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {/* Form */}
        <TripForm onSubmit={handleSubmit} isLoading={isLoading} />

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* Results */}
        {tripData && (
          <div className="space-y-6">
            {/* Trip summary */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-1">
                Your Trip to {tripData.destination}
              </h2>
              <p className="text-sm text-gray-500">
                {tripData.num_days} days · ${tripData.budget.toLocaleString()} budget
                {tripData.preferences?.length > 0 && (
                  <> · {tripData.preferences.join(", ")}</>
                )}
              </p>
            </div>

            {/* Weather */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <WeatherInfo weather={tripData.weather} />
            </div>

            {/* Tabs */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <div className="flex border-b border-gray-200">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 py-3 text-sm font-medium transition ${
                      activeTab === tab.id
                        ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50/50"
                        : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="p-6">
                {activeTab === "itinerary" && (
                  <Itinerary
                    itinerary={tripData.itinerary}
                    budgetTips={tripData.budget_tips}
                    estimatedCost={tripData.estimated_total_cost}
                  />
                )}
                {activeTab === "hotels" && (
                  <HotelSuggestions hotels={tripData.hotels} />
                )}
                {activeTab === "packing" && (
                  <PackingList categories={tripData.packing_list} />
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-400 py-6">
        Built with React, Tailwind CSS, FastAPI &amp; LangChain
      </footer>
    </div>
  );
}
