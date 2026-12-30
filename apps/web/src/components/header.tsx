import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { Add } from "./add";
import { Mark } from "./mark";
import { Search } from "./search";

const LINKS = [
	["/technologies/", "Technologies"],
	["/trends/", "Trends"],
	["/stacks/", "Stacks"],
	["/docs/", "Docs"],
] as const;

const FOCUS = "br:md fv:os:s fv:ow:2 fv:oc:focus";
const SQUARE = `d:g pi:c w:9 h:9 p:0 bw:0 bg:transparent c:label c:p ${FOCUS}`;

/** Whether the page has scrolled, so there is something under the header. */
function useScrolled() {
	const [scrolled, setScrolled] = useState(false);
	useEffect(() => {
		const read = () => setScrolled(scrollY > 24);
		read();
		addEventListener("scroll", read, { passive: true });
		return () => removeEventListener("scroll", read);
	}, []);
	return scrolled;
}

/** The links to the site's parts, with the one it's in marked. */
const Links = ({ className }: { className: string }) =>
	LINKS.map(([url, name]) => {
		const inside = location.pathname.startsWith(url);
		return (
			<a
				key={url}
				href={url}
				aria-current={
					location.pathname === url ? "page" : inside ? "true" : undefined
				}
				className={`fw:500 td:none tp:c tdu:150 h:c:white ${FOCUS} ${className} ${inside ? "c:white" : "c:hint"}`}
			>
				{name}
			</a>
		);
	});

/** The same links on a phone, over the whole page. */
function Menu() {
	return (
		<Dialog.Root>
			<Dialog.Trigger aria-label="Menu" className={`${SQUARE} @md:d:none`}>
				<IconMenu2 aria-hidden="true" size={20} />
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Popup className="p:f i:0 zi:60 d:f fd:c g:3 bg:paper c:label os:none tp:o tdu:200 opening:o:0 closing:o:0 @prm:tp:none @md:d:none">
					<div className="d:f ai:c jc:sb h:16 px:5">
						<Dialog.Title className="d:f m:0">
							<Mark />
						</Dialog.Title>
						<Dialog.Close aria-label="Close" className={SQUARE}>
							<IconX aria-hidden="true" size={20} />
						</Dialog.Close>
					</div>
					<nav aria-label="Main" className="d:f fd:c ai:fs px:5">
						<Links className="py:3 fs:3xl" />
					</nav>
				</Dialog.Popup>
			</Dialog.Portal>
		</Dialog.Root>
	);
}

/** Every page's header, over the page. */
export function Header() {
	const scrolled = useScrolled();
	return (
		<header
			data-head
			data-scrolled={scrolled ? "" : undefined}
			className="p:f t:0 l:0 r:0 zi:50 d:f ai:c g:3 h:16 max-w:296 mx:auto px:5 @md:g:4 @md:h:18 @md:px:8"
		>
			<a
				href="/"
				className="d:f mr:auto c:label td:none fv:os:s fv:ow:2 fv:oo:4 fv:oc:focus @md:mr:5"
			>
				<Mark />
			</a>
			<nav aria-label="Main" className="d:none fg:1 g:1 @md:d:f">
				<Links className="px:3 py:2 fs:sm" />
			</nav>
			<Search />
			<Add small />
			<Menu />
		</header>
	);
}
