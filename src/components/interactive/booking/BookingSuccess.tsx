import { CheckCircle2, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface BookingSuccessProps {
	bookingRef: string;
	phone: string;
	phoneHref: string;
}

export function BookingSuccess({ bookingRef, phone, phoneHref }: BookingSuccessProps) {
	return (
		<div id="online-booking-success" role="status" className="py-4">
			<div className="inline-flex size-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
				<CheckCircle2 className="size-7" />
			</div>
			<div className="mt-4 flex flex-wrap items-center gap-3">
				<h3 className="text-2xl font-extrabold text-foreground">Заявку на запис оформлено</h3>
				<span className="rounded-xl bg-secondary px-3 py-1 text-xs font-extrabold text-primary">
					{bookingRef}
				</span>
			</div>
			<p className="mt-2.5 max-w-lg text-sm leading-relaxed text-[#475569]">
				Дякуємо! Майстер-приймальник AutoFix перевірить вільний підйомник і зв’яжеться з вами
				протягом 10 хвилин для фінального підтвердження візиту на вул. Городоцьку, 224.
			</p>
			<div className="mt-6 flex flex-wrap gap-3">
				<Button asChild>
					<a href="/">На головну сторінку</a>
				</Button>
				<Button asChild variant="soft" className="tabular-nums">
					<a href={phoneHref}>
						<Phone className="size-4" />
						<span>{phone}</span>
					</a>
				</Button>
			</div>
		</div>
	);
}
