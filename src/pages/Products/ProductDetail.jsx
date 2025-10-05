import React from "react";
import { useParams } from "react-router-dom";
import {
  ShieldCheck,
  MapPin,
  MessageSquare,
  Tag,
  Star,
  Package,
  Truck,
} from "lucide-react";
import { products } from "../../data/products.js";

export default function ProductDetail() {
  const { productId } = useParams();
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="min-h-screen bg-neutral-50 p-8 text-center text-xl text-accent-red">
        Error: Product with ID "{productId}" not found.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-lg">
        {/* Breadcrumb */}
        <div className="p-4 text-sm text-neutral-500 border-b border-neutral-100">
          Home &gt; {product.category} &gt;{" "}
          <span className="text-primary font-medium">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6">
          {/* Left: Image */}
          <div className="lg:col-span-5 space-y-4">
            <div className="border border-neutral-200 rounded-lg overflow-hidden">
              <img
                src={product.imageURL}
                alt={product.name}
                className="w-full object-cover"
              />
            </div>
          </div>

          {/* Center: Info */}
          <div className="lg:col-span-4 space-y-6">
            <h1 className="text-2xl font-bold text-white">{product.name}</h1>
            <p className="text-sm text-neutral-600">{product.description}</p>

            {/* Price Tiers */}
            <div className="bg-primary-light/30 p-4 rounded-lg border border-primary/40">
              <h3 className="text-lg font-semibold text-primary mb-2">
                Price Tiers (FOB)
              </h3>
              {product.pricingTiers?.map((tier, index) => (
                <div
                  key={index}
                  className="flex justify-between py-1 border-b border-neutral-100 last:border-b-0"
                >
                  <span className="text-neutral-700">
                    {tier.min}-{tier.max} {product.unit}
                  </span>
                  <span className="text-xl font-bold text-primary-dark">
                    ${parseFloat(tier.price).toFixed(2)}
                  </span>
                </div>
              ))}
            </div>

            {/* Info */}
            <div className="space-y-2 text-sm">
              <div className="flex items-center">
                <Package size={16} className="mr-2 text-neutral-400" />
                <span className="font-medium text-neutral-700">
                  Min. Order:
                </span>{" "}
                {product.minOrder} {product.unit}
              </div>
              <div className="flex items-center">
                <Truck size={16} className="mr-2 text-neutral-400" />
                <span className="font-medium text-neutral-700">
                  Trade Assurance:
                </span>{" "}
                Yes
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-3 pt-4">
              <button className="flex items-center justify-center w-full py-3 rounded-full bg-primary text-white font-bold text-lg hover:bg-primary-dark transition">
                <Tag size={20} className="mr-2" /> Get Latest Price
              </button>
              <button className="flex items-center justify-center w-full py-3 rounded-full border border-primary text-primary font-bold text-lg hover:bg-primary-light transition">
                <MessageSquare size={20} className="mr-2" /> Contact Supplier
              </button>
            </div>
          </div>

          {/* Right: Supplier Info */}
          <div className="lg:col-span-3">
            <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-lg sticky top-4 space-y-4">
              <div className="flex items-center justify-between border-b pb-3 mb-3">
                <h3 className="text-xl font-bold text-neutral-800">
                  {product.supplier.name}
                </h3>
                {product.supplier.isVerified && (
                  <ShieldCheck
                    size={24}
                    className="text-primary bg-primary-light p-0.5 rounded-full"
                    title="Verified Supplier"
                  />
                )}
              </div>

              <div className="space-y-2 text-sm text-neutral-600">
                <div className="flex items-center">
                  <MapPin size={16} className="mr-2 text-neutral-500" />
                  Supplier Location:{" "}
                  <span className="font-semibold ml-1">
                    {product.supplier.country}
                  </span>
                </div>
                <div className="flex items-center">
                  <Star
                    size={16}
                    className="mr-2 text-yellow-500 fill-yellow-500"
                  />
                  Years Online:{" "}
                  <span className="font-semibold ml-1">
                    {product.supplier.yearsOnline}+
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Details */}
        <div className="p-6 pt-0">
          <div className="border-t border-neutral-200 mt-6">
            <div className="flex space-x-6 border-b border-neutral-200">
              <button className="py-3 px-1 border-b-2 border-primary text-primary font-semibold">
                Product Details
              </button>
            </div>
            <div className="pt-6 space-y-4">
              <h4 className="text-lg font-bold text-white">
                Key Technical Specifications
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-2 text-sm text-neutral-700">
                {product.details &&
                  Object.entries(product.details).map(([key, value]) => (
                    <li key={key} className="flex">
                      <span className="w-32 font-medium capitalize text-neutral-500">
                        {key.replace(/([A-Z])/g, " $1")}:
                      </span>
                      <span className="font-semibold">{value}</span>
                    </li>
                  ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
