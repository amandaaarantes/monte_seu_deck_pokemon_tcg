import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header/Header";
import FormularioCadastro from "../../components/FormularioCadastro/FormularioCadastro";
import Footer from "../../components/Footer/Footer";
import { requisicaoApi } from "../../services/api";
import "./Cadastro.css";

const Cadastro = () => {
    const navigate = useNavigate();
    const [erro, setErro] = useState("");
    const [carregando, setCarregando] = useState(false);

    // Envia o cadastro para o back-end
    // Se o back-end recusar algum campo (ex: email já cadastrado), devolve esses erros
    // para o formulário mostrar embaixo do campo certo
    const handleCadastro = async (dadosForm) => {
        setErro("");
        setCarregando(true);

        try {
            await requisicaoApi("/cadastro", {
                method: "POST",
                body: JSON.stringify(dadosForm),
            });

            alert("Conta criada com sucesso! Agora faça seu login.");
            navigate("/login");
        } catch (err) {
            if (err.erros) {
                // Transforma [{ campo: "email", mensagem: "..." }] em { email: "..." }
                const errosDoServidor = {};
                err.erros.forEach((e) => {
                    errosDoServidor[e.campo] = e.mensagem;
                });
                return errosDoServidor;
            }

            // Erro sem campo (servidor fora do ar, por exemplo): mostra na caixa geral
            setErro(err.message);
        } finally {
            setCarregando(false);
        }
    };

    return (
        <div className="cadastro-pagina">
            <header>
                <Header />
            </header>

            <main className="cadastro-main">
                <FormularioCadastro
                    onSubmitCadastro={handleCadastro}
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

export default Cadastro;