import {
	type ComponentProps,
	type RefObject,
	useEffect,
	useRef,
	useState,
} from "react";

/** Whether an element has been on screen yet. */
export function useSeen(ref: RefObject<HTMLElement | null>) {
	const [seen, setSeen] = useState(false);
	useEffect(() => {
		const watch = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				setSeen(true);
				watch.disconnect();
			},
			{ threshold: 0.12 },
		);
		if (ref.current) watch.observe(ref.current);
		return () => watch.disconnect();
	}, [ref]);
	return seen;
}

/** Sharpens into place the first time it's on screen. */
export function Reveal(props: ComponentProps<"div">) {
	const box = useRef<HTMLDivElement>(null);
	const seen = useSeen(box);
	return (
		<div ref={box} data-reveal data-in={seen ? "" : undefined} {...props} />
	);
}
