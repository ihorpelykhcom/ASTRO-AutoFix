import * as React from 'react';
import { CalendarDays, MapPin, Menu, Phone } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Props {
	nav: [string, string][];
	pathname: string;
	phone: string;
	phoneHref: string;
	hoursFull: string;
	addressShort: string;
}

export function MobileNavSheet({ nav, pathname, phone, phoneHref, hoursFull, addressShort }: Props) {
	const [open, setOpen] = React.useState(false);

	const isActive = (href: string) =>
		href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href);

	return (
		<Sheet open={open} onOpenChange={setOpen}>
			<SheetTrigger asChild>
				<Button
					variant="ghost"
					size="icon"
					className="bg-muted text-foreground hover:bg-[#eceff3] xl:hidden"
					aria-label="Відкрити меню"
				>
					<Menu className="size-5" />
				</Button>
			</SheetTrigger>
			<SheetContent aria-describedby={undefined}>
				<SheetHeader className="mb-5">
					<SheetTitle className="flex items-center gap-2">
						<span>
							Auto<span className="text-primary">Fix</span>
						</span>
					</SheetTitle>
				</SheetHeader>

				<nav className="flex flex-col gap-1.5" aria-label="Мобільна навігація">
					{nav.map(([href, label]) => {
						const active = isActive(href);
						return (
							<a
								key={href}
								href={href}
								onClick={() => setOpen(false)}
								className={cn(
									'flex min-h-11 items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors',
									active
										? 'bg-secondary text-primary'
										: 'bg-muted text-foreground hover:bg-[#eceff3]',
								)}
								aria-current={active ? 'page' : undefined}
							>
								<span>{label}</span>
								{active && <span className="size-2 rounded-full bg-primary" />}
							</a>
						);
					})}
				</nav>

				<div className="mt-6 space-y-2.5">
					<a href={phoneHref} className="flex items-center gap-3 rounded-xl bg-muted p-3.5">
						<span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
							<Phone className="size-4" />
						</span>
						<span>
							<span className="block text-sm font-bold tabular-nums text-foreground">{phone}</span>
							<small className="block text-xs text-muted-foreground">{hoursFull}</small>
						</span>
					</a>
					<div className="flex items-center gap-3 rounded-xl bg-muted p-3.5">
						<span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
							<MapPin className="size-4" />
						</span>
						<span>
							<span className="block text-sm font-bold text-foreground">{addressShort}</span>
							<small className="block text-xs text-muted-foreground">Львів · прийом за записом</small>
						</span>
					</div>
				</div>

				<div className="mt-auto pt-6">
					<Button asChild size="lg" className="w-full">
						<a href="/booking/" onClick={() => setOpen(false)}>
							<CalendarDays className="size-4" />
							<span>Записатися онлайн</span>
						</a>
					</Button>
				</div>
			</SheetContent>
		</Sheet>
	);
}
