import
React,
{
	useState,
	useEffect
} from 'react';
import {
	useParams,
	Link
} from 'react-router-dom';
import { Slide } from 'react-slideshow-image';
import "react-slideshow-image/dist/styles.css";
import {
	PageArea,
	Fake,
	OthersArea,
	BreadChumb
} from './styled';
import { PageContainer } from '../../components/MainComponents';
import AdItem from '../../components/partials/AdItem';
import useApi from '../../helpers/OlxAPI';

const Page = () => {
	const api = useApi();
	// O id vem da rota /ad/:id definida em Routes.js.
	const { id } = useParams();
	const [loading, setLoading] = useState(true);
	const [adInfo, setAdInfo] = useState({});

	useEffect(() => { 
		// [] executa apenas no primeiro render.
		// Busca os detalhes do anuncio e tambem outras ofertas do mesmo vendedor.
		const getAdInfo = async (id) => {
			const json = await api.getAd(id, true);
			setAdInfo(json);
			setLoading(false);
		}
		getAdInfo(id);
	}, []);

	const formatDate = (date) => {
		// Exemplo simples de formatacao de data para exibicao em portugues.
		let cDate = new Date();
		let months = [
			'janeiro',
			'fevereiro',
			'março',
			'abril',
			'maio',
			'junho',
			'julho',
			'agosto',
			'setembro',
			'outubro',
			'novembro',
			'dezembro'
		];
		let cDay = cDate.getDate();
		let cMonth = cDate.getMonth();
		let cYear = cDate.getFullYear();
		return `${cDay} de ${months[cMonth]} de ${cYear}`;
	}

	return (
		<PageContainer>
			{adInfo.category &&
				// Breadcrumb mostra o caminho de navegacao ate o anuncio atual.
				<BreadChumb>
					Você está aqui:
					<Link to="/">Home</Link>
					/
					<Link to={`/ads?state=${adInfo.stateName}`}>
						{adInfo.stateName}
					</Link>
					/
					<Link to={`/ads?state=${adInfo.stateName}&cat=${adInfo.category.slug}`}>
						{adInfo.category.name}
					</Link>
					/ {adInfo.title}
				</BreadChumb>
			}
			<PageArea>
				<div className="leftSide">
					<div className="box">
						<div className="adImage">
							{/* Fake renderiza um bloco cinza enquanto os dados ainda carregam. */}
							{loading && <Fake height={300} />}
							{adInfo.images && 
								/* Biblioteca externa para carrossel: recebe uma lista de imagens. */
								<Slide>
									{adInfo.images.map((img, k) => 
										<div key={k} className="each-slide">
											<img src={img} alt="" />
										</div>
									)}
								</Slide>
							}
						</div>
						<div className="adInfo">
							<div className="adName">
								{loading && <Fake height={20} />}
								{adInfo.title &&
									<h2>{adInfo.title}</h2>
								}
								{adInfo.dateCreated &&
									<small>Criado em {formatDate(adInfo.dateCreated)}</small>
								}
							</div>
							<div className="adDescription">
								{loading && <Fake height={100} />}
								{adInfo.description}
								<hr />
								{adInfo.views &&
									<small>Visualizações: {adInfo.views}</small>
								}
							</div>
						</div>
					</div>
				</div>
				<div className="rightSide">
					<div className="box box--padding">
						{loading && <Fake height={20} />}
						{adInfo.priceNegotiable &&
							"Preço Negociável"
						}
						{!adInfo.priceNegotiable && adInfo.price &&
							<div className="price">Preço: <span>R$ {adInfo.price}</span></div>
						}
					</div>
					{loading && <Fake height={50} />}
					{adInfo.userInfo && 
						<>
							<a
								href={`mailto:${adInfo.userInfo.email}`}
								target="_blank"
								rel="noreferrer"
								className="contactSellerLink"
							>
								Fale com o vendedor
							</a>
							<div className="createdBy box box--padding">
								<strong>{adInfo.userInfo.name}</strong>
								<small>E-mail: {adInfo.userInfo.email}</small>
								<small>Estado: {adInfo.userInfo.stateName}</small>
							</div>
						</>
					}
				</div>
			</PageArea>
			<OthersArea>
				{adInfo.others &&
					<>
						<h2>Outras ofertas do vendedor</h2>
						<div className="list">
							{adInfo.others.map((i, k) => 
								<AdItem key={k} data={i} />
							)}
						</div>
					</>
				}
			</OthersArea>
		</PageContainer>
	)
}

export default Page;