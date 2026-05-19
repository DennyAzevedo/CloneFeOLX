import React from 'react'
import ReactDOM from 'react-dom/client'
import { createStore } from 'redux'
import { Provider } from 'react-redux'
import App from './App'
import Reducers from './Reducers'

/*
Boilerplate = codigo base repetitivo e necessario para preparar o projeto,
mesmo sem conter a regra de negocio principal.

Exemplo neste arquivo:
- createStore(Reducers) cria a store global do Redux.
- <Provider store={store}> envolve a aplicacao para compartilhar essa store.
Essas linhas costumam aparecer em muitos projetos React + Redux com poucas variacoes.
*/

// A store centraliza os estados globais da aplicacao usando os reducers.
const store = createStore(Reducers)

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* Provider deixa a store do Redux disponivel para todos os componentes. */}
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>
);