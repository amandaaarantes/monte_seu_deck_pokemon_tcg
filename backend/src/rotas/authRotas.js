// Rotas de cadastro 
import { Router } from "express";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { cadastroSchema } from "../validacoes/usuarioSchema.js";
import { lerArquivo, salvarArquivo } from "../utils/arquivo.js";

const router = Router();

// POST /api/cadastro → cria um usuário novo
router.post("/cadastro", async (req, res) => {
  // O Zod confere se os dados que chegaram do formulário estão certos
  const resultado = cadastroSchema.safeParse(req.body);

  if (!resultado.success) {
    const erros = resultado.error.issues.map((erro) => ({
      campo: erro.path[0],
      mensagem: erro.message,
    }));
    return res.status(400).json({ erros });
  }

  const { nome, dataNascimento, telefone, email, senha } = resultado.data;

  // Confere se já existe alguém com esse email
  const usuarios = await lerArquivo("usuarios.json");
  const emailJaExiste = usuarios.some(
    (usuario) => usuario.email.toLowerCase() === email.toLowerCase()
  );

  if (emailJaExiste) {
    return res.status(409).json({ erros: [{ campo: "email", mensagem: "Este email já está cadastrado" }] });
  }

  // Embaralha a senha antes de salvar 
  const senhaCriptografada = await bcrypt.hash(senha, 10);

  // Monta o novo usuário e salva no arquivo
  const novoUsuario = {
    id: crypto.randomUUID(),
    nome,
    dataNascimento,
    telefone,
    email: email.toLowerCase(),
    senha: senhaCriptografada,
  };

  usuarios.push(novoUsuario);
  await salvarArquivo("usuarios.json", usuarios);

  // Responde que deu certo (sem mandar a senha de volta)
  res.status(201).json({
    mensagem: "Usuário cadastrado com sucesso!",
    usuario: { id: novoUsuario.id, nome, email: novoUsuario.email },
  });
});

export default router;
