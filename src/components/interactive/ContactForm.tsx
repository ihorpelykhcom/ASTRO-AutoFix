import * as React from 'react';
import { Send } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export function ContactForm() {
	const [name, setName] = React.useState('');
	const [phone, setPhone] = React.useState('');
	const [car, setCar] = React.useState('');
	const [message, setMessage] = React.useState('');
	const [sent, setSent] = React.useState(false);

	const handleSubmit = (e: React.FormEvent) => {
		e.preventDefault();
		if (name.trim().length < 2 || phone.trim().length < 10 || !message.trim()) {
			toast.error('Заповніть обов’язкові поля форми');
			return;
		}
		try {
			localStorage.setItem(
				'autofix-contact-message',
				JSON.stringify({ name, phone, car, message }),
			);
		} catch {
			// Ignore storage errors
		}
		setSent(true);
		setName('');
		setPhone('');
		setCar('');
		setMessage('');
		toast.success('Запит надіслано майстру', {
			description: 'Очікуйте на дзвінок або повідомлення протягом 10–15 хвилин.',
		});
	};

	return (
		<Card className="p-6 sm:p-8" id="contact-message">
			<h2 className="text-xl font-extrabold text-foreground sm:text-2xl">
				Запитати майстра або дізнатися ціну
			</h2>
			<p className="mb-5 mt-1.5 text-sm text-[#475569]">
				Опишіть симптоми або вкажіть VIN-код для точного підбору запчастин — відповімо за 10–15
				хвилин.
			</p>

			<form className="space-y-4" onSubmit={handleSubmit}>
				<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
					<div className="space-y-1.5">
						<Label htmlFor="contact-name">Ваше ім’я *</Label>
						<Input
							id="contact-name"
							name="name"
							value={name}
							onChange={(e) => setName(e.target.value)}
							required
							minLength={2}
							autoComplete="given-name"
							placeholder="Ваше ім’я"
						/>
					</div>
					<div className="space-y-1.5">
						<Label htmlFor="contact-phone">Телефон *</Label>
						<Input
							id="contact-phone"
							name="phone"
							type="tel"
							value={phone}
							onChange={(e) => setPhone(e.target.value)}
							required
							autoComplete="tel"
							placeholder="+38 (063) 000-00-00"
							className="tabular-nums"
						/>
					</div>
				</div>

				<div className="space-y-1.5">
					<Label htmlFor="contact-car">Марка авто або VIN-код (необов’язково)</Label>
					<Input
						id="contact-car"
						name="car"
						value={car}
						onChange={(e) => setCar(e.target.value)}
						placeholder="Наприклад: Audi Q5 2019 або WAUZZZ..."
					/>
				</div>

				<div className="space-y-1.5">
					<Label htmlFor="contact-text">Ваше питання *</Label>
					<Textarea
						id="contact-text"
						name="message"
						rows={3}
						value={message}
						onChange={(e) => setMessage(e.target.value)}
						required
						placeholder="Яка робота або запчастина цікавить?"
					/>
				</div>

				<div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
					<Button type="submit" size="lg">
						<Send className="size-4" />
						<span>Надіслати запит майстру</span>
					</Button>
					<span className="text-xs font-medium text-muted-foreground">
						Конфіденційно · без спаму
					</span>
				</div>

				{sent && (
					<p
						className="rounded-xl bg-emerald-50 px-4 py-3 text-xs font-bold text-emerald-700"
						role="status"
					>
						Запит прийнято! Майстер-приймальник зв’яжеться з вами за вказаним номером протягом
						10–15 хвилин.
					</p>
				)}
			</form>
		</Card>
	);
}
