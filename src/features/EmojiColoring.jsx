import React, { useState } from "react";

export default function EmojiColoring() {
  const [color, setColor] = useState("#ffcc00");

  return (
    <div className="bg-white/10 p-6 rounded-xl">
      <h2 className="text-pink-300 mb-3">😮 Emoji Coloring</h2>

      <input type="color" onChange={(e) => setColor(e.target.value)} />

      <div className="text-3xl mt-3" style={{ color }}>
        😊 😢 😡 😴
      </div>
    </div>
  );
}