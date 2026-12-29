import { catalog } from "virtual:catalog/all";
import { count, logos, typed } from "virtual:catalog";
import { icons as files } from "extension/icons";
import { expect, it } from "vite-plus/test";
import { TYPED_MAX, typed as pick } from "./slices";

it("counts the whole catalog", () => {
	expect(count).toBe(catalog.length);
});

it("caps what every page ships, however big the catalog", () => {
	expect(typed.length).toBeLessThanOrEqual(TYPED_MAX);
	expect(Object.keys(logos).length).toBeLessThanOrEqual(2 * TYPED_MAX);

	const many = Array.from({ length: 5000 }, (_, index) => ({
		id: `tech-${index}`,
		name: `Tech ${index}`,
		icon: "stylecent",
		category: "App framework",
	}));
	expect(pick(many).length).toBe(TYPED_MAX);
});

it("opens on React, with newer technologies early and the oldest left to last", () => {
	expect(typed[0].name).toBe("React");
	const names = typed.slice(0, 12).map((tech) => tech.id);
	for (const id of ["lovable", "v0", "bolt", "tanstack-start", "shadcn"]) {
		expect(names).toContain(id);
	}
	for (const id of ["wordpress", "jquery", "bootstrap", "angular", "webpack"]) {
		expect(names).not.toContain(id);
	}
});

it("ships the logo of every name in the slice, and no others", () => {
	const wanted = typed
		.map((tech) => tech.icon ?? tech.id)
		.filter((icon) => icon in files);
	for (const icon of wanted) expect(logos[icon], icon).toBeTruthy();
	expect(Object.keys(logos).length).toBeLessThan(Object.keys(files).length);
});
