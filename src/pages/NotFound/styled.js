import { cn } from '../../helpers/classNames'

export const NotFoundArea = ({ className, ...props }) => (
	<div
		className={cn(
			'bg-[#BA55D3] [&_.container]:mx-auto [&_.container]:flex [&_.container]:h-[400px] [&_.container]:max-w-[1200px] [&_.container]:flex-col [&_.container]:items-center [&_.container]:justify-center',
			'[&_.container_h2]:mb-[200px] [&_.container_h2]:flex [&_.container_h2]:items-center [&_.container_h2]:justify-center',
			'[&_.botao]:flex [&_.botao]:w-full [&_.botao_a]:flex-col [&_.botao_a]:border [&_.botao_a]:border-[#4B0082] [&_.botao_a]:px-[20px] [&_.botao_a]:py-[10px] [&_.botao_a]:no-underline',
			className
		)}
		{...props}
	/>
)