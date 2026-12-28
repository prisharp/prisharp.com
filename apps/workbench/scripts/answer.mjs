// What a site answered: its own page, or something in its place. A block page, a
// robot check or an error says nothing of what the site is built with, and what
// it does show is the blocker's: most of what shows Turnstile is Cloudflare's own
// check. So only a site's own page is counted.

/** Titles of pages that check the visitor or fail, answered with a 200. */
const INSTEAD = new RegExp(
	`<title[^>]*>\\s*(?:${[
		"just a moment|one moment, please|attention required|access denied",
		"client challenge|challenge validation|vercel security checkpoint",
		"(?:check|checking|verifying) (?:your )?(?:browser|device)",
		"(?:bot|captcha|security) verification|verify your identity",
		"verifica tu identidad|trip\\.com-verification|radware bot manager",
		"let(?:'|’|&#39;)?s? (?:us know|confirm) you(?:'|’|&#39;| a)?re (?:not a robot|human)",
		"dpg media privacy gate|(?:403 forbidden|503 service unavailable|captcha)\\s*<",
	].join("|")})`,
	"i",
);
/** The question a robot check asks, on a page with the site's own title. */
const ASKED = /are you a (?:person|human) or a robot\?/i;

/** Whether a saved page is the site's own, not an error or a block page. */
export const showsPage = (record) =>
	!record.error &&
	record.status === 200 &&
	!INSTEAD.test(record.html ?? "") &&
	!ASKED.test(record.html ?? "");

/**
 * Whether an answer is a failure that may pass, so the site is visited again: a
 * server's error, which the crawl's own connection answers with too when it
 * can't reach a site, or too many visits. A 403 is the site's decision, and
 * stays.
 */
export const passing = (status) => status === 429 || status >= 500;
