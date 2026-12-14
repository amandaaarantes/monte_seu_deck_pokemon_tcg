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
    // Falha de rede (internet caiu, TCGdex demorou): esconde a carta só desta vez,
    // mas NÃO guarda no cache, senão ela ficaria escondida até reiniciar o servidor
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

// Cache das listas de cartas: guarda a resposta da TCGdex para cada busca/filtro,
// assim trocar de página não precisa baixar a lista de novo
// Chave: a URL da busca | Valor: { cartas, horario }
const cacheListas = new Map();
const VALIDADE_CACHE = 10 * 60 * 1000; // 10 minutos, em milissegundos

// Baixa a lista COMPLETA de cartas de uma busca (sem paginação) e guarda no cache
async function buscarListaCompleta(url) {
  const guardado = cacheListas.get(url);
  if (guardado && Date.now() - guardado.horario < VALIDADE_CACHE) {
    return guardado.cartas;
  }

  const resposta = await pedirParaApi(url);
  if (!resposta.ok) {
    throw new Error(`Erro ao buscar cartas na TCGdex: ${resposta.status}`);
  }

  const dados = await resposta.json();
  const cartas = Array.isArray(dados) ? dados : [];

  cacheListas.set(url, { cartas, horario: Date.now() });
  return cartas;
}

// Lista e filtra cartas, 25 por página
// Devolve { cartas, temMais, totalPaginas }:
//   cartas       -> as cartas desta página
//   temMais      -> true se existe uma próxima página (libera o botão "Próxima" no front)
//   totalPaginas -> quantas páginas existem no total (para mostrar "Página 2 de 10")
export async function buscarCartas({ nome, categoria, subtipo, pagina } = {}) {
  const paginaAtual = Math.max(1, Number(pagina) || 1);

  // Monta a busca com os filtros (sem paginação: a TCGdex devolve a lista inteira)
  const parametros = new URLSearchParams();

  if (nome) {
    parametros.append("name", nome);
  }

  if (categoria) {
    parametros.append("category", categoria);
  }

  if (!ehSubtipoTodos(subtipo)) {
    const subtipoApi = MAPA_SUBTIPOS[subtipo] || subtipo;

    if (categoria === "Pokémon") {
      parametros.append("types", subtipoApi);
    } else if (categoria === "Treinador") {
      parametros.append("trainerType", subtipoApi);
    }
    // Energia: o filtro Básica/Especial é feito logo abaixo, pelo nome da carta
  }

  let todas = await buscarListaCompleta(`${URL_BASE}/cards?${parametros.toString()}`);

  // Filtro de Energia Básica/Especial pelo NOME (e não pelo campo energyType da TCGdex,
  // porque a TCGdex marca algumas energias especiais como "Normal" por engano)
  if (categoria === "Energia" && !ehSubtipoTodos(subtipo)) {
    const querBasica = subtipo.toLowerCase().includes("básic");
    todas = todas.filter((carta) => ehEnergiaBasicaPorNome(carta.name) === querBasica);
  }

  // 1. Tira as cartas que a TCGdex manda sem imagem ANTES de paginar
  //    (se tirasse depois, algumas páginas ficariam quase vazias)
  const comImagem = todas.filter((carta) => typeof carta.image === "string" && carta.image.trim() !== "");

  // 2. Corta só as 25 cartas da página pedida
  //    Ex: página 1 = posições 0 a 24, página 2 = posições 25 a 49...
  const inicio = (paginaAtual - 1) * LIMITE_POR_PAGINA;
  const cartasDaPagina = comImagem.slice(inicio, inicio + LIMITE_POR_PAGINA);

  // 3. Confere se a imagem de cada uma realmente abre (algumas URLs da TCGdex estão quebradas)
  const cartas = await filtrarCartasComImagemValida(cartasDaPagina);

  return {
    cartas,
    temMais: inicio + LIMITE_POR_PAGINA < comImagem.length,
    totalPaginas: Math.ceil(comImagem.length / LIMITE_POR_PAGINA),
  };
}

// Cache das cartas já buscadas por id (os dados de uma carta não mudam)
// Assim, conferir o mesmo deck várias vezes não pede tudo de novo para a TCGdex
const cacheCartas = new Map();

export async function buscarCartaPorId(id) {
  if (cacheCartas.has(id)) {
    return cacheCartas.get(id);
  }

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
    // Decide pelo NOME: a TCGdex marca algumas energias especiais como "Normal" por engano
    // (ex: "Energia Reversa"), e elas não podem passar de 4 cópias no deck
    subtipo = ehEnergiaBasicaPorNome(carta.name) ? "Básica" : "Especial";
  }

  const cartaFormatada = {
    id: carta.id,
    name: carta.name,
    imgUrl: carta.image ? `${carta.image}/high.webp` : null,
    collection: carta.set ? carta.set.name : null,
    category: carta.category || null,
    subtype: subtipo,
    // Todo deck precisa de pelo menos 1 Pokémon Básico (a TCGdex manda stage: "Básico")
    pokemonBasico: carta.category === "Pokémon" && carta.stage === "Básico",
  };

  cacheCartas.set(id, cartaFormatada);
  return cartaFormatada;
}