import { useState, useEffect } from "react";
import { FaRegEnvelope, FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import CampoCadastro from "./Campo/Campo";
import BotaoAuth from "./BotaoAuth/BotaoAuth";
import { Link } from "react-router-dom";

const FormularioLogin = ({
  onSubmitLogin,
  onGoogleClick,
  onEsqueceuSenha,
  onCriarConta,
}) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    senha: "",
  });

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleChange = (campo) => (evento) => {
    setFormData({
      ...formData,
      [campo]: evento.target.value,
    });
  };

  const handleSubmit = (evento) => {
    evento.preventDefault();
    if (onSubmitLogin) {
      onSubmitLogin(formData);
    }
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
      id: "login-email",
      name: "email",
      label: "Email",
      type: "email",
      placeholder: "alguem@gmail.com",
      icone: <FaRegEnvelope size={16} aria-hidden="true" />,
    },
    {
      id: "login-senha",
      name: "senha",
      label: "Senha",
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
  ];

  const styleForm = {
    card: {
      width: "100%",
      maxWidth: "420px",
      minHeight: isMobile ? "460px" : "510px",
      backgroundColor: "#D61E92",
      borderRadius: isMobile ? "22px" : "28px",
      padding: isMobile ? "34px 22px" : "44px 36px",
      boxSizing: "border-box",
      boxShadow: "0 10px 26px rgba(0, 0, 0, 0.35)",
      fontFamily: "'Montserrat', sans-serif",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
    },
    form: {
      display: "flex",
      flexDirection: "column",
      gap: isMobile ? "16px" : "18px",
    },
    areaBotaoLogin: {
      marginTop: isMobile ? "14px" : "18px",
      display: "flex",
      justifyContent: "center",
    },
    areaGoogle: {
      marginTop: "14px",
      display: "flex",
      justifyContent: "center",
    },
    botaoGoogle: {
      width: "100%",
      maxWidth: isMobile ? "220px" : "250px",
      height: isMobile ? "40px" : "42px",
      backgroundColor: "#FFFFFF",
      color: "#1C3B55",
      border: "none",
      borderRadius: "10px",
      fontFamily: "'Montserrat', sans-serif",
      fontSize: isMobile ? "12px" : "13px",
      fontWeight: 700,
      cursor: "pointer",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: "8px",
      boxShadow: "0 4px 10px rgba(0, 0, 0, 0.18)",
    },
    linksAbaixo: {
      marginTop: "22px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "12px",
    },
    linkBotao: {
      background: "none",
      border: "none",
      padding: 0,
      cursor: "pointer",
      color: "#FFFFFF",
      fontFamily: "'Montserrat', sans-serif",
      fontSize: isMobile ? "12px" : "13px",
      fontWeight: 700,
      textAlign: "center",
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

        <div style={styleForm.areaBotaoLogin}>
          <BotaoAuth label="Login" type="submit" isMobile={isMobile} />
        </div>

        <div style={styleForm.areaGoogle}>
          <button
            type="button"
            onClick={onGoogleClick}
            style={styleForm.botaoGoogle}
          >
            <FcGoogle size={18} aria-hidden="true" />
            <span>Entrar com Google</span>
          </button>
        </div>

        <div style={styleForm.linksAbaixo}>
          <button
            type="button"
            onClick={onEsqueceuSenha}
            style={styleForm.linkBotao}
          >
            Esqueceu a Senha?
          </button>

          <Link
            to="/Cadastro"
            style={{
              ...styleForm.linkBotao,
              textDecoration: "none",
              display: "inline-block",
            }}
          >
            Não tem conta? Criar conta
          </Link>
        </div>
      </form>
    </div>
  );
};

export default FormularioLogin;
