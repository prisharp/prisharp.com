import { Fragment, StrictMode, useMemo, useRef, useState } from "react";
import { crawl, logos } from "virtual:catalog/stacks";
import { Compare, More, NOTE, SOME, useNarrow } from "@/components/compare";
import { Logo } from "@/components/logo";
import { Inner } from "@/components/page";
import {
	Heading,
	LINK,
	Opening,
	PART,
	STRONG,
	TEXT,
	TITLE,
} from "@/components/section";
import Select from "@/components/ui/select";
import { isCalm } from "@/math";
import { mount } from "@/mount";
import { day, number, partsOf } from "@/technologies/words";
import { Row, ROW } from "./row";
import { PARTS, type Stack, stackOf, stacksWith } from "./stacks";
import "../styles.css";

const VISITED = day(crawl.sites.to);

/** A stack as its logos, with its names for whoever can't see them. */
function Name({ stack }: { stack: Stack }) {
	return (
		<h2
			aria-label={stack.tools.map((tech) => tech.name).join(" + ")}
			className={`${TITLE} d:f ai:c g:3`}
		>
			{stack.tools.map((tech, index) => (
				<Fragment key={tech.id}>
					{index > 0 && (
						<span aria-hidden="true" className="fs:xl fw:400 c:hint">
							+
						</span>
					)}
					<span data-key title={tech.name} className="fs:0">
						<Logo
							name={tech.icon}
							label={tech.name}
							className="w:calc(55%) h:calc(55%)"
						/>
					</span>
				</Fragment>
			))}
		</h2>
	);
}

/** Sites in a sentence, each a link to its home page. */
const Sites = ({ names }: { names: string[] }) =>
	partsOf(names).map(({ type, value }) =>
		type === "element" ? (
			<a
				key={value}
				href={`https://${value}`}
				target="_blank"
				rel="noreferrer"
				className={LINK}
			>
				{value}
			</a>
		) : (
			value
		),
	);

function Stacks() {
	const [picked, setPicked] = useState(() => stackOf(location.hash));
	const [part, setPart] = useState("");
	const [all, setAll] = useState(false);
	const narrow = useNarrow();
	const top = useRef<HTMLDivElement>(null);
	const list = stacksWith(part);
	const shown = all || !narrow ? list : list.slice(0, SOME);
	const lines = useMemo(
		() => picked.tools.toSorted((a, b) => b.top - a.top),
		[picked],
	);
	return (
		<Inner logos={logos}>
			<Opening title="Popular stacks">
				The technologies popular sites use together. Pick a stack to see its
				parts side by side, and some of the sites that use it.
			</Opening>
			<section aria-label="Stacks">
				<div ref={top} data-anchor-top className="d:f ai:c jc:sb g:4 pb:5">
					<Name stack={picked} />
					<Select
						label="Technology"
						options={[
							{ value: "", label: "Any technology" },
							...PARTS.map(({ id, name }) => ({
								value: id,
								label: name,
							})),
						]}
						value={part}
						onChange={(id) => {
							setPart(id);
							setAll(false);
							setPicked(stacksWith(id)[0]);
						}}
						className="min-w:0 max-w:44 @md:max-w:100%"
					/>
				</div>
				<Compare
					lines={lines}
					note={
						<>
							{NOTE}
							{picked.sites.length > 0 && (
								<>
									{" "}
									The whole stack is on sites such as{" "}
									<Sites names={picked.sites.slice(0, 6)} />.
								</>
							)}
						</>
					}
				>
					<ul key={part} data-stacks className="m:0 p:0 sst:none">
						{shown.map((stack) => (
							<li
								key={stack.key}
								data-lit
								data-on={stack === picked ? "" : undefined}
							>
								<button
									type="button"
									aria-pressed={stack === picked}
									onClick={() => {
										setPicked(stack);
										// on a phone the graph is above the list
										if (narrow)
											top.current?.scrollIntoView({
												behavior: isCalm() ? "auto" : "smooth",
											});
									}}
									className={ROW}
								>
									<Row tools={stack.tools} count={stack.count} />
								</button>
							</li>
						))}
					</ul>
					{shown.length < list.length && (
						<More onClick={() => setAll(true)}>
							Show all {list.length} stacks
						</More>
					)}
				</Compare>
			</section>
			<section className={PART}>
				<Heading>How the stacks were counted</Heading>
				<div className="d:g g:4 mt:5 @md:gtc:2 @md:g:12">
					<p className={TEXT}>
						From the home pages of{" "}
						<b className={STRONG}>{number(crawl.sites.opened)} popular sites</b>
						, visited on {VISITED}, of the top 10,000 of the{" "}
						<a href={crawl.url} className={LINK}>
							Tranco list
						</a>
						, a public ranking. A stack here is two or three technologies: what
						a site is built on, such as Next.js or WordPress, and what goes with
						it.
					</p>
					<p className={TEXT}>
						Each is on at least 20 sites, and any two in it show up together at
						least twice as often as by chance. What always comes along, such as
						React with Next.js, is left out. Sites with nearly the same
						technologies, such as one company’s for each country, count as one.
						Only sites that Prisharp already names on a technology’s page are
						shown.
					</p>
				</div>
			</section>
		</Inner>
	);
}

export const page = mount(
	<StrictMode>
		<Stacks />
	</StrictMode>,
);
