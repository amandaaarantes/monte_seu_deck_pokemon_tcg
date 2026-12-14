import { FaGithub } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
    const desenvolvedores = [
        {
            nome: "Karol Luiza Paiva Silva",
            githubUrl: "https://github.com/karolluiza06",
        },
        {
            nome: "Amanda de Almeida Arantes",
            githubUrl: "https://github.com/amandaaarantes",
        },
        {
            nome: "Rafaella Gonzales",
            githubUrl: "https://github.com/Rafagfolch",
        },
    ];

    return (
        <footer className="footer-container">
            <p className="footer-titulo">Desenvolvido com &lt;3 por:</p>

            <ul className="footer-lista" aria-label="Desenvolvedoras do projeto">
                {desenvolvedores.map((dev, index) => (
                    <li key={index} className="footer-item">
                        <a
                            href={dev.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="footer-link"
                            aria-label={`GitHub de ${dev.nome}`}
                        >
                            <span>{dev.nome}</span>
                            <span className="footer-badge-icone" aria-hidden="true">
                                <FaGithub size={12} color="#FFFFFF" />
                            </span>
                        </a>
                    </li>
                ))}
            </ul>
        </footer>
    );
};

export default Footer;