import Header from "../components/Header";
import Footer from "../components/Footer";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MyDecks from "./MyDecks/MyDecks";
import HeroSection from "../components/HeroSection";

function LandingPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <header>
        <Header />
      </header>

      <main style={{ flex: 1 }}>
        <Routes>
            <Route path="/" element={<div>Página Inicial</div>} />
            <Route path="/meus-decks" element={<MyDecks />} />
          </Routes>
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