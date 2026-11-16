import { Toaster } from 'sonner';

export function ToastProvider() {
	return (
		<Toaster
			position="top-right"
			theme="dark"
			richColors
			closeButton
			toastOptions={{
				style: {
					background: '#111618',
					border: '1px solid rgba(255, 255, 255, 0.12)',
					color: '#f4f3ef',
				},
			}}
		/>
	);
}
