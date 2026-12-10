import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import imgFundo from "../assets/imgFundo.png";

const HeroSection = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const corTextoPrincipal = "#330659";

    const styleHero = {
        section: {
            position: "relative",
            width: "100%",
            minHeight: isMobile ? "340px" : "420px",
            backgroundImage: `url(${imgFundo})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            padding: isMobile ? "32px 16px" : "40px 24px",
        },
        conteudoCentro: {
            position: "relative",
            zIndex: 2,
            width: "100%",
            maxWidth: isMobile ? "300px" : "480px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            gap: isMobile ? "16px" : "20px",
        },
        titulo: {
            margin: 0,
            color: corTextoPrincipal,
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 900,
            fontSize: isMobile ? "20px" : "30px",
            lineHeight: 1.25,
            letterSpacing: "-0.01em",
            textShadow: "0 1px 12px rgba(255, 255, 255, 0.45)",
        },
        botao: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            backgroundColor: "#D61E92",
            color: corTextoPrincipal,
            textDecoration: "none",
            fontFamily: "'Montserrat', sans-serif",
            fontWeight: 800,
            fontSize: isMobile ? "16px" : "22px",
            lineHeight: 1.15,
            padding: isMobile ? "10px 24px" : "12px 32px",
            borderRadius: "24px",
            boxShadow: "0 6px 16px rgba(45, 0, 82, 0.3)",
            cursor: "pointer",
        },
    };

    return (
        <section style={styleHero.section} aria-label="Destaque de montagem de baralho">
            <div style={styleHero.conteudoCentro}>
                <h1 style={styleHero.titulo}>
                    Da coleção à vitória: construa o baralho imbatível!
                </h1>

                <Link to="/monte-seu-deck" style={styleHero.botao}>
                    Montar Deck
                </Link>
            </div>
        </section>
    );
};

export default HeroSection;