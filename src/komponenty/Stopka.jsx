import React from "react";

export default function Stopka() {
  return (
    <footer className="stopka" role="contentinfo">
      <div className="stopka-kontener">
        <div className="autor">
          <div className="avatar" aria-hidden="true">👤</div>
          <div className="autor-info">
            <div className="autor-imie">Maciej C.</div>
            <div className="autor-detal">
              Student: 
              <a href="mailto:dsw52655@student.dsw.edu.pl" style={{ marginLeft: 6 }}>dsw52655@student.dsw.edu.pl</a>
            </div>
          </div>
        </div>

        <div className="meta">
          <div>Aplikacja Pogoda</div>
          <div className="wersja">Wersja: 0.997</div>
        </div>
      </div>
    </footer>
  );
}
