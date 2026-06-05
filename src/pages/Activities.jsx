import React from "react";
import { useNavigate } from "react-router-dom";

function Activities() {
  const navigate = useNavigate();

  const activities = [
    { id: 1, name: "Mandala", emoji: "🎨", path: "/mandala" },
    { id: 2, name: "Doodle", emoji: "✏️", path: "/doodle" },
    { id: 3, name: "Happy Jar", emoji: "💌", path: "/happyjar" },
    { id: 4, name: "Color Therapy", emoji: "🖼️", path: "/emoji" },
    { id: 5, name: "Breathing", emoji: "🌬", path: "/breathing" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] to-[#2a1f2f] text-white p-10">

      <h1 className="text-4xl font-serif text-center mb-2">
        🌸 Choose Your Activity
      </h1>

      <p className="text-center text-gray-400 mb-10 italic">
        Pick a gentle moment for yourself ✨
      </p>

      <div className="flex flex-wrap justify-center gap-10">

        {activities.map((act) => (
          <div
            key={act.id}
            onClick={() => navigate(act.path)}
            className="w-56 h-40 bg-[#f8d7da] text-black rounded-3xl shadow-lg flex flex-col items-center justify-center cursor-pointer hover:scale-105 transition-all"
          >
            <h2 className="text-lg font-bold">
              {act.id}. {act.name}
            </h2>

            <p className="text-3xl mt-2">{act.emoji}</p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default Activities;