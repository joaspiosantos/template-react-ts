import * as TanStackQueryProvider from "@/config/tanstack-query/query";
import { router } from "@/config/tanstack-router/router";
import reportWebVitals from "@/reportWebVitals";
import "@/styles.css";
import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { RouterProvider } from "@tanstack/react-router";
import { StrictMode } from "react";
import ReactDOM from "react-dom/client";

export const TanStackQueryProviderContext = TanStackQueryProvider.getContext();

const rootElement = document.getElementById("app");
if (rootElement && !rootElement.innerHTML) {
	const root = ReactDOM.createRoot(rootElement);
	root.render(
		<StrictMode>
			<MantineProvider>
				<TanStackQueryProvider.Provider {...TanStackQueryProviderContext}>
					<RouterProvider router={router} />
				</TanStackQueryProvider.Provider>
			</MantineProvider>
		</StrictMode>,
	);
}

reportWebVitals();
