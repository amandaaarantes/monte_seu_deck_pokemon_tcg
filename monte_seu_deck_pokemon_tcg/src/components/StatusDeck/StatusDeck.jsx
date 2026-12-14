// Mostra se o deck está pronto para jogar ou ainda em montagem
// O "status" vem do back-end: { valido: true/false, problemas: ["Faltam 12 cartas...", ...] }
// compacto = versão pequena, usada nos cards da tela "Meus Decks"
import "./StatusDeck.css";

const StatusDeck = ({ status, carregando = false, compacto = false }) => {
    if (carregando) {
        return <p className="status-deck status-deck-conferindo">Conferindo o deck...</p>;
    }

    // Sem status (ex: o servidor não respondeu): não mostra nada
    if (!status) {
        return null;
    }

    if (status.valido) {
        return (
            <p className="status-deck status-deck-valido">
                <i className="fa-solid fa-circle-check"></i> Deck válido
            </p>
        );
    }

    // Na versão compacta aparece só o primeiro problema, para caber no card
    const problemas = compacto ? status.problemas.slice(0, 1) : status.problemas;

    return (
        <div className="status-deck status-deck-invalido">
            <p className="status-deck-titulo">
                <i className="fa-solid fa-triangle-exclamation"></i> Em montagem
            </p>
            <ul>
                {problemas.map((problema) => (
                    <li key={problema}>{problema}</li>
                ))}
            </ul>
        </div>
    );
};

export default StatusDeck;
