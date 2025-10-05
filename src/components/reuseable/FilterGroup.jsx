import React from "react";
import { ChevronDown } from "lucide-react";

export default function FilterGroup({ title, children }) {
  return (
    <div className="border-b border-gray-200 py-4">
      <div className="flex justify-between items-center cursor-pointer mb-2">
        <h4 className="font-semibold text-gray-800">{title}</h4>
        <ChevronDown size={18} className="text-gray-500" />
      </div>
      <div className="space-y-2 text-sm text-gray-600">{children}</div>
    </div>
  );
}
