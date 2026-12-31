// Writes each page's text into its built HTML, so a reader that doesn't run
// JavaScript sees it, and writes sitemap.xml and llms.txt. `pnpm build` runs it
// last. It stops the build when a page comes out empty. It also draws the
// picture each technology's page is shared with, as share.jpg beside its HTML.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { HEIGHT, shareImage, SHOWN, WIDTH } from "./share-image.ts";

const at = (path: string) => fileURLToPath(new URL(path, import.meta.url));
const server: typeof import("../src/prerender") = await import(
	new URL("../node_modules/.prerender/prerender.js", import.meta.url).href
);

const ROOT = '<div id="root"></div>';
/** Fewer words than this, and a page didn't draw. */
const LEAST = 40;

const escaped = (text: string) =>
	text
		.replaceAll("&", "&amp;")
		.replaceAll('"', "&quot;")
		.replaceAll("<", "&lt;");

/** One tag of the head, which has to be there once. */
function swap(html: string, tag: RegExp, by: string) {
	if (html.match(new RegExp(tag, "g"))?.length !== 1)
		throw new Error(`The HTML has no single ${tag}`);
	return html.replace(tag, () => by);
}

/** Every page's HTML as built, read before any is written over. */
const templates = new Map(
	server.paths
		.filter((path) => !server.head(path))
		.map((path) => [
			path,
			readFileSync(at(`../dist${path}index.html`), "utf8"),
		]),
);

/** What a page of a technology says where its link is shared. */
const tagsOf = (path: string, head: { title: string; description: string }) =>
	[
		["property", "og:type", "website"],
		["property", "og:url", `https://prisharp.com${path}`],
		["property", "og:site_name", "Prisharp"],
		["property", "og:title", head.title],
		["property", "og:description", head.description],
		["property", "og:image", `https://prisharp.com${path}share.jpg`],
		["property", "og:image:width", String(WIDTH)],
		["property", "og:image:height", String(HEIGHT)],
		["property", "og:image:alt", server.pictured(path)],
		["name", "twitter:card", "summary_large_image"],
	]
		.map(
			([kind, name, content]) =>
				`\t<meta ${kind}="${name}" content="${escaped(content)}" />`,
		)
		.join("\n\t");

/** A page's own HTML, or the one it is written from under a head of its own. */
function template(path: string) {
	const head = server.head(path);
	const html = templates.get(head?.from ?? path);
	if (html === undefined) throw new Error(`${path} has no HTML`);
	if (!head) return html;
	return [
		[/<title>[^<]*<\/title>/, `<title>${escaped(head.title)}</title>`],
		[
			/<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
			`<meta name="description" content="${escaped(head.description)}" />`,
		],
		[
			/<link rel="canonical" href="[^"]*"\s*\/?>/,
			`<link rel="canonical" href="https://prisharp.com${path}" />`,
		],
		[/<\/head>/, `${tagsOf(path, head)}\n\t</head>`],
	].reduce((html, [tag, by]) => swap(html, tag as RegExp, by as string), html);
}

for (const path of server.paths) {
	const file = at(`../dist${path}index.html`);
	const built = template(path);
	if (!built.includes(ROOT)) throw new Error(`${path} has no empty root`);
	const html = server.html(path);
	const words = html
		.replace(/<(svg|style|script)\b.*?<\/\1>/gs, " ")
		.replace(/<[^>]+>/g, " ")
		.split(/\s+/)
		.filter(Boolean).length;
	if (words < LEAST) throw new Error(`${path} has only ${words} words`);
	mkdirSync(dirname(file), { recursive: true });
	writeFileSync(
		file,
		built.replace(ROOT, () => `<div id="root">${html}</div>`),
	);
	console.log(`${path} ${words} words`);
}

const pictures = server.paths.filter((path) => server.head(path));
const began = performance.now();
// a few at a time, as each is drawn on a thread of its own
await Promise.all(
	Array.from({ length: 4 }, async () => {
		for (let path = pictures.pop(); path; path = pictures.pop()) {
			const shared = await server.shared(path, SHOWN);
			if (!shared?.logo) throw new Error(`${path} has no logo to share`);
			writeFileSync(
				at(`../dist${path}share.jpg`),
				await shareImage(shared, at(`../dist${shared.logo}`)),
			);
		}
	}),
);
console.log(`share images ${Math.round(performance.now() - began)} ms`);

writeFileSync(
	at("../dist/sitemap.xml"),
	`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${server.paths.map((path) => `\t<url><loc>https://prisharp.com${path}</loc></url>`).join("\n")}
</urlset>
`,
);
writeFileSync(at("../dist/llms.txt"), server.llms());
