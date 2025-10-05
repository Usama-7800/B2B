"use client";
import React from "react";
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="w-full bg-primary text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* 🔹 Logo */}
        <Link
          href="#"
          className="text-3xl font-extrabold tracking-tight text-white hover:opacity-90 transition"
        >
          Alibaba<span className="text-[--color-accent-yellow]">.com</span>
        </Link>

        {/* 🔸 Navigation Links */}
        <nav className="flex items-center gap-6 text-sm font-medium">
          <Link
            to="/login"
            className="hover:text-[--color-accent-yellow] transition-colors"
          >
            Login
          </Link>
          <Link
            to="/create-account"
            className="bg-white text-primary px-4 py-2 rounded-lg hover:bg-gray-100 transition"
          >
            Sign Up
          </Link>
        </nav>
      </div>
    </header>
  );
}
