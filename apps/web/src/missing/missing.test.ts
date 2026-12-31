import { technologies } from "extension/technologies";
import { known } from "virtual:catalog/known";
import { pages } from "virtual:catalog/pages";
import { expect, it } from "vite-plus/test";
import { fanned, type Camera } from "@/technologies/prism/place";
import { addressOf, apart, asked } from "./find";

const technology = (name: string) => asked(`/technologies/${name}/`);

it("knows every technology, with traces for those with no page", () => {
	expect(known).toHaveLength(technologies.length);
	expect(known.filter((tech) => tech.page)).toHaveLength(pages.length);
	for (const { page, name, lines } of known) {
		if (page) expect(lines, name).toBeUndefined();
		else expect(lines?.length, name).toBeGreaterThan(0);
	}
	// both only ever come with another technology
	const brought = known.filter((tech) => tech.brought);
	expect(brought.map(({ id }) => id).sort()).toEqual(["laravel", "phoenix"]);
});

it("says a technology in the catalog has no page yet", () => {
	const found = technology("stylecent");
	expect(found.kind === "unwritten" && found.tech.name).toBe("Stylecent");
	for (const path of ["/technologies/Stylecent", "/technologies/stylecent"]) {
		expect(asked(path)).toEqual(found);
	}
	for (const tech of known.filter((tech) => !tech.page)) {
		expect(new URL(tech.website ?? "").protocol, tech.name).toMatch(/^http/);
	}
});

it("names the closest technology to an unknown one", () => {
	const closest = (name: string) => {
		const found = technology(name);
		return found.kind === "unknown" ? found.closest?.name : found.kind;
	};
	expect(closest("reakt")).toBe("React");
	expect(closest("nextjs")).toBe("Next.js");
	expect(closest("Next.js")).toBe("Next.js");
	expect(closest("tailwnid")).toBe("Tailwind");
	expect(closest("wordpres")).toBe("WordPress");
	expect(closest("qqqqqqqq")).toBeUndefined();
	expect(closest("x")).toBeUndefined();
	expect(technology("reakt")).toMatchObject({ name: "reakt" });
});

it("reads any address, however it is written", () => {
	expect(asked("/nothing/")).toEqual({ kind: "page" });
	expect(asked("/technologies/react/more/")).toEqual({ kind: "page" });
	expect(technology("%E0%A4%A")).toMatchObject({ name: "%E0%A4%A" });
	expect(technology("a%20b%20c%20d")).toMatchObject({ name: "a b c d" });
	const long = technology("q".repeat(80));
	expect(long.kind === "unknown" && long.name).toHaveLength(32);
});

it("leads to a technology's page, or to the list opened on it", () => {
	const of = (id: string) => known.find((tech) => tech.id === id);
	expect(addressOf(of("react") as never)).toBe("/technologies/react/");
	expect(addressOf(of("stylecent") as never)).toBe(
		"/technologies/?t=stylecent",
	);
});

it("counts the letters between two names", () => {
	expect(apart("react", "react")).toBe(0);
	expect(apart("reakt", "react")).toBe(1);
	expect(apart("raect", "react")).toBe(1);
	expect(apart("", "vue")).toBe(3);
});

it("keeps every line between the glass and the edge", () => {
	const camera: Camera = {
		width: 1440,
		height: 900,
		turn: 58,
		tilt: 48,
		away: 3.2,
		unit: 360,
		x: 245,
		y: 648,
		from: 1.28,
	};
	for (const { lines } of known) {
		if (!lines?.length) continue;
		const places = fanned(camera, lines, 19, { right: 1375, top: 76 });
		for (const [index, place] of places.entries()) {
			const m = place.slice(9, -1).split(",").map(Number);
			const end = lines[index].length * 60;
			const x = (at: number) => (m[0] * at + m[12]) / (m[3] * at + 1);
			const y = m[13];
			// past the glass's corner, or over its far edge
			expect(x(0) > 612 || y < 440, lines[index]).toBe(true);
			expect(x(end), lines[index]).toBeLessThan(1440);
		}
	}
});
