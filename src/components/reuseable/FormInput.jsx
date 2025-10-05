export default function FormInput({ label, placeholder, type = "text" }) {
  return (
    <div className="flex items-center">
      <label className="w-1/3 text-right text-gray-700 text-sm mr-4 font-normal">
        <span className="text-red-600 mr-1">*</span>
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="w-2/3 p-2 border border-gray-300 rounded-md focus:border-orange-500 focus:ring-orange-500 transition duration-150"
      />
    </div>
  );
}
