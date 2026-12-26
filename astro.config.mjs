import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import react from '@astrojs/react';
import cloudflare from '@astrojs/cloudflare';

export default defineConfig({
	site: 'https://autofix.lviv.ua',
	output: 'static',
	adapter: cloudflare({
		platformProxy: {
			enabled: true,
		},
	}),
	integrations: [react()],
	devToolbar: { enabled: false },
	vite: {
		plugins: [tailwindcss()],
	},
});
