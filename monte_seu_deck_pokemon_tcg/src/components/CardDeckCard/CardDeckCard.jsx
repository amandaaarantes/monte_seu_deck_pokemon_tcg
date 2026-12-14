import { useState } from "react";
import "./CardDeckCard.css";

const CardDeckCard = ({ id, name, imgUrl, quantity, onAdd, onRemove }) => {
  const [imagemQuebrada, setImagemQuebrada] = useState(false);

  if (!imgUrl || imagemQuebrada) {
    return null;
  }

  return (
    <div className="build-your-deck-card">
      <img
        src={imgUrl}
        alt={name}
        className="build-your-deck-img"
        onError={() => setImagemQuebrada(true)}
      />

      <div className="build-your-deck-btns">
        <button type="button" className="build-your-deck-btn" onClick={() => onAdd(id)}>
          +
        </button>

        {quantity !== undefined && (
          <span className="card-qty">{quantity}</span>
        )}

        <button type="button" className="build-your-deck-btn" onClick={() => onRemove(id)}>
          -
        </button>
      </div>
    </div>
  );
};

export default CardDeckCard;