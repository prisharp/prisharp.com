import {
	firefoxPermissions,
	hostPermissions,
	permissions,
} from "virtual:catalog";
import { Code, Part, Text } from "./layout";
import { USES } from "./uses";

export function Permissions() {
	return (
		<div>
			{permissions.map((name) => (
				<Part key={name} title={<Code>{name}</Code>}>
					<Text>
						{USES[name]}
						{!firefoxPermissions.includes(name) && " Only in Chrome."}
					</Text>
				</Part>
			))}
			<Part
				title={hostPermissions.map((name) => (
					<Code key={name}>{name}</Code>
				))}
			>
				<Text>
					Read each page as it loads, to put its count on the toolbar icon.
					Nothing is sent anywhere.
				</Text>
			</Part>
		</div>
	);
}
