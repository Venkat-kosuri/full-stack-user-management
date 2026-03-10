import type { AppProps } from 'next/app';
import '../styles/globals.css';

/**
 * App is the root component that injects our global Tailwind styles once.
 */
export default function App({ Component, pageProps }: AppProps) {
	return <Component {...pageProps} />;
}


