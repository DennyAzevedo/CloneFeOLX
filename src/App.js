import React from 'react'
import { connect } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Routes from './Routes'
import { Template } from './components/MainComponents'
import Header from './components/partials/Header'
import Footer from './components/partials/Footer'

/*
Conceito importante para os alunos:
- Este componente organiza o layout base (Header, conteudo, Footer).
- A logica de qual pagina aparece fica no componente Routes.
- O connect() no final liga o componente ao Redux.
*/

const Page = (props) => {
	return (
		// BrowserRouter habilita a navegacao por URL sem recarregar a pagina.
		<BrowserRouter>
			<Template>
				<Header />
				{/* Routes decide qual pagina sera exibida entre Header e Footer. */}
				<Routes />
				<Footer />
			</Template>
		</BrowserRouter>
  )
}

const mapStateToProps = (state) => {
  return {
	// Dados do estado global viram props do componente.
	// Ex.: state.user -> props.user.
    user: state.user
  }
}

const mapDispatchToProps = (dispatch) => {
  return {
	// Aqui entrariam funcoes para disparar actions no Redux (dispatch).
  }
}

export default connect(mapStateToProps, mapDispatchToProps) (Page)