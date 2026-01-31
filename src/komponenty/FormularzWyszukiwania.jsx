import React from "react";

export default function FormularzWyszukiwania({ value, onChange }) {
  return (
    <div className="wyszukiwarka" style={{ marginBottom: 16 }}>
      <input
        type="text"
        placeholder="Szukaj miasta"
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}
