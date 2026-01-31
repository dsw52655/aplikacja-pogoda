import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { przelaczUlubione } from "../sklep/ulubioneSlice";

export default function KartaMiasta({ miasto }) {
  const dispatch = useDispatch();
  const fav = useSelector(s => s.ulubione.ids || []);
  const isFav = fav.includes(miasto.id);

  return (
    <div className="karta">
      <div className="karta-gora">
        <Link to={`/miasto/${miasto.id}`} className="karta-nazwa">{miasto.nazwa}</Link>
        <button
          className="gwiazdka"
          onClick={() => dispatch(przelaczUlubione(miasto.id))}
          aria-label="ulubione"
        >
          {isFav ? "★" : "☆"}
        </button>
      </div>
      <div className="karta-tresc">
        <span className="ikona">{miasto.aktualne.ikona}</span>
        <div>
          <div className="temp">{miasto.aktualne.tempC} °C</div>
          <div className="opis">{miasto.aktualne.warunek}</div>
        </div>
      </div>
    </div>
  );
}
