// card da tela Meus Decks 
import './CardDeck.css';

const CardDeck = ({ id, title, imgUrl, imgAlt, onEdit, onView, onDelete }) => {

    return (
        <article className='card-deck'>
            <div className='card-deck-img-wrapper'>
                <img src={imgUrl} alt={imgAlt} className='card-deck-img'/>
            </div>
            
            <h3>{title}</h3>

            <div className="card-deck-btns">

                <button type="button" className="btn" onClick={() => onEdit(id)}>
                <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button type="button" className="btn" onClick={() => onView(id)}>
                <i class="fa-solid fa-eye"></i>
                </button>
                <button type="button" className="btn" onClick={() => onDelete(id)}>
                <i class="fa-solid fa-trash"></i>
                </button>
            </div>
        </article>
    )
}

export default CardDeck;