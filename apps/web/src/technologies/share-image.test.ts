import { expect, test } from "vite-plus/test";
import { pages } from "virtual:catalog/pages";
import { fitted } from "../../scripts/share-image";

test("every name fits the picture its page is shared with", () => {
	for (const { name } of pages) {
		const { lines, size } = fitted(name);
		expect(lines.join(" ")).toBe(name);
		expect(size, name).toBeGreaterThanOrEqual(64);
	}
});

test("a short name is on one line, as large as it gets", () => {
	expect(fitted("Vite")).toEqual({ lines: ["Vite"], size: 124 });
});

test("a long one is on two lines, near the same length", () => {
	expect(fitted("Adobe Experience Platform Web SDK").lines).toEqual([
		"Adobe Experience",
		"Platform Web SDK",
	]);
});
