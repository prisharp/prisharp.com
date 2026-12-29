export default {
	// Rust that runs in the visitor's browser, compiled to WebAssembly. A page
	// says nothing of the language its server is written in, and Rust built
	// without wasm-bindgen is not found.
	id: "rust",
	name: "Rust",
	website: "https://rust-lang.org",
	category: "Language",
	note: "In the browser",
	signals: [
		{
			// what wasm-bindgen writes into the JavaScript beside a .wasm file
			script: /__wbindgen_/,
			// Scripts of other companies and libraries, which say nothing of what
			// the site is written in. On the December 2026 crawl they are most of
			// the scripts that have it.
			except: [
				"PerimeterX", // HUMAN's captcha
				"dotlottie", // LottieFiles' player
				"__uzm", // Radware Bot Manager
				"c2pa", // Content Credentials, which Vidyard's player has too
				"hashwx", // Cap's captcha
				"pagefind",
				"asciinema",
				"receptivity",
				"headless_profile", // HAProxy's bot check
			],
		},
	],
};
