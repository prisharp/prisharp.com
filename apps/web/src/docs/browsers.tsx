import { firefoxZip } from "virtual:catalog";
import { EDGE_STORE, STORE } from "@/links";
import { Code, Part, Text } from "./layout";

export function Browsers() {
	return (
		<div>
			<Part title="Chrome and Chromium">
				<Text>
					Chrome, Edge, Opera, Brave, Dia and Helium. Updates come by
					themselves.
				</Text>
				<div className="d:f fw:w g:2 mt:1">
					<a href={STORE} data-button="small">
						Chrome Web Store
					</a>
					<a href={EDGE_STORE} data-button="small quiet">
						Edge Add-ons
					</a>
				</div>
			</Part>
			<Part title="Firefox 140 and later">
				<Text>From a .zip for now. Firefox Add-ons is coming.</Text>
				<ol data-steps className="d:f fd:c g:1 m:0 pl:5 c:hint">
					<li>Download the .zip</li>
					<li>
						Open <Code>about:debugging</Code>
					</li>
					<li>Pick This Firefox, then Load Temporary Add-on</li>
					<li>Choose the .zip</li>
				</ol>
				<Text>It stays until Firefox restarts.</Text>
				<a
					href={firefoxZip}
					download
					data-button="small quiet"
					className="mt:1"
				>
					Download .zip
				</a>
			</Part>
			<Part title="Not supported">
				<Text>
					Phones and tablets, as Prisharp needs a computer. Safari, which only
					takes App Store extensions. Ladybird, which doesn't take extensions
					yet.
				</Text>
			</Part>
		</div>
	);
}
