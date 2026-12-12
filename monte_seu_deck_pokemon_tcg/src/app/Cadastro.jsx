import { useState, useEffect } from "react";
import Header from "../components/Header/Header";
import FormularioCadastro from "../components/FormularioCadastro";
import Footer from "../components/Footer/Footer";

const Cadastro = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const styleCadastro = {
        pagina: {
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
            width: "100%",
            backgroundColor: "#1f1f1f",
            fontFamily: "'Montserrat', sans-serif",
        },
        main: {
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: isMobile ? "24px 12px" : "40px 20px",
            boxSizing: "border-box",
        },
    };

    return (
        <div style={styleCadastro.pagina}>
            <header>
                <Header />
            </header>

            <main style={styleCadastro.main}>
                <FormularioCadastro isMobile={isMobile} />
            </main>

            <footer>
                <Footer />
            </footer>
        </div>
    );
};

export default Cadastro;