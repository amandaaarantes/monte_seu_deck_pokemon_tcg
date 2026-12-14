# monte_seu_deck_pokemon_tcg
trabalho programação web

## Back-end
API REST responsável pela autenticação de usuários, consulta e filtragem de cartas via API externa (TCGdex), listagem de decks sugeridos e gerenciamento (CRUD) dos decks personalizados de cada usuário.

### Tecnologias utilizadas
- Node.js e Express (servidor e gerenciamento de rotas)
- Zod (validação dos dados de entrada)
- bcryptjs (criptografia de senhas)
- JSON Web Token (JWT) (autenticação e proteção de rotas privadas)
- API TCGdex (consulta de cartas e imagens do Pokémon TCG em português)
- Arquivos JSON (persistência local de usuários, decks e decks sugeridos)

### Como rodar o back-end
1. Acesse a pasta do back-end: `cd backend`
2. Instale as dependências: `npm install`
3. Crie o arquivo de variáveis de ambiente a partir do exemplo e preencha o segredo do JWT: `cp .env.example .env`
4. Inicie o servidor em modo de desenvolvimento: `npm run dev`
5. O servidor ficará disponível em `http://localhost:3000`.

### Rotas da API
| Método | Rota | Autenticação | Descrição |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/status` | Não | Verifica se o servidor está ativo e respondendo. |
| `POST` | `/api/cadastro` | Não | Cadastra um novo usuário validando os campos e criptografando a senha. |
| `POST` | `/api/login` | Não | Autentica o usuário e retorna o token JWT de acesso. |
| `GET` | `/api/cartas` | Sim | Lista e filtra cartas, 25 por página (`?nome=`, `?categoria=`, `?subtipo=`, `?pagina=`). Responde `{ cartas, temMais, totalPaginas }`. |
| `GET` | `/api/cartas/:id` | Sim | Retorna os detalhes completos de uma carta específica pelo ID. |
| `GET` | `/api/decks-sugeridos` | Sim | Lista os decks sugeridos de campeonatos com suas cartas de capa. |
| `GET` | `/api/decks-sugeridos/:id` | Sim | Retorna os detalhes e todas as cartas de um deck sugerido. |
| `GET` | `/api/decks` | Sim | Lista todos os decks salvos pelo usuário autenticado, com o status de cada um (válido ou em montagem). |
| `POST` | `/api/decks` | Sim | Cria um novo deck para o usuário (máx. 60 cartas e 4 cópias por carta, exceto Energia Básica). |
| `POST` | `/api/decks/validar` | Sim | Confere uma lista de cartas sem salvar: responde `{ valido, problemas }` (deck válido = exatamente 60 cartas e pelo menos 1 Pokémon Básico). |
| `PUT` | `/api/decks/:id` | Sim | Atualiza o nome ou as cartas de um deck do usuário. |
| `DELETE` | `/api/decks/:id` | Sim | Remove um deck do usuário autenticado. |

---

## Front-end
Interface web em React + Vite que consome a API REST do back-end e a API TCGdex para busca e filtragem de cartas, visualização de baralhos sugeridos de campeonatos, autenticação com JWT e criação, leitura, atualização e remoção (CRUD) dos decks personalizados de cada usuário.

### Tecnologias utilizadas (Front-end)
- React e Vite
- React Router DOM (navegação entre páginas e proteção de rotas privadas com token JWT)
- HTML5, CSS3 (folhas de estilo dedicadas por componente/página, paleta própria, tipografia `Montserrat` e responsividade em `@media (max-width: 768px)`) e JavaScript
- React Icons (ícones da interface)
- Zod (validação dos formulários de Login e Cadastro antes de enviar ao back-end)

### Dependências e como instalar/rodar o front-end
1. Acesse a pasta do front-end:
   ```bash
   cd monte_seu_deck_pokemon_tcg
   ```
2. Instale todas as dependências do projeto (listadas no `package.json`):
   ```bash
   npm install
   ```
3. Caso precise instalar ou reinstalar pacotes específicos usados na interface e rotas:
   ```bash
   npm install react-router-dom react-icons zod
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

### Estrutura de pastas
```text
monte_seu_deck_pokemon_tcg/
├── backend/
└── monte_seu_deck_pokemon_tcg/
    ├── public/
    └── src/
        ├── app/
        │   ├── BuildYourDeck/
        │   ├── Cadastro/
        │   ├── Cards/
        │   ├── LandingPage/
        │   ├── Login/
        │   ├── MyDecks/
        │   ├── SuggestedDecks/
        │   └── ViewDeck/
        ├── assets/
        ├── components/
        │   ├── BotaoAuth/
        │   ├── Campo/
        │   ├── CardCard/
        │   ├── CardDeck/
        │   ├── CardDeckCard/
        │   ├── CardsSuggestedDeck/
        │   ├── Footer/
        │   ├── FormularioCadastro/
        │   ├── FormularioLogin/
        │   └── Header/
        └── services/
```

### Telas, validações e requisitos atendidos no front-end
- **LandingPage:** Página inicial apresentando a proposta do sistema e acesso para montar baralhos.
- **Cadastro e Login:** Telas de cadastro e autenticação com validação de campos vazios, e-mail válido e senha/confirmação de senha com no mínimo 4 caracteres, além de bloqueio de e-mail duplicado no back-end.
- **Rotas Privadas e Autenticação:** Páginas restritas exigem autenticação válida com JWT; tentar acessar diretamente sem estar autenticado bloqueia/redireciona o acesso.
- **Cards:** Consulta e filtragem de cartas do Pokémon TCG em português integradas à API TCGdex via back-end.
- **SuggestedDecks e ViewDeck:** Listagem de decks sugeridos de campeonatos e visualização detalhada das cartas que compõem um deck.
- **MyDecks e BuildYourDeck (CRUD completo):** Criação, leitura, atualização e remoção de decks personalizados do usuário, aplicando as regras de até 60 cartas por deck e no máximo 4 cópias de cada carta (exceto Energia Básica).

### Integrantes
- Karol Luiza Paiva Silva — https://github.com/karolluiza06
- Amanda de Almeida Arantes — https://github.com/amandaaarantes
- Rafaella Gonzales — https://github.com/Rafagfolch
