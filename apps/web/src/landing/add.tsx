import {
	createContext,
	type ReactNode,
	useContext,
	useEffect,
	useState,
} from "react";
import {
	firefoxPermissions,
	firefoxZip,
	permissions,
	zip,
} from "virtual:catalog";
import { Button as Press } from "@base-ui/react/button";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { IconArrowRight } from "@tabler/icons-react";
import Dialog from "@/components/ui/dialog";
import { BROWSER, EDGE, FIREFOX, UNSUPPORTED } from "@/browser";
import { EDGE_STORE, STORE } from "@/links";

/** This browser's zip: the Firefox build in Firefox, the Chromium one elsewhere. */
const ZIP = FIREFOX ? firefoxZip : zip;

/** Saves the zip, as its link would. */
function download() {
	const link = document.createElement("a");
	link.href = ZIP;
	link.download = "";
	link.click();
}

/**
 * The page's own wrapper, for popups to render in, so they take its font and
 * colors rather than the body's.
 */
function usePage() {
	const [page, setPage] = useState<HTMLElement | null>(null);
	useEffect(
		() => setPage(document.querySelector<HTMLElement>("[data-page]")),
		[],
	);
	return page;
}

/** Where to get it from: the store, the released version, or the dev zip. */
type Source = "store" | "zip";

type Option = {
	value: Source;
	key: string;
	/** green for the release, red for the dev build, grey while unavailable */
	dot: string;
	text: ReactNode;
	disabled?: boolean;
};

const OPTIONS: Option[] = [
	FIREFOX
		? {
				value: "store",
				key: "Release",
				dot: "bg:hint",
				text: "Firefox Add-ons · soon",
				disabled: true,
			}
		: {
				value: "store",
				key: "Release",
				dot: "bg:green",
				text: EDGE ? "Edge Add-ons" : "Chrome Web Store",
			},
	{
		value: "zip",
		key: "Dev",
		dot: "bg:red",
		text: ZIP.slice(1),
	},
];

const PERMISSIONS = (FIREFOX ? firefoxPermissions : permissions).join(", ");

// a row of the sheet: a radio if it has one, the key, then the value
const ROW = "d:f ai:c g:3 px:5 py:3 btw:1 bc:line fs:sm";
// the key's column, beside a radio
const KEY = "w:20 fs:0 c:hint";
// the same column in a row with no radio: its key starts where the radios do,
// and its value where theirs do
const WIDE_KEY = "w:28 fs:0 c:hint";

// a square radio, as in the popup's settings: a white key, lit in the accent
// with a white dot when picked
const RADIO =
	"p:r d:b fs:0 w:5 h:5 bw:1 c:i tp:a tdu:200 @prm:tp:none fv:os:s fv:ow:2 fv:oo:2 fv:oc:focus";
const LIT = "bg:fill bi-lg:b bc:fill-edge bs-o:lit";
const DOT =
	"p:a t:calc(0.375rem-1px) l:calc(0.375rem-1px) w:2 h:2 bg:white pe:none tp:a tdu:200 ttf:out-back @prm:tp:none";

/**
 * Where to get Prisharp for this browser, as a short sheet: its store, the
 * released version, or the zip built from main, unreleased. Firefox has no
 * store listing yet, so there the zip is the only choice.
 */
function GetDialog({
	open,
	onOpenChange,
}: {
	open: boolean;
	onOpenChange: (open: boolean) => void;
}) {
	const page = usePage();
	const [source, setSource] = useState<Source>(FIREFOX ? "zip" : "store");
	if (!page) return null;

	return (
		<Dialog
			container={page}
			open={open}
			onOpenChange={onOpenChange}
			shape="none"
			title={`Add Prisharp to ${BROWSER}`}
			cancelLabel="Cancel"
			confirmLabel="Continue"
			onConfirm={() => {
				if (source === "zip") download();
				else location.href = EDGE ? EDGE_STORE : STORE;
			}}
		>
			{/* rows run edge to edge, between rules */}
			<div className="d:f fd:c mx:-5 mt:1 bbw:1 bc:line">
				<RadioGroup
					aria-label="Version"
					value={source}
					onValueChange={(next) => setSource(next as Source)}
					className="d:f fd:c"
				>
					{OPTIONS.map((option) => (
						<label
							key={option.value}
							className={`${ROW} ${option.disabled ? "o:50" : "c:p"} ${
								source === option.value ? "bg:well" : "h:bg:well/50"
							}`}
						>
							<Radio.Root
								value={option.value}
								disabled={option.disabled}
								className={({ checked }) =>
									`${RADIO} ${checked ? LIT : "bc:rim bg:raised bs-o:key"}`
								}
							>
								<Radio.Indicator
									keepMounted
									className={({ checked }) =>
										`${DOT} ${checked ? "" : "o:0 s:0"}`
									}
								/>
							</Radio.Root>
							<span className={KEY}>{option.key}</span>
							<span className="d:f ai:c g:2 c:label min-w:0">
								<span
									aria-hidden="true"
									className={`d:ib w:2 h:2 fs:0 ${option.dot}`}
								/>
								<span className="to:e ws:nw o:h">{option.text}</span>
							</span>
						</label>
					))}
				</RadioGroup>
				<div className={ROW}>
					<span className={WIDE_KEY}>Permissions</span>
					<span className="min-w:0 c:label">{PERMISSIONS}</span>
				</div>
			</div>
		</Dialog>
	);
}

const Open = createContext(() => {});

/** The window that says where to get Prisharp, for every `Add` inside. */
export function AddProvider({ children }: { children: ReactNode }) {
	const [open, setOpen] = useState(false);
	return (
		<Open value={() => setOpen(true)}>
			{children}
			<GetDialog open={open} onOpenChange={setOpen} />
		</Open>
	);
}

/** Opens that window. There's none where Prisharp can't be added. */
export function Add({ small = false }: { small?: boolean }) {
	const open = useContext(Open);
	if (UNSUPPORTED) return null;
	return (
		<Press data-button={small ? "small" : ""} onClick={open}>
			Add to {BROWSER}
			{!small && (
				<IconArrowRight aria-hidden="true" size={17} stroke={1.75} data-arrow />
			)}
		</Press>
	);
}
