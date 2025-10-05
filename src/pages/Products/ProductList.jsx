import React, { useState, useMemo } from "react";
import ProductFilter from "../../components/products/ProductFilter";
import ProductCard from "../../components/products/ProductCard";
import { Pagination } from "antd";
import { products } from "../../data/products.js";

export default function ProductList() {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // ✅ Filter states
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [onlyVerified, setOnlyVerified] = useState(false);
  const [selectedCountries, setSelectedCountries] = useState([]);
  const [maxPrice, setMaxPrice] = useState(1000);

  // ✅ Sort state
  const [sortBy, setSortBy] = useState("Best Match");

  const handlePageChange = (page) => setCurrentPage(page);

  // ✅ Apply filters
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategories.length === 0 ||
        selectedCategories.includes(product.category);

      const matchesVerified =
        !onlyVerified || product.supplier.isVerified === true;

      const matchesCountry =
        selectedCountries.length === 0 ||
        selectedCountries.includes(product.supplier.country);

      const matchesPrice = product.price <= maxPrice;

      return (
        matchesCategory && matchesVerified && matchesCountry && matchesPrice
      );
    });
  }, [selectedCategories, onlyVerified, selectedCountries, maxPrice]);

  // ✅ Apply sorting
  const sortedProducts = useMemo(() => {
    const sorted = [...filteredProducts];
    switch (sortBy) {
      case "Price: Low to High":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "Price: High to Low":
        sorted.sort((a, b) => b.price - a.price);
        break;
      case "Min. Order":
        sorted.sort((a, b) => a.minOrder - b.minOrder);
        break;
      default:
        // Best Match → keep original order (no sorting)
        break;
    }
    return sorted;
  }, [filteredProducts, sortBy]);

  // ✅ Pagination
  const startIndex = (currentPage - 1) * pageSize;
  const currentData = sortedProducts.slice(startIndex, startIndex + pageSize);

  // ✅ Group filtered + sorted data by category
  const groupedProducts = currentData.reduce((acc, product) => {
    if (!acc[product.category]) acc[product.category] = [];
    acc[product.category].push(product);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-2xl font-bold text-neutral-900 mb-2">
          Results for "Renewable Energy Products"
        </h1>
        <p className="text-sm text-neutral-600 mb-6">
          Showing {startIndex + 1} -{" "}
          {Math.min(startIndex + pageSize, sortedProducts.length)} of{" "}
          {sortedProducts.length} products
        </p>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <ProductFilter
              selectedCategories={selectedCategories}
              setSelectedCategories={setSelectedCategories}
              onlyVerified={onlyVerified}
              setOnlyVerified={setOnlyVerified}
              selectedCountries={selectedCountries}
              setSelectedCountries={setSelectedCountries}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
            />
          </div>

          {/* Product Section */}
          <div className="lg:w-3/4">
            {/* Sort Bar */}
            <div className="flex justify-between items-center p-3 mb-4 bg-white rounded-lg shadow-sm border border-neutral-200">
              <div className="flex items-center space-x-4 text-sm">
                <span className="font-medium text-neutral-700">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => {
                    setSortBy(e.target.value);
                    setCurrentPage(1); // reset pagination on sort change
                  }}
                  className="border border-neutral-300 rounded-md p-1 bg-white text-neutral-700 focus:border-[--color-primary] focus:ring-[--color-primary] focus:outline-none"
                >
                  <option>Best Match</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                  <option>Min. Order</option>
                </select>
              </div>
            </div>

            {/* Category-wise Display */}
            <div className="space-y-8">
              {Object.entries(groupedProducts).map(([category, items]) => (
                <div key={category}>
                  <h2 className="text-xl font-semibold text-[--color-primary] mb-3 border-b border-neutral-200 pb-1">
                    {category}
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {items.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              ))}

              {sortedProducts.length === 0 && (
                <p className="text-center text-neutral-600 mt-10">
                  No products found. Try adjusting filters.
                </p>
              )}
            </div>

            {/* Pagination */}
            {sortedProducts.length > pageSize && (
              <div className="mt-10 flex justify-center">
                <Pagination
                  current={currentPage}
                  pageSize={pageSize}
                  total={sortedProducts.length}
                  onChange={handlePageChange}
                  showSizeChanger={false}
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
