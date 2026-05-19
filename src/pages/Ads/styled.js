import { cn } from '../../helpers/classNames';

// Observacao didatica:
// Este arquivo usa Tailwind com seletores avancados, por exemplo:
// [&_.classe]:... aplica estilo em elementos internos com aquela classe.
export const PageArea = ({ className, ...props }) => (
	<div
		className={cn(
			'mt-[20px] flex',
			'[&_.leftSide]:mr-[10px] [&_.leftSide]:w-[250px]',
			'[&_.filterName]:my-[10px] [&_.filterName]:text-[15px]',
			'[&_.leftSide_input]:h-[40px] [&_.leftSide_input]:w-full [&_.leftSide_input]:rounded-[5px] [&_.leftSide_input]:border [&_.leftSide_input]:border-[#9bb83c] [&_.leftSide_input]:p-[10px] [&_.leftSide_input]:text-[15px] [&_.leftSide_input]:text-black [&_.leftSide_input]:outline-none',
			'[&_.leftSide_select]:h-[40px] [&_.leftSide_select]:w-full [&_.leftSide_select]:rounded-[5px] [&_.leftSide_select]:border [&_.leftSide_select]:border-[#9bb83c] [&_.leftSide_select]:p-[10px] [&_.leftSide_select]:text-[15px] [&_.leftSide_select]:text-black [&_.leftSide_select]:outline-none',
			'[&_.leftSide_ul]:m-0 [&_.leftSide_ul]:list-none [&_.leftSide_ul]:p-0 [&_.leftSide_li]:m-0 [&_.leftSide_li]:list-none [&_.leftSide_li]:p-0',
			'[&_.categoryItem]:flex [&_.categoryItem]:cursor-pointer [&_.categoryItem]:items-center [&_.categoryItem]:rounded-[5px] [&_.categoryItem]:p-[10px] [&_.categoryItem]:text-black',
			'[&_.categoryItem:hover]:bg-[#9bb83c] [&_.categoryItem:hover]:text-white [&_.categoryItem.active]:bg-[#9bb83c] [&_.categoryItem.active]:text-white',
			'[&_.categoryItem_img]:mr-[5px] [&_.categoryItem_img]:h-[25px] [&_.categoryItem_img]:w-[25px] [&_.categoryItem_span]:text-[14px]',
			'[&_.rightSide]:flex-1 [&_.rightSide_h2]:mt-0 [&_.rightSide_h2]:text-[18px]',
			'[&_.list]:flex [&_.list]:flex-wrap [&_.list_.aditem]:w-[33%]',
			'[&_.ListWarning]:p-[30px] [&_.ListWarning]:text-center',
			'[&_.pagination]:my-[10px] [&_.pagination]:mt-[20px] [&_.pagination]:flex [&_.pagination]:flex-wrap [&_.pagination]:items-center [&_.pagination]:justify-center',
			'[&_.pagItem]:mr-[5px] [&_.pagItem]:flex [&_.pagItem]:h-[30px] [&_.pagItem]:w-[30px] [&_.pagItem]:items-center [&_.pagItem]:justify-center [&_.pagItem]:border [&_.pagItem]:border-black [&_.pagItem]:text-[14px] [&_.pagItem:hover]:border-[#999] [&_.pagItem.active]:bg-[#CCC]',
			className
		)}
		{...props}
	/>
);