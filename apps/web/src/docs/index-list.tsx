import { IconChevronRight } from "@tabler/icons-react";
import { useId, useState } from "react";
import Button from "@/components/ui/button";
import { LISTS, RECENT, slug } from "./category";
import { GROUPS, groupOf } from "./groups";
import { categoryIcon } from "./icons";

/** A list's link, with its count in grey. The one on screen is raised in the accent. */
function Entry({
	name,
	count,
	current,
	onPick,
}: {
	name: string;
	count: number;
	current: string;
	onPick?: () => void;
}) {
	const here = name === current;
	const Icon = categoryIcon(name);
	return (
		<Button
			render={<a href={`#${slug(name)}`} />}
			nativeButton={false}
			variant={here ? "secondary" : "ghost"}
			size="sm"
			shape="none"
			aria-current={here ? "true" : undefined}
			onClick={onPick}
			className={`w:100% jc:sb fw:400 td:none h:bg:raised ${here ? "c:accent" : "c:label"}`}
		>
			<span className="d:f ai:c g:2">
				<Icon aria-hidden="true" className="fs:0 w:4 h:4" />
				{name}
			</span>
			<span className="c:hint">{count}</span>
		</Button>
	);
}

/**
 * The recently added, then the categories in their groups. One group is open
 * at a time, at first the one with the category on screen, so the index stays
 * short.
 */
export function CategoryIndex({
	current,
	onPick,
}: {
	current: string;
	/** Called once a category is picked, as the phone's drawer closes on it. */
	onPick?: () => void;
}) {
	const id = useId();
	const [open, setOpen] = useState(() => groupOf(current));
	// a category reached another way, such as back or the search, opens its group
	const [last, setLast] = useState(current);
	if (current !== last) {
		setLast(current);
		setOpen(groupOf(current));
	}
	const recent = LISTS.find(([name]) => name === RECENT);
	return (
		<ul className="m:0 p:0 sst:none d:f fd:c">
			{recent && (
				// a line sets it apart from the categories
				<li className="pb:2 mb:2 bbw:1 bbc:line">
					<Entry
						name={RECENT}
						count={recent[1]}
						current={current}
						onPick={onPick}
					/>
				</li>
			)}
			{GROUPS.map(({ name, count, categories }, index) => {
				const expanded = name === open;
				const list = `${id}-${index}`;
				return (
					<li key={name}>
						<Button
							variant="ghost"
							size="sm"
							shape="none"
							aria-expanded={expanded}
							aria-controls={list}
							onClick={() => setOpen(expanded ? undefined : name)}
							className="w:100% jc:sb h:bg:raised"
						>
							<span className="d:f ai:c g:2">
								<IconChevronRight
									aria-hidden="true"
									className={`fs:0 w:4 h:4 c:hint ${expanded ? "ro:18" : ""}`}
								/>
								{name}
							</span>
							<span className="fw:400 c:hint">{count}</span>
						</Button>
						<ul
							id={list}
							hidden={!expanded}
							className={`m:0 p:0 pl:3 pb:2 sst:none fd:c ${expanded ? "d:f" : "d:none"}`}
						>
							{categories.map(([category, size]) => (
								<li key={category}>
									<Entry
										name={category}
										count={size}
										current={current}
										onPick={onPick}
									/>
								</li>
							))}
						</ul>
					</li>
				);
			})}
		</ul>
	);
}
