import React from "react";

export default function ProductCategorySelect({ value, onChange }) {
  const categories = [
    "Electronics",
    "Apparel",
    "Home & Garden",
    "Beauty & Personal Care",
    "Machinery",
    "Gifts & Crafts",
  ];

  return (
    <div>
      <label className="block text-gray-700 font-medium mb-1">Category</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
      >
        <option value="">Select category</option>
        {categories.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  );
}
