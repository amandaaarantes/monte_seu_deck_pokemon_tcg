import Header from "../components/Header";
import Footer from "../components/Footer";

function LandingPage() {
  return (
    <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
      <header>
        <Header />
      </header>

      <main style={{ flex: 1 }}>
        {/* Conteúdo da página */}
      </main>

      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default LandingPage;