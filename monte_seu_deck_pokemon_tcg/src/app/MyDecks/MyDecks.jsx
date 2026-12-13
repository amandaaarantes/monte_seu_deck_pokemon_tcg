import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import CardDeck from "../../components/CardDeck/CardDeck";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import { requisicaoApi, obterToken } from "../../services/api";
import "./MyDecks.css";

const MyDecks = () => {
  const navigate = useNavigate();
  const [decks, setDecks] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    if (!obterToken()) {
      setErro("Você precisa estar logado para acessar seus decks.");
      setCarregando(false);
      return;
    }

    const carregarDecks = async () => {
      try {
        const dados = await requisicaoApi("/decks");
        setDecks(dados);
      } catch (err) {
        setErro(err.message);
      } finally {
        setCarregando(false);
      }
    };

    carregarDecks();
  }, []);

  const handleEditDeck = (id) => {
    navigate(`/monte-seu-deck?id=${id}`);
  };

  const handleViewDeck = (id) => {
    navigate(`/deck/${id}?tipo=meu`);
  };

  const handleDeleteDeck = async (id) => {
    const confirmar = window.confirm("Tem certeza que deseja excluir este deck?");
    if (!confirmar) return;

    try {
      await requisicaoApi(`/decks/${id}`, { method: "DELETE" });
      setDecks((prev) => prev.filter((deck) => deck.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div>
      <header>
        <Header />
      </header>

      <main style={{ minHeight: "calc(100vh - 160px)", padding: "24px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            maxWidth: "1200px",
            margin: "0 auto 16px",
          }}
        >
          <button
            type="button"
            onClick={() => navigate("/monte-seu-deck")}
            style={{
              backgroundColor: "#d61e92",
              color: "#FFFFFF",
              border: "none",
              borderRadius: "10px",
              padding: "10px 20px",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            + Novo Deck
          </button>
        </div>

        {carregando && (
          <p style={{ color: "#FFFFFF", textAlign: "center" }}>
            Carregando seus decks...
          </p>
        )}

        {erro && (
          <div style={{ textAlign: "center", color: "#ff6b9d" }}>
            <p>{erro}</p>
            {!obterToken() && (
              <Link to="/login" style={{ color: "#FFFFFF", fontWeight: 700 }}>
                Ir para o Login
              </Link>
            )}
          </div>
        )}

        {!carregando && !erro && decks.length === 0 && (
          <p style={{ color: "#FFFFFF", textAlign: "center" }}>
            Você ainda não possui decks salvos. Clique em "+ Novo Deck" para começar!
          </p>
        )}

        {!carregando && !erro && decks.length > 0 && (
          <section className="my-decks-grid">
            {decks.map((deck) => (
              <CardDeck
                key={deck.id}
                id={deck.id}
                title={deck.name}
                imgUrl={deck.imgUrl || "https://images.pokemontcg.io/sv6/130.png"}
                imgAlt={deck.name}
                onEdit={handleEditDeck}
                onView={handleViewDeck}
                onDelete={handleDeleteDeck}
              />
            ))}
          </section>
        )}
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default MyDecks;