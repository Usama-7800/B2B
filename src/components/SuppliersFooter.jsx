import React from "react";
import { Facebook, Linkedin, Twitter, Instagram, Mail } from "lucide-react";

const SupplierFooter = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 px-6 font-inter">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* 1️⃣ Company Info */}
        <div>
          <h3 className="text-white text-lg font-semibold mb-4">Alibaba.com</h3>
          <p className="text-sm leading-relaxed">
            Connecting global buyers and suppliers to empower trade and growth.
            Simplify your B2B business with reliable sourcing and verified
            partners.
          </p>
        </div>

        {/* 2️⃣ Quick Links */}
        <div>
          <h4 className="text-white text-base font-semibold mb-4">
            Quick Links
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/supplier/dashboard" className="hover:text-orange-400">
                Dashboard
              </a>
            </li>
            <li>
              <a href="/supplier/add-product" className="hover:text-orange-400">
                Add Product
              </a>
            </li>
            <li>
              <a href="/supplier/orders" className="hover:text-orange-400">
                Orders
              </a>
            </li>
            <li>
              <a href="/help" className="hover:text-orange-400">
                Help Center
              </a>
            </li>
          </ul>
        </div>

        {/* 3️⃣ Support */}
        <div>
          <h4 className="text-white text-base font-semibold mb-4">Support</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/contact" className="hover:text-orange-400">
                Contact Us
              </a>
            </li>
            <li>
              <a href="/privacy" className="hover:text-orange-400">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="/terms" className="hover:text-orange-400">
                Terms of Service
              </a>
            </li>
            <li>
              <a href="/returns" className="hover:text-orange-400">
                Return Policy
              </a>
            </li>
          </ul>
        </div>

        {/* 4️⃣ Social + Newsletter */}
        <div>
          <h4 className="text-white text-base font-semibold mb-4">
            Stay Connected
          </h4>
          <div className="flex space-x-3 mb-5">
            <a
              href="#"
              className="bg-gray-800 p-2 rounded-full hover:bg-orange-500 transition"
            >
              <Facebook size={16} />
            </a>
            <a
              href="#"
              className="bg-gray-800 p-2 rounded-full hover:bg-orange-500 transition"
            >
              <Linkedin size={16} />
            </a>
            <a
              href="#"
              className="bg-gray-800 p-2 rounded-full hover:bg-orange-500 transition"
            >
              <Twitter size={16} />
            </a>
            <a
              href="#"
              className="bg-gray-800 p-2 rounded-full hover:bg-orange-500 transition"
            >
              <Instagram size={16} />
            </a>
          </div>

          <form className="flex flex-col space-y-3">
            <div className="relative">
              <Mail
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="email"
                placeholder="Subscribe for updates"
                className="pl-10 pr-4 py-2 rounded-lg w-full text-gray-800 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <button
              type="submit"
              className="bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition font-medium"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Alibaba.com Supplier Portal — All rights
        reserved.
      </div>
    </footer>
  );
};

export default SupplierFooter;
