# Clone Frontend da OLX

Projeto frontend desenvolvido em React para simular as principais telas de um site de classificados inspirado na OLX. A aplicacao permite navegar por anuncios, filtrar resultados por texto, estado e categoria, visualizar detalhes de um item, cadastrar usuarios, fazer login e postar novos anuncios com imagens.

Este projeto foi criado para estudo de ReactJS, componentes, rotas, consumo de API e construcao de interfaces responsivas com Tailwind CSS.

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

## Contexto Academico

Projeto criado durante estudos de ReactJS com base em atividades do curso da [B7Web](https://b7web.com.br/).

Tambem utilizado em aulas do curso:

- Curso Técnico de Informática para Internet do [IFSP Caraguatatuba](https://ifspcaraguatatuba.edu.br/)
