import { createContext, useContext } from "react";

/**
 * The logo files a page can draw, by file name. None until they are here, on a
 * page that loads them after its text.
 */
export const LogosContext = createContext<Record<string, string>>({});

/**
 * A technology's logo, in its version for a dark page when it has one. Its room
 * is kept until it's here, and one with no logo gets its first letter.
 */
export function Logo({
	name,
	label,
	className,
	lazy = false,
}: {
	/** The logo's file name. */
	name: string;
	/** What it stands for, for the letter. */
	label?: string;
	className: string;
	/** Loaded only near the screen, as in a long list. */
	lazy?: boolean;
}) {
	const files = useContext(LogosContext);
	const src = files[`${name}-dark`] ?? files[name];
	if (!src && label && Object.keys(files).length > 0) {
		return (
			<span
				aria-hidden="true"
				className={`d:f ai:c jc:c fs:0 br:sm bg:well c:hint fs:sm fw:500 ${className}`}
			>
				{label[0]}
			</span>
		);
	}
	return (
		<img
			src={src}
			alt=""
			loading={lazy ? "lazy" : undefined}
			draggable={false}
			data-logo
			className={`d:b fs:0 ${src ? "" : "o:0"} ${className}`}
		/>
	);
}
