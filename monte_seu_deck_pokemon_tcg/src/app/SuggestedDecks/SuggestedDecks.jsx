import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './SuggestedDecks.css';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import CardSuggestedDeck from '../../components/CardSuggestedDeck/CardSuggestedDeck';
import { requisicaoApi } from '../../services/api';

const SuggestedDecks = () => {
  const navigate = useNavigate();
  const [decks, setDecks] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const carregarDecks = async () => {
      try {
        const dados = await requisicaoApi('/decks-sugeridos');
        setDecks(dados);
      } catch (err) {
        setErro(err.message);
      } finally {
        setCarregando(false);
      }
    };

    carregarDecks();
  }, []);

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

          {carregando && (
            <p style={{ color: '#FFFFFF', textAlign: 'center' }}>
              Carregando decks sugeridos...
            </p>
          )}

          {erro && (
            <p style={{ color: '#ff6b9d', textAlign: 'center' }}>
              {erro}
            </p>
          )}

          {!carregando && !erro && (
            <div className="suggested-decks-grid">
              {decks.map((deck) => (
                <CardSuggestedDeck
                  key={deck.id}
                  {...deck}
                  onView={handleViewDeck}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default SuggestedDecks;