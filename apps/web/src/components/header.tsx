import type { ReactNode } from "react";
import { Search } from "@/components/search";
import Button from "@/components/ui/button";
import { Mark } from "@/components/mark";
import { BROWSER, UNSUPPORTED } from "@/browser";

export function Header({
	menu,
}: {
	/** What opens the page's own menu on a phone, at the header's end. */
	menu?: ReactNode;
}) {
	return (
		<header className="p:r d:f ai:c g:2 h:14 @xs:g:3 px:4 @md:h:18 @md:g:6 @md:px:8">
			<a
				href="/"
				className="d:f fg:1 @md:fb:0 ai:c g:2 @xs:g:3 c:label td:none fv:os:s fv:ow:2 fv:oo:4 fv:oc:focus"
			>
				<Mark className="fs:0 h:6 w:5" />
				<span className="ff:sans fw:400 ls:2 fs:xl @md:fs:xxl">Prisharp</span>
			</a>
			<Search />
			<nav
				// empty, it would leave a gap on a phone
				className={`@md:d:f @md:fg:1 @md:fb:0 jc:fe ${UNSUPPORTED ? "d:none" : "d:f"}`}
			>
				{!UNSUPPORTED && (
					// the hero's button, which opens where to get it from; on a page
					// without one, the browsers page says the same
					<Button
						onClick={() => {
							const install = document.getElementById("install");
							if (install) install.click();
							else location.href = "/docs/browsers/";
						}}
						size="sm"
						shape="none"
						className="us:none"
					>
						Add to {BROWSER}
					</Button>
				)}
			</nav>
			{menu}
		</header>
	);
}
