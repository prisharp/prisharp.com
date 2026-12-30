import { pages } from "virtual:catalog/pages";
import { icons } from "extension/icons";
import { expect, it } from "vite-plus/test";
import {
	APART,
	apart,
	contrast,
	distance,
	LEAST_CONTRAST,
	PAPER,
	parts,
	seen,
} from "./colors";
import logos from "./colors.json";

it("has the colors of every logo", () => {
	expect(
		Object.keys(logos)
			.filter((id) => !id.endsWith("-dark"))
			.sort(),
	).toEqual(Object.keys(icons).sort());
});

it("keeps a logo's own color where it can be seen", () => {
	expect(seen("#61dafb")).toBe("#61dafb");
	expect(seen("#ffffff")).toBe("#ffffff");
	// black can't be seen on the dark page
	expect(seen("#000000")).not.toBe("#000000");
});

it("shows every technology in a color that is seen", () => {
	for (const { name, color } of pages) {
		expect(contrast(color, PAPER), name).toBeGreaterThan(LEAST_CONTRAST - 0.05);
	}
});

it("tells the second line from the first", () => {
	expect(apart("#61dafb", "#ff4b3e")).toBe("#ff4b3e");
	for (const color of ["#ffffff", "#246fdb", "#61dafb", seen("#000000")]) {
		const other = apart(color, color);
		expect(distance(color, other), color).toBeGreaterThan(APART * 0.92);
		expect(contrast(other, PAPER), color).toBeGreaterThan(3);
	}
});

it("gives a shader a color from 0 to 1", () => {
	expect(parts("#ff0033")).toEqual([1, 0, 0.2]);
});
