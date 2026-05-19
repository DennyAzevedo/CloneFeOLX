import { cn } from '../../helpers/classNames'

// As regras abaixo usam utilitarios Tailwind para montar estilos de um formulario complexo.
// Exemplo: [&_.area--input_input]:... estiliza qualquer input dentro de .area--input.
export const PageArea = ({ className, ...props }) => (
	<div
		className={cn(
			'[&_form]:mb-[40px] [&_form]:rounded-[3px] [&_form]:bg-white [&_form]:p-[10px] [&_form]:shadow-[0_0_3px_#999]',
			'[&_.area]:flex [&_.area]:max-w-[500px] [&_.area]:items-center [&_.area]:p-[10px]',
			'[&_.area--title]:w-[200px] [&_.area--title]:pr-[20px] [&_.area--title]:text-right [&_.area--title]:text-[14px] [&_.area--title]:font-bold',
			'[&_.area--input]:flex-1',
			'[&_.area--input_input]:w-full [&_.area--input_input]:rounded-[3px] [&_.area--input_input]:border [&_.area--input_input]:border-[#DDD] [&_.area--input_input]:p-[5px] [&_.area--input_input]:text-[14px] [&_.area--input_input]:outline-none [&_.area--input_input]:transition-all [&_.area--input_input]:duration-[400ms] [&_.area--input_input]:ease-linear [&_.area--input_input:focus]:border-[#333] [&_.area--input_input:focus]:text-[#333]',
			'[&_.area--input_select]:w-full [&_.area--input_select]:rounded-[3px] [&_.area--input_select]:border [&_.area--input_select]:border-[#DDD] [&_.area--input_select]:p-[5px] [&_.area--input_select]:text-[14px] [&_.area--input_select]:outline-none [&_.area--input_select]:transition-all [&_.area--input_select]:duration-[400ms] [&_.area--input_select]:ease-linear [&_.area--input_select:focus]:border-[#333] [&_.area--input_select:focus]:text-[#333]',
			'[&_.area--input_textarea]:h-[150px] [&_.area--input_textarea]:w-full [&_.area--input_textarea]:resize-none [&_.area--input_textarea]:rounded-[3px] [&_.area--input_textarea]:border [&_.area--input_textarea]:border-[#DDD] [&_.area--input_textarea]:p-[5px] [&_.area--input_textarea]:text-[14px] [&_.area--input_textarea]:outline-none [&_.area--input_textarea]:transition-all [&_.area--input_textarea]:duration-[400ms] [&_.area--input_textarea]:ease-linear [&_.area--input_textarea:focus]:border-[#333] [&_.area--input_textarea:focus]:text-[#333]',
			'[&_.area--input_.check]:float-left [&_.area--input_.check]:w-auto',
			'[&_.area--input_button]:cursor-pointer [&_.area--input_button]:rounded-[4px] [&_.area--input_button]:border-0 [&_.area--input_button]:bg-[#0089FF] [&_.area--input_button]:px-[10px] [&_.area--input_button]:py-[5px] [&_.area--input_button]:text-[15px] [&_.area--input_button]:text-white [&_.area--input_button]:outline-0 [&_.area--input_button:hover]:bg-[#006FCE]',
			className
		)}
		{...props}
	/>
)