import React from "react";
import { ChevronDown } from "lucide-react";
import FilterGroup from "../reuseable/FilterGroup";

export default function ProductFilter({
  selectedCategories,
  setSelectedCategories,
  onlyVerified,
  setOnlyVerified,
  selectedCountries,
  setSelectedCountries,
  maxPrice,
  setMaxPrice,
}) {
  const categories = [
    "Renewable Energy",
    "Manufacturing Services",
    "Apparel & Textiles",
    "Food & Agriculture",
  ];

  const countries = ["China", "Germany", "India", "Pakistan", "USA"];

  // ✅ Toggle category
  const handleCategoryChange = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  // ✅ Toggle country
  const handleCountryChange = (country) => {
    setSelectedCountries((prev) =>
      prev.includes(country)
        ? prev.filter((c) => c !== country)
        : [...prev, country]
    );
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-sm sticky top-4">
      <h3 className="text-xl font-bold mb-4">Filter Results</h3>

      {/* Supplier Type */}
      <FilterGroup title="Supplier Type">
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="mr-2 accent-[--color-primary]"
            checked={onlyVerified}
            onChange={(e) => setOnlyVerified(e.target.checked)}
          />
          Verified Suppliers
        </label>
      </FilterGroup>

      {/* Product Category */}
      <FilterGroup title="Product Category">
        {categories.map((category) => (
          <label key={category} className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="mr-2 accent-[--color-primary]"
              checked={selectedCategories.includes(category)}
              onChange={() => handleCategoryChange(category)}
            />
            {category}
          </label>
        ))}
      </FilterGroup>

      {/* Price Range */}
      <FilterGroup title="Price Range">
        <input
          type="range"
          min="0"
          max="2500"
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full h-1 bg-gray-200 rounded-lg cursor-pointer accent-[--color-primary]"
        />
        <div className="flex justify-between text-xs">
          <span>$0</span>
          <span>${maxPrice}</span>
        </div>
      </FilterGroup>

      {/* Country Filter */}
      <FilterGroup title="Supplier Country/Region">
        {countries.map((country) => (
          <label key={country} className="flex items-center cursor-pointer">
            <input
              type="checkbox"
              className="mr-2 accent-[--color-primary]"
              checked={selectedCountries.includes(country)}
              onChange={() => handleCountryChange(country)}
            />
            {country}
          </label>
        ))}
      </FilterGroup>

      {/* Reset Button */}
      <button
        onClick={() => {
          setSelectedCategories([]);
          setOnlyVerified(false);
          setSelectedCountries([]);
          setMaxPrice(1000);
        }}
        className="mt-4 w-full py-2 bg-[--color-primary] text-white rounded-lg hover:opacity-90 transition"
      >
        Reset Filters
      </button>
    </div>
  );
}
