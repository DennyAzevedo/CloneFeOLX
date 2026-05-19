import Cookies from 'js-cookie';
import qs from 'qs';

const BASEAPI = 'http://localhost:4000';

/*
Resumo para estudo:
- apiFetchGet: busca dados pela URL (query string).
- apiFetchPost: envia JSON (login/cadastro).
- apiFetchFile: envia FormData (upload de imagens).
*/

// Usado para formularios com upload de arquivos, pois FormData nao usa JSON.
const apiFetchFile = async (endpoint, body) => {
	if (!body.token) {
		let token = Cookies.get('token');
		if (token) {
			// O token e enviado junto com o formulario para autenticar a requisicao.
			body.append('token', token);
		}
	}
	console.log("na api");
	const res = await fetch(BASEAPI + endpoint, {
		method: 'POST',
		body
	});
	const json = await res.json();
	if (json.notallowed) {
		// Quando a API informa acesso negado, voltamos para o login.
		window.location.href = '/signin';
		return;
	}
	return json;
}

// Usado para requisicoes POST com corpo em JSON, como login e cadastro.
const apiFetchPost = async (endpoint, body) => {
	if (!body.token) {
		let token = Cookies.get('token');
		if (token) {
			// Alguns endpoints protegidos esperam receber o token no corpo da requisicao.
			body.token = token;
		}
	}
	const res = await fetch(BASEAPI + endpoint, {
		method: 'POST',
		headers: {
			'Accept': 'application/json',
			'Content-Type': 'application/json'
		},
		body: JSON.stringify(body)
	});
	const json = await res.json();
	if (json.notallowed) {
		// Centraliza o tratamento de sessao expirada ou nao autorizada.
		window.location.href = '/signin';
		return;
	}
	return json;
}

// Usado para consultas GET. O objeto body vira query string na URL.
const apiFetchGet = async (endpoint, body = []) => {
	if (!body.token) {
		let token = Cookies.get('token');
		if (token) {
			// qs.stringify transforma { q: 'bike' } em q=bike.
			body.token = token;
		}
	}
	const res = await fetch(`${BASEAPI + endpoint}?${qs.stringify(body)}`);
	const json = await res.json();
	if (json.notallowed) {
		// Evita repetir esse redirecionamento em cada metodo da API.
		window.location.href = '/signin';
		return;
	}
	return json;
}


const OlxAPI = {
	// Cada metodo abaixo representa uma operacao do backend.
	login: async (email, password) => {
		const json = await apiFetchPost(
			'/user/signin',
			{ email, password }
		);
		return json;
	},

	register: async (name, stateLoc, email, password) => {
		const json = await apiFetchPost(
			'/user/signup',
			{ name, state: stateLoc, email, password }
		);
		return json;
	},

	getStates: async () => {
		const json = await apiFetchGet(
			'/states'
		);
		return json.states;
	},

	getCategories: async () => {
		const json = await apiFetchGet(
			'/categories'
		);
		return json.categories;
	},

	getAds: async (options) => {
		const json = await apiFetchGet(
			'/ad/list',
			options
		);
		return json;
	},

	getAd: async (id, otherAds = false) => {
		const json = await apiFetchGet(
			'/ad/item',
			{ id, otherAds }
		);
		return json;
	},

	addAd: async (fData) => {
		console.log('chama api');
		// Cadastro de anuncio usa FormData porque pode enviar varias imagens.
		const json = await apiFetchFile(
			'/ad/add',
			fData
		);
		return json;
	}
};

// Exporta uma funcao para manter um padrao de uso parecido com custom hook (useApi()).
export default () => OlxAPI;