import { useState } from "react";
import {
    FaRegUser,
    FaRegCalendarAlt,
    FaPhoneAlt,
    FaRegEnvelope,
    FaEye,
    FaEyeSlash,
} from "react-icons/fa";
import CampoCadastro from "../Campo/Campo";
import BotaoAuth from "../BotaoAuth/BotaoAuth";
import { mascaraData, mascaraTelefone } from "../../utils/mascaras";
import { cadastroSchema, errosPorCampo } from "../../validacoes/usuarioSchema";
import "./FormularioCadastro.css";

// Quais campos têm máscara, e qual função formata cada um
const MASCARAS = {
    dataNascimento: mascaraData,
    telefone: mascaraTelefone,
};

const FormularioCadastro = ({
    onSubmitCadastro,
    erro = "",
    carregando = false,
}) => {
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

    // Erros de validação de cada campo. Ex: { email: "Digite um email válido" }
    const [errosCampos, setErrosCampos] = useState({});

    const handleChange = (campo) => (evento) => {
        let valor = evento.target.value;

        // Se o campo tiver máscara (data ou telefone), formata enquanto a pessoa digita
        if (MASCARAS[campo]) {
            valor = MASCARAS[campo](valor);
        }

        setFormData({
            ...formData,
            [campo]: valor,
        });

        // Quando a pessoa volta a digitar no campo, o erro dele some
        setErrosCampos({ ...errosCampos, [campo]: "" });
    };

    const handleSubmit = async (evento) => {
        evento.preventDefault();

        // Valida com o Zod ANTES de enviar para o servidor
        const resultado = cadastroSchema.safeParse(formData);

        if (!resultado.success) {
            // Mostra os erros embaixo de cada campo e NÃO envia o formulário
            setErrosCampos(errosPorCampo(resultado.error));
            return;
        }

        setErrosCampos({});
        if (onSubmitCadastro) {
            // Se o servidor recusar algum campo (ex: email já cadastrado),
            // o erro volta para cá e aparece embaixo do campo, igual aos erros do Zod
            const errosDoServidor = await onSubmitCadastro(formData);
            if (errosDoServidor) {
                setErrosCampos(errosDoServidor);
            }
        }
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
            inputMode: "numeric",
            placeholder: "dd/mm/aaaa",
            icone: <FaRegCalendarAlt size={16} aria-hidden="true" />,
        },
        {
            id: "campo-telefone",
            name: "telefone",
            label: "Telefone",
            type: "tel",
            inputMode: "numeric",
            placeholder: "(35) 99999-9999",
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
                    className="formulario-cadastro-botao-olho"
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
                    className="formulario-cadastro-botao-olho"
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

    return (
        <div className="formulario-cadastro-card">
            <form className="formulario-cadastro-form" onSubmit={handleSubmit} noValidate>
                {campos.map((campo) => (
                    <CampoCadastro
                        key={campo.id}
                        id={campo.id}
                        label={campo.label}
                        type={campo.type}
                        inputMode={campo.inputMode}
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

                <div className="formulario-cadastro-area-botao">
                    <BotaoAuth
                        label={carregando ? "Cadastrando..." : "Cadastrar"}
                        type="submit"
                        disabled={carregando}
                    />
                </div>
            </form>
        </div>
    );
};

export default FormularioCadastro;