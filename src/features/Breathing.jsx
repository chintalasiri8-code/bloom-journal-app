import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";

export default function Breathing() {
  const [phase, setPhase] = useState("Inhale");

  useEffect(() => {
    const interval = setInterval(() => {
      setPhase((prev) =>
        prev === "Inhale" ? "Exhale" : "Inhale"
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] to-[#2a1f2f] text-white">
      
      <Navbar />

      {/* 🌸 TITLE */}
      <h1 className="text-4xl text-center text-pink-300 mt-6 font-[Poppins] tracking-wide">
        🌬️ Breathing Relaxation
      </h1>

      {/* 💫 CENTER CONTENT */}
      <div className="flex flex-col items-center justify-center mt-16">

        <div className="w-32 h-32 bg-pink-300 rounded-full flex items-center justify-center text-black text-xl font-semibold shadow-lg">
          {phase}
        </div>

        <p className="mt-4 text-gray-300">
          Follow the circle… breathe slowly
        </p>

      </div>
    </div>
  );
}