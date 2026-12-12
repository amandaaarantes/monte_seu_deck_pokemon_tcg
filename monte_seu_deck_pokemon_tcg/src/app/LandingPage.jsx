import Header from "../components/Header/Header.jsx";
import Footer from "../components/Footer/Footer.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyDecks from "./MyDecks/MyDecks.jsx";
import HeroSection from "../components/HeroSection";


function LandingPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <header>
        <Header />
      </header>

      <main style={{ flex: 1 }}>
        {/* Conteúdo da página */}
        <HeroSection></HeroSection>
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default LandingPage;