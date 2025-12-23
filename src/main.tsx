import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";
import { ErrorBoundary } from '@/components/common/ErrorBoundary';

// Global client-side error hooks to help surface runtime errors during development
if (typeof window !== 'undefined') {
	window.addEventListener('error', (ev) => {
		// eslint-disable-next-line no-console
		console.error('[global error] ', ev.error || ev.message, ev);
	});

	window.addEventListener('unhandledrejection', (ev) => {
		// eslint-disable-next-line no-console
		console.error('[unhandled rejection] ', ev.reason);
	});
}

createRoot(document.getElementById("root")!).render(
	<ErrorBoundary>
		<App />
	</ErrorBoundary>
);
