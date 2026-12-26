import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
	'inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap font-bold transition-colors duration-150 ease-out active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-45 [&_svg]:shrink-0',
	{
		variants: {
			variant: {
				primary: 'bg-primary text-primary-foreground hover:bg-[#991b1b]',
				default: 'bg-primary text-primary-foreground hover:bg-[#991b1b]',
				outline: 'bg-card text-foreground shadow-[0_2px_10px_rgba(15,23,42,0.06)] hover:bg-secondary hover:text-secondary-foreground',
				soft: 'bg-secondary text-secondary-foreground hover:bg-[#fee2e2]',
				secondary: 'bg-secondary text-secondary-foreground hover:bg-[#fee2e2]',
				ghost: 'bg-transparent text-[#475569] hover:bg-[#eceff3] hover:text-foreground',
				white: 'bg-white text-foreground hover:bg-[#f1f5f9]',
				link: 'text-primary underline-offset-4 hover:underline',
			},
			size: {
				sm: 'min-h-[38px] gap-1.5 rounded-xl px-4 py-2 text-xs',
				md: 'min-h-[46px] gap-2 rounded-xl px-5 py-2.5 text-sm',
				default: 'min-h-[46px] gap-2 rounded-xl px-5 py-2.5 text-sm',
				lg: 'min-h-[50px] gap-2.5 rounded-xl px-6 py-3 text-sm sm:text-base',
				icon: 'size-10 rounded-xl',
			},
		},
		defaultVariants: {
			variant: 'primary',
			size: 'md',
		},
	},
);

export interface ButtonProps
	extends React.ButtonHTMLAttributes<HTMLButtonElement>,
		VariantProps<typeof buttonVariants> {
	asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
	({ className, variant, size, asChild = false, ...props }, ref) => {
		const Comp = asChild ? Slot : 'button';
		return (
			<Comp className={cn(buttonVariants({ variant, size, className }))} ref={ref} {...props} />
		);
	},
);
Button.displayName = 'Button';

export { Button, buttonVariants };
