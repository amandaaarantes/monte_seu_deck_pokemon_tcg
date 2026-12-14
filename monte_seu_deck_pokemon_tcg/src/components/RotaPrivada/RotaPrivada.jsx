// Componente que protege as páginas que só podem ser vistas com login
// Uso no main.jsx:  <Route path="/cartas" element={<RotaPrivada><Cards /></RotaPrivada>} />
import { Navigate } from "react-router-dom";
import { estaLogado } from "../../services/api";

const RotaPrivada = ({ children }) => {
  // Se não estiver logado (ou o token venceu), não mostra a página:
  // manda para o login levando uma mensagem de erro junto
  if (!estaLogado()) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ mensagem: "Você precisa fazer login para acessar essa página." }}
      />
    );
  }

  // Se estiver logado, mostra a página normalmente
  return children;
};

export default RotaPrivada;
