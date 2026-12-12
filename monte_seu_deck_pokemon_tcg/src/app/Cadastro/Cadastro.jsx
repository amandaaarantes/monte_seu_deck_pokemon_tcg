import Header from "../../components/Header/Header";
import FormularioCadastro from "../../components/FormularioCadastro/FormularioCadastro";
import Footer from "../../components/Footer/Footer";
import "./Cadastro.css";

const Cadastro = () => {
    return (
        <div className="cadastro-pagina">
            <header>
                <Header />
            </header>

            <main className="cadastro-main">
                <FormularioCadastro />
            </main>

            <footer>
                <Footer />
            </footer>
        </div>
    );
};

export default Cadastro;