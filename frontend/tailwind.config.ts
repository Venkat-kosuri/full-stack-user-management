import type { Config } from 'tailwindcss';

/**
 * Tailwind configuration centralizes design tokens and scan paths.
 * Keep this aligned with the Next.js source directories so utility classes
 * are generated for every component we ship.
 */
const config: Config = {
	content: [
		'./src/pages/**/*.{js,ts,jsx,tsx}',
		'./src/components/**/*.{js,ts,jsx,tsx}',
		'./src/lib/**/*.{js,ts,jsx,tsx}'
	],
	theme: {
		extend: {
			fontFamily: {
				sans: [
					'Inter',
					'ui-sans-serif',
					'system-ui',
					'-apple-system',
					'BlinkMacSystemFont',
					'"Segoe UI"',
					'Roboto',
					'"Helvetica Neue"',
					'Arial',
					'"Noto Sans"',
					'sans-serif'
				]
			},
			boxShadow: {
				card: '0 20px 45px -15px rgba(15, 23, 42, 0.35)'
			}
		}
	},
	plugins: []
};

export default config;


