import React, { useState } from "react";
import ProductCategorySelect from "./ProductCategorySelect";
import ProductPreviewCard from "./ProductPreviewCard";
import ProductImageUpload from "./ProductImageUpload";

export default function AddProductForm() {
  const [product, setProduct] = useState({
    title: "",
    description: "",
    category: "",
    price: "",
    minOrder: "",
    stock: "",
    tags: "",
    images: [],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (files) => {
    setProduct((prev) => ({ ...prev, images: files }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("✅ Product Added:", product);
    alert("Product added successfully!");
  };

  return (
    <div className="bg-white shadow-xl rounded-2xl p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        🛍️ Add New Product
      </h2>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Product Title
          </label>
          <input
            type="text"
            name="title"
            value={product.title}
            onChange={handleChange}
            placeholder="Enter product name"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Description */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Description
          </label>
          <textarea
            name="description"
            value={product.description}
            onChange={handleChange}
            placeholder="Enter product details"
            rows={4}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Category */}
        <ProductCategorySelect
          value={product.category}
          onChange={(value) => setProduct((p) => ({ ...p, category: value }))}
        />

        {/* Price & Stock */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Price ($)
            </label>
            <input
              type="number"
              name="price"
              value={product.price}
              onChange={handleChange}
              placeholder="100"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Min Order
            </label>
            <input
              type="number"
              name="minOrder"
              value={product.minOrder}
              onChange={handleChange}
              placeholder="10"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Stock
            </label>
            <input
              type="number"
              name="stock"
              value={product.stock}
              onChange={handleChange}
              placeholder="500"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        {/* Tags */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Tags / Keywords
          </label>
          <input
            type="text"
            name="tags"
            value={product.tags}
            onChange={handleChange}
            placeholder="e.g. wholesale, spray, security"
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-green-500"
          />
        </div>

        {/* Image Upload */}
        <ProductImageUpload onUpload={handleImageUpload} />

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-green-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Add Product
        </button>
      </form>

      {/* Preview Section */}
      <div className="mt-10">
        <h3 className="text-lg font-semibold text-gray-700 mb-3">Preview:</h3>
        <ProductPreviewCard product={product} />
      </div>
    </div>
  );
}
