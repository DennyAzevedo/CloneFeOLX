import { cn } from '../../../helpers/classNames';

export const HeaderArea = ({ className, ...props }) => (
	<div
		className={cn('h-[60px] border-b border-[#CCC] bg-white', className)}
		{...props}
	/>
)