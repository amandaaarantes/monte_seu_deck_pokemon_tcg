const URL_BASE = "https://api.tcgdex.net/v2/pt";

const MAPA_SUBTIPOS = {
  Grama: "Planta",
  Noturno: "Sombrio",
  Básica: "Normal",
};

// Faz o pedido para a TCGdex. Se a conexão falhar (internet oscilou),
// espera meio segundo e tenta mais uma vez antes de desistir
async function pedirParaApi(url) {
  try {
    return await fetch(url);
  } catch (erro) {
    console.warn("TCGdex não respondeu, tentando de novo...", erro.cause?.code || erro.message);
    await new Promise((resolver) => setTimeout(resolver, 500));
    return await fetch(url);
  }
}

// Busca uma lista de cartas na TCGdex aplicando filtros opcionais
export async function buscarCartas({ nome, categoria, subtipo, pagina } = {}) {
  const parametros = new URLSearchParams();

  // Define a página atual (padrão 1) e o limite de 24 cartas por página
  parametros.append("pagination:page", pagina || 1);
  parametros.append("pagination:itemsPerPage", 24);

  // Adiciona filtro por nome, se foi informado
  if (nome) {
    parametros.append("name", nome);
  }

  // Adiciona filtro por categoria (Pokémon, Treinador ou Energia)
  if (categoria) {
    parametros.append("category", categoria);
  }

  // Adiciona filtro por subtipo, convertendo os nomes do front para os da API
  if (subtipo && subtipo !== "Todos") {
    const subtipoApi = MAPA_SUBTIPOS[subtipo] || subtipo;

    if (categoria === "Pokémon") {
      parametros.append("types", subtipoApi);
    } else if (categoria === "Treinador") {
      parametros.append("trainerType", subtipoApi);
    } else if (categoria === "Energia") {
      parametros.append("energyType", subtipoApi);
    }
  }

  const url = `${URL_BASE}/cards?${parametros.toString()}`;
  const resposta = await pedirParaApi(url);

  // Se a API externa falhar, lança um erro para a rota devolver status 502
  if (!resposta.ok) {
    throw new Error(`Erro ao buscar cartas na TCGdex: ${resposta.status}`);
  }

  const cartas = await resposta.json();

  // Remove cartas sem imagem e devolve só os campos que o front-end usa
  return cartas
    .filter((carta) => Boolean(carta.image))
    .map((carta) => ({
      id: carta.id,
      name: carta.name,
      imgUrl: `${carta.image}/high.webp`,
    }));
}

// Busca os detalhes completos de uma única carta pelo ID
export async function buscarCartaPorId(id) {
  const url = `${URL_BASE}/cards/${encodeURIComponent(id)}`;
  const resposta = await pedirParaApi(url);

  // Se a carta não existir na API, devolve null
  if (resposta.status === 404) {
    return null;
  }

  // Qualquer outro erro da API lança exceção para virar status 502 na rota
  if (!resposta.ok) {
    throw new Error(`Erro ao buscar carta na TCGdex: ${resposta.status}`);
  }

  const carta = await resposta.json();

  // Descobre o subtipo da carta de acordo com a categoria dela
  let subtipo = null;

  if (carta.category === "Pokémon") {
    if (carta.types && carta.types.length > 0) {
      subtipo = carta.types[0];
    }
  } else if (carta.category === "Treinador") {
    subtipo = carta.trainerType || null;
  } else if (carta.category === "Energia") {
    if (carta.energyType === "Normal") {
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