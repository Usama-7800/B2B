import React from "react";

export default function SupplierProductsGrid({ products }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Featured Products</h2>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-gray-100 rounded-xl shadow hover:shadow-lg transition"
          >
            <img
              src={p.image}
              alt={p.name}
              className="w-full h-40 object-cover rounded-t-xl"
            />
            <div className="p-4">
              <h3 className="font-medium text-gray-700">{p.name}</h3>
              <p className="text-primary font-semibold">${p.price}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
