/**
 * What each technology with a page of its own is, in a sentence or two. This
 * list decides which have one: those on at least 20 of the top sites in the
 * newest crawl. An address stays once it's published, so a technology
 * that drops under 20 keeps its page. One that drops to none has nothing to
 * show: its address leads to the list, in vercel.json. Run `pnpm catalog` in apps/extension after
 * adding one, so the popup links to it.
 */
export const ABOUT: Record<string, string> = {
	"google-tag-manager":
		"Google's tag manager. A site adds one script, and analytics, ads and other tags are then set up from a dashboard, without changing the site's code.",
	"google-analytics":
		"Google's web analytics service. It records visits, where they come from and what people do on a site.",
	cloudflare:
		"A network that sits between a site and its visitors. It caches files close to the visitor, filters attacks and answers for the site's domain, and can also host sites and code.",
	jquery:
		"A JavaScript library from 2006 for finding and changing elements on a page, handling events, animating and loading data, with one interface for every browser.",
	"core-js":
		"A library of polyfills: it adds newer JavaScript features to browsers that lack them. Build tools such as Babel often include it for the developer.",
	webpack:
		"A build tool that bundles a site's JavaScript, styles and other files into the ones the browser loads.",
	react:
		"A JavaScript library for building user interfaces out of components. It was created at Facebook, now Meta, and has belonged to the React Foundation since 2026. Next.js and other frameworks are built on it.",
	"google-fonts":
		"Google's free library of open source fonts, which a site can load from Google's servers with one stylesheet.",
	nginx:
		"An open source web server, also used as a reverse proxy and load balancer in front of other servers.",
	"facebook-pixel":
		"Meta's tracking script for Facebook and Instagram ads, now named the Meta Pixel. It reports what people do on a site after seeing an ad, and builds audiences for new ones.",
	tailwind:
		"A CSS framework of small utility classes, such as flex and pt-4, written in the HTML. Its build keeps only the classes a site uses.",
	"google-ads":
		"Google's advertising platform. Its tag on a site measures which visits and purchases came from an ad, and lets the advertiser reach those visitors again.",
	aws: "Amazon's cloud platform, with servers, storage, databases and other services that sites and apps run on.",
	"cloudflare-web-analytics":
		"Cloudflare's web analytics. It counts visits and measures how fast pages load, without cookies.",
	cloudfront:
		"Amazon's content delivery network. It keeps copies of a site's files in locations around the world and serves each visitor from a near one.",
	"font-awesome":
		"An icon set, delivered as a font or as SVG, with icons for interfaces and the logos of many brands.",
	"microsoft-ads":
		"Microsoft's advertising platform, for ads on Bing and its partners. Its tag on a site measures what people do after clicking an ad.",
	onetrust:
		"A privacy platform. On a site it shows the cookie banner, keeps each visitor's choice and holds back scripts until they agree.",
	nextjs:
		"A React framework from Vercel. It renders pages on the server or ahead of time, and handles routing, images and data loading.",
	jsdelivr:
		"A free content delivery network for open source files. It serves packages from npm and files from GitHub.",
	swiper:
		"A JavaScript slider for touch screens, used for carousels, galleries and slideshows.",
	wordpress:
		"An open source content management system written in PHP. Themes decide how a site looks, and plugins add features to it.",
	"google-publisher-tag":
		"The script publishers use to show ads from Google Ad Manager. It defines the ad slots on a page and asks for the ads to fill them.",
	bootstrap:
		"An open source CSS framework, first made at Twitter, with a grid, ready-made components and JavaScript for menus, dialogs and carousels.",
	sentry:
		"An error monitoring service. Its script reports the errors and slow pages visitors run into, with what led up to them.",
	"linkedin-insight":
		"LinkedIn's tracking script for its ads. It measures what people do on a site after an ad, and reports the jobs, companies and industries of its visitors in groups.",
	"microsoft-clarity":
		"Microsoft's free analytics tool. It records sessions and draws heatmaps of where people click and scroll.",
	turnstile:
		"Cloudflare's check for bots, an alternative to a CAPTCHA. Most visitors pass it without solving a puzzle.",
	preact:
		"A small alternative to React with the same way of writing components.",
	dayjs:
		"A small JavaScript library for reading, changing and showing dates and times, with an interface like Moment.js.",
	vue: "A JavaScript framework for building user interfaces out of components, created by Evan You. Nuxt is built on it.",
	akamai:
		"A content delivery network and security company. It serves a site's files from servers close to the visitor and filters attacks.",
	"nextjs-app-router":
		"The newer of the two routers in Next.js, in the app folder. It uses React Server Components, which render on the server and send the browser less JavaScript.",
	cdnjs:
		"A free content delivery network for open source JavaScript and CSS libraries, run with Cloudflare.",
	"jquery-ui":
		"A set of interface widgets, effects and interactions built on jQuery, such as date pickers, tabs and dragging.",
	vite: "A build tool and development server created by Evan You, the author of Vue. It works with Vue, React, Svelte and others.",
	"funding-choices":
		"Google's messages for publishers, now part of Privacy & messaging in AdSense and Ad Manager. It asks for consent to cookies, and asks people with an ad blocker to allow ads.",
	apache:
		"An open source web server from the Apache Software Foundation, first released in 1995.",
	yoast:
		"A WordPress plugin for search engine optimization. It writes a page's title, description and structured data, and builds the sitemap.",
	lit: "A small library, started at Google, for building web components, which are custom HTML elements that work in any framework.",
	"jquery-migrate":
		"A script that restores features removed from newer versions of jQuery, so older code keeps working. WordPress includes it.",
	"campaign-manager-360":
		"Google's ad server for advertisers and agencies, part of Google Marketing Platform. It delivers ads and measures them across sites.",
	"reddit-pixel":
		"Reddit's tracking script for its ads. It reports what people do on a site after seeing an ad on Reddit.",
	criteo:
		"An advertising company known for retargeting: showing people ads for products they looked at on another site.",
	radix:
		"A library of accessible React components without styles, such as dialogs, menus and tooltips. shadcn/ui is built on it.",
	rxjs: "A JavaScript library for working with events and other values that arrive over time, as streams called observables. Angular depends on it.",
	slick: "A carousel plugin for jQuery, by Ken Wheeler.",
	prebid:
		"An open source script for header bidding: it asks several ad exchanges for a price at once, before the page asks its ad server for an ad.",
	recaptcha:
		"Google's check that a visitor is a person and not a bot, either with a challenge or with a score in the background.",
	"amazon-ads":
		"Amazon's advertising services. On a site, its scripts bring bids from Amazon for the ad space, or measure what people do after an ad.",
	"google-adsense":
		"Google's ad network for site owners. A site adds one script, and Google fills its ad spaces and shares what the advertisers pay.",
	"tiktok-pixel":
		"TikTok's tracking script for ads. It reports what people do on a site after seeing an ad on TikTok, and builds audiences for new ones.",
	turbopack:
		"A bundler written in Rust by Vercel, built into Next.js. It turns a site's JavaScript and styles into the files the browser loads.",
	id5: "An identity service for advertising. It gives a visitor an ID that ad companies can share, for browsers that block third-party cookies.",
	gsap: "A JavaScript library for animation, from GreenSock and now supported by Webflow. It animates styles, SVG and scrolling on a timeline.",
	"x-pixel":
		"The tracking script of X, once Twitter, for ads. It reports what people do on a site after seeing an ad on X.",
	"google-sign-in":
		"Google's button and prompt for signing in to a site with a Google account, without a new password.",
	fastly:
		"A content delivery network. It serves a site's files from servers close to the visitor, and can run code and filter attacks there.",
	"hubspot-analytics":
		"The tracking script of HubSpot, a marketing and sales platform. It records page views and ties them to the contacts a company has in HubSpot.",
	"rtb-house":
		"An ad company from Poland that specializes in retargeting: it shows people ads for products they looked at on another site.",
	youtube:
		"Google's video site. Its player can be embedded in any page, which is what counts here.",
	"google-hosted-libraries":
		"Google's free copies of popular JavaScript libraries, such as jQuery, which a site can load from Google's servers.",
	lazysizes:
		"A JavaScript library that loads images and frames only when they come near the screen.",
	envoy:
		"An open source proxy, first built at Lyft. It sits in front of a site's servers and passes requests on to them.",
	comscore:
		"A measurement company. Its script counts a site's visitors for the audience figures that publishers and advertisers use.",
	lotame:
		"A data company for advertising. It collects and combines audience data, so that ads can be aimed at groups of people.",
	lodash:
		"A JavaScript library of helper functions for working with arrays, objects, text and other values.",
	zod: "A TypeScript library that checks whether data has the shape the code expects, such as a form's fields or an API's answer.",
	"yandex-metrica":
		"The web analytics service of Yandex, from Russia. It records visits, clicks and scrolling, and can replay sessions.",
	"adobe-launch":
		"Adobe's tag manager, now named Tags in Adobe Experience Platform. A site adds one script, and other tags are set up from a dashboard.",
	"google-cloud":
		"Google's cloud platform: servers, storage, databases and other services that companies rent to run their sites and apps.",
	"adobe-analytics":
		"Adobe's web analytics service for large companies, once named Omniture SiteCatalyst. It records what people do on a site.",
	modernizr:
		"A JavaScript library that checks which HTML and CSS features the browser supports, so a site can adapt to it.",
	goober:
		"A small CSS-in-JS library: styles are written in JavaScript, next to the component they belong to.",
	drupal:
		"An open source content management system written in PHP, first released in 2001. Its features come from modules.",
	"adobe-fonts":
		"Adobe's library of fonts for sites and design apps, once named Typekit. It comes with a Creative Cloud plan.",
	openx:
		"An ad exchange. It sells the ad spaces of publishers to advertisers through automatic auctions.",
	"openai-ads":
		"OpenAI's tracking script for ads. It reports what people do on a site after seeing an ad in ChatGPT.",
	"js-cookie":
		"A small JavaScript library for reading, writing and deleting cookies.",
	emotion:
		"A CSS-in-JS library: styles are written in JavaScript and added to the page as components need them. MUI uses it by default.",
	"styled-components":
		"A CSS-in-JS library for React. Each component carries its own styles, written as CSS inside JavaScript.",
	"datadog-rum":
		"A monitoring service. Its script reports how fast a site loads for real visitors, and the errors they run into.",
	unpkg:
		"A free CDN that serves every file of every package on npm, from an address with the package's name in it.",
	"react-router":
		"A routing library for React: it decides what to show for each address. Since version 7 it is also a framework, joined with Remix.",
	"hubspot-forms":
		"HubSpot's form builder. What a visitor sends in a form goes straight to the company's contacts in HubSpot.",
	hotjar:
		"A behavior analytics service, now part of Contentsquare. It draws heatmaps of clicks, records sessions and asks visitors for feedback.",
	motion:
		"An animation library for React, JavaScript and Vue. It was named Framer Motion until it became a project of its own.",
	popper:
		"A JavaScript library that places tooltips, menus and other floating boxes next to the element they belong to. Its successor is Floating UI.",
	matomo:
		"An open source web analytics service, once named Piwik. A company can host it on its own servers and keep the data there.",
	"web-vitals":
		"Google's JavaScript library for measuring how fast a page loads, responds and settles for real visitors.",
	vercel:
		"A hosting platform for sites and apps, from the company that makes Next.js.",
	tealium:
		"A tag manager and customer data platform. It loads a site's other tags and passes them the data they need.",
	"new-relic":
		"A monitoring service. Its script reports page speed and errors from the browsers of real visitors.",
	fancybox:
		"A JavaScript lightbox: it opens images, videos and other content over the page.",
	"hubspot-cookie-banner":
		"The cookie banner that comes with HubSpot. It asks visitors which kinds of cookies they accept.",
	php: "A programming language for making pages on a server, first released in 1995. WordPress, Drupal and Laravel are written in it.",
	aem: "Adobe's content management system for large companies, sold with its other marketing tools.",
	lucide:
		"An open source icon set, which began as a copy of Feather Icons and is kept up by its community.",
	rspack:
		"A bundler written in Rust, started at ByteDance. It works with webpack's settings and most of its plugins.",
	"amazon-s3":
		"Amazon's file storage. Sites keep images, downloads and other files in it, or a whole site made of plain files.",
	amplitude:
		"A product analytics service. It records what people do in a site or an app, and shows which steps they take and where they stop.",
	twemoji:
		"A set of emoji first made at Twitter, with a script that shows them the same way in every browser. Its community now keeps it up.",
	"owl-carousel":
		"A carousel plugin for jQuery, which can be moved by touch. Its authors no longer work on it.",
	"the-trade-desk":
		"A platform where advertisers and agencies buy ads across sites, apps, TV and audio.",
	liveintent:
		"An advertising company built around email newsletters. It connects an email address to the ads the same person sees elsewhere.",
	chartbeat:
		"An analytics service for publishers. It shows a newsroom what people read right now, and for how long.",
	marketo:
		"Adobe's marketing automation platform. Its script, Munchkin, records the visits of a company's contacts.",
	liveramp:
		"A data company for advertising. It matches the customer lists of a company to IDs that ad platforms can use.",
	nuxt: "A framework for building sites with Vue. It adds routing, server rendering and data loading.",
	rolldown:
		"A bundler written in Rust, made by the team behind Vite to replace the two bundlers Vite used before.",
	parcel:
		"A bundler that needs little or no setup: it is pointed at an HTML file and finds the rest itself.",
	svelte:
		"A UI framework that does most of its work when a site is built, and sends the browser small pieces of plain JavaScript.",
	"facebook-sdk":
		"Meta's script for adding Facebook to a site: sign-in, Like and Share buttons, embedded posts and comments.",
	varnish:
		"An open source cache that sits in front of a web server and answers repeated requests from memory.",
	"yahoo-connectid":
		"Yahoo's ID for advertising. It recognizes people by an email address they gave a site, without third-party cookies.",
	didomi:
		"A consent platform from France. It shows the cookie banner and keeps a record of what each visitor chose.",
	boomerang:
		"An open source script that measures how fast a page loads for its visitors. It was started at Yahoo and is now kept up by Akamai.",
	splide:
		"A slider and carousel written in TypeScript, with no other library needed.",
	underscore:
		"A JavaScript library of helper functions for arrays, objects and functions, from 2009. Lodash started as a copy of it.",
	"hubspot-ads":
		"The part of HubSpot that connects a company's ads to its contacts, and adds the ad networks' pixels to its site.",
	marfeel:
		"A platform for publishers. It shows how articles are read, and helps to spread and earn from them.",
	vwo: "An A/B testing service: it shows visitors different versions of a page and compares the results.",
	videojs:
		"An open source video player for the web, which is styled and extended with plugins.",
	cookiebot:
		"A consent platform by Usercentrics. It scans a site for cookies and shows visitors a banner to choose from.",
	webflow:
		"A website builder where pages are designed by hand in the browser. It turns the design into HTML and CSS, and hosts it.",
	moment:
		"A JavaScript library for working with dates. Its authors have stopped adding to it, and suggest newer ones for new projects.",
	dompurify:
		"A JavaScript library that removes dangerous code from HTML before a page shows it.",
	datadome:
		"A bot protection service. It looks at each request and decides whether it comes from a person or a program.",
	"pinterest-tag":
		"Pinterest's tracking script for ads. It reports what people do on a site after seeing an ad on Pinterest.",
	zoominfo:
		"A database of companies and the people who work at them, for sales teams. Its script tells which company a visitor comes from.",
	contentsquare:
		"A behavior analytics service from France. It records clicks, scrolling and sessions, and shows where visitors get stuck.",
	taboola:
		"An ad network best known for the rows of suggested stories under articles, on news sites.",
	cxense:
		"A data service for publishers, now Piano Audience. It groups readers by what they read, for ads and suggestions.",
	select2:
		"A jQuery plugin that replaces the browser's select box with one that can be searched and styled.",
	openresty:
		"A web server made of nginx and the Lua language, so that its behavior can be programmed.",
	"snap-pixel":
		"Snapchat's tracking script for ads. It reports what people do on a site after seeing an ad on Snapchat.",
	"base-ui":
		"A library of unstyled React components, such as menus and dialogs, by makers of Radix, Floating UI and MUI.",
	epsilon:
		"A marketing company, owned by Publicis. It uses its data on shoppers to aim ads and measure them.",
	"rocket-loader":
		"A Cloudflare setting that puts off a page's JavaScript until the rest of the page has been drawn.",
	snowplow:
		"A platform for collecting data on what people do on a site or in an app, which a company keeps in its own database.",
	astro:
		"A framework for building sites that sends the browser as little JavaScript as it can. It works with React, Vue, Svelte and others.",
	optable:
		"A data platform for advertising from Canada. It lets publishers and advertisers match their audiences without handing them over.",
	blockthrough:
		"A service that shows ads to people who use an ad blocker, through ads the blocker allows.",
	detectincognito:
		"A JavaScript library that tells whether the browser is in a private window.",
	parsely:
		"An analytics service for publishers, owned by Automattic, the company behind WordPress.com. It shows how articles are read.",
	alpinejs:
		"A small framework that adds behavior to a page through attributes in its HTML.",
	pubmatic:
		"An ad platform for publishers. It sells their ad spaces to advertisers through automatic auctions.",
	waypoints:
		"A JavaScript library that runs code when a visitor scrolls to a certain element.",
	qualified:
		"A chat and meeting tool for sales teams that use Salesforce. It greets visitors and books calls with them.",
	"animate-css":
		"A stylesheet of ready-made animations, used by adding a class to an element.",
	plausible:
		"An open source web analytics service that uses no cookies. It can also run on a company's own server.",
	"google-ima": "Google's code for showing ads inside video, audio and games.",
	"vanilla-lazyload":
		"A small JavaScript library that loads images, videos and frames when they come near the screen.",
	angular:
		"Google's framework for building apps with TypeScript, first released in 2016. It took the place of AngularJS.",
	cookieyes:
		"A consent service. It shows a cookie banner and keeps a record of what visitors chose. Many sites use it as a WordPress plugin.",
	"akamai-mpulse":
		"Akamai's monitoring service. It measures how fast a site loads for real visitors, with the Boomerang script.",
	permutive:
		"A data platform for publishers. It groups readers by what they read, for ads that don't need third-party cookies.",
	g2: "A site of reviews of business software. Its tracking script tells a company which visitors came from its G2 page.",
	stackadapt:
		"An ad platform from Canada where advertisers buy display, video, audio and TV ads.",
	"siteimprove-analytics":
		"The web analytics of Siteimprove, a company from Denmark that also checks sites for accessibility and quality.",
	"yahoo-japan-ads":
		"The advertising service of LY Corporation, which runs Yahoo! JAPAN and LINE. Its tags measure what people do after an ad.",
	qualtrics:
		"A survey platform. On a site, it asks visitors for feedback in a box or a pop-up.",
	hammerjs:
		"A JavaScript library that adds touch gestures, such as swipes and pinches, to a page.",
	"iframe-resizer":
		"A JavaScript library that keeps an embedded frame as tall as what is in it.",
	posthog:
		"An open source set of tools for product teams: analytics, session replay, feature flags and A/B tests.",
	"wp-engine": "A hosting company for WordPress sites.",
	contentful:
		"A content management system without a front end of its own: a site asks it for its content through an API.",
	aos: "A JavaScript library that animates elements as they come into view on scroll.",
	piano:
		"A platform for publishers that runs paywalls, subscriptions and sign-ups.",
	usercentrics:
		"A consent platform from Germany. It shows the cookie banner and keeps a record of what each visitor chose.",
	optimizely:
		"An A/B testing service: it shows visitors different versions of a page and compares the results. The company also sells a CMS.",
	express:
		"A small web framework for Node.js, which many other frameworks and APIs are built on.",
	rankmath:
		"A WordPress plugin for search engines: it sets titles, descriptions, sitemaps and structured data.",
	vimeo: "A video hosting service. Its player can be embedded in any page.",
	trustarc:
		"A privacy company, once named TRUSTe. It shows cookie banners and helps companies follow privacy laws.",
	"spotify-pixel":
		"Spotify's tracking script for ads. It reports what people do on a site after hearing or seeing an ad on Spotify.",
	osano:
		"A privacy platform. It shows cookie banners and keeps a record of what visitors chose.",
	rails:
		"A web framework written in Ruby, first released in 2004. GitHub and Shopify are built with it.",
	segment:
		"A customer data platform, owned by Twilio. It collects events from a site once, and passes them on to other tools.",
	audigent:
		"A data company for advertising, owned by Experian. It adds audience data to the ad spaces of publishers.",
	xandr:
		"Microsoft's advertising platform, once named AppNexus, where publishers sell their ad spaces through automatic auctions.",
	liveinternet:
		"A Russian service that counts a site's visitors. It is known for the small counter it shows at the foot of a page.",
	elementor:
		"A page builder for WordPress: pages are put together by dragging blocks, without code.",
	"hello-elementor":
		"A plain WordPress theme by the makers of Elementor. It adds little styling of its own, so the look of a page comes from the page builder.",
	wpml: "A WordPress plugin for running one site in several languages.",
	prism: "A small JavaScript library that colors code on a page by its syntax.",
	gemius:
		"A measurement company from Poland. Its script counts a site's visitors for audience figures.",
	"jw-player":
		"A video player and streaming platform for publishers, now part of JWX.",
	imperva:
		"A security company. Its network sits in front of a site, serves its files and filters attacks. It once was named Incapsula.",
	wistia:
		"A video hosting service for companies, with a player that shows how much of a video people watch.",
	crazyegg:
		"A behavior analytics service. It draws heatmaps of clicks and scrolling, records sessions and runs A/B tests.",
	"crypto-js":
		"A JavaScript library of encryption and hashing functions. It is no longer worked on, as browsers now have their own.",
	"js-xss":
		"A JavaScript library that removes dangerous code from HTML, by a list of the tags that are allowed.",
	mobx: "A JavaScript library for keeping an app's data. What depends on a value is updated when the value changes.",
	shadcn:
		"A set of React components that a developer copies into a project and changes, instead of installing them. They are styled with Tailwind CSS.",
	"react-aria":
		"Adobe's library of unstyled React components and hooks, made to work with keyboards, touch and screen readers.",
	quantcast:
		"An audience measurement and advertising company. Its script estimates who visits a site, and helps to aim ads.",
	appsflyer:
		"A measurement service for mobile apps. On a site, it follows people from a web page to an app's installation.",
	"contact-form-7":
		"A WordPress plugin for contact forms, written with short tags in a text box.",
	"wp-rocket":
		"A WordPress plugin that makes a site faster: it caches pages, shrinks files and puts off scripts.",
	"focus-visible":
		"A small script that shows an outline on the focused element only for people who use a keyboard. Browsers can now do this by themselves.",
	pantheon: "A hosting platform for WordPress, Drupal and Next.js sites.",
	magnite:
		"An ad platform for publishers, made when Rubicon Project and Telaria joined. It sells their ad spaces through automatic auctions.",
	requirejs:
		"A JavaScript loader that fetches a page's scripts in the order they need each other. It comes from before browsers had modules.",
	netlify:
		"A hosting platform for sites and apps, which builds and publishes them from a code repository.",
	"6sense":
		"A marketing service for companies that sell to companies. It guesses which company a visitor is from, and whether it is ready to buy.",
	confiant:
		"A security service for advertising. It blocks ads that carry malware or send visitors to another page.",
	sailthru:
		"A marketing platform for email, texts and push messages, used by publishers and shops.",
	ketch:
		"A privacy platform. It shows cookie banners and passes on what each visitor chose.",
	"adobe-target":
		"Adobe's service for A/B tests and for showing each visitor different content.",
	aspnet: "Microsoft's web framework, written for in languages such as C#.",
	"piano-analytics":
		"The web analytics service of Piano, once named AT Internet, from France.",
	"azure-front-door":
		"Microsoft's content delivery network. It passes requests to the closest server and filters attacks.",
	"yandex-advertising-network":
		"The ad network of Yandex, from Russia. Site owners show its ads and share what the advertisers pay.",
	intercom:
		"A customer support platform with a chat box for the corner of a page, answered by people or by its AI agent, Fin.",
	"marketo-forms":
		"The forms of Marketo, Adobe's marketing automation platform. What a visitor sends goes to the company's contacts there.",
	onesignal:
		"A service for sending notifications to browsers and phones, and email and texts.",
	backbone:
		"A small JavaScript framework from 2010 that gives an app models, collections and views.",
	"apollo-client":
		"A JavaScript library that fetches data with GraphQL, and keeps what it fetched for the next time it is needed.",
	flickity:
		"A carousel that can be flicked by touch or with a mouse, by Metafizzy.",
	"material-icons":
		"Google's first set of Material Design icons. Material Symbols is the newer one.",
	"top-mail-ru":
		"The web analytics service of VK, from Russia. It counts visits and ranks sites by them.",
	admiral:
		"A service for publishers that asks people with an ad blocker to turn it off or subscribe.",
	"hubspot-chat":
		"HubSpot's chat box for a site. Conversations are kept with the company's contacts in HubSpot.",
	"wordpress-multisite":
		"A WordPress feature for running several sites from one installation.",
	"bootstrap-icons":
		"The icon set of Bootstrap, which works without Bootstrap too.",
	echobox:
		"A service for publishers that chooses which articles to share on social media, and when.",
	"google-reader-revenue-manager":
		"Google's tool for news publishers to ask readers for a subscription or a contribution, paid with a Google account.",
	mui: "A library of React components that follow Google's Material Design, once named Material-UI.",
	"33across":
		"An advertising company. It sells publishers' ad spaces, and has an ID for browsers that block third-party cookies.",
	tippy:
		"A JavaScript library for tooltips, popovers and menus, built on Popper.",
	lottie:
		"Airbnb's library for playing animations made in Adobe After Effects, drawn by the browser from a small file.",
	litespeed:
		"A web server that can take the place of Apache and read its settings, with a cache built in.",
	"google-programmable-search":
		"Google's search box for a single site, with results from Google's index. It was named Custom Search.",
	human:
		"A security company that tells people and bots apart, joined with PerimeterX.",
	"hls-js":
		"A JavaScript library that plays HLS video streams in browsers that can't play them by themselves.",
	firebase:
		"Google's platform for apps: a database, sign-in, file storage and hosting, without a server of one's own.",
	ahrefs:
		"The web analytics of Ahrefs, a company known for its search engine tools. It uses no cookies.",
	adjust:
		"A measurement service for mobile apps, owned by AppLovin. It tells which ad led to an installation.",
	statsig:
		"A platform for feature flags and A/B tests, with analytics. OpenAI bought it in 2025.",
	"yahoo-ads":
		"Yahoo's advertising platform. Its tag reports what people do on a site after seeing an ad.",
	"inmobi-choice":
		"A consent platform for publishers, once named Quantcast Choice. It shows the cookie banner that ad networks ask for.",
	dynatrace:
		"A monitoring service for large companies. Its script follows page speed, errors and what visitors do.",
	doubleverify:
		"A company that checks ads: whether people could see them, whether the views were real, and what page they were next to.",
	brandmetrics:
		"A service from Sweden that measures, with short surveys, whether an ad campaign changed what people think of a brand.",
	axios:
		"A JavaScript library for sending requests to a server, in the browser and in Node.js.",
	json3:
		"A JavaScript library that adds JSON to browsers from before they had it.",
	addtoany: "A set of buttons for sharing a page on social networks.",
	"x-for-websites":
		"The script of X, once Twitter, for embedding posts and timelines and adding Post and Follow buttons.",
	fontsource:
		"A collection of open source fonts as npm packages, so a site can serve its fonts itself.",
	trustpilot:
		"A site of customer reviews, from Denmark. Companies show their score and reviews from it on their own pages.",
	foundation:
		"A CSS framework from 2011, first made at Zurb, with a grid and ready-made components.",
	nielsen:
		"A measurement company, known for TV ratings. Its script counts a site's audience.",
	"digital-analytics-program":
		"The web analytics of the United States government, which federal agencies add to their sites. It runs on Google Analytics.",
	flatpickr:
		"A small JavaScript date and time picker with no other library needed.",
	datatables:
		"A JavaScript library that adds search, sorting and pages to an HTML table. It began as a jQuery plugin.",
	"aem-operational-telemetry":
		"Adobe's script for sites on Adobe Experience Manager. It reports page speed and use from a sample of the visits.",
	consentmanager:
		"A consent platform. It shows the cookie banner and keeps a record of what each visitor chose.",
	isotope:
		"A JavaScript library that filters and sorts items and arranges them in a grid, by Metafizzy.",
	stripe:
		"A payments company. Its script puts a card form on the page and sends the card's details to Stripe, not to the site.",
	sourcepoint:
		"A consent platform for publishers. It shows the cookie banner, and messages to people with an ad blocker.",
	picturefill:
		"A script that adds responsive images to browsers from before they had them.",
	headlessui:
		"A library of unstyled components for React and Vue, by the makers of Tailwind CSS.",
	"ddos-guard":
		"A Russian company that protects sites from attacks meant to take them down, and hosts them.",
	demandbase:
		"A marketing service for companies that sell to companies. It tells which company a visitor is from, and aims ads at companies.",
	"integral-ad-science":
		"A company that checks ads: whether people could see them, whether the views were real, and what page they were next to.",
	stencil:
		"A tool for building web components, by the makers of Ionic. The components work in any framework or in none.",
	photoswipe:
		"A JavaScript image gallery that opens photos over the page, with zoom and swipes.",
	speedcurve:
		"A monitoring service for page speed, from tests and from real visitors.",
	stimulus:
		"A small JavaScript framework by 37signals that adds behavior to HTML made on the server. It is part of Hotwire.",
	"sprintf-js":
		"A JavaScript library that fills values into a text, as the sprintf function does in other languages.",
	qrcodejs: "A JavaScript library that draws QR codes in the browser.",
	novatiq:
		"An identity service for advertising that works with phone companies, for browsers that block third-party cookies.",
	"hubspot-cms":
		"HubSpot's website builder and content management system, tied to its marketing and sales tools. It is now part of Content Hub.",
	mustache:
		"A JavaScript library for templates without logic: names between double braces are replaced with values.",
	ensighten:
		"A tag manager for large companies, with controls over what data the tags may collect.",
	teads:
		"An ad company known for video ads inside articles. It joined with Outbrain in 2025.",
	heroicons: "A set of SVG icons by the makers of Tailwind CSS.",
	"wordpress-vip":
		"Automattic's WordPress hosting for large companies and publishers.",
	tengine: "A web server based on nginx, made at Taobao, of the Alibaba group.",
	"apple-sign-in":
		"Apple's button for signing in to a site with an Apple account. It can hide a person's email address from the site.",
	"salesforce-personalization":
		"Salesforce's service for showing each visitor different content, once named Evergage and Interaction Studio.",
	"quora-pixel":
		"Quora's tracking script for ads. It reports what people do on a site after seeing an ad on Quora.",
	mntn: "An advertising platform for TV streaming. Its script reports who visited a site after seeing an ad on TV.",
	pubstack:
		"An analytics service for publishers' ads, from France. It shows what each ad space earns.",
	braze:
		"A platform for messages to customers: email, push, texts and messages inside a site or an app.",
	"arc-xp":
		"A content management system for publishers, first built at The Washington Post.",
	"algolia-insights":
		"The part of Algolia that records which search results people click and buy, to improve the next ones.",
	"intimate-merger":
		"A Japanese data company for advertising. Its platform, IM-DMP, groups audiences.",
	lozad:
		"A small JavaScript library that loads images and frames when they come near the screen.",
	"baidu-tongji":
		"The web analytics service of Baidu, the Chinese search engine.",
	"true-anthem":
		"A service for publishers that chooses which articles to share on social media, and shares them.",
	userway:
		"A widget that lets visitors change a page's contrast, text size and other settings, for accessibility.",
	hugo: "A site generator written in Go. It turns text files into the pages of a site ahead of time.",
	sanity:
		"A content management system without a front end of its own: a site asks it for its content through an API.",
	threejs: "A JavaScript library for drawing 3D graphics in the browser.",
	plesk:
		"A control panel for web servers, where hosting companies and their customers manage sites, email and databases.",
	iis: "Microsoft's web server, which comes with Windows.",
	heap: "A product analytics service, now part of Contentsquare. It records every click and visit, without naming them ahead of time.",
	launchdarkly:
		"A service for feature flags: a company turns a feature on for some of its visitors, without publishing the site again.",
	bombora:
		"A data company for sales to companies. It tells which companies read about a subject, and may be looking to buy.",
	innovid:
		"An ad platform for video and TV. It delivers the ads and measures who saw them.",
	iubenda:
		"A privacy service from Italy. It writes privacy policies and shows cookie banners.",
	transcend:
		"A privacy platform. It asks visitors for consent, and handles requests to see or delete personal data.",
	masonry:
		"A JavaScript library that arranges items like the stones of a wall, filling the gaps between them.",
	"vercel-analytics":
		"Vercel's web analytics, which count page views and visitors without cookies.",
	pardot:
		"Salesforce's marketing automation for companies that sell to companies, now named Marketing Cloud Account Engagement.",
	mparticle:
		"A customer data platform, owned by Rokt. It collects events from sites and apps once, and passes them on to other tools.",
	bizible:
		"Adobe's service that tells which marketing led to a sale, now named Marketo Measure.",
	kameleoon:
		"An A/B testing service from France: it shows visitors different versions of a page and compares the results.",
	"ua-parser-js":
		"A JavaScript library that tells a visitor's browser, system and device from the text the browser sends about itself.",
	"quantum-metric":
		"A behavior analytics service. It records sessions, and shows where people run into problems and what that costs.",
	dotmetrics:
		"An audience measurement service. Its script counts a site's visitors.",
	"ab-tasty":
		"A service for A/B tests and for showing each visitor different content.",
	"google-csa":
		"Google's search ads for other sites' own search pages. The site shows them next to its results and shares what they earn.",
	pushly:
		"A service for sending push notifications to the browsers of people who said yes to them.",
	fullstory:
		"A behavior analytics service. It records sessions, so that a company can watch what a visitor saw and did.",
	"adobe-web-sdk":
		"Adobe's one script for its marketing tools, which takes the place of separate ones for Analytics, Target and others.",
	adroll:
		"An advertising service for online shops, known for retargeting: ads for people who already visited the shop.",
	"google-maps":
		"Google's maps. A site can embed one, or build its own with the API.",
	zendesk:
		"A customer support platform. On a site, it adds a chat or a help box in the corner of the page.",
	gatsby:
		"A framework for building sites with React and GraphQL, owned by Netlify. It makes most pages ahead of time.",
	mixpanel:
		"A product analytics service. It records what people do in a site or an app, and shows which steps they take.",
	rudderstack:
		"A customer data platform. It collects events from a site and sends them to a company's database and other tools.",
	intellimize:
		"An A/B testing and personalization service, bought by Webflow and now named Webflow Optimize.",
	"vercel-speed-insights":
		"Vercel's monitoring of page speed, measured in the browsers of real visitors.",
	"grafana-faro":
		"Grafana's open source script for monitoring a site: it reports errors, page speed and logs from the browser.",
	fingerprintjs:
		"A library and service that recognize a browser by its traits, without cookies. It is used against fraud and bots.",
	sveltekit:
		"The framework for building sites and apps with Svelte. It adds routing, server rendering and data loading.",
	shopify:
		"A platform for online shops, from Canada. It hosts the shop and runs its products, cart and payments.",
	gapi: "Google's JavaScript library for using its services, such as Drive and Calendar, from a page.",
	"revive-adserver":
		"An open source ad server, once named OpenX Source. A site runs it to show and count its own ads.",
	mediaelement:
		"A JavaScript video and audio player that looks the same in every browser. It comes with WordPress.",
	"js-base64":
		"A JavaScript library for turning text and data into Base64 and back.",
	slate:
		"A platform for university admissions, by Technolutions. Its script ties visits to the people a school is in touch with.",
	branch:
		"A service for links that open the right page inside a mobile app. It also measures where installations come from.",
	adagio:
		"An ad platform for publishers. It sells their ad spaces and measures how much attention ads get.",
	accessibe:
		"A widget that lets visitors change a page's contrast, text size and other settings, for accessibility.",
	"gravity-forms": "A paid WordPress plugin for building forms.",
	filesaver:
		"A JavaScript library that saves a file made in the browser to the visitor's device.",
	micromodal:
		"A small JavaScript library for dialogs that work with a keyboard and a screen reader.",
	cmdk: "A React component for command menus: a search box that opens over the page, often with ⌘K.",
	convert:
		"An A/B testing service: it shows visitors different versions of a page and compares the results.",
	medallia:
		"A customer feedback platform. On a site, it asks visitors questions in a box or a pop-up.",
	solid:
		"A UI framework with components written like React's. It updates only the parts of the page that depend on a changed value.",
	angularjs:
		"Google's first framework for building apps in the browser, from 2010.",
	imask:
		"A JavaScript library that keeps what is typed in a field in a set form, such as a phone number or a date.",
	loadcss:
		"A small script by Filament Group that loads a stylesheet without holding up the page.",
	authjs:
		"An open source library for signing in to a site, once named NextAuth.js.",
	clay: "A service for sales teams that gathers data on companies and people. Its script tells which company a visitor is from.",
	eloqua:
		"Oracle's marketing automation platform. Its script records the visits of a company's contacts.",
	gfk: "A market research company from Germany, now part of NIQ. Its script measures the audience of sites and ads.",
	"application-insights":
		"The monitoring service of Microsoft Azure. Its script reports page speed, errors and use from the browser.",
	skimlinks:
		"A service for publishers that turns links to shops into affiliate links, which earn a share of a sale.",
	podscribe:
		"A measurement service for podcast ads. Its script tells who visited a site after hearing one.",
	"line-tag":
		"The tracking script for ads on LINE, the messaging app used in Japan. LINE's ads became part of LY Corporation's in October 2026.",
	geoedge:
		"A security service for advertising. It blocks ads that carry malware, send visitors away or don't suit the site.",
	algolia:
		"A search service. A site sends it its content, and Algolia answers as the visitor types.",
	leaflet:
		"An open source JavaScript library for interactive maps, which works with maps from different sources.",
	typo3:
		"An open source content management system written in PHP, used most in German-speaking countries.",
	turbo:
		"A library by 37signals that changes parts of a page with HTML from the server, without loading the whole page again. It is part of Hotwire.",
	"polyfill-io":
		"A script that sends each browser only the newer JavaScript features it lacks. The polyfill.io domain was sold, and in 2024 it served malware, so sites were told to remove it.",
	pubsubjs:
		"A JavaScript library that lets the parts of an app send each other messages.",
	mousetrap: "A small JavaScript library for keyboard shortcuts.",
	"bunny-cdn":
		"A content delivery network from Slovenia. It serves a site's files from servers close to the visitor.",
	clearbit:
		"A data service that adds details to a company's contacts, and tells which company a visitor is from. HubSpot owns it.",
	apollo:
		"A database of companies and people for sales teams, with tools to write to them. Its script tells which company a visitor is from.",
	wpbakery:
		"A page builder for WordPress: pages are put together by dragging blocks. It was named Visual Composer.",
	katex:
		"A JavaScript library that draws math formulas written in LaTeX, first made at Khan Academy.",
	lenis:
		"A JavaScript library for smooth scrolling, by the studio darkroom.engineering.",
	nanostores:
		"A tiny JavaScript library for keeping an app's data, which works with React, Vue, Svelte and others.",
	"material-symbols":
		"Google's newer set of Material Design icons, in one font whose weight and fill can be changed.",
	imgix:
		"An image service: it resizes, crops and compresses a site's images when they are asked for, and delivers them.",
	cloudinary:
		"A service that stores a site's images and videos, changes their size and format, and delivers them.",
	capterra:
		"A site of reviews of business software. Its tracking script tells a company which visitors came from its page there.",
	partnerstack:
		"A platform for affiliate and referral programs. Its script tells which partner sent a visitor.",
	adnami:
		"An ad company from Denmark that makes large, eye-catching ad formats.",
	framer:
		"A website builder where pages are designed on a canvas, then published and hosted from the same place.",
	jotai:
		"A small React library for keeping an app's data in separate pieces, called atoms.",
	"ant-design":
		"A library of React components for business apps, first made at Ant Group in China.",
	caddy:
		"An open source web server written in Go. It gets and renews a site's HTTPS certificate by itself.",
	leadfeeder:
		"A service that tells which companies visit a site, for sales teams.",
	salesloft:
		"A platform for sales teams that plans their emails and calls. Its script records which contacts visit the site.",
	"magellan-ai":
		"A platform for podcast advertising. Its script tells who visited a site after hearing an ad.",
	htmx: "A small JavaScript library that loads parts of a page from the server through attributes in the HTML.",
	autosize:
		"A small script that makes a text box grow with what is typed in it.",
	brightedge: "A search engine optimization platform for large companies.",
	impact:
		"A platform for affiliate and partner programs. Its script tells which partner sent a visitor.",
	"cloudflare-zaraz":
		"Cloudflare's tag manager. It runs analytics and ad tags on Cloudflare's servers instead of in the browser.",
	tagcommander:
		"A tag manager and customer data platform from France. TagCommander is its earlier name.",
	"curation-media":
		"An ad platform by Duration Media. It chooses which of a publisher's ad spaces to offer, by how long they are seen.",
	wunderkind:
		"A marketing service once named BounceX. It recognizes visitors, and sends them email and texts about what they looked at.",
	gtranslate:
		"A widget that translates a site into other languages, with Google Translate.",
	formatjs:
		"A set of JavaScript libraries for apps in several languages, best known for react-intl. They write messages, dates and numbers the way each language does.",
	i18next:
		"A JavaScript library for apps in several languages. It keeps the texts in files and picks the right one for each visitor.",
	"site-kit":
		"Google's own WordPress plugin. It adds Google's tags to a site, such as Analytics and AdSense, and shows their numbers in the WordPress dashboard.",
	"elementor-pro":
		"The paid version of Elementor, the page builder for WordPress. It adds forms, popups, and templates for headers, footers and shop pages.",
	gtm4wp:
		"A WordPress plugin that adds Google Tag Manager to a site, and tells it about the page and the visitor, such as the post's category or what is in the cart.",
	"page-links-to":
		"A WordPress plugin that makes a page or post lead to another address, on the same site or elsewhere.",
	tablepress:
		"A WordPress plugin for tables. They are edited like a spreadsheet, without code, and can be sorted and searched on the page.",
	"post-views-counter":
		"A WordPress plugin that counts how many times each post was viewed, and can show the number on the post.",
	sitecore:
		"A commercial content management system built on Microsoft's .NET, with a cloud version. Large organizations use it to run several sites and languages from one place.",
	imagesloaded:
		"A JavaScript library that tells when the images on a page have loaded, often used before laying them out in a grid.",
	icomoon:
		"A set of icons, and an app that turns chosen icons into a font or an SVG file for a site.",
	"ad-shield":
		"A service for publishers that shows ads to people who use an ad blocker.",
	acquia:
		"A hosting platform for sites built with Drupal. Its co-founder, Dries Buytaert, created Drupal.",
	"aws-waf":
		"Amazon's web application firewall. It checks requests before they reach a site, and can ask a visitor's browser to pass a challenge or a CAPTCHA.",
	istio:
		"An open source service mesh. It handles the traffic between the services a site runs on, often in Kubernetes, through the Envoy proxy.",
	handlebars:
		"A JavaScript library for templates. It fills in the placeholders in a piece of HTML with a page's data.",
	uswds:
		"The United States government's design system: components, styles and guidelines for federal websites.",
	"adobe-dynamic-media":
		"Adobe's service for images and video. It makes the size and format each page asks for from one original. It was called Scene7.",
	"cookie-consent":
		"An open source cookie banner that a site adds with one script. Osano looks after it.",
	qrator:
		"A service that filters traffic to protect sites from attacks that try to overload them, and from bots.",
	blazy:
		"A JavaScript library that loads images only when they are about to be seen.",
	clipboardjs:
		"A JavaScript library that copies text to the clipboard, such as with a Copy button.",
	wowjs:
		"A JavaScript library that starts an animation when a visitor scrolls to an element. It is often used with Animate.css.",
	"module-federation":
		"A way to build a site from parts that are built and released apart, and share code when the page runs. It started in Webpack 5.",
	"a11y-dialog":
		"A small JavaScript library for dialogs that work with a keyboard and a screen reader.",
	"salesforce-chat":
		"Salesforce's chat for customer support. Visitors write to a bot or an agent, and the talk is kept with the customer's record.",
	"ad-lightning":
		"A service from Boltive that blocks harmful and low-quality ads before visitors see them.",
	anonymised:
		"An advertising service that groups visitors by what they are interested in, for publishers and advertisers.",
	"instagram-embed":
		"Instagram's script for showing its posts, videos and profiles inside another site's page.",
	"report-uri":
		"A service that collects the security reports browsers send about a site, such as a script that its Content Security Policy blocked.",
	soundmanager2:
		"A JavaScript library for playing sound, with one interface for every browser. It dates from when browsers needed Flash for audio.",
	mediascope:
		"A research company in Russia that measures the audience of sites, TV and radio. Its counter records the visits to a site.",
	"mobile-detect":
		"A small JavaScript library that tells phones and tablets from computers by the name the browser gives itself.",
	"zeta-global":
		"A marketing platform that gathers data on customers and uses it to send emails and aim ads at them.",
	"malihu-scrollbar":
		"A jQuery plugin that replaces the browser's scrollbar with one the site can style.",
	nativo:
		"An advertising platform for native ads, which take the look of the page they are on. It belongs to Life360.",
	scrollmagic:
		"A JavaScript library that ties animations to the scroll position, such as an element that stays in place while others move.",
};
