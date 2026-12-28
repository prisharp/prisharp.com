import { Select as Base } from "@base-ui/react/select";
import { IconCheck, IconChevronDown } from "@tabler/icons-react";
import { FOCUS, INPUT_TEXT, Scroll } from "./style";

export interface Option {
	value: string;
	label: string;
}

/** A menu to pick one from, drawn as the site's other fields. */
export default function Select({
	label,
	options,
	value,
	onChange,
}: {
	/** What it picks, for a screen reader. */
	label: string;
	options: Option[];
	value: string;
	onChange: (value: string) => void;
}) {
	return (
		<Base.Root
			items={options}
			value={value}
			onValueChange={(next) => next !== null && onChange(next)}
			// the page keeps scrolling and its scrollbar stays, so nothing shifts
			modal={false}
		>
			<Base.Trigger
				aria-label={label}
				className={`d:f ai:c jc:sb g:3 w:100% @sm:w:72 h:9 px:3 m:0 bg:field bs-o:key c:label ff:mono ${INPUT_TEXT} ta:l bw:1 bc:rim c:p us:none ${FOCUS}`}
			>
				<Base.Value className="min-w:0 o:h to:e ws:nw" />
				<Base.Icon className="d:f fs:0 c:hint">
					<IconChevronDown aria-hidden="true" className="w:4 h:4" />
				</Base.Icon>
			</Base.Trigger>
			<Base.Portal>
				<Base.Positioner
					alignItemWithTrigger={false}
					sideOffset={4}
					className="ow:0 zi:20"
				>
					<Base.Popup className="d:f fd:c w:var(--anchor-width) max-h:min(var(--available-height),24rem) o:h bg:raised bs-o:pop bw:1 bc:rim c:label ff:mono os:none tor:var(--transform-origin) tp:ot tdu:200 ttf:out-quart opening:o:0 opening:s:97 closing:o:0 closing:s:97 closing:tdu:100 closing:ttf:eo @prm:tp:none">
						<Scroll className="f:1" viewport="py:1 ob:c">
							<Base.List className="os:none">
								{options.map((option) => (
									<Base.Item
										key={option.value}
										value={option.value}
										className={({ highlighted }) =>
											`d:f ai:c jc:sb g:2 mx:1 px:2 py:1 min-h:8 ${INPUT_TEXT} c:p us:none os:none ${highlighted ? "bg:well" : ""}`
										}
									>
										<Base.ItemText className="min-w:0 ow:bw">
											{option.label}
										</Base.ItemText>
										<Base.ItemIndicator className="d:f fs:0 c:accent">
											<IconCheck aria-hidden="true" className="w:4 h:4" />
										</Base.ItemIndicator>
									</Base.Item>
								))}
							</Base.List>
						</Scroll>
					</Base.Popup>
				</Base.Positioner>
			</Base.Portal>
		</Base.Root>
	);
}
