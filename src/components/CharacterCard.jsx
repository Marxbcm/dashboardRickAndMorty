
import { useState } from "react";

function CharacterCard({ personagem }) {
  const [imagemCarregada, setImagemCarregada] = useState(true);

  return (
    <div className="character-card">
      {imagemCarregada && personagem.image ? (
        <img
          src={personagem.image}
          alt={personagem.name}
          onError={() => setImagemCarregada(false)}
        />
      ) : (
        <div className="image-fallback">
          Imagem indisponível
        </div>
      )}

      <div className="character-info">
        <h3>{personagem.name}</h3>

        <p>
          <strong>Status:</strong> {personagem.status}
        </p>

        <p>
          <strong>Espécie:</strong> {personagem.species}
        </p>

        <p>
          <strong>Gênero:</strong> {personagem.gender}
        </p>

        <p>
          <strong>Origem:</strong> {personagem.origin?.name || "Desconhecida"}
        </p>

        <p>
          <strong>Localização:</strong> {personagem.location?.name || "Desconhecida"}
        </p>
      </div>
    </div>
  );
}

export default CharacterCard;
