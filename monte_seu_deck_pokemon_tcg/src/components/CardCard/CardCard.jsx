import { useState } from 'react';
import './CardCard.css';

const CardCard = ({ id, name, imgUrl, onCardClick }) => {
  const [imagemQuebrada, setImagemQuebrada] = useState(false);

  if (!imgUrl || imagemQuebrada) {
    return null;
  }

  return (
    <div className="card-card" onClick={() => onCardClick && onCardClick(id)}>
      <img
        src={imgUrl}
        alt={name}
        className="card-card-img"
        onError={() => setImagemQuebrada(true)}
      />
    </div>
  );
};

export default CardCard;