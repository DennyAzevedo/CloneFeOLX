import React from 'react';
import {
	Route,
	Redirect
} from 'react-router-dom';
import { isLogged } from '../helpers/AuthHandler';

export default ({ children, ...rest }) => {
	// ...rest agrupa props como path, exact e private vindas de Routes.js.
	let logged = isLogged();
	// Se a rota for privada e nao houver token, o acesso nao e autorizado.
	let authorized = (rest.private && !logged) ? false : true;
	return (
		<Route
			{...rest}
			// A prop render escolhe dinamicamente o que mostrar para aquela rota.
			render={() =>
				// Usuarios sem permissao sao enviados para a tela de login.
				authorized ? children : <Redirect to="/signin" />
			}
		/>
	);
}