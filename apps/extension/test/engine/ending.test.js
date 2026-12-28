import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { endingOf } from "../../src/engine/ending.js";
import { categories, technologies } from "../../src/catalog/catalog.js";
import { page } from "../helpers.js";

const tech = (id) => technologies.find((tech) => tech.id === id);

test("Lemon Squeezy is shutting down through its last day, then shut down", () => {
	const on = (...day) => endingOf(tech("lemon-squeezy"), new Date(...day));
	const source = "https://docs.lemonsqueezy.com/migration/faq";
	const before = {
		label: "Shutting down",
		text: "Shutting down on 31 March 2027",
		source,
	};
	assert.deepEqual(on(2026, 11, 28), before);
	assert.deepEqual(on(2027, 2, 31, 23, 59), before);
	assert.deepEqual(on(2027, 3, 1), {
		label: "Shut down",
		text: "Shut down on 31 March 2027",
		source,
	});
});

test("AngularJS is no longer supported, with the month it ended", () => {
	assert.deepEqual(endingOf(tech("angularjs")), {
		label: "No longer supported",
		text: "No longer supported since January 2022",
		source: "https://docs.angularjs.org/misc/version-support-status",
	});
});

test("a technology that goes on has nothing to say", () => {
	assert.equal(endingOf(tech("react")), undefined);
});

test("what is found on a page carries it", () => {
	const found = detect(
		page({ js: { "angular.version.full": "1.8.2" } }),
		technologies,
		categories,
	);
	const angularjs = found.find((tech) => tech.id === "angularjs");
	assert.equal(endingOf(angularjs)?.label, "No longer supported");
});
