import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="w-full px-10 py-4 flex justify-between items-center bg-[#f8f1f4] border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      
      {/* 🌷 TITLE */}
      <h1 className="text-2xl font-semibold flex items-center gap-2 text-pink-500">
        🌷 Bloom Journal
      </h1>

      {/* 🔗 LINKS */}
      <div className="flex gap-8 text-md items-center">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/profile">Profile</Link>

        {/* 🔍 SEARCH */}
        <input
          type="text"
          placeholder="Search..."
          className="px-3 py-1 rounded-lg border text-black outline-none"
        />
      </div>

    </div>
  );
}

export default Navbar;