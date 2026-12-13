import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './Cards.css';
import CardCard from '../../components/CardCard/CardCard';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import { requisicaoApi, obterToken } from '../../services/api';

const Cards = () => {
  const [searchText, setSearchText] = useState("");
  const [activeFilter, setActiveFilter] = useState({ category: "", subtype: "" });
  const [cards, setCards] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  const filters = [
    {
      category: "Pokémon",
      className: "filter-pokemon",
      options: ["Todos", "Água", "Fogo", "Grama", "Elétrico", "Psíquico", "Lutador", "Noturno", "Dragão", "Metal", "Incolor"],
    },
    {
      category: "Treinador",
      className: "filter-treinador",
      options: ["Todos", "Apoiador", "Item", "Ferramenta", "Estádio"],
    },
    {
      category: "Energia",
      className: "filter-energia",
      options: ["Todos", "Básica", "Especial"],
    },
  ];

  useEffect(() => {
    if (!obterToken()) {
      setErro("Você precisa estar logado para consultar as cartas.");
      setCarregando(false);
      return;
    }

    const timer = setTimeout(async () => {
      setCarregando(true);
      setErro("");

      try {
        const params = new URLSearchParams();
        if (searchText.trim()) params.append("nome", searchText.trim());
        if (activeFilter.category) params.append("categoria", activeFilter.category);
        if (activeFilter.subtype) params.append("subtipo", activeFilter.subtype);
        params.append("pagina", String(pagina));

        const dados = await requisicaoApi(`/cartas?${params.toString()}`);
        const lista = Array.isArray(dados) ? dados : dados.cartas || [];
        setCards(lista);
      } catch (err) {
        setErro(err.message);
        setCards([]);
      } finally {
        setCarregando(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchText, activeFilter, pagina]);

  const handleSearchChange = (event) => {
    setSearchText(event.target.value);
    setPagina(1);
  };

  const handleFilterChange = (category, selectedValue) => {
    setPagina(1);

    if (!selectedValue) {
      setActiveFilter({ category: "", subtype: "" });
      return;
    }

    setActiveFilter({
      category,
      subtype: selectedValue === "Todos" ? "" : selectedValue,
    });
  };

  return (
    <div>
      <header>
        <Header />
      </header>

      <main>
        <section className="cards-container">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Pesquise por uma carta..."
              value={searchText}
              onChange={handleSearchChange}
            />
            <i className="fa-solid fa-magnifying-glass"></i>
          </div>

          <div className="filters-wrapper">
            <span>Filtros:</span>

            {filters.map((group) => {
              const isSelected = activeFilter.category === group.category;
              const currentValue = isSelected
                ? activeFilter.subtype || "Todos"
                : "";

              return (
                <div key={group.category} className="filter-select-wrapper">
                  <select
                    className={`filter-select ${group.className} ${isSelected ? "filter-select-active" : ""}`}
                    value={currentValue}
                    onChange={(event) =>
                      handleFilterChange(group.category, event.target.value)
                    }
                  >
                    <option value="">{group.category}</option>
                    {group.options.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              );
            })}
          </div>

          {carregando && (
            <p style={{ color: "#FFFFFF", textAlign: "center", marginTop: "24px" }}>
              Buscando cartas...
            </p>
          )}

          {erro && (
            <div style={{ textAlign: "center", marginTop: "24px", color: "#ff6b9d" }}>
              <p>{erro}</p>
              {!obterToken() && (
                <Link to="/login" style={{ color: "#FFFFFF", fontWeight: 700 }}>
                  Ir para o Login
                </Link>
              )}
            </div>
          )}

          {!carregando && !erro && cards.length === 0 && (
            <p style={{ color: "#FFFFFF", textAlign: "center", marginTop: "24px" }}>
              Nenhuma carta encontrada com esses filtros.
            </p>
          )}

          {!carregando && !erro && cards.length > 0 && (
            <>
              <section className="cards-grid">
                {cards.map((card) => (
                  <CardCard
                    key={card.id}
                    id={card.id}
                    name={card.name}
                    imgUrl={card.imgUrl}
                  />
                ))}
              </section>

              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: "16px",
                  marginTop: "28px",
                }}
              >
                <button
                  type="button"
                  disabled={pagina === 1}
                  onClick={() => setPagina((prev) => Math.max(1, prev - 1))}
                  style={{
                    backgroundColor: pagina === 1 ? "#555555" : "#d61e92",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "8px",
                    padding: "8px 16px",
                    fontWeight: 700,
                    cursor: pagina === 1 ? "not-allowed" : "pointer",
                  }}
                >
                  Anterior
                </button>

                <span style={{ color: "#FFFFFF", fontWeight: 700 }}>
                  Página {pagina}
                </span>

                <button
                  type="button"
                  onClick={() => setPagina((prev) => prev + 1)}
                  style={{
                    backgroundColor: "#d61e92",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "8px",
                    padding: "8px 16px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  Próxima
                </button>
              </div>
            </>
          )}
        </section>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
};

export default Cards;