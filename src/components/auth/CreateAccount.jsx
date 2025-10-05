import React, { useState } from "react";
import { ChevronDown, Gift } from "lucide-react";
import FormInput from "../reuseable/FormInput";
import TelephoneInput from "../reuseable/TelephoneInput";
import { useNavigate } from "react-router-dom";

// Mock data for the country selector
const mockCountries = [
  { name: "Pakistan", flag: "🇵🇰" },
  { name: "United States", flag: "🇺🇸" },
  { name: "China", flag: "🇨🇳" },
];

export default function CreateAccount() {
  const [role, setRole] = useState("Buyer");
  const [selectedCountry, setSelectedCountry] = useState(mockCountries[0]);
  const navigate = useNavigate();

  // ✅ Handle form submission with conditional redirect
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Account creation attempted with role:", role);

    // Redirect conditionally based on trade role
    if (role === "Buyer") {
      navigate("/products"); // Redirect to ProductList page
    } else if (role === "Seller") {
      navigate("/suppliers"); // Redirect to SuppliersList page
    } else {
      alert("Please select a valid trade role.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-inter">
      <header className="bg-white border-b border-gray-200 py-4 shadow-sm">
        <div className="max-w-4xl mx-auto flex justify-between items-center px-4">
          <div className="text-2xl font-bold text-orange-600 flex items-center">
            Alibaba.com
          </div>
          <div className="relative inline-flex items-center">
            <select
              className="appearance-none bg-white border border-gray-300 py-1.5 pl-3 pr-8 rounded-md text-gray-800 text-base cursor-pointer focus:outline-none"
              defaultValue="English"
            >
              <option value="English">English</option>
              <option value="Spanish">Español</option>
              <option value="Chinese">中文</option>
            </select>
            <ChevronDown
              size={16}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-600 pointer-events-none"
            />
          </div>
        </div>
      </header>

      <main className="py-10">
        <div className="max-w-2xl mx-auto px-4">
          <div className="w-full">
            {/* FREE SHIPPING Banner */}
            <div className="bg-orange-100/70 border border-orange-200 rounded-lg p-3 mb-8 flex items-center justify-center text-sm text-orange-700 shadow-inner">
              <Gift size={18} className="mr-2 text-orange-500" />
              FREE shipping on your first order
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Country/Region Selector */}
              <div className="flex items-center">
                <label className="w-1/3 text-right text-gray-700 text-sm mr-4 font-normal">
                  <span className="text-red-600 mr-1">*</span>Country / Region
                </label>
                <div className="w-2/3 relative">
                  <select
                    value={selectedCountry.name}
                    onChange={(e) =>
                      setSelectedCountry(
                        mockCountries.find((c) => c.name === e.target.value)
                      )
                    }
                    className="appearance-none w-full py-2 px-3 border border-gray-300 rounded-md bg-white text-gray-700 pr-10 cursor-pointer focus:border-orange-500 focus:ring-orange-500 transition duration-150"
                  >
                    {mockCountries.map((country) => (
                      <option key={country.name} value={country.name}>
                        {country.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    size={20}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none"
                  />
                </div>
              </div>

              {/* Trade Role Selector */}
              <div className="flex items-center pt-4">
                <label className="w-1/3 text-right text-gray-700 text-sm mr-4 font-normal">
                  <span className="text-red-600 mr-1">*</span>Please select
                  trade role
                </label>
                <div className="flex space-x-6 w-2/3 text-sm">
                  {["Buyer", "Seller"].map((r) => (
                    <label
                      key={r}
                      className="inline-flex items-center cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="tradeRole"
                        value={r}
                        checked={role === r}
                        onChange={() => setRole(r)}
                        className="form-radio h-4 w-4 text-orange-500 border-gray-300 focus:ring-orange-500"
                      />
                      <span className="ml-2 text-gray-700">{r}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Email / Password / Company / Other Inputs */}
              <div className="space-y-4 pt-4">
                <FormInput
                  label="Email"
                  placeholder="Your email will be set as account name"
                  type="email"
                />
                <FormInput
                  label="Password"
                  placeholder="Set the login password"
                  type="password"
                />
                <FormInput
                  label="Confirm password"
                  placeholder="Enter your login password again to continue"
                  type="password"
                />
              </div>

              <FormInput
                label="Company Name"
                placeholder="Enter your company name here"
              />

              <div className="flex items-center">
                <label className="w-1/3 text-right text-gray-700 text-sm mr-4 font-normal">
                  <span className="text-red-600 mr-1">*</span>Full name
                </label>
                <div className="flex space-x-2 w-2/3">
                  <input
                    type="text"
                    placeholder="Please enter your first name"
                    className="flex-1 p-2 border border-gray-300 rounded-md"
                  />
                  <input
                    type="text"
                    placeholder="Please enter your last name"
                    className="flex-1 p-2 border border-gray-300 rounded-md"
                  />
                </div>
              </div>

              <TelephoneInput label="Tel" />

              {/* Agreement Checkbox */}
              <div className="flex pt-4">
                <div className="w-1/3"></div>
                <label className="flex items-start w-2/3 text-xs text-gray-600">
                  <input
                    type="checkbox"
                    required
                    className="mt-1 h-4 w-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500"
                  />
                  <span className="ml-2 leading-relaxed">
                    I agree to the{" "}
                    <a href="#" className="text-blue-600 hover:underline mx-1">
                      Terms of Use
                    </a>{" "}
                    and{" "}
                    <a href="#" className="text-blue-600 hover:underline ml-1">
                      Privacy Policy
                    </a>
                    .
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <div className="flex pt-6">
                <div className="w-1/3"></div>
                <button
                  type="submit"
                  className="w-2/3 bg-orange-600 text-white font-semibold py-3 rounded-full hover:bg-orange-700 transition duration-200 shadow-md"
                >
                  Create an account
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
