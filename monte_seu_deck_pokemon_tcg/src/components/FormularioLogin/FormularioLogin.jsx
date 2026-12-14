import { useState } from "react";
import { FaRegEnvelope, FaEye, FaEyeSlash } from "react-icons/fa";
import CampoCadastro from "../Campo/Campo";
import BotaoAuth from "../BotaoAuth/BotaoAuth";
import { Link } from "react-router-dom";
import { loginSchema, errosPorCampo } from "../../validacoes/usuarioSchema";
import "./FormularioLogin.css";

const FormularioLogin = ({
  onSubmitLogin,
  erro = "",
  carregando = false,
}) => {
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    senha: "",
  });

  // Erros de validação de cada campo. Ex: { senha: "A senha é obrigatória" }
  const [errosCampos, setErrosCampos] = useState({});

  const handleChange = (campo) => (evento) => {
    setFormData({
      ...formData,
      [campo]: evento.target.value,
    });

    // Quando a pessoa volta a digitar no campo, o erro dele some
    setErrosCampos({ ...errosCampos, [campo]: "" });
  };

  const handleSubmit = (evento) => {
    evento.preventDefault();

    // Valida com o Zod ANTES de enviar para o servidor
    const resultado = loginSchema.safeParse(formData);

    if (!resultado.success) {
      // Mostra os erros embaixo de cada campo e NÃO envia o formulário
      setErrosCampos(errosPorCampo(resultado.error));
      return;
    }

    setErrosCampos({});
    if (onSubmitLogin) {
      onSubmitLogin(formData);
    }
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
          className="formulario-login-botao-olho"
          aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
        >
          {mostrarSenha ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
        </button>
      ),
    },
  ];

  return (
    <div className="formulario-login-card">
      <form
        className="formulario-login-form"
        onSubmit={handleSubmit}
        noValidate
      >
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
            erro={errosCampos[campo.name]}
          />
        ))}

        {erro && (
          <div
            style={{
              backgroundColor: "#330659",
              color: "#FFFFFF",
              padding: "10px 14px",
              borderRadius: "10px",
              fontSize: "13px",
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            {erro}
          </div>
        )}

        <div className="formulario-login-area-botao">
          <BotaoAuth
            label={carregando ? "Entrando..." : "Login"}
            type="submit"
            disabled={carregando}
          />
        </div>

        <div className="formulario-login-links-abaixo">
          <Link to="/cadastro" className="formulario-login-link-botao">
            Não tem conta? Criar conta
          </Link>
        </div>
      </form>
    </div>
  );
};

export default FormularioLogin;