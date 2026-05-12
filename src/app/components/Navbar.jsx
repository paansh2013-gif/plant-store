"use client";

import { FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";

export default function Navbar() {
  return (
    <nav className="w-full px-6 py-6 border-b border-zinc-900 bg-black/80 backdrop-blur-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-3xl font-bold tracking-wide">
          Plantify
        </h1>

        {/* Navigation */}
        <ul className="hidden lg:flex items-center gap-10 text-gray-300 text-sm">

          <li className="hover:text-green-400 transition">Home</li>
          <li className="hover:text-green-400 transition">Plants</li>
          <li className="hover:text-green-400 transition">New Arrivals</li>
          <li className="hover:text-green-400 transition">Contact</li>

        </ul>

        {/* Icons */}
        <div className="flex items-center gap-5 text-xl">

          <FiSearch className="hover:text-green-400 cursor-pointer transition" />
          <FiShoppingCart className="hover:text-green-400 cursor-pointer transition" />
          <FiUser className="hover:text-green-400 cursor-pointer transition" />

        </div>

      </div>
    </nav>
  );
}