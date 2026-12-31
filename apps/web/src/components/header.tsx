import { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { IconMenu2, IconX } from "@tabler/icons-react";
import { Add } from "./add";
import { Grown } from "./grow";
import { Mark } from "./mark";
import { Search } from "./search";

const LINKS = [
	["/technologies/", "What do we detect?"],
	["/trends/", "Trends"],
	["/stacks/", "Tech stacks"],
] as const;

const FOCUS = "fv:os:s fv:ow:1 fv:oo:0 fv:oc:focus/15 fv:bs-o:halo";
const SQUARE = `d:g pi:c w:9 h:9 p:0 bw:0 bg:transparent c:label c:p ${FOCUS}`;

/**
 * Whether the page has scrolled, so there is something under the header. The
 * home page's scene holds still for most of its height, and nothing passes.
 */
function useScrolled() {
	const [scrolled, setScrolled] = useState(false);
	useEffect(() => {
		const scene = document.querySelector<HTMLElement>("[data-scene]");
		const read = () => {
			const held = scene ? scene.offsetHeight - innerHeight : 0;
			setScrolled(scrollY > held + 24);
		};
		read();
		addEventListener("scroll", read, { passive: true });
		return () => removeEventListener("scroll", read);
	}, []);
	return scrolled;
}

/** The links to the site's parts, with the one it's in marked. */
const Links = ({
	className,
	lit,
}: {
	className: string;
	/** Each a row, with the one it's in lit. */
	lit?: boolean;
}) =>
	LINKS.map(([url, name]) => {
		const inside = location.pathname.startsWith(url);
		return (
			<a
				key={url}
				href={url}
				data-lit={lit ? "" : undefined}
				aria-current={
					location.pathname === url ? "page" : inside ? "true" : undefined
				}
				className={`fw:500 td:none tp:c tdu:150 h:c:white ${FOCUS} ${className} ${inside ? "c:white" : "c:hint"}`}
			>
				{name}
			</a>
		);
	});

/** The same links on a phone, in a panel over the page. */
function Menu() {
	return (
		<Dialog.Root>
			<Dialog.Trigger
				aria-label="Menu"
				className={`${SQUARE} br:md @md:d:none`}
			>
				<IconMenu2 aria-hidden="true" size={20} />
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Backdrop className="p:f i:0 zi:60 bg:paper/50 tp:o tdu:200 opening:o:0 closing:o:0 @prm:tp:none @md:d:none" />
				<Dialog.Popup
					data-grow="menu"
					data-menu
					className="p:f t:2 l:2 r:2 zi:60 c:label os:none @md:d:none"
				>
					<Grown className="d:f fd:c g:1 px:2 pb:2">
						<div data-stays className="d:f ai:c jc:sb h:12 px:1">
							<Dialog.Title className="d:f m:0">
								<Mark />
							</Dialog.Title>
							<Dialog.Close aria-label="Close" className={`${SQUARE} br:md`}>
								<IconX aria-hidden="true" size={20} data-turns />
							</Dialog.Close>
						</div>
						<nav aria-label="Main" data-rise className="d:f fd:c">
							<Links lit className="py:3 px:3 br:xxl fs:xxl" />
						</nav>
					</Grown>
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
				className="d:f mr:auto c:label td:none br:sm fv:os:s fv:ow:1 fv:oo:4 fv:oc:focus/45 @md:mr:5"
			>
				<Mark />
			</a>
			<nav aria-label="Main" className="d:none fg:1 g:1 @md:d:f">
				<Links className="px:3 py:2 br:md fs:sm" />
			</nav>
			<Search />
			<Add small />
			<Menu />
		</header>
	);
}
