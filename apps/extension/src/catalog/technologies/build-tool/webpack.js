export default {
	id: "webpack",
	name: "Webpack",
	website: "https://webpack.js.org",
	npm: "webpack",
	category: "Build tool",
	signals: [
		{
			jsPrefix: "webpackChunk",
			// Names other companies' embedded scripts leave, which say nothing of
			// how the site is built. Each is on 5 or more sites of the December
			// 2026 crawl, and every file seen to leave it is that company's,
			// though some sites serve it from an address of their own. A name a
			// site's own code uses too, such as `webpackChunkweb`, stays out.
			except: [
				"webpackChunk:NRBA*", // New Relic, with its version
				"webpackChunkNRBA*",
				"webpackChunkDidomi",
				"webpackChunk_marfeel_marfeel_sdk",
				"webpackChunk_segment_analytics_next",
				"webpackChunkDestination", // Segment's integrations
				"webpackChunkCE2", // Crazy Egg
				"webpackChunktrecs", // Taboola
				"webpackChunkadUnits", // Taboola's video ads
				"webpackChunkStripeJSouter",
				"webpackChunkwidget", // accessiBe and UX Feedback
				"webpackChunk_klaviyo_onsite_modules",
				"webpackChunk_osano_cmp_consent_manager",
				"webpackChunktag", // AB Tasty
				"webpackChunk_contentpass_sdk",
				"webpackChunkvector_pixel",
				"webpackChunksmart_tag", // Wunderkind
				"webpackChunk_termly_web_resource_blocker",
				"webpackChunkom_api_js", // OptinMonster
				"webpackChunk_datadog_browser_rum",
				"webpackChunkpageos", // Playwire
				"webpackChunksurvicate",
				"webpackChunkperformance_tracker", // Teads
				"webpackChunkadserverclient", // Nativo
				"webpackChunk_ion_builder_server", // CaliberMind
				"webpackChunk_axeptio_widget_client",
				"webpackChunk_cleverpush_cleverpush_js_sdk",
				"webpackChunkdetector", // Glassbox
				"webpackChunkppg", // PushPushGo
				"webpackChunkhbdbrk", // flashb.id
				"webpackChunkbanner_renderer", // cloudfrant.net's ads
				"webpackChunkprojectagora_headertag",
				"webpackChunkUniqueName_affirm_js",
				"webpackChunk_ua_web_sdk_internal", // Airship
				"webpackChunkscmp", // Seznam's consent banner
				"webpackChunk_aditudeinc_raven",
			],
		},
		{ js: "webpackJsonp" },
	],
};
