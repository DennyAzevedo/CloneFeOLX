import Cookies from 'js-cookie';

// Este arquivo concentra a regra de sessao no frontend (login/logout/token).
export const isLogged = () => {
	// O token no cookie indica que o usuario ja fez login.
	let token = Cookies.get('token');
	return (token) ? true : false;
}

export const doLogin = (token, rememberPassword = false) => {
	if (rememberPassword) {
		// Com "lembrar senha", o cookie fica salvo por mais tempo.
		Cookies.set('token', token, { expires: 999 });
	} else {
		// Sem expires, o cookie dura apenas a sessao do navegador.
		Cookies.set('token', token);
	}
}

export const doLogout = () => {
	// Remover o token encerra a sessao no frontend.
	// Qualquer rota privada vai bloquear o acesso sem esse cookie.
	Cookies.remove('token');
}