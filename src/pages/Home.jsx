import React from "react";
import MoodCard from "../components/MoodCard";

function Home() {
  return (
    <div>

      {/* 🌸 HERO SECTION */}
      <div className="flex flex-col items-center justify-center mt-16">

        <h1 className="text-6xl font-bold text-gray-300">
          Bloom Journal 🌷
        </h1>

        <p className="mt-4 text-lg text-center text-gray-600">
          Nurture your thoughts,<br />one petal at a time.
        </p>

        <button className="mt-6 px-6 py-3 bg-[#d88fa1] text-white rounded-xl shadow-md hover:scale-105">
          Start Reflecting
        </button>

      </div>

      {/* 💭 QUESTION */}
      <h2 className="text-center mt-20 text-gray-300 text-lg">
        How was your day today?
      </h2>

      {/* 😊 MOOD CARDS */}
      <div className="mt-10 flex flex-wrap justify-center gap-8">

        <MoodCard emoji="😊" label="Happy" route="/activities" />
        <MoodCard emoji="😌" label="Calm" route="/activities" />
        <MoodCard emoji="💪" label="Productive" route="/activities" />
        <MoodCard emoji="😔" label="Sad" route="/activities" />
        <MoodCard emoji="😴" label="Tired" route="/activities" />
        <MoodCard emoji="😰" label="Stressed" route="/activities" />

      </div>

    </div>
  );
}

export default Home;