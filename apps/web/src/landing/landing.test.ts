import { count } from "virtual:catalog";
import { lines, names, wall } from "virtual:catalog/landing";
import { technologies } from "extension/technologies";
import { expect, it } from "vite-plus/test";
import { BRANDS, FIRST } from "./brands";
import { APART, draw, EVIDENCE, hueOf, SHOWN } from "./evidence";
import { ROWS } from "./wall-logos";

/** What a signal looks for: a name in quotes, or a pattern. */
const looksFor = (signal: object, trace: string, line: string) =>
	Object.values(signal).some((value) =>
		value instanceof RegExp
			? value.test(line)
			: typeof value === "string" && value.includes(trace),
	);

it("shows traces the extension looks for", () => {
	for (const { id, signal, before, after, around } of EVIDENCE) {
		const tech = technologies.find((tech) => tech.id === id);
		// the line, as the address or the code it stands for
		const line = `${before}${signal}${after}`.replace(/^.*?"(?=\/)/, "");
		const found = tech?.signals.some((one) => looksFor(one, signal, line));
		expect(found, id).toBe(true);
		expect(around, id).toHaveLength(8);
	}
});

it("draws the evidence in the colors of the light", () => {
	const colors = new Map(BRANDS);
	for (const { id, color } of EVIDENCE) {
		expect(colors.get(names[id]), id).toBe(color);
	}
	for (const name of FIRST) expect(colors.has(name), name).toBe(true);
	const known = new Set(technologies.map((tech) => tech.name));
	for (const name of colors.keys()) expect(known.has(name), name).toBe(true);
});

it("draws as many as it shows, with no two alike", () => {
	for (let visit = 0; visit < 500; visit += 1) {
		const hues = draw().map(({ color }) => hueOf(color));
		expect(hues).toHaveLength(SHOWN);
		for (const [at, hue] of hues.entries()) {
			for (const other of hues.slice(at + 1)) {
				const turn = Math.abs(hue - other);
				expect(Math.min(turn, 360 - turn)).toBeGreaterThan(APART);
			}
		}
	}
});

it("fills the wall's columns, with no logo twice", () => {
	expect(wall.length % ROWS).toBe(0);
	expect(new Set(wall.map(({ icon }) => icon)).size).toBe(wall.length);
	expect(wall.length).toBeLessThan(count);
});

it("says what the graph shows", () => {
	const share = (id: string, at: number) => {
		const [, on, of] = lines.find((line) => line.id === id)?.bands.at(at) ?? [];
		return (on ?? 0) / (of ?? 1);
	};
	// "the most popular sites lean on React; further down, jQuery takes over"
	expect(share("react", 0)).toBeGreaterThan(share("jquery", 0));
	expect(share("jquery", -1)).toBeGreaterThan(share("react", -1));
	const places = lines.map(({ bands }) => bands.map(([place]) => place));
	for (const list of places) expect(list).toEqual(places[0]);
});
