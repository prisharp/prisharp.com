import { catalog } from "virtual:catalog/docs";
import { numbers } from "virtual:catalog/pages";
import { endingOf } from "extension/ending";
import { expect, it } from "vite-plus/test";

it("says what is ending in the docs' list and on a technology's page", async () => {
	const listed = (id: string) => {
		const tech = catalog.find((tech) => tech.id === id);
		return tech && endingOf(tech, new Date(2026, 11, 28))?.text;
	};
	expect(listed("lemon-squeezy")).toBe("Shutting down on 31 March 2027");
	expect(listed("angularjs")).toBe("No longer supported since January 2022");
	expect(listed("react")).toBeUndefined();
	const { detail } = await numbers.angularjs();
	expect(endingOf(detail)?.label).toBe("No longer supported");
});
