"use client";
import React from "react";
import { Star, CheckCircle, Zap } from "lucide-react";
import { products } from "../data/products"; // ✅ Import your real data (adjust path if needed)

// ✅ Extract unique categories from the product list
const categories = [...new Set(products.map((p) => p.category))].map(
  (category, index) => ({
    name: category,
    image: `https://picsum.photos/200?random=${index + 1}`,
  })
);

// ✅ Featured products (top 6)
const featuredProducts = products.slice(0, 6);

// ✅ Unique verified suppliers
const suppliers = [
  ...new Map(
    products
      .filter((p) => p.supplier.isVerified)
      .map((p) => [p.supplier.name, p.supplier])
  ).values(),
];

export default function Home() {
  return (
    <>
      {/* 🟣 Hero Section */}
      <section className="relative w-full bg-primary py-16 text-center">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Source Global. Sell Smart. Grow Faster.
          </h1>
          <p className="text-gray-700 mb-6">
            Find high-quality verified products and trusted suppliers worldwide.
          </p>
          <button className="bg-primary hover:bg-primary text-white px-6 py-3 rounded-lg font-medium transition">
            Explore Products
          </button>
        </div>
      </section>

      {/* 🟡 Category Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">
            Popular Categories
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
            {categories.map((cat, i) => (
              <div
                key={i}
                className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 text-center"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-24 object-cover rounded-md mb-3"
                />
                <h3 className="font-medium text-gray-700">{cat.name}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🟠 Featured Products Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">
            Featured Products
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {featuredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white border border-gray-100 rounded-xl shadow hover:shadow-lg transition"
              >
                <img
                  src={p.imageURL}
                  alt={p.name}
                  className="w-full h-40 object-cover rounded-t-xl"
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-800 mb-1">{p.name}</h3>
                  <p className="text-sm text-gray-500 mb-1">
                    {p.supplier.name}
                  </p>
                  <p className="text-primary font-medium">
                    ${p.price} / {p.unit}
                  </p>
                  <button className="mt-3 w-full bg-primary hover:bg-primary text-white py-2 rounded-lg">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🔵 Verified Suppliers */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-gray-800 mb-8">
            Verified Global Suppliers
          </h2>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {suppliers.map((s, i) => (
              <div
                key={i}
                className="bg-white border rounded-xl p-4 flex flex-col items-center shadow hover:shadow-lg transition"
              >
                <img
                  src={`https://picsum.photos/100/100?random=${i + 10}`}
                  alt={s.name}
                  className="w-20 h-20 object-contain mb-3 rounded-full"
                />
                <h3 className="font-medium text-gray-700 mb-1">{s.name}</h3>
                <div className="flex items-center text-sm text-gray-500">
                  <img
                    src={`https://flagcdn.com/w20/${s.countryCode.toLowerCase()}.png`}
                    alt={s.country}
                    className="w-5 h-5 mr-1 rounded-full"
                  />
                  {s.country}
                </div>
                <div className="mt-2 text-primary flex items-center gap-1 text-sm">
                  <CheckCircle className="w-4 h-4" /> Verified
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🟤 Deals Section */}
      <section className="py-16 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4 flex justify-center gap-2 items-center">
            Hot Deals of the Week{" "}
            <Zap className="text-[--color-accent-yellow]" />
          </h2>
          <p className="text-gray-600 mb-8">
            Exclusive discounts from trusted suppliers. Limited time only!
          </p>
          <button className="bg-primary hover:bg-primary text-white px-6 py-3 rounded-lg font-medium transition">
            View All Deals
          </button>
        </div>
      </section>

      {/* ⚪ Testimonials Section */}
      <section className="py-16 text-center bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Trusted by Thousands of Global Buyers
          </h2>
          <p className="text-gray-600 mb-8 italic">
            “Our exports doubled after joining this platform. Excellent buyer
            network and verified suppliers.”
          </p>
          <div className="flex justify-center text-[--color-accent-yellow]">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className="w-5 h-5 fill-[--color-accent-yellow] stroke-[--color-accent-yellow]"
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
