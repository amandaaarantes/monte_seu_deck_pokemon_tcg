// Funções para ler e salvar os arquivos JSON que funcionam como um "banco de dados"
import fs from "fs/promises";
import path from "path";

// Caminho da pasta backend/data (onde ficam os arquivos .json)
const PASTA_DADOS = path.join(import.meta.dirname, "..", "..", "data");

// Lê um arquivo JSON e devolve o conteúdo (uma lista)
// Se o arquivo ainda não existir, devolve uma lista vazia
export async function lerArquivo(nomeArquivo) {
  const caminho = path.join(PASTA_DADOS, nomeArquivo);

  try {
    const texto = await fs.readFile(caminho, "utf-8");
    return JSON.parse(texto);
  } catch (erro) {
    if (erro.code === "ENOENT") {
      return [];
    }
    throw erro;
  }
}

// Salva uma lista dentro de um arquivo JSON (cria a pasta e o arquivo se não existirem)
export async function salvarArquivo(nomeArquivo, dados) {
  const caminho = path.join(PASTA_DADOS, nomeArquivo);

  await fs.mkdir(PASTA_DADOS, { recursive: true });
  await fs.writeFile(caminho, JSON.stringify(dados, null, 2));
}
