import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logoPokemon.png";
import { FaRegUserCircle, FaBars, FaTimes } from "react-icons/fa";

const Header = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
    const [menuAberto, setMenuAberto] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            const mobile = window.innerWidth <= 768;
            setIsMobile(mobile);
            if (!mobile) {
                setMenuAberto(false);
            }
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const barra = [
        { nome: "Monte Seu Deck", path: "/monte-seu-deck" },
        { nome: "Cartas", path: "/cartas" },
        { nome: "Deck Sugeridos", path: "/decks-sugeridos" },
        { nome: "Meus Decks", path: "/meus-decks" },
    ];

    const styleHeader = {
        nav: {
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            backgroundColor: "#330659",
            height: "80px",
            width: "100%",
            padding: isMobile ? "0 16px" : "0 30px",
            boxSizing: "border-box",
            position: "relative",
            zIndex: 1000,
        },
        img: {
            height: isMobile ? "40px" : "50px",
            width: "auto",
            display: "block",
        },
        ul: {
            display: isMobile ? (menuAberto ? "flex" : "none") : "flex",
            flexDirection: isMobile ? "column" : "row",
            alignItems: isMobile ? "stretch" : "center",
            listStyle: "none",
            margin: 0,
            padding: isMobile ? "10px 0" : 0,
            position: isMobile ? "absolute" : "static",
            top: isMobile ? "80px" : "auto",
            left: isMobile ? 0 : "auto",
            width: isMobile ? "100%" : "auto",
            backgroundColor: isMobile ? "#260442" : "transparent",
            boxShadow: isMobile ? "0 6px 12px rgba(0, 0, 0, 0.35)" : "none",
        },
        li: {
            borderBottom: isMobile ? "1px solid rgba(255, 255, 255, 0.1)" : "none",
            textAlign: isMobile ? "center" : "left",
        },
        link: {
            display: "block",
            textDecoration: "none",
            color: "#FFFFFF",
            padding: isMobile ? "15px 20px" : "20px",
            fontWeight: "bold",
            fontSize: "15px",
        },
        grupo: {
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            gap: isMobile ? "10px" : "15px",
        },
        botaoIcone: {
            background: "none",
            border: "none",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "4px",
        },
    };

    return (
        <nav style={styleHeader.nav}>
            <div>
                <Link to="/" onClick={() => setMenuAberto(false)}>
                    <img style={styleHeader.img} src={logo} alt="logo do pokémon" />
                </Link>
            </div>

            <div style={styleHeader.grupo}>
                <ul style={styleHeader.ul}>
                    {barra.map((item, i) => (
                        <li key={i} style={styleHeader.li}>
                            <Link
                                style={styleHeader.link}
                                to={item.path}
                                onClick={() => setMenuAberto(false)}
                            >
                                {item.nome}
                            </Link>
                        </li>
                    ))}
                </ul>

                <button style={styleHeader.botaoIcone} aria-label="Perfil do utilizador">
                    <FaRegUserCircle size={isMobile ? 30 : 35} color="#ff007f" />
                </button>

                {isMobile && (
                    <button
                        style={styleHeader.botaoIcone}
                        onClick={() => setMenuAberto(!menuAberto)}
                        aria-label="Abrir ou fechar menu"
                    >
                        {menuAberto ? (
                            <FaTimes size={26} color="#FFFFFF" />
                        ) : (
                            <FaBars size={26} color="#FFFFFF" />
                        )}
                    </button>
                )}
            </div>
        </nav>
    );
};

export default Header;