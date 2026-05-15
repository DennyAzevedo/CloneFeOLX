import React from 'react'
import { connect } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import './App.css'
import Routes from './Routes'
import { Template } from './components/MainComponents'
import Header from './components/partials/Header'
import Footer from './components/partials/Footer'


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
    // Exemplo de como acessar dados globais do Redux dentro de um componente.
    user: state.user
  }
}

const mapDispatchToProps = (dispatch) => {
  return {

  }
}

export default connect(mapStateToProps, mapDispatchToProps) (Page)