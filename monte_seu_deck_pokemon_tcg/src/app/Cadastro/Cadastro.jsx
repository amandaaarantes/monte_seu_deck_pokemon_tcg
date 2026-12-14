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