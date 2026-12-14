
function EpisodeCard({ episodio }) {
  if (!episodio) {
    return null;
  }

  return (
    <div className="episode-card">
      <div className="episode-header">
        <span>{episodio.episode || "Código indisponível"}</span>
      </div>

      <div className="episode-info">
        <h3>{episodio.name}</h3>

        <p>
          <strong>Data de exibição:</strong>{" "}
          {episodio.air_date}
        </p>

        <p>
          <strong>Temporada:</strong>{" "}
          {episodio.episode?.substring(1, 3) || "N/A"}
        </p>

        <p>
          <strong>Número:</strong>{" "}
          {episodio.episode?.substring(4, 6) || "N/A"}
        </p>
      </div>
    </div>
  );
}

export default EpisodeCard;
