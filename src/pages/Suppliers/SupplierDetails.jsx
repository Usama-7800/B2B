"use client";
import React from "react";
import { useParams } from "react-router-dom";
import { suppliers } from "../../data/suppliers";
import SupplierProductsGrid from "../../components/suppliers/SupplierProductsGrid";
import { CheckCircle } from "lucide-react";

export default function SupplierDetails() {
  const { id } = useParams();
  const supplier = suppliers.find((s) => s.id === Number(id));

  if (!supplier)
    return <div className="p-8 text-center">Supplier not found</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      {/* 🏢 Supplier Header */}
      <div className="bg-white rounded-xl shadow p-6 flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
        <img
          src={supplier.logo}
          alt={supplier.name}
          className="w-28 h-28 object-contain rounded-full"
        />
        <div>
          <h1 className="text-3xl font-bold mb-2">{supplier.name}</h1>
          <div className="flex items-center gap-2 text-[--color-primary]">
            <CheckCircle className="w-5 h-5" /> Verified Supplier
          </div>
          <p className="text-gray-600 mt-2">{supplier.experience}</p>
          <p className="text-sm text-gray-500">{supplier.country}</p>
        </div>
      </div>

      {/* 🧩 Product Showcase */}
      <SupplierProductsGrid products={supplier.products} />
    </div>
  );
}
