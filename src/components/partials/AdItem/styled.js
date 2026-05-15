import { cn } from '../../../helpers/classNames';

export const Item = ({ className, ...props }) => (
	<div className={cn('aditem', className)} {...props} />
);