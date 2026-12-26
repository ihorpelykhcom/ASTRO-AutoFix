import { cn } from '@/lib/utils';

export interface WizardStep {
	label: string;
	short: string;
}

interface BookingStepsNavProps {
	steps: WizardStep[];
	currentStep: number;
}

export function BookingStepsNav({ steps, currentStep }: BookingStepsNavProps) {
	return (
		<ol
			className="mb-8 grid grid-cols-4 gap-2 rounded-2xl bg-muted p-2.5 sm:p-3"
			aria-label="Етапи запису"
		>
			{steps.map((ws, i) => {
				const current = i === currentStep;
				const done = i < currentStep;
				return (
					<li
						key={ws.label}
						className={cn(
							'flex flex-col items-center gap-1.5 rounded-xl px-1 py-2 text-center transition-colors sm:flex-row sm:justify-center sm:gap-2.5',
							current && 'bg-card shadow-xs',
						)}
						aria-current={current ? 'step' : undefined}
					>
						<span
							className={cn(
								'flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-extrabold tabular-nums transition-colors',
								current
									? 'bg-primary text-primary-foreground'
									: done
										? 'bg-[#fee2e2] text-primary'
										: 'bg-card text-muted-foreground',
							)}
						>
							{i + 1}
						</span>
						<span
							className={cn(
								'text-xs font-bold sm:text-sm',
								current || done ? 'text-foreground' : 'text-muted-foreground',
							)}
						>
							<span className="sm:hidden">{ws.short}</span>
							<span className="hidden sm:inline">{ws.label}</span>
						</span>
					</li>
				);
			})}
		</ol>
	);
}
