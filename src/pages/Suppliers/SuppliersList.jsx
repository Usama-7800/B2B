"use client";
import React, { useState } from "react";
import { suppliers } from "../../data/suppliers";
import SupplierFilterBar from "../../components/suppliers/SupplierFilterBar";
import SupplierCard from "../../components/suppliers/SupplierCard";

export default function SuppliersList() {
  const [filtered, setFiltered] = useState(suppliers);

  const handleFilter = (query) => {
    const result = suppliers.filter((s) =>
      s.name.toLowerCase().includes(query.toLowerCase())
    );
    setFiltered(result);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Find Quality Suppliers Worldwide
      </h1>

      {/* 🔍 Filters */}
      <SupplierFilterBar onFilter={handleFilter} />

      {/* 🧾 Supplier Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((s) => (
          <SupplierCard key={s.id} supplier={s} />
        ))}
      </div>

      {/* 🟢 CTA Section */}
      <div className="mt-16 bg-[--color-primary-light] py-10 text-center rounded-xl">
        <h2 className="text-2xl font-semibold mb-4 text-gray-800">
          Are you a Supplier?
        </h2>
        <p className="text-gray-600 mb-6">
          Join our platform to connect with millions of global buyers.
        </p>
        <button className="bg-[--color-primary] text-white px-6 py-3 rounded-lg hover:bg-[--color-primary-dark] transition">
          Join as a Supplier
        </button>
      </div>
    </div>
  );
}
