import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './BuildYourDeck.css';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import CardDeckCard from '../../components/CardDeckCard/CardDeckCard';

const availableCards = [
  { id: "1", name: "Blastoise ex", imgUrl: "https://picsum.photos/500" },
  { id: "2", name: "Mew", imgUrl: "https://picsum.photos/500" },
  { id: "3", name: "Chandelure", imgUrl: "https://picsum.photos/500" },
  { id: "4", name: "Gengar ex", imgUrl: "https://picsum.photos/500" },
];

const BuildYourDeck = () => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");
  const [deckName, setDeckName] = useState("Deck Blastoise ex");
  const [isEditingName, setIsEditingName] = useState(false);
  const [deckCards, setDeckCards] = useState([]);

  const totalCards = deckCards.reduce((sum, card) => sum + card.quantity, 0);
  const filteredCards = availableCards.filter((card) =>
    card.name.toLowerCase().includes(searchText.toLowerCase().trim())
  );

  const updateQuantity = (id, delta) => {
    if (delta > 0 && totalCards >= 60) return;

    setDeckCards((prev) => {
      const existing = prev.find((item) => item.id === id);
      if (existing) {
        const nextQty = existing.quantity + delta;
        if (nextQty > 4) return prev;
        return nextQty <= 0
          ? prev.filter((item) => item.id !== id)
          : prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item));
      }
      if (delta > 0) {
        const card = availableCards.find((item) => item.id === id);
        return card ? [...prev, { ...card, quantity: 1 }] : prev;
      }
      return prev;
    });
  };

  const handleSave = () => {
    console.log({ name: deckName, totalCards, cards: deckCards });
    alert("Deck salvo!");
  };

  return (
    <div>
      <header><Header /></header>

      <main>
        <section className="build-deck-container">
          <div className="build-deck-actions">
            <button type="button" className="btn-voltar" onClick={() => navigate("/meus-decks")}>
              Voltar
            </button>
            <button type="button" className="btn-salvar" onClick={handleSave}>
              Salvar
            </button>
          </div>

          <div className="build-deck-grid">
            <div className="build-deck-left">
              <div className="deck-search-bar">
                <input
                  type="text"
                  placeholder="Pesquise uma carta.."
                  value={searchText}
                  onChange={(e) => setSearchText(e.target.value)}
                />
                <i className="fa-solid fa-magnifying-glass"></i>
              </div>

              <div className="pink-box">
                <div className="left-cards-grid">
                  {filteredCards.map((card) => (
                    <CardDeckCard
                      key={card.id}
                      {...card}
                      onAdd={(id) => updateQuantity(id, 1)}
                      onRemove={(id) => updateQuantity(id, -1)}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="build-deck-right">
              <div className="pink-box deck-header-box">
                <img
                  src={deckCards[0]?.imgUrl || availableCards[0].imgUrl}
                  alt={deckName}
                  className="deck-cover-img"
                />

                <div className="deck-header-info">
                  <div className="deck-title-row">
                    {isEditingName ? (
                      <input
                        type="text"
                        className="deck-title-input"
                        value={deckName}
                        onChange={(e) => setDeckName(e.target.value)}
                        onBlur={() => setIsEditingName(false)}
                        autoFocus
                      />
                    ) : (
                      <h2>{deckName}</h2>
                    )}

                    <button
                      type="button"
                      className="edit-name-btn"
                      onClick={() => setIsEditingName(!isEditingName)}
                    >
                      <i className="fa-solid fa-pen"></i>
                    </button>
                  </div>

                  <span className="deck-counter">{totalCards}/60 cartas</span>
                </div>
              </div>

              <div className="pink-box">
                <div className="right-cards-grid">
                  {deckCards.map((card) => (
                    <CardDeckCard
                      key={card.id}
                      {...card}
                      onAdd={(id) => updateQuantity(id, 1)}
                      onRemove={(id) => updateQuantity(id, -1)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer><Footer /></footer>
    </div>
  );
};

export default BuildYourDeck;