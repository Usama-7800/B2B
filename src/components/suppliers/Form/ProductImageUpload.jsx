import React, { useState } from "react";
import { Upload, X } from "lucide-react";

export default function ProductImageUpload({ onUpload }) {
  const [preview, setPreview] = useState([]);

  const handleFiles = (e) => {
    const files = Array.from(e.target.files);
    const urls = files.map((file) => URL.createObjectURL(file));
    setPreview(urls);
    onUpload(files);
  };

  const removeImage = (index) => {
    const newList = preview.filter((_, i) => i !== index);
    setPreview(newList);
    onUpload(newList);
  };

  return (
    <div>
      <label className="block text-gray-700 font-medium mb-2">
        Product Images
      </label>
      <input
        type="file"
        multiple
        onChange={handleFiles}
        className="hidden"
        id="productImage"
      />
      <label
        htmlFor="productImage"
        className="flex items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-green-500 transition"
      >
        <Upload className="w-6 h-6 text-gray-500 mr-2" />
        <span className="text-gray-500">Upload Images</span>
      </label>

      {/* Preview */}
      <div className="flex flex-wrap gap-4 mt-4">
        {preview.map((src, i) => (
          <div key={i} className="relative">
            <img
              src={src}
              alt="Preview"
              className="w-28 h-28 object-cover rounded-lg"
            />
            <button
              type="button"
              onClick={() => removeImage(i)}
              className="absolute top-1 right-1 bg-red-600 text-white rounded-full p-1"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
