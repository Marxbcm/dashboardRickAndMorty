
function Navbar({ paginaAtual, setPaginaAtual }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <span>🛸</span>
        <h2>Rick & Morty</h2>
      </div>

      <div className="navbar-links">
        <button
          className={paginaAtual === "personagens" ? "ativo" : ""}
          onClick={() => setPaginaAtual("personagens")}
        >
          Personagens
        </button>

        <button
          className={paginaAtual === "episodios" ? "ativo" : ""}
          onClick={() => setPaginaAtual("episodios")}
        >
          Episódios
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
