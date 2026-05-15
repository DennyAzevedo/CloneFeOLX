import React from 'react';
import { Link } from 'react-router-dom';
import { Item } from './styled';

export default (props) => {
	let price = '';

	// Centraliza a regra de exibicao do preco para todos os cards.
	if (props.data.priceNegotiable) {
		price = 'Preço Negociável';
	} else {
		price = `R$ ${props.data.price}`;
	}

	return (
		<Item>
			{/* O card inteiro e um link para a pagina de detalhes do anuncio. */}
			<Link
				to={`/ad/${props.data.id}`}
				className="m-[10px] block rounded-[5px] border border-[#CCC] bg-white p-[10px] text-black no-underline transition-all duration-200 ease-linear hover:border-[#b3ff99] hover:bg-[#d9ffcc]"
			>
				<div>
					<img className="w-full rounded-[5px]" src={props.data.image} alt="" />
				</div>
				<div className="font-bold">{props.data.title}</div>
				<div>{price}</div>
			</Link>
		</Item>
	);
}