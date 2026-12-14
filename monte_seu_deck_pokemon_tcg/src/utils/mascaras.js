// Máscaras dos campos do formulário (formato brasileiro)
// Cada função recebe o que a pessoa digitou e devolve o texto já formatado

// Data: 25122000 -> 25/12/2000
export function mascaraData(valor) {
  // Tira tudo o que não é número e limita a 8 dígitos (ddmmaaaa)
  const numeros = valor.replace(/\D/g, "").slice(0, 8);

  if (numeros.length <= 2) return numeros;
  if (numeros.length <= 4) return `${numeros.slice(0, 2)}/${numeros.slice(2)}`;
  return `${numeros.slice(0, 2)}/${numeros.slice(2, 4)}/${numeros.slice(4)}`;
}

// Telefone: 35999998888 -> (35) 99999-8888   |   3536221234 -> (35) 3622-1234
export function mascaraTelefone(valor) {
  // Tira tudo o que não é número e limita a 11 dígitos (DDD + 9 números)
  const numeros = valor.replace(/\D/g, "").slice(0, 11);

  if (numeros.length === 0) return "";
  if (numeros.length <= 2) return `(${numeros}`;

  const ddd = numeros.slice(0, 2);
  const resto = numeros.slice(2);

  // Celular tem 9 dígitos depois do DDD (5 + 4); fixo tem 8 (4 + 4)
  const tamanhoPrimeiraParte = resto.length > 8 ? 5 : 4;

  if (resto.length <= tamanhoPrimeiraParte) return `(${ddd}) ${resto}`;
  return `(${ddd}) ${resto.slice(0, tamanhoPrimeiraParte)}-${resto.slice(tamanhoPrimeiraParte)}`;
}
