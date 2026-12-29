import CODE from "./code.json";

/** A technology whose evidence the landing page can show, in a line of code. */
export type Evidence = {
	/** Its id in the catalog. */
	id: string;
	/** The trace the extension looks for. */
	signal: string;
	/** What stands before and after the trace on its line. */
	before: string;
	after: string;
	/** The lines around it: four above and four below. */
	around: string[];
	/** What the trace is, in a sentence. */
	text: string;
	/** Its color in the light. */
	color: string;
};

/**
 * The technologies a visit draws from. The traces are the catalog's own, which
 * landing.test.ts checks; the code around them is made up.
 */
export const EVIDENCE: Evidence[] = [
	{
		id: "shopify",
		signal: "cdn.shopify.com",
		before: 'ipt src="https://',
		after: '/s/files/1/theme.js" defer>',
		around: CODE.shopify,
		text: "Shopify’s own address. The shop’s files load from it.",
		color: "#96bf48",
	},
	{
		id: "react",
		signal: "__reactFiber$",
		before: '      node["',
		after: '" + key] = fiber;',
		around: CODE.react,
		text: "React leaves this key on every element it draws.",
		color: "#61dafb",
	},
	{
		id: "mixpanel",
		signal: "cdn.mxpnl.com",
		before: 'script src="//',
		after: '/libs/mixpanel-2-latest.min.js">',
		around: CODE.blog,
		text: "The address Mixpanel’s tracking script loads from.",
		color: "#7856ff",
	},
	{
		id: "mailchimp",
		signal: "chimpstatic.com",
		before: 'c="https://',
		after: '/mcjs-connected/js/users/">',
		around: CODE.shop,
		text: "Where Mailchimp’s sign-up forms load from.",
		color: "#ffe01b",
	},
	{
		id: "nuxt",
		signal: "__NUXT__",
		before: "<script>window.",
		after: "={data:{},state:{}}</script>",
		around: CODE.shop,
		text: "Nuxt keeps the page’s data under this name.",
		color: "#00dc82",
	},
	{
		id: "vue",
		signal: "data-v-app",
		before: '<div id="app" ',
		after: '="">',
		around: CODE.blog,
		text: "The mark Vue leaves on the element it takes over.",
		color: "#41b783",
	},
	{
		id: "webflow",
		signal: "data-wf-site",
		before: "<html ",
		after: '="64f0c1" lang="en">',
		around: CODE.blog,
		text: "Webflow writes the site’s number on every page.",
		color: "#146ef5",
	},
	{
		id: "vimeo",
		signal: "player.vimeo.com",
		before: '<iframe src="https://',
		after: '/video/76979871">',
		around: CODE.blog,
		text: "The address Vimeo’s player loads from.",
		color: "#1ab7ea",
	},
	{
		id: "woocommerce",
		signal: "/plugins/woocommerce/",
		before: '="/wp-content',
		after: 'assets/css/woocommerce.css">',
		around: CODE.shop,
		text: "The folder WooCommerce loads its own files from.",
		color: "#8941ff",
	},
	{
		id: "jquery",
		signal: "jQuery.fn.jquery",
		before: "  const v = ",
		after: ";",
		around: CODE.jquery,
		text: "jQuery keeps its version number under this name.",
		color: "#0769ad",
	},
	{
		id: "wordpress",
		signal: "/wp-content/",
		before: 'stylesheet" href="',
		after: 'themes/journal/style.css">',
		around: CODE.wordpress,
		text: "The folder WordPress keeps themes and uploads in.",
		color: "#21759b",
	},
	{
		id: "stripe",
		signal: "js.stripe.com",
		before: 'ipt src="https://',
		after: '/v3/" async></script>',
		around: CODE.stripe,
		text: "The address Stripe’s payment script loads from.",
		color: "#543bfd",
	},
];

/** How many of them one visit shows. */
export const SHOWN = 4;
/** The least their hues differ, in degrees, so no two look alike. */
export const APART = 24;

/** A color's hue, in degrees. */
export function hueOf(color: string) {
	const [r, g, b] = [1, 3, 5].map((at) =>
		Number.parseInt(color.slice(at, at + 2), 16),
	);
	const most = Math.max(r, g, b);
	const range = most - Math.min(r, g, b) || 1;
	const sixth =
		most === r
			? (g - b) / range
			: most === g
				? 2 + (b - r) / range
				: 4 + (r - g) / range;
	return (sixth * 60 + 360) % 360;
}

const between = (a: number, b: number) => {
	const turn = Math.abs(a - b);
	return Math.min(turn, 360 - turn);
};

/** The first few of a list whose colors are all far enough apart. */
export function pick(list: Evidence[]) {
	const picked: Evidence[] = [];
	for (const one of list) {
		const clear = picked.every(
			(other) => between(hueOf(one.color), hueOf(other.color)) > APART,
		);
		if (clear && picked.length < SHOWN) picked.push(one);
	}
	return picked;
}

/** A different draw on every visit. */
export function draw() {
	const list = [...EVIDENCE];
	for (let at = list.length - 1; at > 0; at -= 1) {
		const other = Math.floor(Math.random() * (at + 1));
		[list[at], list[other]] = [list[other], list[at]];
	}
	return pick(list);
}
