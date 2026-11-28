<div align="center">

# template-base-fullstack

Template inicial para aplicações fullstack com React, TypeScript, Vite e Node.js.

[![React](https://img.shields.io/badge/React-19.3.1-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4.0-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](./LICENSE)

## Sumário | Summary

| Português                                     | English                                   |
| --------------------------------------------- | ----------------------------------------- |
| [Sobre o template](#sobre-o-template)         | [About the template](#about-the-template) |
| [Como começar](#como-comecar)                 | [Getting started](#getting-started)       |
| [Estrutura do projeto](#estrutura-do-projeto) | [Project structure](#project-structure)   |
| [Comandos disponíveis](#comandos-disponiveis) | [Available commands](#available-commands) |
| [Personalização](#personalizacao)             | [Customization](#customization)           |
| [Licença](#licenca)                           | [License](#license)                       |

</div>

<a name="sobre-o-template"></a>

## 📌 Sobre o template

Este repositório é uma base para iniciar projetos fullstack. Ele contém duas aplicações independentes: uma interface frontend com React, TypeScript e Vite, e uma API backend com Node.js e TypeScript.

O template inclui configurações de ESLint, Prettier, Husky e lint-staged. O frontend já tem a estrutura inicial do React; o backend disponibiliza uma rota simples de saúde (`GET /health`) e pode ser expandido conforme as necessidades do projeto.

Use Node.js 24 ou superior. Instale e execute as dependências separadamente dentro de `frontend/` e `backend/`; não há configuração de instalação na raiz.

### Versões no template

As versões abaixo correspondem às dependências instaladas e registradas nos lockfiles:

| Parte    | Tecnologia / ferramenta                                                          | Versão                  |
| -------- | -------------------------------------------------------------------------------- | ----------------------- |
| Frontend | React / React DOM                                                                | 19.3.1                  |
| Frontend | TypeScript                                                                       | 6.0.3                   |
| Frontend | Vite                                                                             | 8.4.0                   |
| Backend  | Node.js                                                                          | `>=24.0.0`              |
| Backend  | Express (dependência disponível; a rota de exemplo usa o HTTP nativo do Node.js) | 5.3.0                   |
| Ambas    | ESLint / typescript-eslint                                                       | 10.16.0 / 8.74.0        |
| Ambas    | Prettier / Husky / lint-staged                                                   | 3.10.1 / 9.1.7 / 17.6.3 |

<a name="como-comecar"></a>

## 🚀 Como começar

Após criar seu repositório a partir deste template, abra dois terminais, um para cada aplicação:

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

O servidor Vite inicia em `http://localhost:5173`.

**Backend**

```bash
cd backend
npm install
npm run dev
```

A API inicia em `http://localhost:3333`. A rota `GET /health` retorna o estado do servidor. A porta pode ser definida pela variável de ambiente `PORT` (o arquivo `.env.example` serve como referência; o script não carrega `.env` automaticamente).

<a name="estrutura-do-projeto"></a>

## 🗂️ Estrutura do projeto

```text
backend/
├── .env.example
├── package.json
├── tsconfig.json
└── src/
    ├── app.ts
    └── server.ts

frontend/
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── app.module.css
    ├── global.css
    └── main.tsx
```

O `src/app.ts` do backend define o tratamento das requisições e `src/server.ts` inicia o servidor HTTP. No frontend, `src/main.tsx` monta a aplicação React e `src/App.tsx` é o componente raiz. A estrutura mostra arquivos existentes no template; crie novas pastas quando forem necessárias ao projeto.

<a name="comandos-disponiveis"></a>

## 🛠️ Comandos disponíveis

Execute os comandos na pasta indicada.

| Comando           | Pasta       | Uso                                          |
| ----------------- | ----------- | -------------------------------------------- |
| `npm run dev`     | `frontend/` | Inicia o Vite com atualização em tempo real. |
| `npm run build`   | `frontend/` | Verifica os tipos e gera `dist/`.            |
| `npm run preview` | `frontend/` | Pré-visualiza a build de produção.           |
| `npm run dev`     | `backend/`  | Inicia a API em modo de desenvolvimento.     |
| `npm run build`   | `backend/`  | Compila o backend em `dist/`.                |
| `npm start`       | `backend/`  | Inicia a versão compilada.                   |
| `npm run lint`    | ambas       | Analisa os arquivos com ESLint.              |
| `npm run check`   | ambas       | Executa o ESLint e verifica a formatação.    |
| `npm run format`  | ambas       | Formata os arquivos com Prettier.            |

Husky e lint-staged estão instalados e configurados. Para executar o lint-staged automaticamente antes dos commits, configure um hook `pre-commit` em `.husky/`.

<a name="personalizacao"></a>

## ⚙️ Personalização

Ao reutilizar o template, localize cada marcador no arquivo indicado e substitua todas as ocorrências nele. Evite substituir globalmente no repositório: este README também mostra os marcadores como referência.

### Metadados da página — `frontend/index.html`

| Buscar                                    | Substituir por                   | Observação                                                                                    |
| ----------------------------------------- | -------------------------------- | --------------------------------------------------------------------------------------------- |
| `TÍTULO DO PROJETO`                       | Nome público do projeto          | Usado no título da página e nos metadados Open Graph/Twitter. Substitua todas as ocorrências. |
| `DESCRIÇÃO DO PROJETO`                    | Descrição pública do projeto     | Usado na descrição SEO e nos metadados Open Graph/Twitter. Substitua todas as ocorrências.    |
| `URL CANÔNICA DO PROJETO`                 | URL pública principal            |                                                                                               |
| `URL DA IMAGEM DE PREVIEW`                | URL pública da imagem de preview | Prefira uma imagem de 1200 × 630 pixels.                                                      |
| `HEXADECIMAL DA COR PRINCIPAL DO PROJETO` | Cor principal em hexadecimal     | Por exemplo, `#2563EB`.                                                                       |

### Identificação dos pacotes — `frontend/package.json` e `backend/package.json`

Substitua os valores na linha correspondente ao pacote:

| Aplicação | Campo         | Valor de exemplo para substituir                                          |
| --------- | ------------- | ------------------------------------------------------------------------- |
| Frontend  | `name`        | `titulo-frontend-do-projeto` → nome npm do pacote frontend                |
| Frontend  | `description` | `Descrição do pacote frontend do projeto.` → descrição do pacote frontend |
| Backend   | `name`        | `titulo-backend-do-projeto` → nome npm do pacote backend                  |
| Backend   | `description` | `Descrição do pacote backend do projeto.` → descrição do pacote backend   |

Substitua também `frontend/public/favicon.png` pelo favicon do novo projeto. Se alterar o nome ou a extensão do arquivo, atualize os três `href="/favicon.png"` no `frontend/index.html`. Se o formato mudar, ajuste também `type="image/png"` nas tags `<link rel="icon">` e `<link rel="shortcut icon">` para o MIME type correspondente. A tag `<link rel="apple-touch-icon">` atualmente não declara `type`.

As descrições dos pacotes são específicas de cada parte e não precisam repetir a descrição pública da página. Atualize também o campo `author` (nome, e-mail e URL) nos dois manifests para os dados de quem mantém o novo projeto. Se necessário, ajuste o autor indicado em `frontend/index.html`.

Os nomes e as descrições nos manifests estão intencionalmente escritos como marcadores genéricos, não como informações de um produto específico.

<a name="licenca"></a>

## 📄 Licença

Este template está disponível sob a licença MIT. Consulte o arquivo `LICENSE` para os termos completos.

Desenvolvido por [Victor Martins](https://github.com/VictorMartinsD).

---

<div align="center">

## English Version

# template-base-fullstack

A starter template for fullstack applications using React, TypeScript, Vite, and Node.js.

[![React](https://img.shields.io/badge/React-19.3.1-149eca?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0.3-3178c6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.4.0-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](./LICENSE)

</div>

<a name="about-the-template"></a>

## 📌 About the template

This repository is a starting point for fullstack projects. It contains two independent applications: a frontend built with React, TypeScript, and Vite, and a backend API built with Node.js and TypeScript.

The template includes ESLint, Prettier, Husky, and lint-staged configuration. The frontend provides the initial React structure; the backend includes a basic health-check route (`GET /health`) that you can extend as your project requires.

Use Node.js 24 or newer. Install and run dependencies separately from `frontend/` and `backend/`; there is no root installation setup.

### Template versions

The versions below match the installed dependencies recorded in the lockfiles:

| Area     | Technology / tool                                                                | Version                 |
| -------- | -------------------------------------------------------------------------------- | ----------------------- |
| Frontend | React / React DOM                                                                | 19.3.1                  |
| Frontend | TypeScript                                                                       | 6.0.3                   |
| Frontend | Vite                                                                             | 8.4.0                   |
| Backend  | Node.js                                                                          | `>=24.0.0`              |
| Backend  | Express (available as a dependency; the sample route uses Node.js built-in HTTP) | 5.3.0                   |
| Both     | ESLint / typescript-eslint                                                       | 10.16.0 / 8.74.0        |
| Both     | Prettier / Husky / lint-staged                                                   | 3.10.1 / 9.1.7 / 17.6.3 |

<a name="getting-started"></a>

## 🚀 Getting started

After creating a repository from this template, open two terminals, one for each application:

**Frontend**

```bash
cd frontend
npm install
npm run dev
```

The Vite server runs at `http://localhost:5173`.

**Backend**

```bash
cd backend
npm install
npm run dev
```

The API runs at `http://localhost:3333`. The `GET /health` route returns the server status. Set the `PORT` environment variable to use a different port (`.env.example` is a reference; the script does not load `.env` automatically).

<a name="project-structure"></a>

## 🗂️ Project structure

```text
backend/
├── .env.example
├── package.json
├── tsconfig.json
└── src/
    ├── app.ts
    └── server.ts

frontend/
├── index.html
├── package.json
├── vite.config.ts
└── src/
    ├── App.tsx
    ├── app.module.css
    ├── global.css
    └── main.tsx
```

The backend's `src/app.ts` handles requests, while `src/server.ts` starts the HTTP server. On the frontend, `src/main.tsx` mounts the React application and `src/App.tsx` is its root component. This structure lists files currently included in the template; add folders as your project needs them.

<a name="available-commands"></a>

## 🛠️ Available commands

Run commands from the specified folder.

| Command           | Folder      | Purpose                                  |
| ----------------- | ----------- | ---------------------------------------- |
| `npm run dev`     | `frontend/` | Starts Vite with hot module replacement. |
| `npm run build`   | `frontend/` | Checks types and creates `dist/`.        |
| `npm run preview` | `frontend/` | Previews the production build.           |
| `npm run dev`     | `backend/`  | Starts the API in development mode.      |
| `npm run build`   | `backend/`  | Compiles the backend into `dist/`.       |
| `npm start`       | `backend/`  | Starts the compiled application.         |
| `npm run lint`    | both        | Analyzes files with ESLint.              |
| `npm run check`   | both        | Runs ESLint and checks formatting.       |
| `npm run format`  | both        | Formats files with Prettier.             |

Husky and lint-staged are installed and configured. To run lint-staged automatically before commits, add a `pre-commit` hook in `.husky/`.

<a name="customization"></a>

## ⚙️ Customization

When reusing this template, find each marker in the indicated file and replace every occurrence there. Avoid replacing across the entire repository: this README also includes the markers as a reference.

### Page metadata — `frontend/index.html`

| Find                                      | Replace with               | Note                                                                                   |
| ----------------------------------------- | -------------------------- | -------------------------------------------------------------------------------------- |
| `TÍTULO DO PROJETO`                       | Public project name        | Used in the page title and Open Graph/Twitter metadata. Replace every occurrence.      |
| `DESCRIÇÃO DO PROJETO`                    | Public project description | Used in the SEO description and Open Graph/Twitter metadata. Replace every occurrence. |
| `URL CANÔNICA DO PROJETO`                 | Main public URL            |                                                                                        |
| `URL DA IMAGEM DE PREVIEW`                | Public preview image URL   | A 1200 × 630 image is recommended.                                                     |
| `HEXADECIMAL DA COR PRINCIPAL DO PROJETO` | Main color in hexadecimal  | For example, `#2563EB`.                                                                |

### Package identification — `frontend/package.json` and `backend/package.json`

Replace the values in the row for the corresponding package:

| Application | Field         | Example value to replace                                                  |
| ----------- | ------------- | ------------------------------------------------------------------------- |
| Frontend    | `name`        | `titulo-frontend-do-projeto` → frontend package's npm name                |
| Frontend    | `description` | `Descrição do pacote frontend do projeto.` → frontend package description |
| Backend     | `name`        | `titulo-backend-do-projeto` → backend package's npm name                  |
| Backend     | `description` | `Descrição do pacote backend do projeto.` → backend package description   |

Also replace `frontend/public/favicon.png` with the new project's favicon. If you change the filename or extension, update all three `href="/favicon.png"` values in `frontend/index.html`. If the image format changes, also update `type="image/png"` on the `<link rel="icon">` and `<link rel="shortcut icon">` tags to the matching MIME type. The `<link rel="apple-touch-icon">` tag currently has no `type` attribute.

Keep package descriptions specific to each part; they do not need to match the page's public description. Also update the `author` field (name, email, and URL) in both manifests for the new project's maintainers. Update the author in `frontend/index.html` if needed.

The manifest names and descriptions are intentionally generic placeholders, not details for a specific product.

<a name="license"></a>

## 📄 License

This template is available under the MIT License. See `LICENSE` for the full terms.

Developed by [Victor Martins](https://github.com/VictorMartinsD).
