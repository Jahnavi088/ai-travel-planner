import { useState } from "react";

export default function PackingList({ categories }) {
  const [checked, setChecked] = useState({});

  if (!categories || categories.length === 0) return null;

  const toggle = (catIdx, itemIdx) => {
    const key = `${catIdx}-${itemIdx}`;
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const totalItems = categories.reduce((sum, c) => sum + c.items.length, 0);
  const checkedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-800 mb-1">
        🎒 Packing List
      </h3>
      <p className="text-xs text-gray-400 mb-3">
        {checkedCount} / {totalItems} packed
      </p>

      {/* Progress bar */}
      <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all"
          style={{
            width: `${totalItems > 0 ? (checkedCount / totalItems) * 100 : 0}%`,
          }}
        />
      </div>

      <div className="space-y-4">
        {categories.map((cat, catIdx) => (
          <div key={catIdx}>
            <h4 className="text-sm font-semibold text-gray-700 mb-2">
              {cat.name}
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {cat.items.map((item, itemIdx) => {
                const key = `${catIdx}-${itemIdx}`;
                return (
                  <label
                    key={key}
                    className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer hover:text-gray-800 py-0.5"
                  >
                    <input
                      type="checkbox"
                      checked={!!checked[key]}
                      onChange={() => toggle(catIdx, itemIdx)}
                      className="rounded accent-blue-600"
                    />
                    <span className={checked[key] ? "line-through text-gray-400" : ""}>
                      {item}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
