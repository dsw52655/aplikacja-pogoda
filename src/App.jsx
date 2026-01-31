import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import ListaMiast from "./komponenty/ListaMiast";
import SzczegolyMiasta from "./komponenty/SzczegolyMiasta";
import StronaUlubione from "./komponenty/StronaUlubione";
import Stopka from "./komponenty/Stopka";
import { useDispatch, useSelector } from "react-redux";
import { przelaczMotyw } from "./sklep/ustawieniaSlice";

export default function App() {
  const dispatch = useDispatch();
  const motyw = useSelector(s => s.ustawienia.motyw);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", motyw);
  }, [motyw]);

  return (
    <BrowserRouter>
      <div className="app-container">
        <header className="app-header">
          <nav>
            <Link to="/">Lista miast</Link> | <Link to="/ulubione">Ulubione</Link>
          </nav>
          <div className="header-actions">
            <button
              className="motyw-przycisk"
              onClick={() => dispatch(przelaczMotyw())}
              aria-label="Przełącz motyw"
            >
              {motyw === "dark" ? "🌙" : "☀️"}
            </button>
          </div>
        </header>

        <main className="app-main">
          <Routes>
            <Route path="/" element={<ListaMiast />} />
            <Route path="/miasto/:id" element={<SzczegolyMiasta />} />
            <Route path="/ulubione" element={<StronaUlubione />} />
          </Routes>
        </main>

        <Stopka />
      </div>
    </BrowserRouter>
  );
}
