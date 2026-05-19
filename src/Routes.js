import React from 'react';
import { Switch } from 'react-router-dom';
import RouteHandler from './components/RouteHandler';

import Home from './pages/Home';
import About from './pages/About';
import NotFound from './pages/NotFound';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import AdPage from './pages/AdPage';
import AddAd from './pages/AddAd';
import Ads from './pages/Ads';

export default () => {
	return (
		<Switch>
			{/* Switch renderiza a primeira rota que combinar com a URL atual. */}
			<RouteHandler exact path="/">
				<Home />
			</RouteHandler>
			<RouteHandler exact path="/about">
				<About />
			</RouteHandler>
			<RouteHandler exact path="/signin">
				<SignIn />
			</RouteHandler>
			<RouteHandler exact path="/signup">
				<SignUp />
			</RouteHandler>
			<RouteHandler exact path="/ad/:id">
				{/* :id representa um parametro dinamico da URL (ex.: /ad/123). */}
				<AdPage />
			</RouteHandler>
			{/* A prop private indica que esta rota exige usuario autenticado. */}
			<RouteHandler private exact path="/post-an-ad">
				<AddAd />
			</RouteHandler>
			<RouteHandler exact path="/ads">
				<Ads />
			</RouteHandler>
			{/* Rota coringa: exibida quando nenhuma rota anterior corresponde. */}
			<RouteHandler path="*">
				{/* path="*" funciona como rota de fallback (404). */}
				<NotFound />
			</RouteHandler>
		</Switch>
	)
}

