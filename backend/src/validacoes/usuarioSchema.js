// Regras de validação do cadastro e do login, usando a biblioteca Zod
// IMPORTANTE: o front-end tem as MESMAS regras em src/validacoes/usuarioSchema.js
// (se mudar uma regra aqui, mude lá também)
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

// O { error: "..." } é a mensagem de quando o campo nem foi enviado
export const cadastroSchema = z
  .object({
    nome: z
      .string({ error: "O nome é obrigatório" })
      .trim()
      .min(1, "O nome é obrigatório")
      .min(3, "O nome precisa ter pelo menos 3 letras")
      .max(100, "O nome pode ter no máximo 100 caracteres")
      .regex(/^[A-Za-zÀ-ÖØ-öø-ÿ' -]+$/, "O nome só pode ter letras e espaços"),

    // Formato dd/mm/aaaa (ex: 25/12/2000) - o front já coloca as barras sozinho
    dataNascimento: z
      .string({ error: "A data de nascimento é obrigatória" })
      .trim()
      .min(1, "A data de nascimento é obrigatória")
      .regex(/^\d{2}\/\d{2}\/\d{4}$/, "A data precisa estar no formato dd/mm/aaaa")
      .refine(dataExiste, "Essa data não existe (confira o dia e o mês)")
      .refine(dataNoIntervalo, "A data precisa estar entre 1900 e hoje"),

    // Formato (35) 99999-9999 (celular) ou (35) 3622-1234 (fixo)
    telefone: z
      .string({ error: "O telefone é obrigatório" })
      .trim()
      .min(1, "O telefone é obrigatório")
      .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, "O telefone precisa estar no formato (99) 99999-9999")
      .refine(telefoneValido, "Telefone inválido: confira o DDD e o número (celular começa com 9)"),

    email: z
      .string({ error: "O email é obrigatório" })
      .trim()
      .min(1, "O email é obrigatório")
      .max(254, "O email pode ter no máximo 254 caracteres")
      .email("Digite um email válido"),

    // Máximo de 72 caracteres: é o limite do bcrypt (o que passar disso ele ignora)
    senha: z
      .string({ error: "A senha é obrigatória" })
      .min(1, "A senha é obrigatória")
      .min(4, "A senha precisa ter no mínimo 4 caracteres")
      .max(72, "A senha pode ter no máximo 72 caracteres"),

    confirmarSenha: z
      .string({ error: "A confirmação de senha é obrigatória" })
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
    .string({ error: "O email é obrigatório" })
    .trim()
    .min(1, "O email é obrigatório")
    .email("Digite um email válido"),
  senha: z
    .string({ error: "A senha é obrigatória" })
    .min(1, "A senha é obrigatória")
    .min(4, "A senha precisa ter no mínimo 4 caracteres"),
});
