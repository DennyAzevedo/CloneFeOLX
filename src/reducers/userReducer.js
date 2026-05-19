/*
 * Redux e usado aqui para centralizar estado global (ex.: usuario autenticado)
 * e deixar o fluxo de dados previsivel em toda a aplicacao.
 *
 * Vantagens:
 * - Estado unico e compartilhado entre telas/componentes sem prop drilling.
 * - Fluxo previsivel (action -> reducer -> novo estado), facilitando manutencao.
 * - Mais facil debugar, testar reducers e rastrear mudancas de estado.
 *
 * Desvantagens:
 * - Mais codigo e boilerplate para casos simples.
 * - Curva de aprendizado maior para quem esta comecando.
 * - Pode ser excesso de complexidade se o estado global for pequeno.
 */

const initialState = {
	// Estado inicial do usuario no Redux.
	email: ''
}

export default (state = initialState, action) => {
	
	if (action.type === 'SET_EMAIL') {
		// Reducers nunca alteram o state diretamente; retornam uma nova copia.
		return { ...state, email: action.payload.email };
	}

	return state
}