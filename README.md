# Clone Frontend da OLX

Projeto frontend desenvolvido em React para simular as principais telas de um site de classificados inspirado na OLX. A aplicacao permite navegar por anuncios, filtrar resultados por texto, estado e categoria, visualizar detalhes de um item, cadastrar usuarios, fazer login e postar novos anuncios com imagens.

Este projeto foi criado para estudo de ReactJS, componentes, rotas, consumo de API e construcao de interfaces responsivas com Tailwind CSS.

## Contexto Academico

Projeto criado durante estudos de ReactJS com base em atividades do curso da [B7Web](https://b7web.com.br/).

Tambem utilizado em aulas do curso:

- Curso Técnico de Informática para Internet do [IFSP Caraguatatuba](https://ifspcaraguatatuba.edu.br/)

## Principais Tecnologias

- React 18
- React Router DOM 5
- Redux e React Redux
- Tailwind CSS 3
- PostCSS e Autoprefixer
- React Scripts
- JS Cookie
- QS
- React Slideshow Image
- React Text Mask

## Requisitos

Antes de executar o projeto, tenha instalado:

- Node.js 18 ou superior
- npm
- Backend da API rodando em `http://localhost:4000`

O frontend esta configurado para consumir a API local em `src/helpers/OlxAPI.js`:

```js
const BASEAPI = 'http://localhost:4000';
```

## Preparando o Projeto

Instale as dependencias:

```bash
npm install
```

Inicie o backend da API em outro terminal, usando a porta `4000`. O backend precisa expor endpoints compativeis com as rotas usadas pelo frontend, como:

```text
POST /user/signin
POST /user/signup
GET  /states
GET  /categories
GET  /ad/list
GET  /ad/item
POST /ad/add
```

Depois, execute o frontend:

```bash
npm start
```

A aplicacao sera aberta em modo de desenvolvimento, normalmente em:

```text
http://localhost:3000
```

## Gerando Build de Producao

Para gerar os arquivos otimizados para publicacao:

```bash
npm run build
```

Os arquivos finais serao criados na pasta `build/`.

## Scripts Disponiveis

- `npm start`: inicia o servidor de desenvolvimento.
- `npm run build`: gera a versao de producao.
- `npm test`: executa os testes configurados pelo Create React App.
- `npm run eject`: expoe a configuracao interna do React Scripts.

## Guia de Estudo (React + Tailwind)

Esta secao foi pensada para alunos que ja conhecem HTML/CSS e estao aprendendo React e Tailwind.

### Ordem Sugerida de Leitura

1. Entrada da aplicacao e estado global
   - Arquivos: `src/index.js`, `src/App.js`, `src/Reducers.js`, `src/reducers/userReducer.js`
   - Objetivo: entender ponto de entrada, `Provider`, `store` e diferenca entre estado global (Redux) e estado local (`useState`).

2. Rotas e navegacao
   - Arquivos: `src/Routes.js`, `src/components/RouteHandler.js`
   - Objetivo: entender `Switch`, rotas com parametro (`/ad/:id`), rota privada e redirecionamento.

3. API e autenticacao
   - Arquivos: `src/helpers/OlxAPI.js`, `src/helpers/AuthHandler.js`
   - Objetivo: aprender fluxo de login com token, cookies e diferenca entre requisicoes `GET`, `POST` JSON e `POST` com `FormData`.

4. Hooks na pratica
   - Arquivos: `src/pages/Home/index.js`, `src/pages/Ads/index.js`, `src/pages/AddAd/index.js`, `src/pages/AdPage/index.js`
   - Objetivo: praticar `useState`, `useEffect`, `useRef`, debounce e sincronizacao de filtros com URL.

5. Tailwind no projeto
   - Arquivos: `src/App.css`, `tailwind.config.js`, `src/pages/Ads/styled.js`, `src/pages/AddAd/styled.js`
   - Objetivo: entender `@tailwind`, `@layer`, `@apply`, utilitarios e seletores avancados como `[&_.classe]`.

### Mapa Rapido de Conceitos

- Componente React: funcao que retorna JSX (interface).
- Props: dados recebidos pelo componente pai.
- Estado (`useState`): dados que mudam durante o uso da tela.
- Efeito (`useEffect`): executa codigo em momentos do ciclo de vida do componente.
- Rota privada: tela protegida que exige usuario autenticado.
- Boilerplate: codigo base repetitivo para configurar projeto/estrutura.

### Fluxo de Dados Simplificado

1. Usuario interage com formulario ou filtro.
2. Componente atualiza estado local com `setState`.
3. `useEffect` ou evento chama funcao da API.
4. Resposta atualiza estado e React renderiza a tela novamente.
5. Em rotas privadas, token no cookie define se o acesso e permitido.

### Comandos Que Voces Mais Vao Usar

- `npm install`: instala dependencias do projeto.
- `npm start`: sobe o frontend em desenvolvimento (hot reload).
- `npm run build`: gera versao otimizada para producao.
- `npm test`: executa testes (quando houver casos de teste implementados).
