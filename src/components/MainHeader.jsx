import React from "react";
import {
  MessageCircle,
  ShoppingCart,
  User,
  Camera,
  Menu,
  ChevronDown,
  Globe,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Dropdown, Menu as AntMenu } from "antd";
import { products } from "../data/products";

export default function MainHeader() {
  // ✅ Extract unique categories dynamically
  const categories = [...new Set(products.map((p) => p.category))];

  const PakistanFlag = () => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 450 300"
      className="w-5 h-3 mr-1"
    >
      <rect width="450" height="300" fill="#006600" />
      <rect width="100" height="300" fill="#fff" />
      <path
        fill="#fff"
        d="M298.39 150a75 75 0 11-125.79 59.87l-.02-99.74a75 75 0 11125.8 39.87z"
      />
    </svg>
  );

  // ✅ Dropdown menu for categories
  const categoryMenu = (
    <AntMenu
      items={categories.map((cat) => ({
        key: cat,
        label: <a href="#">{cat}</a>,
      }))}
    />
  );

  // ✅ Dummy dropdowns for other menu items
  const featuredMenu = (
    <AntMenu
      items={[
        { key: "1", label: <a href="#">Top Rated</a> },
        { key: "2", label: <a href="#">New Arrivals</a> },
        { key: "3", label: <a href="#">Discount Offers</a> },
      ]}
    />
  );

  const supplierMenu = (
    <AntMenu
      items={[
        { key: "1", label: <a href="#">China</a> },
        { key: "2", label: <a href="#">India</a> },
        { key: "3", label: <a href="#">Pakistan</a> },
        { key: "4", label: <a href="#">USA</a> },
      ]}
    />
  );

  return (
    <header className="w-full bg-primary shadow-xl font-sans">
      {/* --- Top Row --- */}
      <div className="max-w-7xl mx-auto px-4 pt-3 pb-2 flex justify-between items-center">
        <div className="hidden lg:flex justify-between items-center w-full">
          {/* Logo and Nav */}
          <div className="flex items-center space-x-6">
            <Link
              to="#"
              className="text-3xl font-extrabold tracking-tight text-white"
            >
              Alibaba.com
            </Link>

            {/* ✅ Dynamic Dropdown Navigation */}
            <nav className="flex items-center space-x-4 text-white">
              <Menu className="hidden w-5 h-5 cursor-pointer" />

              <Dropdown overlay={categoryMenu} trigger={["hover"]}>
                <a href="#" className="flex items-center">
                  All Categories <ChevronDown className="w-4 h-4 ml-1" />
                </a>
              </Dropdown>

              <Dropdown overlay={featuredMenu} trigger={["hover"]}>
                <a href="#" className="flex items-center">
                  Featured Selections <ChevronDown className="w-4 h-4 ml-1" />
                </a>
              </Dropdown>

              <Dropdown overlay={supplierMenu} trigger={["hover"]}>
                <a href="#" className="flex items-center">
                  Supplier Country/Region{" "}
                  <ChevronDown className="w-4 h-4 ml-1" />
                </a>
              </Dropdown>
            </nav>
          </div>

          {/* Utilities */}
          <div className="flex items-center space-x-4 text-sm">
            <div className="flex items-center text-white/90">
              Deliver to:
              <Link
                to="#"
                className="ml-1 flex items-center hover:text-white font-semibold transition-colors"
              >
                <PakistanFlag />
                PK
              </Link>
            </div>

            <Link
              to="#"
              className="flex items-center text-white/90 hover:text-white transition-colors"
            >
              <Globe className="w-4 h-4 mr-1" />
              English-USD
              <ChevronDown className="w-3 h-3 ml-1" />
            </Link>

            <div className="flex items-center space-x-4 text-white">
              <Link
                to="#"
                className="p-2 rounded-full hover:bg-primary-dark transition-all relative"
              >
                <MessageCircle className="w-6 h-6" />
                <span className="absolute top-0 right-0 h-2 w-2 rounded-full bg-accent-red border border-current"></span>
              </Link>
              <Link
                to="#"
                className="p-2 rounded-full hover:bg-primary-dark transition-all"
              >
                <ShoppingCart className="w-6 h-6" />
              </Link>
              <Link
                to="#"
                className="p-2 rounded-full hover:bg-primary-dark transition-all"
              >
                <User className="w-6 h-6" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* --- Middle Row --- */}
      <div className="hidden lg:block max-w-7xl mx-auto px-4 pb-2">
        <nav className="flex justify-end space-x-6 text-sm text-white">
          <Link to="#">Buyer Central</Link>
          <Link to="#">Help Center</Link>
          <Link to="#">App & extension</Link>
          <Link
            to="/suppliers"
            className="text-sm font-bold text-white hover:text-white transition-colors"
          >
            Become a supplier
          </Link>
        </nav>
      </div>

      {/* --- Search Input --- */}
      <div className="max-w-7xl mx-auto px-4 pb-8 pt-4">
        <div className="hidden lg:flex items-stretch space-x-3">
          <div className="flex-1 flex rounded-full bg-white text-neutral-800 h-14 shadow-lg overflow-hidden">
            <input
              type="text"
              placeholder="Search for products..."
              className="w-full h-full px-6 text-lg placeholder-neutral-400 focus:outline-none focus:ring-0 rounded-l-full"
            />
            <button className="w-36 h-full bg-neutral-800 hover:bg-neutral-900 text-white font-semibold text-lg flex items-center justify-center transition-colors rounded-r-full">
              Search
            </button>
          </div>

          <button className="w-48 h-14 bg-white text-neutral-800 rounded-full font-semibold text-lg flex items-center justify-center shadow-lg hover:bg-neutral-100 transition-colors">
            <Camera className="w-5 h-5 mr-2 text-accent-blue" />
            Image Search
          </button>
        </div>
      </div>
    </header>
  );
}
