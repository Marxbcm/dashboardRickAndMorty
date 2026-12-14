
import { useEffect, useState } from "react";
import EpisodeCard from "../components/EpisodeCard";
import Loading from "../components/Loading";

function Episodes() {
  const [episodios, setEpisodios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [pagina, setPagina] = useState(1);
  const [totalPaginas, setTotalPaginas] = useState(0);
  const [filtro, setFiltro] = useState("");

  
useEffect(() => {
  const controller = new AbortController();

  const temporizador = setTimeout(async () => {
    async function buscarEpisodios() {
      setCarregando(true);
      setErro("");

      try {
        const resposta = await fetch(
          `https://rickandmortyapi.com/api/episode?page=${pagina}&name=${encodeURIComponent(filtro.trim())}`,
          { signal: controller.signal }
        );

        if (resposta.status === 404) {
          setEpisodios([]);
          setTotalPaginas(0);
          return;
        }

        if (!resposta.ok) {
          throw new Error("Não foi possível buscar os episódios.");
        }

        const dados = await resposta.json();

        setEpisodios(dados.results || []);
        setTotalPaginas(dados.info?.pages || 0);
      } catch (error) {
        if (error.name === "AbortError") return;

        setErro("Erro ao carregar episódios. Verifique sua conexão.");
        setEpisodios([]);
      } finally {
        if (!controller.signal.aborted) {
          setCarregando(false);
        }
      }
    }

    buscarEpisodios();
  }, 600);

  return () => {
    clearTimeout(temporizador);
    controller.abort();
  };
}, [pagina, filtro]);

  function pesquisarEpisodios(valor) {
    setPagina(1);
    setFiltro(valor);
  }

  return (
    <main className="page-container">
      <h1>Episódios</h1>

      <p className="page-description">
        Explore todos os episódios de Rick and Morty.
      </p>

      <input
        type="text"
        placeholder="Pesquisar episódio..."
        value={filtro}
        onChange={(e) => pesquisarEpisodios(e.target.value)}
        className="search-input"
      />

      {carregando && <Loading />}

      {erro && <p className="error-message">{erro}</p>}

      {!carregando && !erro && episodios.length === 0 && (
        <p>Nenhum episódio encontrado.</p>
      )}

      {!carregando && !erro && episodios.length > 0 && (
        <>
          <div className="episodes-grid">
            {episodios.map((episodio) => (
              <EpisodeCard
                key={episodio.id}
                episodio={episodio}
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

export default Episodes;
