import { Router } from "express";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { buscarCartaPorId } from "../servicos/tcgdex.js";

const router = Router();

// Monta o caminho absoluto até o arquivo decksSugeridos.json
const CAMINHO_DECKS = path.join(import.meta.dirname, "..", "dados", "decksSugeridos.json");

// Lê e converte o arquivo JSON de decks sugeridos para objeto JavaScript
async function lerDecksSugeridos() {
  const conteudo = await readFile(CAMINHO_DECKS, "utf-8");
  return JSON.parse(conteudo);
}

// Rota para listar os decks sugeridos (resumo com carta de capa): GET /api/decks-sugeridos
router.get("/", async (req, res) => {
  try {
    const decks = await lerDecksSugeridos();

    // Busca a imagem da capa de todos os decks em paralelo
    const listaResumo = await Promise.all(
      decks.map(async (deck) => {
        const cartaCapa = await buscarCartaPorId(deck.capa);

        return {
          id: deck.id,
          name: deck.name,
          subtitle: deck.subtitle,
          imgUrl: cartaCapa ? cartaCapa.imgUrl : null,
        };
      })
    );

    res.status(200).json(listaResumo);
  } catch (erro) {
    console.error("Erro na rota GET /api/decks-sugeridos:", erro.message);
    res.status(502).json({ mensagem: "Não foi possível buscar os decks sugeridos agora" });
  }
});

// Rota para ver os detalhes e todas as cartas de um deck: GET /api/decks-sugeridos/:id
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const decks = await lerDecksSugeridos();

    // Procura no JSON o deck que tem o mesmo id pedido na URL
    const deckEncontrado = decks.find((deck) => deck.id === id);

    // Se o id não existir no JSON, devolve erro 404
    if (!deckEncontrado) {
      return res.status(404).json({ mensagem: "Deck não encontrado" });
    }

    // Busca a capa e todas as cartas do deck em paralelo na TCGdex
    const [cartaCapa, cartasDetalhadas] = await Promise.all([
      buscarCartaPorId(deckEncontrado.capa),
      Promise.all(
        deckEncontrado.cartas.map(async (item) => {
          const dadosCarta = await buscarCartaPorId(item.id);

          return {
            id: item.id,
            name: dadosCarta ? dadosCarta.name : item.id,
            imgUrl: dadosCarta ? dadosCarta.imgUrl : null,
            quantity: item.quantity,
          };
        })
      ),
    ]);

    res.status(200).json({
      id: deckEncontrado.id,
      name: deckEncontrado.name,
      subtitle: deckEncontrado.subtitle,
      imgUrl: cartaCapa ? cartaCapa.imgUrl : null,
      cards: cartasDetalhadas,
    });
  } catch (erro) {
    console.error("Erro na rota GET /api/decks-sugeridos/:id:", erro.message);
    res.status(502).json({ mensagem: "Não foi possível buscar os decks sugeridos agora" });
  }
});

export default router;