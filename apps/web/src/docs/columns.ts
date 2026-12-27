import { useSyncExternalStore } from "react";

const WIDE = "(min-width: 64rem)";
const MIDDLE = "(min-width: 40rem)";

const useMedia = (query: string) =>
	useSyncExternalStore(
		(changed) => {
			const media = matchMedia(query);
			media.addEventListener("change", changed);
			return () => media.removeEventListener("change", changed);
		},
		() => matchMedia(query).matches,
		() => false,
	);

/** How many columns the list of technologies has: three, or two down to a phone. */
export const useColumns = () => (useMedia(WIDE) ? 3 : 2);

/** Whether the screen is as narrow as a phone's. */
export const usePhone = () => !useMedia(MIDDLE);
