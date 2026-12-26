import * as React from 'react';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';

export function ClearDataButton() {
	const [result, setResult] = React.useState('');

	const handleClear = () => {
		try {
			localStorage.removeItem('autofix-online-booking');
			localStorage.removeItem('autofix-contact-message');
			localStorage.removeItem('autofix-review');
			localStorage.removeItem('garage-booking');
			setResult('Локальні дані успішно видалено.');
			toast.success('Локальні дані очищено');
		} catch {
			setResult('Сховище браузера вже порожнє або вимкнене.');
		}
	};

	return (
		<div className="flex flex-wrap items-center gap-4">
			<Button variant="outline" size="sm" onClick={handleClear}>
				<Trash2 className="size-4" />
				<span>Очистити збережені дані</span>
			</Button>
			{result && (
				<span className="text-xs font-bold text-emerald-700" role="status">
					{result}
				</span>
			)}
		</div>
	);
}
