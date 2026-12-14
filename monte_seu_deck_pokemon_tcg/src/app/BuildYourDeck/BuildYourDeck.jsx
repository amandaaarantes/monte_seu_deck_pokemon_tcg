import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import './BuildYourDeck.css';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import CardDeckCard from '../../components/CardDeckCard/CardDeckCard';
import StatusDeck from '../../components/StatusDeck/StatusDeck';
import { requisicaoApi } from '../../services/api';

const BuildYourDeck = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const deckId = searchParams.get('id');

  const [searchText, setSearchText] = useState("");
  const [availableCards, setAvailableCards] = useState([]);
  const [deckName, setDeckName] = useState("Novo Deck");
  const [isEditingName, setIsEditingName] = useState(false);
  const [deckCards, setDeckCards] = useState([]);
  const [carregandoCartas, setCarregandoCartas] = useState(true);
  const [salvando, setSalvando] = useState(false);

  useEffect(() => {
    if (!deckId) return;

    const carregarDeckEdicao = async () => {
      try {
        const dados = await requisicaoApi(`/decks/${deckId}`);
        setDeckName(dados.name);
        setDeckCards(dados.cards || []);
      } catch (err) {
        alert(err.message);
        navigate("/meus-decks");
      }
    };

    carregarDeckEdicao();
  }, [deckId, navigate]);

  useEffect(() => {
    const timer = setTimeout(async () => {
      setCarregandoCartas(true);
      try {
        const params = new URLSearchParams();
        if (searchText.trim()) params.append("nome", searchText.trim());
        params.append("pagina", "1");

        // O back-end responde { cartas: [...], temMais: true/false }
        const dados = await requisicaoApi(`/cartas?${params.toString()}`);
        setAvailableCards(dados.cartas);
      } catch (err) {
        console.error(err.message);
        setAvailableCards([]);
      } finally {
        setCarregandoCartas(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchText]);

  // Status do deck (válido ou em montagem), conferido pelo back-end
  // Espera a pessoa parar de clicar por meio segundo antes de conferir (igual à busca)
  // "cartasDoDeck" é a lista em texto: serve para saber se o status é da lista ATUAL
  const cartasDoDeck = JSON.stringify(
    deckCards.map((card) => ({ id: card.id, quantity: card.quantity }))
  );
  const [conferido, setConferido] = useState({ cartas: null, status: null });
  const statusDeck = conferido.status;
  const conferindo = conferido.cartas !== cartasDoDeck;

  useEffect(() => {
    const timer = setTimeout(async () => {
      let status = null;
      try {
        status = await requisicaoApi("/decks/validar", {
          method: "POST",
          body: JSON.stringify({ cards: JSON.parse(cartasDoDeck) }),
        });
      } catch (err) {
        console.error(err.message);
      }
      setConferido({ cartas: cartasDoDeck, status });
    }, 500);

    return () => clearTimeout(timer);
  }, [cartasDoDeck]);

  const totalCards = deckCards.reduce((sum, card) => sum + card.quantity, 0);

  const updateQuantity = (id, delta) => {
    if (delta > 0 && totalCards >= 60) return;

    setDeckCards((prev) => {
      const existing = prev.find((item) => item.id === id);
      const cardRef = existing || availableCards.find((item) => item.id === id);
      // O back-end manda "energiaBasica: true" nas Energias Básicas,
      // que são as únicas cartas que podem ter mais de 4 cópias no deck
      const isBasicEnergy = cardRef?.energiaBasica === true;

      if (existing) {
        const nextQty = existing.quantity + delta;
        if (!isBasicEnergy && nextQty > 4) return prev;
        return nextQty <= 0
          ? prev.filter((item) => item.id !== id)
          : prev.map((item) => (item.id === id ? { ...item, quantity: nextQty } : item));
      }

      if (delta > 0 && cardRef) {
        return [...prev, { ...cardRef, quantity: 1 }];
      }

      return prev;
    });
  };

  const handleSave = async () => {
    if (!deckName.trim()) {
      alert("Digite um nome para o deck.");
      return;
    }

    if (deckCards.length === 0) {
      alert("Adicione pelo menos uma carta ao deck.");
      return;
    }

    setSalvando(true);
    try {
      const payload = {
        name: deckName.trim(),
        cards: deckCards.map((card) => ({
          id: card.id,
          quantity: card.quantity,
        })),
      };

      // O back-end devolve o deck salvo, já com o status (válido ou em montagem)
      const deckSalvo = await requisicaoApi(deckId ? `/decks/${deckId}` : "/decks", {
        method: deckId ? "PUT" : "POST",
        body: JSON.stringify(payload),
      });

      // O deck pode ser salvo incompleto, mas a pessoa fica sabendo o que falta
      if (deckSalvo.status && !deckSalvo.status.valido) {
        alert(
          "Deck salvo! Ele ainda está em montagem:\n- " + deckSalvo.status.problemas.join("\n- ")
        );
      } else {
        alert("Deck salvo com sucesso! Ele está pronto para jogar.");
      }
      navigate("/meus-decks");
    } catch (err) {
      alert(err.message);
    } finally {
      setSalvando(false);
    }
  };

  const coverImg =
    deckCards[0]?.imgUrl ||
    availableCards[0]?.imgUrl ||
    "https://images.pokemontcg.io/sv6/130.png";

  return (
    <div>
      <header><Header /></header>

      <main>
        <section className="build-deck-container">
          <div className="build-deck-actions">
            <button type="button" className="btn-voltar" onClick={() => navigate("/meus-decks")}>
              Voltar
            </button>
            <button
              type="button"
              className="btn-salvar"
              onClick={handleSave}
              disabled={salvando}
            >
              {salvando ? "Salvando..." : "Salvar"}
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
                {carregandoCartas ? (
                  <p style={{ color: "#FFFFFF", textAlign: "center" }}>
                    Buscando cartas...
                  </p>
                ) : (
                  <div className="left-cards-grid">
                    {availableCards.map((card) => (
                      <CardDeckCard
                        key={card.id}
                        {...card}
                        onAdd={(id) => updateQuantity(id, 1)}
                        onRemove={(id) => updateQuantity(id, -1)}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="build-deck-right">
              <div className="pink-box deck-header-box">
                <img
                  src={coverImg}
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

                  <StatusDeck status={statusDeck} carregando={conferindo} />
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