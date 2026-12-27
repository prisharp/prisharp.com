import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import {
	existsSync,
	mkdtempSync,
	readFileSync,
	rmSync,
	writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, test, vi } from "vite-plus/test";
import { openMonth, patiently, remoteOf } from "../scripts/store.mjs";

let folder;
let remote;
beforeEach(() => {
	vi.stubEnv("GIT_AUTHOR_NAME", "Test");
	vi.stubEnv("GIT_COMMITTER_NAME", "Test");
	folder = mkdtempSync(join(tmpdir(), "store-"));
	const bare = join(folder, "remote.git");
	execFileSync("git", ["init", "-q", "--bare", "-b", "main", bare]);
	execFileSync("git", ["-C", bare, "config", "uploadpack.allowFilter", "true"]);
	// as a path, git would copy it whole
	remote = `file://${bare}`;
});
afterEach(() => {
	vi.unstubAllEnvs();
	rmSync(folder, { recursive: true, force: true });
});

const files = () =>
	execFileSync(
		"git",
		["-C", join(folder, "remote.git"), "ls-tree", "--name-only", "main"],
		{ encoding: "utf8" },
	)
		.trim()
		.split("\n");
const add = (name, text) => {
	const path = join(folder, "piece");
	writeFileSync(path, text);
	const store = openMonth("2027-01", remote);
	store.add(name, path, name);
	store.close();
};
const read = (name) => {
	const path = join(folder, "read");
	const store = openMonth("2027-01", remote);
	store.read(name, path);
	store.close();
	return readFileSync(path, "utf8");
};

test("a month's pieces are kept across openings, and read back as they were", () => {
	add("0001.tar.xz", "one");
	add("0002.tar.xz", "two");
	assert.deepEqual(files(), ["0001.tar.xz", "0002.tar.xz", "README.md"]);
	assert.equal(read("0001.tar.xz"), "one");
	assert.equal(read("0002.tar.xz"), "two");
});

test("a piece cut short before it was listed is written over", () => {
	add("0001.tar.xz", "half");
	add("0001.tar.xz", "whole");
	assert.deepEqual(files(), ["0001.tar.xz", "README.md"]);
	assert.equal(read("0001.tar.xz"), "whole");
});

test("a month with no repository says to create one", () => {
	assert.throws(
		() => openMonth("2027-02", `file://${join(folder, "none.git")}`),
		/private repository of its own/,
	);
	assert.equal(existsSync(join(folder, "none.git")), false);
	assert.equal(
		remoteOf("2027-02"),
		"https://github.com/prisharp/crawl-2027-02",
	);
});

test("what the network fails is tried four times", () => {
	let tries = 0;
	const waits = [];
	const failing = () => {
		tries++;
		throw new Error("no network");
	};
	assert.throws(() => patiently(failing, (s) => waits.push(s)), /no network/);
	assert.equal(tries, 4);
	assert.deepEqual(waits, ["2", "4", "8"]);
});
