import React, { useRef, useState } from "react";
import Navbar from "../components/Navbar";

export default function Doodle() {
  const canvasRef = useRef(null);

  const [drawing, setDrawing] = useState(false);
  const [isEraser, setIsEraser] = useState(false);
  const [brushSize, setBrushSize] = useState(5);

  const start = (e) => {
    const ctx = canvasRef.current.getContext("2d");
    ctx.beginPath();
    ctx.moveTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    setDrawing(true);
  };

  const draw = (e) => {
    if (!drawing) return;

    const ctx = canvasRef.current.getContext("2d");

    ctx.lineWidth = brushSize;
    ctx.lineCap = "round";
    ctx.strokeStyle = isEraser ? "#FFFFFF" : "#000000";

    ctx.lineTo(e.nativeEvent.offsetX, e.nativeEvent.offsetY);
    ctx.stroke();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] to-[#2a1f2f] text-white">
      
      <Navbar />

      {/* 🌸 TITLE */}
      <h1 className="text-4xl text-center text-pink-300 mt-6 font-[Poppins] tracking-wide">
        ✏️ Google Canvas
      </h1>

      {/* 🎨 MAIN CONTENT */}
      <div className="flex flex-col items-center mt-8">

        {/* 🎚️ SIZE CONTROL */}
        <div className="flex items-center gap-4 mb-4">
          <span>Size:</span>
          <input
            type="range"
            min="2"
            max="30"
            value={brushSize}
            onChange={(e) => setBrushSize(e.target.value)}
          />
        </div>

        {/* 🧽 TOOL BUTTONS */}
        <div className="flex gap-4 mb-4">
          <button
            onClick={() => setIsEraser(false)}
            className="bg-green-300 text-black px-4 py-1 rounded-lg"
          >
            Brush
          </button>

          <button
            onClick={() => setIsEraser(true)}
            className="bg-pink-300 text-black px-4 py-1 rounded-lg"
          >
            Eraser
          </button>
        </div>

        {/* 🖼 CANVAS CENTER */}
        <canvas
          ref={canvasRef}
          width={500}
          height={300}
          className="bg-white rounded-xl shadow-lg"
          onMouseDown={start}
          onMouseMove={draw}
          onMouseUp={() => setDrawing(false)}
          onMouseLeave={() => setDrawing(false)}
        />

      </div>
    </div>
  );
}