import { Select as Base } from "@base-ui/react/select";
import { IconCheck, IconChevronDown } from "@tabler/icons-react";
import { Scroll } from "./style";

export interface Option {
	value: string;
	label: string;
	/** What its row lights up in; the site's own when left out. */
	color?: string;
}

/** A menu to pick one from, on a surface of its own. */
export default function Select({
	label,
	options,
	value,
	onChange,
	className = "",
}: {
	/** What it picks, for a screen reader. */
	label: string;
	options: Option[];
	value: string;
	onChange: (value: string) => void;
	/** Its width. */
	className?: string;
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
				data-button="small quiet"
				className={`jc:sb ta:l ${className}`}
			>
				<Base.Value className="min-w:0 o:h to:e ws:nw" />
				<Base.Icon className="d:f fs:0 c:hint">
					<IconChevronDown aria-hidden="true" className="w:4 h:4" />
				</Base.Icon>
			</Base.Trigger>
			<Base.Portal>
				<Base.Positioner
					alignItemWithTrigger={false}
					sideOffset={6}
					align="end"
					className="ow:0 zi:20"
				>
					<Base.Popup
						data-glass
						className="d:f fd:c w:max(16rem,var(--anchor-width)) max-w:calc(100vw-2rem) max-h:min(var(--available-height),22rem) o:h br:xxl c:label ff:sans os:none tor:var(--transform-origin) tp:ot tdu:200 ttf:out-quart opening:o:0 opening:s:97 closing:o:0 closing:s:97 closing:tdu:100 closing:ttf:eo @prm:tp:none">
						<Scroll className="f:1" viewport="p:1 ob:c">
							<Base.List className="os:none">
								{options.map((option) => (
									<Base.Item
										key={option.value}
										value={option.value}
										data-lit
										style={{ "--color": option.color } as React.CSSProperties}
										className={({ highlighted }) =>
											`d:f ai:c jc:sb g:2 px:3 py:2 br:xl fs:md c:p us:none os:none ${highlighted ? "c:white" : "c:soft"}`
										}
									>
										<Base.ItemText className="min-w:0 ow:bw">
											{option.label}
										</Base.ItemText>
										<Base.ItemIndicator className="d:f fs:0 c:label">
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
