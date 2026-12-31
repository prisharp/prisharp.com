import type { Trend } from "virtual:catalog/trends";
import { Logo } from "@/components/logo";
import { percent, sitesOf } from "@/technologies/words";

/** What is used together, on how many sites, and how much of the first one's that is. */
export function Row({ tools, count }: { tools: Trend[]; count: number }) {
	return (
		<>
			<span className="d:f fw:w cg:6 rg:2 fg:1 min-w:0">
				{tools.map((tech) => (
					<span key={tech.id} className="d:if ai:c g:3 fw:500">
						<Logo name={tech.icon} label={tech.name} lazy className="w:5 h:5" />
						{tech.name}
					</span>
				))}
			</span>
			<span className="fs:0 ta:r fvn:tn c:label">
				{sitesOf(count)}
				<span data-part className="d:b fs:sm c:hint">
					{percent(count, tools[0].top)} of {tools[0].name}
				</span>
			</span>
		</>
	);
}

/** A row's look, as a link or a button. */
export const ROW =
	"d:f ai:c g:4 w:100% py:3 px:0 bw:0 bg:transparent ff:sans fs:md lh:5 ta:l c:soft td:none c:p h:c:white fv:os:s fv:ow:2 fv:oo:-2 fv:oc:focus @md:px:4 br:xxl";

/** How far a color is from gray. */
const strength = (color: string) => {
	const parts = [1, 3, 5].map((at) => parseInt(color.slice(at, at + 2), 16));
	return Math.max(...parts) - Math.min(...parts);
};

/** What a stack's row lights up in: the strongest color among its parts. */
export const lightOf = (tools: { color: string }[]) =>
	tools.reduce((best, { color }) =>
		strength(color) > strength(best.color) ? { color } : best,
	).color;
