// Keeps the saved crawl between sessions, in private repositories. prisharp/crawl,
// cloned next to this one, holds the list of every packed piece, which site
// shows which technology, and the pages of December 2026. Each month after it
// has a repository of its own for its pages, as prisharp/crawl-2027-01, which
// has to be there before the month is kept: see store.mjs.
//
//   pnpm crawl:keep       pack the saved sites of every month not yet kept, and
//                         push them, with shown.json and results/ when a report
//                         changed them
//   pnpm crawl:restore    clone prisharp/crawl if it's missing, pull, and unpack
//                         every kept site not on this machine, of the newest
//                         month kept whole
//         --month 2026-12 another month instead, about 8 GB each
//
// The sites are packed in pieces, each a tar of the pages as plain JSON,
// compressed with xz: sites load many of the same files, so a piece holds
// them once. A piece stays under GitHub's 100 MB limit for one file, and is
// pushed on its own, before pieces.json says which sites it holds. So a site is
// packed once for each month, and one cut short is packed again. A piece is
// listed after its month, as 2027-01/0001.tar.xz; those with no month in their
// name hold the first, December 2026.

import { execFileSync } from "node:child_process";
import {
	existsSync,
	mkdirSync,
	readFileSync,
	readdirSync,
	rmSync,
	statSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { basename, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync, gzipSync } from "node:zlib";
import {
	asMonth,
	FIRST,
	folder,
	monthOfPiece,
	months,
	nextPiece,
	packed,
	saved,
	settled,
	whole,
} from "./months.mjs";
import { STORE } from "./shown.mjs";
import { openMonth, patiently, run } from "./store.mjs";

const REMOTE = "https://github.com/prisharp/crawl";
const INDEX = join(STORE, "pieces.json");
// plain JSON in one piece: about 14 to 1 under xz, so about 40 MB packed
const PIECE = 550_000_000;
// a file bigger than this holds a page, so it isn't read to know that
const FAILED = 5000;

const git = (...args) => run("git", ["-C", STORE, ...args]);

const index = () =>
	existsSync(INDEX) ? JSON.parse(readFileSync(INDEX, "utf8")) : {};

function clone() {
	if (existsSync(join(STORE, ".git"))) return git("pull", "--ff-only", "-q");
	run("git", ["clone", "--depth", "1", REMOTE, STORE]);
}

function keep() {
	clone();
	const pieces = index();
	for (const month of months()) keepMonth(month, pieces);
	keepShown();
	push();
}

/** What a site's file says of its visit. A failed one's is a line of text. */
function load(month, host) {
	const path = `${folder(month)}${host}.json.gz`;
	return statSync(path).size > FAILED
		? {}
		: JSON.parse(gunzipSync(readFileSync(path)));
}

/** Packs a month's sites not yet kept, and pushes each piece as it's packed. */
function keepMonth(month, pieces) {
	const kept = packed(pieces, month);
	const fresh = saved(month).filter((host) => !kept.has(host));
	const todo = fresh.filter((host) => settled(load(month, host)));
	console.log(`${month}: ${todo.length} saved sites not yet kept.`);
	if (fresh.length > todo.length)
		console.log(
			`${fresh.length - todo.length} more didn't open and wait for pnpm crawl --retry.`,
		);
	if (!todo.length) return;
	if (month === FIRST) {
		console.log(`${month} is kept in prisharp/crawl, and takes no more.`);
		return;
	}
	const store = openMonth(month);
	const work = join(tmpdir(), "prisharp-keep");
	const path = join(tmpdir(), "prisharp-piece.tar.xz");
	try {
		for (let start = 0; start < todo.length;) {
			rmSync(work, { recursive: true, force: true });
			mkdirSync(work, { recursive: true });
			const hosts = [];
			let size = 0;
			while (start < todo.length && size < PIECE) {
				const host = todo[start++];
				const text = gunzipSync(
					readFileSync(`${folder(month)}${host}.json.gz`),
				);
				writeFileSync(join(work, `${host}.json`), text);
				hosts.push(host);
				size += text.length;
			}
			const name = nextPiece(pieces, month);
			run("sh", [
				"-c",
				'tar -cf - -C "$1" . | xz -9e -T0 > "$2"',
				"sh",
				work,
				path,
			]);
			const bytes = statSync(path).size;
			if (bytes > 95_000_000)
				throw new Error(
					`${name} is ${bytes} bytes, over the limit for one file`,
				);
			const message = `${name}: ${hosts.length} sites`;
			store.add(basename(name), path, message);
			// listed only once it's there to restore
			pieces[name] = hosts;
			writeFileSync(INDEX, `${JSON.stringify(pieces, null, "\t")}\n`);
			git("add", "pieces.json");
			git("commit", "-q", "-m", message);
			push();
			console.log(
				`${message}, ${(bytes / 1e6).toFixed(0)} MB. ${start} of ${todo.length} packed.`,
			);
		}
	} finally {
		store.close();
		rmSync(work, { recursive: true, force: true });
		rmSync(path, { force: true });
	}
}

/** Commits which site shows which technology, if a report changed it. */
function keepShown() {
	const changed = execFileSync(
		"git",
		["-C", STORE, "status", "--porcelain", "shown.json", "results"],
		{ encoding: "utf8" },
	).trim();
	if (!changed) return;
	const files = ["shown.json", "results"].filter((path) =>
		existsSync(join(STORE, path)),
	);
	git("add", ...files);
	git("commit", "-q", "-m", "Which technologies each site shows");
	console.log(`${files.join(" and ")} kept.`);
}

const push = () =>
	patiently(() =>
		git("-c", "push.negotiate=true", "push", "-q", "origin", "HEAD:main"),
	);

function restore(named) {
	clone();
	const pieces = index();
	const month = named ?? whole(pieces).at(-1);
	if (!month || !packed(pieces, month).size) {
		throw new Error(`Nothing is kept for ${month ?? "a whole month"}.`);
	}
	mkdirSync(folder(month), { recursive: true });
	const here = new Set(saved(month));
	const work = join(tmpdir(), "prisharp-restore");
	const fetched = join(tmpdir(), "prisharp-restore.tar.xz");
	const store = month === FIRST ? undefined : openMonth(month);
	let restored = 0;
	try {
		for (const [name, hosts] of Object.entries(pieces)) {
			if (monthOfPiece(name) !== month) continue;
			if (hosts.every((host) => here.has(host))) continue;
			rmSync(work, { recursive: true, force: true });
			mkdirSync(work, { recursive: true });
			store?.read(basename(name), fetched);
			const path = store ? fetched : join(STORE, "pieces", name);
			run("tar", ["-xJf", path, "-C", work]);
			for (const file of readdirSync(work)) {
				const host = file.slice(0, -".json".length);
				if (here.has(host)) continue;
				writeFileSync(
					`${folder(month)}${host}.json.gz`,
					gzipSync(readFileSync(join(work, file))),
				);
				restored++;
			}
			console.log(`${name} unpacked.`);
		}
	} finally {
		store?.close();
		rmSync(work, { recursive: true, force: true });
		rmSync(fetched, { force: true });
	}
	console.log(`${restored} sites restored to ${folder(month)}.`);
}

const at = process.argv.indexOf("--month");
if (process.argv[1] !== fileURLToPath(import.meta.url)) {
	// imported, not run
} else if (process.argv.includes("--restore")) {
	restore(at === -1 ? undefined : asMonth(process.argv[at + 1]));
} else keep();
