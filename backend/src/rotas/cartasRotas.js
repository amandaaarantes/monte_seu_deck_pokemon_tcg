import { Router } from "express";
import { buscarCartas, buscarCartaPorId } from "../servicos/tcgdex.js";

const router = Router();

// Rota para listar e filtrar cartas: GET /api/cartas
router.get("/", async (req, res) => {
  try {
    const { nome, categoria, subtipo, pagina } = req.query;

    const cartas = await buscarCartas({
      nome,
      categoria,
      subtipo,
      pagina,
    });

    res.status(200).json(cartas);
  } catch (erro) {
    console.error("Erro na rota GET /api/cartas:", erro.message);
    res.status(502).json({ mensagem: "Não foi possível buscar as cartas agora" });
  }
});

// Rota para buscar os detalhes de uma carta pelo ID: GET /api/cartas/:id
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const carta = await buscarCartaPorId(id);

    // Se a carta não existir na API, devolve erro 404
    if (!carta) {
      return res.status(404).json({ mensagem: "Carta não encontrada" });
    }

    res.status(200).json(carta);
  } catch (erro) {
    console.error("Erro na rota GET /api/cartas/:id:", erro.message);
    res.status(502).json({ mensagem: "Não foi possível buscar as cartas agora" });
  }
});

export default router;