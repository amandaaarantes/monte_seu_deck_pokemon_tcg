import { useState, useEffect } from "react";
import Header from "../components/Header/Header";
import FormularioLogin from "../components/FormularioLogin";
import Footer from "../components/Footer/Footer";

const Login = () => {
    const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth <= 768);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    const styleLogin = {
        pagina: {
            display: "flex",
            flexDirection: "column",
            minHeight: "100vh",
            width: "100%",
            backgroundColor: "#1f1f1f",
            fontFamily: "'Montserrat', sans-serif",
        },
        main: {
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: isMobile ? "24px 12px" : "40px 20px",
            boxSizing: "border-box",
        },
    };

    return (
        <div style={styleLogin.pagina}>
            <header>
                <Header />
            </header>

            <main style={styleLogin.main}>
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