import { type ReactNode, useEffect, useState } from "react";
import { loadLogos } from "virtual:catalog/landing";
import { LogosContext } from "@/components/logo";

/** Loads the page's logos after its text, for every `Logo` inside. */
export function LogosProvider({ children }: { children: ReactNode }) {
	const [logos, setLogos] = useState<Record<string, string>>({});
	useEffect(() => {
		void loadLogos().then(setLogos);
	}, []);
	return <LogosContext value={logos}>{children}</LogosContext>;
}
