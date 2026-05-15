import { cn } from '../../../helpers/classNames'

export const FooterArea = ({ className, ...props }) => (
	<div className={cn('h-[100px] bg-[#CCC]', className)} {...props} />
)