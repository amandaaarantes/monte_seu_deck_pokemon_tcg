import express from "express";
import cors from "cors";
import authRotas from "./rotas/authRotas.js";
import cartasRotas from "./rotas/cartasRotas.js";
import decksSugeridosRotas from "./rotas/decksSugeridosRotas.js";

// Cria o servidor
const app = express();

// Porta onde o servidor vai "escutar" os pedidos
const PORTA = 3000;

// Deixa o front-end (que roda em outra porta - 5173) conversar com o back-end
app.use(cors());

// Faz o servidor entender dados em JSON que chegam nos pedidos
app.use(express.json());

// Rota de teste: serve só para conferir se o servidor está funcionando
app.get("/api/status", (req, res) => {
  res.json({ mensagem: "Servidor do Monte Seu Deck funcionando" });
});

// Rotas de cadastro e login (ficam em /api/cadastro, /api/login...)
app.use("/api", authRotas);

// Rotas de cartas (ficam em /api/cartas e /api/cartas/:id)
app.use("/api/cartas", cartasRotas);

// Rotas de decks sugeridos (ficam em /api/decks-sugeridos e /api/decks-sugeridos/:id)
app.use("/api/decks-sugeridos", decksSugeridosRotas);

// Liga o servidor
app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});
