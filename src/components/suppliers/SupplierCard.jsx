import React from "react";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";

export default function SupplierCard({ supplier }) {
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition p-4 text-center">
      <img
        src={supplier.logo}
        alt={supplier.name}
        className="w-20 h-20 mx-auto object-contain mb-3 rounded-full"
      />
      <h3 className="font-semibold text-gray-800 mb-1">{supplier.name}</h3>
      <p className="text-sm text-gray-500">{supplier.category}</p>
      <div className="flex items-center justify-center gap-1 mt-2 text-primary">
        <CheckCircle className="w-4 h-4" />
        {supplier.verified ? "Verified" : "Unverified"}
      </div>
      <div className="flex items-center justify-center text-sm text-gray-500 mt-1">
        <img
          src={`https://flagcdn.com/w20/${supplier.countryCode}.png`}
          alt={supplier.country}
          className="w-4 h-4 rounded-full mr-1"
        />
        {supplier.country}
      </div>
      <p className="text-xs text-gray-400 mt-1">{supplier.experience}</p>

      <Link
        to={`/supplier/${supplier.id}`}
        className="block mt-3 bg-primary text-white py-2 rounded-lg hover:bg-primary transition"
      >
        View Profile
      </Link>
    </div>
  );
}
