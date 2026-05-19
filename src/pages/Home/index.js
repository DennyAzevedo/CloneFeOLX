import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'
import { PageArea, SearchArea } from './styled';
import { PageContainer, ErrorMessage } from '../../components/MainComponents';
import AdItem from '../../components/partials/AdItem'
import useApi from '../../helpers/OlxAPI';

const Page = () => {
	const api = useApi();

	const [stateList, setStateList] = useState([]);
	const [categories, setCategories] = useState([]);
	const [adList, setAdList] = useState([]);

	useEffect(() => {
		// Dependencias [] = executa apenas uma vez, quando o componente monta.
		// Carrega os estados para preencher o select de busca.
		const getStates = async () => {
			const sList = await api.getStates();
			setStateList(sList);
		}
		getStates();
	}, []);

	useEffect(() => {
		// Separar efeitos por responsabilidade facilita manutencao e estudo.
		// Carrega as categorias para montar os atalhos da area de busca.
		const getCategories = async () => {
			const cats = await api.getCategories();
			setCategories(cats);
		}
		getCategories();
	}, []);

	useEffect(() => {
		// Busca os anuncios mais recentes exibidos na pagina inicial.
		const getRecentAds = async () => {
			const json = await api.getAds({
				sort: 'desc',
				limit: 8
			});
			setAdList(json.ads);
		}
		getRecentAds();
	}, []);

	return (
		<>
			<SearchArea>
				<PageContainer>
					<div className="flex rounded-[5px] bg-[#9BB83C] px-[15px] py-[20px] shadow-[1px_1px_1px_0.3px_rgba(0,0,0,0.2)]">
						{/* O formulario envia os filtros como query string para a pagina /ads. */}
						<form className="flex flex-1" method="GET" action='/ads'>
							{/* method GET coloca os filtros na URL, facilitando compartilhar buscas. */}
							<input
								className="mr-[20px] h-[40px] flex-1 rounded-[5px] border-0 px-[10px] text-[15px] text-black outline-none"
								type="text"
								name="q"
								placeholder="O que você procura?"
							/>
							<select className="mr-[20px] h-[40px] w-[100px] rounded-[5px] border-0 text-[15px] text-black outline-none" name="state">
								{stateList.map((i,k) => 
									<option key={k} value={i.name}>
										{i.name}
									</option>
								)}
							</select>
							<button className="h-[40px] cursor-pointer rounded-[5px] border-0 bg-[#49AEEF] px-[20px] text-[15px] text-white hover:bg-[#429FDB]">Pesquisar</button>
						</form>
					</div>
					<div className="mt-[20px] flex flex-wrap">
						{/* Cada categoria leva para a listagem ja filtrada pelo slug. */}
						{categories.map((i, k) => 
							<Link
								key={k}
								to={`/ads?cat=${i.slug}`}
								className="mb-[10px] flex h-[50px] w-1/4 items-center text-black no-underline hover:text-[#999]"
							>
								<img className="mr-[10px] h-[45px] w-[45px]" src={i.img} alt="" />
								<span>{i.name}</span>
							</Link>
						)}
					</div>
				</PageContainer>
			</SearchArea>
			<PageContainer>
				<PageArea>
					<h2 className="my-[0.83em] text-[20px]">Anúncios Recentes</h2>			
					<div className="flex flex-wrap [&_.aditem]:w-1/4">
						{/* AdItem isola o layout de cada card de anuncio. */}
						{adList.map((i, k) => 
							<AdItem key={k} data={i} />
						)}
					</div>
					<Link to="/ads" className="mt-[10px] inline-block font-bold text-black no-underline">Ver todos</Link>
					<hr />
					O Lorem Ipsum é um texto modelo da indústria tipográfica e de impressão.
					O Lorem Ipsum tem vindo a ser o texto padrão usado por estas indústrias desde
					o ano de 1500, quando uma misturou os caracteres de um texto para criar um
					espécime de livro. Este texto não só sobreviveu 5 séculos, mas também o salto
					para a tipografia eletrônica, mantendo-se essencialmente inalterada.
				</PageArea>			
			</PageContainer>
		</>
		
	)
}

export default Page;