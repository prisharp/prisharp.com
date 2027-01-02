# Crawl

How many of the sites in [`sites.json`](sites.json), the top 10,000 of Tranco list [N2V3W](https://tranco-list.eu/list/N2V3W) without 985 adult, betting, piracy and scam sites, show each technology, and below, how many of a sample of smaller sites from the same list. Written by `pnpm crawl --report` from the pages `pnpm crawl` saved; see [`scripts/crawl.mjs`](../scripts/crawl.mjs).

5109 of 9015 addresses showed a page of their own, and led to 4707 different sites. Each site is counted once. One that answered with an error or a block page is left out, and many of the top addresses are servers with no page, such as CDNs and APIs. Only counts are written here. [`pages.json`](pages.json) has the numbers prisharp.com's technology pages draw, with up to 10 example sites for a technology, and `pnpm crawl --report <id>` lists the saved sites that show one, with the evidence.

- [Top sites](#top-sites)
- [Smaller sites](#smaller-sites)

## Smaller sites

1000 sites in [`sample.json`](sample.json), drawn at random from ranks 100,001 to 1,000,000 of the same list by `pnpm crawl --draw`, with seed 14, less 112 left out like those above. 575 of 888 saved addresses showed a page of their own, and led to 575 different sites.

Measured before the run, on its first 20 sites: 85 seconds with 8 sites at a time, and 0.84 MB saved a site, so about 71 minutes and 0.84 GB for all 1000. The run took 85 minutes and saved 670 MB.

938 of 1762 technologies show on none of them.

| Technology                                            | Category           | Sites |
| ----------------------------------------------------- | ------------------ | ----- |
| Google Tag Manager                                    | Ads & tags         | 324   |
| Google Analytics                                      | Analytics          | 308   |
| jQuery                                                | JS library         | 288   |
| Google Fonts                                          | Font service       | 286   |
| Cloudflare                                            | Hosting platform   | 251   |
| core-js                                               | JS library         | 222   |
| Font Awesome                                          | Icon set           | 162   |
| Bootstrap                                             | CSS framework      | 144   |
| WordPress                                             | CMS                | 138   |
| Cloudflare Web Analytics                              | Analytics          | 136   |
| React                                                 | UI framework       | 124   |
| Facebook Pixel                                        | Ads & tags         | 113   |
| jsDelivr                                              | CDN                | 104   |
| Swiper                                                | UI widget          | 101   |
| Nginx                                                 | Web server         | 97    |
| Google Ads                                            | Ads & tags         | 95    |
| jQuery UI                                             | UI widget          | 95    |
| jQuery Migrate                                        | JS library         | 93    |
| Webpack                                               | Build tool         | 87    |
| Slick                                                 | UI widget          | 72    |
| Tailwind                                              | CSS framework      | 70    |
| Apache HTTP Server                                    | Web server         | 67    |
| Yoast SEO                                             | WordPress plugin   | 65    |
| PHP                                                   | Language           | 59    |
| cdnjs                                                 | CDN                | 57    |
| Microsoft Advertising                                 | Ads & tags         | 57    |
| Vue                                                   | UI framework       | 47    |
| Microsoft Clarity                                     | Analytics          | 46    |
| reCAPTCHA                                             | Bot protection     | 46    |
| Google AdSense                                        | Ads & tags         | 39    |
| Next.js                                               | App framework      | 38    |
| imagesLoaded                                          | JS library         | 37    |
| Vite                                                  | Build tool         | 37    |
| Modernizr                                             | JS library         | 36    |
| Elementor                                             | WordPress plugin   | 35    |
| Sentry                                                | Monitoring         | 33    |
| Google Hosted Libraries                               | CDN                | 32    |
| Preact                                                | UI framework       | 32    |
| js-cookie                                             | JS library         | 30    |
| Amazon CloudFront                                     | CDN                | 29    |
| Amazon Web Services                                   | Hosting platform   | 29    |
| Funding Choices                                       | Cookie consent     | 29    |
| Goober                                                | CSS-in-JS          | 29    |
| LazySizes                                             | JS library         | 29    |
| Day.js                                                | JS library         | 28    |
| HubSpot Analytics                                     | Analytics          | 28    |
| Owl Carousel                                          | UI widget          | 28    |
| Contact Form 7                                        | WordPress plugin   | 27    |
| Shopify                                               | E-commerce         | 27    |
| Twemoji                                               | JS library         | 27    |
| GSAP                                                  | JS library         | 26    |
| LinkedIn Insight Tag                                  | Ads & tags         | 26    |
| Site Kit by Google                                    | WordPress plugin   | 26    |
| Waypoints                                             | JS library         | 26    |
| YouTube                                               | Video player       | 26    |
| HubSpot Forms                                         | Forms & scheduling | 25    |
| LiteSpeed                                             | Web server         | 25    |
| Next.js App Router                                    | App framework      | 25    |
| Popper                                                | JS library         | 25    |
| Turbopack                                             | Build tool         | 24    |
| Lucide                                                | Icon set           | 23    |
| Rank Math                                             | WordPress plugin   | 23    |
| Shop Pay                                              | Payments           | 23    |
| Underscore.js                                         | JS library         | 23    |
| Google Publisher Tag                                  | Ads & tags         | 21    |
| FancyBox                                              | UI widget          | 20    |
| Isotope                                               | UI widget          | 20    |
| Moment.js                                             | JS library         | 20    |
| Adobe Fonts                                           | Font service       | 19    |
| Elementor Pro                                         | WordPress plugin   | 19    |
| Plesk                                                 | Hosting platform   | 19    |
| WP Engine                                             | Hosting platform   | 19    |
| Yandex Metrica                                        | Analytics          | 19    |
| Cookiebot                                             | Cookie consent     | 18    |
| Klaviyo                                               | Email & push       | 18    |
| Radix UI                                              | Component library  | 18    |
| Animate.css                                           | CSS framework      | 17    |
| Facebook SDK for JavaScript                           | UI widget          | 17    |
| Lit                                                   | UI framework       | 17    |
| Matomo                                                | Analytics          | 17    |
| OneTrust                                              | Cookie consent     | 17    |
| PhotoSwipe                                            | UI widget          | 17    |
| TikTok Pixel                                          | Ads & tags         | 17    |
| Apple Pay                                             | Payments           | 16    |
| Fontsource                                            | Font service       | 16    |
| PayPal                                                | Payments           | 16    |
| unpkg                                                 | CDN                | 16    |
| ASP.NET                                               | Server framework   | 15    |
| HubSpot Cookie Banner                                 | Cookie consent     | 15    |
| Campaign Manager 360                                  | Ads & tags         | 14    |
| RxJS                                                  | JS library         | 14    |
| Vimeo                                                 | Video player       | 14    |
| WOW.js                                                | JS library         | 14    |
| Alpine.js                                             | UI framework       | 13    |
| CookieYes                                             | Cookie consent     | 13    |
| Criteo                                                | Ads & tags         | 13    |
| Select2                                               | UI widget          | 13    |
| Sign in with Google                                   | Authentication     | 13    |
| WooCommerce                                           | E-commerce         | 13    |
| AOS                                                   | JS library         | 12    |
| HubSpot Ads                                           | Ads & tags         | 12    |
| HubSpot Chat                                          | Customer support   | 12    |
| Klaviyo Reviews                                       | Reviews            | 12    |
| Motion                                                | JS library         | 12    |
| OpenAI Ads                                            | Ads & tags         | 12    |
| Splide                                                | UI widget          | 12    |
| WPBakery                                              | WordPress plugin   | 12    |
| Zod                                                   | JS library         | 12    |
| Cloudflare Turnstile                                  | Bot protection     | 11    |
| Emotion                                               | CSS-in-JS          | 11    |
| Hotjar                                                | Analytics          | 11    |
| Judge.me                                              | Reviews            | 11    |
| Nuxt                                                  | App framework      | 11    |
| styled-components                                     | CSS-in-JS          | 11    |
| vanilla-lazyload                                      | JS library         | 11    |
| Vercel                                                | Hosting platform   | 11    |
| Amazon S3                                             | Hosting platform   | 10    |
| DOMPurify                                             | JS library         | 10    |
| Envoy                                                 | Web server         | 10    |
| Hostinger                                             | Hosting platform   | 10    |
| Inputmask                                             | UI widget          | 10    |
| Lodash                                                | JS library         | 10    |
| Rolldown                                              | Build tool         | 10    |
| Svelte                                                | UI framework       | 10    |
| WPML                                                  | WordPress plugin   | 10    |
| Caddy                                                 | Web server         | 9     |
| Drupal                                                | CMS                | 9     |
| Fastly                                                | CDN                | 9     |
| Flickity                                              | UI widget          | 9     |
| Google Maps                                           | Maps               | 9     |
| GTM4WP                                                | WordPress plugin   | 9     |
| GTranslate                                            | Translation        | 9     |
| IcoMoon                                               | Icon set           | 9     |
| ID5                                                   | Ads & tags         | 9     |
| IIS                                                   | Web server         | 9     |
| RequireJS                                             | JS library         | 9     |
| RTB House                                             | Ads & tags         | 9     |
| Slider Revolution                                     | WordPress plugin   | 9     |
| Webflow                                               | Website builder    | 9     |
| All in One SEO                                        | WordPress plugin   | 8     |
| Astro                                                 | App framework      | 8     |
| Autoptimize                                           | WordPress plugin   | 8     |
| Axios                                                 | JS library         | 8     |
| Bitrix                                                | CMS                | 8     |
| Flatpickr                                             | JS library         | 8     |
| Masonry                                               | UI widget          | 8     |
| Material Icons                                        | Icon set           | 8     |
| OneSignal                                             | Email & push       | 8     |
| Packery                                               | JS library         | 8     |
| PostHog                                               | Analytics          | 8     |
| Reddit Pixel                                          | Ads & tags         | 8     |
| VWO                                                   | A/B testing        | 8     |
| Google API Client                                     | JS library         | 7     |
| Google Cloud                                          | Hosting platform   | 7     |
| Hello Elementor                                       | WordPress theme    | 7     |
| Intercom                                              | Customer support   | 7     |
| Max Mega Menu                                         | WordPress plugin   | 7     |
| MediaElement.js                                       | Video player       | 7     |
| Pinterest Tag                                         | Ads & tags         | 7     |
| Popup Maker                                           | WordPress plugin   | 7     |
| PrestaShop                                            | E-commerce         | 7     |
| WP Rocket                                             | WordPress plugin   | 7     |
| AddToAny                                              | UI widget          | 6     |
| Anime.js                                              | JS library         | 6     |
| Cloudflare Rocket Loader                              | JS library         | 6     |
| Cookie-Script                                         | Cookie consent     | 6     |
| Express                                               | Server framework   | 6     |
| Gravity Forms                                         | WordPress plugin   | 6     |
| Hammer.js                                             | JS library         | 6     |
| Hulk Form Builder                                     | Forms & scheduling | 6     |
| Lightbox                                              | UI widget          | 6     |
| OpenX                                                 | Ads & tags         | 6     |
| Picturefill                                           | JS library         | 6     |
| Prebid.js                                             | Ads & tags         | 6     |
| skrollr                                               | JS library         | 6     |
| sprintf.js                                            | JS library         | 6     |
| SweetAlert2                                           | JS library         | 6     |
| TanStack Router                                       | JS library         | 6     |
| Tealium                                               | Ads & tags         | 6     |
| Typed.js                                              | JS library         | 6     |
| Usercentrics                                          | Cookie consent     | 6     |
| web-vitals                                            | JS library         | 6     |
| Yahoo! JAPAN Ads                                      | Ads & tags         | 6     |
| Amazon Ads                                            | Ads & tags         | 5     |
| Backbone.js                                           | UI framework       | 5     |
| bLazy                                                 | JS library         | 5     |
| Complianz                                             | Cookie consent     | 5     |
| Cookie Consent by Osano                               | Cookie consent     | 5     |
| Crazy Egg                                             | Analytics          | 5     |
| Datadog                                               | Monitoring         | 5     |
| Date Range Picker                                     | UI widget          | 5     |
| DDoS-Guard                                            | CDN                | 5     |
| Handlebars                                            | JS library         | 5     |
| HubSpot CMS                                           | CMS                | 5     |
| Ionicons                                              | Icon set           | 5     |
| Kinsta                                                | Hosting platform   | 5     |
| lightGallery                                          | UI widget          | 5     |
| LiteSpeed Cache                                       | WordPress plugin   | 5     |
| LiveIntent                                            | Ads & tags         | 5     |
| Lotame                                                | Ads & tags         | 5     |
| Mailchimp                                             | Email & push       | 5     |
| Micromodal.js                                         | JS library         | 5     |
| NiceScroll                                            | UI widget          | 5     |
| Pingdom RUM                                           | Monitoring         | 5     |
| QRCode.js                                             | JS library         | 5     |
| React Router                                          | App framework      | 5     |
| Ruby on Rails                                         | Server framework   | 5     |
| Segment                                               | Analytics          | 5     |
| shadcn/ui                                             | Component library  | 5     |
| Siteimprove Analytics                                 | Analytics          | 5     |
| TanStack Start                                        | App framework      | 5     |
| The Events Calendar                                   | WordPress plugin   | 5     |
| UserWay                                               | Accessibility      | 5     |
| X for Websites                                        | UI widget          | 5     |
| X Pixel                                               | Ads & tags         | 5     |
| ZoomInfo                                              | Analytics          | 5     |
| AB Tasty                                              | A/B testing        | 4     |
| AddToAny Share Buttons                                | WordPress plugin   | 4     |
| Advanced Ads                                          | WordPress plugin   | 4     |
| Ahrefs Web Analytics                                  | Analytics          | 4     |
| Ally                                                  | Accessibility      | 4     |
| Amplitude                                             | Analytics          | 4     |
| Astra                                                 | WordPress theme    | 4     |
| Auth.js                                               | Authentication     | 4     |
| Avada                                                 | WordPress theme    | 4     |
| Awin                                                  | Ads & tags         | 4     |
| Base UI                                               | Component library  | 4     |
| Borlabs Cookie                                        | Cookie consent     | 4     |
| Bunny CDN                                             | CDN                | 4     |
| Calendly                                              | Forms & scheduling | 4     |
| Comscore                                              | Analytics          | 4     |
| Equativ                                               | Ads & tags         | 4     |
| GeneratePress                                         | WordPress theme    | 4     |
| Google Interactive Media Ads                          | Ads & tags         | 4     |
| Google Translate                                      | Translation        | 4     |
| iubenda                                               | Cookie consent     | 4     |
| Lenis                                                 | JS library         | 4     |
| LiveInternet                                          | Analytics          | 4     |
| loadCSS                                               | JS library         | 4     |
| Lottie                                                | JS library         | 4     |
| mobile-detect.js                                      | JS library         | 4     |
| MonsterInsights                                       | WordPress plugin   | 4     |
| Mousetrap                                             | JS library         | 4     |
| MUI                                                   | Component library  | 4     |
| Mustache.js                                           | JS library         | 4     |
| OpenResty                                             | Web server         | 4     |
| particles.js                                          | JS library         | 4     |
| Polyfill.io                                           | JS library         | 4     |
| Programmable Search Engine                            | Search engine      | 4     |
| React Aria                                            | Component library  | 4     |
| Sitecore                                              | CMS                | 4     |
| Snap Pixel                                            | Ads & tags         | 4     |
| Solid                                                 | UI framework       | 4     |
| StackAdapt                                            | Ads & tags         | 4     |
| Stimulus                                              | UI framework       | 4     |
| Storyblok                                             | CMS                | 4     |
| Stripe                                                | Payments           | 4     |
| Taboola                                               | Ads & tags         | 4     |
| Three.js                                              | JS library         | 4     |
| Tiny Slider                                           | UI widget          | 4     |
| TranslatePress                                        | WordPress plugin   | 4     |
| Trustpilot                                            | Reviews            | 4     |
| typeahead.js                                          | UI widget          | 4     |
| Varnish                                               | Web server         | 4     |
| Venmo                                                 | Payments           | 4     |
| W3 Total Cache                                        | WordPress plugin   | 4     |
| Xandr                                                 | Ads & tags         | 4     |
| Zendesk                                               | Customer support   | 4     |
| accessiBe                                             | Accessibility      | 3     |
| Acquia Web Governance                                 | Analytics          | 3     |
| AddThis                                               | UI widget          | 3     |
| Adobe Launch                                          | Ads & tags         | 3     |
| Angular                                               | UI framework       | 3     |
| Apollo Client                                         | JS library         | 3     |
| Apollo.io                                             | Analytics          | 3     |
| Application Insights                                  | Monitoring         | 3     |
| Avada Builder                                         | WordPress plugin   | 3     |
| Azure Front Door                                      | CDN                | 3     |
| Bazaarvoice                                           | Reviews            | 3     |
| Blocksy                                               | WordPress theme    | 3     |
| Blogger                                               | CMS                | 3     |
| Bootstrap Icons                                       | Icon set           | 3     |
| Brevo                                                 | Email & push       | 3     |
| Bulma                                                 | CSS framework      | 3     |
| ClickCease                                            | Bot protection     | 3     |
| Clicky                                                | Analytics          | 3     |
| clipboard.js                                          | JS library         | 3     |
| Cloudflare Zaraz                                      | Ads & tags         | 3     |
| Commanders Act                                        | Ads & tags         | 3     |
| Consentmanager                                        | Cookie consent     | 3     |
| Contentsquare                                         | Analytics          | 3     |
| Convert                                               | A/B testing        | 3     |
| DataTables                                            | UI widget          | 3     |
| detectIncognito                                       | JS library         | 3     |
| Didomi                                                | Cookie consent     | 3     |
| Divi                                                  | WordPress theme    | 3     |
| Embla Carousel                                        | UI widget          | 3     |
| Essential Addons for Elementor                        | WordPress plugin   | 3     |
| FileSaver.js                                          | JS library         | 3     |
| FlyingPress                                           | WordPress plugin   | 3     |
| FormatJS                                              | JS library         | 3     |
| Foundation                                            | CSS framework      | 3     |
| Framer                                                | Website builder    | 3     |
| Gatsby                                                | App framework      | 3     |
| Getsitecontrol                                        | Forms & scheduling | 3     |
| GLightbox                                             | UI widget          | 3     |
| Google for WooCommerce                                | WordPress plugin   | 3     |
| Grafana Faro                                          | Monitoring         | 3     |
| Headroom.js                                           | UI widget          | 3     |
| Heroku                                                | Hosting platform   | 3     |
| IMask                                                 | JS library         | 3     |
| InMobi Choice                                         | Cookie consent     | 3     |
| Instafeed                                             | UI widget          | 3     |
| Instagram Embed                                       | UI widget          | 3     |
| Jetpack                                               | WordPress plugin   | 3     |
| js-xss                                                | JS library         | 3     |
| Kadence                                               | WordPress theme    | 3     |
| Knockout.js                                           | UI framework       | 3     |
| Laravel                                               | Server framework   | 3     |
| Leadfeeder                                            | Analytics          | 3     |
| Leaflet                                               | Maps               | 3     |
| LINE Tag                                              | Ads & tags         | 3     |
| LiveChat                                              | Customer support   | 3     |
| Livewire                                              | Server framework   | 3     |
| Magento                                               | E-commerce         | 3     |
| malihu custom scrollbar                               | UI widget          | 3     |
| Material Symbols                                      | Icon set           | 3     |
| Netlify                                               | Hosting platform   | 3     |
| New Relic                                             | Monitoring         | 3     |
| Parcel                                                | Build tool         | 3     |
| Plausible                                             | Analytics          | 3     |
| Plyr                                                  | Video player       | 3     |
| Redux Framework                                       | WordPress plugin   | 3     |
| Salesforce Marketing Cloud                            | Analytics          | 3     |
| Search & Filter                                       | WordPress plugin   | 3     |
| Searchanise                                           | Search engine      | 3     |
| ShareThis                                             | UI widget          | 3     |
| ShopMy                                                | Ads & tags         | 3     |
| SimpleBar                                             | UI widget          | 3     |
| Simpli.fi                                             | Ads & tags         | 3     |
| Smash Balloon                                         | WordPress plugin   | 3     |
| STOQ                                                  | E-commerce         | 3     |
| TablePress                                            | WordPress plugin   | 3     |
| Tawk.to                                               | Customer support   | 3     |
| Termly                                                | Cookie consent     | 3     |
| Top.Mail.Ru                                           | Analytics          | 3     |
| Trustindex                                            | Reviews            | 3     |
| TYPO3                                                 | CMS                | 3     |
| Woodmart                                              | WordPress theme    | 3     |
| WP Armour                                             | WordPress plugin   | 3     |
| wpDataTables                                          | WordPress plugin   | 3     |
| Yandex Advertising Network                            | Ads & tags         | 3     |
| Adagio                                                | Ads & tags         | 2     |
| AdinPlay                                              | Ads & tags         | 2     |
| Adobe Analytics                                       | Analytics          | 2     |
| Adobe Experience Manager                              | CMS                | 2     |
| Adobe Target                                          | A/B testing        | 2     |
| AdRiver                                               | Ads & tags         | 2     |
| AdRoll                                                | Ads & tags         | 2     |
| AdSense for Search                                    | Ads & tags         | 2     |
| Adskeeper                                             | Ads & tags         | 2     |
| Affilimate                                            | Ads & tags         | 2     |
| Affirm                                                | Payments           | 2     |
| Akamai                                                | CDN                | 2     |
| Akismet                                               | WordPress plugin   | 2     |
| Alibaba Cloud CAPTCHA                                 | Bot protection     | 2     |
| Amazon Pay                                            | Payments           | 2     |
| AngularJS                                             | UI framework       | 2     |
| Astra Pro                                             | WordPress plugin   | 2     |
| Attentive                                             | Email & push       | 2     |
| Axeptio                                               | Cookie consent     | 2     |
| Baidu Tongji                                          | Analytics          | 2     |
| BigCommerce                                           | E-commerce         | 2     |
| Blockify                                              | Bot protection     | 2     |
| Bloomreach                                            | Analytics          | 2     |
| Boomerang                                             | Monitoring         | 2     |
| Botfaqtor                                             | Bot protection     | 2     |
| Bowser                                                | JS library         | 2     |
| Bugsnag                                               | Monitoring         | 2     |
| Capacitor                                             | App framework      | 2     |
| Channel Talk                                          | Customer support   | 2     |
| Chartbeat                                             | Analytics          | 2     |
| Contentful                                            | CMS                | 2     |
| Cookie Information                                    | Cookie consent     | 2     |
| CryptoJS                                              | JS library         | 2     |
| Download Monitor                                      | WordPress plugin   | 2     |
| Dynatrace                                             | Monitoring         | 2     |
| ElementsKit                                           | WordPress plugin   | 2     |
| Elevar                                                | Ads & tags         | 2     |
| FastClick                                             | JS library         | 2     |
| Firebase                                              | Backend            | 2     |
| fullPage.js                                           | UI widget          | 2     |
| FullStory                                             | Analytics          | 2     |
| Fuse.js                                               | JS library         | 2     |
| GN Publisher                                          | WordPress plugin   | 2     |
| GoDaddy                                               | Hosting platform   | 2     |
| Google Code Prettify                                  | JS library         | 2     |
| Gorgias                                               | Customer support   | 2     |
| GovX ID                                               | E-commerce         | 2     |
| GP Premium                                            | WordPress plugin   | 2     |
| Headless UI                                           | Component library  | 2     |
| i18next                                               | JS library         | 2     |
| Image Watermark                                       | WordPress plugin   | 2     |
| Inspectlet                                            | Analytics          | 2     |
| InStockNotify                                         | E-commerce         | 2     |
| Intelligems                                           | A/B testing        | 2     |
| Jannah                                                | WordPress theme    | 2     |
| JetEngine                                             | WordPress plugin   | 2     |
| Joomla                                                | CMS                | 2     |
| js-sha256                                             | JS library         | 2     |
| jsTimezoneDetect                                      | JS library         | 2     |
| JW Player                                             | Video player       | 2     |
| Kadence Blocks                                        | WordPress plugin   | 2     |
| Kbite                                                 | E-commerce         | 2     |
| Kobalte                                               | Component library  | 2     |
| LayerSlider                                           | WordPress plugin   | 2     |
| Logicad                                               | Ads & tags         | 2     |
| Mediavine                                             | Ads & tags         | 2     |
| Menu Image                                            | WordPress plugin   | 2     |
| MetaSlider                                            | WordPress plugin   | 2     |
| Microsoft Advertising UET plugin                      | WordPress plugin   | 2     |
| MobX                                                  | JS library         | 2     |
| Mouseflow                                             | Analytics          | 2     |
| Nette                                                 | Server framework   | 2     |
| Newspaper                                             | WordPress theme    | 2     |
| Number Flow                                           | UI widget          | 2     |
| Okendo                                                | Reviews            | 2     |
| Optable                                               | Ads & tags         | 2     |
| OptinMonster                                          | Forms & scheduling | 2     |
| Osano                                                 | Cookie consent     | 2     |
| Oxygen                                                | WordPress plugin   | 2     |
| Page Links To                                         | WordPress plugin   | 2     |
| Page scroll to id                                     | WordPress plugin   | 2     |
| PageFly                                               | Website builder    | 2     |
| Phosphor Icons                                        | Icon set           | 2     |
| Pinterest Widgets                                     | UI widget          | 2     |
| Powerful Contact Form Builder                         | Forms & scheduling | 2     |
| QuadMenu                                              | WordPress plugin   | 2     |
| Quantcast                                             | Analytics          | 2     |
| RawGit                                                | CDN                | 2     |
| RD Station                                            | Analytics          | 2     |
| Redo                                                  | E-commerce         | 2     |
| Refersion                                             | Ads & tags         | 2     |
| Render                                                | Hosting platform   | 2     |
| Responsive Lightbox                                   | WordPress plugin   | 2     |
| REVIEWS.io                                            | Reviews            | 2     |
| Revive Adserver                                       | Ads & tags         | 2     |
| Riskified                                             | Bot protection     | 2     |
| Roxot                                                 | Ads & tags         | 2     |
| Royal Addons for Elementor                            | WordPress plugin   | 2     |
| Sanity                                                | CMS                | 2     |
| ScrollMagic                                           | JS library         | 2     |
| Servicepipe                                           | Bot protection     | 2     |
| ShareASale                                            | Ads & tags         | 2     |
| Shopify Forms                                         | Forms & scheduling | 2     |
| Slate                                                 | Analytics          | 2     |
| SmartNews Ads                                         | Ads & tags         | 2     |
| Smartsupp                                             | Customer support   | 2     |
| Smile.io                                              | E-commerce         | 2     |
| Snitcher                                              | Analytics          | 2     |
| Snowplow                                              | Analytics          | 2     |
| Social Intents                                        | Customer support   | 2     |
| Sojern                                                | Ads & tags         | 2     |
| Statsig                                               | A/B testing        | 2     |
| SvelteKit                                             | App framework      | 2     |
| SVG for Everybody                                     | JS library         | 2     |
| Tabler Icons                                          | Icon set           | 2     |
| tagDiv Composer                                       | WordPress plugin   | 2     |
| The Moneytizer                                        | Ads & tags         | 2     |
| ThumbmarkJS                                           | Bot protection     | 2     |
| Tippy.js                                              | JS library         | 2     |
| Tocca.js                                              | JS library         | 2     |
| Tolstoy                                               | Video player       | 2     |
| Turbo                                                 | UI framework       | 2     |
| Twenty Twenty                                         | WordPress theme    | 2     |
| Typography.com                                        | Font service       | 2     |
| UAParser.js                                           | JS library         | 2     |
| Ultimate Addons for Elementor                         | WordPress plugin   | 2     |
| Umami                                                 | Analytics          | 2     |
| Umbraco                                               | CMS                | 2     |
| Unlimited Elements for Elementor                      | WordPress plugin   | 2     |
| Vercel Analytics                                      | Analytics          | 2     |
| Video.js                                              | Video player       | 2     |
| Visually                                              | A/B testing        | 2     |
| Webgains                                              | Ads & tags         | 2     |
| what-input                                            | JS library         | 2     |
| Whatmore                                              | E-commerce         | 2     |
| WordPress Multisite                                   | CMS                | 2     |
| WP Fastest Cache                                      | WordPress plugin   | 2     |
| WP Popular Posts                                      | WordPress plugin   | 2     |
| WP Show Posts                                         | WordPress plugin   | 2     |
| WP Statistics                                         | Analytics          | 2     |
| WP-Optimize                                           | WordPress plugin   | 2     |
| WP-PageNavi                                           | WordPress plugin   | 2     |
| WPFront Scroll Top                                    | WordPress plugin   | 2     |
| XRegExp                                               | JS library         | 2     |
| Yahoo ConnectID                                       | Ads & tags         | 2     |
| Yotpo                                                 | Reviews            | 2     |
| Zoho SalesIQ                                          | Customer support   | 2     |
| 6sense                                                | Analytics          | 1     |
| a3 Lazy Load                                          | WordPress plugin   | 1     |
| ActiveCampaign                                        | Email & push       | 1     |
| Ad Lightning                                          | Ads & tags         | 1     |
| Ad-Shield                                             | Ads & tags         | 1     |
| Ada                                                   | Customer support   | 1     |
| ADMAN                                                 | Ads & tags         | 1     |
| Admiral                                               | Ads & tags         | 1     |
| Affiliatly                                            | Ads & tags         | 1     |
| Aimtell                                               | Email & push       | 1     |
| Ajax Search Lite                                      | WordPress plugin   | 1     |
| Akamai mPulse                                         | Monitoring         | 1     |
| Algolia                                               | Search engine      | 1     |
| Algolia Insights                                      | Analytics          | 1     |
| amCharts                                              | JS library         | 1     |
| AMP                                                   | App framework      | 1     |
| Angie                                                 | Web server         | 1     |
| Animate It!                                           | WordPress plugin   | 1     |
| Ant Design                                            | Component library  | 1     |
| Anubis                                                | Bot protection     | 1     |
| AnyMind                                               | Ads & tags         | 1     |
| AnyTrack                                              | Ads & tags         | 1     |
| Apache ECharts                                        | JS library         | 1     |
| AppLovin                                              | Ads & tags         | 1     |
| AppsFlyer                                             | Analytics          | 1     |
| Appwrite                                              | Backend            | 1     |
| Assertive Yield                                       | Ads & tags         | 1     |
| AudienceOne                                           | Ads & tags         | 1     |
| Audigent                                              | Ads & tags         | 1     |
| AudioEye                                              | Accessibility      | 1     |
| Awesomplete                                           | UI widget          | 1     |
| AWS WAF                                               | Bot protection     | 1     |
| Azion                                                 | CDN                | 1     |
| b→dash                                                | Analytics          | 1     |
| Base44                                                | AI builder         | 1     |
| Beaver Builder                                        | WordPress plugin   | 1     |
| Bitmovin                                              | Video player       | 1     |
| BitNinja                                              | Bot protection     | 1     |
| Bizible                                               | Analytics          | 1     |
| BlockAdBlock                                          | JS library         | 1     |
| BotD                                                  | Bot protection     | 1     |
| Braze                                                 | Email & push       | 1     |
| Breeze                                                | WordPress plugin   | 1     |
| Bricks                                                | WordPress theme    | 1     |
| browser-update.org                                    | JS library         | 1     |
| Bunny Fonts                                           | Font service       | 1     |
| Burst Statistics                                      | Analytics          | 1     |
| CallRail                                              | Analytics          | 1     |
| CDNFonts                                              | Font service       | 1     |
| CF7 Apps                                              | WordPress plugin   | 1     |
| Chakra UI                                             | Component library  | 1     |
| Chart.js                                              | JS library         | 1     |
| Chatwoot                                              | Customer support   | 1     |
| Choices.js                                            | JS library         | 1     |
| CivicPlus                                             | CMS                | 1     |
| Clickagy                                              | Ads & tags         | 1     |
| Cloudinary                                            | CDN                | 1     |
| Conditional Fields for Contact Form 7                 | WordPress plugin   | 1     |
| Confiant                                              | Ads & tags         | 1     |
| Connatix                                              | Video player       | 1     |
| Content Views                                         | WordPress plugin   | 1     |
| Cookie Compliance                                     | Cookie consent     | 1     |
| CountUp.js                                            | JS library         | 1     |
| Craft CMS                                             | CMS                | 1     |
| Curalate                                              | Reviews            | 1     |
| CyberPanel                                            | Hosting platform   | 1     |
| DataDome                                              | Bot protection     | 1     |
| Dialogflow Messenger                                  | Customer support   | 1     |
| DigitalOcean Spaces                                   | Hosting platform   | 1     |
| Digiteka                                              | Video player       | 1     |
| Divi Carousel Lite                                    | WordPress plugin   | 1     |
| DocAccess                                             | Accessibility      | 1     |
| DoubleVerify                                          | Ads & tags         | 1     |
| Drag and Drop Multiple File Upload for Contact Form 7 | WordPress plugin   | 1     |
| Dropzone                                              | JS library         | 1     |
| econda                                                | Analytics          | 1     |
| Edlio                                                 | CMS                | 1     |
| Element Plus                                          | Component library  | 1     |
| Elfsight                                              | UI widget          | 1     |
| Embedly                                               | UI widget          | 1     |
| Engageware                                            | Customer support   | 1     |
| EWWW Image Optimizer                                  | WordPress plugin   | 1     |
| Extend                                                | E-commerce         | 1     |
| Ezoic                                                 | Ads & tags         | 1     |
| F5 Distributed Cloud                                  | Bot protection     | 1     |
| Fabric.js                                             | JS library         | 1     |
| Factors.ai                                            | Analytics          | 1     |
| Finsweet Attributes                                   | UI widget          | 1     |
| FirstPromoter                                         | Ads & tags         | 1     |
| FlexSearch                                            | JS library         | 1     |
| Flocktory                                             | Ads & tags         | 1     |
| Flowbox                                               | Reviews            | 1     |
| FLUX                                                  | Ads & tags         | 1     |
| focus-trap                                            | JS library         | 1     |
| focus-visible                                         | JS library         | 1     |
| Font Face Observer                                    | JS library         | 1     |
| Formidable Forms                                      | WordPress plugin   | 1     |
| Forter                                                | Bot protection     | 1     |
| Frontify                                              | CDN                | 1     |
| FullCalendar                                          | UI widget          | 1     |
| G2                                                    | Ads & tags         | 1     |
| Gemius                                                | Analytics          | 1     |
| Genesys Cloud                                         | Customer support   | 1     |
| GitHub Pages                                          | Hosting platform   | 1     |
| Global-e                                              | E-commerce         | 1     |
| glomex                                                | Video player       | 1     |
| Google Analytics for WooCommerce                      | WordPress plugin   | 1     |
| Google Reader Revenue Manager                         | Paywall            | 1     |
| govDelivery                                           | Email & push       | 1     |
| Gunicorn                                              | Web server         | 1     |
| HandL UTM Grabber                                     | WordPress plugin   | 1     |
| HappyAddons                                           | WordPress plugin   | 1     |
| Helix Ultimate                                        | CMS                | 1     |
| Heroicons                                             | Icon set           | 1     |
| Histats                                               | Analytics          | 1     |
| htmx                                                  | UI framework       | 1     |
| Hugo                                                  | Site generator     | 1     |
| HUMAN                                                 | Bot protection     | 1     |
| Ibexa                                                 | CMS                | 1     |
| Iconify                                               | Icon set           | 1     |
| Iconoir                                               | Icon set           | 1     |
| iframe-resizer                                        | JS library         | 1     |
| impact.com                                            | Ads & tags         | 1     |
| Inertia.js                                            | App framework      | 1     |
| INFOnline                                             | Analytics          | 1     |
| Instaread                                             | Video player       | 1     |
| intl-tel-input                                        | UI widget          | 1     |
| ipify                                                 | Analytics          | 1     |
| iSpot.tv                                              | Ads & tags         | 1     |
| Istio                                                 | Web server         | 1     |
| jBox                                                  | UI widget          | 1     |
| JetMenu                                               | WordPress plugin   | 1     |
| JetSearch                                             | WordPress plugin   | 1     |
| JetSmartFilters                                       | WordPress plugin   | 1     |
| JetTabs                                               | WordPress plugin   | 1     |
| Joinchat                                              | WordPress plugin   | 1     |
| js-base64                                             | JS library         | 1     |
| Jssor Slider                                          | UI widget          | 1     |
| Keycloak                                              | Authentication     | 1     |
| KickFire                                              | Ads & tags         | 1     |
| Kilkaya                                               | Analytics          | 1     |
| Kit                                                   | Email & push       | 1     |
| Klevu                                                 | Search engine      | 1     |
| Konva                                                 | JS library         | 1     |
| Lagoon                                                | Hosting platform   | 1     |
| LaunchDarkly                                          | A/B testing        | 1     |
| Lead Forensics                                        | Analytics          | 1     |
| Loox                                                  | Reviews            | 1     |
| Loqate                                                | E-commerce         | 1     |
| Magellan AI                                           | Ads & tags         | 1     |
| MANGO OFFICE                                          | Analytics          | 1     |
| Marketo                                               | Analytics          | 1     |
| Marketo Forms                                         | Forms & scheduling | 1     |
| MathJax                                               | JS library         | 1     |
| Mautic                                                | Analytics          | 1     |
| MC4WP                                                 | WordPress plugin   | 1     |
| MediaWiki                                             | CMS                | 1     |
| Medietall                                             | Analytics          | 1     |
| Meta pixel for WordPress                              | WordPress plugin   | 1     |
| Metricool                                             | Analytics          | 1     |
| MGID                                                  | Ads & tags         | 1     |
| Mieruca Heatmap                                       | Analytics          | 1     |
| MinMaxify                                             | E-commerce         | 1     |
| Minty                                                 | E-commerce         | 1     |
| Mixpanel                                              | Analytics          | 1     |
| MNTN                                                  | Ads & tags         | 1     |
| MoEngage                                              | Email & push       | 1     |
| Monotype Fonts                                        | Font service       | 1     |
| Mux                                                   | Video player       | 1     |
| Myra                                                  | Bot protection     | 1     |
| Naver Analytics                                       | Analytics          | 1     |
| Neve                                                  | WordPress theme    | 1     |
| NeverBounce                                           | Email & push       | 1     |
| NiCE CXone                                            | Customer support   | 1     |
| Nielsen                                               | Analytics          | 1     |
| NitroPack                                             | CDN                | 1     |
| Numeral.js                                            | JS library         | 1     |
| Nunjucks                                              | JS library         | 1     |
| OceanWP                                               | WordPress theme    | 1     |
| Oktopost                                              | Analytics          | 1     |
| optAd360                                              | Ads & tags         | 1     |
| Optimizely CMS                                        | CMS                | 1     |
| Ouibounce                                             | UI widget          | 1     |
| Pace                                                  | UI widget          | 1     |
| Paddle                                                | Payments           | 1     |
| Page Builder by SiteOrigin                            | WordPress plugin   | 1     |
| Panda CSS                                             | CSS-in-JS          | 1     |
| Pantheon                                              | Hosting platform   | 1     |
| Pardot                                                | Analytics          | 1     |
| Partnerize                                            | Ads & tags         | 1     |
| PartnerStack                                          | Ads & tags         | 1     |
| Partytown                                             | JS library         | 1     |
| PDF.js                                                | JS library         | 1     |
| Perfmatters                                           | WordPress plugin   | 1     |
| Performance Lab                                       | WordPress plugin   | 1     |
| Phusion Passenger                                     | Web server         | 1     |
| Piano Analytics                                       | Analytics          | 1     |
| Pikaday                                               | UI widget          | 1     |
| Platform.sh                                           | Hosting platform   | 1     |
| Plethora Tabs + Accordions                            | WordPress plugin   | 1     |
| Plone                                                 | CMS                | 1     |
| Podscribe                                             | Ads & tags         | 1     |
| Polylang                                              | WordPress plugin   | 1     |
| Poptin                                                | Forms & scheduling | 1     |
| Post Views Counter                                    | WordPress plugin   | 1     |
| Postscript                                            | Email & push       | 1     |
| PowerPack for Elementor                               | WordPress plugin   | 1     |
| POWR                                                  | Forms & scheduling | 1     |
| Preciso                                               | Ads & tags         | 1     |
| Prism                                                 | JS library         | 1     |
| Prismic                                               | CMS                | 1     |
| ProfilePress                                          | WordPress plugin   | 1     |
| ProfitWell                                            | Analytics          | 1     |
| PublishPress Taxonomies                               | WordPress plugin   | 1     |
| Pubstack                                              | Ads & tags         | 1     |
| PubSubJS                                              | JS library         | 1     |
| Punycode.js                                           | JS library         | 1     |
| Pusher                                                | Backend            | 1     |
| Qualtrics                                             | Forms & scheduling | 1     |
| Radix Icons                                           | Icon set           | 1     |
| Radware Bot Manager                                   | Bot protection     | 1     |
| Railway                                               | Hosting platform   | 1     |
| Raptive                                               | Ads & tags         | 1     |
| ReadSpeaker                                           | Accessibility      | 1     |
| Remix Icon                                            | Icon set           | 1     |
| Report URI                                            | Monitoring         | 1     |
| Rive                                                  | JS library         | 1     |
| Roistat                                               | Analytics          | 1     |
| Rollbar                                               | Monitoring         | 1     |
| Rspack                                                | Build tool         | 1     |
| Salesforce Chat                                       | Customer support   | 1     |
| Salesforce Personalization                            | A/B testing        | 1     |
| SAP Customer Data Cloud                               | Authentication     | 1     |
| ScrollReveal                                          | JS library         | 1     |
| Seedtag                                               | Ads & tags         | 1     |
| Sentry for WordPress                                  | WordPress plugin   | 1     |
| SEOmatic                                              | CMS                | 1     |
| Shariff                                               | UI widget          | 1     |
| Shiprocket Promise                                    | E-commerce         | 1     |
| Shoplazza                                             | E-commerce         | 1     |
| Signifyd                                              | Bot protection     | 1     |
| Simple Banner                                         | WordPress plugin   | 1     |
| Simple Lightbox                                       | WordPress plugin   | 1     |
| single-spa                                            | JS library         | 1     |
| Site Search 360                                       | Search engine      | 1     |
| SiteGround Speed Optimizer                            | WordPress plugin   | 1     |
| Skeepers                                              | Reviews            | 1     |
| Skimlinks                                             | Ads & tags         | 1     |
| Slideout.js                                           | UI widget          | 1     |
| Sly                                                   | UI widget          | 1     |
| Smart Slider 3                                        | WordPress plugin   | 1     |
| Smush                                                 | WordPress plugin   | 1     |
| Snap.svg                                              | JS library         | 1     |
| Socket.IO                                             | JS library         | 1     |
| SockJS                                                | JS library         | 1     |
| SoundCloud Widget                                     | UI widget          | 1     |
| Spectra                                               | WordPress plugin   | 1     |
| Split                                                 | A/B testing        | 1     |
| Splitting                                             | JS library         | 1     |
| Spotify Pixel                                         | Ads & tags         | 1     |
| StackTrace.js                                         | JS library         | 1     |
| Statcounter                                           | Analytics          | 1     |
| Stencil                                               | UI framework       | 1     |
| Sucuri                                                | CDN                | 1     |
| Supabase                                              | Backend            | 1     |
| Supership                                             | Ads & tags         | 1     |
| Talkdesk                                              | Customer support   | 1     |
| TanStack Query                                        | JS library         | 1     |
| Tapcart                                               | E-commerce         | 1     |
| Tapfiliate                                            | Ads & tags         | 1     |
| Telegram Widgets                                      | UI widget          | 1     |
| Tengine                                               | Web server         | 1     |
| TermsFeed                                             | Cookie consent     | 1     |
| The Hotels Network                                    | E-commerce         | 1     |
| TinyMCE                                               | Code editor        | 1     |
| Toastify JS                                           | UI widget          | 1     |
| Tom Select                                            | UI widget          | 1     |
| TrackJS                                               | Monitoring         | 1     |
| TransUnion TruAudience                                | Ads & tags         | 1     |
| TrueVault                                             | Cookie consent     | 1     |
| Trusted Shops                                         | Reviews            | 1     |
| TrustedSite                                           | Reviews            | 1     |
| Trustmary                                             | Reviews            | 1     |
| Twenty Twenty-Five                                    | WordPress theme    | 1     |
| Typesense                                             | Search engine      | 1     |
| UIkit                                                 | CSS framework      | 1     |
| UIS                                                   | Analytics          | 1     |
| Ultimate Blocks                                       | WordPress plugin   | 1     |
| Unbounce                                              | Forms & scheduling | 1     |
| Unified ID 2.0                                        | Ads & tags         | 1     |
| UnoCSS                                                | CSS framework      | 1     |
| Untitled UI design kit                                | Component library  | 1     |
| Upsellit                                              | Forms & scheduling | 1     |
| User Insight                                          | Analytics          | 1     |
| UserVoice                                             | Customer support   | 1     |
| VanillaMasker                                         | JS library         | 1     |
| Varify                                                | A/B testing        | 1     |
| Varioqub                                              | A/B testing        | 1     |
| vBulletin                                             | CMS                | 1     |
| Viant                                                 | Ads & tags         | 1     |
| VK Open API                                           | UI widget          | 1     |
| Vuetify                                               | Component library  | 1     |
| Wayvia                                                | E-commerce         | 1     |
| Web Analytics Italia                                  | Analytics          | 1     |
| webcomponents.js                                      | JS library         | 1     |
| WebEngage                                             | Email & push       | 1     |
| Weglot                                                | Translation        | 1     |
| Widget Options                                        | WordPress plugin   | 1     |
| Wistia                                                | Video player       | 1     |
| Wix                                                   | Website builder    | 1     |
| WonderPush                                            | Email & push       | 1     |
| WooCommerce PayPal Payments                           | WordPress plugin   | 1     |
| Wordfence                                             | WordPress plugin   | 1     |
| WordPress.com                                         | Hosting platform   | 1     |
| WP Accessibility                                      | WordPress plugin   | 1     |
| WP Consent API                                        | WordPress plugin   | 1     |
| WP Responsive Recent Post Slider                      | WordPress plugin   | 1     |
| WP Search with Algolia                                | WordPress plugin   | 1     |
| WP Video Popup                                        | WordPress plugin   | 1     |
| WPConsent                                             | WordPress plugin   | 1     |
| Wyllo                                                 | Bot protection     | 1     |
| Yext                                                  | Search engine      | 1     |
| Zag.js                                                | Component library  | 1     |
| Zepto                                                 | JS library         | 1     |
| Zipkin                                                | Monitoring         | 1     |

## Top sites

188 of 1762 technologies show on none of them.

| Technology                                            | Category           | Sites |
| ----------------------------------------------------- | ------------------ | ----- |
| Google Tag Manager                                    | Ads & tags         | 2900  |
| Google Analytics                                      | Analytics          | 2575  |
| core-js                                               | JS library         | 1937  |
| jQuery                                                | JS library         | 1832  |
| React                                                 | UI framework       | 1746  |
| Cloudflare                                            | Hosting platform   | 1503  |
| Webpack                                               | Build tool         | 1384  |
| Google Fonts                                          | Font service       | 1220  |
| Facebook Pixel                                        | Ads & tags         | 934   |
| Google Ads                                            | Ads & tags         | 878   |
| Tailwind                                              | CSS framework      | 870   |
| Nginx                                                 | Web server         | 867   |
| Google Publisher Tag                                  | Ads & tags         | 752   |
| Microsoft Advertising                                 | Ads & tags         | 752   |
| Amazon Web Services                                   | Hosting platform   | 742   |
| Amazon CloudFront                                     | CDN                | 729   |
| OneTrust                                              | Cookie consent     | 726   |
| Next.js                                               | App framework      | 720   |
| jsDelivr                                              | CDN                | 697   |
| Font Awesome                                          | Icon set           | 670   |
| Swiper                                                | UI widget          | 669   |
| WordPress                                             | CMS                | 603   |
| Bootstrap                                             | CSS framework      | 565   |
| Cloudflare Web Analytics                              | Analytics          | 542   |
| LinkedIn Insight Tag                                  | Ads & tags         | 530   |
| Preact                                                | UI framework       | 529   |
| Microsoft Clarity                                     | Analytics          | 496   |
| Sentry                                                | Monitoring         | 477   |
| Funding Choices                                       | Cookie consent     | 420   |
| Next.js App Router                                    | App framework      | 403   |
| Day.js                                                | JS library         | 399   |
| Vue                                                   | UI framework       | 384   |
| Vite                                                  | Build tool         | 372   |
| Prebid.js                                             | Ads & tags         | 358   |
| Criteo                                                | Ads & tags         | 355   |
| Amazon Ads                                            | Ads & tags         | 353   |
| Apache HTTP Server                                    | Web server         | 345   |
| cdnjs                                                 | CDN                | 342   |
| jQuery UI                                             | UI widget          | 332   |
| Google AdSense                                        | Ads & tags         | 325   |
| ID5                                                   | Ads & tags         | 323   |
| Campaign Manager 360                                  | Ads & tags         | 321   |
| Lit                                                   | UI framework       | 319   |
| RxJS                                                  | JS library         | 313   |
| Radix UI                                              | Component library  | 304   |
| Slick                                                 | UI widget          | 302   |
| Reddit Pixel                                          | Ads & tags         | 301   |
| X Pixel                                               | Ads & tags         | 297   |
| jQuery Migrate                                        | JS library         | 293   |
| Turbopack                                             | Build tool         | 291   |
| Yoast SEO                                             | WordPress plugin   | 285   |
| GSAP                                                  | JS library         | 282   |
| RTB House                                             | Ads & tags         | 279   |
| TikTok Pixel                                          | Ads & tags         | 277   |
| Comscore                                              | Analytics          | 274   |
| reCAPTCHA                                             | Bot protection     | 274   |
| Lotame                                                | Ads & tags         | 268   |
| Sign in with Google                                   | Authentication     | 264   |
| HubSpot Analytics                                     | Analytics          | 257   |
| YouTube                                               | Video player       | 255   |
| Fastly                                                | CDN                | 238   |
| Lodash                                                | JS library         | 230   |
| Adobe Launch                                          | Ads & tags         | 223   |
| Envoy                                                 | Web server         | 221   |
| Zod                                                   | JS library         | 219   |
| OpenX                                                 | Ads & tags         | 218   |
| Adobe Analytics                                       | Analytics          | 217   |
| Akamai                                                | CDN                | 216   |
| LazySizes                                             | JS library         | 212   |
| Drupal                                                | CMS                | 210   |
| OpenAI Ads                                            | Ads & tags         | 207   |
| Adobe Fonts                                           | Font service       | 206   |
| Modernizr                                             | JS library         | 200   |
| Yandex Metrica                                        | Analytics          | 198   |
| Goober                                                | CSS-in-JS          | 193   |
| Google Hosted Libraries                               | CDN                | 192   |
| Google Cloud                                          | Hosting platform   | 190   |
| Datadog                                               | Monitoring         | 188   |
| Emotion                                               | CSS-in-JS          | 188   |
| js-cookie                                             | JS library         | 188   |
| React Router                                          | App framework      | 184   |
| styled-components                                     | CSS-in-JS          | 179   |
| Hotjar                                                | Analytics          | 170   |
| HubSpot Forms                                         | Forms & scheduling | 170   |
| unpkg                                                 | CDN                | 166   |
| Motion                                                | JS library         | 161   |
| Rspack                                                | Build tool         | 154   |
| web-vitals                                            | JS library         | 150   |
| Chartbeat                                             | Analytics          | 146   |
| LiveIntent                                            | Ads & tags         | 146   |
| Popper                                                | JS library         | 146   |
| Tealium                                               | Ads & tags         | 145   |
| LiveRamp                                              | Ads & tags         | 143   |
| New Relic                                             | Monitoring         | 143   |
| Matomo                                                | Analytics          | 140   |
| Amplitude                                             | Analytics          | 138   |
| HubSpot Cookie Banner                                 | Cookie consent     | 136   |
| Lucide                                                | Icon set           | 136   |
| Adobe Experience Manager                              | CMS                | 135   |
| Vercel                                                | Hosting platform   | 132   |
| Marketo                                               | Analytics          | 131   |
| Epsilon                                               | Ads & tags         | 130   |
| The Trade Desk                                        | Ads & tags         | 129   |
| Didomi                                                | Cookie consent     | 127   |
| Rolldown                                              | Build tool         | 127   |
| Marfeel                                               | Analytics          | 121   |
| Nuxt                                                  | App framework      | 121   |
| Boomerang                                             | Monitoring         | 120   |
| Facebook SDK for JavaScript                           | UI widget          | 119   |
| Yahoo ConnectID                                       | Ads & tags         | 119   |
| DOMPurify                                             | JS library         | 116   |
| Parcel                                                | Build tool         | 116   |
| Amazon S3                                             | Hosting platform   | 115   |
| Varnish                                               | Web server         | 113   |
| Owl Carousel                                          | UI widget          | 112   |
| Cookiebot                                             | Cookie consent     | 111   |
| Parse.ly                                              | Analytics          | 111   |
| VWO                                                   | A/B testing        | 109   |
| Webflow                                               | Website builder    | 109   |
| Splide                                                | UI widget          | 107   |
| Taboola                                               | Ads & tags         | 107   |
| Cxense                                                | Analytics          | 106   |
| HubSpot Ads                                           | Ads & tags         | 106   |
| Underscore.js                                         | JS library         | 106   |
| Twemoji                                               | JS library         | 105   |
| Video.js                                              | Video player       | 103   |
| ZoomInfo                                              | Analytics          | 103   |
| Blockthrough                                          | Ads & tags         | 101   |
| Contentsquare                                         | Analytics          | 99    |
| PubMatic                                              | Ads & tags         | 99    |
| Snap Pixel                                            | Ads & tags         | 99    |
| Svelte                                                | UI framework       | 97    |
| Pinterest Tag                                         | Ads & tags         | 96    |
| Base UI                                               | Component library  | 95    |
| imagesLoaded                                          | JS library         | 94    |
| Moment.js                                             | JS library         | 93    |
| Snowplow                                              | Analytics          | 93    |
| Permutive                                             | Ads & tags         | 92    |
| Google Interactive Media Ads                          | Ads & tags         | 91    |
| Optable                                               | Ads & tags         | 90    |
| PHP                                                   | Language           | 87    |
| Astro                                                 | App framework      | 85    |
| FancyBox                                              | UI widget          | 84    |
| Qualified                                             | Customer support   | 84    |
| Waypoints                                             | JS library         | 84    |
| Qualtrics                                             | Forms & scheduling | 82    |
| OpenResty                                             | Web server         | 81    |
| StackAdapt                                            | Ads & tags         | 79    |
| Akamai mPulse                                         | Monitoring         | 78    |
| Animate.css                                           | CSS framework      | 78    |
| Piano                                                 | Paywall            | 77    |
| Alpine.js                                             | UI framework       | 76    |
| CookieYes                                             | Cookie consent     | 76    |
| Siteimprove Analytics                                 | Analytics          | 76    |
| Cloudflare Turnstile                                  | Bot protection     | 75    |
| Contentful                                            | CMS                | 75    |
| iframe-resizer                                        | JS library         | 74    |
| Audigent                                              | Ads & tags         | 73    |
| JW Player                                             | Video player       | 73    |
| WP Engine                                             | Hosting platform   | 73    |
| Admiral                                               | Ads & tags         | 72    |
| G2                                                    | Ads & tags         | 72    |
| Spotify Pixel                                         | Ads & tags         | 72    |
| Yahoo! JAPAN Ads                                      | Ads & tags         | 72    |
| IcoMoon                                               | Icon set           | 71    |
| PostHog                                               | Analytics          | 71    |
| Vimeo                                                 | Video player       | 71    |
| Angular                                               | UI framework       | 70    |
| AOS                                                   | JS library         | 70    |
| Gemius                                                | Analytics          | 70    |
| Magnite                                               | Ads & tags         | 70    |
| Optimizely                                            | A/B testing        | 70    |
| FormatJS                                              | JS library         | 69    |
| Hammer.js                                             | JS library         | 69    |
| Osano                                                 | Cookie consent     | 69    |
| TrustArc                                              | Cookie consent     | 68    |
| Usercentrics                                          | Cookie consent     | 68    |
| Xandr                                                 | Ads & tags         | 68    |
| Express                                               | Server framework   | 67    |
| 33Across                                              | Ads & tags         | 66    |
| Segment                                               | Analytics          | 66    |
| Select2                                               | UI widget          | 66    |
| vanilla-lazyload                                      | JS library         | 66    |
| Prism                                                 | JS library         | 65    |
| detectIncognito                                       | JS library         | 64    |
| Crazy Egg                                             | Analytics          | 63    |
| Sailthru                                              | Email & push       | 62    |
| Top.Mail.Ru                                           | Analytics          | 62    |
| js-xss                                                | JS library         | 61    |
| Pantheon                                              | Hosting platform   | 61    |
| Quantcast                                             | Analytics          | 61    |
| Wistia                                                | Video player       | 61    |
| WPML                                                  | WordPress plugin   | 61    |
| Cloudflare Rocket Loader                              | JS library         | 60    |
| Confiant                                              | Ads & tags         | 60    |
| Ruby on Rails                                         | Server framework   | 60    |
| DoubleVerify                                          | Ads & tags         | 59    |
| Ketch                                                 | Cookie consent     | 59    |
| Adobe Target                                          | A/B testing        | 58    |
| Plausible                                             | Analytics          | 58    |
| 6sense                                                | Analytics          | 57    |
| Echobox                                               | Analytics          | 57    |
| Elementor                                             | WordPress plugin   | 57    |
| React Aria                                            | Component library  | 57    |
| Yandex Advertising Network                            | Ads & tags         | 57    |
| Piano Analytics                                       | Analytics          | 56    |
| Google Reader Revenue Manager                         | Paywall            | 55    |
| MobX                                                  | JS library         | 55    |
| Netlify                                               | Hosting platform   | 55    |
| shadcn/ui                                             | Component library  | 55    |
| AppsFlyer                                             | Analytics          | 53    |
| Firebase                                              | Backend            | 53    |
| Bootstrap Icons                                       | Icon set           | 52    |
| OneSignal                                             | Email & push       | 52    |
| Apollo Client                                         | JS library         | 51    |
| Flickity                                              | UI widget          | 51    |
| InMobi Choice                                         | Cookie consent     | 51    |
| WordPress Multisite                                   | CMS                | 51    |
| WP Rocket                                             | WordPress plugin   | 51    |
| ASP.NET                                               | Server framework   | 50    |
| Backbone.js                                           | UI framework       | 50    |
| MUI                                                   | Component library  | 50    |
| Rank Math                                             | WordPress plugin   | 50    |
| Intercom                                              | Customer support   | 49    |
| focus-visible                                         | JS library         | 48    |
| Lottie                                                | JS library         | 48    |
| Marketo Forms                                         | Forms & scheduling | 48    |
| Nielsen                                               | Analytics          | 48    |
| Tippy.js                                              | JS library         | 48    |
| Azure Front Door                                      | CDN                | 47    |
| Brandmetrics                                          | Ads & tags         | 47    |
| Statsig                                               | A/B testing        | 47    |
| X for Websites                                        | UI widget          | 47    |
| CryptoJS                                              | JS library         | 46    |
| Imperva                                               | CDN                | 46    |
| Contact Form 7                                        | WordPress plugin   | 45    |
| Digital Analytics Program                             | Analytics          | 45    |
| HubSpot Chat                                          | Customer support   | 45    |
| Picturefill                                           | JS library         | 45    |
| Programmable Search Engine                            | Search engine      | 45    |
| Site Kit by Google                                    | WordPress plugin   | 45    |
| Ahrefs Web Analytics                                  | Analytics          | 44    |
| Demandbase                                            | Analytics          | 44    |
| Integral Ad Science                                   | Ads & tags         | 44    |
| JSON3                                                 | JS library         | 44    |
| SpeedCurve                                            | Monitoring         | 44    |
| Ad-Shield                                             | Ads & tags         | 43    |
| Elementor Pro                                         | WordPress plugin   | 43    |
| Fontsource                                            | Font service       | 43    |
| hls.js                                                | JS library         | 43    |
| Nano Stores                                           | JS library         | 43    |
| Sourcepoint                                           | Cookie consent     | 43    |
| Acquia                                                | Hosting platform   | 42    |
| AddToAny                                              | UI widget          | 42    |
| Consentmanager                                        | Cookie consent     | 42    |
| Teads                                                 | Ads & tags         | 42    |
| Trustpilot                                            | Reviews            | 42    |
| Axios                                                 | JS library         | 41    |
| Bombora                                               | Ads & tags         | 41    |
| DataDome                                              | Bot protection     | 41    |
| Dynatrace                                             | Monitoring         | 41    |
| Foundation                                            | CSS framework      | 41    |
| Headless UI                                           | Component library  | 41    |
| Heroicons                                             | Icon set           | 41    |
| Material Icons                                        | Icon set           | 41    |
| WordPress VIP                                         | Hosting platform   | 41    |
| Yahoo Ads                                             | Ads & tags         | 41    |
| Braze                                                 | Email & push       | 40    |
| RequireJS                                             | JS library         | 40    |
| AEM Operational Telemetry                             | Monitoring         | 39    |
| DataTables                                            | UI widget          | 39    |
| LiveInternet                                          | Analytics          | 39    |
| MNTN                                                  | Ads & tags         | 39    |
| PhotoSwipe                                            | UI widget          | 39    |
| AWS WAF                                               | Bot protection     | 38    |
| True Anthem                                           | Analytics          | 38    |
| Adjust                                                | Analytics          | 37    |
| HubSpot CMS                                           | CMS                | 37    |
| Istio                                                 | Web server         | 37    |
| Flatpickr                                             | JS library         | 36    |
| Google API Client                                     | JS library         | 36    |
| Isotope                                               | UI widget          | 36    |
| Novatiq                                               | Ads & tags         | 36    |
| Ensighten                                             | Ads & tags         | 35    |
| Stripe                                                | Payments           | 35    |
| Pubstack                                              | Ads & tags         | 34    |
| Pushly                                                | Email & push       | 34    |
| Stencil                                               | UI framework       | 34    |
| Three.js                                              | JS library         | 34    |
| Transcend                                             | Cookie consent     | 34    |
| WOW.js                                                | JS library         | 34    |
| Bizible                                               | Analytics          | 33    |
| GTM4WP                                                | WordPress plugin   | 33    |
| Innovid                                               | Ads & tags         | 33    |
| iubenda                                               | Cookie consent     | 33    |
| Mixpanel                                              | Analytics          | 33    |
| Mustache.js                                           | JS library         | 33    |
| Pardot                                                | Analytics          | 33    |
| Qrator                                                | Bot protection     | 33    |
| DDoS-Guard                                            | CDN                | 32    |
| Quora Pixel                                           | Ads & tags         | 32    |
| Salesforce Personalization                            | A/B testing        | 32    |
| U.S. Web Design System                                | Component library  | 32    |
| Adagio                                                | Ads & tags         | 31    |
| Algolia Insights                                      | Analytics          | 31    |
| Baidu Tongji                                          | Analytics          | 31    |
| DotMetrics                                            | Analytics          | 31    |
| Hugo                                                  | Site generator     | 31    |
| IIS                                                   | Web server         | 31    |
| RudderStack                                           | Analytics          | 31    |
| Sanity                                                | CMS                | 31    |
| Tengine                                               | Web server         | 31    |
| Wunderkind                                            | Email & push       | 31    |
| FullStory                                             | Analytics          | 30    |
| Intimate Merger                                       | Ads & tags         | 30    |
| Kameleoon                                             | A/B testing        | 30    |
| loadCSS                                               | JS library         | 30    |
| Skimlinks                                             | Ads & tags         | 30    |
| Stimulus                                              | UI framework       | 30    |
| Vercel Analytics                                      | Analytics          | 30    |
| Ad Lightning                                          | Ads & tags         | 29    |
| Adobe Experience Platform Web SDK                     | Analytics          | 29    |
| Handlebars                                            | JS library         | 29    |
| Heap                                                  | Analytics          | 29    |
| Intellimize                                           | A/B testing        | 29    |
| Quantum Metric                                        | Analytics          | 29    |
| Sitecore                                              | CMS                | 29    |
| Vercel Speed Insights                                 | Monitoring         | 29    |
| Adobe Dynamic Media                                   | CDN                | 28    |
| Application Insights                                  | Monitoring         | 28    |
| mParticle                                             | Analytics          | 28    |
| Sign in with Apple                                    | Authentication     | 28    |
| Solid                                                 | UI framework       | 28    |
| AdSense for Search                                    | Ads & tags         | 27    |
| AngularJS                                             | UI framework       | 27    |
| Auth.js                                               | Authentication     | 27    |
| bLazy                                                 | JS library         | 27    |
| Convert                                               | A/B testing        | 27    |
| Gatsby                                                | App framework      | 27    |
| GeoEdge                                               | Ads & tags         | 27    |
| Gravity Forms                                         | WordPress plugin   | 27    |
| LaunchDarkly                                          | A/B testing        | 27    |
| Shopify                                               | E-commerce         | 27    |
| UserWay                                               | Accessibility      | 27    |
| AB Tasty                                              | A/B testing        | 26    |
| Arc XP                                                | CMS                | 26    |
| GfK                                                   | Analytics          | 26    |
| IMask                                                 | JS library         | 26    |
| js-base64                                             | JS library         | 26    |
| Masonry                                               | UI widget          | 26    |
| Medallia                                              | Forms & scheduling | 26    |
| MediaElement.js                                       | Video player       | 26    |
| Slate                                                 | Analytics          | 26    |
| UAParser.js                                           | JS library         | 26    |
| Zendesk                                               | Customer support   | 26    |
| Adnami                                                | Ads & tags         | 25    |
| AdRoll                                                | Ads & tags         | 25    |
| clipboard.js                                          | JS library         | 25    |
| Curation Media                                        | Ads & tags         | 25    |
| FingerprintJS                                         | Bot protection     | 25    |
| Google Maps                                           | Maps               | 25    |
| LINE Tag                                              | Ads & tags         | 25    |
| Polyfill.io                                           | JS library         | 25    |
| QRCode.js                                             | JS library         | 25    |
| TYPO3                                                 | CMS                | 25    |
| accessiBe                                             | Accessibility      | 24    |
| Algolia                                               | Search engine      | 24    |
| Branch                                                | Analytics          | 24    |
| Clearbit                                              | Analytics          | 24    |
| Hello Elementor                                       | WordPress theme    | 24    |
| Module Federation                                     | Build tool         | 24    |
| Mousetrap                                             | JS library         | 24    |
| SvelteKit                                             | App framework      | 24    |
| Anonymised                                            | Ads & tags         | 23    |
| FileSaver.js                                          | JS library         | 23    |
| Instagram Embed                                       | UI widget          | 23    |
| Material Symbols                                      | Icon set           | 23    |
| Micromodal.js                                         | JS library         | 23    |
| Oracle Eloqua                                         | Analytics          | 23    |
| Podscribe                                             | Ads & tags         | 23    |
| Report URI                                            | Monitoring         | 23    |
| SoundManager 2                                        | JS library         | 23    |
| sprintf.js                                            | JS library         | 23    |
| TablePress                                            | WordPress plugin   | 23    |
| WPBakery                                              | WordPress plugin   | 23    |
| Capterra                                              | Ads & tags         | 22    |
| Grafana Faro                                          | Monitoring         | 22    |
| impact.com                                            | Ads & tags         | 22    |
| Leadfeeder                                            | Analytics          | 22    |
| Lozad.js                                              | JS library         | 22    |
| Salesloft                                             | Analytics          | 22    |
| Ant Design                                            | Component library  | 21    |
| Clay                                                  | Analytics          | 21    |
| Cloudinary                                            | CDN                | 21    |
| Framer                                                | Website builder    | 21    |
| i18next                                               | JS library         | 21    |
| Lenis                                                 | JS library         | 21    |
| LiteSpeed                                             | Web server         | 21    |
| Mediascope                                            | Analytics          | 21    |
| mobile-detect.js                                      | JS library         | 21    |
| Zeta Global                                           | Ads & tags         | 21    |
| Apollo.io                                             | Analytics          | 20    |
| cmdk                                                  | UI widget          | 20    |
| Cookie Consent by Osano                               | Cookie consent     | 20    |
| imgix                                                 | CDN                | 20    |
| Jotai                                                 | JS library         | 20    |
| malihu custom scrollbar                               | UI widget          | 20    |
| Nativo                                                | Ads & tags         | 20    |
| Page Links To                                         | WordPress plugin   | 20    |
| PartnerStack                                          | Ads & tags         | 20    |
| Salesforce Chat                                       | Customer support   | 20    |
| ScrollMagic                                           | JS library         | 20    |
| Algolia DocSearch                                     | Search engine      | 19    |
| js-sha256                                             | JS library         | 19    |
| Leaflet                                               | Maps               | 19    |
| Optimera                                              | Ads & tags         | 19    |
| Pingdom RUM                                           | Monitoring         | 19    |
| PubSubJS                                              | JS library         | 19    |
| Turbo                                                 | UI framework       | 19    |
| Vidyard                                               | Video player       | 19    |
| VK Open API                                           | UI widget          | 19    |
| ArcSpan                                               | Ads & tags         | 18    |
| Assertive Yield                                       | Ads & tags         | 18    |
| BlueConic                                             | Analytics          | 18    |
| BrightEdge                                            | Analytics          | 18    |
| Bunny CDN                                             | CDN                | 18    |
| Commanders Act                                        | Ads & tags         | 18    |
| Connatix                                              | Video player       | 18    |
| Digioh                                                | Forms & scheduling | 18    |
| Element Plus                                          | Component library  | 18    |
| Highcharts                                            | JS library         | 18    |
| htmx                                                  | UI framework       | 18    |
| HUMAN                                                 | Bot protection     | 18    |
| KaTeX                                                 | JS library         | 18    |
| Kong                                                  | Web server         | 18    |
| Mouseflow                                             | Analytics          | 18    |
| Outbrain                                              | Ads & tags         | 18    |
| Punycode.js                                           | JS library         | 18    |
| Rokt                                                  | Ads & tags         | 18    |
| SAP Customer Data Cloud                               | Authentication     | 18    |
| Trackonomics                                          | Ads & tags         | 18    |
| Treasure Data                                         | Analytics          | 18    |
| Brightcove                                            | Video player       | 17    |
| DataGrail                                             | Cookie consent     | 17    |
| EqualWeb                                              | Accessibility      | 17    |
| Google Translate                                      | Translation        | 17    |
| Klaviyo                                               | Email & push       | 17    |
| Max Mega Menu                                         | WordPress plugin   | 17    |
| Relevant Digital                                      | Ads & tags         | 17    |
| Schema App                                            | Analytics          | 17    |
| TechTarget                                            | Ads & tags         | 17    |
| tvScientific                                          | Ads & tags         | 17    |
| Unified ID 2.0                                        | Ads & tags         | 17    |
| Vector                                                | Analytics          | 17    |
| Bowser                                                | JS library         | 16    |
| Browsi                                                | Ads & tags         | 16    |
| Bugsnag                                               | Monitoring         | 16    |
| Dreamdata                                             | Analytics          | 16    |
| Elastic APM                                           | Monitoring         | 16    |
| ElasticPress                                          | WordPress plugin   | 16    |
| FLUX                                                  | Ads & tags         | 16    |
| Freestar                                              | Ads & tags         | 16    |
| Heroku                                                | Hosting platform   | 16    |
| Iconify                                               | Icon set           | 16    |
| Kilkaya                                               | Analytics          | 16    |
| Magellan AI                                           | Ads & tags         | 16    |
| nuqs                                                  | JS library         | 16    |
| SmartNews Ads                                         | Ads & tags         | 16    |
| YUI                                                   | JS library         | 16    |
| Awin                                                  | Ads & tags         | 15    |
| Boomtrain                                             | Email & push       | 15    |
| Caddy                                                 | Web server         | 15    |
| Captify                                               | Ads & tags         | 15    |
| Chakra UI                                             | Component library  | 15    |
| ES6-Promise                                           | JS library         | 15    |
| Fides                                                 | Cookie consent     | 15    |
| Firework                                              | Video player       | 15    |
| Howler.js                                             | JS library         | 15    |
| Mindbox                                               | Analytics          | 15    |
| Playwire                                              | Ads & tags         | 15    |
| Queryly                                               | Search engine      | 15    |
| Sensors Data                                          | Analytics          | 15    |
| StyleX                                                | CSS-in-JS          | 15    |
| Viafoura                                              | Comments           | 15    |
| a11y-dialog                                           | UI widget          | 14    |
| AdRiver                                               | Ads & tags         | 14    |
| Alibaba Cloud CDN                                     | CDN                | 14    |
| Angular Material                                      | Component library  | 14    |
| Anime.js                                              | JS library         | 14    |
| Chili Piper                                           | Forms & scheduling | 14    |
| Clickagy                                              | Ads & tags         | 14    |
| Complianz                                             | Cookie consent     | 14    |
| Coveo                                                 | Search engine      | 14    |
| Essential Addons for Elementor                        | WordPress plugin   | 14    |
| hCaptcha                                              | Bot protection     | 14    |
| Headroom.js                                           | UI widget          | 14    |
| highlight.js                                          | JS library         | 14    |
| Inputmask                                             | UI widget          | 14    |
| intl-tel-input                                        | UI widget          | 14    |
| ip-api                                                | Backend            | 14    |
| Kargo                                                 | Ads & tags         | 14    |
| LiveChat                                              | Customer support   | 14    |
| MathJax                                               | JS library         | 14    |
| MonsterInsights                                       | WordPress plugin   | 14    |
| Piwik PRO                                             | Analytics          | 14    |
| Prismic                                               | CMS                | 14    |
| Redux                                                 | JS library         | 14    |
| Rive                                                  | JS library         | 14    |
| Smartocto                                             | Analytics          | 14    |
| Socket.IO                                             | JS library         | 14    |
| Sophi                                                 | Paywall            | 14    |
| Survicate                                             | Forms & scheduling | 14    |
| SVG for Everybody                                     | JS library         | 14    |
| Tencent EdgeOne                                       | CDN                | 14    |
| Termly                                                | Cookie consent     | 14    |
| Utiq                                                  | Cookie consent     | 14    |
| Apache Traffic Server                                 | Web server         | 13    |
| AudioEye                                              | Accessibility      | 13    |
| CJ Affiliate                                          | Ads & tags         | 13    |
| CleverTap                                             | Analytics          | 13    |
| Cloudflare Zaraz                                      | Ads & tags         | 13    |
| Contentstack                                          | CMS                | 13    |
| fluct                                                 | Ads & tags         | 13    |
| HUMAN Malvertising Defense                            | Ads & tags         | 13    |
| INFOnline                                             | Analytics          | 13    |
| jsrsasign                                             | JS library         | 13    |
| Lead Forensics                                        | Analytics          | 13    |
| Localist                                              | Forms & scheduling | 13    |
| Logicad                                               | Ads & tags         | 13    |
| Maze                                                  | Analytics          | 13    |
| Membrana Media                                        | Ads & tags         | 13    |
| Rakuten Advertising                                   | Ads & tags         | 13    |
| Raptive                                               | Ads & tags         | 13    |
| Slardar                                               | Monitoring         | 13    |
| TanStack Router                                       | JS library         | 13    |
| typeahead.js                                          | UI widget          | 13    |
| Umami                                                 | Analytics          | 13    |
| Varioqub                                              | A/B testing        | 13    |
| Weglot                                                | Translation        | 13    |
| what-input                                            | JS library         | 13    |
| AdRecover                                             | Ads & tags         | 12    |
| Autoptimize                                           | WordPress plugin   | 12    |
| Builder.io                                            | CMS                | 12    |
| ClickCease                                            | Bot protection     | 12    |
| Common Room                                           | Analytics          | 12    |
| FouAnalytics                                          | Ads & tags         | 12    |
| GTranslate                                            | Translation        | 12    |
| Intent IQ                                             | Ads & tags         | 12    |
| Kinsta                                                | Hosting platform   | 12    |
| Laravel                                               | Server framework   | 12    |
| Liferay                                               | CMS                | 12    |
| Livewire                                              | Server framework   | 12    |
| Mapp Intelligence                                     | Analytics          | 12    |
| Monotype Fonts                                        | Font service       | 12    |
| Naver Analytics                                       | Analytics          | 12    |
| Oktopost                                              | Analytics          | 12    |
| OptinMonster                                          | Forms & scheduling | 12    |
| ShareThis                                             | UI widget          | 12    |
| Shop Pay                                              | Payments           | 12    |
| Sift                                                  | Bot protection     | 12    |
| Smaato                                                | Ads & tags         | 12    |
| Stay22                                                | Ads & tags         | 12    |
| SystemJS                                              | JS library         | 12    |
| webcomponents.js                                      | JS library         | 12    |
| Yieldbird                                             | Ads & tags         | 12    |
| Zepto                                                 | JS library         | 12    |
| Aditude                                               | Ads & tags         | 11    |
| All in One SEO                                        | WordPress plugin   | 11    |
| Attentive                                             | Email & push       | 11    |
| AudienceOne                                           | Ads & tags         | 11    |
| Conviva                                               | Monitoring         | 11    |
| Cookie Control                                        | Cookie consent     | 11    |
| Cookie-Script                                         | Cookie consent     | 11    |
| D3.js                                                 | JS library         | 11    |
| Dub                                                   | Analytics          | 11    |
| Fathom                                                | Analytics          | 11    |
| Finsweet Attributes                                   | UI widget          | 11    |
| Floating UI                                           | JS library         | 11    |
| Fundraise Up                                          | Payments           | 11    |
| Glide.js                                              | UI widget          | 11    |
| Insider                                               | A/B testing        | 11    |
| Invoca                                                | Analytics          | 11    |
| IO Technologies                                       | Analytics          | 11    |
| Ionicons                                              | Icon set           | 11    |
| iSpot.tv                                              | Ads & tags         | 11    |
| jsTimezoneDetect                                      | JS library         | 11    |
| Lightbox                                              | UI widget          | 11    |
| Marked                                                | JS library         | 11    |
| MicroAd                                               | Ads & tags         | 11    |
| mmenu.js                                              | UI widget          | 11    |
| Navegg                                                | Ads & tags         | 11    |
| Packery                                               | JS library         | 11    |
| PayPal                                                | Payments           | 11    |
| Phosphor Icons                                        | Icon set           | 11    |
| Rambler Top-100                                       | Analytics          | 11    |
| Revive Adserver                                       | Ads & tags         | 11    |
| Rollbar                                               | Monitoring         | 11    |
| Salesforce Marketing Cloud                            | Analytics          | 11    |
| Skai                                                  | Ads & tags         | 11    |
| Sparteo                                               | Ads & tags         | 11    |
| SweetAlert2                                           | JS library         | 11    |
| Wemass                                                | Ads & tags         | 11    |
| Wix                                                   | Website builder    | 11    |
| Zipkin                                                | Monitoring         | 11    |
| AdForge                                               | Ads & tags         | 10    |
| AdOcean                                               | Ads & tags         | 10    |
| Ads Ninja                                             | Ads & tags         | 10    |
| AnyMind                                               | Ads & tags         | 10    |
| Apple Pay                                             | Payments           | 10    |
| Brightspot                                            | CMS                | 10    |
| Bunny Fonts                                           | Font service       | 10    |
| Customer.io                                           | Email & push       | 10    |
| Decibel                                               | Analytics          | 10    |
| Divi                                                  | WordPress theme    | 10    |
| Equativ                                               | Ads & tags         | 10    |
| ES Module Shims                                       | JS library         | 10    |
| Forter                                                | Bot protection     | 10    |
| HockeyStack                                           | Analytics          | 10    |
| Intentsify                                            | Analytics          | 10    |
| JSEncrypt                                             | JS library         | 10    |
| Kasada                                                | Bot protection     | 10    |
| MoEngage                                              | Email & push       | 10    |
| Nextdoor Ads                                          | Ads & tags         | 10    |
| Panda CSS                                             | CSS-in-JS          | 10    |
| Performance Lab                                       | WordPress plugin   | 10    |
| Platform.sh                                           | Hosting platform   | 10    |
| Primis                                                | Ads & tags         | 10    |
| Salesforce Commerce Cloud                             | E-commerce         | 10    |
| SimpleBar                                             | UI widget          | 10    |
| TanStack Start                                        | App framework      | 10    |
| Tilda                                                 | Website builder    | 10    |
| UnoCSS                                                | CSS framework      | 10    |
| Upsellit                                              | Forms & scheduling | 10    |
| VLibras                                               | Accessibility      | 10    |
| ActiveCampaign                                        | Email & push       | 9     |
| AddToAny Share Buttons                                | WordPress plugin   | 9     |
| ADMAN                                                 | Ads & tags         | 9     |
| AdOpt                                                 | Cookie consent     | 9     |
| Adrenalead                                            | Email & push       | 9     |
| Aniview                                               | Ads & tags         | 9     |
| Bulma                                                 | CSS framework      | 9     |
| Chart.js                                              | JS library         | 9     |
| FastClick                                             | JS library         | 9     |
| GeneratePress                                         | WordPress theme    | 9     |
| Genesys Cloud                                         | Customer support   | 9     |
| Geniee                                                | Ads & tags         | 9     |
| GitHub Pages                                          | Hosting platform   | 9     |
| Gladly                                                | Customer support   | 9     |
| GLightbox                                             | UI widget          | 9     |
| GoDaddy                                               | Hosting platform   | 9     |
| Google Code Prettify                                  | JS library         | 9     |
| Influ2                                                | Ads & tags         | 9     |
| iZooto                                                | Email & push       | 9     |
| Knotch                                                | Analytics          | 9     |
| MapLibre GL                                           | Maps               | 9     |
| Phusion Passenger                                     | Web server         | 9     |
| Plyr                                                  | Video player       | 9     |
| ProfitWell                                            | Analytics          | 9     |
| Remix Icon                                            | Icon set           | 9     |
| Search & Filter                                       | WordPress plugin   | 9     |
| Simpli.fi                                             | Ads & tags         | 9     |
| SortableJS                                            | JS library         | 9     |
| Tabler Icons                                          | Icon set           | 9     |
| TranslatePress                                        | WordPress plugin   | 9     |
| Typed.js                                              | JS library         | 9     |
| Unleash                                               | A/B testing        | 9     |
| Upscore                                               | Analytics          | 9     |
| User Insight                                          | Analytics          | 9     |
| Vibe                                                  | Ads & tags         | 9     |
| WP-PageNavi                                           | WordPress plugin   | 9     |
| Admicro                                               | Ads & tags         | 8     |
| AppLovin                                              | Ads & tags         | 8     |
| Autosize                                              | JS library         | 8     |
| Bitrix                                                | CMS                | 8     |
| BlockAdBlock                                          | JS library         | 8     |
| CaliberMind                                           | Analytics          | 8     |
| Capacitor                                             | App framework      | 8     |
| Catchpoint                                            | Monitoring         | 8     |
| CleverPush                                            | Email & push       | 8     |
| Cludo                                                 | Search engine      | 8     |
| Concert                                               | Ads & tags         | 8     |
| CookieHub                                             | Cookie consent     | 8     |
| Craft CMS                                             | CMS                | 8     |
| Dailymotion                                           | Video player       | 8     |
| Dropzone                                              | JS library         | 8     |
| Dynamic Yield                                         | A/B testing        | 8     |
| Easy Digital Downloads                                | WordPress plugin   | 8     |
| European Unified ID                                   | Ads & tags         | 8     |
| Factors.ai                                            | Analytics          | 8     |
| Glassbox                                              | Analytics          | 8     |
| GrowthBook                                            | A/B testing        | 8     |
| hotkeys-js                                            | JS library         | 8     |
| i-mobile                                              | Ads & tags         | 8     |
| Inertia.js                                            | App framework      | 8     |
| InsurAds                                              | Ads & tags         | 8     |
| ipify                                                 | Analytics          | 8     |
| Jentis                                                | Analytics          | 8     |
| Klaro                                                 | Cookie consent     | 8     |
| LivePerson                                            | Customer support   | 8     |
| Lupon Media                                           | Ads & tags         | 8     |
| Luxon                                                 | JS library         | 8     |
| Mailchimp                                             | Email & push       | 8     |
| Mather                                                | Analytics          | 8     |
| Metadata.io                                           | Ads & tags         | 8     |
| Ninetailed                                            | A/B testing        | 8     |
| pako                                                  | JS library         | 8     |
| particles.js                                          | JS library         | 8     |
| Performax                                             | Ads & tags         | 8     |
| Project Agora                                         | Ads & tags         | 8     |
| Publift                                               | Ads & tags         | 8     |
| Rellax                                                | JS library         | 8     |
| Rust                                                  | Language           | 8     |
| SEOmatic                                              | CMS                | 8     |
| Slider Revolution                                     | WordPress plugin   | 8     |
| Statuspage                                            | Monitoring         | 8     |
| Storylane                                             | Product tours      | 8     |
| Tapad                                                 | Ads & tags         | 8     |
| Tiny Slider                                           | UI widget          | 8     |
| Usabilla                                              | Forms & scheduling | 8     |
| Viant                                                 | Ads & tags         | 8     |
| Zephr                                                 | Paywall            | 8     |
| Ada                                                   | Customer support   | 7     |
| Angie                                                 | Web server         | 7     |
| AppDynamics                                           | Monitoring         | 7     |
| Auth0                                                 | Authentication     | 7     |
| Awesomplete                                           | UI widget          | 7     |
| Axeptio                                               | Cookie consent     | 7     |
| Bazaarvoice                                           | Reviews            | 7     |
| Bitmovin                                              | Video player       | 7     |
| Calendly                                              | Forms & scheduling | 7     |
| CDNFonts                                              | Font service       | 7     |
| Coralogix                                             | Monitoring         | 7     |
| CountUp.js                                            | JS library         | 7     |
| DatoCMS                                               | CMS                | 7     |
| DebugBear                                             | Monitoring         | 7     |
| F5 Distributed Cloud                                  | Bot protection     | 7     |
| Font Face Observer                                    | JS library         | 7     |
| FullContact                                           | Ads & tags         | 7     |
| Genesis                                               | WordPress theme    | 7     |
| Glider.js                                             | UI widget          | 7     |
| Google Optimize                                       | A/B testing        | 7     |
| Hello Bar                                             | Forms & scheduling | 7     |
| Instant.page                                          | JS library         | 7     |
| ipapi                                                 | Backend            | 7     |
| Joomla                                                | CMS                | 7     |
| Keen-Slider                                           | UI widget          | 7     |
| Kestrel                                               | Web server         | 7     |
| KickFire                                              | Ads & tags         | 7     |
| Macromill                                             | Analytics          | 7     |
| Medietall                                             | Analytics          | 7     |
| MGID                                                  | Ads & tags         | 7     |
| Mux                                                   | Video player       | 7     |
| Number Flow                                           | UI widget          | 7     |
| Opti Digital                                          | Ads & tags         | 7     |
| Orange Click Media                                    | Ads & tags         | 7     |
| Ouibounce                                             | UI widget          | 7     |
| PathFactory                                           | Analytics          | 7     |
| PDF.js                                                | JS library         | 7     |
| Pendo                                                 | Analytics          | 7     |
| Plone                                                 | CMS                | 7     |
| PushPushGo                                            | Email & push       | 7     |
| Quill                                                 | Code editor        | 7     |
| Radix Icons                                           | Icon set           | 7     |
| Radware Bot Manager                                   | Bot protection     | 7     |
| Request Metrics                                       | Monitoring         | 7     |
| Servicepipe                                           | Bot protection     | 7     |
| Singular                                              | Analytics          | 7     |
| Sirdata                                               | Cookie consent     | 7     |
| Storyblok                                             | CMS                | 7     |
| SVG Support                                           | WordPress plugin   | 7     |
| Tencent Cloud RUM                                     | Monitoring         | 7     |
| Viously                                               | Ads & tags         | 7     |
| WeChat JS-SDK                                         | JS library         | 7     |
| Zope                                                  | Server framework   | 7     |
| Adform                                                | Ads & tags         | 6     |
| AdPushup                                              | Ads & tags         | 6     |
| Amplience                                             | CDN                | 6     |
| Beaver Builder                                        | WordPress plugin   | 6     |
| browser-update.org                                    | JS library         | 6     |
| BuySellAds                                            | Ads & tags         | 6     |
| dash.js                                               | Video player       | 6     |
| Digiteka                                              | Video player       | 6     |
| Embla Carousel                                        | UI widget          | 6     |
| Evolok                                                | Paywall            | 6     |
| EX.CO                                                 | Ads & tags         | 6     |
| FastCMP                                               | Cookie consent     | 6     |
| GDPR Cookie Compliance                                | Cookie consent     | 6     |
| GeoJS                                                 | Backend            | 6     |
| Getsitecontrol                                        | Forms & scheduling | 6     |
| Gravitec                                              | Email & push       | 6     |
| Jetboost                                              | UI widget          | 6     |
| JsBarcode                                             | JS library         | 6     |
| JSZip                                                 | JS library         | 6     |
| Judge.me                                              | Reviews            | 6     |
| Kakao SDK for JavaScript                              | UI widget          | 6     |
| MaxMind GeoIP                                         | Analytics          | 6     |
| MediaWiki                                             | CMS                | 6     |
| Navattic                                              | Product tours      | 6     |
| NiceScroll                                            | UI widget          | 6     |
| NitroPack                                             | CDN                | 6     |
| Nunjucks                                              | JS library         | 6     |
| Onetag                                                | Ads & tags         | 6     |
| Optimizely CMS                                        | CMS                | 6     |
| Payload                                               | CMS                | 6     |
| Pikaday                                               | UI widget          | 6     |
| Plesk                                                 | Hosting platform   | 6     |
| Popup Maker                                           | WordPress plugin   | 6     |
| ProseMirror                                           | Code editor        | 6     |
| Pusher                                                | Backend            | 6     |
| RD Station                                            | Analytics          | 6     |
| ReadSpeaker                                           | Accessibility      | 6     |
| Riskified                                             | Bot protection     | 6     |
| Roxot                                                 | Ads & tags         | 6     |
| Setupad                                               | Ads & tags         | 6     |
| Shariff                                               | UI widget          | 6     |
| Shiki                                                 | JS library         | 6     |
| Speed Kit                                             | CDN                | 6     |
| Squarespace                                           | Website builder    | 6     |
| StorifyMe                                             | UI widget          | 6     |
| The Events Calendar                                   | WordPress plugin   | 6     |
| ThreatMetrix                                          | Bot protection     | 6     |
| ThumbmarkJS                                           | Bot protection     | 6     |
| TradingView Widgets                                   | UI widget          | 6     |
| Typography.com                                        | Font service       | 6     |
| Unbounce                                              | Forms & scheduling | 6     |
| Unify                                                 | Analytics          | 6     |
| UsableNet                                             | Accessibility      | 6     |
| Userled                                               | Analytics          | 6     |
| UX Feedback                                           | Forms & scheduling | 6     |
| WooCommerce                                           | E-commerce         | 6     |
| A8.net                                                | Ads & tags         | 5     |
| Acquia Web Governance                                 | Analytics          | 5     |
| AD EBiS                                               | Analytics          | 5     |
| Adnuntius                                             | Ads & tags         | 5     |
| Affirm                                                | Payments           | 5     |
| Astra                                                 | WordPress theme    | 5     |
| Azion                                                 | CDN                | 5     |
| Basis                                                 | Ads & tags         | 5     |
| Batch                                                 | Email & push       | 5     |
| Better Auth                                           | Authentication     | 5     |
| BotD                                                  | Bot protection     | 5     |
| Bricks                                                | WordPress theme    | 5     |
| Carbon                                                | Component library  | 5     |
| Cleave.js                                             | JS library         | 5     |
| Clerk                                                 | Authentication     | 5     |
| CNZZ                                                  | Analytics          | 5     |
| Conditional Fields for Contact Form 7                 | WordPress plugin   | 5     |
| CookieFirst                                           | Cookie consent     | 5     |
| Date Range Picker                                     | UI widget          | 5     |
| Download Monitor                                      | WordPress plugin   | 5     |
| Elfsight                                              | UI widget          | 5     |
| Emarsys                                               | Email & push       | 5     |
| F5 WAF for BIG-IP                                     | Bot protection     | 5     |
| First-id                                              | Ads & tags         | 5     |
| FirstPromoter                                         | Ads & tags         | 5     |
| Gainsight PX                                          | Product tours      | 5     |
| GeeTest                                               | Bot protection     | 5     |
| GlobalSign Seal                                       | Reviews            | 5     |
| GP Premium                                            | WordPress plugin   | 5     |
| Greenhouse                                            | Hiring             | 5     |
| html2canvas                                           | JS library         | 5     |
| Hybrid                                                | Ads & tags         | 5     |
| indigitall                                            | Email & push       | 5     |
| jwt-decode                                            | JS library         | 5     |
| Kentico                                               | CMS                | 5     |
| Knockout.js                                           | UI framework       | 5     |
| Likr                                                  | Email & push       | 5     |
| Lunio                                                 | Ads & tags         | 5     |
| Magnolia                                              | CMS                | 5     |
| Mautic                                                | Analytics          | 5     |
| Media Tradecraft                                      | Ads & tags         | 5     |
| MediaMath                                             | Ads & tags         | 5     |
| Movable Ink                                           | Email & push       | 5     |
| Nelio A/B Testing                                     | WordPress plugin   | 5     |
| Oracle Infinity                                       | Analytics          | 5     |
| Promptwatch                                           | Analytics          | 5     |
| Prototype                                             | JS library         | 5     |
| Ptengine                                              | Analytics          | 5     |
| PulsePoint                                            | Ads & tags         | 5     |
| Reka UI                                               | Component library  | 5     |
| Remix                                                 | App framework      | 5     |
| Securiti                                              | Cookie consent     | 5     |
| Silktide                                              | Analytics          | 5     |
| simpleParallax.js                                     | JS library         | 5     |
| single-spa                                            | JS library         | 5     |
| SJCL                                                  | JS library         | 5     |
| skrollr                                               | JS library         | 5     |
| Smush                                                 | WordPress plugin   | 5     |
| Snigel                                                | Ads & tags         | 5     |
| Sojern                                                | Ads & tags         | 5     |
| Sucuri                                                | CDN                | 5     |
| TanStack Query                                        | JS library         | 5     |
| tarteaucitron.js                                      | Cookie consent     | 5     |
| Tiptap                                                | Code editor        | 5     |
| Tocbot                                                | UI widget          | 5     |
| TruValidate                                           | Bot protection     | 5     |
| Untitled UI design kit                                | Component library  | 5     |
| Usersnap                                              | Monitoring         | 5     |
| WonderPush                                            | Email & push       | 5     |
| WP Armour                                             | WordPress plugin   | 5     |
| WPForms                                               | WordPress plugin   | 5     |
| Wysistat                                              | Analytics          | 5     |
| XRegExp                                               | JS library         | 5     |
| Zag.js                                                | Component library  | 5     |
| 1mind                                                 | Customer support   | 4     |
| a3 Lazy Load                                          | WordPress plugin   | 4     |
| Adapex                                                | Ads & tags         | 4     |
| Add to Calendar Button                                | UI widget          | 4     |
| AdFit                                                 | Ads & tags         | 4     |
| ADKAORA                                               | Ads & tags         | 4     |
| Advanced Ads                                          | WordPress plugin   | 4     |
| AffiliateWP                                           | WordPress plugin   | 4     |
| Affinity                                              | Ads & tags         | 4     |
| amCharts                                              | JS library         | 4     |
| ArcGIS Maps SDK for JavaScript                        | Maps               | 4     |
| Avada                                                 | WordPress theme    | 4     |
| Bhashini                                              | Translation        | 4     |
| Bloomreach                                            | Analytics          | 4     |
| Bloomreach Discovery                                  | Search engine      | 4     |
| Carousel Slider Block for Gutenberg                   | WordPress plugin   | 4     |
| Cash                                                  | JS library         | 4     |
| Ceph                                                  | Hosting platform   | 4     |
| Chatbase                                              | Customer support   | 4     |
| CKEditor                                              | Code editor        | 4     |
| Clicky                                                | Analytics          | 4     |
| Cloudflare Stream                                     | Video player       | 4     |
| Consent Pro                                           | Cookie consent     | 4     |
| Constructor                                           | Search engine      | 4     |
| Cookie Information                                    | Cookie consent     | 4     |
| CookieChimp                                           | Cookie consent     | 4     |
| Crisp                                                 | Customer support   | 4     |
| daisyUI                                               | Component library  | 4     |
| DataLife Engine                                       | CMS                | 4     |
| DeeperDive                                            | Search engine      | 4     |
| Dianomi                                               | Ads & tags         | 4     |
| DigitalOcean Spaces                                   | Hosting platform   | 4     |
| Django                                                | Server framework   | 4     |
| ElementsKit                                           | WordPress plugin   | 4     |
| Embedly                                               | UI widget          | 4     |
| esm.sh                                                | CDN                | 4     |
| etracker                                              | Analytics          | 4     |
| EWWW Image Optimizer                                  | WordPress plugin   | 4     |
| Flourish                                              | UI widget          | 4     |
| Flowbite                                              | Component library  | 4     |
| Flowbox                                               | Reviews            | 4     |
| Freshchat                                             | Customer support   | 4     |
| FullCalendar                                          | UI widget          | 4     |
| Glance                                                | Customer support   | 4     |
| Gravito                                               | Cookie consent     | 4     |
| Gunicorn                                              | Web server         | 4     |
| Help Scout                                            | Customer support   | 4     |
| Hubvisor                                              | Ads & tags         | 4     |
| Iterate                                               | Forms & scheduling | 4     |
| JivoChat                                              | Customer support   | 4     |
| JSPM                                                  | CDN                | 4     |
| Kadence Blocks                                        | WordPress plugin   | 4     |
| Kaltura                                               | Video player       | 4     |
| Keycloak                                              | Authentication     | 4     |
| Klarna                                                | Payments           | 4     |
| Klaviyo Reviews                                       | Reviews            | 4     |
| Kobalte                                               | Component library  | 4     |
| Konva                                                 | JS library         | 4     |
| LeanData                                              | Forms & scheduling | 4     |
| LiteSpeed Cache                                       | WordPress plugin   | 4     |
| Loggly                                                | Monitoring         | 4     |
| mark.js                                               | JS library         | 4     |
| MARS FLAG                                             | Search engine      | 4     |
| Media.net                                             | Ads & tags         | 4     |
| Meta pixel for WordPress                              | WordPress plugin   | 4     |
| minFraud                                              | Bot protection     | 4     |
| Monetate                                              | A/B testing        | 4     |
| Myra                                                  | Bot protection     | 4     |
| Nitro                                                 | Ads & tags         | 4     |
| Northbeam                                             | Analytics          | 4     |
| noUiSlider                                            | UI widget          | 4     |
| OpenNext                                              | Build tool         | 4     |
| OpenStreetMap                                         | Maps               | 4     |
| OpenWeb                                               | Comments           | 4     |
| OptiMonk                                              | Forms & scheduling | 4     |
| Pace                                                  | UI widget          | 4     |
| Pagely                                                | Hosting platform   | 4     |
| Partytown                                             | JS library         | 4     |
| Premium Addons for Elementor                          | WordPress plugin   | 4     |
| Pym.js                                                | JS library         | 4     |
| QR Creator                                            | JS library         | 4     |
| Qualaroo                                              | Forms & scheduling | 4     |
| Queue-it                                              | E-commerce         | 4     |
| Quintype                                              | CMS                | 4     |
| ReachDeck                                             | Accessibility      | 4     |
| Recurly                                               | Payments           | 4     |
| Resonate                                              | Ads & tags         | 4     |
| Rockerbox                                             | Ads & tags         | 4     |
| Salient                                               | WordPress theme    | 4     |
| screenfull                                            | JS library         | 4     |
| script.aculo.us                                       | JS library         | 4     |
| ScrollReveal                                          | JS library         | 4     |
| SearchGov                                             | Search engine      | 4     |
| SearchWP                                              | WordPress plugin   | 4     |
| Sentry for WordPress                                  | WordPress plugin   | 4     |
| SharePoint                                            | CMS                | 4     |
| Sierra                                                | Customer support   | 4     |
| Sitefinity                                            | CMS                | 4     |
| Sly                                                   | UI widget          | 4     |
| Snitcher                                              | Analytics          | 4     |
| Sonner                                                | UI widget          | 4     |
| SoundCloud Widget                                     | UI widget          | 4     |
| Sprig                                                 | Analytics          | 4     |
| Tally                                                 | Forms & scheduling | 4     |
| TermsFeed                                             | Cookie consent     | 4     |
| TrackJS                                               | Monitoring         | 4     |
| Trendemon                                             | Analytics          | 4     |
| Ultimate Addons for Elementor                         | WordPress plugin   | 4     |
| Varify                                                | A/B testing        | 4     |
| Velocity.js                                           | JS library         | 4     |
| Venmo                                                 | Payments           | 4     |
| Veritonic                                             | Ads & tags         | 4     |
| Vike                                                  | App framework      | 4     |
| VK Ads                                                | Ads & tags         | 4     |
| WebMarkupMin                                          | Server framework   | 4     |
| Widen                                                 | CDN                | 4     |
| Wordfence                                             | WordPress plugin   | 4     |
| WP Popular Posts                                      | WordPress plugin   | 4     |
| Yext                                                  | Search engine      | 4     |
| Yjs                                                   | JS library         | 4     |
| Zoho PageSense                                        | A/B testing        | 4     |
| AddSearch                                             | Search engine      | 3     |
| Adobe Advertising                                     | Ads & tags         | 3     |
| Airbridge                                             | Analytics          | 3     |
| Akismet                                               | WordPress plugin   | 3     |
| Albacross                                             | Analytics          | 3     |
| Alibaba Cloud OSS                                     | Hosting platform   | 3     |
| Amazon Connect                                        | Customer support   | 3     |
| AMoAd                                                 | Ads & tags         | 3     |
| AMP                                                   | App framework      | 3     |
| Apache APISIX                                         | Web server         | 3     |
| Apache ECharts                                        | JS library         | 3     |
| Appcues                                               | Product tours      | 3     |
| Ariakit                                               | Component library  | 3     |
| Asset CleanUp                                         | WordPress plugin   | 3     |
| Astra Pro                                             | WordPress plugin   | 3     |
| Audiohook                                             | Analytics          | 3     |
| Avo                                                   | Analytics          | 3     |
| beehiiv                                               | Email & push       | 3     |
| Brevo                                                 | Email & push       | 3     |
| Cap                                                   | Bot protection     | 3     |
| Carrot quest                                          | Customer support   | 3     |
| CF7 Apps                                              | WordPress plugin   | 3     |
| Chargebee                                             | Payments           | 3     |
| Chatwoot                                              | Customer support   | 3     |
| Clickio                                               | Ads & tags         | 3     |
| Cloudimage                                            | CDN                | 3     |
| CodeMirror                                            | Code editor        | 3     |
| Coframe                                               | A/B testing        | 3     |
| Conductrics                                           | A/B testing        | 3     |
| Contensis                                             | CMS                | 3     |
| Cookie Compliance                                     | Cookie consent     | 3     |
| Cookie Reports                                        | Cookie consent     | 3     |
| Curator                                               | UI widget          | 3     |
| Dash0                                                 | Monitoring         | 3     |
| DearFlip                                              | WordPress plugin   | 3     |
| DigiCert Seal                                         | Reviews            | 3     |
| Disqus                                                | Comments           | 3     |
| dnd kit                                               | JS library         | 3     |
| Dynamic Conditions                                    | WordPress plugin   | 3     |
| Dynamic Visibility for Elementor                      | WordPress plugin   | 3     |
| Eskimi                                                | Ads & tags         | 3     |
| Exit Bee                                              | Ads & tags         | 3     |
| Extend                                                | E-commerce         | 3     |
| Feroot                                                | Bot protection     | 3     |
| Flip-Pay                                              | Paywall            | 3     |
| Flockler                                              | UI widget          | 3     |
| Flocktory                                             | Ads & tags         | 3     |
| fraud0                                                | Ads & tags         | 3     |
| Fuse.js                                               | JS library         | 3     |
| glomex                                                | Video player       | 3     |
| GMO SSP                                               | Ads & tags         | 3     |
| HappyAddons                                           | WordPress plugin   | 3     |
| Howl                                                  | Ads & tags         | 3     |
| Hugeicons                                             | Icon set           | 3     |
| iAdvize                                               | Customer support   | 3     |
| Intelligems                                           | A/B testing        | 3     |
| iPerceptions                                          | Forms & scheduling | 3     |
| JetEngine                                             | WordPress plugin   | 3     |
| JetMenu                                               | WordPress plugin   | 3     |
| Jetpack                                               | WordPress plugin   | 3     |
| Kapa.ai                                               | Customer support   | 3     |
| KARAKURI                                              | Customer support   | 3     |
| KARTE                                                 | Analytics          | 3     |
| Kochava                                               | Analytics          | 3     |
| Lagoon                                                | Hosting platform   | 3     |
| lightGallery                                          | UI widget          | 3     |
| Litepicker                                            | UI widget          | 3     |
| Localize                                              | Translation        | 3     |
| LogRocket                                             | Analytics          | 3     |
| Lucky Orange                                          | Analytics          | 3     |
| Lytics                                                | Analytics          | 3     |
| MailerLite                                            | Email & push       | 3     |
| Media Chrome                                          | Video player       | 3     |
| Menu Icons                                            | WordPress plugin   | 3     |
| Menu Image                                            | WordPress plugin   | 3     |
| MerlinCDN                                             | CDN                | 3     |
| Microsoft Entra ID                                    | Authentication     | 3     |
| Mieruca Heatmap                                       | Analytics          | 3     |
| Minute.ly                                             | Video player       | 3     |
| MonetizationOS                                        | Paywall            | 3     |
| NAINS AFFILIATE                                       | Ads & tags         | 3     |
| Noibu                                                 | Monitoring         | 3     |
| Numeral.js                                            | JS library         | 3     |
| Octadesk                                              | Customer support   | 3     |
| optAd360                                              | Ads & tags         | 3     |
| Paddle                                                | Payments           | 3     |
| Pagefind                                              | Search engine      | 3     |
| Parsley                                               | JS library         | 3     |
| Perfmatters                                           | WordPress plugin   | 3     |
| Pocus                                                 | Analytics          | 3     |
| Poptin                                                | Forms & scheduling | 3     |
| Popupsmart                                            | Forms & scheduling | 3     |
| ProfilePress                                          | WordPress plugin   | 3     |
| RB2B                                                  | Analytics          | 3     |
| React Three Fiber                                     | JS library         | 3     |
| Recharts                                              | JS library         | 3     |
| Retargetly                                            | Ads & tags         | 3     |
| RevSure                                               | Analytics          | 3     |
| Roistat                                               | Analytics          | 3     |
| Royal Addons for Elementor                            | WordPress plugin   | 3     |
| RunCloud                                              | Hosting platform   | 3     |
| Salient Core                                          | WordPress plugin   | 3     |
| Sassy Social Share                                    | WordPress plugin   | 3     |
| Sea.js                                                | JS library         | 3     |
| SearchStax                                            | Search engine      | 3     |
| Seel                                                  | E-commerce         | 3     |
| Sequel                                                | Video player       | 3     |
| Shaka Player                                          | Video player       | 3     |
| ShortPixel                                            | CDN                | 3     |
| Simple Analytics                                      | Analytics          | 3     |
| SiteGround Speed Optimizer                            | WordPress plugin   | 3     |
| Sleeknote                                             | Forms & scheduling | 3     |
| Smart Slider 3                                        | WordPress plugin   | 3     |
| Smash Balloon                                         | WordPress plugin   | 3     |
| Snap.svg                                              | JS library         | 3     |
| Spara                                                 | Customer support   | 3     |
| Spectra                                               | WordPress plugin   | 3     |
| Split                                                 | A/B testing        | 3     |
| Splitting                                             | JS library         | 3     |
| Stape                                                 | Ads & tags         | 3     |
| Subscribers                                           | Email & push       | 3     |
| Supabase                                              | Backend            | 3     |
| SuperNext                                             | Video player       | 3     |
| Tawk.to                                               | Customer support   | 3     |
| TAXEL                                                 | Ads & tags         | 3     |
| Terminalfour                                          | CMS                | 3     |
| TinyMCE                                               | Code editor        | 3     |
| Tocca.js                                              | JS library         | 3     |
| Twenty Twenty-Five                                    | WordPress theme    | 3     |
| Typeform                                              | Forms & scheduling | 3     |
| Typesense                                             | Search engine      | 3     |
| UberMenu                                              | WordPress plugin   | 3     |
| UIkit                                                 | CSS framework      | 3     |
| UniConsent                                            | Cookie consent     | 3     |
| UserReport                                            | Analytics          | 3     |
| uSonar                                                | Analytics          | 3     |
| Verint                                                | Customer support   | 3     |
| W3 Total Cache                                        | WordPress plugin   | 3     |
| Warmly                                                | Analytics          | 3     |
| Wayvia                                                | E-commerce         | 3     |
| Web Analytics Italia                                  | Analytics          | 3     |
| Weborama                                              | Ads & tags         | 3     |
| WebToffee GDPR Cookie Consent                         | WordPress plugin   | 3     |
| Webtrends Optimize                                    | A/B testing        | 3     |
| Widget Options                                        | WordPress plugin   | 3     |
| WP Consent API                                        | WordPress plugin   | 3     |
| WP-Polls                                              | WordPress plugin   | 3     |
| WPConsent                                             | WordPress plugin   | 3     |
| wpDataTables                                          | WordPress plugin   | 3     |
| wz_tooltip                                            | UI widget          | 3     |
| Yieldlove                                             | Ads & tags         | 3     |
| Yotpo                                                 | Reviews            | 3     |
| Zalo                                                  | Customer support   | 3     |
| zeotap                                                | Ads & tags         | 3     |
| Zoho SalesIQ                                          | Customer support   | 3     |
| ACCESSTRADE                                           | Ads & tags         | 2     |
| accounting.js                                         | JS library         | 2     |
| Ace                                                   | Code editor        | 2     |
| Acoustic                                              | Email & push       | 2     |
| AddThis                                               | UI widget          | 2     |
| ADITION                                               | Ads & tags         | 2     |
| AdMetricsPro                                          | Ads & tags         | 2     |
| adstir                                                | Ads & tags         | 2     |
| Alibaba Cloud CAPTCHA                                 | Bot protection     | 2     |
| Allyable                                              | Accessibility      | 2     |
| AM LottiePlayer                                       | WordPress plugin   | 2     |
| Amazon CloudWatch RUM                                 | Monitoring         | 2     |
| Animate It!                                           | WordPress plugin   | 2     |
| AppConsent                                            | Cookie consent     | 2     |
| Appier                                                | Email & push       | 2     |
| Arcade                                                | Product tours      | 2     |
| b→dash                                                | Analytics          | 2     |
| Bambuser                                              | E-commerce         | 2     |
| Barba.js                                              | JS library         | 2     |
| Better Stack                                          | Monitoring         | 2     |
| Beusable                                              | Analytics          | 2     |
| Billy Grace                                           | Analytics          | 2     |
| BitNinja                                              | Bot protection     | 2     |
| Blackfire                                             | Monitoring         | 2     |
| Botfaqtor                                             | Bot protection     | 2     |
| BugHerd                                               | Monitoring         | 2     |
| CallRail                                              | Analytics          | 2     |
| Capture Higher Ed                                     | Analytics          | 2     |
| Choices.js                                            | JS library         | 2     |
| CleanTalk                                             | WordPress plugin   | 2     |
| Click to Chat                                         | WordPress plugin   | 2     |
| Cobrowse                                              | Customer support   | 2     |
| ConfigCat                                             | A/B testing        | 2     |
| Connexity                                             | Ads & tags         | 2     |
| Consentmo                                             | Cookie consent     | 2     |
| Coral                                                 | Comments           | 2     |
| Curalate                                              | Reviews            | 2     |
| D·engage                                              | Email & push       | 2     |
| DMCA.com                                              | Bot protection     | 2     |
| Docusaurus                                            | Site generator     | 2     |
| Dynamics 365 Marketing                                | Analytics          | 2     |
| econda                                                | Analytics          | 2     |
| Efilli                                                | Cookie consent     | 2     |
| EmbedPress                                            | WordPress plugin   | 2     |
| Enfold                                                | WordPress theme    | 2     |
| Enlighter                                             | WordPress plugin   | 2     |
| EQS Group                                             | UI widget          | 2     |
| Evidon                                                | Cookie consent     | 2     |
| EXIF.js                                               | JS library         | 2     |
| Ezoic                                                 | Ads & tags         | 2     |
| favico.js                                             | JS library         | 2     |
| Flagsmith                                             | A/B testing        | 2     |
| FlexSearch                                            | JS library         | 2     |
| FlowPaper                                             | WordPress plugin   | 2     |
| Flowplayer                                            | Video player       | 2     |
| Fly.io                                                | Hosting platform   | 2     |
| focus-trap                                            | JS library         | 2     |
| Formidable Forms                                      | WordPress plugin   | 2     |
| Formstack                                             | Forms & scheduling | 2     |
| Forsta Digital Feedback                               | Forms & scheduling | 2     |
| FOSJsRoutingBundle                                    | JS library         | 2     |
| Froomle                                               | Analytics          | 2     |
| Funnelback                                            | Search engine      | 2     |
| GeotargetingWP                                        | WordPress plugin   | 2     |
| Ghost                                                 | CMS                | 2     |
| GliaStudios                                           | Video player       | 2     |
| Granian                                               | Web server         | 2     |
| HeroUI                                                | Component library  | 2     |
| Highlighting Code Block                               | WordPress plugin   | 2     |
| Hogan.js                                              | JS library         | 2     |
| Hubbub                                                | WordPress plugin   | 2     |
| Hydrogen                                              | App framework      | 2     |
| Iconoir                                               | Icon set           | 2     |
| iframemanager                                         | Cookie consent     | 2     |
| Index Exchange                                        | Ads & tags         | 2     |
| Infogram                                              | UI widget          | 2     |
| Inspectlet                                            | Analytics          | 2     |
| Instafeed                                             | UI widget          | 2     |
| Instana                                               | Monitoring         | 2     |
| InvestingChannel                                      | Ads & tags         | 2     |
| IPMeta                                                | Analytics          | 2     |
| jBox                                                  | UI widget          | 2     |
| Jekyll                                                | Site generator     | 2     |
| JetTabs                                               | WordPress plugin   | 2     |
| Jixie                                                 | Ads & tags         | 2     |
| Jotform                                               | Forms & scheduling | 2     |
| Jssor Slider                                          | UI widget          | 2     |
| Juicer                                                | UI widget          | 2     |
| Kadence                                               | WordPress theme    | 2     |
| Koala                                                 | Analytics          | 2     |
| Kueez                                                 | Ads & tags         | 2     |
| Labrador CMS                                          | CMS                | 2     |
| LayerSlider                                           | WordPress plugin   | 2     |
| Layui                                                 | Component library  | 2     |
| LearnDash                                             | WordPress plugin   | 2     |
| Lexical                                               | Code editor        | 2     |
| Lineicons                                             | Icon set           | 2     |
| LOGLY                                                 | Ads & tags         | 2     |
| Lordicon                                              | Icon set           | 2     |
| MadKudu                                               | Analytics          | 2     |
| Magento                                               | E-commerce         | 2     |
| Mapbox                                                | Maps               | 2     |
| Mapy.com                                              | Maps               | 2     |
| mediarithmics                                         | Ads & tags         | 2     |
| MetaSlider                                            | WordPress plugin   | 2     |
| Metricool                                             | Analytics          | 2     |
| Mida                                                  | A/B testing        | 2     |
| Mile                                                  | Ads & tags         | 2     |
| Mobon                                                 | Ads & tags         | 2     |
| Moloco                                                | Ads & tags         | 2     |
| Movable Ink Da Vinci                                  | Email & push       | 2     |
| Mutiny                                                | A/B testing        | 2     |
| MyFonts                                               | Font service       | 2     |
| Naive UI                                              | Component library  | 2     |
| Netigate Digital                                      | Forms & scheduling | 2     |
| Netmera                                               | Email & push       | 2     |
| NiCE CXone                                            | Customer support   | 2     |
| Okta                                                  | Authentication     | 2     |
| Optibase                                              | A/B testing        | 2     |
| Oracle Fusion Middleware                              | Web server         | 2     |
| Page Builder by SiteOrigin                            | WordPress plugin   | 2     |
| Panzoom                                               | JS library         | 2     |
| Partnerize                                            | Ads & tags         | 2     |
| PerfOps                                               | Monitoring         | 2     |
| Petite-Vue                                            | UI framework       | 2     |
| PixiJS                                                | JS library         | 2     |
| Polylang                                              | WordPress plugin   | 2     |
| Poool                                                 | Paywall            | 2     |
| popIn                                                 | Ads & tags         | 2     |
| Popups for Divi                                       | WordPress plugin   | 2     |
| Post Views Counter                                    | WordPress plugin   | 2     |
| Profile Builder                                       | WordPress plugin   | 2     |
| PushAlert                                             | Email & push       | 2     |
| PushEngage                                            | Email & push       | 2     |
| Q4                                                    | UI widget          | 2     |
| Qortex                                                | Ads & tags         | 2     |
| Quasar                                                | Component library  | 2     |
| Qwik                                                  | App framework      | 2     |
| Railway                                               | Hosting platform   | 2     |
| RawGit                                                | CDN                | 2     |
| Raygun                                                | Monitoring         | 2     |
| Read the Docs                                         | Hosting platform   | 2     |
| Recurly Engage                                        | Forms & scheduling | 2     |
| Redux Framework                                       | WordPress plugin   | 2     |
| Relyance AI                                           | Cookie consent     | 2     |
| Render                                                | Hosting platform   | 2     |
| Reo.Dev                                               | Analytics          | 2     |
| Responsive Lightbox                                   | WordPress plugin   | 2     |
| Rhymix                                                | CMS                | 2     |
| Safe Report Comments                                  | WordPress plugin   | 2     |
| Safe SVG                                              | WordPress plugin   | 2     |
| Seedtag                                               | Ads & tags         | 2     |
| ShinyStat                                             | Analytics          | 2     |
| ShopMy                                                | Ads & tags         | 2     |
| Simple Banner                                         | WordPress plugin   | 2     |
| Simple CAPTCHA with Cloudflare Turnstile              | WordPress plugin   | 2     |
| Site Search 360                                       | Search engine      | 2     |
| Site24x7                                              | Monitoring         | 2     |
| Sitecore Content Hub                                  | CDN                | 2     |
| SiteOrigin Corp                                       | WordPress theme    | 2     |
| SiteOrigin Widgets Bundle                             | WordPress plugin   | 2     |
| Skullet                                               | UI widget          | 2     |
| Slideout.js                                           | UI widget          | 2     |
| SockJS                                                | JS library         | 2     |
| SparkLoop                                             | Email & push       | 2     |
| Splunk RUM                                            | Monitoring         | 2     |
| Spreaker                                              | UI widget          | 2     |
| Statamic                                              | CMS                | 2     |
| Statcounter                                           | Analytics          | 2     |
| Stop User Enumeration                                 | WordPress plugin   | 2     |
| Storyteller                                           | Video player       | 2     |
| Supership                                             | Ads & tags         | 2     |
| Tailwind Plus                                         | Component library  | 2     |
| Talkdesk                                              | Customer support   | 2     |
| Telegram Widgets                                      | UI widget          | 2     |
| Tidio                                                 | Customer support   | 2     |
| Toolset                                               | WordPress plugin   | 2     |
| TopoJSON                                              | JS library         | 2     |
| Tradedoubler                                          | Ads & tags         | 2     |
| transitions.dev                                       | UI widget          | 2     |
| Trusted Shops                                         | Reviews            | 2     |
| Trustindex                                            | Reviews            | 2     |
| Ultimate Blocks                                       | WordPress plugin   | 2     |
| Unlimited Elements for Elementor                      | WordPress plugin   | 2     |
| Userback                                              | Monitoring         | 2     |
| Userflow                                              | Product tours      | 2     |
| UserGems                                              | Analytics          | 2     |
| UserVoice                                             | Customer support   | 2     |
| UserZoom                                              | Analytics          | 2     |
| VDO.AI                                                | Ads & tags         | 2     |
| Visual Composer Website Builder                       | WordPress plugin   | 2     |
| VitePress                                             | Site generator     | 2     |
| Vuetify                                               | Component library  | 2     |
| WebEngage                                             | Email & push       | 2     |
| WooCommerce Subscriptions                             | WordPress plugin   | 2     |
| WordLift                                              | Analytics          | 2     |
| WordPress.com                                         | Hosting platform   | 2     |
| WP Accessibility                                      | WordPress plugin   | 2     |
| WP Fastest Cache                                      | WordPress plugin   | 2     |
| WP Media Folder                                       | WordPress plugin   | 2     |
| WP RSS Aggregator                                     | WordPress plugin   | 2     |
| WP Search with Algolia                                | WordPress plugin   | 2     |
| WP Statistics                                         | Analytics          | 2     |
| WPFront Scroll Top                                    | WordPress plugin   | 2     |
| Yett                                                  | Cookie consent     | 2     |
| Zoho Forms                                            | Forms & scheduling | 2     |
| Zox News                                              | WordPress theme    | 2     |
| Aceternity UI                                         | Component library  | 1     |
| Adcash                                                | Ads & tags         | 1     |
| Adhese                                                | Ads & tags         | 1     |
| Adtriba                                               | Ads & tags         | 1     |
| Adyen                                                 | Payments           | 1     |
| Affiliatly                                            | Ads & tags         | 1     |
| Affilimate                                            | Ads & tags         | 1     |
| Afterpay                                              | Payments           | 1     |
| Aimtell                                               | Email & push       | 1     |
| Airbrake                                              | Monitoring         | 1     |
| Akka HTTP                                             | Web server         | 1     |
| Ally                                                  | Accessibility      | 1     |
| Amazon Pay                                            | Payments           | 1     |
| Anubis                                                | Bot protection     | 1     |
| AnyTrack                                              | Ads & tags         | 1     |
| Apache Wicket                                         | Server framework   | 1     |
| Apple Podcasts Embed                                  | UI widget          | 1     |
| Ashby                                                 | Hiring             | 1     |
| Basin                                                 | Forms & scheduling | 1     |
| BBB Seal                                              | Reviews            | 1     |
| Blackbaud                                             | Payments           | 1     |
| Blitz                                                 | CMS                | 1     |
| Blocksy                                               | WordPress theme    | 1     |
| Blogger                                               | CMS                | 1     |
| Bluecore                                              | Analytics          | 1     |
| Bootstrap Blocks                                      | WordPress plugin   | 1     |
| Borlabs Cookie                                        | Cookie consent     | 1     |
| Breeze                                                | WordPress plugin   | 1     |
| Bunny Stream                                          | Video player       | 1     |
| Caast                                                 | Video player       | 1     |
| Categories Images                                     | WordPress plugin   | 1     |
| CDN77                                                 | CDN                | 1     |
| Channel Talk                                          | Customer support   | 1     |
| CHEQ                                                  | Bot protection     | 1     |
| CivicPlus                                             | CMS                | 1     |
| CoreMedia Engagement Cloud                            | Email & push       | 1     |
| coss ui                                               | Component library  | 1     |
| Creatable                                             | E-commerce         | 1     |
| Crowdin                                               | Translation        | 1     |
| CyberPanel                                            | Hosting platform   | 1     |
| Decagon                                               | Customer support   | 1     |
| Dialogflow Messenger                                  | Customer support   | 1     |
| Divi Carousel Lite                                    | WordPress plugin   | 1     |
| DocAccess                                             | Accessibility      | 1     |
| Drag and Drop Multiple File Upload for Contact Form 7 | WordPress plugin   | 1     |
| Drift                                                 | Customer support   | 1     |
| Edlio                                                 | CMS                | 1     |
| Eleventy                                              | Site generator     | 1     |
| Engageware                                            | Customer support   | 1     |
| Eventbrite                                            | Forms & scheduling | 1     |
| Feathr                                                | Analytics          | 1     |
| Feedify                                               | Email & push       | 1     |
| Figma Sites                                           | Website builder    | 1     |
| Firelight Lightbox                                    | WordPress plugin   | 1     |
| Flipdesk                                              | Customer support   | 1     |
| FlyingPress                                           | WordPress plugin   | 1     |
| Fontshare                                             | Font service       | 1     |
| Front Chat                                            | Customer support   | 1     |
| fullPage.js                                           | UI widget          | 1     |
| GA Connector                                          | Ads & tags         | 1     |
| Global-e                                              | E-commerce         | 1     |
| Google Analytics for WooCommerce                      | WordPress plugin   | 1     |
| govDelivery                                           | Email & push       | 1     |
| Granify                                               | A/B testing        | 1     |
| Guideflow                                             | Product tours      | 1     |
| Hand Talk                                             | Accessibility      | 1     |
| HandL UTM Grabber                                     | WordPress plugin   | 1     |
| Helix Ultimate                                        | CMS                | 1     |
| HERE Maps                                             | Maps               | 1     |
| Higher Logic Thrive Marketing                         | Email & push       | 1     |
| Honeybadger                                           | Monitoring         | 1     |
| Ibexa                                                 | CMS                | 1     |
| IDB-Keyval                                            | JS library         | 1     |
| Infinity                                              | Analytics          | 1     |
| Inkeep                                                | Customer support   | 1     |
| InstantClick                                          | JS library         | 1     |
| Instaread                                             | Video player       | 1     |
| Jannah                                                | WordPress theme    | 1     |
| JetSearch                                             | WordPress plugin   | 1     |
| Joinchat                                              | WordPress plugin   | 1     |
| Kount                                                 | Bot protection     | 1     |
| Leadsy                                                | Analytics          | 1     |
| Link Whisper                                          | WordPress plugin   | 1     |
| ListenLoop                                            | Analytics          | 1     |
| Loox                                                  | Reviews            | 1     |
| Loqate                                                | E-commerce         | 1     |
| MANGO OFFICE                                          | Analytics          | 1     |
| Mantis                                                | Ads & tags         | 1     |
| MC4WP                                                 | WordPress plugin   | 1     |
| Mediavine                                             | Ads & tags         | 1     |
| Meilisearch                                           | Search engine      | 1     |
| Milestone Schema Manager                              | Analytics          | 1     |
| MinMaxify                                             | E-commerce         | 1     |
| Mintlify                                              | Website builder    | 1     |
| Minty                                                 | E-commerce         | 1     |
| Mithril                                               | UI framework       | 1     |
| MooTools                                              | JS library         | 1     |
| Nette                                                 | Server framework   | 1     |
| NeverBounce                                           | Email & push       | 1     |
| Nuance Digital Engagement Platform                    | Customer support   | 1     |
| Olark                                                 | Customer support   | 1     |
| OnClickA                                              | Ads & tags         | 1     |
| Onclusive                                             | Analytics          | 1     |
| OnNetwork                                             | Video player       | 1     |
| Open Props                                            | CSS framework      | 1     |
| Open Web Analytics                                    | Analytics          | 1     |
| OpenCms                                               | CMS                | 1     |
| OpenReplay                                            | Monitoring         | 1     |
| Orama                                                 | Search engine      | 1     |
| Oxygen                                                | WordPress plugin   | 1     |
| Page scroll to id                                     | WordPress plugin   | 1     |
| PageFly                                               | Website builder    | 1     |
| PartnerBoost                                          | Ads & tags         | 1     |
| Pinterest Widgets                                     | UI widget          | 1     |
| Pirsch                                                | Analytics          | 1     |
| PlayerJS                                              | Video player       | 1     |
| Plethora Tabs + Accordions                            | WordPress plugin   | 1     |
| Polymer                                               | JS library         | 1     |
| PowerPack for Elementor                               | WordPress plugin   | 1     |
| POWR                                                  | Forms & scheduling | 1     |
| Preciso                                               | Ads & tags         | 1     |
| Preline                                               | Component library  | 1     |
| PrimeNG                                               | Component library  | 1     |
| PrimeReact                                            | Component library  | 1     |
| Privacy Tools                                         | Cookie consent     | 1     |
| Profound                                              | Analytics          | 1     |
| Propensity                                            | Analytics          | 1     |
| PublishPress Taxonomies                               | WordPress plugin   | 1     |
| QuadMenu                                              | WordPress plugin   | 1     |
| Recharge                                              | Payments           | 1     |
| Redo                                                  | E-commerce         | 1     |
| Remodal                                               | UI widget          | 1     |
| REVIEWS.io                                            | Reviews            | 1     |
| Rithum                                                | E-commerce         | 1     |
| Rybená                                                | Accessibility      | 1     |
| SaleCycle                                             | Forms & scheduling | 1     |
| Sales Marker                                          | Analytics          | 1     |
| ShareASale                                            | Ads & tags         | 1     |
| Shiprocket Promise                                    | E-commerce         | 1     |
| Shopify Forms                                         | Forms & scheduling | 1     |
| Siema                                                 | UI widget          | 1     |
| Signifyd                                              | Bot protection     | 1     |
| Silverstripe                                          | CMS                | 1     |
| Simon AI                                              | Analytics          | 1     |
| Simple Lightbox                                       | WordPress plugin   | 1     |
| Skeepers                                              | Reviews            | 1     |
| Sovrn                                                 | Ads & tags         | 1     |
| Sphinx                                                | Site generator     | 1     |
| StackBlitz                                            | Code editor        | 1     |
| STOQ                                                  | E-commerce         | 1     |
| Strapi                                                | CMS                | 1     |
| Stytch                                                | Authentication     | 1     |
| tagDiv Composer                                       | WordPress plugin   | 1     |
| Tapcart                                               | E-commerce         | 1     |
| The Hotels Network                                    | E-commerce         | 1     |
| The Moneytizer                                        | Ads & tags         | 1     |
| Tipped                                                | UI widget          | 1     |
| Toastify JS                                           | UI widget          | 1     |
| Tobii                                                 | UI widget          | 1     |
| Tom Select                                            | UI widget          | 1     |
| Transifex                                             | Translation        | 1     |
| TransUnion TruAudience                                | Ads & tags         | 1     |
| Travel Audience                                       | Ads & tags         | 1     |
| tRPC                                                  | JS library         | 1     |
| TrustedSite                                           | Reviews            | 1     |
| Trustmary                                             | Reviews            | 1     |
| UI SDK                                                | Component library  | 1     |
| UIS                                                   | Analytics          | 1     |
| Umbraco                                               | CMS                | 1     |
| VanillaMasker                                         | JS library         | 1     |
| Vaul                                                  | UI widget          | 1     |
| vBulletin                                             | CMS                | 1     |
| Vidgyor                                               | Video player       | 1     |
| visx                                                  | JS library         | 1     |
| WalkMe                                                | Product tours      | 1     |
| Web Awesome                                           | Component library  | 1     |
| whos.amung.us                                         | Analytics          | 1     |
| WooCommerce PayPal Payments                           | WordPress plugin   | 1     |
| WP Popups                                             | WordPress plugin   | 1     |
| WP Video Popup                                        | WordPress plugin   | 1     |
| WP-Optimize                                           | WordPress plugin   | 1     |
| Wyllo                                                 | Bot protection     | 1     |
| Xajax                                                 | JS library         | 1     |
| Yellow.ai                                             | Customer support   | 1     |
| Yotpo Loyalty                                         | E-commerce         | 1     |
| Yottaa                                                | Monitoring         | 1     |
| Zemanta                                               | Ads & tags         | 1     |
