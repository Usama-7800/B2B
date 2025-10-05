import React from "react";
import {
  PlusCircle,
  Package,
  MessageCircle,
  Bell,
  User,
  ChevronDown,
  Settings,
  LogOut,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Dropdown, Menu as AntMenu } from "antd";

export default function SupplierHeader() {
  // 🧠 Menu for "My Products"
  const productMenu = (
    <AntMenu
      items={[
        {
          key: "1",
          label: <Link to="#">My Products</Link>,
        },
        {
          key: "2",
          label: <Link to="#">Add New Product</Link>,
        },
      ]}
    />
  );

  // 🧠 Menu for user profile dropdown
  const userMenu = (
    <AntMenu
      items={[
        {
          key: "1",
          label: (
            <Link to="#" className="flex items-center gap-2">
              <User className="w-4 h-4" /> Profile
            </Link>
          ),
        },
        {
          key: "2",
          label: (
            <Link to="#" className="flex items-center gap-2">
              <Settings className="w-4 h-4" /> Settings
            </Link>
          ),
        },
        {
          type: "divider",
        },
        {
          key: "3",
          label: (
            <button className="flex items-center gap-2 text-red-500 hover:text-red-600 w-full text-left">
              <LogOut className="w-4 h-4" /> Logout
            </button>
          ),
        },
      ]}
    />
  );

  return (
    <header className="w-full bg-white shadow-md border-b border-gray-100 font-sans sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
        {/* 🔵 Left: Logo */}
        <div className="flex items-center gap-3">
          <Link
            to="/supplier"
            className="text-2xl font-extrabold text-primary tracking-tight"
          >
            Alibaba Supplier
          </Link>
        </div>

        {/* 🟢 Center: Navigation */}
        <nav className="hidden md:flex items-center gap-6 text-gray-700 font-medium">
          <Dropdown overlay={productMenu} trigger={["hover"]}>
            <a
              href="#"
              className="flex items-center hover:text-primary transition"
            >
              <Package className="w-4 h-4 mr-1" /> Products
              <ChevronDown className="w-4 h-4 ml-1" />
            </a>
          </Dropdown>

          <Link
            to="#"
            className="flex items-center hover:text-primary transition"
          >
            <MessageCircle className="w-4 h-4 mr-1" /> Inquiries
          </Link>

          <Link
            to="#"
            className="flex items-center hover:text-primary transition"
          >
            <Package className="w-4 h-4 mr-1" /> Orders
          </Link>
        </nav>

        {/* 🟣 Right: Action buttons */}
        <div className="flex items-center gap-4">
          {/* Add Product button */}
          <Link
            to="/supplier/add-product"
            className="hidden sm:flex items-center bg-primary hover:bg-green-600 text-white px-4 py-2 rounded-full transition"
          >
            <PlusCircle className="w-4 h-4 mr-2" /> Add Product
          </Link>

          {/* Notifications */}
          <button className="relative p-2 rounded-full hover:bg-gray-100 transition">
            <Bell className="w-5 h-5 text-gray-700" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
          </button>

          {/* Messages */}
          <Link
            to="#"
            className="relative p-2 rounded-full hover:bg-gray-100 transition"
          >
            <MessageCircle className="w-5 h-5 text-gray-700" />
            <span className="absolute top-1 right-1 h-2 w-2 bg-primary rounded-full"></span>
          </Link>

          {/* User Dropdown */}
          <Dropdown overlay={userMenu} trigger={["click"]}>
            <button className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1.5 hover:bg-gray-100 transition">
              <User className="w-4 h-4 text-gray-700" />
              <ChevronDown className="w-3 h-3 text-gray-600" />
            </button>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}
