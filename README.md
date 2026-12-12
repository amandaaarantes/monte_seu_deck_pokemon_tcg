# monte_seu_deck_pokemon_tcg
trabalho programação web


## Back-end

API REST responsável pela autenticação de usuários, consulta e filtragem de cartas via API externa (TCGdex), listagem de decks sugeridos e gerenciamento (CRUD) dos decks personalizados de cada usuário.

### Tecnologias utilizadas

- **Node.js** e **Express** (servidor e gerenciamento de rotas)
- **Zod** (validação dos dados de entrada)
- **bcryptjs** (criptografia de senhas)
- **JSON Web Token (JWT)** (autenticação e proteção de rotas privadas)
- **API TCGdex** (consulta de cartas e imagens do Pokémon TCG em português)
- **Arquivos JSON** (persistência local de usuários, decks e decks sugeridos)

### Como rodar o back-end

1. Acesse a pasta do back-end:
   ```bash
   cd backend
   ```
2. Instale as dependências:
   ```bash
   npm install
   ```
3. Crie o arquivo de variáveis de ambiente a partir do exemplo e preencha o segredo do JWT:
   ```bash
   cp .env.example .env
   ```
4. Inicie o servidor em modo de desenvolvimento:
   ```bash
   npm run dev
   ```
5. O servidor ficará disponível em `http://localhost:3000`.

### Rotas da API

| Método | Rota | Autenticação | Descrição |
| :--- | :--- | :---: | :--- |
| `GET` | `/api/status` | Não | Verifica se o servidor está ativo e respondendo. |
| `POST` | `/api/cadastro` | Não | Cadastra um novo usuário validando os campos e criptografando a senha. |
| `POST` | `/api/login` | Não | Autentica o usuário e retorna o token JWT de acesso. |
| `GET` | `/api/cartas` | Sim | Lista e filtra cartas (`?nome=`, `?categoria=`, `?subtipo=`, `?pagina=`). |
| `GET` | `/api/cartas/:id` | Sim | Retorna os detalhes completos de uma carta específica pelo ID. |
| `GET` | `/api/decks-sugeridos` | Não | Lista os decks sugeridos de campeonatos com suas cartas de capa. |
| `GET` | `/api/decks-sugeridos/:id` | Não | Retorna os detalhes e todas as cartas de um deck sugerido. |
| `GET` | `/api/decks` | Sim | Lista todos os decks salvos pelo usuário autenticado. |
| `POST` | `/api/decks` | Sim | Cria um novo deck para o usuário (máx. 60 cartas e 4 cópias por carta, exceto Energia Básica). |
| `PUT` | `/api/decks/:id` | Sim | Atualiza o nome ou as cartas de um deck do usuário. |
| `DELETE` | `/api/decks/:id` | Sim | Remove um deck do usuário autenticado. |