# Karaokê Web - Programação III

Aplicação web de karaokê desenvolvida como projeto da disciplina de **Programação III**, do curso Técnico em Informática do Instituto Federal Sul-rio-grandense (IFSUL) – Câmpus Passo Fundo.

O projeto permite visualizar músicas cadastradas, selecionar uma música e acompanhar a apresentação de suas partes por meio de um player interativo. A aplicação integra tecnologias de desenvolvimento web, servidor, API e banco de dados.

---

## 📌 Sobre o projeto

O Karaokê Web foi desenvolvido com o objetivo de aplicar os conceitos estudados na disciplina de Programação III, integrando o desenvolvimento de uma interface web com a construção de um servidor, organização do código, utilização de uma API e persistência de dados.

A aplicação foi estruturada de forma a separar as responsabilidades entre front-end, back-end e acesso ao banco de dados, utilizando a arquitetura DAO para organizar as operações relacionadas aos dados.

---

## 🚀 Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| HTML5 | Estrutura da interface |
| CSS3 | Estilização e organização visual |
| JavaScript | Lógica e interatividade |
| Node.js | Ambiente de execução do back-end |
| Express | Construção do servidor e gerenciamento de rotas |
| Supabase | Banco de dados relacional |
| Git | Controle de versões |
| GitHub | Hospedagem do código |
| Render | Hospedagem da aplicação web |

---

## ⚙️ Funcionalidades

- Visualização da lista de músicas cadastradas;
- Seleção de músicas para reprodução;
- Apresentação das partes da música;
- Organização das partes por ordem;
- Controle de apresentação das partes por meio do player;
- Armazenamento de dados no Supabase;
- API para operações de gerenciamento de músicas;
- Operações CRUD;
- Organização do acesso ao banco de dados por meio da DAO.

---

## 🏗️ Arquitetura do projeto

O sistema é organizado em diferentes camadas, responsáveis por funções específicas.

### Front-end

Responsável pela interface com o usuário, utilizando HTML, CSS e JavaScript. Permite visualizar as músicas, interagir com o player e realizar operações disponíveis na aplicação.

### Back-end

Desenvolvido com Node.js e Express, responsável por receber requisições, gerenciar rotas e encaminhar operações para a camada de acesso aos dados.

### DAO — Data Access Object

Camada responsável por organizar as operações de acesso ao banco de dados, separando essa responsabilidade da lógica principal do servidor.

### Banco de dados

Utiliza o Supabase para armazenar e organizar os dados referentes aos artistas, músicas e partes das músicas.

---

## 🗄️ Estrutura do banco de dados

O banco de dados é organizado em três tabelas principais:

### `artistas`

Armazena os dados dos artistas.

- `id`: identificador do artista;
- `nome`: nome do artista;
- `criado_em`: data de criação do registro.

### `musicas`

Armazena os dados das músicas.

- `id`: identificador da música;
- `nome`: nome da música;
- `artista_id`: referência ao artista;
- `criado_em`: data de criação do registro.

### `partes`

Armazena os segmentos das músicas.

- `id`: identificador da parte;
- `musica_id`: referência à música;
- `ordem`: ordem de apresentação;
- `letra`: conteúdo da parte;
- `tempo_espera`: tempo associado à apresentação;
- `tag`: classificação da parte.

### Relacionamentos

- Um artista pode possuir várias músicas.
- Cada música está associada a um artista.
- Uma música pode possuir várias partes.
- Cada parte está associada a uma música.

---

## 🔄 API e operações CRUD

A aplicação utiliza rotas HTTP para realizar operações com os dados.

| Método HTTP | Operação | Descrição |
|---|---|---|
| GET | Read | Consulta de músicas e dados |
| POST | Create | Inserção de dados |
| PUT | Update | Atualização de dados |
| DELETE | Delete | Exclusão de dados |

As operações são organizadas no servidor Express e encaminhadas para a camada DAO, responsável pelo acesso ao banco de dados.

---

## 📁 Estrutura de arquivos

```text
Trabalho_ProgIII_-Evellyn_Gabriela/
│
├── dao/
│   ├── musicaDAO.js
│   └── musicaDAO_inicial.js
│
├── public/
│   ├── audio/
│   ├── img/
│   ├── index.html
│   ├── estilo.css
│   └── player.js
│
├── sql/
│   └── schema.sql
│
├── app.js
├── musica.js
├── parte.js
├── migrarDados.js
├── supabaseClient.js
├── package.json
├── package-lock.json
├── testes_musicas.http
├── respostas.md
└── README.md
```

---

## 💻 Como executar o projeto localmente

### 1. Pré-requisitos

Para executar o projeto, é necessário ter instalado:

- [Node.js](https://nodejs.org/)
- Git
- Uma conta e projeto configurado no Supabase

### 2. Clonar o repositório

```bash
git clone https://github.com/EvellynMorais/Trabalho_ProgIII_-Evellyn_Gabriela.git
```

### 3. Entrar na pasta do projeto

```bash
cd Trabalho_ProgIII_-Evellyn_Gabriela
```

### 4. Instalar as dependências

```bash
npm install
```

### 5. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto e configure as variáveis necessárias para a conexão com o Supabase:

```env
SUPABASE_URL=sua_url_do_supabase
SUPABASE_SECRET_KEY=sua_chave_secreta
```

> **Importante:** O arquivo `.env` contém informações sensíveis e não deve ser enviado ao GitHub.

### 6. Executar o projeto

```bash
npm start
```

### 7. Acessar a aplicação

Abra o navegador e acesse:

```text
http://localhost:3000
```

---

## 🌐 Hospedagem

**Repositório GitHub:**

https://github.com/EvellynMorais/Trabalho_ProgIII_-Evellyn_Gabriela

**Aplicação online:**

> Inserir aqui o link da aplicação no Render, quando o deploy estiver funcionando.

---

## 📚 Objetivos acadêmicos

O desenvolvimento do projeto possibilitou a aplicação prática de conceitos relacionados a:

- Programação em JavaScript;
- Desenvolvimento de aplicações web;
- Node.js e Express;
- APIs e requisições HTTP;
- Operações CRUD;
- Organização de código;
- Arquitetura DAO;
- Banco de dados relacionais;
- Integração entre front-end e back-end;
- Controle de versões com Git.

---

## 👩‍💻 Desenvolvedoras

Projeto desenvolvido por **Évellyn Carvalho e Gabriela Casaroto**, como atividade da disciplina de Programação III, no curso Técnico em Informática do IFSUL – Câmpus Passo Fundo.
**IFSUL – Câmpus Passo Fundo**  
**Curso Técnico em Informática**  
**Disciplina: Programação III**
