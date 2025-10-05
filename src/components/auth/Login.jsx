import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  Chrome,
  Facebook,
  Linkedin,
  ChevronDown,
} from "lucide-react";
import loginBanner from "../../assets/images/login.avif";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [globalError, setGlobalError] = useState(null);

  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!email.trim()) newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(email))
      newErrors.email = "Enter a valid email address.";

    if (!password.trim()) newErrors.password = "Password is required.";
    else if (password.length < 6)
      newErrors.password = "Password must be at least 6 characters.";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setGlobalError(null);
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      if (email === "test@example.com" && password === "123456") {
        localStorage.setItem("isLoggedIn", "true");
        navigate("/products");
      } else {
        setGlobalError("Invalid credentials. Try test@example.com / 123456");
      }
    }
  };

  return (
    <div className="h-screen bg-gray-50 font-inter flex flex-col overflow-hidden">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 h-16 shadow-sm flex items-center">
        <div className="max-w-4xl mx-auto flex justify-between items-center px-4 w-full">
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

      {/* Main */}
      <main className="flex flex-1 overflow-hidden">
        {/* Left Side */}
        <div className="w-1/2 h-full">
          <img
            src={loginBanner}
            alt="Login Banner"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right Side */}
        <div className="w-1/2 h-full flex items-center justify-center bg-white">
          <div className="max-w-sm w-full bg-white p-8 rounded-xl relative">
            <h2 className="text-3xl font-normal text-gray-800 mb-8 text-center">
              Sign in
            </h2>

            {globalError && (
              <div className="p-3 mb-4 text-sm text-red-700 bg-red-100 rounded-lg">
                {globalError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email */}
              <div>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className={`block w-full px-4 py-3 border rounded-lg focus:border-orange-500 placeholder-gray-400 transition ${
                    errors.email ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Email address"
                />
                {errors.email && (
                  <p className="text-sm text-red-600 mt-1">{errors.email}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <div className="relative">
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`block w-full px-4 py-3 border rounded-lg focus:border-orange-500 placeholder-gray-400 transition ${
                      errors.password ? "border-red-500" : "border-gray-300"
                    }`}
                    placeholder="Password"
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <Eye className="w-5 h-5" />
                    ) : (
                      <EyeOff className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-sm text-red-600 mt-1">{errors.password}</p>
                )}
              </div>

              {/* Forgot Password */}
              <div className="flex justify-end text-sm">
                <a
                  href="/forgot-password"
                  className="text-blue-600 hover:text-blue-500"
                >
                  Forgot password?
                </a>
              </div>

              {/* Continue */}
              <button
                type="submit"
                className="w-full py-3 rounded-lg shadow-sm text-white bg-orange-500 hover:bg-orange-600 transition font-semibold"
              >
                Continue
              </button>
            </form>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="mx-4 text-gray-400 text-sm">OR</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>

            {/* Social Buttons */}
            <div className="flex justify-center space-x-4">
              <button className="p-3 border border-gray-300 rounded-full text-gray-500 hover:bg-gray-50">
                <Chrome className="w-5 h-5" />
              </button>
              <button className="p-3 border border-gray-300 rounded-full text-gray-500 hover:bg-gray-50">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="p-3 border border-gray-300 rounded-full text-gray-500 hover:bg-gray-50">
                <Linkedin className="w-5 h-5" />
              </button>
            </div>

            {/* Create Account */}
            <p className="mt-8 text-center text-gray-600 text-sm">
              New to Alibaba.com?{" "}
              <a
                href="/create-account"
                className="text-blue-600 hover:text-blue-500"
              >
                Create an account
              </a>
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Login;
