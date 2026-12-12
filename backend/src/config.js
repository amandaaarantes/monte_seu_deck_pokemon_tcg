// Configurações que vêm do arquivo .env 

// Chave secreta usada para "assinar" os tokens JWT
export const JWT_SEGREDO = process.env.JWT_SEGREDO;

// Por quanto tempo o token vale (ex: "2h" = 2 horas)
export const JWT_VALIDADE = "2h";

// Se esqueceram de criar o .env, o servidor avisa na hora em vez de funcionar errado
if (!JWT_SEGREDO) {
  throw new Error(
    "Falta o JWT_SEGREDO. Copie o arquivo backend/.env.example para backend/.env"
  );
}
