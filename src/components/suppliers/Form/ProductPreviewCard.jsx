import React from "react";

export default function ProductPreviewCard({ product }) {
  if (!product.title) return <p className="text-gray-500">No product yet.</p>;

  return (
    <div className="border border-gray-200 rounded-lg p-4 shadow-sm">
      <h4 className="text-xl font-semibold text-gray-800 mb-2">
        {product.title}
      </h4>
      <p className="text-gray-600 text-sm mb-3">{product.description}</p>

      {product.images.length > 0 && (
        <div className="flex gap-2 mb-3">
          {product.images.map((img, i) => (
            <img
              key={i}
              src={typeof img === "string" ? img : URL.createObjectURL(img)}
              alt="Product"
              className="w-20 h-20 object-cover rounded-lg"
            />
          ))}
        </div>
      )}

      <p className="text-sm text-gray-700">
        <strong>Category:</strong> {product.category || "—"} <br />
        <strong>Price:</strong> ${product.price || "—"} <br />
        <strong>Stock:</strong> {product.stock || "—"} units
      </p>
    </div>
  );
}
