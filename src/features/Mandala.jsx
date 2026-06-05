import React, { useRef, useState, useEffect } from "react";
import Navbar from "../components/Navbar";

export default function Mandala() {
  const canvasRef = useRef(null);

  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState("#FF69B4");
  const [isEraser, setIsEraser] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const mandalas = [
    "/mandalas/mandala1.jpg",
    "/mandalas/mandala2.jpg"
  ];

  const colors = [
    "#000","#FFF","#FF0000","#00FF00","#0000FF",
    "#FFFF00","#FFA500","#800080","#FFC0CB","#A52A2A",
    "#FF69B4","#DB7093","#C71585","#F08080","#FA8072",
    "#FFA07A","#FF7F50","#FFD700","#FF8C00","#FF4500",
    "#ADFF2F","#00FA9A","#2E8B57","#1E90FF","#4169E1"
  ];

  const loadMandala = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const img = new Image();
    img.src = mandalas[currentIndex];

    img.onload = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    canvas.width = 500;
    canvas.height = 500;

    ctx.lineCap = "round";
    ctx.lineWidth = 5;

    loadMandala();
  }, [currentIndex]);

  const draw = (e) => {
    if (!drawing) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    ctx.strokeStyle = isEraser ? "#FFFFFF" : color;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a1a1a] to-[#2a1f2f] text-white">
      <Navbar />

      <div className="flex flex-col items-center p-6">

        <h1 className="text-5xl font-serif text-pink-300 mb-6">
          🎨 Mandala Magic 🌸
        </h1>

        {/* ✨ ARROWS (NOT BUTTONS) */}
        <div className="flex items-center gap-6 mb-4">

          <span
            onClick={() =>
              setCurrentIndex(currentIndex === 0 ? mandalas.length - 1 : currentIndex - 1)
            }
            className="text-4xl text-pink-400 cursor-pointer hover:scale-125"
          >
            ⬅️
          </span>

          <span>
            {currentIndex + 1} / {mandalas.length}
          </span>

          <span
            onClick={() =>
              setCurrentIndex((currentIndex + 1) % mandalas.length)
            }
            className="text-4xl text-pink-400 cursor-pointer hover:scale-125"
          >
            ➡️
          </span>

        </div>

        <canvas
          ref={canvasRef}
          className="bg-white rounded-xl shadow-lg cursor-crosshair"
          onMouseDown={() => setDrawing(true)}
          onMouseUp={() => setDrawing(false)}
          onMouseMove={draw}
          onMouseLeave={() => setDrawing(false)}
        />

        {/* 🎨 COLORS */}
        <div className="mt-6 flex flex-wrap gap-2 max-w-xl justify-center">
          {colors.map((c, i) => (
            <div
              key={i}
              onClick={() => {
                setColor(c);
                setIsEraser(false);
              }}
              style={{ backgroundColor: c }}
              className="w-8 h-8 rounded-full border cursor-pointer"
            />
          ))}
        </div>

        {/* CONTROLS */}
        <div className="mt-6 flex gap-4">

          <button onClick={() => setIsEraser(true)} className="bg-pink-400 text-black px-4 py-2 rounded-xl">
            🧽 Eraser
          </button>

          <button onClick={loadMandala} className="bg-yellow-300 text-black px-4 py-2 rounded-xl">
            🔄 Reset
          </button>

        </div>

      </div>
    </div>
  );
}