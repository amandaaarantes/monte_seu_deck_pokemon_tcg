// card da tela Meus Decks 
import './CardDeck.css';
import StatusDeck from '../StatusDeck/StatusDeck';

const CardDeck = ({ id, title, imgUrl, imgAlt, status, onEdit, onView, onDelete }) => {

    return (
        <article className='card-deck'>
            <div className='card-deck-img-wrapper'>
                <img src={imgUrl} alt={imgAlt} className='card-deck-img'/>
            </div>
            
            <h3>{title}</h3>

            {/* Válido ou em montagem (só o primeiro problema, para caber no card) */}
            <div className='card-deck-status'>
                <StatusDeck status={status} compacto />
            </div>

            <div className="card-deck-btns">

                {/* No React o atributo é "className" (e não "class", que é palavra reservada do JavaScript)
                    O aria-label diz o que o botão faz para quem usa leitor de tela, já que ele só tem ícone */}
                <button type="button" className="btn" onClick={() => onEdit(id)} aria-label={`Editar ${title}`}>
                    <i className="fa-solid fa-pen-to-square"></i>
                </button>
                <button type="button" className="btn" onClick={() => onView(id)} aria-label={`Visualizar ${title}`}>
                    <i className="fa-solid fa-eye"></i>
                </button>
                <button type="button" className="btn" onClick={() => onDelete(id)} aria-label={`Excluir ${title}`}>
                    <i className="fa-solid fa-trash"></i>
                </button>
            </div>
        </article>
    )
}

export default CardDeck;