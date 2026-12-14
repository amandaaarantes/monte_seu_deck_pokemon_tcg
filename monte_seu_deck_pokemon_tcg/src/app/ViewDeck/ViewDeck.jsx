import { useState, useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import { requisicaoApi } from '../../services/api';
import './ViewDeck.css';

const ViewDeck = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const ehMeuDeck = searchParams.get('tipo') === 'meu';

  const [deck, setDeck] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  useEffect(() => {
    const carregarDetalhes = async () => {
      try {
        const rota = ehMeuDeck ? `/decks/${id}` : `/decks-sugeridos/${id}`;
        const dados = await requisicaoApi(rota);
        setDeck(dados);
      } catch (err) {
        setErro(err.message);
      } finally {
        setCarregando(false);
      }
    };

    carregarDetalhes();
  }, [id, ehMeuDeck]);

  const totalCartas = deck
    ? deck.cards.reduce((soma, carta) => soma + carta.quantity, 0)
    : 0;

  return (
    <div>
      <header>
        <Header />
      </header>

      <main className="view-deck-container">
        <div className="view-deck-content">
          <div className="view-deck-top">
            <button
              type="button"
              className="view-deck-voltar"
              onClick={() => navigate(ehMeuDeck ? '/meus-decks' : '/decks-sugeridos')}
            >
              {ehMeuDeck ? '← Voltar para Meus Decks' : '← Voltar para Decks Sugeridos'}
            </button>
          </div>

          {carregando && <p>Carregando cartas do deck...</p>}
          {erro && <p style={{ color: '#ff6b9d' }}>{erro}</p>}

          {!carregando && !erro && deck && (
            <>
              <div className="view-deck-header-card">
                {deck.imgUrl && (
                  <img
                    src={deck.imgUrl}
                    alt={deck.name}
                    className="view-deck-cover"
                  />
                )}
                <div className="view-deck-info">
                  <h1>{deck.name}</h1>
                  {deck.subtitle && (
                    <p className="view-deck-subtitle">{deck.subtitle}</p>
                  )}
                  <span className="view-deck-badge">
                    {totalCartas} cartas na lista
                  </span>
                </div>
              </div>

              <div className="view-deck-cards-grid">
                {deck.cards.map((carta) => (
                  <div key={carta.id} className="view-deck-card-item">
                    {carta.imgUrl && (
                      <img src={carta.imgUrl} alt={carta.name} />
                    )}
                    {/* Quantidade e nome ficam embaixo da carta, sem cobrir a imagem */}
                    <div className="view-deck-card-legenda">
                      <span className="view-deck-card-qty">
                        {carta.quantity}x
                      </span>
                      <p className="view-deck-card-name">{carta.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default ViewDeck;