const API_URL = "http://localhost:3000/api";

// Salva o token JWT e os dados do usuário no navegador após o login
export function salvarSessao(token, usuario) {
  localStorage.setItem("token", token);
  localStorage.setItem("usuario", JSON.stringify(usuario));
}

// Remove os dados da sessão ao sair (logout)
export function limparSessao() {
  localStorage.removeItem("token");
  localStorage.removeItem("usuario");
}

// Lê o token salvo no navegador
export function obterToken() {
  return localStorage.getItem("token");
}

// Lê os dados do usuário logado
export function obterUsuario() {
  const dados = localStorage.getItem("usuario");
  return dados ? JSON.parse(dados) : null;
}

// Confere se existe um token salvo E se ele ainda está dentro da validade
// O JWT tem 3 partes separadas por ponto: cabeçalho.dados.assinatura
// A parte do meio (dados) guarda o "exp": a data em que o token vence (em segundos)
export function estaLogado() {
  const token = obterToken();
  if (!token) return false;

  try {
    const dados = JSON.parse(atob(token.split(".")[1]));
    const venceu = dados.exp * 1000 < Date.now();

    if (venceu) {
      limparSessao();
      return false;
    }

    return true;
  } catch {
    // Token com formato estranho: trata como se não estivesse logado
    limparSessao();
    return false;
  }
}

// Função padrão para fazer pedidos ao back-end
export async function requisicaoApi(caminho, opcoes = {}) {
  const token = obterToken();

  const headers = {
    "Content-Type": "application/json",
    ...(opcoes.headers || {}),
  };

  // Se o usuário estiver logado, envia o token JWT no cabeçalho
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const resposta = await fetch(`${API_URL}${caminho}`, {
    ...opcoes,
    headers,
  });

  const dados = await resposta.json().catch(() => null);

  // Se o back-end recusou o token (401), a sessão acabou: limpa e manda para o login
  // (no próprio /login o 401 significa "senha errada", então ali não redireciona)
  if (resposta.status === 401 && caminho !== "/login") {
    limparSessao();
    window.location.href = "/login";
  }

  // Se o back-end devolveu erro (400, 401, 404, 409, 502...)
  if (!resposta.ok) {
    if (dados?.erros && Array.isArray(dados.erros)) {
      const mensagens = dados.erros.map((e) => e.mensagem).join(" | ");
      const erro = new Error(mensagens);

      // Guarda também a lista { campo, mensagem }, para o formulário
      // mostrar cada erro embaixo do campo certo (ex: "Este email já está cadastrado")
      erro.erros = dados.erros;
      throw erro;
    }

    throw new Error(dados?.mensagem || "Erro ao comunicar com o servidor");
  }

  return dados;
}