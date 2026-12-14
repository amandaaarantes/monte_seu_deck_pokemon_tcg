// Regras de validação dos formulários de Login e Cadastro, usando a biblioteca Zod
// São as mesmas regras do back-end (backend/src/validacoes/usuarioSchema.js):
// o front valida antes de enviar (resposta rápida para o usuário)
// e o back-end valida de novo (porque alguém pode chamar a API direto, sem usar o site)
import { z } from "zod";

export const cadastroSchema = z
  .object({
    nome: z.string().trim().min(1, "O nome é obrigatório"),
    dataNascimento: z
      .string()
      .trim()
      .min(1, "A data de nascimento é obrigatória")
      .regex(/^\d{2}\/\d{2}\/\d{4}$/, "A data precisa estar no formato dd/mm/aaaa"),
    telefone: z
      .string()
      .trim()
      .min(1, "O telefone é obrigatório")
      .regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, "O telefone precisa estar no formato (99) 99999-9999"),
    email: z
      .string()
      .trim()
      .min(1, "O email é obrigatório")
      .email("Digite um email válido"),
    senha: z
      .string()
      .min(1, "A senha é obrigatória")
      .min(4, "A senha precisa ter no mínimo 4 caracteres"),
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
