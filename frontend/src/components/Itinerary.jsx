import { useState } from "react";

export default function Itinerary({ itinerary, budgetTips, estimatedCost }) {
  const [openDay, setOpenDay] = useState(0);

  if (!itinerary || itinerary.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-3">
        📅 Day-by-Day Itinerary
      </h3>

      <div className="space-y-3">
        {itinerary.map((day, idx) => (
          <div
            key={idx}
            className="border border-gray-200 rounded-xl overflow-hidden"
          >
            <button
              onClick={() => setOpenDay(openDay === idx ? -1 : idx)}
              className="w-full flex items-center justify-between px-5 py-3 bg-gray-50 hover:bg-gray-100 transition text-left"
            >
              <span className="font-semibold text-gray-700">
                Day {day.day}: {day.title}
              </span>
              <span className="text-gray-400 text-lg">
                {openDay === idx ? "−" : "+"}
              </span>
            </button>

            {openDay === idx && (
              <div className="px-5 py-4 space-y-3">
                {day.activities?.map((act, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 text-sm"
                  >
                    <span className="text-blue-600 font-mono font-semibold min-w-[50px]">
                      {act.time}
                    </span>
                    <div>
                      <p className="text-gray-700">{act.activity}</p>
                      <p className="text-gray-400 text-xs">
                        📍 {act.location}
                        {act.estimated_cost > 0 && (
                          <> · 💰 ${act.estimated_cost}</>
                        )}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Cost summary & tips */}
      {(estimatedCost || budgetTips?.length > 0) && (
        <div className="mt-4 bg-green-50 border border-green-200 rounded-xl p-4">
          {estimatedCost && (
            <p className="text-sm font-semibold text-green-800 mb-2">
              💰 Estimated Total Cost: ${estimatedCost.toLocaleString()}
            </p>
          )}
          {budgetTips?.length > 0 && (
            <>
              <p className="text-xs font-medium text-green-700 mb-1">
                Budget Tips:
              </p>
              <ul className="list-disc list-inside text-xs text-green-600 space-y-0.5">
                {budgetTips.map((tip, i) => (
                  <li key={i}>{tip}</li>
                ))}
              </ul>
            </>
          )}
        </div>
      )}
    </div>
  );
}
