// Rotas do CRUD de decks do usuário logado
import { Router } from "express";
import crypto from "crypto";
import { verificarToken } from "../middlewares/autenticacao.js";
import { deckSchema } from "../validacoes/deckSchema.js";
import { lerArquivo, salvarArquivo } from "../utils/arquivo.js";
import { buscarCartaPorId, ehEnergiaBasicaPorNome } from "../servicos/tcgdex.js";

const router = Router();

// Regras do jogo
const MAXIMO_CARTAS = 60;
const MAXIMO_COPIAS = 4;

// TODAS as rotas deste arquivo passam pelo segurança (precisa estar logado)
router.use(verificarToken);

// Transforma os erros do Zod numa lista simples { campo, mensagem }
function formatarErrosZod(erroZod) {
  return erroZod.issues.map((erro) => ({
    campo: erro.path.join("."),
    mensagem: erro.message,
  }));
}

// Confere as regras do jogo e busca nome e imagem de cada carta na TCGdex
// Devolve { erros, cartasCompletas }
async function conferirCartas(cartas) {
  const erros = [];

  // Regra 1: a mesma carta não pode aparecer duas vezes na lista (é só aumentar a quantidade)
  const ids = cartas.map((carta) => carta.id);
  if (new Set(ids).size !== ids.length) {
    erros.push({ campo: "cards", mensagem: "Há cartas repetidas na lista. Use a quantidade" });
  }

  // Regra 2: no máximo 60 cartas no total
  const total = cartas.reduce((soma, carta) => soma + carta.quantity, 0);
  if (total > MAXIMO_CARTAS) {
    erros.push({ campo: "cards", mensagem: `O deck pode ter no máximo ${MAXIMO_CARTAS} cartas (tem ${total})` });
  }

  // Busca todas as cartas na TCGdex ao mesmo tempo
  const cartasDaApi = await Promise.all(cartas.map((carta) => buscarCartaPorId(carta.id)));

  const cartasCompletas = [];

  cartas.forEach((carta, posicao) => {
    const cartaApi = cartasDaApi[posicao];

    // Regra 3: a carta precisa existir
    if (!cartaApi) {
      erros.push({ campo: "cards", mensagem: `A carta "${carta.id}" não existe` });
      return;
    }

    // Regra 4: no máximo 4 cópias da mesma carta (Energia básica não tem limite)
    const ehEnergiaBasica = cartaApi.category === "Energia" && cartaApi.subtype === "Básica";
    if (!ehEnergiaBasica && carta.quantity > MAXIMO_COPIAS) {
      erros.push({
        campo: "cards",
        mensagem: `"${cartaApi.name}" pode ter no máximo ${MAXIMO_COPIAS} cópias`,
      });
    }

    cartasCompletas.push({
      id: cartaApi.id,
      name: cartaApi.name,
      imgUrl: cartaApi.imgUrl,
      quantity: carta.quantity,
    });
  });

  return { erros, cartasCompletas };
}

// Monta o resumo de um deck (o que aparece na tela "Meus Decks")
function resumoDoDeck(deck) {
  return {
    id: deck.id,
    name: deck.name,
    // A capa do deck é a imagem da primeira carta
    imgUrl: deck.cards.length > 0 ? deck.cards[0].imgUrl : null,
    totalCards: deck.cards.reduce((soma, carta) => soma + carta.quantity, 0),
  };
}

// READ: GET /api/decks → lista os decks do usuário logado

router.get("/", async (req, res) => {
  const decks = await lerArquivo("decks.json");

  // Filtra só os decks de quem está logado
  const meusDecks = decks.filter((deck) => deck.usuarioId === req.usuario.id);

  res.json(meusDecks.map(resumoDoDeck));
});

// READ: GET /api/decks/:id → mostra um deck com todas as cartas

router.get("/:id", async (req, res) => {
  const decks = await lerArquivo("decks.json");
  const deck = decks.find(
    (deck) => deck.id === req.params.id && deck.usuarioId === req.usuario.id
  );

  if (!deck) {
    return res.status(404).json({ mensagem: "Deck não encontrado" });
  }

  // Cada carta vai com "energiaBasica" para a tela de edição saber
  // quais cartas podem passar de 4 cópias
  const cartas = deck.cards.map((carta) => ({
    ...carta,
    energiaBasica: ehEnergiaBasicaPorNome(carta.name),
  }));

  res.json({ ...resumoDoDeck(deck), cards: cartas });
});

// CREATE: POST /api/decks → cria um deck novo

router.post("/", async (req, res) => {
  // 1. O Zod confere o formato dos dados
  const resultado = deckSchema.safeParse(req.body);
  if (!resultado.success) {
    return res.status(400).json({ erros: formatarErrosZod(resultado.error) });
  }

  try {
    // 2. Confere as regras do jogo
    const { erros, cartasCompletas } = await conferirCartas(resultado.data.cards);
    if (erros.length > 0) {
      return res.status(400).json({ erros });
    }

    // 3. Monta o deck e salva no arquivo
    const agora = new Date().toISOString();
    const novoDeck = {
      id: crypto.randomUUID(),
      usuarioId: req.usuario.id,
      name: resultado.data.name,
      cards: cartasCompletas,
      criadoEm: agora,
      atualizadoEm: agora,
    };

    const decks = await lerArquivo("decks.json");
    decks.push(novoDeck);
    await salvarArquivo("decks.json", decks);

    res.status(201).json({ ...resumoDoDeck(novoDeck), cards: novoDeck.cards });
  } catch (erro) {
    console.error("Erro na rota POST /api/decks:", erro.message);
    res.status(502).json({ mensagem: "Não foi possível conferir as cartas agora" });
  }
});

// UPDATE: PUT /api/decks/:id → edita o nome e as cartas de um deck

router.put("/:id", async (req, res) => {
  const resultado = deckSchema.safeParse(req.body);
  if (!resultado.success) {
    return res.status(400).json({ erros: formatarErrosZod(resultado.error) });
  }

  const decks = await lerArquivo("decks.json");
  const posicao = decks.findIndex(
    (deck) => deck.id === req.params.id && deck.usuarioId === req.usuario.id
  );

  if (posicao === -1) {
    return res.status(404).json({ mensagem: "Deck não encontrado" });
  }

  try {
    const { erros, cartasCompletas } = await conferirCartas(resultado.data.cards);
    if (erros.length > 0) {
      return res.status(400).json({ erros });
    }

    // Troca o nome e as cartas, mantendo o resto (id, dono, data de criação)
    decks[posicao] = {
      ...decks[posicao],
      name: resultado.data.name,
      cards: cartasCompletas,
      atualizadoEm: new Date().toISOString(),
    };

    await salvarArquivo("decks.json", decks);

    res.json({ ...resumoDoDeck(decks[posicao]), cards: decks[posicao].cards });
  } catch (erro) {
    console.error("Erro na rota PUT /api/decks/:id:", erro.message);
    res.status(502).json({ mensagem: "Não foi possível conferir as cartas agora" });
  }
});

// DELETE: DELETE /api/decks/:id → exclui um deck

router.delete("/:id", async (req, res) => {
  const decks = await lerArquivo("decks.json");
  const existe = decks.some(
    (deck) => deck.id === req.params.id && deck.usuarioId === req.usuario.id
  );

  if (!existe) {
    return res.status(404).json({ mensagem: "Deck não encontrado" });
  }

  // Guarda todos os decks MENOS o que vai ser excluído
  const decksRestantes = decks.filter((deck) => deck.id !== req.params.id);
  await salvarArquivo("decks.json", decksRestantes);

  res.json({ mensagem: "Deck excluído com sucesso!" });
});

export default router;
