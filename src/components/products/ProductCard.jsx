// src/components/products/ProductCard.jsx (Revised for Compact Grid)
import React from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react"; // Changed icons to fit the minimal style

const ProductCard = ({ product }) => {
  const {
    id,
    name,
    imageURL,
    price,
    minOrder,
    unit,
    supplier,
    // Assuming you have 'sold' and 'yearsOnPlatform' data
    sold,
    yearsOnPlatform,
  } = product;

  // Handle price range or single price
  const priceDisplay = Array.isArray(price)
    ? `US$${price[0].toFixed(2)}-${price[1].toFixed(2)}`
    : `US$${price.toFixed(2)}`;

  // Define the target URL for the detail page
  const detailUrl = `/products/${id}`;

  return (
    // Wrap the entire card in a Link component for navigation
    <Link to={detailUrl} className="block h-full">
      <div className="flex flex-col border border-gray-200 rounded-lg overflow-hidden transition-shadow duration-300 hover:shadow-xl bg-white h-full">
        {/* 1. Image Area (Top) */}
        <div className="relative w-full aspect-square bg-gray-100 flex items-center justify-center p-2">
          <img
            src={imageURL}
            alt={name}
            className="w-full h-full object-cover"
          />
          {/* Magnifying Glass Icon (Mimics the image hover/detail button) */}
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/70 p-2 rounded-full opacity-0 group-hover:opacity-100 transition duration-300 pointer-events-none">
            <Search size={20} className="text-gray-700" />
          </div>
        </div>

        {/* 2. Details Area (Bottom) */}
        <div className="p-3 space-y-1 flex-grow">
          {/* Product Title */}
          <h3 className="text-sm text-gray-800 line-clamp-3 leading-tight mb-1">
            {name}
          </h3>

          {/* Pricing */}
          <div className="text-base font-bold text-gray-900 leading-none">
            {priceDisplay}
          </div>

          {/* Min Order & Sold Count */}
          <div className="text-xs text-gray-500 flex justify-between items-center mt-1">
            <span className="whitespace-nowrap">
              **MOQ:** {minOrder} {unit}
            </span>
            <span className="text-right">{sold ? `${sold} sold` : ""}</span>
          </div>

          {/* Supplier Verification/Years */}
          <div className="flex items-center text-xs pt-1">
            {supplier.isVerified && (
              <span className="text-blue-700 font-semibold mr-2 border-b border-blue-700">
                Verified
              </span>
            )}
            <span className="text-gray-500 mr-2">
              {yearsOnPlatform ? `${yearsOnPlatform} yrs` : ""}
            </span>
            <span className="text-gray-500">
              {supplier.countryCode || "CN"}{" "}
              {/* Assuming a country code is available */}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
