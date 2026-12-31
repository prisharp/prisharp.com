import { Button as Press } from "@base-ui/react/button";
import { IconArrowRight } from "@tabler/icons-react";
import { BROWSER, EDGE, FIREFOX, UNSUPPORTED } from "@/browser";
import { EDGE_STORE, STORE } from "@/links";

/**
 * Leads to this browser's store. Firefox has no listing yet, so there it says
 * that one is coming, and there's none where Prisharp can't be added.
 */
export function Add({ small = false }: { small?: boolean }) {
	if (UNSUPPORTED) return null;
	if (FIREFOX) {
		return (
			<Press disabled data-button={small ? "small quiet" : "quiet"}>
				{small ? "Firefox soon" : "Coming to Firefox"}
			</Press>
		);
	}
	return (
		<a href={EDGE ? EDGE_STORE : STORE} data-button={small ? "small" : ""}>
			Add to {BROWSER}
			{!small && (
				<IconArrowRight aria-hidden="true" size={17} stroke={1.75} data-arrow />
			)}
		</a>
	);
}
