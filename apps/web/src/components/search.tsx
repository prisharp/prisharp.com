import { Autocomplete } from "@base-ui/react/autocomplete";
import { Dialog } from "@base-ui/react/dialog";
import { IconSearch } from "@tabler/icons-react";
import { useHotkey } from "@tanstack/react-hotkeys";
import { useEffect, useMemo, useRef, useState } from "react";
import { count } from "virtual:catalog";
import { Grown, growsFrom } from "./grow";
import { predict } from "./predict";
import { Logo, LogosContext } from "./logo";
import type { Item } from "./search-items";

// what it finds carries every technology, so it loads only once it's near
const load = () => import("./search-items");
type Found = Awaited<ReturnType<typeof load>>;

/** How many it shows. */
const MOST = 8;

/** ⌘ on a Mac, Ctrl elsewhere, as the button shows the shortcut. */
const MAC =
	typeof navigator !== "undefined" &&
	/Mac|iPhone|iPad/.test(navigator.platform);

const SIZE = "w:5 h:5";

/** What it finds, each with its logo or its icon. */
function Results({ found, shown }: { found: Found; shown: Item[] }) {
	const [logos, setLogos] = useState<Record<string, string>>({});
	const wanted = shown
		.flatMap(({ mark }) => ("logo" in mark ? [mark.category] : []))
		.join("|");
	useEffect(() => {
		let current = true;
		const categories = [...new Set(wanted.split("|"))].filter(Boolean);
		void Promise.all(categories.map(found.logosOf)).then(
			(files) => current && setLogos((old) => Object.assign({}, old, ...files)),
		);
		return () => {
			current = false;
		};
	}, [wanted, found]);
	return (
		<LogosContext value={logos}>
			<Autocomplete.List
				data-rise
				className="d:f fd:c g:calc(2px) pt:2 os:none"
			>
				{(item: Item) => (
					<Autocomplete.Item
						key={`${item.kind} ${item.name}`}
						value={item}
						onClick={() => {
							location.href = item.url;
						}}
						data-lit
						className={({ highlighted }) =>
							`d:f ai:c g:4 py:3 px:4 br:xxl fw:500 c:p us:none os:none @sm:px:5 ${highlighted ? "c:white" : "c:soft"}`
						}
					>
						{"icon" in item.mark ? (
							<item.mark.icon aria-hidden="true" className={`fs:0 ${SIZE}`} />
						) : (
							<Logo name={item.mark.logo} label={item.name} className={SIZE} />
						)}
						<span className="min-w:0 ow:bw">{item.name}</span>
						<span className="ml:auto fs:0 fs:sm fw:400 c:quiet">
							{item.kind}
						</span>
					</Autocomplete.Item>
				)}
			</Autocomplete.List>
		</LogosContext>
	);
}

/**
 * The site's search, in a window that ⌘K (Ctrl+K off a Mac) or its button in
 * the header opens: technologies, categories and the site's pages, by name.
 */
export function Search() {
	const [found, setFound] = useState<Found>();
	const [open, setOpen] = useState(false);
	const [value, setValue] = useState("");
	const button = useRef<HTMLButtonElement>(null);
	const grows = useMemo(() => growsFrom(() => button.current), []);

	const near = () => void load().then(setFound);
	const change = (next: boolean) => {
		if (next) {
			near();
			setValue("");
		}
		setOpen(next);
	};
	const shown = useMemo(() => {
		if (!found) return [];
		if (value.trim() === "") return found.items.slice(0, MOST);
		return predict(found.items, value)
			.slice(0, MOST)
			.map(({ tech }) => tech);
	}, [found, value]);

	useHotkey(
		"Mod+K",
		() => {
			// another window over the page keeps the focus to itself
			if (!open && document.querySelector("[role=dialog][data-open]")) return;
			change(!open);
		},
		{ ignoreInputs: false },
	);

	return (
		<Dialog.Root open={open} onOpenChange={change}>
			<Dialog.Trigger
				ref={button}
				data-becomes
				aria-label="Search"
				aria-keyshortcuts={MAC ? "Meta+K" : "Control+K"}
				onPointerEnter={near}
				data-button="small quiet"
			>
				<IconSearch aria-hidden="true" size={16} />
				<span className="d:none @lg:d:i">Search</span>
				<kbd
					aria-hidden="true"
					className="d:none ff:sans fs:xs fw:500 c:quiet @lg:d:i @pc:d:none"
				>
					{MAC ? "⌘K" : "Ctrl K"}
				</kbd>
			</Dialog.Trigger>
			<Dialog.Portal>
				<Dialog.Backdrop className="p:f i:0 zi:60 bg:paper/50 tp:o tdu:200 opening:o:0 closing:o:0 @prm:tp:none" />
				<Dialog.Viewport className="p:f i:0 zi:60 d:f ai:fs jc:c px:3 pt:18 pb:3 @md:pt:calc(12vh)">
					<Dialog.Popup
						ref={grows}
						data-grow
						className="p:r d:f fd:c w:100% max-w:160 max-h:100% c:label os:none"
					>
						<Grown className="d:f fd:c min-h:0 p:2">
							<Dialog.Title className="p:a w:calc(1px) h:calc(1px) m:0 o:h ws:nw">
								Search
							</Dialog.Title>
							<Autocomplete.Root
								inline
								open
								items={shown}
								filter={null}
								autoHighlight="always"
								keepHighlight
								value={value}
								onValueChange={(next, { reason }) => {
									// picking one opens it, and the field stays as typed
									if (reason !== "item-press") setValue(next);
								}}
								itemToStringValue={(item: Item) => item.name}
							>
								<div
									data-glass="field"
									className="d:f ai:c g:3 fs:0 px:4 br:xxl fw:ow:2 fw:os:s fw:oc:rim @sm:px:5"
								>
									<IconSearch
										aria-hidden="true"
										className="fs:0 w:5 h:5 c:quiet"
									/>
									<Autocomplete.Input
										aria-label="Search"
										placeholder={`Search ${count.toLocaleString("en")} technologies`}
										enterKeyHint="go"
										spellCheck={false}
										className="fg:1 min-w:0 h:14 p:0 bw:0 bg:transparent ff:sans fs:lg fw:500 c:label os:none p::c:quiet"
									/>
									<Dialog.Close className="p:0 bw:0 br:md bg:transparent ff:sans fs:sm fw:500 c:hint c:p h:c:white fv:os:s fv:ow:1 fv:oo:2 fv:oc:focus/45">
										Close
									</Dialog.Close>
								</div>
								<div data-thin className="min-h:0 oy:auto ob:c">
									<Autocomplete.Empty>
										<p className="m:0 py:4 px:5 c:hint">
											{found
												? "Nothing by that name. Prisharp may not detect it yet."
												: "Loading technologies…"}
										</p>
									</Autocomplete.Empty>
									{found && <Results found={found} shown={shown} />}
								</div>
							</Autocomplete.Root>
						</Grown>
					</Dialog.Popup>
				</Dialog.Viewport>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
