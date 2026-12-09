import { useState } from "react";
import {
    FaRegUser,
    FaRegCalendarAlt,
    FaPhoneAlt,
    FaRegEnvelope,
    FaEye,
    FaEyeSlash,
} from "react-icons/fa";
import CampoCadastro from "./CampoCadastro";
import BotaoAuth from "./BotaoAuth";

const FormularioCadastro = ({ isMobile = false }) => {
    const [mostrarSenha, setMostrarSenha] = useState(false);
    const [mostrarConfirmarSenha, setMostrarConfirmarSenha] = useState(false);

    const [formData, setFormData] = useState({
        nome: "",
        dataNascimento: "",
        telefone: "",
        email: "",
        senha: "",
        confirmarSenha: "",
    });

    const handleChange = (campo) => (evento) => {
        setFormData({
            ...formData,
            [campo]: evento.target.value,
        });
    };

    const handleSubmit = (evento) => {
        evento.preventDefault();
    };

    const botaoOlhoStyle = {
        background: "none",
        border: "none",
        padding: 0,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#330659",
    };

    const campos = [
        {
            id: "campo-nome",
            name: "nome",
            label: "Nome",
            type: "text",
            placeholder: "nome completo...",
            icone: <FaRegUser size={16} aria-hidden="true" />,
        },
        {
            id: "campo-data-nascimento",
            name: "dataNascimento",
            label: "Data de Nascimento",
            type: "text",
            placeholder: "dd/mm/yy",
            icone: <FaRegCalendarAlt size={16} aria-hidden="true" />,
        },
        {
            id: "campo-telefone",
            name: "telefone",
            label: "Telefone",
            type: "tel",
            placeholder: "( ) xxxx-xxxx",
            icone: <FaPhoneAlt size={15} aria-hidden="true" />,
        },
        {
            id: "campo-email",
            name: "email",
            label: "Email",
            type: "email",
            placeholder: "alguem@gmail.com",
            icone: <FaRegEnvelope size={16} aria-hidden="true" />,
        },
        {
            id: "campo-senha",
            name: "senha",
            label: "Criar Senha",
            type: mostrarSenha ? "text" : "password",
            placeholder: "••••••••••••",
            icone: (
                <button
                    type="button"
                    onClick={() => setMostrarSenha(!mostrarSenha)}
                    style={botaoOlhoStyle}
                    aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
                >
                    {mostrarSenha ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </button>
            ),
        },
        {
            id: "campo-confirmar-senha",
            name: "confirmarSenha",
            label: "Confirmar Senha",
            type: mostrarConfirmarSenha ? "text" : "password",
            placeholder: "••••••••••••",
            icone: (
                <button
                    type="button"
                    onClick={() => setMostrarConfirmarSenha(!mostrarConfirmarSenha)}
                    style={botaoOlhoStyle}
                    aria-label={
                        mostrarConfirmarSenha
                            ? "Ocultar confirmação de senha"
                            : "Mostrar confirmação de senha"
                    }
                >
                    {mostrarConfirmarSenha ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
                </button>
            ),
        },
    ];

    const styleForm = {
        card: {
            width: "100%",
            maxWidth: "420px",
            backgroundColor: "#D61E92",
            borderRadius: isMobile ? "22px" : "28px",
            padding: isMobile ? "28px 20px" : "34px 32px",
            boxSizing: "border-box",
            boxShadow: "0 10px 26px rgba(0, 0, 0, 0.35)",
            fontFamily: "'Montserrat', sans-serif",
        },
        form: {
            display: "flex",
            flexDirection: "column",
            gap: isMobile ? "14px" : "16px",
        },
        areaBotao: {
            marginTop: isMobile ? "10px" : "14px",
            display: "flex",
            justifyContent: "center",
        },
    };

    return (
        <div style={styleForm.card}>
            <style>{`
                .cadastro-input::placeholder {
                    color: #1C3B55;
                    font-style: italic;
                    font-family: 'Montserrat', sans-serif;
                    font-weight: 500;
                    opacity: 1;
                }
            `}</style>

            <form style={styleForm.form} onSubmit={handleSubmit} noValidate>
                {campos.map((campo) => (
                    <CampoCadastro
                        key={campo.id}
                        id={campo.id}
                        label={campo.label}
                        type={campo.type}
                        placeholder={campo.placeholder}
                        value={formData[campo.name]}
                        onChange={handleChange(campo.name)}
                        icone={campo.icone}
                        isMobile={isMobile}
                    />
                ))}

                <div style={styleForm.areaBotao}>
                    <BotaoAuth label="Cadastrar" type="submit" isMobile={isMobile} />
                </div>
            </form>
        </div>
    );
};

export default FormularioCadastro;