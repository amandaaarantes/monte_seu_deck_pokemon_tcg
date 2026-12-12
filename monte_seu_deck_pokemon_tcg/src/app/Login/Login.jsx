import Header from "../../components/Header/Header";
import FormularioLogin from "../../components/FormularioLogin/FormularioLogin";
import Footer from "../../components/Footer/Footer";
import "./Login.css";

const Login = () => {
    return (
        <div className="login-pagina">
            <header>
                <Header />
            </header>

            <main className="login-main">
                <FormularioLogin
                    onSubmitLogin={(dados) => console.log("Login:", dados)}
                    onGoogleClick={() => console.log("Login com Google")}
                    onEsqueceuSenha={() => console.log("Recuperar senha")}
                    onCriarConta={() => console.log("Ir para Cadastro")}
                />
            </main>

            <footer>
                <Footer />
            </footer>
        </div>
    );
};

export default Login;