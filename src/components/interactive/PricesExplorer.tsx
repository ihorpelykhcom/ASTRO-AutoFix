import * as React from 'react';
import { Clock, Search, Wrench } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';

interface Props {
	prices: Record<string, [string, number, string][]>;
	phone: string;
	phoneHref: string;
}

export function PricesExplorer({ prices, phone, phoneHref }: Props) {
	const categories = React.useMemo(() => Object.entries(prices), [prices]);
	const [activeCategory, setActiveCategory] = React.useState<string>('all');
	const [query, setQuery] = React.useState<string>('');

	const filtered = React.useMemo(() => {
		const q = query.trim().toLocaleLowerCase('uk-UA');
		return categories
			.filter(([name]) => activeCategory === 'all' || name === activeCategory)
			.map(([name, rows]) => ({
				name,
				rows: rows.filter(([rowName]) =>
					!q || `${name} ${rowName}`.toLocaleLowerCase('uk-UA').includes(q),
				),
			}))
			.filter((group) => group.rows.length > 0);
	}, [categories, activeCategory, query]);

	return (
		<div>
			<div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
				<div>
					<h2 className="text-2xl font-extrabold tracking-[-0.02em] text-foreground sm:text-3xl">
						Вартість робіт за напрямами
					</h2>
				</div>

				<div className="relative w-full lg:max-w-sm">
					<Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
					<Input
						id="price-search"
						type="search"
						value={query}
						onChange={(e) => setQuery(e.target.value)}
						placeholder="Пошук (напр. ГРМ, колодки, розвал)..."
						className="min-h-[48px] rounded-2xl bg-card pl-11 shadow-[0_2px_14px_-2px_rgba(15,23,42,0.06)] focus-visible:bg-card"
					/>
				</div>
			</div>

			<div
				className="mb-8 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
				role="group"
				aria-label="Категорії прайсу"
			>
				<Button
					type="button"
					variant={activeCategory === 'all' ? 'primary' : 'outline'}
					size="sm"
					className="min-h-[42px] shrink-0 px-4.5 text-sm"
					onClick={() => setActiveCategory('all')}
					aria-pressed={activeCategory === 'all'}
				>
					Усі категорії
				</Button>
				{categories.map(([name]) => {
					const active = activeCategory === name;
					return (
						<Button
							key={name}
							type="button"
							variant={active ? 'primary' : 'outline'}
							size="sm"
							className="min-h-[42px] shrink-0 px-4.5 text-sm"
							onClick={() => setActiveCategory(name)}
							aria-pressed={active}
						>
							{name}
						</Button>
					);
				})}
			</div>

			<div className="space-y-6">
				{filtered.map(({ name: category, rows }) => (
					<Card key={category} className="p-5 sm:p-7">
						<div className="mb-5 flex flex-wrap items-center justify-between gap-3">
							<div className="flex items-center gap-3.5">
								<span className="flex size-10 items-center justify-center rounded-xl bg-secondary text-primary">
									<Wrench className="size-4" />
								</span>
								<h3 className="text-lg font-extrabold text-foreground sm:text-xl">{category}</h3>
							</div>
							<span className="text-xs font-bold text-muted-foreground">{rows.length} позицій</span>
						</div>

						<div className="space-y-2.5">
							{rows.map(([rowName, price, time]) => (
								<div
									key={rowName}
									className="price-row flex flex-col justify-between gap-3 rounded-2xl bg-muted px-4 py-3.5 transition-colors hover:bg-secondary sm:flex-row sm:items-center sm:px-5 sm:py-4"
								>
									<div className="min-w-0 flex-1">
										<strong className="block text-sm font-bold text-foreground sm:text-[15px]">
											{rowName}
										</strong>
										<span className="mt-0.5 inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
											<Clock className="size-3 text-primary" />
											<span>Час виконання: {time}</span>
										</span>
									</div>

									<div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
										<strong className="text-base font-extrabold tabular-nums text-foreground sm:text-lg">
											від {price.toLocaleString('uk-UA')} ₴
										</strong>
										<Button asChild variant="outline" size="sm">
											<a href={`/booking/?service=${encodeURIComponent(category)}`}>Записатися</a>
										</Button>
									</div>
								</div>
							))}
						</div>
					</Card>
				))}
			</div>

			{filtered.length === 0 && (
				<Card className="mt-6 p-10 text-center" role="status">
					<p className="text-lg font-extrabold text-foreground">
						За вашим запитом не знайдено позицій у прайсі
					</p>
					<p className="mx-auto mt-2 max-w-lg text-sm text-[#475569]">
						Зателефонуйте приймальнику за номером{' '}
						<a href={phoneHref} className="font-bold tabular-nums text-primary">
							{phone}
						</a>{' '}
						— ми виконуємо нестандартні роботи та прорахуємо точну ціну за 10 хвилин.
					</p>
				</Card>
			)}
		</div>
	);
}
