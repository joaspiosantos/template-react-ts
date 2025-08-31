import { createRouter } from "@tanstack/react-router";
import { TanStackQueryProviderContext } from "@/main";
import { routeTree } from "@/routeTree.gen";

declare module "@tanstack/react-router" {
	interface Register {
		router: typeof router;
	}
}

export const router = createRouter({
	context: {
		...TanStackQueryProviderContext,
	},
	defaultPreload: "intent",
	defaultPreloadStaleTime: 0,
	defaultStructuralSharing: true,
	routeTree,
	scrollRestoration: true,
});
