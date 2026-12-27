// The repositories the packed pages are kept in. GitHub asks for less than 5 GB
// in one repository and a month takes about 3.5 GB, so each month has a private
// one of its own: prisharp/crawl-2027-01. December 2026, the first, is in
// prisharp/crawl, with the list of every month's pieces and what each site
// shows.
//
// A month's repository is opened in a temporary folder without its pieces, and
// a piece is fetched when it's read, so none of this needs a month's 3.5 GB.

import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// commits name the owner's GitHub noreply address, as GitHub turns down a push
// that shows a private one
const NOREPLY = "366135235+rrenildopereiraa@users.noreply.github.com";
export const run = (command, args, options = {}) =>
	execFileSync(command, args, {
		stdio: "inherit",
		env: {
			...process.env,
			GIT_AUTHOR_EMAIL: NOREPLY,
			GIT_COMMITTER_EMAIL: NOREPLY,
		},
		...options,
	});

/** The repository of a month after the first. */
export const remoteOf = (month) => `https://github.com/prisharp/crawl-${month}`;

/** Runs a push, or anything else the network can fail, up to four times. */
export function patiently(action, wait = (seconds) => run("sleep", [seconds])) {
	for (let attempt = 1; ; attempt++) {
		try {
			return action();
		} catch (error) {
			if (attempt === 4) throw error;
			wait(String(2 ** attempt));
		}
	}
}

/** Opens a month's repository; `close` removes the folder it was opened in. */
export function openMonth(month, remote = remoteOf(month)) {
	const folder = mkdtempSync(join(tmpdir(), "prisharp-month-"));
	const git = (...args) => run("git", ["-C", folder, ...args]);
	const ask = (...args) =>
		run("git", ["-C", folder, ...args], {
			encoding: "utf8",
			stdio: ["ignore", "pipe", "inherit"],
		}).trim();
	const close = () => rmSync(folder, { recursive: true, force: true });
	try {
		run("git", [
			"clone",
			"-q",
			"--depth=1",
			"--filter=blob:none",
			"--no-checkout",
			remote,
			folder,
		]);
	} catch (error) {
		close();
		throw new Error(
			`${remote} can't be opened. Each month has a private repository of its own: create it if it isn't there, and give this session access to it.`,
			{ cause: error },
		);
	}
	const empty = ask("ls-remote", "--heads", "origin") === "";

	/** Commits a file as it is, with nothing of the repository checked out. */
	const commit = (name, path, message) => {
		const hash = ask("hash-object", "-w", "--", path);
		git("update-index", "--add", "--cacheinfo", `100644,${hash},${name}`);
		git("commit", "-q", "-m", message);
	};
	if (empty) {
		git("symbolic-ref", "HEAD", "refs/heads/main");
		const readme = join(folder, ".git", "about.md");
		writeFileSync(
			readme,
			`# crawl-${month}\n\nThe pages Prisharp's crawl saved in ${month}, packed. Private: the lists of sites here are not published.\n\n\`pieces.json\` in [prisharp/crawl](https://github.com/prisharp/crawl) says which sites each piece holds. \`pnpm crawl:keep\` saves them here, and \`pnpm crawl:restore --month ${month}\` brings them back, from \`apps/workbench\` in [prisharp.com](https://github.com/prisharp/prisharp.com).\n`,
		);
		commit("README.md", readme, "Say what is kept here");
	} else git("read-tree", "HEAD");

	return {
		/** Commits a piece and pushes it: once this returns, it's kept. */
		add(name, path, message) {
			commit(name, path, message);
			patiently(() => git("push", "-q", "origin", "HEAD:main"));
		},
		/** Writes a piece to a path. */
		read(name, path) {
			patiently(() =>
				run("sh", [
					"-c",
					'git -C "$1" cat-file blob "HEAD:$2" > "$3"',
					"sh",
					folder,
					name,
					path,
				]),
			);
		},
		close,
	};
}
