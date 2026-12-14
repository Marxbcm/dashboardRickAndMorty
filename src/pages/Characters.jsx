
import { useEffect, useState } from "react";
import CharacterCard from "../components/CharacterCard";
import Loading from "../components/Loading";

function Characters() {
  const [personagens, setPersonagens] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [filtro, setFiltro] = useState("");

  
useEffect(() => {
  const controller = new AbortController();

  const temporizador = setTimeout(async () => {
    async function buscarPersonagens() {
      setCarregando(true);
      setErro("");

      try {
        const resposta = await fetch(
          `https://rickandmortyapi.com/api/character?page=${pagina}&name=${encodeURIComponent(filtro.trim())}`,
          { signal: controller.signal }
        );

        if (resposta.status === 404) {
          setPersonagens([]);
          setTotalPaginas(0);
          return;
        }

        if (!resposta.ok) {
          throw new Error("Não foi possível buscar os personagens.");
        }

        const dados = await resposta.json();

        setPersonagens(dados.results || []);
        setTotalPaginas(dados.info?.pages || 0);
      } catch (error) {
        if (error.name === "AbortError") return;

        setErro("Erro ao carregar personagens. Verifique sua conexão.");
        setPersonagens([]);
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false);
        }
      }
    }

    buscarPersonagens();
  }, 600);

  return () => {
    clearTimeout(temporizador);
    controller.abort();
  };
}, [pagina, filtro]);

  function pesquisarPersonagens(valor) {
    setPagina(1);
    setFiltro(valor);
  }

  return (
    <main className="page-container">
      <h1>Personagens</h1>

      <p className="page-description">
        Explore os personagens do universo Rick and Morty.
      </p>

      <input
        type="text"
        placeholder="Pesquisar personagem..."
        value={filtro}
        onChange={(e) => pesquisarPersonagens(e.target.value)}
        className="search-input"
      />

      {carregando && <Loading />}

      {erro && <p className="error-message">{erro}</p>}

      {!carregando && !erro && personagens.length === 0 && (
        <p>Nenhum personagem encontrado.</p>
      )}

      {!carregando && !erro && personagens.length > 0 && (
        <>
          <div className="characters-grid">
            {personagens.map((personagem) => (
              <CharacterCard
                key={personagem.id}
                personagem={personagem}
              />
            ))}
          </div>

          <div className="pagination">
            <button
              onClick={() => setPagina(pagina - 1)}
              disabled={pagina === 1}
            >
              Anterior
            </button>

            <span>
              Página {pagina} de {totalPaginas}
            </span>

            <button
              onClick={() => setPagina(pagina + 1)}
              disabled={pagina >= totalPaginas}
            >
              Próxima
            </button>
          </div>
        </>
      )}
    </main>
  );
}

export default Characters;
