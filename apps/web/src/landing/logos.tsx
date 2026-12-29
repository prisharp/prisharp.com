import { createContext, useContext, useEffect, useState } from "react";
import { loadLogos } from "virtual:catalog/landing";

const Logos = createContext<Record<string, string>>({});

/** Loads the page's logos after its text, for every `Logo` inside. */
export function LogosProvider({ children }: { children: React.ReactNode }) {
	const [logos, setLogos] = useState<Record<string, string>>({});
	useEffect(() => {
		void loadLogos().then(setLogos);
	}, []);
	return <Logos value={logos}>{children}</Logos>;
}

/** A logo in its own colors; its room is kept until it's here. */
export function Logo({ name, className }: { name: string; className: string }) {
	const src = useContext(Logos)[name];
	return (
		<img
			src={src}
			alt=""
			draggable={false}
			data-logo
			className={`d:b fs:0 ${src ? "" : "o:0"} ${className}`}
		/>
	);
}
