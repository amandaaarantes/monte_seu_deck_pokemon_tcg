// Rotas de cadastro e login
import { Router } from "express";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { cadastroSchema, loginSchema } from "../validacoes/usuarioSchema.js";
import { lerArquivo, salvarArquivo } from "../utils/arquivo.js";
import { JWT_SEGREDO, JWT_VALIDADE } from "../config.js";
import { verificarToken } from "../middlewares/autenticacao.js";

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

// POST /api/login → confere email e senha e devolve um token
router.post("/login", async (req, res) => {
  // O Zod confere se os dados do formulário de login estão certos
  const resultado = loginSchema.safeParse(req.body);

  if (!resultado.success) {
    const erros = resultado.error.issues.map((erro) => ({
      campo: erro.path[0],
      mensagem: erro.message,
    }));
    return res.status(400).json({ erros });
  }

  const { email, senha } = resultado.data;

  // Procura o usuário com esse email
  const usuarios = await lerArquivo("usuarios.json");
  const usuario = usuarios.find(
    (usuario) => usuario.email === email.toLowerCase()
  );

  // Compara a senha digitada com a senha embaralhada que está salva
  const senhaCorreta = usuario && (await bcrypt.compare(senha, usuario.senha));

  // Mesma mensagem para email ou senha errados 
  if (!senhaCorreta) {
    return res.status(401).json({ mensagem: "Email ou senha incorretos" });
  }

  // Cria o token com os dados do usuário, assinado com a chave secreta
  const token = jwt.sign(
    { id: usuario.id, nome: usuario.nome, email: usuario.email },
    JWT_SEGREDO,
    { expiresIn: JWT_VALIDADE }
  );

  res.json({
    mensagem: "Login realizado com sucesso!",
    token,
    usuario: { id: usuario.id, nome: usuario.nome, email: usuario.email },
  });
});

// GET /api/perfil → rota PRIVADA: só funciona com um token válido
// O verificarToken roda antes e, se estiver tudo certo, preenche o req.usuario
router.get("/perfil", verificarToken, (req, res) => {
  res.json({ usuario: req.usuario });
});

export default router;
