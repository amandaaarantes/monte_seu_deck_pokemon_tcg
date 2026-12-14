import { Link } from "react-router-dom";
import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import cartasEsquerda from "../../assets/cartas-2-landing-page.png";
import cartasDireita from "../../assets/cartas-1-landing-page.png";
import "./LandingPage.css";

function LandingPage() {
  return (
    <div className="landing-pagina">
      <header>
        <Header />
      </header>

      <main className="landing-main">
        <section
          className="landing-hero"
          aria-label="Destaque de montagem de baralho"
        >
          <img
            src={cartasEsquerda}
            alt=""
            aria-hidden="true"
            className="landing-hero-cartas landing-hero-cartas-esquerda"
          />

          <div className="landing-hero-conteudo">
            <h1 className="landing-hero-titulo">
              Da coleção à vitória: construa o baralho imbatível!
            </h1>

            <Link to="/monte-seu-deck" className="landing-hero-botao">
              Montar Deck
            </Link>
          </div>

          <img
            src={cartasDireita}
            alt=""
            aria-hidden="true"
            className="landing-hero-cartas landing-hero-cartas-direita"
          />
        </section>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default LandingPage;