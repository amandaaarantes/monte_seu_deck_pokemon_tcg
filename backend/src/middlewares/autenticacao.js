// Middleware de autenticação: o "segurança" das rotas privadas
import jwt from "jsonwebtoken";
import { JWT_SEGREDO } from "../config.js";

export function verificarToken(req, res, next) {
  // O front manda o token no cabeçalho assim:  Authorization: Bearer <token>
  const cabecalho = req.headers.authorization;

  // Se não veio nada, ou não começa com "Bearer ", bloqueia
  if (!cabecalho || !cabecalho.startsWith("Bearer ")) {
    return res.status(401).json({ mensagem: "Você precisa fazer login" });
  }

  // Tira o "Bearer " da frente e fica só com o token
  const token = cabecalho.split(" ")[1];

  try {
    // Confere a assinatura e a validade. Se estiver errado ou vencido, cai no catch
    const dados = jwt.verify(token, JWT_SEGREDO);

    // Guarda os dados do usuário no pedido, para as próximas funções usarem
    req.usuario = { id: dados.id, nome: dados.nome, email: dados.email };

    // Deixa o pedido seguir para a rota
    next();
  } catch (erro) {
    return res.status(401).json({ mensagem: "Sessão inválida ou expirada. Faça login novamente" });
  }
}
