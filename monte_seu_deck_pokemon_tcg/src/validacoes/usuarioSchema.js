// Regras de validação dos formulários de Login e Cadastro, usando a biblioteca Zod
// São as mesmas regras do back-end (backend/src/validacoes/usuarioSchema.js):
// o front valida antes de enviar (resposta rápida para o usuário)
// e o back-end valida de novo (porque alguém pode chamar a API direto, sem usar o site)
// IMPORTANTE: se mudar uma regra aqui, mude no back-end também
import { z } from "zod";

// ---------- Funções auxiliares ----------

// Confere se a data "dd/mm/aaaa" existe no calendário (ex: 31/02/2000 NÃO existe)
// O truque: o JavaScript "corrige" datas impossíveis (31/02 vira 02/03),
// então se o dia/mês/ano mudaram, é porque a data não existia
function dataExiste(texto) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(texto)) return true; // o formato errado já é avisado pelo regex
  const [dia, mes, ano] = texto.split("/").map(Number);
  const data = new Date(ano, mes - 1, dia);
  return data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia;
}

// Confere se a data está entre 01/01/1900 e hoje (ninguém nasceu no futuro)
function dataNoIntervalo(texto) {
  if (!/^\d{2}\/\d{2}\/\d{4}$/.test(texto)) return true;
  const [dia, mes, ano] = texto.split("/").map(Number);
  const data = new Date(ano, mes - 1, dia);
  return ano >= 1900 && data <= new Date();
}

// Confere se o telefone segue as regras do Brasil:
// - DDD com dois dígitos de 1 a 9 (não existe DDD com 0)
// - Celular: 9 dígitos começando com 9  -> (35) 99999-9999
// - Fixo: 8 dígitos começando com 2 a 5 -> (35) 3622-1234
function telefoneValido(texto) {
  if (!/^\(\d{2}\) \d{4,5}-\d{4}$/.test(texto)) return true; // o formato errado já é avisado pelo regex
  return /^\([1-9]{2}\) (9\d{4}|[2-5]\d{3})-\d{4}$/.test(texto);
}

// ---------- Cadastro ----------

export const cadastroSchema = z
  .object({
    nome: z
      .string()
      .trim()
      .min(1, "O nome é obrigatório")
      .min(3, "O nome precisa ter pelo menos 3 letras")
      .max(100, "O nome pode ter no máximo 100 caracteres")
      .regex(/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/, "O nome só pode ter letras e espaços"),

    dataNascimento: z
      .string()
      .trim()
      .min(1, "A data de nascimento é obrigatória")
      .regex(/^\d{2}\/\d{2}\/\d{4}$/, "A data precisa estar no formato dd/mm/aaaa")
      .refine(dataExiste, "Essa data não existe (confira o dia e o mês)")
      .refine(dataNoIntervalo, "A data precisa estar entre 1900 e hoje"),

    telefone: z
      .string()
      .trim()
      .min(1, "O telefone é obrigatório")
      .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, "O telefone precisa estar no formato (99) 99999-9999")
      .refine(telefoneValido, "Telefone inválido: confira o DDD e o número (celular começa com 9)"),

    email: z
      .string()
      .trim()
      .min(1, "O email é obrigatório")
      .max(254, "O email pode ter no máximo 254 caracteres")
      .email("Digite um email válido"),

    // Máximo de 72 caracteres: é o limite do bcrypt, que o back-end usa para criptografar a senha
    senha: z
      .string()
      .min(1, "A senha é obrigatória")
      .min(4, "A senha precisa ter no mínimo 4 caracteres")
      .max(72, "A senha pode ter no máximo 72 caracteres"),

    confirmarSenha: z
      .string()
      .min(1, "A confirmação de senha é obrigatória")
      .min(4, "A confirmação precisa ter no mínimo 4 caracteres"),
  })
  // Confere se a senha e a confirmação são iguais
  .refine((dados) => dados.senha === dados.confirmarSenha, {
    message: "As senhas não são iguais",
    path: ["confirmarSenha"],
  });

// ---------- Login ----------

export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "O email é obrigatório")
    .email("Digite um email válido"),
  senha: z
    .string()
    .min(1, "A senha é obrigatória")
    .min(4, "A senha precisa ter no mínimo 4 caracteres"),
});

// Transforma os erros do Zod em um objeto { campo: "mensagem" }
// Ex: { email: "Digite um email válido", senha: "A senha é obrigatória" }
// Assim cada campo do formulário consegue mostrar o seu próprio erro
export function errosPorCampo(erroZod) {
  const erros = {};

  erroZod.issues.forEach((erro) => {
    const campo = erro.path[0];
    // Guarda só o primeiro erro de cada campo
    if (!erros[campo]) {
      erros[campo] = erro.message;
    }
  });

  return erros;
}
