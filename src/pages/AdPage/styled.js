import { cn } from '../../helpers/classNames';

export const Fake = ({ className, height = 20, style, ...props }) => (
	<div
		className={cn('bg-[#DDD]', className)}
		style={{ height, ...style }}
		{...props}
	/>
);

export const PageArea = ({ className, ...props }) => (
	<div
		className={cn(
			'mt-[20px] flex',
			'[&_.box]:mb-[20px] [&_.box]:rounded-[5px] [&_.box]:bg-white [&_.box]:shadow-[0_0_4px_#999]',
			'[&_.box--padding]:p-[10px]',
			'[&_.leftSide]:mr-[20px] [&_.leftSide]:flex-1 [&_.leftSide_.box]:flex',
			'[&_.adImage]:mr-[20px] [&_.adImage]:h-[320px] [&_.adImage]:w-[320px]',
			'[&_.each-slide_img]:flex [&_.each-slide_img]:h-[320px] [&_.each-slide_img]:items-center [&_.each-slide_img]:justify-center [&_.each-slide_img]:bg-cover',
			'[&_.adInfo]:flex-1 [&_.adName]:mb-[20px] [&_.adName_h2]:m-0 [&_.adName_h2]:mt-[20px] [&_.adName_small]:text-[#999] [&_.adDescription_small]:text-[#999]',
			'[&_.rightSide]:w-[250px] [&_.price_span]:block [&_.price_span]:text-[27px] [&_.price_span]:font-bold [&_.price_span]:text-[#0000ff]',
			'[&_.contactSellerLink]:mb-[20px] [&_.contactSellerLink]:flex [&_.contactSellerLink]:h-[30px] [&_.contactSellerLink]:items-center [&_.contactSellerLink]:justify-center [&_.contactSellerLink]:rounded-[5px] [&_.contactSellerLink]:bg-[#0000ff] [&_.contactSellerLink]:text-white [&_.contactSellerLink]:no-underline [&_.contactSellerLink]:shadow-[0_0_4px_#999]',
			'[&_.createdBy_strong]:block [&_.createdBy_small]:mt-[10px] [&_.createdBy_small]:block [&_.createdBy_small]:text-[#999]',
			className
		)}
		{...props}
	/>
);

export const OthersArea = ({ className, ...props }) => (
	<div
		className={cn('[&_h2]:my-[0.83em] [&_h2]:text-[20px] [&_.list]:flex [&_.list_.aditem]:w-1/4', className)}
		{...props}
	/>
);

export const BreadChumb = ({ className, ...props }) => (
	<div
		className={cn('mt-[20px] text-[13px] [&_a]:mx-[5px] [&_a]:inline-block [&_a]:text-black [&_a]:underline', className)}
		{...props}
	/>
);