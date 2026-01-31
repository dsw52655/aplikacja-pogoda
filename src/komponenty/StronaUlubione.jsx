import React from "react";
import { useSelector } from "react-redux";
import { miasta } from "../dane/miasta";
import KartaMiasta from "./KartaMiasta";

export default function StronaUlubione() {
  const fav = useSelector(s => s.ulubione.ids || []);
  const list = miasta.filter(m => fav.includes(m.id));

  return (
    <section>
      <h1>Ulubione</h1>
      {list.length === 0 ? (
        <div>Brak ulubionych</div>
      ) : (
        <div className="lista">
          {list.map(m => <KartaMiasta key={m.id} miasto={m} />)}
        </div>
      )}
    </section>
  );
}
