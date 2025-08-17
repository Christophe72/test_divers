import { useState } from "react";

function CalculeSection() {
  const [puissance, setPuissance] = useState("");
  const [tension, setTension] = useState("");
  const [cosphi, setCosphi] = useState("");
  const [intensite, setIntensite] = useState<number | null>(null);

  const calculerIntensite = (e: React.FormEvent) => {
    e.preventDefault();
    const p = parseFloat(puissance);
    const u = parseFloat(tension);
    const c = parseFloat(cosphi);
    if (p > 0 && u > 0 && c > 0) {
      setIntensite(p / (u * c));
    } else {
      setIntensite(null);
    }
  };

  return (
    <div style={{ padding: 20, maxWidth: 400 }}>
      <h2>Calculer l'intensité d'un disjoncteur</h2>
      <form onSubmit={calculerIntensite}>
        <div style={{ marginBottom: 10 }}>
          <label>Puissance (W) : </label>
          <input
            type="number"
            value={puissance}
            onChange={(e) => setPuissance(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Tension (V) : </label>
          <input
            type="number"
            value={tension}
            onChange={(e) => setTension(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: 10 }}>
          <label>Cos φ : </label>
          <input
            type="number"
            step="0.01"
            value={cosphi}
            onChange={(e) => setCosphi(e.target.value)}
            required
          />
        </div>
        <button type="submit">Calculer</button>
      </form>
      {intensite !== null && (
        <div style={{ marginTop: 20 }}>
          <strong>Intensité du disjoncteur : {intensite.toFixed(2)} A</strong>
        </div>
      )}
    </div>
  );
}

export default CalculeSection;
