import { Select as Base } from "@base-ui/react/select";
import { IconCheck, IconChevronDown } from "@tabler/icons-react";
import { useState } from "react";
import { Grown } from "@/components/grow";
import { Scroll } from "./style";

export interface Option {
	value: string;
	label: string;
}

/** A menu to pick one from, which its button grows into. */
export default function Select({
	label,
	options,
	value,
	onChange,
	className = "",
}: {
	/** What it picks, for a screen reader, and over the list once it opens. */
	label: string;
	options: Option[];
	value: string;
	onChange: (value: string) => void;
	/** Its width. */
	className?: string;
}) {
	const [open, setOpen] = useState(false);
	return (
		<Base.Root
			open={open}
			onOpenChange={setOpen}
			items={options}
			value={value}
			onValueChange={(next) => next !== null && onChange(next)}
			// the page keeps scrolling and its scrollbar stays, so nothing shifts
			modal={false}
		>
			<Base.Trigger
				aria-label={label}
				data-button="small quiet"
				data-becomes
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
					sideOffset={({ anchor }) => -anchor.height}
					align="end"
					// clear of the header when it opens upwards
					collisionPadding={{ top: 80, right: 8, bottom: 8, left: 8 }}
					className="ow:0 zi:20"
				>
					<Base.Popup
						data-grow="select"
						className="p:r d:f fd:c w:max(16rem,var(--anchor-width)) max-w:calc(100vw-2rem) max-h:min(var(--available-height),24rem) c:label ff:sans os:none"
					>
						<Grown className="d:f fd:c min-h:0">
						{/* the button, still where it was: another press closes it */}
						<div
							data-stays
							aria-hidden="true"
							onClick={() => setOpen(false)}
							className="d:f ai:c jc:sb g:2 fs:0 h:var(--anchor-height) pl:calc(var(--edge-left)+0.875rem) pr:calc(0.875rem) fs:sm fw:500 c:p us:none"
						>
							<span data-rolls className="min-w:0">
								<span className="o:h to:e ws:nw">
									{options.find((option) => option.value === value)?.label}
								</span>
								<span className="ws:nw c:hint">{label}</span>
							</span>
							<IconChevronDown
								data-turns="over"
								className="fs:0 w:4 h:4 c:hint"
							/>
						</div>
						<Scroll className="f:1" viewport="px:1 pb:1 ob:c">
							<Base.List data-rise className="os:none">
								{options.map((option) => (
									<Base.Item
										key={option.value}
										value={option.value}
										data-lit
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
						</Grown>
					</Base.Popup>
				</Base.Positioner>
			</Base.Portal>
		</Base.Root>
	);
}
