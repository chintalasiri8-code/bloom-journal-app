import React from "react";
import { useNavigate } from "react-router-dom";

function MoodCard({ emoji, label, route }) {
  const navigate = useNavigate();

  return (
    <div
      onClick={() => navigate(route)}
      className="bg-white w-40 h-28 rounded-2xl shadow-sm flex flex-col items-center justify-center cursor-pointer hover:shadow-md hover:scale-105"
    >
      <div className="text-3xl">{emoji}</div>
      <div className="mt-2 font-medium">{label}</div>
    </div>
  );
}

export default MoodCard;