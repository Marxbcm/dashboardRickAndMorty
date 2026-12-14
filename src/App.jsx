
import { useState } from "react";

import Navbar from "./components/Navbar";
import Characters from "./pages/Characters";
import Episodes from "./pages/Episodes";

import "./App.css";

function App() {
  const [paginaAtual, setPaginaAtual] = useState("personagens");

  return (
    <div className="app">
      <Navbar
        paginaAtual={paginaAtual}
        setPaginaAtual={setPaginaAtual}
      />

      {paginaAtual === "personagens" ? (
        <Characters />
      ) : (
        <Episodes />
      )}

      <footer className="footer">
        <p>
          Rick and Morty Dashboard | Desenvolvido por Marx Beltrão
        </p>
      </footer>
    </div>
  );
}

export default App;
