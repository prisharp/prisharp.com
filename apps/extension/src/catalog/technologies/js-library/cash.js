export default {
	id: "cash",
	name: "Cash",
	website: "https://github.com/fabiospampinato/cash",
	npm: "cash-dom",
	category: "JS library",
	unless: [{ js: "cash.fn.jquery" }],
	signals: [{ js: "cash.fn.init" }],
};
