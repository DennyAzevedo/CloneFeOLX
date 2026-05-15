import { cn } from '../helpers/classNames'

export const Template = ({ className, ...props }) => (
	<div className={className} {...props} />
)

// Container reutilizavel para manter a largura maxima igual em varias paginas.
export const PageContainer = ({ className, ...props }) => (
	<div className={cn('mx-auto max-w-[1200px]', className)} {...props} />
)

// Titulo padrao das paginas internas.
export const PageTitle = ({ className, children, ...props }) => (
	<h1 className={cn('my-[0.67em] text-[27px]', className)} {...props}>
		{children}
	</h1>
)

export const PageBody = ({ className, ...props }) => (
	<div className={className} {...props} />
)

// Mensagem visual usada para exibir erros retornados pela API.
export const ErrorMessage = ({ className, ...props }) => (
	<div
		className={cn('my-[10px] border-2 border-[#FF0000] bg-[#FFCACA] p-[10px] text-black', className)}
		{...props}
	/>
)