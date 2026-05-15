import { cn } from '../../helpers/classNames';

export const SearchArea = ({ className, ...props }) => (
	<div className={cn('border-b border-[#CCC] bg-[#DDD] py-[20px]', className)} {...props} />
);

export const PageArea = ({ className, ...props }) => (
	<div className={className} {...props} />
);