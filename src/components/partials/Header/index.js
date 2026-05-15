import React from 'react';
import { Link } from 'react-router-dom';
import { HeaderArea } from './styled';
import { isLogged, doLogout } from '../../../helpers/AuthHandler';

const Header = () => {
	// O menu muda conforme existe ou nao um token salvo nos cookies.
	let logged = isLogged();

	const handleLogout = () => {
		doLogout();
		window.location.href = '/';
	}

	return (
		<HeaderArea>
			<div className="mx-auto flex max-w-[1200px]">
				<div className="flex h-[60px] flex-1 items-center">
					<Link to="/" className="no-underline">
						<span className="text-[27px] font-bold text-[#F00]">O</span>
						<span className="text-[27px] font-bold text-[#0F0]">L</span>
						<span className="text-[27px] font-bold text-[#00F]">X</span>
					</Link>
				</div>
				<nav className="py-[10px]">
					<ul className="flex h-[40px] list-none items-center p-0 m-0">
						{/* Links exibidos apenas para usuarios autenticados. */}
						{logged &&
							<>
								<li className="mx-[20px]">
									<Link to="/my-account" className="cursor-pointer text-[14px] text-black no-underline hover:text-[#999]">Minha Conta</Link>
								</li>
								<li className="mx-[20px]">
									<button className="cursor-pointer border-0 bg-transparent text-[14px] text-black outline-none hover:text-[#999]" onClick={handleLogout}>Sair</button>
								</li>
								<li className="mx-[20px]">
									<Link to="/post-an-ad" className="cursor-pointer rounded-[4px] bg-[#FF8100] px-[10px] py-[5px] text-[14px] text-white no-underline hover:bg-[#E57706]">post um anúncio</Link>
								</li>
							</>
						}
						{/* Links exibidos para visitantes. */}
						{!logged &&
							<>
								<li className="mx-[20px]">
									<Link to="/signin" className="cursor-pointer text-[14px] text-black no-underline hover:text-[#999]">Login</Link>
								</li>
								<li className="mx-[20px]">
									<Link to="/signup" className="cursor-pointer text-[14px] text-black no-underline hover:text-[#999]">Cadastrar</Link>
								</li>
								<li className="mx-[20px]">
									<Link to="/signin" className="cursor-pointer rounded-[4px] bg-[#FF8100] px-[10px] py-[5px] text-[14px] text-white no-underline hover:bg-[#E57706]">post um anúncio</Link>
								</li>
							</>
						}
					</ul>
				</nav>
			</div>
		</HeaderArea>
	);
}

export default Header;