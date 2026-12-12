import { useNavigate } from 'react-router-dom';
import './SuggestedDecks.css';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import CardSuggestedDeck from '../../components/CardSuggestedDeck/CardSuggestedDeck';

const suggestedDecksList = [
  {
    id: "1",
    name: "Deck Dragapult ex",
    subtitle: "Campeonato mundial de 2026",
    imgUrl: "https://images.pokemontcg.io/sv6/130.png",
  },
  {
    id: "2",
    name: "Deck Dragapult ex",
    subtitle: "Campeonato mundial de 2025",
    imgUrl: "https://images.pokemontcg.io/sv6/130.png",
  },
  {
    id: "3",
    name: "Deck Dragapult ex",
    subtitle: "Campeonato mundial de 2024",
    imgUrl: "https://images.pokemontcg.io/sv6/130.png",
  },
];

const SuggestedDecks = () => {
  const navigate = useNavigate();

  const handleViewDeck = (id) => {
    navigate(`/deck/${id}`);
  };

  return (
    <div>
      <header>
        <Header />
      </header>

      <main>
        <section className="suggested-decks-container">
          <h1 className="suggested-decks-title">
            Confira os Decks mais bem colocados dos campeonatos:
          </h1>

          <div className="suggested-decks-grid">
            {suggestedDecksList.map((deck) => (
              <CardSuggestedDeck
                key={deck.id}
                {...deck}
                onView={handleViewDeck}
              />
            ))}
          </div>
        </section>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default SuggestedDecks;