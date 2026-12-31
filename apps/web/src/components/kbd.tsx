import type { ReactNode } from "react";

/** A key to press, drawn as one in the buttons' glass. */
export const Kbd = ({ children }: { children: ReactNode }) => (
	<kbd
		data-kbd
		className="d:if ai:c h:5 px:2 mx:1 br:sm ff:sans fs:xs fw:500 lh:1 va:m c:label"
	>
		{children}
	</kbd>
);
