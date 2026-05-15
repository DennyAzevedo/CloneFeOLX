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