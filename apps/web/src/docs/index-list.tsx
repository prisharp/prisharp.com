import { Accordion } from "@base-ui/react/accordion";
import {
	IconChevronRight,
	IconClockPlus,
	type Icon,
} from "@tabler/icons-react";
import { useState } from "react";
import Button from "@/components/ui/button";
import { LISTS, RECENT, slug } from "./category";
import { GROUPS, groupOf } from "./groups";
import { GROUP_ICONS } from "./icons";

/** A count in grey, with room after it for a group's chevron, so all line up. */
function Count({ count, open }: { count: number; open?: boolean }) {
	return (
		<span className="d:f ai:c g:1 fw:400 c:hint">
			{count}
			{open === undefined ? (
				<span className="w:3" />
			) : (
				<IconChevronRight
					aria-hidden="true"
					className={`fs:0 w:3 h:3 tp:t tdu:200 ttf:out-quart @prm:tp:none ${open ? "ro:18" : ""}`}
				/>
			)}
		</span>
	);
}

/** A list's link. The one on screen has a surface. */
function Entry({
	icon: Icon,
	name,
	count,
	current,
	onPick,
}: {
	/** Only for what is in no group: a group's icon stands for its categories. */
	icon?: Icon;
	name: string;
	count: number;
	current: string;
	onPick?: () => void;
}) {
	const here = name === current;
	return (
		<Button
			render={<a href={`#${slug(name)}`} />}
			nativeButton={false}
			variant="ghost"
			size="sm"
			aria-current={here ? "true" : undefined}
			onClick={onPick}
			className={`w:100% jc:sb px:3 ta:l fw:400 td:none h:bg:transparent h:c:white ${here ? "bg:well h:bg:well c:white" : "c:hint"}`}
		>
			<span className="d:f ai:c g:2">
				{Icon && <Icon aria-hidden="true" className="fs:0 w:4 h:4" />}
				{name}
			</span>
			<Count count={count} />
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
	const [open, setOpen] = useState<string | undefined>(() => groupOf(current));
	// a category reached another way, such as back or the search, opens its group
	const [last, setLast] = useState(current);
	if (current !== last) {
		setLast(current);
		setOpen(groupOf(current));
	}
	const recent = LISTS.find(([name]) => name === RECENT);
	return (
		<>
			{recent && (
				// a line sets it apart from the categories
				<div className="pb:2 mb:2 bbw:1 bbc:line">
					<Entry
						icon={IconClockPlus}
						name={RECENT}
						count={recent[1]}
						current={current}
						onPick={onPick}
					/>
				</div>
			)}
			<Accordion.Root
				value={open ? [open] : []}
				onValueChange={([name]) => setOpen(name)}
				className="d:f fd:c"
			>
				{GROUPS.map(({ name, count, categories }) => {
					const Icon = GROUP_ICONS[name];
					return (
						<Accordion.Item key={name} value={name}>
							<Accordion.Header className="m:0 fs:xs">
								<Accordion.Trigger
									render={
										<Button
											variant="ghost"
											size="sm"
											// the one with the category on screen, open or not
											className={`w:100% jc:sb px:3 ta:l h:bg:transparent h:c:white ${name === groupOf(current) ? "c:white" : "c:hint"}`}
										/>
									}
								>
									<span className="d:f ai:c g:2">
										<Icon aria-hidden="true" className="fs:0 w:4 h:4" />
										{name}
									</span>
									<Count count={count} open={name === open} />
								</Accordion.Trigger>
							</Accordion.Header>
							<Accordion.Panel className="o:h h:var(--accordion-panel-height) tp:h tdu:200 ttf:out-quart opening:h:0 closing:h:0 @prm:tp:none">
								<ul className="m:0 p:0 pl:3 pb:2 sst:none d:f fd:c">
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
							</Accordion.Panel>
						</Accordion.Item>
					);
				})}
			</Accordion.Root>
		</>
	);
}
