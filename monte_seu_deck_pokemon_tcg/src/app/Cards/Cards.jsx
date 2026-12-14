import { useState, useEffect } from 'react';
import './Cards.css';
import CardCard from '../../components/CardCard/CardCard';
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import { requisicaoApi } from '../../services/api';

const Cards = () => {
  const [searchText, setSearchText] = useState("");
  const [activeFilter, setActiveFilter] = useState({ category: "", subtype: "" });
  const [cards, setCards] = useState([]);
  const [pagina, setPagina] = useState(1);
  // O back-end avisa se existe uma próxima página (para desativar o botão "Próxima" na última)
  const [temMais, setTemMais] = useState(false);
  const [totalPaginas, setTotalPaginas] = useState(1);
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
    const timer = setTimeout(async () => {
      setCarregando(true);
      setErro("");

      try {
        const params = new URLSearchParams();
        if (searchText.trim()) params.append("nome", searchText.trim());
        if (activeFilter.category) params.append("categoria", activeFilter.category);
        if (activeFilter.subtype) params.append("subtipo", activeFilter.subtype);
        params.append("pagina", String(pagina));

        // O back-end responde { cartas: [...], temMais: true/false, totalPaginas: 10 }
        const dados = await requisicaoApi(`/cartas?${params.toString()}`);
        setCards(dados.cartas);
        setTemMais(dados.temMais);
        setTotalPaginas(dados.totalPaginas);
      } catch (err) {
        setErro(err.message);
        setCards([]);
        setTemMais(false);
        setTotalPaginas(1);
      } finally {
        setCarregando(false);
      }
    }, 400);

    return () => clearTimeout(timer);
  }, [searchText, activeFilter, pagina]);

  // Troca de página e volta para o topo da tela, onde começam as cartas
  const mudarPagina = (novaPagina) => {
    setPagina(novaPagina);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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

          {carregando && <p className="cards-mensagem">Buscando cartas...</p>}

          {erro && <p className="cards-mensagem cards-erro">{erro}</p>}

          {/* Nenhuma carta na página 1: a busca/filtro não encontrou nada */}
          {!carregando && !erro && cards.length === 0 && pagina === 1 && (
            <p className="cards-mensagem">Nenhuma carta encontrada com esses filtros.</p>
          )}

          {/* Nenhuma carta numa página depois da 1: chegou ao fim da lista */}
          {!carregando && !erro && cards.length === 0 && pagina > 1 && (
            <p className="cards-mensagem">Não há mais cartas. Volte para a página anterior.</p>
          )}

          {!carregando && !erro && cards.length > 0 && (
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
          )}

          {/* A paginação aparece sempre que houver para onde ir
              (antes ela sumia junto com as cartas e o usuário ficava preso) */}
          {!carregando && !erro && (pagina > 1 || temMais) && (
            <div className="paginacao">
              <button
                type="button"
                className="paginacao-botao"
                disabled={pagina === 1}
                onClick={() => mudarPagina(pagina - 1)}
              >
                Anterior
              </button>

              <span className="paginacao-numero">
                Página {pagina} de {totalPaginas}
              </span>

              <button
                type="button"
                className="paginacao-botao"
                disabled={!temMais}
                onClick={() => mudarPagina(pagina + 1)}
              >
                Próxima
              </button>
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

export default Cards;