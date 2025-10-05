import React, { useState } from "react";

export default function SupplierFilterBar({ onFilter }) {
  const [query, setQuery] = useState("");

  return (
    <div className="flex flex-wrap items-center gap-3 bg-white p-4 rounded-lg shadow mb-6">
      <input
        type="text"
        placeholder="Search Suppliers or Products"
        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button
        onClick={() => onFilter(query)}
        className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary transition"
      >
        Search
      </button>
    </div>
  );
}
