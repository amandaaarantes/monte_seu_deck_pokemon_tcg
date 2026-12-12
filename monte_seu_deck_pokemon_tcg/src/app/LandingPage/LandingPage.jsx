import { Link } from "react-router-dom";
import Header from "../../components/Header/Header.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import imgFundo from "../../assets/imgFundo.png";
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
          style={{ "--hero-bg-url": `url(${imgFundo})` }}
          aria-label="Destaque de montagem de baralho"
        >
          <div className="landing-hero-conteudo">
            <h1 className="landing-hero-titulo">
              Da coleção à vitória: construa o baralho imbatível!
            </h1>

            <Link to="/monte-seu-deck" className="landing-hero-botao">
              Montar Deck
            </Link>
          </div>
        </section>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default LandingPage;