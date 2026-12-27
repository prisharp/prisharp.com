export default {
	id: "transitions-dev",
	name: "transitions.dev",
	website: "https://transitions.dev",
	npm: "transitions-dev",
	category: "UI widget",
	signals: [
		// its recipes are copied into a site with their markup, so each is two of
		// its names, one inside the other. One alone, such as `t-carousel` or
		// `t-input`, is also in other sites' and kits' own code.
		{
			dom: ".t-icon-swap[data-state] > .t-icon[data-icon], .t-acc[data-open] .t-acc-panel-inner, .t-tabs[role='tablist'] > .t-tabs-pill, .t-page-slide > .t-page[data-page-id], .t-digit-group > .t-digit, .t-skel > .t-skel-skeleton, .t-badge[data-open] > .t-badge-dot, .t-clear > .t-clear-mirror, .t-copy[data-state] > .t-copy-tip, .t-toggle[data-on] > .t-toggle-thumb, .t-tt-wrap > .t-tt, .t-tilt > .t-tilt-card, .t-sheet[data-state] > .t-sheet-panel, .t-think > .t-think-text, .t-row[data-state] > .t-row-clip",
		},
		// a recipe with one name shows from both: its class on the page, and that
		// class styled from the recipe's own variables
		{
			dom: ".t-resize, .t-text-swap, .t-dropdown, .t-modal, .t-toast",
			weight: 50,
		},
		{
			css: /\.t-(resize|text-swap|dropdown|modal|toast)\b[^{}]{0,80}\{[^{}]{0,300}var\(--\1-(?:dur|ease|open|open-dur|close-dur|blur)\b/,
			weight: 50,
		},
	],
};
