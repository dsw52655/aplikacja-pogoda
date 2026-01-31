import React from "react";
import { useParams } from "react-router-dom";
import { kraje } from "../dane/miasta";
import { useSelector } from "react-redux";

function formatTemp(c, unit) {
  if (unit === "C") return `${c} °C`;
  if (unit === "F") return `${Math.round(c * 9/5 + 32)} °F`;
  if (unit === "K") return `${Math.round(c + 273.15)} K`;
  return `${c} °C`;
}

export default function SzczegolyMiasta() {
  const { id } = useParams();
  const unit = useSelector(s => s.ustawienia.jednostka || "C");
  const idNum = Number(id);

  let city = null;
  for (const k of kraje) {
    const found = k.miasta.find(m => m.id === idNum);
    if (found) {
      city = found;
      break;
    }
  }

  if (!city) return <div>Miasto nie znalezione</div>;

  return (
    <section>
      <h2>{city.nazwa}</h2>
      <div className="szczegoly">
        <div className="aktualne">
          <div className="ikona-duza">{city.aktualne.ikona}</div>
          <div className="temp-duza">{formatTemp(city.aktualne.tempC, unit)}</div>
          <div className="warunek">{city.aktualne.warunek}</div>
        </div>

        <div className="dane-dodatkowe">
          <div>Opady: {city.aktualne.prawdopodobienstwoOpadow}% {city.aktualne.rodzajOpadow} {city.aktualne.iloscMm} mm</div>
          <div>Wiatr: {city.aktualne.wiatr.predkosc} km/h {city.aktualne.wiatr.kierunek}</div>
          <div>Zachmurzenie: {city.aktualne.zachmurzenie}%</div>
        </div>

        <h3>Prognoza na 5 dni</h3>
        <ul className="prognoza">
          {city.prognoza.map((p, i) => (
            <li key={i}>{p.dzien}: {p.ikona} {formatTemp(p.tempC, unit)}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
