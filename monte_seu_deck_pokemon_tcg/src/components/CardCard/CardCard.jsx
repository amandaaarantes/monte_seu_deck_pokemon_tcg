// card referente a cada carta da pag cartas

import './CardCard.css';

const CardCard = ({ id, name, imgUrl, onCardClick }) => {

  return (
    <div className="card-card" onClick={() => onCardClick && onCardClick(id)}>
      <img src={imgUrl} alt={name} className="card-card-img" />
    </div>
  );

};

export default CardCard;