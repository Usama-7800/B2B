export default function TelephoneInput({ label }) {
  return (
    <div className="flex items-center">
      <label className="w-1/3 text-right text-gray-700 text-sm mr-4 font-normal">
        <span className="text-red-600 mr-1">*</span>
        {label}
      </label>
      <div className="flex space-x-2 w-2/3">
        {/* Country Code */}
        <input
          type="text"
          defaultValue="92"
          className="w-1/5 p-2 border border-gray-300 rounded-md text-center"
          maxLength="4"
          aria-label="Country Code"
        />
        {/* Area Code */}
        {/* <input
          type="text"
          placeholder="area"
          className="w-1/5 p-2 border border-gray-300 rounded-md"
          aria-label="Area Code"
        /> */}
        {/* Phone Number */}
        <input
          type="text"
          max={10}
          min={10}
          placeholder="phone number"
          className="w-3/5 p-2 border border-gray-300 rounded-md"
          aria-label="Phone Number"
        />
      </div>
    </div>
  );
}
