import { useEffect, useState } from "react";
import { Add } from "./add";
import { Mark } from "./mark";

const PARTS = [
	{ id: "evidence", name: "Evidence" },
	{ id: "wall", name: "Technologies" },
	{ id: "trends", name: "Trends" },
];

/** The part of the page at the middle of the screen, and whether it scrolled. */
function useScrolled() {
	const [state, setState] = useState({ part: "", scrolled: false });
	useEffect(() => {
		const read = () => {
			const past = [...PARTS.map(({ id }) => id), "end"].filter((id) => {
				const top = document.getElementById(id)?.getBoundingClientRect().top;
				return top !== undefined && top < innerHeight / 2;
			});
			const part = past.at(-1) ?? "";
			const scrolled = scrollY > 24;
			setState((old) =>
				old.part === part && old.scrolled === scrolled
					? old
					: { part, scrolled },
			);
		};
		read();
		addEventListener("scroll", read, { passive: true });
		return () => removeEventListener("scroll", read);
	}, []);
	return state;
}

/** The home page's header: over the page, with links to its parts. */
export function Head() {
	const { part, scrolled } = useScrolled();
	return (
		<header
			data-head
			data-scrolled={scrolled ? "" : undefined}
			className="p:f t:0 l:0 r:0 zi:50 d:f ai:c jc:sb g:9 h:16 max-w:296 mx:auto px:5 @md:h:18 @md:px:8"
		>
			<a
				href="/"
				className="d:f c:label td:none fv:os:s fv:ow:2 fv:oo:4 fv:oc:focus"
			>
				<Mark />
			</a>
			<nav aria-label="On this page" className="d:none fg:1 g:2 @md:d:f">
				{PARTS.map(({ id, name }) => (
					<a
						key={id}
						href={`#${id}`}
						aria-current={part === id ? "true" : undefined}
						className={`px:3 py:2 fs:sm fw:500 td:none tp:c tdu:150 h:c:white fv:os:s fv:ow:2 fv:oc:focus ${part === id ? "c:white" : "c:hint"}`}
					>
						{name}
					</a>
				))}
			</nav>
			<Add small />
		</header>
	);
}
