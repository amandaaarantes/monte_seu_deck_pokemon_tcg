import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logo from "../../assets/logoPokemon.png";
import { FaRegUserCircle, FaBars, FaTimes } from "react-icons/fa";
import "./Header.css";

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

    return (
        <nav className="header-nav">
            <div>
                <Link
                    to="/"
                    className="header-logo-link"
                    onClick={() => setMenuAberto(false)}
                >
                    <img
                        className="header-logo-img"
                        src={logo}
                        alt="logo do pokémon"
                    />
                </Link>
            </div>

            <div className="header-grupo">
                <ul
                    className={`header-lista ${menuAberto ? "menu-aberto" : ""}`}
                >
                    {barra.map((item, i) => (
                        <li key={i} className="header-item">
                            <Link
                                className="header-link"
                                to={item.path}
                                onClick={() => setMenuAberto(false)}
                            >
                                {item.nome}
                            </Link>
                        </li>
                    ))}
                </ul>

                <Link
                    to="/login"
                    className="header-usuario-link"
                    onClick={() => setMenuAberto(false)}
                    aria-label="Ir para tela de Login"
                >
                    <FaRegUserCircle size={isMobile ? 30 : 35} color="#ff007f" />
                </Link>

                <button
                    type="button"
                    className="header-botao-menu"
                    onClick={() => setMenuAberto(!menuAberto)}
                    aria-label="Abrir ou fechar menu"
                >
                    {menuAberto ? (
                        <FaTimes size={26} color="#FFFFFF" />
                    ) : (
                        <FaBars size={26} color="#FFFFFF" />
                    )}
                </button>
            </div>
        </nav>
    );
};

export default Header;