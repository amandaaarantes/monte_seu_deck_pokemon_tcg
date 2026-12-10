import { useState, useEffect } from "react";
import { FaGithub } from "react-icons/fa";

const Footer = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const desenvolvedores = [
        {
            nome: "Karol Luiza Paiva Silva",
            githubUrl: "https://github.com",
        },
        {
            nome: "Amanda de Almeida Arantes",
            githubUrl: "https://github.com",
        },
        {
            nome: "Rafaella Gonzales",
            githubUrl: "https://github.com",
        },
    ];

    const styleFooter = {
        container: {
            width: "100%",
            marginTop: "auto",
            backgroundColor: "#330659",
            color: "#FFFFFF",
            fontFamily: "'Montserrat', sans-serif",
            padding: isMobile ? "20px 16px" : "18px 30px",
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: isMobile ? "10px" : "8px",
        },
        titulo: {
            margin: 0,
            fontFamily: "'Montserrat', sans-serif",
            fontSize: isMobile ? "13px" : "14px",
            fontWeight: 600,
            textAlign: "center",
            lineHeight: 1.4,
        },
        lista: {
            listStyle: "none",
            margin: 0,
            padding: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: isMobile ? "8px" : "6px",
            width: "100%",
        },
        item: {
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
        },
        link: {
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "#FFFFFF",
            textDecoration: "none",
            fontFamily: "'Montserrat', sans-serif",
            fontSize: isMobile ? "13px" : "14px",
            fontWeight: 500,
            lineHeight: 1.3,
            textAlign: "center",
            flexWrap: "wrap",
            justifyContent: "center",
        },
        badgeIcone: {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            width: "20px",
            height: "20px",
            borderRadius: "50%",
            backgroundColor: "#4b2c7a",
            flexShrink: 0,
        },
    };

    return (
        <div style={styleFooter.container}>
            <p style={styleFooter.titulo}>Desenvolvido com &lt;3 por:</p>

            <ul style={styleFooter.lista} aria-label="Desenvolvedoras do projeto">
                {desenvolvedores.map((dev, index) => (
                    <li key={index} style={styleFooter.item}>
                        <a
                            href={dev.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={styleFooter.link}
                            aria-label={`GitHub de ${dev.nome}`}
                        >
                            <span>{dev.nome}</span>
                            <span style={styleFooter.badgeIcone} aria-hidden="true">
                                <FaGithub size={12} color="#FFFFFF" />
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    );
};

export default Footer;