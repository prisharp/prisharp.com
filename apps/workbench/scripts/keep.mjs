// Keeps the saved crawl between sessions, in the private repository
// prisharp/crawl, cloned next to this one.
//
//   pnpm crawl:keep       pack the saved sites of every month not yet kept, then
//                         commit and push them, with shown.json and results/
//                         when a report changed them
//   pnpm crawl:restore    clone the repository if it's missing, pull, and unpack
//                         every kept site not on this machine, of the newest
//                         month kept whole
//         --month 2026-12 another month instead, about 8 GB each
//
// The sites are packed in pieces, each a tar of the pages as plain JSON,
// compressed with xz: sites load many of the same files, so a piece holds
// them once. A piece stays under GitHub's 100 MB limit for one file, and each
// push holds a few pieces, under its 2 GB limit for one push. pieces.json
// lists which sites each piece holds, so a site is packed once for each month.
// A piece is named after its month, as 2027-01/0001.tar.xz; those with no month
// in their name hold the first, December 2026.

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
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { gunzipSync, gzipSync } from "node:zlib";
import {
	asMonth,
	folder,
	monthOfPiece,
	months,
	nextPiece,
	packed,
	saved,
	whole,
} from "./months.mjs";
import { STORE } from "./shown.mjs";

const REMOTE = "https://github.com/prisharp/crawl";
const INDEX = join(STORE, "pieces.json");
// plain JSON in one piece: about 14 to 1 under xz, so about 40 MB packed
const PIECE = 550_000_000;
// pieces in one push: well under 2 GB
const PUSH = 12;

// commits name the owner's GitHub noreply address, as GitHub turns down a push
// that shows a private one
const NOREPLY = "366135235+rrenildopereiraa@users.noreply.github.com";
const run = (command, args, options = {}) =>
	execFileSync(command, args, {
		stdio: "inherit",
		env: {
			...process.env,
			GIT_AUTHOR_EMAIL: NOREPLY,
			GIT_COMMITTER_EMAIL: NOREPLY,
		},
		...options,
	});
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
	let unpushed = 0;
	for (const month of months()) unpushed = keepMonth(month, pieces, unpushed);
	if (keepShown() || unpushed) push();
}

/** Packs and commits a month's sites not yet kept, and says how many pieces wait. */
function keepMonth(month, pieces, waiting) {
	const kept = packed(pieces, month);
	const todo = saved(month).filter((host) => !kept.has(host));
	console.log(`${month}: ${todo.length} saved sites not yet kept.`);
	let unpushed = waiting;
	const work = join(tmpdir(), "prisharp-keep");
	for (let start = 0; start < todo.length;) {
		rmSync(work, { recursive: true, force: true });
		mkdirSync(work, { recursive: true });
		const hosts = [];
		let size = 0;
		while (start < todo.length && size < PIECE) {
			const host = todo[start++];
			const text = gunzipSync(readFileSync(`${folder(month)}${host}.json.gz`));
			writeFileSync(join(work, `${host}.json`), text);
			hosts.push(host);
			size += text.length;
		}
		const name = nextPiece(pieces, month);
		const path = join(STORE, "pieces", name);
		mkdirSync(dirname(path), { recursive: true });
		execFileSync(
			"sh",
			["-c", 'tar -cf - -C "$1" . | xz -9e -T0 > "$2"', "sh", work, path],
			{ stdio: "inherit" },
		);
		const bytes = statSync(path).size;
		if (bytes > 95_000_000)
			throw new Error(`${name} is ${bytes} bytes, over the limit for one file`);
		pieces[name] = hosts;
		writeFileSync(INDEX, `${JSON.stringify(pieces, null, "\t")}\n`);
		git("add", "pieces.json", join("pieces", name));
		git("commit", "-q", "-m", `${name}: ${hosts.length} sites`);
		console.log(
			`${name}: ${hosts.length} sites, ${(bytes / 1e6).toFixed(0)} MB. ${start} of ${todo.length} packed.`,
		);
		if (++unpushed >= PUSH) {
			push();
			unpushed = 0;
		}
	}
	rmSync(work, { recursive: true, force: true });
	return unpushed;
}

/** Commits which site shows which technology, if a report changed it. */
function keepShown() {
	const changed = execFileSync(
		"git",
		["-C", STORE, "status", "--porcelain", "shown.json", "results"],
		{ encoding: "utf8" },
	).trim();
	if (!changed) return false;
	const files = ["shown.json", "results"].filter((path) =>
		existsSync(join(STORE, path)),
	);
	git("add", ...files);
	git("commit", "-q", "-m", "Which technologies each site shows");
	console.log(`${files.join(" and ")} kept.`);
	return true;
}

function push() {
	for (let attempt = 1; ; attempt++) {
		try {
			return git(
				"-c",
				"push.negotiate=true",
				"push",
				"-q",
				"origin",
				"HEAD:main",
			);
		} catch (error) {
			if (attempt === 4) throw error;
			execFileSync("sleep", [String(2 ** attempt)]);
		}
	}
}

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
	let restored = 0;
	for (const [name, hosts] of Object.entries(pieces)) {
		if (monthOfPiece(name) !== month) continue;
		if (hosts.every((host) => here.has(host))) continue;
		rmSync(work, { recursive: true, force: true });
		mkdirSync(work, { recursive: true });
		execFileSync("tar", ["-xJf", join(STORE, "pieces", name), "-C", work]);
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
	rmSync(work, { recursive: true, force: true });
	console.log(`${restored} sites restored to ${folder(month)}.`);
}

const at = process.argv.indexOf("--month");
if (process.argv[1] !== fileURLToPath(import.meta.url)) {
	// imported, not run
} else if (process.argv.includes("--restore")) {
	restore(at === -1 ? undefined : asMonth(process.argv[at + 1]));
} else keep();
