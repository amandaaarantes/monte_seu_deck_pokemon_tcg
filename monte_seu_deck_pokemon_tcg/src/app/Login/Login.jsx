import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import Header from "../../components/Header/Header";
import FormularioLogin from "../../components/FormularioLogin/FormularioLogin";
import Footer from "../../components/Footer/Footer";
import { requisicaoApi, salvarSessao } from "../../services/api";
import "./Login.css";

const Login = () => {
    const navigate = useNavigate();
    const location = useLocation();

    // Se o usuário foi mandado para cá pelo RotaPrivada, já começa mostrando o aviso
    const [erro, setErro] = useState(location.state?.mensagem || "");
    const [carregando, setCarregando] = useState(false);

    const handleLogin = async (dadosForm) => {
        setErro("");
        setCarregando(true);

        try {
            const resposta = await requisicaoApi("/login", {
                method: "POST",
                body: JSON.stringify(dadosForm),
            });

            salvarSessao(resposta.token, resposta.usuario);
            navigate("/meus-decks");
        } catch (err) {
            setErro(err.message);
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div className="login-pagina">
            <header>
                <Header />
            </header>

            <main className="login-main">
                <FormularioLogin
                    onSubmitLogin={handleLogin}
                    onGoogleClick={() => alert("Login com Google ainda não implementado.")}
                    onEsqueceuSenha={() => alert("Entre em contato com o suporte para redefinir sua senha.")}
                    erro={erro}
                    carregando={carregando}
                />
            </main>

            <footer>
                <Footer />
            </footer>
        </div>
    );
};

export default Login;