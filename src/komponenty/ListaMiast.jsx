import React, { useMemo, useState } from "react";
import { kraje } from "../dane/miasta";
import KartaMiasta from "./KartaMiasta";
import FormularzWyszukiwania from "./FormularzWyszukiwania";

export default function ListaMiast() {
  const [q, setQ] = useState("");

  const lista = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return kraje;
    return kraje
      .map(k => {
        const m = k.miasta.filter(x => x.nazwa.toLowerCase().includes(s));
        return { ...k, miasta: m };
      })
      .filter(k => k.miasta.length > 0);
  }, [q]);

  return (
    <section>
      <h1>Miasta według krajów</h1>
      <FormularzWyszukiwania value={q} onChange={setQ} />
      {lista.map(k => (
        <div key={k.id} style={{ marginBottom: 20 }}>
          <h2 style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 26 }}>{k.flaga}</span>
            <span>{k.nazwa}</span>
          </h2>
          <div className="lista">
            {k.miasta.map(m => <KartaMiasta key={m.id} miasto={m} />)}
          </div>
        </div>
      ))}
    </section>
  );
}
