const URL_BASE = "https://api.tcgdex.net/v2/pt";
const LIMITE_POR_PAGINA = 25;

const MAPA_SUBTIPOS = {
  Grama: "Planta",
  Noturno: "Sombrio",
};

// Reconhece os nomes das Energias Básicas na TCGdex em português, por exemplo:
// "Energia Fire Básica", "Energia de Fogo", "Energia de Raios", "Energia Psíquica"
const REGEX_ENERGIA_BASICA =
  /básica|^energia (de )?(planta|grama|fogo|água|raios|relâmpago|psíquica|psíquico|luta|escuridão|metal|fada)$/i;

const cacheImagens = new Map();

// Descobre pelo NOME se a carta é uma Energia Básica (ex: "Energia de Fogo", "Energia Psychic Básica")
// Usado quando a TCGdex não manda a categoria da carta (como na listagem de cartas)
export function ehEnergiaBasicaPorNome(nome = "") {
  return REGEX_ENERGIA_BASICA.test(nome.trim());
}

function ehSubtipoTodos(subtipo) {
  return !subtipo || /^tod[oa]s$/i.test(subtipo.trim());
}

async function pedirParaApi(url) {
  try {
    return await fetch(url);
  } catch {
    await new Promise((resolver) => setTimeout(resolver, 500));
    return await fetch(url);
  }
}

async function imagemExiste(url) {
  if (cacheImagens.has(url)) {
    return cacheImagens.get(url);
  }

  try {
    const resposta = await fetch(url, { method: "HEAD" });
    const valida = resposta.ok;
    cacheImagens.set(url, valida);
    return valida;
  } catch {
    cacheImagens.set(url, false);
    return false;
  }
}

async function filtrarCartasComImagemValida(cartas) {
  const candidatas = cartas
    .filter((carta) => typeof carta.image === "string" && carta.image.trim() !== "")
    .map((carta) => ({
      id: carta.id,
      name: carta.name,
      imgUrl: `${carta.image}/high.webp`,
      // Avisa o front se a carta é Energia Básica (que pode ter mais de 4 cópias no deck)
      energiaBasica: ehEnergiaBasicaPorNome(carta.name),
    }));

  const resultados = await Promise.all(
    candidatas.map(async (carta) => ((await imagemExiste(carta.imgUrl)) ? carta : null))
  );

  return resultados.filter(Boolean);
}

export async function buscarCartas({ nome, categoria, subtipo, pagina } = {}) {
  const semSubtipo = ehSubtipoTodos(subtipo);
  const ehCategoriaEnergia = categoria === "Energia";
  const paginaAtual = Number(pagina) || 1;
  const itensPorLote = ehCategoriaEnergia ? 100 : 50;

  const montarUrl = (numPagina) => {
    const parametros = new URLSearchParams();
    parametros.append("pagination:page", numPagina);
    parametros.append("pagination:itemsPerPage", itensPorLote);

    if (nome) {
      parametros.append("name", nome);
    }

    if (categoria) {
      parametros.append("category", categoria);
    }

    if (!semSubtipo) {
      const subtipoApi = MAPA_SUBTIPOS[subtipo] || subtipo;

      if (categoria === "Pokémon") {
        parametros.append("types", subtipoApi);
      } else if (categoria === "Treinador") {
        parametros.append("trainerType", subtipoApi);
      }
    }

    return `${URL_BASE}/cards?${parametros.toString()}`;
  };

  const cartasValidas = [];
  let lote = paginaAtual;
  let tentativas = 0;

  while (cartasValidas.length < LIMITE_POR_PAGINA && tentativas < 3) {
    const resposta = await pedirParaApi(montarUrl(lote));

    if (!resposta.ok) {
      throw new Error(`Erro ao buscar cartas na TCGdex: ${resposta.status}`);
    }

    let cartas = await resposta.json();
    if (!Array.isArray(cartas) || cartas.length === 0) {
      break;
    }

    const acabouApi = cartas.length < itensPorLote;

    if (ehCategoriaEnergia && !semSubtipo) {
      const subtipoNormalizado = subtipo.toLowerCase();
      const querBasica = subtipoNormalizado.includes("básic") || subtipoNormalizado === "normal";

      cartas = cartas.filter((carta) => {
        const ehBasica = ehEnergiaBasicaPorNome(carta.name);
        return querBasica ? ehBasica : !ehBasica;
      });
    }

    const validasDoLote = await filtrarCartasComImagemValida(cartas);

    for (const carta of validasDoLote) {
      if (!cartasValidas.some((c) => c.id === carta.id)) {
        cartasValidas.push(carta);
      }
      if (!ehCategoriaEnergia && cartasValidas.length >= LIMITE_POR_PAGINA) {
        break;
      }
    }

    if (acabouApi || ehCategoriaEnergia) {
      break;
    }

    lote += 1;
    tentativas += 1;
  }

  return ehCategoriaEnergia ? cartasValidas : cartasValidas.slice(0, LIMITE_POR_PAGINA);
}

export async function buscarCartaPorId(id) {
  const url = `${URL_BASE}/cards/${encodeURIComponent(id)}`;
  const resposta = await pedirParaApi(url);

  if (resposta.status === 404) {
    return null;
  }

  if (!resposta.ok) {
    throw new Error(`Erro ao buscar carta na TCGdex: ${resposta.status}`);
  }

  const carta = await resposta.json();

  let subtipo = null;

  if (carta.category === "Pokémon") {
    if (carta.types && carta.types.length > 0) {
      subtipo = carta.types[0];
    }
  } else if (carta.category === "Treinador") {
    subtipo = carta.trainerType || null;
  } else if (carta.category === "Energia") {
    if (carta.energyType === "Normal" || ehEnergiaBasicaPorNome(carta.name)) {
      subtipo = "Básica";
    } else {
      subtipo = carta.energyType || null;
    }
  }

  return {
    id: carta.id,
    name: carta.name,
    imgUrl: carta.image ? `${carta.image}/high.webp` : null,
    collection: carta.set ? carta.set.name : null,
    category: carta.category || null,
    subtype: subtipo,
  };
}