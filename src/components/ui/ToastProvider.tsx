import { Toaster } from 'sonner';

export function ToastProvider() {
	return (
		<Toaster
			position="bottom-right"
			theme="light"
			closeButton
			toastOptions={{
				style: {
					background: '#ffffff',
					border: 'none',
					boxShadow: '0 12px 32px rgba(15, 23, 42, 0.14)',
					borderRadius: '16px',
					color: '#0f172a',
					fontFamily: 'Manrope, sans-serif',
				},
			}}
		/>
	);
}
