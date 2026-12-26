import * as React from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { ServiceItem } from '@/data';
import { BookingStepsNav, type WizardStep } from './booking/BookingStepsNav';
import { BookingSuccess } from './booking/BookingSuccess';
import { BookingSummary } from './booking/BookingSummary';

interface Props {
	services: ServiceItem[];
	phone: string;
	phoneHref: string;
	hoursFull: string;
}

const wizardSteps: WizardStep[] = [
	{ label: 'Послуги', short: 'Послуги' },
	{ label: 'Автомобіль', short: 'Авто' },
	{ label: 'Дата і час', short: 'Час' },
	{ label: 'Контакти', short: 'Контакти' },
];

const timeSlots = [
	'08:30',
	'09:30',
	'10:30',
	'11:30',
	'13:00',
	'14:00',
	'15:00',
	'16:00',
	'17:00',
	'18:00',
];

function getTodayISO() {
	const t = new Date();
	return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
}

export function BookingWizard({ services, phone, phoneHref, hoursFull }: Props) {
	const [step, setStep] = React.useState(0);
	const [selectedSlugs, setSelectedSlugs] = React.useState<string[]>([]);
	const [serviceError, setServiceError] = React.useState(false);

	const [make, setMake] = React.useState('');
	const [model, setModel] = React.useState('');
	const [year, setYear] = React.useState('');
	const [vin, setVin] = React.useState('');
	const [notes, setNotes] = React.useState('');

	const [date, setDate] = React.useState(getTodayISO);
	const [time, setTime] = React.useState(timeSlots[1]);

	const [name, setName] = React.useState('');
	const [clientPhone, setClientPhone] = React.useState('');
	const [channel, setChannel] = React.useState('Дзвінок');
	const [bookingRef, setBookingRef] = React.useState<string | null>(null);

	React.useEffect(() => {
		const requested = new URLSearchParams(window.location.search).get('service');
		if (!requested) return;
		const normalized = requested.toLocaleLowerCase('uk-UA');
		const matched = services
			.filter(
				(s) =>
					s.title.toLocaleLowerCase('uk-UA') === normalized ||
					s.short.toLocaleLowerCase('uk-UA') === normalized ||
					s.category.toLocaleLowerCase('uk-UA') === normalized ||
					s.title.toLocaleLowerCase('uk-UA').includes(normalized),
			)
			.map((s) => s.slug);
		if (matched.length) setSelectedSlugs(matched);
	}, [services]);

	const selectedServices = React.useMemo(
		() => services.filter((s) => selectedSlugs.includes(s.slug)),
		[services, selectedSlugs],
	);

	const totalCost = React.useMemo(
		() => selectedServices.reduce((sum, s) => sum + s.price, 0),
		[selectedServices],
	);

	const toggleService = (slug: string, checked: boolean) => {
		setSelectedSlugs((prev) =>
			checked ? (prev.includes(slug) ? prev : [...prev, slug]) : prev.filter((item) => item !== slug),
		);
		if (checked) setServiceError(false);
	};

	const handleNext = () => {
		if (step === 0) {
			if (selectedSlugs.length === 0) {
				setServiceError(true);
				return;
			}
			setServiceError(false);
			setStep(1);
			return;
		}
		if (step === 1) {
			if (!make.trim() || !model.trim()) {
				toast.error('Вкажіть марку та модель автомобіля');
				return;
			}
			setStep(2);
			return;
		}
		if (step === 2) {
			if (!date || !time) {
				toast.error('Оберіть дату та час візиту');
				return;
			}
			setStep(3);
			return;
		}
		if (name.trim().length < 2 || clientPhone.trim().length < 10) {
			toast.error('Вкажіть ваше ім’я та коректний номер телефону');
			return;
		}
		const ref = `#AF-${Math.floor(1000 + Math.random() * 9000)}`;
		try {
			localStorage.setItem(
				'autofix-online-booking',
				JSON.stringify({
					ref,
					services: selectedServices.map((s) => s.title),
					make,
					model,
					year,
					vin,
					notes,
					date,
					time,
					name,
					phone: clientPhone,
					channel,
				}),
			);
		} catch {
			// Optional localStorage
		}
		setBookingRef(ref);
		toast.success(`Запис ${ref} прийнято`, {
			description: 'Майстер-приймальник зв’яжеться з вами протягом 10 хвилин.',
		});
	};

	return (
		<div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[1.45fr_0.85fr] lg:gap-8">
			<Card className="p-6 sm:p-9">
				{bookingRef ? (
					<BookingSuccess bookingRef={bookingRef} phone={phone} phoneHref={phoneHref} />
				) : (
					<form
						id="online-booking"
						onSubmit={(e) => {
							e.preventDefault();
							handleNext();
						}}
						noValidate
					>
						<BookingStepsNav steps={wizardSteps} currentStep={step} />

						{step === 0 && (
							<fieldset className="border-0 p-0">
								<legend className="text-xl font-extrabold text-foreground">
									1. Оберіть потрібні послуги
								</legend>
								<p className="mb-5 mt-1 text-sm text-[#475569]">
									Можна обрати один або кілька напрямів — ми врахуємо сумарний час на підйомнику.
								</p>
								<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
									{services.map((service) => {
										const checked = selectedSlugs.includes(service.slug);
										return (
											<label
												key={service.slug}
												htmlFor={`srv-${service.slug}`}
												className={cn(
													'flex cursor-pointer items-start gap-3.5 rounded-2xl p-4 transition-colors',
													checked
														? 'bg-secondary ring-2 ring-primary'
														: 'bg-muted hover:bg-secondary/70',
												)}
											>
												<Checkbox
													id={`srv-${service.slug}`}
													checked={checked}
													onCheckedChange={(state) => toggleService(service.slug, state === true)}
													className="mt-0.5"
												/>
												<span className="min-w-0 flex-1">
													<span className="flex items-center justify-between gap-2">
														<strong className="text-sm font-extrabold text-foreground">
															{service.short}
														</strong>
														<span className="shrink-0 text-xs font-extrabold tabular-nums text-primary">
															від {service.price} ₴
														</span>
													</span>
													<small className="mt-1 block text-xs leading-snug text-muted-foreground">
														{service.items[0]} · {service.duration}
													</small>
												</span>
											</label>
										);
									})}
								</div>
								{serviceError && (
									<p className="mt-4 rounded-xl bg-amber-50 px-4 py-3 text-xs font-bold text-amber-800">
										Оберіть щонайменше одну послугу зі списку, щоб продовжити.
									</p>
								)}
							</fieldset>
						)}

						{step === 1 && (
							<fieldset className="border-0 p-0">
								<legend className="text-xl font-extrabold text-foreground">
									2. Вкажіть дані автомобіля
								</legend>
								<p className="mb-5 mt-1 text-sm text-[#475569]">
									Це дозволить заздалегідь перевірити регламент і підготувати фільтри та запчастини на
									складі.
								</p>
								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
									<div className="space-y-2">
										<Label htmlFor="make">Марка авто *</Label>
										<Input id="make" name="make" value={make} onChange={(e) => setMake(e.target.value)} placeholder="Наприклад, Volkswagen" required />
									</div>
									<div className="space-y-2">
										<Label htmlFor="model">Модель *</Label>
										<Input id="model" name="model" value={model} onChange={(e) => setModel(e.target.value)} placeholder="Наприклад, Passat B8 2.0 TDI" required />
									</div>
									<div className="space-y-2">
										<Label htmlFor="year">Рік випуску</Label>
										<Input id="year" name="year" type="number" min={1980} max={new Date().getFullYear() + 1} value={year} onChange={(e) => setYear(e.target.value)} placeholder="2019" />
									</div>
									<div className="space-y-2">
										<Label htmlFor="vin">VIN-код (за бажанням)</Label>
										<Input id="vin" name="vin" maxLength={17} value={vin} onChange={(e) => setVin(e.target.value.toUpperCase())} placeholder="WVWZZZ3CZ..." className="uppercase" />
									</div>
									<div className="space-y-2 sm:col-span-2">
										<Label htmlFor="notes">Симптоми або коментар майстру</Label>
										<Textarea id="notes" name="notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Опишіть, що турбує (сторонній звук у підвісці, заміна оливи тощо)..." />
									</div>
								</div>
							</fieldset>
						)}

						{step === 2 && (
							<fieldset className="border-0 p-0">
								<legend className="text-xl font-extrabold text-foreground">
									3. Оберіть бажану дату та час
								</legend>
								<p className="mb-5 mt-1 text-sm text-[#475569]">Працюємо щодня: {hoursFull}.</p>
								<div className="space-y-6">
									<div className="max-w-xs space-y-2">
										<Label htmlFor="visit-date">Дата візиту *</Label>
										<Input id="visit-date" name="date" type="date" min={getTodayISO()} value={date} onChange={(e) => setDate(e.target.value)} className="tabular-nums" required />
									</div>
									<div className="space-y-2.5">
										<Label>Бажаний час прийому *</Label>
										<RadioGroup value={time} onValueChange={setTime} className="grid grid-cols-3 gap-2.5 sm:grid-cols-5">
											{timeSlots.map((slot) => (
												<RadioGroupItem key={slot} value={slot} className="tabular-nums">
													{slot}
												</RadioGroupItem>
											))}
										</RadioGroup>
									</div>
								</div>
							</fieldset>
						)}

						{step === 3 && (
							<fieldset className="border-0 p-0">
								<legend className="text-xl font-extrabold text-foreground">
									4. Контактні дані для підтвердження
								</legend>
								<p className="mb-5 mt-1 text-sm text-[#475569]">
									Майстер-приймальник зв’яжеться з вами протягом 10 хвилин у робочий час.
								</p>
								<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
									<div className="space-y-2">
										<Label htmlFor="client-name">Ваше ім’я *</Label>
										<Input id="client-name" name="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Олександр" autoComplete="given-name" required />
									</div>
									<div className="space-y-2">
										<Label htmlFor="client-phone">Номер телефону *</Label>
										<Input id="client-phone" name="phone" type="tel" value={clientPhone} onChange={(e) => setClientPhone(e.target.value)} placeholder="+38 (063) 000-00-00" autoComplete="tel" className="tabular-nums" required />
									</div>
								</div>
								<div className="mt-6 space-y-2.5">
									<Label>Зручний спосіб підтвердження</Label>
									<RadioGroup value={channel} onValueChange={setChannel} className="grid grid-cols-3 gap-2.5">
										{['Дзвінок', 'Telegram', 'Viber'].map((ch) => (
											<RadioGroupItem key={ch} value={ch}>
												{ch}
											</RadioGroupItem>
										))}
									</RadioGroup>
								</div>
							</fieldset>
						)}

						<div className="mt-8 flex items-center justify-between gap-3 pt-2">
							<Button type="button" variant="soft" id="booking-back" disabled={step === 0} onClick={() => setStep((prev) => Math.max(0, prev - 1))}>
								Назад
							</Button>
							<Button type="button" id="booking-next" size="lg" onClick={handleNext}>
								{step === 3 ? 'Підтвердити запис' : 'Продовжити'}
							</Button>
						</div>
					</form>
				)}
			</Card>

			<BookingSummary
				selectedServices={selectedServices}
				make={make}
				model={model}
				year={year}
				date={date}
				time={time}
				name={name}
				clientPhone={clientPhone}
				totalCost={totalCost}
			/>
		</div>
	);
}
