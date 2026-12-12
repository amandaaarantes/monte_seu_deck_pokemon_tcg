// Regras de validação do cadastro, usando a biblioteca Zod
import { z } from "zod";

// O { error: "..." } é a mensagem de quando o campo nem foi enviado
export const cadastroSchema = z
  .object({
    nome: z.string({ error: "O nome é obrigatório" }).trim().min(1, "O nome é obrigatório"),
    dataNascimento: z
      .string({ error: "A data de nascimento é obrigatória" })
      .trim()
      .min(1, "A data de nascimento é obrigatória"),
    telefone: z
      .string({ error: "O telefone é obrigatório" })
      .trim()
      .min(1, "O telefone é obrigatório"),
    email: z
      .string({ error: "O email é obrigatório" })
      .trim()
      .min(1, "O email é obrigatório")
      .email("Digite um email válido"),
    senha: z
      .string({ error: "A senha é obrigatória" })
      .min(4, "A senha precisa ter no mínimo 4 caracteres"),
    confirmarSenha: z
      .string({ error: "A confirmação de senha é obrigatória" })
      .min(4, "A confirmação precisa ter no mínimo 4 caracteres"),
  })
  
  // Confere se a senha e a confirmação são iguais
  .refine((dados) => dados.senha === dados.confirmarSenha, {
    message: "As senhas não são iguais",
    path: ["confirmarSenha"],
  });

// Regras de validação do login
export const loginSchema = z.object({
  email: z
    .string({ error: "O email é obrigatório" })
    .trim()
    .min(1, "O email é obrigatório")
    .email("Digite um email válido"),
  senha: z
    .string({ error: "A senha é obrigatória" })
    .min(4, "A senha precisa ter no mínimo 4 caracteres"),
});
