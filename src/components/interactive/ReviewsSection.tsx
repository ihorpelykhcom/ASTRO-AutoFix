import * as React from 'react';
import { CheckCircle2, MessageSquarePlus, Star } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
	Dialog,
	DialogContent,
	DialogDescription,
	DialogHeader,
	DialogTitle,
	DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface ReviewItem {
	name: string;
	car: string;
	text: string;
	rating?: number;
	isNew?: boolean;
}

interface Props {
	initialReviews: ReviewItem[];
	rating: string;
	reviewsCount: number;
}

const ratingBars = [
	{ stars: '5', percent: 94 },
	{ stars: '4', percent: 5 },
	{ stars: '3', percent: 1 },
	{ stars: '2', percent: 0 },
	{ stars: '1', percent: 0 },
];

function initialsOf(name: string) {
	return (
		name
			.trim()
			.split(/\s+/)
			.slice(0, 2)
			.map((w) => (w[0] || '').toUpperCase())
			.join('') || 'AF'
	);
}

export function ReviewsSection({ initialReviews, rating, reviewsCount }: Props) {
	const [reviews, setReviews] = React.useState<ReviewItem[]>(initialReviews);
	const [limit, setLimit] = React.useState(6);
	const [open, setOpen] = React.useState(false);

	const [author, setAuthor] = React.useState('');
	const [car, setCar] = React.useState('');
	const [score, setScore] = React.useState(5);
	const [message, setMessage] = React.useState('');

	const visible = reviews.slice(0, limit);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (author.trim().length < 2 || message.trim().length < 10) {
			toast.error('Вкажіть ім’я та відгук (мінімум 10 символів)');
			return;
		}
		const item: ReviewItem = {
			name: author.trim(),
			car: car.trim() || 'Клієнт AutoFix',
			text: message.trim(),
			rating: score,
			isNew: true,
		};
		setReviews((prev) => [item, ...prev]);
		setLimit((prev) => Math.max(prev, 7));
		try {
			localStorage.setItem('autofix-review', JSON.stringify(item));
		} catch {
			// Ignore storage errors
		}
		setAuthor('');
		setCar('');
		setScore(5);
		setMessage('');
		setOpen(false);
		toast.success('Дякуємо за ваш відгук!', {
			description: 'Ваш коментар додано на сторінку та передано керівнику сервісу.',
		});
	};

	return (
		<div>
			<Card className="mb-10 grid grid-cols-1 items-center gap-8 p-6 sm:p-8 lg:grid-cols-[0.85fr_1.15fr_auto]">
				<div className="flex items-center gap-5">
					<div className="flex size-20 shrink-0 items-center justify-center rounded-2xl bg-secondary text-3xl font-extrabold tabular-nums text-primary">
						{rating}
					</div>
					<div>
						<div className="flex items-center gap-1" aria-label="4.9 із 5 зірок">
							{Array.from({ length: 5 }).map((_, i) => (
								<Star key={i} className="size-4 fill-amber-400 text-amber-400" />
							))}
						</div>
						<p className="mt-1.5 text-sm font-bold text-foreground">
							На основі {reviewsCount} відгуків
						</p>
						<span className="text-xs font-medium text-muted-foreground">
							Google Maps та анкети контролю якості
						</span>
					</div>
				</div>

				<div className="space-y-2.5">
					{ratingBars.map((bar) => (
						<div key={bar.stars} className="flex items-center gap-3 text-xs">
							<span className="flex w-9 shrink-0 items-center justify-end gap-1 font-bold tabular-nums text-[#334155]">
								{bar.stars}
								<Star className="size-3 fill-amber-400 text-amber-400" />
							</span>
							<div className="h-2.5 flex-1 overflow-hidden rounded-full bg-muted">
								<div className="h-full rounded-full bg-primary" style={{ width: `${bar.percent}%` }} />
							</div>
							<span className="w-10 shrink-0 text-right font-bold tabular-nums text-muted-foreground">
								{bar.percent}%
							</span>
						</div>
					))}
				</div>

				<div className="flex flex-col gap-2.5 lg:items-end">
					<Dialog open={open} onOpenChange={setOpen}>
						<DialogTrigger asChild>
							<Button variant="soft">
								<MessageSquarePlus className="size-4" />
								<span>Додати свій відгук</span>
							</Button>
						</DialogTrigger>
						<DialogContent>
							<DialogHeader>
								<DialogTitle>Залишити відгук про візит</DialogTitle>
								<DialogDescription>
									Ваша оцінка допомагає контролювати якість робіт
								</DialogDescription>
							</DialogHeader>

							<form className="mt-2 space-y-4" onSubmit={handleSubmit}>
								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
									<div className="space-y-1.5">
										<Label htmlFor="rev-author">Ваше ім’я *</Label>
										<Input
											id="rev-author"
											value={author}
											onChange={(e) => setAuthor(e.target.value)}
											placeholder="Андрій К."
											required
										/>
									</div>
									<div className="space-y-1.5">
										<Label htmlFor="rev-car">Автомобіль</Label>
										<Input
											id="rev-car"
											value={car}
											onChange={(e) => setCar(e.target.value)}
											placeholder="Skoda Octavia A7"
										/>
									</div>
								</div>

								<div className="space-y-1.5">
									<Label htmlFor="rev-rating">Оцінка обслуговування</Label>
									<select
										id="rev-rating"
										value={score}
										onChange={(e) => setScore(Number(e.target.value))}
										className="flex min-h-[46px] w-full rounded-xl bg-muted px-4 py-2.5 text-sm font-medium text-foreground focus-visible:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30"
									>
										<option value={5}>5 із 5 — Відмінно</option>
										<option value={4}>4 із 5 — Добре</option>
										<option value={3}>3 із 5 — Задовільно</option>
										<option value={2}>2 із 5 — Є зауваження</option>
										<option value={1}>1 із 5 — Незадовільно</option>
									</select>
								</div>

								<div className="space-y-1.5">
									<Label htmlFor="rev-msg">Ваш коментар *</Label>
									<Textarea
										id="rev-msg"
										rows={4}
										value={message}
										onChange={(e) => setMessage(e.target.value)}
										placeholder="Які роботи виконувалися та що вам сподобалося?"
										required
									/>
								</div>

								<div className="flex items-center justify-end gap-2.5 pt-2">
									<Button type="button" variant="ghost" onClick={() => setOpen(false)}>
										Скасувати
									</Button>
									<Button type="submit">Опублікувати відгук</Button>
								</div>
							</form>
						</DialogContent>
					</Dialog>
				</div>
			</Card>

			<div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-3">
				{visible.map((rev, idx) => (
					<Card key={`${rev.name}-${idx}`} className="flex flex-col justify-between p-6 sm:p-7">
						<div>
							<div className="mb-4 flex items-center justify-between gap-3">
								<div className="flex items-center gap-1" aria-label={`Оцінка ${rev.rating ?? 5} із 5`}>
									{Array.from({ length: rev.rating ?? 5 }).map((_, i) => (
										<Star key={i} className="size-4 fill-amber-400 text-amber-400" />
									))}
								</div>
								<span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700">
									<CheckCircle2 className="size-3.5 text-emerald-600" />
									<span>{rev.isNew ? 'Щойно додано' : 'Підтверджено'}</span>
								</span>
							</div>
							<blockquote className="text-sm leading-relaxed text-[#334155] sm:text-[15px]">
								«{rev.text}»
							</blockquote>
						</div>

						<footer className="mt-6 flex items-center gap-3.5 rounded-2xl bg-muted p-3.5">
							<span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#fee2e2] text-xs font-extrabold text-primary">
								{initialsOf(rev.name)}
							</span>
							<div className="min-w-0 flex-1">
								<div className="truncate text-sm font-bold text-foreground">{rev.name}</div>
								<div className="truncate text-xs font-medium text-muted-foreground">{rev.car}</div>
							</div>
						</footer>
					</Card>
				))}
			</div>

			{reviews.length > limit && (
				<div className="mt-9 flex justify-center">
					<Button variant="outline" onClick={() => setLimit((prev) => prev + 6)}>
						Показати всі відгуки ({reviews.length})
					</Button>
				</div>
			)}
		</div>
	);
}
