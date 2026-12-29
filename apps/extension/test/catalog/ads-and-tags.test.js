import assert from "node:assert/strict";
import { test } from "vite-plus/test";
import { detect } from "../../src/engine/detect.js";
import { technologies } from "../../src/catalog/catalog.js";
import { finds, names, page, scripts } from "../helpers.js";

test("Google Tag Manager and CloudFront, from what they load and send", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.googletagmanager.com/gtm.js?id=GTM-ABC123"],
				headers: {
					"x-amz-cf-id": "abc==",
					via: "1.1 abc.cloudfront.net (CloudFront)",
				},
			}),
			technologies,
		),
	);
	assert.deepEqual(found.sort(), [
		"Amazon CloudFront",
		"Amazon Web Services",
		"Google Tag Manager",
	]);
});

test("ad tags and pixels, from their loaders and the queues they read", () => {
	finds([
		{
			name: "Taboola",
			page: {
				resources: [
					"https://cdn.taboola.com/libtrc/foxcorp1-foxnews/loader.js",
				],
			},
		},
		{
			name: "Taboola",
			page: {
				resources: ["https://cdn.taboola.com/libtrc/unip/1814224/tfa.js"],
			},
		},
		{
			name: "Criteo",
			page: { resources: ["https://static.criteo.net/js/ld/ld.js"] },
		},
		{
			name: "Criteo",
			page: { resources: ["https://dynamic.criteo.com/js/ld/ld.js?a=8463"] },
		},
		{ name: "Criteo", page: { js: { criteo_q: true } } },
		{
			name: "Microsoft Advertising",
			page: { resources: ["https://bat.bing.com/bat.js"] },
		},
		{ name: "Microsoft Advertising", page: { js: { uetq: true } } },
		{
			name: "Google Ads",
			page: {
				resources: [
					"https://googleads.g.doubleclick.net/pagead/viewthroughconversion/437246511/?random=1795973535195&cv=11",
				],
			},
		},
		{
			name: "Pinterest Tag",
			page: { resources: ["https://s.pinimg.com/ct/core.js"] },
		},
		{ name: "Pinterest Tag", page: { js: { pintrk: true } } },
		{
			name: "Snap Pixel",
			page: { resources: ["https://sc-static.net/scevent.min.js"] },
		},
		{ name: "Snap Pixel", page: { js: { snaptr: true } } },
		{
			name: "Reddit Pixel",
			page: { resources: ["https://www.redditstatic.com/ads/pixel.js"] },
		},
		{
			name: "Permutive",
			page: {
				resources: [
					"https://5d79bce7-5d2b-427e-a6c4-b89b6c7bf048.edge.permutive.app/4cff3edf-5ca9-48ce-a414-44c408710d4f-web.js",
				],
			},
		},
		{
			name: "impact.com",
			page: {
				resources: [
					"https://d.impactradius-event.com/A119822-1eb0-43de-95fe-3053aaab3d711.js",
				],
			},
		},
		{
			name: "Comscore",
			page: {
				resources: ["https://sb.scorecardresearch.com/cs/10476312/beacon.js"],
			},
		},
		{
			name: "Comscore",
			page: {
				resources: [
					"https://sb.scorecardresearch.com/b?c1=2&c2=3005086&c7=https%3A%2F%2Fwww.cbsnews.com%2F",
				],
			},
		},
		{
			name: "Attentive",
			page: { resources: ["https://cdn.attn.tv/casper/dtag.js"] },
		},
		{
			name: "Affirm",
			page: { resources: ["https://cdn1.affirm.com/js/v2/affirm.js"] },
		},
	]);
});

// An ad auction on any site calls these to match its visitors, so a site
// that only runs one doesn't use them.
test("an ad auction's syncs are not the tools they sync with", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://display.bidder.taboola.com/OpenRTB/TaboolaHB/auction?publisher=1853694",
					"https://gum.criteo.com/syncframe?origin=publishertagids&topUrl=www.cbsnews.com",
					"https://ssp-sync.criteo.com/user-sync/redirect?profile=342",
					"https://b1sync.outbrain.com/usersync/gumgum/?puid=u_7fdf8907",
				],
			}),
			technologies,
		),
	);
	for (const name of ["Taboola", "Criteo"]) {
		assert.ok(!found.includes(name), `${name} in ${found.join(", ")}`);
	}
});

test("a Reddit global alone is not Reddit Pixel", () => {
	const found = names(detect(page({ js: { rdt: true } }), technologies));
	assert.ok(!found.includes("Reddit Pixel"));
});

test("the syncs an ad auction calls are not Outbrain or Quantcast", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://sync.outbrain.com/cookie-sync?p=criteo&uid=k-z5H3ydv2NE2LwlXDNVFPEpEnEdrzimf7CF0M5g",
					"https://b1sync.outbrain.com/usersync/triplelift/?gdpr=0",
					"https://cms.quantserve.com/pixel/p-FyWrHAMskJyru.gif?idmatch=0",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Outbrain"), found.join(", "));
	assert.ok(!found.includes("Quantcast"), found.join(", "));
});

test("ad tags, audience data and paywalls on publishers' sites", () => {
	const r = (name, url, version) => ({
		name,
		version,
		page: { resources: [url] },
	});
	finds([
		r("Cxense", "https://cdn.cxense.com/cx.cce.js"),
		{ name: "Cxense", page: { js: { "cX.callQueue": true } } },
		r(
			"mParticle",
			"https://jssdkcdns.mparticle.com/js/v2/65ea0b28a73c4c4abd08599774d30799/mparticle.js",
		),
		r(
			"Nielsen",
			"https://cdn-gl.imrworldwide.com/conf/P1EE9F6D5-5EA5-4638-88C3-E1861386E4FE.js",
		),
		{ name: "Nielsen", page: { js: { NOLBUNDLE: true } } },
		r(
			"DoubleVerify",
			"https://pub.doubleverify.com/dvtag/29028254/DV1298722/pub.js",
		),
		r("Integral Ad Science", "https://static.adsafeprotected.com/iasPET.1.js"),
		r(
			"Confiant",
			"https://cdn.confiant-integrations.net/GfBGK_P3Adzw1hvTTkQjebew6Z4/gpt_and_prebid/config.js",
		),
		r(
			"LiveRamp",
			"https://ats-wrapper.privacymanager.io/ats-modules/203e3874-5877-45ec-a8d4-5beaa84bab40/ats.js",
		),
		r(
			"LiveRamp",
			"https://launchpad-wrapper.privacymanager.io/0d9544c1-e3df-40e3-9e69-f6a687c30eeb/launchpad-liveramp.js",
		),
		r("Magnite", "https://micro.rubiconproject.com/prebid/dynamic/10306.js"),
		r("Blockthrough", "https://btloader.com/tag?o=6315858775244800&upapi=true"),
		r("Ad Lightning", "https://tagan.adlightning.com/buzzfeed/op.js"),
		r(
			"Raptive",
			"https://ads.adthrive.com/sites/5531445f4f3ba0833a7842a4/ads.min.js?referrer=https%3A%2F%2Fpinchofyum.com%2F",
		),
		r(
			"Mediavine",
			"https://scripts.mediavine.com/tags/kristines-kitchen.js?ver=7.1.5",
		),
		r("Ezoic", "https://www.ezojs.com/ezoic/sa.min.js"),
		r("Freestar", "https://a.pub.network/inquirer-com/pubfig.min.js"),
		r("Piano", "https://cdn.tinypass.com/api/tinypass.min.js"),
		r("Piano", "https://cdn.newsweek.com/api/tinypass.min.js"),
		r(
			"Zephr",
			"https://assets.zephr.com/zephr-browser/1.9.1/zephr-browser.umd.js",
			"1.9.1",
		),
		r("Poool", "https://assets.poool.fr/engage.min.js"),
		r(
			"Ketch",
			"https://cdn.ketchjs.com/ketchtag/stable/v2.12/ketch-sdk.js",
			"2.12",
		),
		r("Wunderkind", "https://tag.bounceexchange.com/2825/i.js"),
		r("Wunderkind", "https://tag.wknd.ai/6764/i.js"),
	]);
});

test("ad auctions alone show none of the tools that bid in them", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://fastlane.rubiconproject.com/a/api/fastlane.json?account_id=11850",
					"https://pbs-cs.openwebmp.com/pbs-iframe?gdpr=",
					"https://ssp.disqus.com/bid/prebid?sid=693",
					"https://pixel.adsafeprotected.com/services/pub?anId=926268",
					"https://api.rlcdn.com/api/identity/envelope?pid=13258",
					"https://exchange.mediavine.com/usersync/push?partner=criteo",
					"https://boards.greenhouse.io/",
				],
			}),
			technologies,
		),
	);
	for (const name of [
		"Magnite",
		"OpenWeb",
		"Disqus",
		"Integral Ad Science",
		"LiveRamp",
		"Mediavine",
		"Greenhouse",
	]) {
		assert.ok(!found.includes(name), name);
	}
});

test("technologies found by the head-to-head, from the traces the sites left", () => {
	const r = (name, url, version) => ({
		name,
		version,
		page: { resources: [url] },
	});
	const js = (name, path, value = true, version) => ({
		name,
		version,
		page: { js: { [path]: value } },
	});
	const header = (name, key, value) => ({
		name,
		page: { headers: { [key]: value } },
	});
	finds([
		r("Instant.page", "https://instant.page/5.2.0", "5.2.0"),
		js("RequireJS", "requirejs.version", "2.3.6", "2.3.6"),
		js("Twemoji", "twemoji.parse"),
		{ name: "Goober", page: { dom: { "style#_goober|": true } } },
		header("Google Cloud", "via", "1.1 google, 1.1 varnish"),
		header("Google Cloud", "x-goog-generation", "1796000238184629"),
		header(
			"WordPress VIP",
			"x-powered-by",
			"WordPress VIP <https://wpvip.com>",
		),
		js("Pusher", "Pusher.VERSION", "8.4.0", "8.4.0"),
		r(
			"Global-e",
			"https://crossborder-integration.global-e.com/resources/js/app?shop=x",
		),
		r("Treasure Data", "https://cdn.treasuredata.com/sdk/4.1/td.min.js"),
		r("Naver Analytics", "https://wcs.naver.net/wcslog.js"),
		js("Statsig", "__STATSIG__"),
		r(
			"AB Tasty",
			"https://try.abtasty.com/7d655db3779c4ddeb8db201448618389.js",
		),
		r("Intellimize", "https://cdn.intellimize.co/snippet/117761985.js"),
		js("Boomerang", "BOOMR.version", "1.815.60", "1.815.60"),
		r("OpenAI Ads", "https://bzrcdn.openai.com/sdk/oaiq.min.js"),
		r("The Trade Desk", "https://js.adsrvr.org/up_loader.1.1.0.js"),
		r(
			"Campaign Manager 360",
			"https://12716976.fls.doubleclick.net/activityi;src=12716976;type=visit",
		),
		r(
			"Campaign Manager 360",
			"https://www.googletagmanager.com/gtag/js?id=DC-12275089&cx=c",
		),
		r("Rakuten Advertising", "https://tag.rmp.rakuten.com/123214.ct.js"),
		r("33Across", "https://cdn-ima.33across.com/ima.js"),
		r(
			"Concert",
			"https://cdn.concert.io/lib/concert-ads/v2-latest/concert_ads.js",
		),
		r(
			"Rokt",
			"https://apps.rokt.com/integrations/referral-tag/referral-tag.js",
		),
		r(
			"Skimlinks",
			"https://s.skimresources.com/js/100099X1555751.skimlinks.js",
		),
		r("FirstPromoter", "https://cdn.firstpromoter.com/fpr.js"),
		r("PartnerStack", "https://snippet.growsumo.com/growsumo.min.js"),
		r("StackAdapt", "https://tags.srv.stackadapt.com/events.js"),
		r("Cloudflare Zaraz", "https://example.com/cdn-cgi/zaraz/s.js?z=abc"),
		r(
			"Firework",
			"https://fireworkapi1.com/embed/v2/embedded_components?path=%2F",
		),
		js("Kasada", "KPSDK"),
		r("HUMAN", "https://client.px-cloud.net/PXz2KODxPc/main.min.js"),
		r(
			"Forter",
			"https://3fdbc400153f.cdn4.forter.com/sn/3fdbc400153f/script.js",
		),
		js("Sift", "_sift"),
		r(
			"Transcend",
			"https://transcend-cdn.com/cm/a36a42ad-3a71-444f-9e8a-b19950129dc6/airgap.js",
		),
		r("Sailthru", "https://ak.sail-horizon.com/spm/spm.v1.min.js"),
	]);
	// Akamai mPulse runs on Boomerang
	const mpulse = names(
		detect(
			page({ resources: ["https://s.go-mpulse.net/boomerang/ABC-123"] }),
			technologies,
		),
	);
	assert.ok(mpulse.includes("Boomerang"), mpulse.join(", "));
});

test("an ad exchange seen only bidding, or a site's own Via, shows none of these", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://direct.adsrvr.org/bid/bidder/condenast",
					"https://lexicon.33across.com/v1/envelope?pid=1&src=pbjs",
					"https://web-banner.ads.aps.amazon-adsystem.com/e/dtb/bid",
				],
				headers: { via: "1.1 varnish" },
			}),
			technologies,
		),
	);
	for (const name of ["The Trade Desk", "33Across", "Google Cloud"]) {
		assert.ok(!found.includes(name), name);
	}
});

test("Google AdSense, from the script its ad units load", () => {
	finds([
		{
			name: "Google AdSense",
			page: {
				resources: [
					"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1&fcd=true",
				],
			},
		},
		{ name: "Google AdSense", page: { js: { "adsbygoogle.loaded": true } } },
	]);
	// Google's ad tags load other files from the same host
	const found = names(
		detect(
			page({
				resources: [
					"https://pagead2.googlesyndication.com/pagead/managed/js/gpt/m202511200101/pubads_impl.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Google AdSense"));
});

test("Pusher from pusher-js bundled into a site's code, with its version", () => {
	finds([
		{
			name: "Pusher",
			version: "7.0.3",
			page: {
				script: scripts(
					't=new s("_pusher_script_","Pusher.ScriptReceivers"),u="7.0.3",v=function(){}',
				),
			},
		},
	]);
	// a page that allows Pusher's servers in its security policy is not using it
	const found = names(
		detect(
			page({
				headers: {
					"content-security-policy": "connect-src wss://*.pusher.com/",
				},
			}),
			technologies,
		),
	);
	assert.ok(!found.some((name) => name.startsWith("Pusher")));
});

// techcrunch.com and theverge.com load Admiral's tag from domains of its own
// that change from site to site
test("Admiral from the settings its tag carries", () => {
	finds([
		{
			name: "Admiral",
			page: {
				script: scripts(
					'var l={h:"admiral",k:"A-658C707C6C03DDDF8531B67E-1",P:"QS02NThDNzA3"}',
				),
			},
		},
	]);
	// a word in a list of brands is not the tag
	const found = names(
		detect(
			page({
				script: scripts('e.os(e.s,1,["admiral","asko",5246,"electrolux"])'),
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Admiral"));
});

// found by counting the outside hosts the 10,000 crawled sites load files from
test("Lotame, Spotify Pixel, Yahoo Ads, Yahoo! JAPAN Ads, Brandmetrics, Quora Pixel, MNTN, from their scripts and calls", () => {
	finds([
		{
			name: "Lotame",
			page: {
				resources: ["https://tags.crwdcntrl.net/lt/c/16576/sync.min.js"],
			},
		},
		{
			name: "Spotify Pixel",
			page: { resources: ["https://pixel.byspotify.com/ping.min.js"] },
		},
		{
			name: "Spotify Pixel",
			page: {
				resources: [
					"https://pixels.spotify.com/v1/config/74aa860be1ac479f9c2bd8452c61217d",
				],
			},
		},
		{
			name: "Yahoo Ads",
			page: { resources: ["https://s.yimg.com/wi/ytc.js"] },
		},
		{
			name: "Yahoo! JAPAN Ads",
			page: { resources: ["https://s.yimg.jp/images/listing/tool/cv/ytag.js"] },
		},
		{
			name: "Yahoo! JAPAN Ads",
			page: { resources: ["https://yads.c.yimg.jp/js/yads-async.js"] },
		},
		{
			name: "Brandmetrics",
			page: {
				resources: [
					"https://cdn.brandmetrics.com/tag/7448fa50-d658-48ce-a6d6-549fa49981d7/20_minuten.js",
				],
			},
		},
		{
			name: "Quora Pixel",
			page: { resources: ["https://a.quora.com/qevents.js"] },
		},
		{
			name: "Quora Pixel",
			page: {
				resources: [
					"https://q.quora.com/_/ad/8589b2fa8c6a41b3a7b07aaf5c6c8ea1/pixel?j=1",
				],
			},
		},
		{
			name: "MNTN",
			page: {
				resources: ["https://dx.mountain.com/spx?dxver=4.0.0&shaid=42327"],
			},
		},
	]);
});

test("Lotame is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://bcp.crwdcntrl.net/6/map?xcid=16576",
					"https://www.lotame.com/panorama-id/",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Lotame"), found.join(", "));
});

test("Spotify Pixel is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://open.spotify.com/embed/track/4uLU6hMCjMI75M1A2tKUQC",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Spotify Pixel"), found.join(", "));
});

test("Yahoo Ads is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://s.yimg.com/cv/apiv2/default/icons/favicon_y19_32x32.ico",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Yahoo Ads"), found.join(", "));
});

test("Yahoo! JAPAN Ads is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: ["https://s.yimg.jp/images/top/sp2/cmn/logo-ns-131205.png"],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Yahoo! JAPAN Ads"), found.join(", "));
});

test("Brandmetrics is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.brandmetrics.com/insights"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Brandmetrics"), found.join(", "));
});

test("Quora Pixel is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.quora.com/What-is-a-pixel"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Quora Pixel"), found.join(", "));
});

test("MNTN is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://mountain.com/blog/"] }), technologies),
	);
	assert.ok(!found.includes("MNTN"), found.join(", "));
});

// a second batch from the same count of outside hosts
test("ExoClick, Pubstack, TechTarget, Podscribe, AdRoll, LINE Tag, Adnami, Influ2, from their scripts and calls", () => {
	finds([
		{
			name: "ExoClick",
			page: { resources: ["https://a.magsrv.com/ad-provider.js"] },
		},
		{
			name: "ExoClick",
			page: { resources: ["https://a.pemsrv.com/popunder1000.js"] },
		},
		{
			name: "Pubstack",
			page: {
				resources: [
					"https://boot.pbstck.com/v1/tag/f0b7ab5f-140d-42a6-9fbb-821a457e7834",
				],
			},
		},
		{
			name: "TechTarget",
			page: { resources: ["https://trk.techtarget.com/tracking.js"] },
		},
		{
			name: "Podscribe",
			page: { resources: ["https://cdn.pdst.fm/ping.min.js"] },
		},
		{
			name: "AdRoll",
			page: { resources: ["https://s.adroll.com/j/roundtrip.js"] },
		},
		{
			name: "LINE Tag",
			page: {
				resources: [
					"https://d.line-scdn.net/n/line_tag/public/release/v1/lt.js",
				],
			},
		},
		{
			name: "Adnami",
			page: {
				resources: ["https://macro.adnami.io/macro/gen/adsm.macro.rmb.js"],
			},
		},
		{
			name: "Influ2",
			page: {
				resources: [
					"https://www.influ2.com/tracker?clid=5d736746-debc-4867-a81c-13c9b5eaf09e",
				],
			},
		},
	]);
});

test("ExoClick is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.exoclick.com/advertisers/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("ExoClick"), found.join(", "));
});

test("Pubstack is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://www.pubstack.io/blog"] }), technologies),
	);
	assert.ok(!found.includes("Pubstack"), found.join(", "));
});

test("TechTarget is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.techtarget.com/favicon.ico"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("TechTarget"), found.join(", "));
});

test("Podscribe is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://podscribe.com/blog"] }), technologies),
	);
	assert.ok(!found.includes("Podscribe"), found.join(", "));
});

test("AdRoll is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://d.adroll.com/cm/eyeota/out"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("AdRoll"), found.join(", "));
});

test("LINE Tag is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://static.line-scdn.net/liff/edge/2/sdk.js"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("LINE Tag"), found.join(", "));
});

test("Adnami is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.adnami.io/formats"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Adnami"), found.join(", "));
});

test("Influ2 is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://www.influ2.com/blog"] }), technologies),
	);
	assert.ok(!found.includes("Influ2"), found.join(", "));
});

// a third batch from the same count of outside hosts
test("GeoEdge, Awin, tvScientific, Browsi, Playwire, Skai, from their scripts and calls", () => {
	finds([
		{
			name: "GeoEdge",
			page: {
				resources: [
					"https://rumcdn.geoedge.be/9a6fad8b-677d-4f6f-b7b8-019a22603403/grumi-ip.js",
				],
			},
		},
		{ name: "Awin", page: { resources: ["https://www.dwin1.com/17823.js"] } },
		{
			name: "tvScientific",
			page: {
				resources: [
					"https://tvspix.com/t.png?&t=1796090535417&l=tvscientific-pix-o-8ff63cf6",
				],
			},
		},
		{
			name: "Browsi",
			page: {
				resources: ["https://cdn.browsiprod.com/bootstrap/bootstrap.js"],
			},
		},
		{
			name: "Playwire",
			page: {
				resources: [
					"https://config.playwire.com/1024309/v2/websites/72721/styles.css",
				],
			},
		},
		{
			name: "Skai",
			page: {
				resources: [
					"https://resources.xg4ken.com/js/v2/ktag.js?tid=KT-N42DA-3EC",
				],
			},
		},
	]);
});

test("GeoEdge is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://wrappers.geoedge.be/wrapper.html"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("GeoEdge"), found.join(", "));
});

test("Awin is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.awin.com/gb/how-it-works"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Awin"), found.join(", "));
});

test("tvScientific is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.tvscientific.com/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("tvScientific"), found.join(", "));
});

test("Browsi is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://cdn.browsiprod.com/web-vitals/web-vitals-4.2.4.js",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Browsi"), found.join(", "));
});

test("Playwire is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({
				resources: [
					"https://config.playwire.com/audience_segments/config.json",
				],
			}),
			technologies,
		),
	);
	assert.ok(!found.includes("Playwire"), found.join(", "));
});

test("Skai is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://skai.io/"] }), technologies),
	);
	assert.ok(!found.includes("Skai"), found.join(", "));
});

// a fourth batch from the same count of outside hosts
test("Assertive Yield, MicroAd, FLUX, Trackonomics, Nativo, Clickagy, iSpot.tv, AppLovin, SmartNews Ads, Simpli.fi, from their scripts and calls", () => {
	finds([
		{
			name: "Assertive Yield",
			page: { resources: ["https://event.ay.delivery/pageview"] },
		},
		{
			name: "MicroAd",
			page: { resources: ["https://cdn.microad.jp/js/track.js"] },
		},
		{
			name: "MicroAd",
			page: {
				resources: ["https://cdn.microad.jp/compass/compass2.js?v=1.20.4"],
			},
		},
		{
			name: "FLUX",
			page: {
				resources: ["https://flux-cdn.com/client/gmo/flux_pointtown_AS.min.js"],
			},
		},
		{
			name: "Trackonomics",
			page: {
				resources: [
					"https://cdn-magiclinks.trackonomics.net/client/static/v2/condenast_eujdmc753_arstechnica.js",
				],
			},
		},
		{ name: "Nativo", page: { resources: ["https://s.ntv.io/serve/load.js"] } },
		{
			name: "Clickagy",
			page: {
				resources: ["https://tags.clickagy.com/data.js?rnd=62fe5c0e6ad96"],
			},
		},
		{
			name: "iSpot.tv",
			page: {
				resources: ["https://pt.ispot.tv/v2/TC-3681-1.gif?app=web&type=visit"],
			},
		},
		{ name: "AppLovin", page: { resources: ["https://s.axon.ai/pixel.js"] } },
		{
			name: "SmartNews Ads",
			page: { resources: ["https://cdn.smartnews-ads.com/i/pixel.js"] },
		},
		{
			name: "Simpli.fi",
			page: {
				resources: [
					"https://tag.simpli.fi/sifitag/a2199230-2230-4af5-9652-7887d49e9efc",
				],
			},
		},
	]);
});

test("Assertive Yield is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://pbs-us-east.ay.delivery/openrtb2/auction"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Assertive Yield"), found.join(", "));
});

test("MicroAd is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://s-rtb-pb.send.microad.jp/prebid"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("MicroAd"), found.join(", "));
});

test("FLUX is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://flux.jp/"] }), technologies),
	);
	assert.ok(!found.includes("FLUX"), found.join(", "));
});

test("Trackonomics is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.trackonomics.net/"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Trackonomics"), found.join(", "));
});

test("Nativo is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://exchange.postrelease.com/prebid"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Nativo"), found.join(", "));
});

test("Clickagy is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://hemsync.clickagy.com/external/hasHashes"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("Clickagy"), found.join(", "));
});

test("iSpot.tv is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://www.ispot.tv/manifest.json"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("iSpot.tv"), found.join(", "));
});

test("AppLovin is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(
			page({ resources: ["https://cms-assets.axon.ai/fonts/font.woff2"] }),
			technologies,
		),
	);
	assert.ok(!found.includes("AppLovin"), found.join(", "));
});

test("SmartNews Ads is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://ads.smartnews.com/"] }), technologies),
	);
	assert.ok(!found.includes("SmartNews Ads"), found.join(", "));
});

test("Simpli.fi is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://i.simpli.fi/dpx"] }), technologies),
	);
	assert.ok(!found.includes("Simpli.fi"), found.join(", "));
});

// from the fourth batch of the same count of outside hosts
test("Sophi, from its script", () => {
	finds([
		{
			name: "Sophi",
			page: {
				resources: [
					"https://cdn.sophi.io/assets/demeter/1/stable/2912300655.js",
				],
			},
		},
	]);
});

test("Sophi is not found from its own site, or another file on its hosts", () => {
	const found = names(
		detect(page({ resources: ["https://www.sophi.io/"] }), technologies),
	);
	assert.ok(!found.includes("Sophi"), found.join(", "));
});

test("Criteo, from the ids it shares through Google Ad Manager", () => {
	finds([
		{
			name: "Criteo",
			page: {
				resources: ["https://static.criteo.net/js/ld/publishertag.ids.js"],
			},
		},
	]);
});

test("4 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{ name: "Revive Adserver", page: { js: { reviveAsync: true } } },
		{ name: "Commanders Act", page: { js: { tc_vars: true } } },
		{
			name: "TrafficStars",
			page: { resources: ["https://cdn.tsyndicate.com/sdk/v1/bi.js"] },
		},
		{ name: "AdSense for Search", page: { js: { _googCsa: true } } },
	]);
});

test("4 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "AdOcean",
			page: { resources: ["https://indexhu.adocean.pl/files/js/ado.js"] },
		},
		{
			name: "JuicyAds",
			page: { resources: ["https://poweredby.jads.co/js/jads.js"] },
		},
		{
			name: "Smaato",
			page: { resources: ["https://prebid.ad.smaato.net/oapi/prebid"] },
		},
		{
			name: "i-mobile",
			page: {
				resources: [
					"https://imp-adedge.i-mobile.co.jp/script/v1/spot.js?20220104",
				],
			},
		},
	]);
});

test("76 technologies from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "ID5",
			page: { resources: ["https://cdn.delivrfy.cloud/api/1.0/esp.js"] },
		},
		{
			name: "Yahoo ConnectID",
			page: {
				resources: ["https://connectid.analytics.yahoo.com/connectId-gpt.js"],
			},
		},
		{
			name: "LiveIntent",
			page: { resources: ["https://d-code.liadm.com/did-004q.min.js"] },
		},
		{ name: "Unified ID 2.0", page: { js: { "__uid2.callbacks": true } } },
		{ name: "European Unified ID", page: { js: { "__euid.callbacks": true } } },
		{
			name: "Optable",
			page: {
				resources: [
					"https://raptive.solutions.cdn.optable.co/public-assets/raptive-sdk-qa-pr-91.js",
				],
			},
		},
		{
			name: "Audigent",
			page: {
				resources: [
					"https://cdn.hadronid.net/hadron.js?url=https%3A%2F%2Fwww.365scores.com%2F&ref=&_it=amazon&partner_id=405",
				],
			},
		},
		{
			name: "Bombora",
			page: { resources: ["https://ml314.com/tag.aspx?1311"] },
		},
		{
			name: "Intimate Merger",
			page: { resources: ["https://dmp.im-apps.net/sdk/im-uid.js"] },
		},
		{
			name: "Anonymised",
			page: {
				resources: [
					"https://static.anonymised.io/light/loader.js?ref=prebid&d=www.365scores.com",
				],
			},
		},
		{
			name: "Epsilon",
			page: {
				resources: [
					"https://secure.cdn.fastclick.net/js/pubcid/latest/pubcid.min.js",
				],
			},
		},
		{
			name: "Novatiq",
			page: {
				resources: [
					"https://cdn.fusion-platform.com/static/js/novatiq_gam_integration.min.js",
				],
			},
		},
		{
			name: "Tapad",
			page: {
				resources: [
					"https://tag.tapad.com/accounts/108/tags/mHvMWNT/events?data.CampaignID=304C&data.Channel=bhg&data.CreativeID=&data.Placement=&data.Keyword=&data.Medium=&data.Source=5509366&data.PageName=www.bhg.com%2F&data.Event=&data.Key1=5509366&data.Key2=&data.Key3=&data.Key4=&data.Key5=&id.device_id.value=&response_type=pixel",
				],
			},
		},
		{
			name: "FullContact",
			page: { resources: ["https://tags.fullcontact.com/anon/fullcontact.js"] },
		},
		{
			name: "KickFire",
			page: { resources: ["https://twin-iq.kickfire.com/twin.js?15502"] },
		},
		{
			name: "Yandex Advertising Network",
			page: { resources: ["https://yandex.ru/ads/system/context.js"] },
		},
		{
			name: "Xandr",
			page: { resources: ["https://adsdk.microsoft.com/ast/ast.js"] },
		},
		{
			name: "Equativ",
			page: { resources: ["https://ced-ns.sascdn.com/diff/js/smart.js"] },
		},
		{
			name: "RTB House",
			page: {
				resources: ["https://tags.creativecdn.com/N4gGriNQLnEiJ4LG1T0L.js"],
			},
		},
		{
			name: "Teads",
			page: { resources: ["https://a.teads.tv/analytics/tag.js"] },
		},
		{
			name: "Geniee",
			page: {
				resources: ["https://cpt.geniee.jp/hb/v1/183972/52/wrapper.min.js"],
			},
		},
		{ name: "fluct", page: { resources: ["https://pdn.adingo.jp/p.js"] } },
		{
			name: "AdPushup",
			page: { resources: ["https://cdn.adpushup.com/46311/adpushup.js"] },
		},
		{
			name: "Nitro",
			page: { resources: ["https://s.nitropay.com/ads-874.js"] },
		},
		{
			name: "Aditude",
			page: {
				resources: [
					"https://edge.aditude.io/prebid/9.30.0.js?fork=1&v=73978c80d00bd772b1cb37e540591630&modules=WyIzM2Fjcm9zc0lkU3lzdGVtIiwiYWRpdHVkZSIsImFsbG93QWN0aXZpdGllcyIsImFwcG5leHVzQmlkQWRhcHRlciIsImNvbnNlbnRNYW5hZ2VtZW50IiwiY29uc2VudE1hbmFnZW1lbnRHcHAiLCJjb25zZW50TWFuYWdlbWVudFVzcCIsImNvbnZlcnNhbnRCaWRBZGFwdGVyIiwiY3JpdGVvSWRTeXN0ZW0iLCJmYWJyaWNrSWRTeXN0ZW0iLCJnZHByRW5mb3JjZW1lbnQiLCJncHRQcmVBdWN0aW9uIiwiaWQ1SWRTeXN0ZW0iLCJpZHhJZFN5c3RlbSIsIm9wZW54QmlkQWRhcHRlciIsIm9wc2NvQmlkQWRhcHRlciIsInB1YlByb3ZpZGVkSWRTeXN0ZW0iLCJydWJpY29uQmlkQWRhcHRlciIsInNjaGFpbiIsInNoYXJlZElkU3lzdGVtIiwidHRkQmlkQWRhcHRlciIsInVpZDJJZFN5c3RlbSIsInVuaWZpZWRJZFN5c3RlbSIsInplb3RhcElkUGx1c0lkU3lzdGVtIl0%3D",
				],
			},
		},
		{
			name: "Snigel",
			page: {
				resources: [
					"https://cdn.snigelweb.com/adengine/buchstaben.com/loader.js",
				],
			},
		},
		{
			name: "Adform",
			page: {
				resources: [
					"https://s2.adform.net/banners/scripts/st/trackpoint-async.js",
				],
			},
		},
		{
			name: "PubMatic",
			page: {
				resources: [
					"https://ads.pubmatic.com/AdServer/js/pwt/156926/817/pwt.js",
				],
			},
		},
		{
			name: "Adagio",
			page: { resources: ["https://script.4dex.io/a/latest/adagio.js"] },
		},
		{
			name: "Google Interactive Media Ads",
			page: {
				resources: ["https://imasdk.googleapis.com/js/sdkloader/ima3.js"],
			},
		},
		{
			name: "HubSpot Ads",
			page: { resources: ["https://js.hsadspixel.net/pixels.js"] },
		},
		{
			name: "Aniview",
			page: {
				resources: [
					"https://player.aniview.com/script/6.1/player.js?v=1&type=s&pid=5a16a1b928a0616e7966522d",
				],
			},
		},
		{
			name: "EX.CO",
			page: {
				resources: [
					"https://player.ex.co/player/abe66618-acdd-4a60-a652-9230e747c2dd",
				],
			},
		},
		{
			name: "Yieldlove",
			page: {
				resources: ["https://cdn-a.yieldlove.com/v2/yieldlove.js?bluewin.ch"],
			},
		},
		{
			name: "Publift",
			page: {
				resources: ["https://cdn.fuseplatform.net/prebid/IIQUniversalID.js"],
			},
		},
		{
			name: "Admicro",
			page: {
				resources: ["https://media1.admicro.vn/core/adm_tracking.js?id=1"],
			},
		},
		{
			name: "Adcash",
			page: { resources: ["https://acscdn.com/script/suv5.js"] },
		},
		{
			name: "AdRiver",
			page: { resources: ["https://content.adriver.ru/AdRiverFPS.js"] },
		},
		{
			name: "AdRecover",
			page: {
				resources: [
					"https://delivery.adrecover.com/block.jpg?ts=1797179521807",
				],
			},
		},
		{
			name: "TrafficJunky",
			page: {
				resources: [
					"https://static.trafficjunky.com/invocation/embeddedads/production/embeddedads.es6.min.js?v=2026-12-13",
				],
			},
		},
		{
			name: "Performax",
			page: {
				resources: [
					"https://cdn.performax.cz/px2/flexo.js?aab=ulite_loaderv4.44.0",
				],
			},
		},
		{
			name: "ADMAN",
			page: { resources: ["https://static.adman.gr/adman.js"] },
		},
		{
			name: "Membrana Media",
			page: {
				resources: [
					"https://cdn.membrana.media/pub_scripts/common/ym-ga.js?ga_id=G-YXQBPW67SE",
				],
			},
		},
		{
			name: "Viously",
			page: { resources: ["https://cdn.viously.com/js/sdk/meta.js"] },
		},
		{
			name: "Sparteo",
			page: { resources: ["https://sync.sparteo.com/crossfire.js"] },
		},
		{
			name: "Roxot",
			page: {
				resources: [
					"https://cdn-c.skcrtxr.com/wrapper/js/rp-core-engine.js?v=s-327b51a6-10d7-4353-b384-44c726ea879a",
				],
			},
		},
		{
			name: "InsurAds",
			page: { resources: ["https://cdn.insurads.com/bootstrap/ZSQVGTJQ.js"] },
		},
		{
			name: "Mile",
			page: { resources: ["https://floors.atmtd.com/mgnt/adx-floors.js"] },
		},
		{
			name: "Onetag",
			page: {
				resources: [
					"https://get.s-onetag.com/b9b0d517-a3ef-4043-bfbc-abc88c44fdb9/tag.min.js",
				],
			},
		},
		{
			name: "Project Agora",
			page: { resources: ["https://paerlib.tech/libs/projectagora.min.js"] },
		},
		{
			name: "Wemass",
			page: {
				resources: [
					"https://service.wemass.com/dmp/d94422aa8614fd4bf4e0cafd66f9c097.js",
				],
			},
		},
		{
			name: "AdForge",
			page: { resources: ["https://scribe.adforge.io/index.js"] },
		},
		{
			name: "Ads Ninja",
			page: { resources: ["https://cdn.adsninja.ca/v12/init.js?v=5990592"] },
		},
		{
			name: "Curation Media",
			page: { resources: ["https://tag.durationmedia.net/pubs/1000297/dm.js"] },
		},
		{
			name: "Magellan AI",
			page: { resources: ["https://cdn.mgln.ai/pixel.min.js"] },
		},
		{
			name: "Veritonic",
			page: { resources: ["https://cdn.veritonic.com/static/vpr.min.js"] },
		},
		{
			name: "OnClickA",
			page: { resources: ["https://js.onclckmn.com/static/onclicka.js"] },
		},
		{
			name: "HProfits",
			page: { resources: ["https://stats.hprofits.com/advertisement.min.js"] },
		},
		{
			name: "Captify",
			page: { resources: ["https://p.cpx.to/p/20038/px.js"] },
		},
		{
			name: "Innovid",
			page: {
				resources: [
					"https://s-static.innovid.com/container-tag/js/b61afa26/tag.js?d=",
				],
			},
		},
		{
			name: "Nextdoor Ads",
			page: { resources: ["https://ads.nextdoor.com/public/pixel/ndp.js"] },
		},
		{
			name: "Stay22",
			page: { resources: ["https://scripts.stay22.com/letmeallez.js"] },
		},
		{
			name: "Viant",
			page: {
				resources: ["https://js.ipredictive.com/viant_universal_pixel.js"],
			},
		},
		{
			name: "Metadata.io",
			page: { resources: ["https://cdn.metadata.io/site-script.js"] },
		},
		{
			name: "Connexity",
			page: { resources: ["https://js.cnnx.link/roi/cnxtag-min.js?id=317764"] },
		},
		{
			name: "A8.net",
			page: { resources: ["https://statics.a8.net/a8sales/a8sales.js"] },
		},
		{
			name: "MGID",
			page: {
				resources: [
					"https://a.mgid.com/mgsensor.js?d=1797183809586&source=gtm",
				],
			},
		},
		{
			name: "AdFit",
			page: { resources: ["https://t1.daumcdn.net/kas/static/na.min.js"] },
		},
		{
			name: "Adnuntius",
			page: { resources: ["https://cdn.adnuntius.com/adn.js"] },
		},
		{
			name: "Clickio",
			page: { resources: ["https://s.clickiocdn.com/t/215795_wv.js"] },
		},
		{
			name: "optAd360",
			page: {
				resources: ["https://get.optad360.io/assets/js/prebid11.34.0.js"],
			},
		},
		{
			name: "Adhese",
			page: { resources: ["https://ads-adsanddata.adhese.com/json"] },
		},
		{ name: "Adscore", page: { resources: ["https://c.adsco.re/"] } },
		{
			name: "Vibe",
			page: {
				resources: [
					"https://t.vibe.co/pixel/s?aid=SILNSE&gid=GA1.2.180139555.1797177100&cid=e026f9a8-17e8-425d-abb5-877140d223a3&eid=7a470e32-6d21-48c3-9cec-3ad02e243fd0&a=page_view&ed=&v=gtm_1&url=https://www.acorns.com/&ref=&ts=1797177101259&trk=trkid&t=img",
				],
			},
		},
		{
			name: "Primis",
			page: {
				resources: ["https://live.primis.tech/live/liveView.php?s=121025"],
			},
		},
	]);
});

test("Google Reader Revenue Manager from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Google Reader Revenue Manager",
			page: { resources: ["https://news.google.com/swg/js/v1/publisher.js"] },
		},
	]);
});

test("names other scripts set on the same pages find none of the new ad technologies", () => {
	const found = names(
		detect(
			page({
				// Yandex Metrica's global, a site's own `ats` and `sas`, and Smart
				// AdServer's bidder in a Prebid auction
				js: { "Ya._metrika": true, ats: { version: "1" }, sas: true },
				resources: ["https://prg.smartadserver.com/prebid/v1"],
			}),
			technologies,
		),
	);
	for (const name of ["Yandex Advertising Network", "LiveRamp", "Equativ"])
		assert.ok(!found.includes(name), name);
});

test("OpenX, PubMatic and RTB House from the ids they share through Google Ad Manager", () => {
	finds([
		{ name: "OpenX", page: { resources: ["https://oa.openxcdn.net/esp.js"] } },
		{
			name: "PubMatic",
			page: {
				resources: ["https://ads.pubmatic.com/AdServer/js/google-esp.js"],
			},
		},
		{
			name: "RTB House",
			page: {
				resources: [
					"https://invstatic101.creativecdn.com/encrypted-signals/encrypted-tag-g.js",
				],
			},
		},
	]);
});

test("new signals for ad technologies already in the catalog, from the crawl of the top 10,000 sites", () => {
	finds([
		{
			name: "LiveRamp",
			page: {
				resources: [
					"https://launchpad.privacymanager.io/latest/launchpad.bundle.js",
				],
			},
		},
		{ name: "LiveRamp", page: { js: { "ats.retrieveEnvelope": true } } },
		{
			name: "Amazon Ads",
			page: {
				resources: ["https://client.aps.amazon-adsystem.com/publisher.js"],
			},
		},
		{
			name: "X Pixel",
			page: { resources: ["https://platform.twitter.com/oct.js"] },
		},
		{ name: "ExoClick", page: { js: { "ExoLoader.serve": true } } },
		{
			name: "Confiant",
			page: {
				resources: [
					"https://cdn.confiant-integrations.net/gptprebidnative/202611121858/wrap.js",
				],
			},
		},
		{
			name: "Integral Ad Science",
			page: { resources: ["https://cdn.adsafeprotected.com/iasPET.1.js"] },
		},
		{
			name: "Assertive Yield",
			page: {
				resources: ["https://txtgrwfyolwcfrh7a.ay.delivery/client-v2.js"],
			},
		},
		{
			name: "Playwire",
			page: { resources: ["https://cdn.intergient.com/1023174/71134/ramp.js"] },
		},
		{
			name: "Cookiebot",
			page: {
				resources: ["https://consentcdn.cookiebot.com/sdk/bc-v5.min.html"],
			},
		},
		{
			name: "Wunderkind",
			page: {
				resources: [
					"https://assets.bounceexchange.com/assets/smart-tag/versioned/inbox-v2_f73dad2942eb5f670a0dcf2df7b37067.br.js",
				],
			},
		},
		{
			name: "Genesys Cloud",
			page: {
				resources: [
					"https://api-cdn.mypurecloud.jp/webdeployments/v1/deployments/c27537ca-0496-47c0-a693-b47553519fc1/domains.json",
				],
			},
		},
	]);
});

test("Evolok from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Evolok",
			page: {
				resources: [
					"https://static.vocstatic.com/voonto2/2.26.4/evolok-notice.js",
				],
			},
		},
	]);
});

test("Tolstoy Comments from the crawl of the top 10,000 sites, from what one of them left", () => {
	finds([
		{
			name: "Tolstoy Comments",
			page: {
				resources: [
					"https://web.tolstoycomments.com/sitejs/app.js?i=tolstoycomments&x=6289&t=1797182064916",
				],
			},
		},
	]);
});

test("Refersion, from its affiliate tracker", () => {
	finds([
		{
			name: "Refersion",
			page: { resources: ["https://cdn.refersion.com/refersion.js"] },
		},
		{
			name: "Refersion",
			page: { resources: ["https://tracking.refersion.com/start"] },
		},
	]);
});

test("a function that waits for Refersion is not Refersion", () => {
	const found = names(
		detect(
			page({
				resources: ["https://www.refersion.com/logo.svg"],
				js: { site_guardRefersionPageload: true },
			}),
			technologies,
		),
	);
	for (const name of ["Refersion"]) assert.ok(!found.includes(name), name);
});

// Phase 42: added from the December 2026 crawl.
test("each is found from what the crawled sites show of it", () => {
	finds([
		{
			name: "Index Exchange",
			page: {
				resources: [
					"https://js-sec.indexww.com/ht/p/189460-208271681629377.js",
				],
			},
		},
		{
			name: "Sovrn",
			page: { resources: ["https://cdn.viglink.com/api/vglnk.js"] },
		},
		{ name: "Kargo", page: { js: { "kargoSpotlight.cmd": true } } },
		{
			name: "Media.net",
			page: {
				resources: [
					"https://warp.media.net/js/tags/clientag.js?cid=8CUVKC7DH&dn=www.medscape.com",
				],
			},
		},
		{
			name: "Media.net",
			page: {
				resources: ["https://contextual.media.net/dmedianet.js?cid=8CU1M38OA"],
			},
		},
		{
			name: "Media.net",
			page: {
				resources: [
					"https://hbx.media.net/bxl.js?cid=8CU5TMPJ1&dn=trilltrill.jp",
				],
			},
		},
		{
			name: "Seedtag",
			page: { resources: ["https://t.seedtag.com/t/5993-5854-01.js"] },
		},
		{
			name: "Seedtag",
			page: {
				resources: ["https://t.seedtag.com/c/bootstrap.js?1797183631727"],
			},
		},
		{
			name: "TransUnion TruAudience",
			page: {
				resources: [
					"https://js.agkn.com/prod/v0/tag.js?_rnd=0.10363914825707587",
				],
			},
		},
		{
			name: "TransUnion TruAudience",
			page: { resources: ["https://aa.agkn.com/adscores/g.js?sid=9212284698"] },
		},
		{
			name: "Basis",
			page: { resources: ["https://cdn01.basis.net/assets/up.js?um=0"] },
		},
		{
			name: "Zeta Global",
			page: { resources: ["https://c1.rfihub.net/js/tc.min.js"] },
		},
		{
			name: "Zeta Global",
			page: {
				resources: [
					"https://live.rezync.com/sync?c=16b6410431b6374e780104abb0443ca8&p=43bbb575073efc4c0df12f7754f30adc&k=rolling-stone-universal-pixel&gpp=DBABL",
				],
			},
		},
		{
			name: "MediaMath",
			page: {
				resources: [
					"https://pixel.mathtag.com/event/js?mt_id=1537607&mt_adid=244333",
				],
			},
		},
		{
			name: "PulsePoint",
			page: {
				resources: [
					"https://bh.contextweb.com/cp?p=8165&token=CDAQFOGSICE8&ch=1",
				],
			},
		},
		{
			name: "PulsePoint",
			page: {
				resources: [
					"https://bh.contextweb.com/cp?p=8581&pageurl=https%3A%2F%2Fwww.findlaw.com%2F",
				],
			},
		},
		{
			name: "Intent IQ",
			page: {
				resources: [
					"https://agent.intentiq.com/Agent/6.24/es6/Minified/IIQAgent.js",
				],
			},
		},
		{
			name: "Eskimi",
			page: { resources: ["https://sspjs.eskimi.com/esadt.js"] },
		},
		{
			name: "Eskimi",
			page: {
				resources: [
					"https://dsp-media.eskimi.com/assets/js/e/gtr.min.js?_=0.0.0.3",
				],
			},
		},
		{
			name: "AudienceOne",
			page: {
				resources: ["https://img.ak.impact-ad.jp/ut/a1/tracking.min.js"],
			},
		},
		{
			name: "AudienceOne",
			page: {
				resources: ["https://img.ak.impact-ad.jp/ut/529a7fe93612c59a_6460.js"],
			},
		},
		{
			name: "Supership",
			page: {
				resources: [
					"https://i.socdm.com/sdk/js/adg-script-loader.js?displayid=1&async=true&id=188254",
				],
			},
		},
		{
			name: "Supership",
			page: { resources: ["https://i.socdm.com/s/so_sg.js?sgid=75199"] },
		},
		{
			name: "Supership",
			page: { resources: ["https://tg.socdm.com/sa/js?said=sg75199-s&t=1"] },
		},
		{
			name: "Logicad",
			page: { resources: ["https://cd.ladsp.com/script/pixel2.js"] },
		},
		{
			name: "Logicad",
			page: { resources: ["https://cd.ladsp.com/script/pb_pixel2_p_delay.js"] },
		},
		{
			name: "adstir",
			page: { resources: ["https://js.ad-stir.com/js/adstir.js?20130527"] },
		},
		{
			name: "adstir",
			page: { resources: ["https://bypass.ad-stir.com/mk?group_id=15738"] },
		},
		{
			name: "AnyMind",
			page: { resources: ["https://anymind360.com/js/3267/ats.js"] },
		},
		{ name: "AnyMind", page: { js: { anymindTS: true } } },
		{
			name: "NAINS AFFILIATE",
			page: { resources: ["https://trj.valuecommerce.com/vclp.js"] },
		},
		{
			name: "NAINS AFFILIATE",
			page: { resources: ["https://aml.valuecommerce.com/vcdal.js"] },
		},
		{
			name: "ACCESSTRADE",
			page: { resources: ["https://h.accesstrade.net/js/nct/lp.min.js"] },
		},
		{
			name: "Kueez",
			page: { resources: ["https://static.kueezrtb.com/latest.js"] },
		},
		{
			name: "Opti Digital",
			page: {
				resources: ["https://scripts.opti-digital.com/modules/?site=euronews"],
			},
		},
		{
			name: "Opti Digital",
			page: {
				resources: [
					"https://optiyield.opti-digital.com/pfc/web/sdk?version=4.0.37",
				],
			},
		},
		{
			name: "Relevant Digital",
			page: {
				resources: [
					"https://apps-cdn.relevant-digital.com/static/tags/69675757c99ad446d71ff704.js",
				],
			},
		},
		{
			name: "Relevant Digital",
			page: { js: { "relevantDigital.moduleQueue": true } },
		},
		{
			name: "The Moneytizer",
			page: { resources: ["https://ads.themoneytizer.com/s/gen.js?type=3"] },
		},
		{
			name: "The Moneytizer",
			page: {
				resources: [
					"https://ads.themoneytizer.com/s/requestform.js?siteId=128335&formatId=3",
				],
			},
		},
		{
			name: "Hubvisor",
			page: {
				resources: [
					"https://cdn.hubvisor.io/wrapper/01DBFDB3G8049RQWPA1JZ2HSH5/hubvisor.js",
				],
			},
		},
		{
			name: "Adapex",
			page: { resources: ["https://cdn.adapex.io/hb/aaw.macworld.js"] },
		},
		{ name: "Setupad", page: { resources: ["https://stpd.cloud/saas/3223"] } },
		{
			name: "Orange Click Media",
			page: {
				resources: ["https://cdn.orangeclickmedia.com/tech/v3.lifo.gr/ocm.js"],
			},
		},
		{
			name: "Orange Click Media",
			page: {
				resources: [
					"https://cdn.orangeclickmedia.com/tech/libs/ocm_iab_compliance.js",
				],
			},
		},
		{
			name: "Moloco",
			page: { resources: ["https://cdn.moloco.com/p/moloco-pixel.js"] },
		},
		{
			name: "ADITION",
			page: { resources: ["https://imagesrv.adition.com/js/srp.js"] },
		},
		{ name: "ADITION", page: { js: { Adition_Environment: true } } },
		{
			name: "ADKAORA",
			page: {
				resources: [
					"https://cdn.adkaora.space/radiopopular/generic/prod/adk-init.js",
				],
			},
		},
		{
			name: "Adtriba",
			page: { resources: ["https://cdn.adtriba.com/v2/adtriba.js"] },
		},
		{
			name: "Weborama",
			page: {
				resources: [
					"https://cstatic.weborama.com/bigsea/contextual/v1/weboctx.min.js",
				],
			},
		},
		{
			name: "Weborama",
			page: {
				resources: [
					"https://cstatic.weborama-tech.ru/js/wam/customers/wamfactory_dpm.wildcard.min.js?rnd=1797164593782",
				],
			},
		},
		{
			name: "mediarithmics",
			page: {
				resources: ["https://static.mediarithmics.com/tag/2/tag.min.js"],
			},
		},
		{
			name: "zeotap",
			page: { resources: ["https://content.zeotap.com/sdk/zeotap.min.js"] },
		},
		{
			name: "Resonate",
			page: {
				resources: [
					"https://cdn.resonate.com/analytics.js/v1/101188123/analytics-xp.min.js",
				],
			},
		},
		{
			name: "Sojern",
			page: {
				resources: [
					"https://static.sojern.com/sdk/latest/sojern.min.js?ccu=usd&pc=home",
				],
			},
		},
		{
			name: "Rockerbox",
			page: { resources: ["https://getrockerbox.com/assets/wxyz.js"] },
		},
		{
			name: "Rockerbox",
			page: { resources: ["https://ryfw5nvu.avast.com/assets/wxyz.rb.js"] },
		},
		{
			name: "Adobe Advertising",
			page: {
				resources: [
					"https://www.everestjs.net/static/le/last-event-tag-latest.min.js",
				],
			},
		},
		{
			name: "HUMAN Malvertising Defense",
			page: {
				resources: ["https://cadmus.script.ac/d23sa75evsxrsv/script.js"],
			},
		},
		{
			name: "HUMAN Malvertising Defense",
			page: { resources: ["https://cadmus2.script.ac/s/fs01/main.js"] },
		},
		{
			name: "FouAnalytics",
			page: {
				resources: [
					"https://api.fouanalytics.com/api/init-45769m3ig7mowt02surf.js",
				],
			},
		},
		{
			name: "Lunio",
			page: {
				resources: [
					"https://client.prod.mplat-ppcprotect.com/qOpeZycmzA2fE4wEzONYIUenJV0HKqsY7dzai25U_js.js",
				],
			},
		},
		{
			name: "fraud0",
			page: {
				resources: [
					"https://api.fraud0.com/api/v2/fz.js?cid=c5f4f7ca-62b5-4741-907f-4adbb72445da",
				],
			},
		},
		{
			name: "Monetag",
			page: {
				resources: [
					"https://luugy.com/5/12419281/?oo=1&js_build=iclick-v1.2041.0&userId=08040ba78fe04414fa0f4b576bf688ee",
				],
			},
		},
		{ name: "Clickadu", page: { js: { zfgcodeloadedonclick: true } } },
		{ name: "Clickadu", page: { js: { zfgcodeloadedbanner: true } } },
		{
			name: "Clickadu",
			page: { resources: ["https://adv1.clickadu.net/bn.js"] },
		},
		{
			name: "VK Ads",
			page: { resources: ["https://ad.mail.ru/static/ads-async.js"] },
		},
		{
			name: "Navegg",
			page: { resources: ["https://tag.navdmp.com/universal.min.js"] },
		},
		{ name: "Navegg", page: { js: { naveggReady: true } } },
		{
			name: "popIn",
			page: { resources: ["https://api.popin.cc/searchbox/mdpr.js"] },
		},
		{
			name: "Zemanta",
			page: { resources: ["https://js-tag.zemanta.com/zcpt.js"] },
		},
		{
			name: "Partnerize",
			page: { resources: ["https://container.pepperjam.com/2314855298.js"] },
		},
		{
			name: "ShareASale",
			page: {
				resources: [
					"https://static.shareasale.com/json/shopify/shareasale-tracking.js?sasmid=101990&ssmtid=19038",
				],
			},
		},
		{
			name: "CJ Affiliate",
			page: { resources: ["https://www.mczbf.com/tags/176838293508/tag.js"] },
		},
		{
			name: "Tradedoubler",
			page: { resources: ["https://swrap.tradedoubler.com/wrap?id=12029"] },
		},
		{
			name: "Tradedoubler",
			page: { resources: ["https://svht.tradedoubler.com/tr_sdk.js"] },
		},
		{
			name: "Tradedoubler",
			page: {
				resources: [
					"https://hst.tradedoubler.com/file/47446/landingPageGTM_min.js",
				],
			},
		},
		{
			name: "Webgains",
			page: { resources: ["https://analytics.webgains.io/clk.min.js"] },
		},
		{
			name: "Howl",
			page: { resources: ["https://static.narrativ.com/tags/motorola.js"] },
		},
		{
			name: "Dianomi",
			page: { resources: ["https://www.dianomi.com/js/contextfeed.js"] },
		},
		{
			name: "Dianomi",
			page: {
				resources: [
					"https://www.dianomi.com/partner/oilprices/js/dianomi-oilprices.js?v=2",
				],
			},
		},
		{
			name: "VDO.AI",
			page: { resources: ["https://a.vdo.ai/core/v-freejobalert/vdo.ai.js"] },
		},
		{
			name: "GMO SSP",
			page: { resources: ["https://cdn.gmossp-sp.jp/js/async/g947881/gc.js"] },
		},
		{
			name: "GMO SSP",
			page: {
				resources: ["https://cdn.gmossp-sp.jp/ads/loader.js?space_id=80268"],
			},
		},
		{ name: "TAXEL", page: { resources: ["https://cdn.taxel.jp/369/mg.js"] } },
		{
			name: "Adskeeper",
			page: { resources: ["https://jsc.adskeeper.com/site/1043269.js"] },
		},
		{
			name: "Adskeeper",
			page: {
				resources: ["https://a.adskeeper.com/mgsensor.js?d=1797699391620"],
			},
		},
		{
			name: "Mobon",
			page: {
				resources: [
					"https://www.mediacategory.com/script/common/media/1054176",
				],
			},
		},
		{
			name: "Mobon",
			page: { resources: ["https://img.mobon.net/js/common/HawkEyesMaker.js"] },
		},
		{ name: "Mobon", page: { js: { "Mobon.aDMakerObject": true } } },
		{
			name: "PopCash",
			page: { resources: ["https://cdn.popcash.net/show.js"] },
		},
		{
			name: "Retargetly",
			page: { resources: ["https://api.retargetly.com/loader?id=3338"] },
		},
		{
			name: "Travel Audience",
			page: { resources: ["https://ads.travelaudience.com/js/ta.js"] },
		},
		{ name: "AMoAd", page: { resources: ["https://j.amoad.com/js/click.js"] } },
		{ name: "LOGLY", page: { resources: ["https://dsp.logly.co.jp/seg.js"] } },
		{
			name: "LOGLY",
			page: {
				resources: [
					"https://l.logly.co.jp/lift.json?adspot_id=4284229&widget_id=173874",
				],
			},
		},
		{
			name: "Preciso",
			page: {
				resources: ["https://cdn.preciso.net/aud/clientjs/ptag.js?7588"],
			},
		},
		{
			name: "Affilimate",
			page: {
				resources: [
					"https://snippet.affilimate.io/affilimate-sm.js?v=e556d5646b",
				],
			},
		},
		{
			name: "Affiliatly",
			page: {
				resources: [
					"https://static.affiliatly.com/v3/affiliatly_subdomain.js?affiliatly_code=AF-1064217",
				],
			},
		},
		{
			name: "Tapfiliate",
			page: { resources: ["https://script.tapfiliate.com/tapfiliate.js"] },
		},
		{
			name: "PartnerBoost",
			page: {
				resources: [
					"https://app.partnerboost.com/brand/track.2.0.min.js?bid=85021",
				],
			},
		},
		{
			name: "AdMetricsPro",
			page: {
				resources: [
					"https://qd.admetricspro.com/js/biblehub/biblehub-revcatch.js",
				],
			},
		},
		{
			name: "AdinPlay",
			page: {
				resources: [
					"https://api.adinplay.com/libs/aiptag/pub/NWC/naughtyworms.com/tag.min.js",
				],
			},
		},
		{
			name: "Mantis",
			page: {
				resources: [
					"https://loader.mantis-intelligence.com/reachplc/loader.js",
				],
			},
		},
		{ name: "Optimera", page: { js: { optimeraInsights: true } } },
		{
			name: "Optimera",
			page: {
				resources: ["https://d15kdpgjg3unno.cloudfront.net/oPS.js?cid=25"],
			},
		},
		{ name: "Yieldbird", page: { js: { "Yieldbird.cmd": true } } },
		{
			name: "Yieldbird",
			page: {
				resources: [
					"https://cdn.qwtag.com/59179cdb-c881-49c2-9327-a2957847f55c/qw.js",
				],
			},
		},
		{
			name: "ArcSpan",
			page: { js: { "aspan_extern._arcspanDelivered": true } },
		},
		{
			name: "ArcSpan",
			page: {
				resources: [
					"https://silo58.p7cloud.net/as1.js?uri=https://www.cbr.com",
				],
			},
		},
		{ name: "Adsterra", page: { js: { "atOptions.key": true } } },
		{ name: "Stape", page: { resources: ["https://stapecdn.com/dtag/v9.js"] } },
		{
			name: "GA Connector",
			page: { resources: ["https://track.gaconnector.com/gaconnector.js"] },
		},
		{
			name: "AnyTrack",
			page: { resources: ["https://assets.anytrack.io/2EtaxdCuTwas.js"] },
		},
		{
			name: "InvestingChannel",
			page: { resources: ["https://u5.investingchannel.com/static/uat.js"] },
		},
		{
			name: "Jixie",
			page: {
				resources: ["https://scripts.jixie.media/jxpublisher_3_1.min.js"],
			},
		},
		{
			name: "Affinity",
			page: {
				resources: [
					"https://hbs.ph.affinity.com/v5/bikedekho.com/index.php?t=131117",
				],
			},
		},
		{
			name: "Affinity",
			page: {
				resources: [
					"https://hblib.ph.affinity.com/app/cfg.php?d=www.newindianexpress.com",
				],
			},
		},
		{
			name: "Qortex",
			page: {
				resources: [
					"https://tags.qortex.ai/bootstrapper?group-id=a3PmJ0rD2E6wwBHJVRNsuw",
				],
			},
		},
		{ name: "Hybrid", page: { resources: ["https://st.hybrid.ai/txsp.js"] } },
		{
			name: "Media Tradecraft",
			page: {
				resources: [
					"https://01.cdn.mediatradecraft.com/maxpreps/main/main.js?template=national_home",
				],
			},
		},
		{
			name: "Lupon Media",
			page: { resources: ["https://adxbid.info/kurir_rs_ofa.js"] },
		},
		{
			name: "Lupon Media",
			page: { resources: ["https://adxbid.info/rtd-www.24sata.hr.js"] },
		},
		{
			name: "忍者AdMax",
			page: {
				resources: [
					"https://adm.shinobi.jp/b/817b477da9ae5d3d4590bb5c2059f394?sid=6e9jw3rdv",
				],
			},
		},
		{
			name: "Flocktory",
			page: {
				resources: ["https://api.flocktory.com/v2/loader.js?site_id=3903"],
			},
		},
		{
			name: "First-id",
			page: {
				resources: ["https://cdn.first-id.fr/sdk/loader/loader-flex.min.js"],
			},
		},
		{
			name: "First-id",
			page: { resources: ["https://cdn.first-id.fr/sdk/loader/loader.min.js"] },
		},
		{
			name: "Sportradar Marketing Services",
			page: {
				resources: [
					"https://tm.ads.sportradar.com/dist/tag-manager.js?id=STM-AAAA2C",
				],
			},
		},
		{
			name: "Sportradar Marketing Services",
			page: {
				resources: ["https://tracker.ads.sportradar.com/dist/tracker.js"],
			},
		},
		{
			name: "Exit Bee",
			page: { resources: ["https://cdn.exitbee.com/xtb.min.js"] },
		},
		{
			name: "Ad-Shield",
			page: { resources: ["https://html-load.com/sdk.js"] },
		},
	]);
});

test("a look-alike is not it", () => {
	const cases = [
		{
			name: "Index Exchange",
			page: { resources: ["https://js-sec.indexww.com/um/ixmatch.html"] },
		},
		{
			name: "Index Exchange",
			page: { resources: ["https://htlb.casalemedia.com/openrtb/pbjs?s=1"] },
		},
		{
			name: "Sovrn",
			page: {
				resources: [
					"https://ap.lijit.com/www/sovrn_beacon_standalone/sovrn_standalone_beacon.js?iid=13385534",
				],
			},
		},
		{
			name: "Sovrn",
			page: { resources: ["https://api.viglink.com/api/sync.js?key=1"] },
		},
		{
			name: "Kargo",
			page: { resources: ["https://krk2.kargo.com/api/v1/prebid"] },
		},
		{ name: "Kargo", page: { js: { kargoSpotlight: true } } },
		{
			name: "Media.net",
			page: { resources: ["https://hbx.media.net/checksync.php?cid=1"] },
		},
		{
			name: "Media.net",
			page: { resources: ["https://prebid.media.net/rtb/prebid?cid=1"] },
		},
		{
			name: "Seedtag",
			page: { resources: ["https://s.seedtag.com/c/hb/bid"] },
		},
		{
			name: "Seedtag",
			page: { resources: ["https://cs.seedtag.com/cs.html"] },
		},
		{
			name: "TransUnion TruAudience",
			page: {
				resources: ["https://aa.agkn.com/adscores/g.pixel?sid=9212308278"],
			},
		},
		{
			name: "TransUnion TruAudience",
			page: { resources: ["https://fid.agkn.com/f"] },
		},
		{
			name: "Basis",
			page: {
				resources: [
					"https://pixel-sync.sitescout.com/connectors/optable/usersync",
				],
			},
		},
		{
			name: "Basis",
			page: { resources: ["https://example.com/assets/up.js"] },
		},
		{
			name: "Zeta Global",
			page: { resources: ["https://p.rfihub.com/cm?pub=1"] },
		},
		{
			name: "Zeta Global",
			page: { resources: ["https://live.rezync.com/sync?c=1"] },
		},
		{
			name: "MediaMath",
			page: { resources: ["https://pixel.mathtag.com/sync/iframe?mt_uuid=1"] },
		},
		{
			name: "MediaMath",
			page: { resources: ["https://pixel.mathtag.com/data/img?mt_id=1"] },
		},
		{
			name: "PulsePoint",
			page: { resources: ["https://bh.contextweb.com/visitormatch/prebid"] },
		},
		{
			name: "PulsePoint",
			page: { resources: ["https://bh.contextweb.com/bh/rtset?pid=1"] },
		},
		{
			name: "Intent IQ",
			page: {
				resources: [
					"https://sync.intentiq.com/profiles_engine/ProfilesEngineServlet?at=20",
				],
			},
		},
		{ name: "Intent IQ", page: { js: { "IntentIqObject.version": "6.122" } } },
		{ name: "Eskimi", page: { resources: ["https://ittpx.eskimi.com/sync"] } },
		{
			name: "Eskimi",
			page: { resources: ["https://ittr.eskimi.com/prebidjs"] },
		},
		{
			name: "AudienceOne",
			page: { resources: ["https://y.one.impact-ad.jp/push_sync"] },
		},
		{
			name: "AudienceOne",
			page: { resources: ["https://img.ak.impact-ad.jp/ut/pb.html"] },
		},
		{
			name: "Supership",
			page: { resources: ["https://tg.socdm.com/aux/idsync?proto=1"] },
		},
		{
			name: "Supership",
			page: { resources: ["https://d.socdm.com/adgen/prebid"] },
		},
		{
			name: "Logicad",
			page: { resources: ["https://um.ladsp.com/match/iframe"] },
		},
		{
			name: "Logicad",
			page: { resources: ["https://pb.ladsp.com/adrequest/prebid"] },
		},
		{
			name: "adstir",
			page: { resources: ["https://bypass.ad-stir.com/push_sync"] },
		},
		{ name: "adstir", page: { resources: ["https://ad.ad-stir.com/prebid"] } },
		{
			name: "AnyMind",
			page: { resources: ["https://anymindgroup.com/js/main.js"] },
		},
		{
			name: "AnyMind",
			page: { resources: ["https://example.com/js/anymind.js"] },
		},
		{
			name: "NAINS AFFILIATE",
			page: {
				resources: [
					"https://ad.jp.ap.valuecommerce.com/servlet/gifbanner?sid=1&pid=1",
				],
			},
		},
		{
			name: "ACCESSTRADE",
			page: { resources: ["https://h.accesstrade.net/sp/rr?rk=1"] },
		},
		{
			name: "Kueez",
			page: { resources: ["https://sync.kueezrtb.com/api/sync/iframe/"] },
		},
		{
			name: "Kueez",
			page: { resources: ["https://exchange.kueezrtb.com/prebid/multi/1"] },
		},
		{
			name: "Opti Digital",
			page: { resources: ["https://pbs.optidigital.com/cookie_sync"] },
		},
		{
			name: "Opti Digital",
			page: { resources: ["https://pbs.optidigital.com/bidder"] },
		},
		{
			name: "Relevant Digital",
			page: {
				resources: ["https://cluster4.relevant-digital.com/cookie_sync"],
			},
		},
		{ name: "Relevant Digital", page: { js: { relevantDigital: true } } },
		{
			name: "The Moneytizer",
			page: { resources: ["https://www.themoneytizer.com/js/gen.js"] },
		},
		{
			name: "Hubvisor",
			page: { resources: ["https://relay.hubvisor.io/v1/sync/big"] },
		},
		{
			name: "Adapex",
			page: {
				resources: ["https://adapex.io/wp-content/themes/adapex/main.js"],
			},
		},
		{
			name: "Setupad",
			page: { resources: ["https://prebid-stag.setupad.net/cookie_sync"] },
		},
		{
			name: "Setupad",
			page: { resources: ["https://setupad.com/wp-content/saas/1"] },
		},
		{
			name: "Orange Click Media",
			page: { resources: ["https://gargantua.orangeclickmedia.com/usync"] },
		},
		{
			name: "Moloco",
			page: {
				resources: [
					"https://rmp-cdn.moloco.com/platform/ASKUL/images/signed/1.png",
				],
			},
		},
		{
			name: "ADITION",
			page: {
				resources: ["https://dsp-cookie.adfarm1.adition.com/?network=1"],
			},
		},
		{
			name: "ADKAORA",
			page: { resources: ["https://adkaora.com/js/adk-init.js"] },
		},
		{
			name: "Adtriba",
			page: { resources: ["https://example.com/js/adtriba.js"] },
		},
		{
			name: "Weborama",
			page: {
				resources: [
					"https://redirect.frontend.weborama.fr/redirect/standard?url=1",
				],
			},
		},
		{
			name: "Weborama",
			page: { resources: ["https://cr-frontend.weborama-tech.ru/cr?key=1"] },
		},
		{
			name: "mediarithmics",
			page: {
				resources: [
					"https://cookie-matching.mediarithmics.com/v1/get_user_agent_id",
				],
			},
		},
		{
			name: "zeotap",
			page: {
				resources: ["https://spl.zeotap.com/mapper.js?zdid=1380&eventType=map"],
			},
		},
		{ name: "Resonate", page: { resources: ["https://ds.reson8.com/v1/p"] } },
		{
			name: "Sojern",
			page: {
				resources: ["https://static.sojern.com/cip/p/j78NerKP1syLlJXS.html"],
			},
		},
		{
			name: "Rockerbox",
			page: { resources: ["https://www.rockerbox.com/assets/main.js"] },
		},
		{
			name: "Rockerbox",
			page: { resources: ["https://example.com/assets/wxyz.js"] },
		},
		{
			name: "Adobe Advertising",
			page: { resources: ["https://cm.everesttech.net/cm/dd?d_uuid=1"] },
		},
		{
			name: "Adobe Advertising",
			page: { resources: ["https://sync-tm.everesttech.net/upi/pid/lons7jax"] },
		},
		{
			name: "HUMAN Malvertising Defense",
			page: { resources: ["https://i.clean.gg/1a"] },
		},
		{
			name: "HUMAN Malvertising Defense",
			page: {
				resources: ["https://sonar.script.ac/prebid/rtd.js?r=www.medscape.com"],
			},
		},
		{
			name: "FouAnalytics",
			page: { resources: ["https://fouanalytics.com/js/init.js"] },
		},
		{
			name: "Lunio",
			page: { resources: ["https://www.lunio.ai/js/client.js"] },
		},
		{
			name: "fraud0",
			page: { resources: ["https://www.fraud0.com/js/fz.js"] },
		},
		{
			name: "Monetag",
			page: {
				resources: ["https://my.rtmark.net/p.js?f=sync&lr=1&partner=a86cac3c"],
			},
		},
		{
			name: "Monetag",
			page: { resources: ["https://get.s-onetag.com/b9b0d517/tag.min.js"] },
		},
		{
			name: "Clickadu",
			page: { resources: ["https://www.clickadu.com/wp-content/bn.js"] },
		},
		{ name: "Clickadu", page: { js: { zfgloadedpopup: true } } },
		{
			name: "VK Ads",
			page: { resources: ["https://r.mradx.net/img/A6/1DD.svg"] },
		},
		{
			name: "VK Ads",
			page: { resources: ["https://privacy-cs.mail.ru/static/sync-loader.js"] },
		},
		{
			name: "Navegg",
			page: { resources: ["https://www.navegg.com/js/main.js"] },
		},
		{ name: "Navegg", page: { js: { navegg: true } } },
		{
			name: "popIn",
			page: { resources: ["https://discovery.popin.cc/js/main.js"] },
		},
		{ name: "Zemanta", page: { resources: ["https://p1.zemanta.com/p/1/2/"] } },
		{
			name: "Partnerize",
			page: { resources: ["https://www.pepperjam.com/js/main.js"] },
		},
		{
			name: "ShareASale",
			page: { resources: ["https://www.shareasale.com/r.cfm?b=1&u=2&m=3"] },
		},
		{
			name: "CJ Affiliate",
			page: { resources: ["https://www.mczbf.com/1/pageInfo"] },
		},
		{
			name: "CJ Affiliate",
			page: { resources: ["https://goto.sjv.io/xur/1"] },
		},
		{
			name: "Tradedoubler",
			page: { resources: ["https://impes.tradedoubler.com/imp?type=img"] },
		},
		{
			name: "Webgains",
			page: {
				resources: ["https://track.webgains.com/click.html?wgcampaignid=1"],
			},
		},
		{
			name: "Howl",
			page: { resources: ["https://shop-links.co/link/?publisher_slug=1"] },
		},
		{
			name: "Dianomi",
			page: { resources: ["https://www.dianomi.com/smartads.epl?id=1"] },
		},
		{
			name: "VDO.AI",
			page: { resources: ["https://www.vdo.ai/assets/js/vdo.min.js"] },
		},
		{
			name: "GMO SSP",
			page: { resources: ["https://cdn.gmossp-sp.jp/ads/receiver.html"] },
		},
		{
			name: "GMO SSP",
			page: { resources: ["https://sp.gmossp-sp.jp/hb/prebid/query.ad"] },
		},
		{ name: "TAXEL", page: { resources: ["https://example.com/369/mg.js"] } },
		{
			name: "Adskeeper",
			page: { resources: ["https://cm.adskeeper.com/m?cdsp=1"] },
		},
		{
			name: "Mobon",
			page: { resources: ["https://www.mobon.net/main/js/main.js"] },
		},
		{ name: "Mobon", page: { js: { Mobon: true } } },
		{
			name: "PopCash",
			page: { resources: ["https://popcash.net/assets/show.js"] },
		},
		{
			name: "Retargetly",
			page: { resources: ["https://api.retargetly.com/sync?pid=1"] },
		},
		{
			name: "Retargetly",
			page: { resources: ["https://app.retargetly.com/login"] },
		},
		{
			name: "Travel Audience",
			page: {
				resources: ["https://ads.travelaudience.com/google_pixel?google_gid=1"],
			},
		},
		{
			name: "AMoAd",
			page: { resources: ["https://www.amoad.com/js/click.js"] },
		},
		{ name: "LOGLY", page: { resources: ["https://sync.logly.co.jp/sg.gif"] } },
		{
			name: "Preciso",
			page: { resources: ["https://ck.2trk.info/rtb/user/usersync.aspx"] },
		},
		{
			name: "Affilimate",
			page: { resources: ["https://affilimate.com/snippet.js"] },
		},
		{
			name: "Affiliatly",
			page: { resources: ["https://www.affiliatly.com/js/main.js"] },
		},
		{
			name: "Tapfiliate",
			page: { resources: ["https://example.com/js/tapfiliate.js"] },
		},
		{
			name: "PartnerBoost",
			page: { resources: ["https://app.partnerboost.com/track/abc"] },
		},
		{
			name: "AdMetricsPro",
			page: { resources: ["https://www.admetricspro.com/js/main.js"] },
		},
		{
			name: "AdinPlay",
			page: { resources: ["https://adinplay.com/libs/aiptag.js"] },
		},
		{
			name: "Mantis",
			page: { resources: ["https://www.mantissolutions.com/loader.js"] },
		},
		{
			name: "Optimera",
			page: { resources: ["https://d15kdpgjg3unno.cloudfront.net/other.js"] },
		},
		{ name: "Optimera", page: { js: { optimera: true } } },
		{
			name: "Yieldbird",
			page: { resources: ["https://yieldbird.com/js/qw.js"] },
		},
		{ name: "Yieldbird", page: { js: { Yieldbird: true } } },
		{ name: "ArcSpan", page: { resources: ["https://arcspan.com/as1.js"] } },
		{ name: "ArcSpan", page: { js: { aspan_extern: true } } },
		{ name: "Adsterra", page: { js: { atOptions: true } } },
		{ name: "Stape", page: { resources: ["https://stape.io/js/dtag.js"] } },
		{
			name: "GA Connector",
			page: { resources: ["https://gaconnector.com/gaconnector.js"] },
		},
		{
			name: "AnyTrack",
			page: { resources: ["https://anytrack.io/assets/main.js"] },
		},
		{
			name: "InvestingChannel",
			page: { resources: ["https://u5.investingchannel.com/sync.html"] },
		},
		{ name: "Jixie", page: { resources: ["https://traid.jixie.io/sync"] } },
		{
			name: "Affinity",
			page: { resources: ["https://www.affinity.com/app/main.js"] },
		},
		{
			name: "Qortex",
			page: { resources: ["https://demand.qortex.ai/prebid"] },
		},
		{
			name: "Hybrid",
			page: { resources: ["https://dm.hybrid.ai/match?id=1"] },
		},
		{
			name: "Media Tradecraft",
			page: { resources: ["https://mediatradecraft.com/main.js"] },
		},
		{
			name: "Lupon Media",
			page: { resources: ["https://luponmedia.com/js/ofa.js"] },
		},
		{
			name: "忍者AdMax",
			page: { resources: ["https://sync.shinobi.jp/v2/sync/control"] },
		},
		{
			name: "忍者AdMax",
			page: {
				resources: [
					"https://x9.shinobi.jp/js-util/v2/bundle.js?v=20220117.1.20251222",
				],
			},
		},
		{
			name: "Flocktory",
			page: { resources: ["https://www.flocktory.com/loader.js"] },
		},
		{
			name: "First-id",
			page: {
				resources: [
					"https://cdn.first-id.fr/sdk/loader/loader-flex-no-tcf.min.js?id=T656dc5f8NdhGJ",
				],
			},
		},
		{
			name: "Sportradar Marketing Services",
			page: { resources: ["https://sportradar.com/dist/tag-manager.js"] },
		},
		{
			name: "Sportradar Marketing Services",
			page: { resources: ["https://cm.ads.sportradar.com/sync"] },
		},
		{
			name: "Exit Bee",
			page: { resources: ["https://example.com/cdn.exitbee.com/xtb.min.js"] },
		},
		{
			name: "Exit Bee",
			page: { resources: ["https://exitbee.com/assets/app.js"] },
		},
		{
			name: "Ad-Shield",
			page: { resources: ["https://example.com/html-load.com/sdk.js"] },
		},
		{
			name: "Ad-Shield",
			page: { resources: ["https://www.ad-shield.io/assets/app.js"] },
		},
	];
	for (const { name, page: overrides } of cases) {
		const found = names(detect(page(overrides), technologies));
		assert.ok(
			!found.includes(name),
			`${name} from ${JSON.stringify(overrides)}`,
		);
	}
});
