import './Cards.css';
import CardCard from '../../components/CardCard/CardCard';

import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';

import { useState } from 'react';

const Cards = () => {

    const [searchText, setSearchText] = useState("");
    const [activeFilter, setActiveFilter] = useState({ category: "", subtype: "" });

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

    const cardsList = [
    {
      id: "1",
      imgAlt: "Chandelure",
      collection: "Celebrações",
      category: "Pokémon",
      subtype: "Fogo",
      imgUrl: "http://picsum.photos/500",
    },
    {
      id: "2",
      imgAlt: "Mew",
      collection: "Celebrações",
      category: "Pokémon",
      subtype: "Psíquico",
      imgUrl: "http://picsum.photos/500",
    },
    {
      id: "3",
      imgAlt: "Mewtwo ex",
      collection: "Celebrações",
      category: "Pokémon",
      subtype: "Psíquico",
      imgUrl: "http://picsum.photos/500",
    },
    {
      id: "4",
      imgAlt: "Gengar ex",
      collection: "Forças Temporais",
      category: "Pokémon",
      subtype: "Noturno",
      imgUrl: "http://picsum.photos/500",
    },
    {
      id: "5",
      imgAlt: "Chandelure",
      collection: "Celebrações",
      category: "Pokémon",
      subtype: "Fogo",
      imgUrl: "http://picsum.photos/500",
    },
    {
      id: "6",
      imgAlt: "Mew",
      collection: "Celebrações",
      category: "Pokémon",
      subtype: "Psíquico",
      imgUrl: "http://picsum.photos/500",
    },
    {
      id: "7",
      imgAlt: "Mewtwo ex",
      collection: "Celebrações",
      category: "Pokémon",
      subtype: "Psíquico",
      imgUrl: "http://picsum.photos/500",
    },
    {
      id: "8",
      imgAlt: "Gengar ex",
      collection: "Forças Temporais",
      category: "Pokémon",
      subtype: "Noturno",
      imgUrl: "http://picsum.photos/500",
    },
  ];
  
  const handleFilterChange = (category, selectedValue) => {
    if (!selectedValue) {
      setActiveFilter({ category: "", subtype: "" });
      return;
    }

    setActiveFilter({
      category,
      subtype: selectedValue === "Todos" ? "" : selectedValue,
    });
  };

  const filteredCards = cardsList.filter((card) => {
    const query = searchText.toLowerCase().trim();
    const matchesSearch =
      card.imgAlt.toLowerCase().includes(query) ||
      card.collection.toLowerCase().includes(query);

    const matchesCategory =
      !activeFilter.category || card.category === activeFilter.category;

    const matchesSubtype =
      !activeFilter.subtype || card.subtype === activeFilter.subtype;

    return matchesSearch && matchesCategory && matchesSubtype;
  });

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
              onChange={(event) => setSearchText(event.target.value)}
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

          <section className="cards-grid">
            {filteredCards.map((card) => (
              <CardCard
                key={card.id}
                id={card.id}
                name={card.imgAlt}
                imgUrl={card.imgUrl}
              />
            ))}
          </section>

        </section>
      </main>

        <footer>
            <Footer />
        </footer>
    </div>
)


}

export default Cards;