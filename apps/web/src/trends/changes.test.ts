import { expect, it } from "vite-plus/test";
import { changes, type Compared, latest, LEAST } from "./changes";

const none = { sites: 0, counts: {} };
const month = (counts: Record<string, [number, number]>): Compared[number] => ({
	from: "2026-12",
	to: "2027-01",
	sites: { sites: 4000, counts },
	sample: none,
});

it("lists the biggest changes first, more sites apart from fewer", () => {
	const { up, down, sites } = changes(
		month({ a: [100, 110], b: [50, 90], c: [80, 60], d: [30, 20] }),
		["a", "b", "c", "d"],
	);
	expect(sites).toBe(4000);
	expect(up.map(({ id }) => id)).toEqual(["b", "a"]);
	expect(down).toEqual([
		{ id: "c", before: 80, after: 60 },
		{ id: "d", before: 30, after: 20 },
	]);
});

it("leaves out small changes, and technologies the page doesn't list", () => {
	const { up, down } = changes(
		month({
			small: [100, 100 + LEAST - 1],
			least: [100, 100 + LEAST],
			other: [10, 90],
		}),
		["small", "least", "constructor"],
	);
	expect(up.map(({ id }) => id)).toEqual(["least"]);
	expect(down).toEqual([]);
});

it("compares only with the month the page counts", () => {
	const first = month({});
	const second = { ...month({}), from: "2027-01", to: "2027-02" };
	expect(latest([first, second], "2027-02")).toBe(second);
	expect(latest([first], "2027-02")).toBeUndefined();
	expect(latest([], "2026-12")).toBeUndefined();
});
