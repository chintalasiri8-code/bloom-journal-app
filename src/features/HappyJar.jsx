import React, { useState } from "react";
import Navbar from "../components/Navbar"; // ✅ ADD THIS

export default function HappyJar() {
  const [text, setText] = useState("");
  const [list, setList] = useState([]);

  const save = () => {
    if (text.trim() === "") return;
    setList([...list, text]);
    setText("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] to-[#2a1f2f] text-white">
      
      {/* ✅ NAVBAR */}
      <Navbar />

      {/* ✅ MAIN CONTAINER */}
      <div className="flex flex-col items-center mt-10">

        {/* 🌸 CENTERED TITLE */}
        <h2 className="text-3xl text-pink-300 mb-6 font-[Poppins] tracking-wide text-center">
          🌷 Happy Jar
        </h2>

        {/* CONTENT BOX */}
        <div className="bg-white/10 p-6 rounded-xl w-[90%] max-w-xl">

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full p-3 text-black rounded-lg outline-none"
            placeholder="Write something happy..."
          />

          <button
            onClick={save}
            className="mt-3 bg-pink-400 px-5 py-2 rounded-lg text-black"
          >
            Save
          </button>

          <div className="mt-4 space-y-2">
            {list.map((item, i) => (
              <p key={i} className="bg-pink-200 text-black p-2 rounded-lg">
                {item}
              </p>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}