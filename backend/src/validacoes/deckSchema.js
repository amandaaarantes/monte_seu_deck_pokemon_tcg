// Regras de validação do deck, usando a biblioteca Zod
import { z } from "zod";

// Uma carta dentro do deck: o id da carta (da TCGdex) e quantas cópias
const cartaDoDeckSchema = z.object({
  id: z.string({ error: "O id da carta é obrigatório" }).trim().min(1, "O id da carta é obrigatório"),
  quantity: z
    .number({ error: "A quantidade precisa ser um número" })
    .int("A quantidade precisa ser um número inteiro")
    .min(1, "A quantidade precisa ser no mínimo 1"),
});

// O deck: um nome e uma lista de cartas (se a lista não vier, começa vazia)
export const deckSchema = z.object({
  name: z
    .string({ error: "O nome do deck é obrigatório" })
    .trim()
    .min(1, "O nome do deck é obrigatório"),
  cards: z.array(cartaDoDeckSchema, { error: "As cartas precisam vir em uma lista" }).default([]),
});
