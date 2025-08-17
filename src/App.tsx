import { useState } from "react";
import "./App.css";
import CalculSection from "./components/CalculeSection";
function App() {
  const [nom, setNom] = useState("");
  const [noms, setNoms] = useState<string[]>([]);
  const [message, setMessage] = useState("");

  const ajouterNom = () => {
    if (nom.trim() !== "") {
      setNoms([...noms, nom.trim()]);
      setNom("");
    }
  };

  const enregistrerDansLocalStorage = () => {
    localStorage.setItem("noms", JSON.stringify(noms));
    setMessage("Noms enregistrés dans le localStorage !");
  };

  return (
    <>
      <div style={{ padding: 40, fontFamily: "Arial" }}>
        <h1>Ajouter des noms</h1>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          placeholder="Entrez un nom"
          style={{ padding: 8, marginRight: 8 }}
        />
        <button onClick={ajouterNom} style={{ marginRight: 4 }}>
          Ajouter
        </button>
        <button onClick={enregistrerDansLocalStorage}>
          Enregistrer dans le localStorage
        </button>
        <div style={{ marginTop: 20 }}>
          <h2>Liste des noms :</h2>
          <ul style={{ listStyleType: "none", paddingLeft: 0 }}>
            {noms.map((n: string, idx: number) => (
              <li key={idx}>{n}</li>
            ))}
          </ul>
        </div>
        {message && <p style={{ marginTop: 20 }}>{message}</p>}
      </div>
      <div>
        <CalculSection />
      </div>
    </>
  );
}

export default App;
