import { CalendarDays, Car, Phone, Wrench } from 'lucide-react';
import { Card } from '@/components/ui/card';
import type { ServiceItem } from '@/data';

interface BookingSummaryProps {
	selectedServices: ServiceItem[];
	make: string;
	model: string;
	year: string;
	date: string;
	time: string;
	name: string;
	clientPhone: string;
	totalCost: number;
}

export function BookingSummary({
	selectedServices,
	make,
	model,
	year,
	date,
	time,
	name,
	clientPhone,
	totalCost,
}: BookingSummaryProps) {
	return (
		<Card className="p-6 sm:p-7 lg:sticky lg:top-24">
			<div className="mb-5 flex items-center justify-between">
				<h2 className="text-lg font-extrabold text-foreground">Попередній заказ-наряд</h2>
			</div>

			<div className="space-y-3 text-sm">
				<div className="flex items-start gap-3.5 rounded-2xl bg-muted p-3.5">
					<Wrench className="mt-0.5 size-4 shrink-0 text-primary" />
					<div className="min-w-0 flex-1">
						<span className="block text-xs font-medium text-muted-foreground">Обрані роботи</span>
						<strong id="summary-services" className="mt-0.5 block font-bold text-foreground">
							{selectedServices.length
								? selectedServices.map((s) => s.short).join(', ')
								: 'Ще не обрано'}
						</strong>
					</div>
				</div>
				<div className="flex items-start gap-3.5 rounded-2xl bg-muted p-3.5">
					<Car className="mt-0.5 size-4 shrink-0 text-primary" />
					<div className="min-w-0 flex-1">
						<span className="block text-xs font-medium text-muted-foreground">Автомобіль</span>
						<strong id="summary-car" className="mt-0.5 block font-bold text-foreground">
							{[make, model, year].filter(Boolean).join(' ') || 'Не вказано'}
						</strong>
					</div>
				</div>
				<div className="flex items-start gap-3.5 rounded-2xl bg-muted p-3.5">
					<CalendarDays className="mt-0.5 size-4 shrink-0 text-primary" />
					<div className="min-w-0 flex-1">
						<span className="block text-xs font-medium text-muted-foreground">
							Дата і час візиту
						</span>
						<strong
							id="summary-date"
							className="mt-0.5 block font-bold tabular-nums text-foreground"
						>
							{[date, time].filter(Boolean).join(' о ') || 'Не обрано'}
						</strong>
					</div>
				</div>
				<div className="flex items-start gap-3.5 rounded-2xl bg-muted p-3.5">
					<Phone className="mt-0.5 size-4 shrink-0 text-primary" />
					<div className="min-w-0 flex-1">
						<span className="block text-xs font-medium text-muted-foreground">
							Контакт власника
						</span>
						<strong id="summary-contact" className="mt-0.5 block font-bold text-foreground">
							{[name, clientPhone].filter(Boolean).join(' · ') || 'Не заповнено'}
						</strong>
					</div>
				</div>
			</div>

			<div className="mt-5 rounded-2xl bg-primary p-5 text-primary-foreground">
				<span className="block text-xs font-medium text-red-100">Орієнтовна вартість робіт:</span>
				<strong id="summary-total" className="mt-1 block text-3xl font-extrabold tabular-nums">
					{totalCost > 0 ? `від ${totalCost.toLocaleString('uk-UA')} ₴` : '0 ₴'}
				</strong>
			</div>

			<p className="mt-4 text-xs leading-relaxed text-muted-foreground">
				Остаточний кошторис із урахуванням деталей за VIN-кодом узгоджується з вами до початку робіт
				і фіксується в акті.
			</p>
		</Card>
	);
}
