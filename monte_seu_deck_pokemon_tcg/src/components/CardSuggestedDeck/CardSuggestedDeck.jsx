import './CardSuggestedDeck.css';

const CardSuggestedDeck = ({ id, name, subtitle, imgUrl, onView }) => {
  return (
    <div className="suggested-deck-card">
      <img src={imgUrl} alt={name} className="suggested-deck-img" />
      <h3>{name}</h3>
      <p>{subtitle}</p>
      <button
        type="button"
        className="suggested-deck-btn"
        onClick={() => onView && onView(id)}
      >
        <i className="fa-solid fa-eye"></i>
      </button>
    </div>
  );
};

export default CardSuggestedDeck;