import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Activities from "./pages/Activities";

import Mandala from "./features/Mandala";
import Doodle from "./features/Doodle";
import HappyJar from "./features/HappyJar";
import EmojiColoring from "./features/EmojiColoring";
import Breathing from "./features/Breathing";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home Page */}
        <Route path="/" element={<Home />} />

        {/* Activities Page */}
        <Route path="/activities" element={<Activities />} />

        {/* Feature Pages */}
        <Route path="/mandala" element={<Mandala />} />
        <Route path="/doodle" element={<Doodle />} />
        <Route path="/happyjar" element={<HappyJar />} />
        <Route path="/emoji" element={<EmojiColoring />} />
        <Route path="/breathing" element={<Breathing />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;