import
React,
{
	useState,
	useEffect
} from 'react';
import { useLocation, useHistory } from 'react-router-dom'
import { PageArea } from './styled';
import {
	PageContainer,
	ErrorMessage
} from '../../components/MainComponents';
import AdItem from '../../components/partials/AdItem'
import useApi from '../../helpers/OlxAPI';

// Variavel fora do componente para manter referencia do debounce entre renders.
let timer;
const Page = () => {
	const api = useApi();
	const history = useHistory();

	const useQueryString = () => {
  // URLSearchParams facilita ler filtros vindos da URL, como ?q=fone&cat=tech.
    return new URLSearchParams(useLocation().search);
	}
	const query = useQueryString();
	// Os filtros iniciam com os valores da URL para permitir links compartilhaveis.
	const [q, setQ] = useState(query.get("q") != null ? query.get("q") : "");
	const [cat, setCat] = useState(query.get("cat") != null ? query.get("cat") : "");
	const [state, setState] = useState(query.get("state") != null ? query.get("state") : "");

	const [stateList, setStateList] = useState([]);
	const [categories, setCategories] = useState([]);
	const [adList, setAdList] = useState([]);
	const [currentPage, setCurrentPage] = useState(1)
  const [resultOpacity, setResultOpacity] = useState(1)
  const [adsTotal, setAdsTotal] = useState(0);
  const [pageCount, setPageCount] = useState(0);
  // const [warningMessage, setWarningMessage] = useState("Carregando...")
  const [loading, setLoading] = useState(true)

	useEffect(() => {
    // Mantem a URL sincronizada com os filtros escolhidos pelo usuario.
    let queryString = []
    if (q) {
      queryString.push(`q=${q}`)
    }
    if (cat) {
      queryString.push(`cat=${cat}`)
    }
    if (state) {
      queryString.push(`state=${state}`)
    }
    history.replace({
      search: `?${queryString.join('&')}`
    })
    if (timer) {
      clearTimeout(timer);
    }
    // Debounce: aguarda 1 segundo antes de buscar, evitando chamadas a cada tecla digitada.
    timer = setTimeout(getAdsList, 1000);
    setResultOpacity(0.3);
    setCurrentPage(1)
  }, [q, cat, state]);

	useEffect(() => {
		// Estados e categorias sao dados auxiliares usados pelos filtros laterais.
		const getStates = async () => {
			const sList = await api.getStates();
			setStateList(sList);
		}
		getStates();
	}, []);

	useEffect(() => {
		// As categorias aparecem como filtros clicaveis.
		const getCategories = async () => {
			const cats = await api.getCategories();
			setCategories(cats);
		}
		getCategories();
	}, []);

	const getAdsList = async () => {
    setLoading(true)
    let offset = 0;
    // Offset indica ao backend a partir de qual anuncio a pagina atual comeca.
    offset = (currentPage - 1) * 9
    const Ads = await api.getAds({
      sort: 'desc',
      limit: 9,
      q,
      cat,
      state,
      offset
    });
    setAdList(Ads.ads)
    setAdsTotal(Ads.total)
    setResultOpacity(1);
    setLoading(false)
  }

  useEffect(() => {
    if (adsTotal > 0) {
      // Calcula quantas paginas existem com base no total retornado pela API.
      setPageCount(Math.ceil(adsTotal / adList.length))
    } else {
      setPageCount(0)
    }
  }, [adsTotal])

  useEffect(() => {
    setResultOpacity(0.3);
    getAdsList()
	}, [currentPage])
	
	let pagination = [];
  // Monta uma lista simples de numeros para renderizar os botoes de paginacao.
  for (let i = 0; i <= pageCount; i++) {
    pagination.push(i + 1);
  }

	return (
		<PageContainer>
			<PageArea>
				<div className="leftSide">
          <form method="GET">
          {/* Formulario controlado: value + onChange mantem o estado no React. */}
						<input
							type="text"
							name="q"
							placeholder="O que você procura?"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <div className="filterName">Estado: </div>
						<select
							name="state"
							value={state}
							onChange={(e) => setState(e.target.value)}
						>
              <option></option>
              {stateList.map((state, index) => (
								<option
									key={index}
									value={state.id}
								>
									{state.name}
								</option>
              ))}
            </select>
            <div className="filterName">Categoria: </div>
            <ul>
              {/* Clicar em uma categoria atualiza o estado cat e dispara nova busca. */}
              {categories.map((category, index) => (
								<li
									key={index}
									className={cat === category.slug ? 'categoryItem active' : 'categoryItem'}
                  onClick={() => setCat(category.slug)}
                >
                  <img src={category.img} alt="" />
                  <span>{category.name}</span>
                </li>
              ))}
            </ul>
          </form>
        </div>
        <div className="rightSide">
          <h2>Resultados</h2>
          {/* As mensagens abaixo melhoram o feedback durante a busca. */}
          {loading && adList.length === 0 &&
            <div className="ListWarning">Carregando ...</div>
          }
          {!loading && adList.length === 0 &&
            <div className="ListWarning">Nenhum resultado encontrado</div>
          }
          <div className="list" style={{ opacity: resultOpacity }}>
            {adList.map((ad, index) =>
              <AdItem key={index} data={ad} />
            )}
          </div>
          <div className="pagination">
            {pagination.map((pg, index) => (
							<div
								onClick={() => setCurrentPage(pg)}
								className={pg === currentPage ? 'pagItem active' : 'pagItem'}
								key={index}
							>
                {pg}
              </div>
            ))}
          </div>
        </div>
			</PageArea>
		</PageContainer>
		
	);
}

export default Page;