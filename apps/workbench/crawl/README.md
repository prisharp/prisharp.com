# Crawl

How many of the sites in [`sites.json`](sites.json), the top 10,000 of Tranco list [N2V3W](https://tranco-list.eu/list/N2V3W) without 985 adult, betting, piracy and scam sites, show each technology, and below, how many of a sample of smaller sites from the same list. Written by `pnpm crawl --report` from the pages `pnpm crawl` saved; see [`scripts/crawl.mjs`](../scripts/crawl.mjs).

4978 of 9015 addresses showed a page of their own, and led to 4587 different sites. Each site is counted once. One that answered with an error or a block page is left out, and many of the top addresses are servers with no page, such as CDNs and APIs. Only counts are written here. [`pages.json`](pages.json) has the numbers prisharp.com's technology pages draw, with up to 10 example sites for a technology, and `pnpm crawl --report <id>` lists the saved sites that show one, with the evidence.

- [Top sites](#top-sites)
- [Smaller sites](#smaller-sites)

## Smaller sites

1000 sites in [`sample.json`](sample.json), drawn at random from ranks 100,001 to 1,000,000 of the same list by `pnpm crawl --draw`, with seed 14, less 111 left out like those above. 553 of 889 saved addresses showed a page of their own, and led to 553 different sites.

Measured before the run, on its first 20 sites: 85 seconds with 8 sites at a time, and 0.84 MB saved a site, so about 71 minutes and 0.84 GB for all 1000. The run took 85 minutes and saved 670 MB.

914 of 1722 technologies show on none of them.

| Technology                                            | Category           | Sites |
| ----------------------------------------------------- | ------------------ | ----- |
| Google Tag Manager                                    | Ads & tags         | 313   |
| Google Analytics                                      | Analytics          | 298   |
| jQuery                                                | JS library         | 280   |
| Google Fonts                                          | Font service       | 279   |
| Cloudflare                                            | Hosting platform   | 249   |
| core-js                                               | JS library         | 217   |
| Font Awesome                                          | Icon set           | 160   |
| Bootstrap                                             | CSS framework      | 143   |
| Cloudflare Web Analytics                              | Analytics          | 136   |
| WordPress                                             | CMS                | 133   |
| React                                                 | UI framework       | 126   |
| Facebook Pixel                                        | Ads & tags         | 114   |
| jsDelivr                                              | CDN                | 103   |
| Swiper                                                | UI widget          | 101   |
| Google Ads                                            | Ads & tags         | 97    |
| jQuery UI                                             | UI widget          | 92    |
| Nginx                                                 | Web server         | 90    |
| Webpack                                               | Build tool         | 85    |
| jQuery Migrate                                        | JS library         | 84    |
| Tailwind                                              | CSS framework      | 73    |
| Slick                                                 | UI widget          | 72    |
| Yoast SEO                                             | WordPress plugin   | 65    |
| Apache HTTP Server                                    | Web server         | 60    |
| cdnjs                                                 | CDN                | 57    |
| Microsoft Advertising                                 | Ads & tags         | 56    |
| PHP                                                   | Language           | 53    |
| Microsoft Clarity                                     | Analytics          | 44    |
| reCAPTCHA                                             | Bot protection     | 43    |
| Sentry                                                | Monitoring         | 42    |
| Vue                                                   | UI framework       | 42    |
| Modernizr                                             | JS library         | 39    |
| Next.js                                               | App framework      | 39    |
| Google AdSense                                        | Ads & tags         | 37    |
| imagesLoaded                                          | JS library         | 35    |
| Vite                                                  | Build tool         | 35    |
| Elementor                                             | WordPress plugin   | 31    |
| Preact                                                | UI framework       | 30    |
| Google Hosted Libraries                               | CDN                | 29    |
| Owl Carousel                                          | UI widget          | 29    |
| Twemoji                                               | JS library         | 29    |
| Day.js                                                | JS library         | 28    |
| Goober                                                | CSS-in-JS          | 28    |
| HubSpot Analytics                                     | Analytics          | 28    |
| js-cookie                                             | JS library         | 28    |
| LazySizes                                             | JS library         | 28    |
| LinkedIn Insight Tag                                  | Ads & tags         | 28    |
| Amazon CloudFront                                     | CDN                | 27    |
| Amazon Web Services                                   | Hosting platform   | 27    |
| Shopify                                               | E-commerce         | 27    |
| Contact Form 7                                        | WordPress plugin   | 26    |
| Funding Choices                                       | Cookie consent     | 26    |
| GSAP                                                  | JS library         | 26    |
| Site Kit by Google                                    | WordPress plugin   | 26    |
| Next.js App Router                                    | App framework      | 25    |
| Popper                                                | JS library         | 25    |
| Turbopack                                             | Build tool         | 25    |
| YouTube                                               | Video player       | 25    |
| HubSpot Forms                                         | Forms & scheduling | 24    |
| Rank Math                                             | WordPress plugin   | 24    |
| Shop Pay                                              | Payments           | 23    |
| Waypoints                                             | JS library         | 23    |
| Moment.js                                             | JS library         | 22    |
| LiteSpeed                                             | Web server         | 21    |
| Lucide                                                | Icon set           | 21    |
| Underscore.js                                         | JS library         | 21    |
| Google Publisher Tag                                  | Ads & tags         | 20    |
| Isotope                                               | UI widget          | 20    |
| Plesk                                                 | Hosting platform   | 20    |
| Adobe Fonts                                           | Font service       | 19    |
| Klaviyo                                               | Email & push       | 19    |
| WP Engine                                             | Hosting platform   | 19    |
| Cookiebot                                             | Cookie consent     | 18    |
| FancyBox                                              | UI widget          | 18    |
| Lit                                                   | UI framework       | 18    |
| Matomo                                                | Analytics          | 18    |
| Radix UI                                              | Component library  | 18    |
| TikTok Pixel                                          | Ads & tags         | 18    |
| Elementor Pro                                         | WordPress plugin   | 17    |
| Facebook SDK for JavaScript                           | UI widget          | 17    |
| OneTrust                                              | Cookie consent     | 17    |
| Apple Pay                                             | Payments           | 16    |
| PayPal                                                | Payments           | 16    |
| PhotoSwipe                                            | UI widget          | 16    |
| ASP.NET                                               | Server framework   | 15    |
| OpenAI Ads                                            | Ads & tags         | 15    |
| Select2                                               | UI widget          | 15    |
| unpkg                                                 | CDN                | 15    |
| Animate.css                                           | CSS framework      | 14    |
| Campaign Manager 360                                  | Ads & tags         | 14    |
| HubSpot Cookie Banner                                 | Cookie consent     | 14    |
| Sign in with Google                                   | Authentication     | 14    |
| Vimeo                                                 | Video player       | 14    |
| AOS                                                   | JS library         | 13    |
| Fontsource                                            | Font service       | 13    |
| RxJS                                                  | JS library         | 13    |
| Yandex Metrica                                        | Analytics          | 13    |
| Alpine.js                                             | UI framework       | 12    |
| CookieYes                                             | Cookie consent     | 12    |
| Hotjar                                                | Analytics          | 12    |
| HubSpot Chat                                          | Customer support   | 12    |
| Klaviyo Reviews                                       | Reviews            | 12    |
| Splide                                                | UI widget          | 12    |
| Vercel                                                | Hosting platform   | 12    |
| WooCommerce                                           | E-commerce         | 12    |
| WOW.js                                                | JS library         | 12    |
| Criteo                                                | Ads & tags         | 11    |
| HubSpot Ads                                           | Ads & tags         | 11    |
| Judge.me                                              | Reviews            | 11    |
| Masonry                                               | UI widget          | 11    |
| Motion                                                | JS library         | 11    |
| vanilla-lazyload                                      | JS library         | 11    |
| WPBakery                                              | WordPress plugin   | 11    |
| Zod                                                   | JS library         | 11    |
| Amazon S3                                             | Hosting platform   | 10    |
| Emotion                                               | CSS-in-JS          | 10    |
| Envoy                                                 | Web server         | 10    |
| Flickity                                              | UI widget          | 10    |
| Hostinger                                             | Hosting platform   | 10    |
| IIS                                                   | Web server         | 10    |
| Lodash                                                | JS library         | 10    |
| Rolldown                                              | Build tool         | 10    |
| Cloudflare Turnstile                                  | Bot protection     | 9     |
| DOMPurify                                             | JS library         | 9     |
| Drupal                                                | CMS                | 9     |
| Fastly                                                | CDN                | 9     |
| Google Maps                                           | Maps               | 9     |
| GTM4WP                                                | WordPress plugin   | 9     |
| GTranslate                                            | Translation        | 9     |
| IcoMoon                                               | Icon set           | 9     |
| Nuxt                                                  | App framework      | 9     |
| RequireJS                                             | JS library         | 9     |
| Slider Revolution                                     | WordPress plugin   | 9     |
| styled-components                                     | CSS-in-JS          | 9     |
| Svelte                                                | UI framework       | 9     |
| Webflow                                               | Website builder    | 9     |
| WPML                                                  | WordPress plugin   | 9     |
| Astro                                                 | App framework      | 8     |
| Autoptimize                                           | WordPress plugin   | 8     |
| Axios                                                 | JS library         | 8     |
| Cloudflare Rocket Loader                              | JS library         | 8     |
| Flatpickr                                             | JS library         | 8     |
| Google Cloud                                          | Hosting platform   | 8     |
| ID5                                                   | Ads & tags         | 8     |
| Inputmask                                             | UI widget          | 8     |
| Material Icons                                        | Icon set           | 8     |
| OneSignal                                             | Email & push       | 8     |
| PostHog                                               | Analytics          | 8     |
| Reddit Pixel                                          | Ads & tags         | 8     |
| VWO                                                   | A/B testing        | 8     |
| All in One SEO                                        | WordPress plugin   | 7     |
| Caddy                                                 | Web server         | 7     |
| Express                                               | Server framework   | 7     |
| Intercom                                              | Customer support   | 7     |
| LiveIntent                                            | Ads & tags         | 7     |
| Max Mega Menu                                         | WordPress plugin   | 7     |
| MediaElement.js                                       | Video player       | 7     |
| Packery                                               | JS library         | 7     |
| Pinterest Tag                                         | Ads & tags         | 7     |
| Prebid.js                                             | Ads & tags         | 7     |
| RTB House                                             | Ads & tags         | 7     |
| WP Rocket                                             | WordPress plugin   | 7     |
| ZoomInfo                                              | Analytics          | 7     |
| Anime.js                                              | JS library         | 6     |
| Backbone.js                                           | UI framework       | 6     |
| Bitrix                                                | CMS                | 6     |
| Cookie Consent by Osano                               | Cookie consent     | 6     |
| Cookie-Script                                         | Cookie consent     | 6     |
| Google Translate                                      | Translation        | 6     |
| Gravity Forms                                         | WordPress plugin   | 6     |
| Hello Elementor                                       | WordPress theme    | 6     |
| Hulk Form Builder                                     | Forms & scheduling | 6     |
| Lightbox                                              | UI widget          | 6     |
| OpenResty                                             | Web server         | 6     |
| Picturefill                                           | JS library         | 6     |
| shadcn/ui                                             | Component library  | 6     |
| sprintf.js                                            | JS library         | 6     |
| SweetAlert2                                           | JS library         | 6     |
| Tealium                                               | Ads & tags         | 6     |
| Usercentrics                                          | Cookie consent     | 6     |
| web-vitals                                            | JS library         | 6     |
| X for Websites                                        | UI widget          | 6     |
| X Pixel                                               | Ads & tags         | 6     |
| Yahoo! JAPAN Ads                                      | Ads & tags         | 6     |
| AddToAny                                              | UI widget          | 5     |
| Ahrefs Web Analytics                                  | Analytics          | 5     |
| Amazon Ads                                            | Ads & tags         | 5     |
| Base UI                                               | Component library  | 5     |
| bLazy                                                 | JS library         | 5     |
| Complianz                                             | Cookie consent     | 5     |
| Crazy Egg                                             | Analytics          | 5     |
| GeneratePress                                         | WordPress theme    | 5     |
| Google API Client                                     | JS library         | 5     |
| Handlebars                                            | JS library         | 5     |
| HubSpot CMS                                           | CMS                | 5     |
| Ionicons                                              | Icon set           | 5     |
| iubenda                                               | Cookie consent     | 5     |
| Kinsta                                                | Hosting platform   | 5     |
| Lenis                                                 | JS library         | 5     |
| LiteSpeed Cache                                       | WordPress plugin   | 5     |
| Mailchimp                                             | Email & push       | 5     |
| Micromodal.js                                         | JS library         | 5     |
| Mousetrap                                             | JS library         | 5     |
| OpenX                                                 | Ads & tags         | 5     |
| Pingdom RUM                                           | Monitoring         | 5     |
| Popup Maker                                           | WordPress plugin   | 5     |
| PrestaShop                                            | E-commerce         | 5     |
| QRCode.js                                             | JS library         | 5     |
| React Router                                          | App framework      | 5     |
| Ruby on Rails                                         | Server framework   | 5     |
| Segment                                               | Analytics          | 5     |
| Siteimprove Analytics                                 | Analytics          | 5     |
| skrollr                                               | JS library         | 5     |
| Solid                                                 | UI framework       | 5     |
| The Events Calendar                                   | WordPress plugin   | 5     |
| Tiny Slider                                           | UI widget          | 5     |
| typeahead.js                                          | UI widget          | 5     |
| UserWay                                               | Accessibility      | 5     |
| AB Tasty                                              | A/B testing        | 4     |
| Advanced Ads                                          | WordPress plugin   | 4     |
| Amplitude                                             | Analytics          | 4     |
| Astra                                                 | WordPress theme    | 4     |
| Avada                                                 | WordPress theme    | 4     |
| Awin                                                  | Ads & tags         | 4     |
| Baidu Tongji                                          | Analytics          | 4     |
| Borlabs Cookie                                        | Cookie consent     | 4     |
| Bunny CDN                                             | CDN                | 4     |
| Calendly                                              | Forms & scheduling | 4     |
| Comscore                                              | Analytics          | 4     |
| Datadog                                               | Monitoring         | 4     |
| DDoS-Guard                                            | CDN                | 4     |
| Google Interactive Media Ads                          | Ads & tags         | 4     |
| Hammer.js                                             | JS library         | 4     |
| Kadence                                               | WordPress theme    | 4     |
| lightGallery                                          | UI widget          | 4     |
| loadCSS                                               | JS library         | 4     |
| Lottie                                                | JS library         | 4     |
| Material Symbols                                      | Icon set           | 4     |
| mobile-detect.js                                      | JS library         | 4     |
| MonsterInsights                                       | WordPress plugin   | 4     |
| MUI                                                   | Component library  | 4     |
| NiceScroll                                            | UI widget          | 4     |
| Programmable Search Engine                            | Search engine      | 4     |
| React Aria                                            | Component library  | 4     |
| Sitecore                                              | CMS                | 4     |
| Snap Pixel                                            | Ads & tags         | 4     |
| StackAdapt                                            | Ads & tags         | 4     |
| Stimulus                                              | UI framework       | 4     |
| Storyblok                                             | CMS                | 4     |
| TablePress                                            | WordPress plugin   | 4     |
| Taboola                                               | Ads & tags         | 4     |
| TanStack Router                                       | JS library         | 4     |
| Three.js                                              | JS library         | 4     |
| TranslatePress                                        | WordPress plugin   | 4     |
| Trustpilot                                            | Reviews            | 4     |
| Varnish                                               | Web server         | 4     |
| Venmo                                                 | Payments           | 4     |
| W3 Total Cache                                        | WordPress plugin   | 4     |
| Xandr                                                 | Ads & tags         | 4     |
| Zendesk                                               | Customer support   | 4     |
| accessiBe                                             | Accessibility      | 3     |
| Acquia Web Governance                                 | Analytics          | 3     |
| AddToAny Share Buttons                                | WordPress plugin   | 3     |
| Adobe Launch                                          | Ads & tags         | 3     |
| Ally                                                  | Accessibility      | 3     |
| Angular                                               | UI framework       | 3     |
| Apollo Client                                         | JS library         | 3     |
| Apollo.io                                             | Analytics          | 3     |
| Application Insights                                  | Monitoring         | 3     |
| Auth.js                                               | Authentication     | 3     |
| Avada Builder                                         | WordPress plugin   | 3     |
| Azure Front Door                                      | CDN                | 3     |
| Bazaarvoice                                           | Reviews            | 3     |
| Blocksy                                               | WordPress theme    | 3     |
| Bootstrap Icons                                       | Icon set           | 3     |
| Brevo                                                 | Email & push       | 3     |
| ClickCease                                            | Bot protection     | 3     |
| Clicky                                                | Analytics          | 3     |
| clipboard.js                                          | JS library         | 3     |
| Cloudflare Zaraz                                      | Ads & tags         | 3     |
| Commanders Act                                        | Ads & tags         | 3     |
| Consentmanager                                        | Cookie consent     | 3     |
| Contentsquare                                         | Analytics          | 3     |
| Convert                                               | A/B testing        | 3     |
| CryptoJS                                              | JS library         | 3     |
| DataTables                                            | UI widget          | 3     |
| detectIncognito                                       | JS library         | 3     |
| Didomi                                                | Cookie consent     | 3     |
| Divi                                                  | WordPress theme    | 3     |
| Embla Carousel                                        | UI widget          | 3     |
| Equativ                                               | Ads & tags         | 3     |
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
| JW Player                                             | Video player       | 3     |
| Kadence Blocks                                        | WordPress plugin   | 3     |
| Knockout.js                                           | UI framework       | 3     |
| Kobalte                                               | Component library  | 3     |
| Laravel                                               | Server framework   | 3     |
| Leadfeeder                                            | Analytics          | 3     |
| Leaflet                                               | Maps               | 3     |
| LINE Tag                                              | Ads & tags         | 3     |
| LiveChat                                              | Customer support   | 3     |
| LiveInternet                                          | Analytics          | 3     |
| Livewire                                              | Server framework   | 3     |
| Lotame                                                | Ads & tags         | 3     |
| Magento                                               | E-commerce         | 3     |
| malihu custom scrollbar                               | UI widget          | 3     |
| Menu Image                                            | WordPress plugin   | 3     |
| Netlify                                               | Hosting platform   | 3     |
| New Relic                                             | Monitoring         | 3     |
| Optable                                               | Ads & tags         | 3     |
| Parcel                                                | Build tool         | 3     |
| Plausible                                             | Analytics          | 3     |
| Plyr                                                  | Video player       | 3     |
| Polyfill.io                                           | JS library         | 3     |
| RawGit                                                | CDN                | 3     |
| Searchanise                                           | Search engine      | 3     |
| ShareThis                                             | UI widget          | 3     |
| ShopMy                                                | Ads & tags         | 3     |
| Simpli.fi                                             | Ads & tags         | 3     |
| Smash Balloon                                         | WordPress plugin   | 3     |
| Snowplow                                              | Analytics          | 3     |
| STOQ                                                  | E-commerce         | 3     |
| Stripe                                                | Payments           | 3     |
| TanStack Start                                        | App framework      | 3     |
| Termly                                                | Cookie consent     | 3     |
| Trustindex                                            | Reviews            | 3     |
| TYPO3                                                 | CMS                | 3     |
| Vercel Analytics                                      | Analytics          | 3     |
| Woodmart                                              | WordPress theme    | 3     |
| WP Armour                                             | WordPress plugin   | 3     |
| WP Statistics                                         | Analytics          | 3     |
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
| AngularJS                                             | UI framework       | 2     |
| Ant Design                                            | Component library  | 2     |
| Astra Pro                                             | WordPress plugin   | 2     |
| Attentive                                             | Email & push       | 2     |
| Axeptio                                               | Cookie consent     | 2     |
| BigCommerce                                           | E-commerce         | 2     |
| Blockify                                              | Bot protection     | 2     |
| Blogger                                               | CMS                | 2     |
| Bloomreach                                            | Analytics          | 2     |
| Boomerang                                             | Monitoring         | 2     |
| Bowser                                                | JS library         | 2     |
| Bugsnag                                               | Monitoring         | 2     |
| Bulma                                                 | CSS framework      | 2     |
| Capacitor                                             | App framework      | 2     |
| Chart.js                                              | JS library         | 2     |
| Chartbeat                                             | Analytics          | 2     |
| Contentful                                            | CMS                | 2     |
| Cookie Information                                    | Cookie consent     | 2     |
| Craft CMS                                             | CMS                | 2     |
| Date Range Picker                                     | UI widget          | 2     |
| Download Monitor                                      | WordPress plugin   | 2     |
| Dropzone                                              | JS library         | 2     |
| Dynatrace                                             | Monitoring         | 2     |
| ElementsKit                                           | WordPress plugin   | 2     |
| Elevar                                                | Ads & tags         | 2     |
| Essential Addons for Elementor                        | WordPress plugin   | 2     |
| Ezoic                                                 | Ads & tags         | 2     |
| FastClick                                             | JS library         | 2     |
| Firebase                                              | Backend            | 2     |
| fullPage.js                                           | UI widget          | 2     |
| FullStory                                             | Analytics          | 2     |
| Fuse.js                                               | JS library         | 2     |
| G2                                                    | Ads & tags         | 2     |
| GN Publisher                                          | WordPress plugin   | 2     |
| GoDaddy                                               | Hosting platform   | 2     |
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
| js-xss                                                | JS library         | 2     |
| Kbite                                                 | E-commerce         | 2     |
| LayerSlider                                           | WordPress plugin   | 2     |
| Logicad                                               | Ads & tags         | 2     |
| Mediavine                                             | Ads & tags         | 2     |
| MetaSlider                                            | WordPress plugin   | 2     |
| Microsoft Advertising UET plugin                      | WordPress plugin   | 2     |
| Mouseflow                                             | Analytics          | 2     |
| Mustache.js                                           | JS library         | 2     |
| Naver Analytics                                       | Analytics          | 2     |
| Nette                                                 | Server framework   | 2     |
| Newspaper                                             | WordPress theme    | 2     |
| Number Flow                                           | UI widget          | 2     |
| Okendo                                                | Reviews            | 2     |
| OptinMonster                                          | Forms & scheduling | 2     |
| Ouibounce                                             | UI widget          | 2     |
| Oxygen                                                | WordPress plugin   | 2     |
| Page Builder by SiteOrigin                            | WordPress plugin   | 2     |
| Page Links To                                         | WordPress plugin   | 2     |
| Page scroll to id                                     | WordPress plugin   | 2     |
| PageFly                                               | Website builder    | 2     |
| particles.js                                          | JS library         | 2     |
| Phosphor Icons                                        | Icon set           | 2     |
| Pinterest Widgets                                     | UI widget          | 2     |
| Powerful Contact Form Builder                         | Forms & scheduling | 2     |
| QuadMenu                                              | WordPress plugin   | 2     |
| Quantcast                                             | Analytics          | 2     |
| Raptive                                               | Ads & tags         | 2     |
| RD Station                                            | Analytics          | 2     |
| Redo                                                  | E-commerce         | 2     |
| Redux Framework                                       | WordPress plugin   | 2     |
| Refersion                                             | Ads & tags         | 2     |
| Responsive Lightbox                                   | WordPress plugin   | 2     |
| REVIEWS.io                                            | Reviews            | 2     |
| Revive Adserver                                       | Ads & tags         | 2     |
| Roxot                                                 | Ads & tags         | 2     |
| Royal Addons for Elementor                            | WordPress plugin   | 2     |
| Salesforce Marketing Cloud                            | Analytics          | 2     |
| Sanity                                                | CMS                | 2     |
| ScrollMagic                                           | JS library         | 2     |
| Search & Filter                                       | WordPress plugin   | 2     |
| ShareASale                                            | Ads & tags         | 2     |
| Shopify Forms                                         | Forms & scheduling | 2     |
| SimpleBar                                             | UI widget          | 2     |
| Slate                                                 | Analytics          | 2     |
| SmartNews Ads                                         | Ads & tags         | 2     |
| Smartsupp                                             | Customer support   | 2     |
| Smile.io                                              | E-commerce         | 2     |
| Snitcher                                              | Analytics          | 2     |
| Social Intents                                        | Customer support   | 2     |
| Statsig                                               | A/B testing        | 2     |
| SvelteKit                                             | App framework      | 2     |
| SVG for Everybody                                     | JS library         | 2     |
| Tabler Icons                                          | Icon set           | 2     |
| tagDiv Composer                                       | WordPress plugin   | 2     |
| Tawk.to                                               | Customer support   | 2     |
| The Moneytizer                                        | Ads & tags         | 2     |
| TinyMCE                                               | Code editor        | 2     |
| Tippy.js                                              | JS library         | 2     |
| Tocca.js                                              | JS library         | 2     |
| Tolstoy                                               | Video player       | 2     |
| Turbo                                                 | UI framework       | 2     |
| Twenty Twenty                                         | WordPress theme    | 2     |
| Typed.js                                              | JS library         | 2     |
| Typography.com                                        | Font service       | 2     |
| UAParser.js                                           | JS library         | 2     |
| Ultimate Addons for Elementor                         | WordPress plugin   | 2     |
| Umbraco                                               | CMS                | 2     |
| Unlimited Elements for Elementor                      | WordPress plugin   | 2     |
| Video.js                                              | Video player       | 2     |
| Visually                                              | A/B testing        | 2     |
| Webgains                                              | Ads & tags         | 2     |
| what-input                                            | JS library         | 2     |
| Whatmore                                              | E-commerce         | 2     |
| WP Fastest Cache                                      | WordPress plugin   | 2     |
| WP Popular Posts                                      | WordPress plugin   | 2     |
| WP Responsive Recent Post Slider                      | WordPress plugin   | 2     |
| WP Show Posts                                         | WordPress plugin   | 2     |
| WP-Optimize                                           | WordPress plugin   | 2     |
| WP-PageNavi                                           | WordPress plugin   | 2     |
| wpDataTables                                          | WordPress plugin   | 2     |
| WPFront Scroll Top                                    | WordPress plugin   | 2     |
| Yotpo                                                 | Reviews            | 2     |
| Zoho SalesIQ                                          | Customer support   | 2     |
| 6sense                                                | Analytics          | 1     |
| a3 Lazy Load                                          | WordPress plugin   | 1     |
| A8.net                                                | Ads & tags         | 1     |
| ActiveCampaign                                        | Email & push       | 1     |
| Ad Lightning                                          | Ads & tags         | 1     |
| Ad-Shield                                             | Ads & tags         | 1     |
| Ada                                                   | Customer support   | 1     |
| Adjust                                                | Analytics          | 1     |
| ADMAN                                                 | Ads & tags         | 1     |
| Admiral                                               | Ads & tags         | 1     |
| Adtriba                                               | Ads & tags         | 1     |
| Affiliatly                                            | Ads & tags         | 1     |
| Aimtell                                               | Email & push       | 1     |
| Ajax Search Lite                                      | WordPress plugin   | 1     |
| Akamai mPulse                                         | Monitoring         | 1     |
| Algolia Insights                                      | Analytics          | 1     |
| Amazon Pay                                            | Payments           | 1     |
| amCharts                                              | JS library         | 1     |
| Angie                                                 | Web server         | 1     |
| Animate It!                                           | WordPress plugin   | 1     |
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
| Beaver Builder                                        | WordPress plugin   | 1     |
| Bitmovin                                              | Video player       | 1     |
| BitNinja                                              | Bot protection     | 1     |
| Bizible                                               | Analytics          | 1     |
| BlockAdBlock                                          | JS library         | 1     |
| BotD                                                  | Bot protection     | 1     |
| Botfaqtor                                             | Bot protection     | 1     |
| Braze                                                 | Email & push       | 1     |
| Breeze                                                | WordPress plugin   | 1     |
| Bricks                                                | WordPress theme    | 1     |
| browser-update.org                                    | JS library         | 1     |
| Burst Statistics                                      | Analytics          | 1     |
| CallRail                                              | Analytics          | 1     |
| CDNFonts                                              | Font service       | 1     |
| CF7 Apps                                              | WordPress plugin   | 1     |
| Chakra UI                                             | Component library  | 1     |
| Chatwoot                                              | Customer support   | 1     |
| Choices.js                                            | JS library         | 1     |
| CivicPlus                                             | CMS                | 1     |
| CleanTalk                                             | WordPress plugin   | 1     |
| Clickagy                                              | Ads & tags         | 1     |
| Cloudinary                                            | CDN                | 1     |
| cmdk                                                  | UI widget          | 1     |
| CNZZ                                                  | Analytics          | 1     |
| CodeMirror                                            | Code editor        | 1     |
| Conditional Fields for Contact Form 7                 | WordPress plugin   | 1     |
| Confiant                                              | Ads & tags         | 1     |
| Connatix                                              | Video player       | 1     |
| Content Views                                         | WordPress plugin   | 1     |
| Cookie Compliance                                     | Cookie consent     | 1     |
| Curalate                                              | Reviews            | 1     |
| CyberPanel                                            | Hosting platform   | 1     |
| DataDome                                              | Bot protection     | 1     |
| Dialogflow Messenger                                  | Customer support   | 1     |
| Digiteka                                              | Video player       | 1     |
| Divi Carousel Lite                                    | WordPress plugin   | 1     |
| DocAccess                                             | Accessibility      | 1     |
| Doofinder                                             | Search engine      | 1     |
| DoubleVerify                                          | Ads & tags         | 1     |
| Drag and Drop Multiple File Upload for Contact Form 7 | WordPress plugin   | 1     |
| Dynamic Yield                                         | A/B testing        | 1     |
| Ecwid                                                 | E-commerce         | 1     |
| Edlio                                                 | CMS                | 1     |
| ElasticPress                                          | WordPress plugin   | 1     |
| Element Plus                                          | Component library  | 1     |
| Elfsight                                              | UI widget          | 1     |
| Embedly                                               | UI widget          | 1     |
| Engageware                                            | Customer support   | 1     |
| EWWW Image Optimizer                                  | WordPress plugin   | 1     |
| EXIF.js                                               | JS library         | 1     |
| Extend                                                | E-commerce         | 1     |
| F5 Distributed Cloud                                  | Bot protection     | 1     |
| Fabric.js                                             | JS library         | 1     |
| Factors.ai                                            | Analytics          | 1     |
| Finsweet Attributes                                   | UI widget          | 1     |
| FlexSearch                                            | JS library         | 1     |
| Flowbox                                               | Reviews            | 1     |
| FLUX                                                  | Ads & tags         | 1     |
| focus-trap                                            | JS library         | 1     |
| focus-visible                                         | JS library         | 1     |
| Font Face Observer                                    | JS library         | 1     |
| Formidable Forms                                      | WordPress plugin   | 1     |
| Forter                                                | Bot protection     | 1     |
| FullCalendar                                          | UI widget          | 1     |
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
| HeroUI                                                | Component library  | 1     |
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
| JetMenu                                               | WordPress plugin   | 1     |
| JetSearch                                             | WordPress plugin   | 1     |
| JetSmartFilters                                       | WordPress plugin   | 1     |
| JetTabs                                               | WordPress plugin   | 1     |
| Joinchat                                              | WordPress plugin   | 1     |
| Jotform                                               | Forms & scheduling | 1     |
| js-base64                                             | JS library         | 1     |
| JSON3                                                 | JS library         | 1     |
| Jssor Slider                                          | UI widget          | 1     |
| jsTimezoneDetect                                      | JS library         | 1     |
| Keycloak                                              | Authentication     | 1     |
| KickFire                                              | Ads & tags         | 1     |
| Kilkaya                                               | Analytics          | 1     |
| Kit                                                   | Email & push       | 1     |
| Klevu                                                 | Search engine      | 1     |
| Konva                                                 | JS library         | 1     |
| Lagoon                                                | Hosting platform   | 1     |
| LaunchDarkly                                          | A/B testing        | 1     |
| Lead Forensics                                        | Analytics          | 1     |
| Link Whisper                                          | WordPress plugin   | 1     |
| Loox                                                  | Reviews            | 1     |
| Loqate                                                | E-commerce         | 1     |
| MANGO OFFICE                                          | Analytics          | 1     |
| Mantine                                               | Component library  | 1     |
| Marketo                                               | Analytics          | 1     |
| Marketo Forms                                         | Forms & scheduling | 1     |
| MathJax                                               | JS library         | 1     |
| Mautic                                                | Analytics          | 1     |
| MC4WP                                                 | WordPress plugin   | 1     |
| Mediascope                                            | Analytics          | 1     |
| MediaWiki                                             | CMS                | 1     |
| Medietall                                             | Analytics          | 1     |
| MediumEditor                                          | Code editor        | 1     |
| Meta pixel for WordPress                              | WordPress plugin   | 1     |
| Metricool                                             | Analytics          | 1     |
| MGID                                                  | Ads & tags         | 1     |
| Mieruca Heatmap                                       | Analytics          | 1     |
| MinMaxify                                             | E-commerce         | 1     |
| Minty                                                 | E-commerce         | 1     |
| Mixpanel                                              | Analytics          | 1     |
| MNTN                                                  | Ads & tags         | 1     |
| MobX                                                  | JS library         | 1     |
| MoEngage                                              | Email & push       | 1     |
| Monotype Fonts                                        | Font service       | 1     |
| Mux                                                   | Video player       | 1     |
| Myra                                                  | Bot protection     | 1     |
| Neve                                                  | WordPress theme    | 1     |
| NeverBounce                                           | Email & push       | 1     |
| NiCE CXone                                            | Customer support   | 1     |
| NitroPack                                             | CDN                | 1     |
| Numeral.js                                            | JS library         | 1     |
| Nunjucks                                              | JS library         | 1     |
| OceanWP                                               | WordPress theme    | 1     |
| Oktopost                                              | Analytics          | 1     |
| optAd360                                              | Ads & tags         | 1     |
| Optimizely CMS                                        | CMS                | 1     |
| Osano                                                 | Cookie consent     | 1     |
| Pace                                                  | UI widget          | 1     |
| Paddle                                                | Payments           | 1     |
| Panda CSS                                             | CSS-in-JS          | 1     |
| Pantheon                                              | Hosting platform   | 1     |
| Pardot                                                | Analytics          | 1     |
| Partnerize                                            | Ads & tags         | 1     |
| PartnerStack                                          | Ads & tags         | 1     |
| Partytown                                             | JS library         | 1     |
| Perfmatters                                           | WordPress plugin   | 1     |
| Performance Lab                                       | WordPress plugin   | 1     |
| Piano Analytics                                       | Analytics          | 1     |
| Pikaday                                               | UI widget          | 1     |
| Platform.sh                                           | Hosting platform   | 1     |
| Plethora Tabs + Accordions                            | WordPress plugin   | 1     |
| Plone                                                 | CMS                | 1     |
| Podscribe                                             | Ads & tags         | 1     |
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
| ReadSpeaker                                           | Accessibility      | 1     |
| Remix Icon                                            | Icon set           | 1     |
| Render                                                | Hosting platform   | 1     |
| Riskified                                             | Bot protection     | 1     |
| Rive                                                  | JS library         | 1     |
| Roistat                                               | Analytics          | 1     |
| Rollbar                                               | Monitoring         | 1     |
| Rspack                                                | Build tool         | 1     |
| Salesforce Chat                                       | Customer support   | 1     |
| Salesforce Personalization                            | A/B testing        | 1     |
| SAP Customer Data Cloud                               | Authentication     | 1     |
| ScrollReveal                                          | JS library         | 1     |
| Sensors Data                                          | Analytics          | 1     |
| Sentry for WordPress                                  | WordPress plugin   | 1     |
| SEOmatic                                              | CMS                | 1     |
| Servicepipe                                           | Bot protection     | 1     |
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
| Smart Slider 3                                        | WordPress plugin   | 1     |
| Smush                                                 | WordPress plugin   | 1     |
| Snap.svg                                              | JS library         | 1     |
| Socket.IO                                             | JS library         | 1     |
| SockJS                                                | JS library         | 1     |
| Sojern                                                | Ads & tags         | 1     |
| SoundCloud Widget                                     | UI widget          | 1     |
| Spectra                                               | WordPress plugin   | 1     |
| Splitting                                             | JS library         | 1     |
| Spotify Pixel                                         | Ads & tags         | 1     |
| StackTrace.js                                         | JS library         | 1     |
| Stencil                                               | UI framework       | 1     |
| Sucuri                                                | CDN                | 1     |
| Supabase                                              | Backend            | 1     |
| Supership                                             | Ads & tags         | 1     |
| Talkdesk                                              | Customer support   | 1     |
| TanStack Query                                        | JS library         | 1     |
| Tapcart                                               | E-commerce         | 1     |
| Tengine                                               | Web server         | 1     |
| TermsFeed                                             | Cookie consent     | 1     |
| The Hotels Network                                    | E-commerce         | 1     |
| ThumbmarkJS                                           | Bot protection     | 1     |
| Toastify JS                                           | UI widget          | 1     |
| Top.Mail.Ru                                           | Analytics          | 1     |
| TransUnion TruAudience                                | Ads & tags         | 1     |
| TrueVault                                             | Cookie consent     | 1     |
| Trusted Shops                                         | Reviews            | 1     |
| Trustmary                                             | Reviews            | 1     |
| Twenty Twenty-Five                                    | WordPress theme    | 1     |
| Typesense                                             | Search engine      | 1     |
| UIkit                                                 | CSS framework      | 1     |
| UIS                                                   | Analytics          | 1     |
| Ultimate Blocks                                       | WordPress plugin   | 1     |
| Umami                                                 | Analytics          | 1     |
| Unbounce                                              | Forms & scheduling | 1     |
| Unified ID 2.0                                        | Ads & tags         | 1     |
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
| WordPress Multisite                                   | CMS                | 1     |
| WordPress.com                                         | Hosting platform   | 1     |
| WP Accessibility                                      | WordPress plugin   | 1     |
| WP Consent API                                        | WordPress plugin   | 1     |
| WP Search with Algolia                                | WordPress plugin   | 1     |
| WP Video Popup                                        | WordPress plugin   | 1     |
| Wyllo                                                 | Bot protection     | 1     |
| Yahoo ConnectID                                       | Ads & tags         | 1     |
| Yext                                                  | Search engine      | 1     |
| Zag.js                                                | Component library  | 1     |
| Zepto                                                 | JS library         | 1     |
| Zipkin                                                | Monitoring         | 1     |

## Top sites

168 of 1722 technologies show on none of them.

| Technology                                            | Category           | Sites |
| ----------------------------------------------------- | ------------------ | ----- |
| Google Tag Manager                                    | Ads & tags         | 2852  |
| Google Analytics                                      | Analytics          | 2538  |
| core-js                                               | JS library         | 1881  |
| jQuery                                                | JS library         | 1809  |
| React                                                 | UI framework       | 1690  |
| Cloudflare                                            | Hosting platform   | 1486  |
| Webpack                                               | Build tool         | 1361  |
| Google Fonts                                          | Font service       | 1178  |
| Facebook Pixel                                        | Ads & tags         | 935   |
| Google Ads                                            | Ads & tags         | 842   |
| Tailwind                                              | CSS framework      | 841   |
| Nginx                                                 | Web server         | 824   |
| Microsoft Advertising                                 | Ads & tags         | 739   |
| Amazon Web Services                                   | Hosting platform   | 737   |
| Amazon CloudFront                                     | CDN                | 723   |
| Next.js                                               | App framework      | 720   |
| OneTrust                                              | Cookie consent     | 714   |
| Google Publisher Tag                                  | Ads & tags         | 688   |
| jsDelivr                                              | CDN                | 677   |
| Font Awesome                                          | Icon set           | 670   |
| Swiper                                                | UI widget          | 654   |
| WordPress                                             | CMS                | 582   |
| Bootstrap                                             | CSS framework      | 571   |
| Cloudflare Web Analytics                              | Analytics          | 538   |
| Sentry                                                | Monitoring         | 536   |
| LinkedIn Insight Tag                                  | Ads & tags         | 520   |
| Preact                                                | UI framework       | 510   |
| Microsoft Clarity                                     | Analytics          | 495   |
| Day.js                                                | JS library         | 400   |
| Next.js App Router                                    | App framework      | 400   |
| Funding Choices                                       | Cookie consent     | 396   |
| Vue                                                   | UI framework       | 391   |
| Vite                                                  | Build tool         | 356   |
| Apache HTTP Server                                    | Web server         | 353   |
| cdnjs                                                 | CDN                | 351   |
| jQuery UI                                             | UI widget          | 337   |
| Criteo                                                | Ads & tags         | 332   |
| Prebid.js                                             | Ads & tags         | 323   |
| Radix UI                                              | Component library  | 315   |
| Lit                                                   | UI framework       | 314   |
| Campaign Manager 360                                  | Ads & tags         | 312   |
| Amazon Ads                                            | Ads & tags         | 311   |
| RxJS                                                  | JS library         | 305   |
| Google AdSense                                        | Ads & tags         | 299   |
| Reddit Pixel                                          | Ads & tags         | 296   |
| Slick                                                 | UI widget          | 296   |
| jQuery Migrate                                        | JS library         | 287   |
| ID5                                                   | Ads & tags         | 284   |
| Turbopack                                             | Build tool         | 284   |
| reCAPTCHA                                             | Bot protection     | 283   |
| GSAP                                                  | JS library         | 281   |
| TikTok Pixel                                          | Ads & tags         | 281   |
| Yoast SEO                                             | WordPress plugin   | 275   |
| X Pixel                                               | Ads & tags         | 270   |
| HubSpot Analytics                                     | Analytics          | 264   |
| RTB House                                             | Ads & tags         | 255   |
| Sign in with Google                                   | Authentication     | 253   |
| YouTube                                               | Video player       | 248   |
| Comscore                                              | Analytics          | 240   |
| Lotame                                                | Ads & tags         | 236   |
| Lodash                                                | JS library         | 226   |
| Adobe Launch                                          | Ads & tags         | 225   |
| Fastly                                                | CDN                | 223   |
| Adobe Analytics                                       | Analytics          | 221   |
| Zod                                                   | JS library         | 218   |
| Envoy                                                 | Web server         | 213   |
| Akamai                                                | CDN                | 210   |
| LazySizes                                             | JS library         | 201   |
| Drupal                                                | CMS                | 200   |
| OpenAI Ads                                            | Ads & tags         | 199   |
| OpenX                                                 | Ads & tags         | 198   |
| Goober                                                | CSS-in-JS          | 197   |
| Adobe Fonts                                           | Font service       | 195   |
| Google Hosted Libraries                               | CDN                | 195   |
| Modernizr                                             | JS library         | 193   |
| Google Cloud                                          | Hosting platform   | 190   |
| Emotion                                               | CSS-in-JS          | 185   |
| Datadog                                               | Monitoring         | 183   |
| styled-components                                     | CSS-in-JS          | 183   |
| HubSpot Forms                                         | Forms & scheduling | 175   |
| unpkg                                                 | CDN                | 174   |
| Motion                                                | JS library         | 168   |
| Hotjar                                                | Analytics          | 166   |
| Yandex Metrica                                        | Analytics          | 164   |
| js-cookie                                             | JS library         | 160   |
| React Router                                          | App framework      | 156   |
| Popper                                                | JS library         | 150   |
| Matomo                                                | Analytics          | 148   |
| web-vitals                                            | JS library         | 147   |
| HubSpot Cookie Banner                                 | Cookie consent     | 145   |
| Tealium                                               | Ads & tags         | 142   |
| New Relic                                             | Monitoring         | 140   |
| Rspack                                                | Build tool         | 138   |
| Adobe Experience Manager                              | CMS                | 137   |
| Lucide                                                | Icon set           | 135   |
| Vercel                                                | Hosting platform   | 133   |
| Chartbeat                                             | Analytics          | 131   |
| LiveIntent                                            | Ads & tags         | 131   |
| The Trade Desk                                        | Ads & tags         | 129   |
| Amplitude                                             | Analytics          | 127   |
| LiveRamp                                              | Ads & tags         | 125   |
| Marketo                                               | Analytics          | 125   |
| Twemoji                                               | JS library         | 122   |
| Didomi                                                | Cookie consent     | 121   |
| Yahoo ConnectID                                       | Ads & tags         | 120   |
| Boomerang                                             | Monitoring         | 116   |
| Facebook SDK for JavaScript                           | UI widget          | 115   |
| Nuxt                                                  | App framework      | 115   |
| Parcel                                                | Build tool         | 115   |
| Varnish                                               | Web server         | 114   |
| Amazon S3                                             | Hosting platform   | 113   |
| HubSpot Ads                                           | Ads & tags         | 112   |
| Owl Carousel                                          | UI widget          | 110   |
| Marfeel                                               | Analytics          | 109   |
| Splide                                                | UI widget          | 109   |
| Rolldown                                              | Build tool         | 108   |
| Underscore.js                                         | JS library         | 108   |
| VWO                                                   | A/B testing        | 107   |
| Webflow                                               | Website builder    | 107   |
| Cookiebot                                             | Cookie consent     | 106   |
| DOMPurify                                             | JS library         | 105   |
| Pinterest Tag                                         | Ads & tags         | 103   |
| ZoomInfo                                              | Analytics          | 102   |
| Contentsquare                                         | Analytics          | 99    |
| Cxense                                                | Analytics          | 99    |
| Epsilon                                               | Ads & tags         | 97    |
| Taboola                                               | Ads & tags         | 96    |
| Video.js                                              | Video player       | 94    |
| Base UI                                               | Component library  | 93    |
| Moment.js                                             | JS library         | 92    |
| Svelte                                                | UI framework       | 91    |
| imagesLoaded                                          | JS library         | 90    |
| Optable                                               | Ads & tags         | 90    |
| Snap Pixel                                            | Ads & tags         | 90    |
| Blockthrough                                          | Ads & tags         | 87    |
| Parse.ly                                              | Analytics          | 87    |
| PubMatic                                              | Ads & tags         | 85    |
| Qualified                                             | Customer support   | 84    |
| PHP                                                   | Language           | 83    |
| Snowplow                                              | Analytics          | 83    |
| Astro                                                 | App framework      | 81    |
| Google Interactive Media Ads                          | Ads & tags         | 81    |
| Animate.css                                           | CSS framework      | 79    |
| OpenResty                                             | Web server         | 78    |
| Akamai mPulse                                         | Monitoring         | 77    |
| Alpine.js                                             | UI framework       | 77    |
| G2                                                    | Ads & tags         | 77    |
| Permutive                                             | Ads & tags         | 77    |
| CookieYes                                             | Cookie consent     | 76    |
| FancyBox                                              | UI widget          | 76    |
| Siteimprove Analytics                                 | Analytics          | 76    |
| StackAdapt                                            | Ads & tags         | 76    |
| Angular                                               | UI framework       | 75    |
| Yahoo! JAPAN Ads                                      | Ads & tags         | 75    |
| Contentful                                            | CMS                | 74    |
| Qualtrics                                             | Forms & scheduling | 74    |
| Select2                                               | UI widget          | 74    |
| Waypoints                                             | JS library         | 74    |
| WP Engine                                             | Hosting platform   | 74    |
| Cloudflare Turnstile                                  | Bot protection     | 73    |
| iframe-resizer                                        | JS library         | 73    |
| Piano                                                 | Paywall            | 72    |
| Optimizely                                            | A/B testing        | 71    |
| PostHog                                               | Analytics          | 71    |
| AOS                                                   | JS library         | 70    |
| FormatJS                                              | JS library         | 70    |
| IcoMoon                                               | Icon set           | 70    |
| TrustArc                                              | Cookie consent     | 68    |
| Vimeo                                                 | Video player       | 68    |
| Express                                               | Server framework   | 66    |
| Hammer.js                                             | JS library         | 66    |
| Osano                                                 | Cookie consent     | 65    |
| Spotify Pixel                                         | Ads & tags         | 65    |
| Usercentrics                                          | Cookie consent     | 65    |
| Audigent                                              | Ads & tags         | 63    |
| Prism                                                 | JS library         | 63    |
| Gemius                                                | Analytics          | 62    |
| JW Player                                             | Video player       | 62    |
| Segment                                               | Analytics          | 62    |
| WPML                                                  | WordPress plugin   | 62    |
| Xandr                                                 | Ads & tags         | 62    |
| Plausible                                             | Analytics          | 60    |
| Wistia                                                | Video player       | 60    |
| Cloudflare Rocket Loader                              | JS library         | 59    |
| Crazy Egg                                             | Analytics          | 59    |
| Magnite                                               | Ads & tags         | 57    |
| Pantheon                                              | Hosting platform   | 57    |
| Quantcast                                             | Analytics          | 57    |
| Ruby on Rails                                         | Server framework   | 57    |
| 6sense                                                | Analytics          | 56    |
| AppsFlyer                                             | Analytics          | 56    |
| Elementor                                             | WordPress plugin   | 56    |
| Imperva                                               | CDN                | 56    |
| Netlify                                               | Hosting platform   | 56    |
| Sailthru                                              | Email & push       | 56    |
| shadcn/ui                                             | Component library  | 56    |
| Adobe Target                                          | A/B testing        | 55    |
| Confiant                                              | Ads & tags         | 55    |
| detectIncognito                                       | JS library         | 55    |
| Ketch                                                 | Cookie consent     | 55    |
| React Aria                                            | Component library  | 55    |
| vanilla-lazyload                                      | JS library         | 55    |
| ASP.NET                                               | Server framework   | 53    |
| js-xss                                                | JS library         | 53    |
| Piano Analytics                                       | Analytics          | 53    |
| Marketo Forms                                         | Forms & scheduling | 52    |
| Backbone.js                                           | UI framework       | 51    |
| HubSpot Chat                                          | Customer support   | 51    |
| MobX                                                  | JS library         | 51    |
| Admiral                                               | Ads & tags         | 50    |
| Apollo Client                                         | JS library         | 50    |
| Google Reader Revenue Manager                         | Paywall            | 50    |
| Top.Mail.Ru                                           | Analytics          | 50    |
| WordPress Multisite                                   | CMS                | 50    |
| WP Rocket                                             | WordPress plugin   | 50    |
| 33Across                                              | Ads & tags         | 49    |
| Ad-Shield                                             | Ads & tags         | 49    |
| Echobox                                               | Analytics          | 49    |
| focus-visible                                         | JS library         | 49    |
| Rank Math                                             | WordPress plugin   | 49    |
| OneSignal                                             | Email & push       | 48    |
| Yandex Advertising Network                            | Ads & tags         | 48    |
| Azure Front Door                                      | CDN                | 47    |
| Flickity                                              | UI widget          | 47    |
| Intercom                                              | Customer support   | 47    |
| Lottie                                                | JS library         | 47    |
| MUI                                                   | Component library  | 47    |
| Statsig                                               | A/B testing        | 47    |
| Bootstrap Icons                                       | Icon set           | 46    |
| Brandmetrics                                          | Ads & tags         | 46    |
| CryptoJS                                              | JS library         | 46    |
| DoubleVerify                                          | Ads & tags         | 46    |
| InMobi Choice                                         | Cookie consent     | 46    |
| Programmable Search Engine                            | Search engine      | 46    |
| Yahoo Ads                                             | Ads & tags         | 46    |
| Ahrefs Web Analytics                                  | Analytics          | 45    |
| Material Icons                                        | Icon set           | 45    |
| Site Kit by Google                                    | WordPress plugin   | 45    |
| Tippy.js                                              | JS library         | 45    |
| AddToAny                                              | UI widget          | 44    |
| Adjust                                                | Analytics          | 44    |
| Dynatrace                                             | Monitoring         | 44    |
| Elementor Pro                                         | WordPress plugin   | 44    |
| Trustpilot                                            | Reviews            | 44    |
| Contact Form 7                                        | WordPress plugin   | 43    |
| DataDome                                              | Bot protection     | 43    |
| Digital Analytics Program                             | Analytics          | 43    |
| Firebase                                              | Backend            | 43    |
| Nielsen                                               | Analytics          | 43    |
| Acquia                                                | Hosting platform   | 42    |
| X for Websites                                        | UI widget          | 42    |
| AEM Operational Telemetry                             | Monitoring         | 41    |
| Fontsource                                            | Font service       | 41    |
| Foundation                                            | CSS framework      | 41    |
| AWS WAF                                               | Bot protection     | 40    |
| Consentmanager                                        | Cookie consent     | 40    |
| DataTables                                            | UI widget          | 40    |
| Picturefill                                           | JS library         | 40    |
| Sourcepoint                                           | Cookie consent     | 40    |
| Demandbase                                            | Analytics          | 39    |
| Integral Ad Science                                   | Ads & tags         | 39    |
| RequireJS                                             | JS library         | 39    |
| SpeedCurve                                            | Monitoring         | 39    |
| Stripe                                                | Payments           | 39    |
| Headless UI                                           | Component library  | 38    |
| hls.js                                                | JS library         | 38    |
| Axios                                                 | JS library         | 37    |
| Flatpickr                                             | JS library         | 37    |
| Novatiq                                               | Ads & tags         | 37    |
| Stencil                                               | UI framework       | 37    |
| HubSpot CMS                                           | CMS                | 36    |
| Istio                                                 | Web server         | 36    |
| PhotoSwipe                                            | UI widget          | 36    |
| Braze                                                 | Email & push       | 35    |
| Ensighten                                             | Ads & tags         | 35    |
| Isotope                                               | UI widget          | 35    |
| Pubstack                                              | Ads & tags         | 35    |
| Salesforce Personalization                            | A/B testing        | 35    |
| Teads                                                 | Ads & tags         | 35    |
| WordPress VIP                                         | Hosting platform   | 35    |
| Heroicons                                             | Icon set           | 34    |
| MNTN                                                  | Ads & tags         | 34    |
| Quora Pixel                                           | Ads & tags         | 34    |
| JSON3                                                 | JS library         | 33    |
| Sign in with Apple                                    | Authentication     | 33    |
| True Anthem                                           | Analytics          | 33    |
| UserWay                                               | Accessibility      | 33    |
| Algolia Insights                                      | Analytics          | 32    |
| Bombora                                               | Ads & tags         | 32    |
| Heap                                                  | Analytics          | 32    |
| Hugo                                                  | Site generator     | 32    |
| iubenda                                               | Cookie consent     | 32    |
| QRCode.js                                             | JS library         | 32    |
| Three.js                                              | JS library         | 32    |
| Transcend                                             | Cookie consent     | 32    |
| Bizible                                               | Analytics          | 31    |
| Kameleoon                                             | A/B testing        | 31    |
| LiveInternet                                          | Analytics          | 31    |
| mParticle                                             | Analytics          | 31    |
| Pardot                                                | Analytics          | 31    |
| Sanity                                                | CMS                | 31    |
| Stimulus                                              | UI framework       | 31    |
| Vercel Analytics                                      | Analytics          | 31    |
| AB Tasty                                              | A/B testing        | 30    |
| DotMetrics                                            | Analytics          | 30    |
| GTM4WP                                                | WordPress plugin   | 30    |
| Handlebars                                            | JS library         | 30    |
| IIS                                                   | Web server         | 30    |
| Innovid                                               | Ads & tags         | 30    |
| Intimate Merger                                       | Ads & tags         | 30    |
| LaunchDarkly                                          | A/B testing        | 30    |
| Pushly                                                | Email & push       | 30    |
| Quantum Metric                                        | Analytics          | 30    |
| U.S. Web Design System                                | Component library  | 30    |
| Adobe Experience Platform Web SDK                     | Analytics          | 29    |
| AdRoll                                                | Ads & tags         | 29    |
| Sitecore                                              | CMS                | 29    |
| Tengine                                               | Web server         | 29    |
| AdSense for Search                                    | Ads & tags         | 28    |
| Baidu Tongji                                          | Analytics          | 28    |
| FullStory                                             | Analytics          | 28    |
| Gatsby                                                | App framework      | 28    |
| Intellimize                                           | A/B testing        | 28    |
| RudderStack                                           | Analytics          | 28    |
| Vercel Speed Insights                                 | Monitoring         | 28    |
| Zendesk                                               | Customer support   | 28    |
| Adobe Dynamic Media                                   | CDN                | 27    |
| Cookie Consent by Osano                               | Cookie consent     | 27    |
| Google Maps                                           | Maps               | 27    |
| MediaElement.js                                       | Video player       | 27    |
| Qrator                                                | Bot protection     | 27    |
| Adagio                                                | Ads & tags         | 26    |
| Branch                                                | Analytics          | 26    |
| Masonry                                               | UI widget          | 26    |
| Shopify                                               | E-commerce         | 26    |
| Slate                                                 | Analytics          | 26    |
| accessiBe                                             | Accessibility      | 25    |
| bLazy                                                 | JS library         | 25    |
| cmdk                                                  | UI widget          | 25    |
| FingerprintJS                                         | Bot protection     | 25    |
| Google API Client                                     | JS library         | 25    |
| Gravity Forms                                         | WordPress plugin   | 25    |
| Medallia                                              | Forms & scheduling | 25    |
| Mixpanel                                              | Analytics          | 25    |
| Mustache.js                                           | JS library         | 25    |
| Algolia                                               | Search engine      | 24    |
| Arc XP                                                | CMS                | 24    |
| Auth.js                                               | Authentication     | 24    |
| Clay                                                  | Analytics          | 24    |
| clipboard.js                                          | JS library         | 24    |
| Convert                                               | A/B testing        | 24    |
| GfK                                                   | Analytics          | 24    |
| Hello Elementor                                       | WordPress theme    | 24    |
| LINE Tag                                              | Ads & tags         | 24    |
| Oracle Eloqua                                         | Analytics          | 24    |
| Skimlinks                                             | Ads & tags         | 24    |
| Solid                                                 | UI framework       | 24    |
| WOW.js                                                | JS library         | 24    |
| Apollo.io                                             | Analytics          | 23    |
| Application Insights                                  | Monitoring         | 23    |
| Clearbit                                              | Analytics          | 23    |
| GeoEdge                                               | Ads & tags         | 23    |
| Grafana Faro                                          | Monitoring         | 23    |
| i18next                                               | JS library         | 23    |
| Micromodal.js                                         | JS library         | 23    |
| Mousetrap                                             | JS library         | 23    |
| Podscribe                                             | Ads & tags         | 23    |
| Polyfill.io                                           | JS library         | 23    |
| SvelteKit                                             | App framework      | 23    |
| TYPO3                                                 | CMS                | 23    |
| UAParser.js                                           | JS library         | 23    |
| Adnami                                                | Ads & tags         | 22    |
| AngularJS                                             | UI framework       | 22    |
| Capterra                                              | Ads & tags         | 22    |
| Cloudinary                                            | CDN                | 22    |
| FileSaver.js                                          | JS library         | 22    |
| js-base64                                             | JS library         | 22    |
| KaTeX                                                 | JS library         | 22    |
| Lenis                                                 | JS library         | 22    |
| loadCSS                                               | JS library         | 22    |
| Lozad.js                                              | JS library         | 22    |
| PartnerStack                                          | Ads & tags         | 22    |
| TablePress                                            | WordPress plugin   | 22    |
| WPBakery                                              | WordPress plugin   | 22    |
| DDoS-Guard                                            | CDN                | 21    |
| Framer                                                | Website builder    | 21    |
| IMask                                                 | JS library         | 21    |
| imgix                                                 | CDN                | 21    |
| Jotai                                                 | JS library         | 21    |
| Leadfeeder                                            | Analytics          | 21    |
| Leaflet                                               | Maps               | 21    |
| Material Symbols                                      | Icon set           | 21    |
| Module Federation                                     | Build tool         | 21    |
| Salesloft                                             | Analytics          | 21    |
| sprintf.js                                            | JS library         | 21    |
| a11y-dialog                                           | UI widget          | 20    |
| Ant Design                                            | Component library  | 20    |
| BrightEdge                                            | Analytics          | 20    |
| Curation Media                                        | Ads & tags         | 20    |
| HUMAN                                                 | Bot protection     | 20    |
| impact.com                                            | Ads & tags         | 20    |
| LiteSpeed                                             | Web server         | 20    |
| Magellan AI                                           | Ads & tags         | 20    |
| Nano Stores                                           | JS library         | 20    |
| Page Links To                                         | WordPress plugin   | 20    |
| PubSubJS                                              | JS library         | 20    |
| Salesforce Chat                                       | Customer support   | 20    |
| Wunderkind                                            | Email & push       | 20    |
| Algolia DocSearch                                     | Search engine      | 19    |
| Brightcove                                            | Video player       | 19    |
| Commanders Act                                        | Ads & tags         | 19    |
| Google Translate                                      | Translation        | 19    |
| Instagram Embed                                       | UI widget          | 19    |
| TechTarget                                            | Ads & tags         | 19    |
| Turbo                                                 | UI framework       | 19    |
| Vector                                                | Analytics          | 19    |
| Ad Lightning                                          | Ads & tags         | 18    |
| Element Plus                                          | Component library  | 18    |
| intl-tel-input                                        | UI widget          | 18    |
| Klaviyo                                               | Email & push       | 18    |
| Max Mega Menu                                         | WordPress plugin   | 18    |
| mobile-detect.js                                      | JS library         | 18    |
| Zeta Global                                           | Ads & tags         | 18    |
| Assertive Yield                                       | Ads & tags         | 17    |
| DataGrail                                             | Cookie consent     | 17    |
| Heroku                                                | Hosting platform   | 17    |
| Iconify                                               | Icon set           | 17    |
| js-sha256                                             | JS library         | 17    |
| Mouseflow                                             | Analytics          | 17    |
| Relevant Digital                                      | Ads & tags         | 17    |
| SAP Customer Data Cloud                               | Authentication     | 17    |
| ScrollMagic                                           | JS library         | 17    |
| Vidyard                                               | Video player       | 17    |
| Awin                                                  | Ads & tags         | 16    |
| Bugsnag                                               | Monitoring         | 16    |
| Bunny CDN                                             | CDN                | 16    |
| Chakra UI                                             | Component library  | 16    |
| CJ Affiliate                                          | Ads & tags         | 16    |
| Dreamdata                                             | Analytics          | 16    |
| Essential Addons for Elementor                        | WordPress plugin   | 16    |
| FLUX                                                  | Ads & tags         | 16    |
| Freestar                                              | Ads & tags         | 16    |
| Highcharts                                            | JS library         | 16    |
| htmx                                                  | UI framework       | 16    |
| ip-api                                                | Backend            | 16    |
| Kong                                                  | Web server         | 16    |
| MathJax                                               | JS library         | 16    |
| Pingdom RUM                                           | Monitoring         | 16    |
| Punycode.js                                           | JS library         | 16    |
| Queryly                                               | Search engine      | 16    |
| Schema App                                            | Analytics          | 16    |
| tvScientific                                          | Ads & tags         | 16    |
| Angular Material                                      | Component library  | 15    |
| Bowser                                                | JS library         | 15    |
| Chili Piper                                           | Forms & scheduling | 15    |
| Cloudflare Zaraz                                      | Ads & tags         | 15    |
| EqualWeb                                              | Accessibility      | 15    |
| fluct                                                 | Ads & tags         | 15    |
| GTranslate                                            | Translation        | 15    |
| Kilkaya                                               | Analytics          | 15    |
| malihu custom scrollbar                               | UI widget          | 15    |
| Nativo                                                | Ads & tags         | 15    |
| Piwik PRO                                             | Analytics          | 15    |
| Rokt                                                  | Ads & tags         | 15    |
| Sensors Data                                          | Analytics          | 15    |
| SoundManager 2                                        | JS library         | 15    |
| SweetAlert2                                           | JS library         | 15    |
| Termly                                                | Cookie consent     | 15    |
| VK Open API                                           | UI widget          | 15    |
| Yieldbird                                             | Ads & tags         | 15    |
| Anonymised                                            | Ads & tags         | 14    |
| ArcSpan                                               | Ads & tags         | 14    |
| AudioEye                                              | Accessibility      | 14    |
| Boomtrain                                             | Email & push       | 14    |
| Cookie Control                                        | Cookie consent     | 14    |
| Coveo                                                 | Search engine      | 14    |
| Digioh                                                | Forms & scheduling | 14    |
| Howler.js                                             | JS library         | 14    |
| Kargo                                                 | Ads & tags         | 14    |
| LiveChat                                              | Customer support   | 14    |
| Mediascope                                            | Analytics          | 14    |
| Naver Analytics                                       | Analytics          | 14    |
| Prismic                                               | CMS                | 14    |
| Redux                                                 | JS library         | 14    |
| Rive                                                  | JS library         | 14    |
| SmartNews Ads                                         | Ads & tags         | 14    |
| Sparteo                                               | Ads & tags         | 14    |
| StyleX                                                | CSS-in-JS          | 14    |
| Survicate                                             | Forms & scheduling | 14    |
| SVG for Everybody                                     | JS library         | 14    |
| Treasure Data                                         | Analytics          | 14    |
| Utiq                                                  | Cookie consent     | 14    |
| Weglot                                                | Translation        | 14    |
| what-input                                            | JS library         | 14    |
| YUI                                                   | JS library         | 14    |
| Builder.io                                            | CMS                | 13    |
| Caddy                                                 | Web server         | 13    |
| Complianz                                             | Cookie consent     | 13    |
| Contentstack                                          | CMS                | 13    |
| ES6-Promise                                           | JS library         | 13    |
| highlight.js                                          | JS library         | 13    |
| INFOnline                                             | Analytics          | 13    |
| Kinsta                                                | Hosting platform   | 13    |
| Maze                                                  | Analytics          | 13    |
| mmenu.js                                              | UI widget          | 13    |
| Monotype Fonts                                        | Font service       | 13    |
| MonsterInsights                                       | WordPress plugin   | 13    |
| Navegg                                                | Ads & tags         | 13    |
| Optimera                                              | Ads & tags         | 13    |
| Rakuten Advertising                                   | Ads & tags         | 13    |
| Raptive                                               | Ads & tags         | 13    |
| Revive Adserver                                       | Ads & tags         | 13    |
| ShareThis                                             | UI widget          | 13    |
| Slardar                                               | Monitoring         | 13    |
| typeahead.js                                          | UI widget          | 13    |
| Umami                                                 | Analytics          | 13    |
| Unified ID 2.0                                        | Ads & tags         | 13    |
| Viafoura                                              | Comments           | 13    |
| Alibaba Cloud CDN                                     | CDN                | 12    |
| All in One SEO                                        | WordPress plugin   | 12    |
| Anime.js                                              | JS library         | 12    |
| BlueConic                                             | Analytics          | 12    |
| Browsi                                                | Ads & tags         | 12    |
| Chart.js                                              | JS library         | 12    |
| ClickCease                                            | Bot protection     | 12    |
| Cookie-Script                                         | Cookie consent     | 12    |
| Elastic APM                                           | Monitoring         | 12    |
| ElasticPress                                          | WordPress plugin   | 12    |
| Firework                                              | Video player       | 12    |
| Forter                                                | Bot protection     | 12    |
| Glide.js                                              | UI widget          | 12    |
| HockeyStack                                           | Analytics          | 12    |
| Inputmask                                             | UI widget          | 12    |
| Insider                                               | A/B testing        | 12    |
| Laravel                                               | Server framework   | 12    |
| Liferay                                               | CMS                | 12    |
| Lightbox                                              | UI widget          | 12    |
| Livewire                                              | Server framework   | 12    |
| Mapp Intelligence                                     | Analytics          | 12    |
| Outbrain                                              | Ads & tags         | 12    |
| Playwire                                              | Ads & tags         | 12    |
| Salesforce Marketing Cloud                            | Analytics          | 12    |
| Shop Pay                                              | Payments           | 12    |
| Smartocto                                             | Analytics          | 12    |
| SystemJS                                              | JS library         | 12    |
| ActiveCampaign                                        | Email & push       | 11    |
| Apache Traffic Server                                 | Web server         | 11    |
| Attentive                                             | Email & push       | 11    |
| Autoptimize                                           | WordPress plugin   | 11    |
| Bunny Fonts                                           | Font service       | 11    |
| Catchpoint                                            | Monitoring         | 11    |
| CleverTap                                             | Analytics          | 11    |
| Common Room                                           | Analytics          | 11    |
| Dub                                                   | Analytics          | 11    |
| Fathom                                                | Analytics          | 11    |
| Floating UI                                           | JS library         | 11    |
| Geniee                                                | Ads & tags         | 11    |
| hCaptcha                                              | Bot protection     | 11    |
| IO Technologies                                       | Analytics          | 11    |
| iSpot.tv                                              | Ads & tags         | 11    |
| jsTimezoneDetect                                      | JS library         | 11    |
| LivePerson                                            | Customer support   | 11    |
| Logicad                                               | Ads & tags         | 11    |
| Mailchimp                                             | Email & push       | 11    |
| Oktopost                                              | Analytics          | 11    |
| Phosphor Icons                                        | Icon set           | 11    |
| Plyr                                                  | Video player       | 11    |
| Rollbar                                               | Monitoring         | 11    |
| Salesforce Commerce Cloud                             | E-commerce         | 11    |
| Tabler Icons                                          | Icon set           | 11    |
| TanStack Router                                       | JS library         | 11    |
| Trackonomics                                          | Ads & tags         | 11    |
| Upsellit                                              | Forms & scheduling | 11    |
| webcomponents.js                                      | JS library         | 11    |
| Wix                                                   | Website builder    | 11    |
| Zipkin                                                | Monitoring         | 11    |
| AdForge                                               | Ads & tags         | 10    |
| AdOcean                                               | Ads & tags         | 10    |
| Ads Ninja                                             | Ads & tags         | 10    |
| Captify                                               | Ads & tags         | 10    |
| Clickagy                                              | Ads & tags         | 10    |
| Customer.io                                           | Email & push       | 10    |
| Divi                                                  | WordPress theme    | 10    |
| ES Module Shims                                       | JS library         | 10    |
| Fundraise Up                                          | Payments           | 10    |
| HUMAN Malvertising Defense                            | Ads & tags         | 10    |
| Influ2                                                | Ads & tags         | 10    |
| Ionicons                                              | Icon set           | 10    |
| jsrsasign                                             | JS library         | 10    |
| Kasada                                                | Bot protection     | 10    |
| Marked                                                | JS library         | 10    |
| MicroAd                                               | Ads & tags         | 10    |
| OptinMonster                                          | Forms & scheduling | 10    |
| Panda CSS                                             | CSS-in-JS          | 10    |
| Performance Lab                                       | WordPress plugin   | 10    |
| Platform.sh                                           | Hosting platform   | 10    |
| SimpleBar                                             | UI widget          | 10    |
| Socket.IO                                             | JS library         | 10    |
| Sophi                                                 | Paywall            | 10    |
| TanStack Start                                        | App framework      | 10    |
| Tencent EdgeOne                                       | CDN                | 10    |
| VLibras                                               | Accessibility      | 10    |
| WP-PageNavi                                           | WordPress plugin   | 10    |
| AddToAny Share Buttons                                | WordPress plugin   | 9     |
| Apple Pay                                             | Payments           | 9     |
| AudienceOne                                           | Ads & tags         | 9     |
| Brightspot                                            | CMS                | 9     |
| Bulma                                                 | CSS framework      | 9     |
| Cludo                                                 | Search engine      | 9     |
| Connatix                                              | Video player       | 9     |
| CookieHub                                             | Cookie consent     | 9     |
| Craft CMS                                             | CMS                | 9     |
| D3.js                                                 | JS library         | 9     |
| Dynamic Yield                                         | A/B testing        | 9     |
| FastClick                                             | JS library         | 9     |
| Finsweet Attributes                                   | UI widget          | 9     |
| Genesys Cloud                                         | Customer support   | 9     |
| GitHub Pages                                          | Hosting platform   | 9     |
| GLightbox                                             | UI widget          | 9     |
| Google Code Prettify                                  | JS library         | 9     |
| GrowthBook                                            | A/B testing        | 9     |
| hotkeys-js                                            | JS library         | 9     |
| InsurAds                                              | Ads & tags         | 9     |
| Intentsify                                            | Analytics          | 9     |
| Invoca                                                | Analytics          | 9     |
| iZooto                                                | Email & push       | 9     |
| Joomla                                                | CMS                | 9     |
| JSEncrypt                                             | JS library         | 9     |
| MapLibre GL                                           | Maps               | 9     |
| Membrana Media                                        | Ads & tags         | 9     |
| pako                                                  | JS library         | 9     |
| PayPal                                                | Payments           | 9     |
| Rellax                                                | JS library         | 9     |
| Remix Icon                                            | Icon set           | 9     |
| Search & Filter                                       | WordPress plugin   | 9     |
| Sift                                                  | Bot protection     | 9     |
| Simpli.fi                                             | Ads & tags         | 9     |
| Sirdata                                               | Cookie consent     | 9     |
| Skai                                                  | Ads & tags         | 9     |
| Slider Revolution                                     | WordPress plugin   | 9     |
| Stay22                                                | Ads & tags         | 9     |
| Storylane                                             | Product tours      | 9     |
| TranslatePress                                        | WordPress plugin   | 9     |
| Unify                                                 | Analytics          | 9     |
| UnoCSS                                                | CSS framework      | 9     |
| User Insight                                          | Analytics          | 9     |
| Viant                                                 | Ads & tags         | 9     |
| Vibe                                                  | Ads & tags         | 9     |
| Zepto                                                 | JS library         | 9     |
| ADMAN                                                 | Ads & tags         | 8     |
| AdOpt                                                 | Cookie consent     | 8     |
| AdRecover                                             | Ads & tags         | 8     |
| AdRiver                                               | Ads & tags         | 8     |
| AnyMind                                               | Ads & tags         | 8     |
| AppLovin                                              | Ads & tags         | 8     |
| Autosize                                              | JS library         | 8     |
| Bazaarvoice                                           | Reviews            | 8     |
| CaliberMind                                           | Analytics          | 8     |
| Capacitor                                             | App framework      | 8     |
| CDNFonts                                              | Font service       | 8     |
| Decibel                                               | Analytics          | 8     |
| Equativ                                               | Ads & tags         | 8     |
| FouAnalytics                                          | Ads & tags         | 8     |
| Glassbox                                              | Analytics          | 8     |
| Headroom.js                                           | UI widget          | 8     |
| ipify                                                 | Analytics          | 8     |
| Jentis                                                | Analytics          | 8     |
| JsBarcode                                             | JS library         | 8     |
| Klaro                                                 | Cookie consent     | 8     |
| Lead Forensics                                        | Analytics          | 8     |
| Lupon Media                                           | Ads & tags         | 8     |
| MaxMind GeoIP                                         | Analytics          | 8     |
| MoEngage                                              | Email & push       | 8     |
| Mux                                                   | Video player       | 8     |
| Nextdoor Ads                                          | Ads & tags         | 8     |
| Phusion Passenger                                     | Web server         | 8     |
| Plone                                                 | CMS                | 8     |
| Primis                                                | Ads & tags         | 8     |
| ProfitWell                                            | Analytics          | 8     |
| Radix Icons                                           | Icon set           | 8     |
| Riskified                                             | Bot protection     | 8     |
| SEOmatic                                              | CMS                | 8     |
| Smaato                                                | Ads & tags         | 8     |
| Statuspage                                            | Monitoring         | 8     |
| TanStack Query                                        | JS library         | 8     |
| Tapad                                                 | Ads & tags         | 8     |
| Tiny Slider                                           | UI widget          | 8     |
| Typed.js                                              | JS library         | 8     |
| Unleash                                               | A/B testing        | 8     |
| Upscore                                               | Analytics          | 8     |
| Varioqub                                              | A/B testing        | 8     |
| Wemass                                                | Ads & tags         | 8     |
| Zope                                                  | Server framework   | 8     |
| Ada                                                   | Customer support   | 7     |
| Admicro                                               | Ads & tags         | 7     |
| AppDynamics                                           | Monitoring         | 7     |
| Awesomplete                                           | UI widget          | 7     |
| Bitrix                                                | CMS                | 7     |
| browser-update.org                                    | JS library         | 7     |
| CleverPush                                            | Email & push       | 7     |
| Coralogix                                             | Monitoring         | 7     |
| Dailymotion                                           | Video player       | 7     |
| DatoCMS                                               | CMS                | 7     |
| DebugBear                                             | Monitoring         | 7     |
| Dropzone                                              | JS library         | 7     |
| Easy Digital Downloads                                | WordPress plugin   | 7     |
| Embla Carousel                                        | UI widget          | 7     |
| Factors.ai                                            | Analytics          | 7     |
| Fides                                                 | Cookie consent     | 7     |
| GeneratePress                                         | WordPress theme    | 7     |
| Genesis                                               | WordPress theme    | 7     |
| Gladly                                                | Customer support   | 7     |
| Glider.js                                             | UI widget          | 7     |
| i-mobile                                              | Ads & tags         | 7     |
| Inertia.js                                            | App framework      | 7     |
| Instant.page                                          | JS library         | 7     |
| ipapi                                                 | Backend            | 7     |
| Kestrel                                               | Web server         | 7     |
| KickFire                                              | Ads & tags         | 7     |
| Knotch                                                | Analytics          | 7     |
| Magnolia                                              | CMS                | 7     |
| Medietall                                             | Analytics          | 7     |
| Metadata.io                                           | Ads & tags         | 7     |
| Mindbox                                               | Analytics          | 7     |
| Opti Digital                                          | Ads & tags         | 7     |
| Orange Click Media                                    | Ads & tags         | 7     |
| Ouibounce                                             | UI widget          | 7     |
| Packery                                               | JS library         | 7     |
| PathFactory                                           | Analytics          | 7     |
| Performax                                             | Ads & tags         | 7     |
| Publift                                               | Ads & tags         | 7     |
| PulsePoint                                            | Ads & tags         | 7     |
| Pusher                                                | Backend            | 7     |
| PushPushGo                                            | Email & push       | 7     |
| Quill                                                 | Code editor        | 7     |
| Rambler Top-100                                       | Analytics          | 7     |
| RD Station                                            | Analytics          | 7     |
| Request Metrics                                       | Monitoring         | 7     |
| Securiti                                              | Cookie consent     | 7     |
| Sequel                                                | Video player       | 7     |
| Setupad                                               | Ads & tags         | 7     |
| Silktide                                              | Analytics          | 7     |
| Singular                                              | Analytics          | 7     |
| Storyblok                                             | CMS                | 7     |
| ThreatMetrix                                          | Bot protection     | 7     |
| TradingView Widgets                                   | UI widget          | 7     |
| UsableNet                                             | Accessibility      | 7     |
| Viously                                               | Ads & tags         | 7     |
| Adform                                                | Ads & tags         | 6     |
| Adrenalead                                            | Email & push       | 6     |
| Axeptio                                               | Cookie consent     | 6     |
| Beaver Builder                                        | WordPress plugin   | 6     |
| Bitmovin                                              | Video player       | 6     |
| BotD                                                  | Bot protection     | 6     |
| BuySellAds                                            | Ads & tags         | 6     |
| Calendly                                              | Forms & scheduling | 6     |
| CNZZ                                                  | Analytics          | 6     |
| CountUp.js                                            | JS library         | 6     |
| Digiteka                                              | Video player       | 6     |
| Emarsys                                               | Email & push       | 6     |
| European Unified ID                                   | Ads & tags         | 6     |
| Evolok                                                | Paywall            | 6     |
| F5 Distributed Cloud                                  | Bot protection     | 6     |
| FastCMP                                               | Cookie consent     | 6     |
| Font Face Observer                                    | JS library         | 6     |
| Freshchat                                             | Customer support   | 6     |
| GDPR Cookie Compliance                                | Cookie consent     | 6     |
| GoDaddy                                               | Hosting platform   | 6     |
| Google Optimize                                       | A/B testing        | 6     |
| Gravitec                                              | Email & push       | 6     |
| Hello Bar                                             | Forms & scheduling | 6     |
| Help Scout                                            | Customer support   | 6     |
| Intent IQ                                             | Ads & tags         | 6     |
| Jetboost                                              | UI widget          | 6     |
| JSZip                                                 | JS library         | 6     |
| Keen-Slider                                           | UI widget          | 6     |
| Likr                                                  | Email & push       | 6     |
| Luxon                                                 | JS library         | 6     |
| MediaWiki                                             | CMS                | 6     |
| MerlinCDN                                             | CDN                | 6     |
| MGID                                                  | Ads & tags         | 6     |
| Movable Ink                                           | Email & push       | 6     |
| NiceScroll                                            | UI widget          | 6     |
| NitroPack                                             | CDN                | 6     |
| Number Flow                                           | UI widget          | 6     |
| Nunjucks                                              | JS library         | 6     |
| Onetag                                                | Ads & tags         | 6     |
| Optimizely CMS                                        | CMS                | 6     |
| Payload                                               | CMS                | 6     |
| Pikaday                                               | UI widget          | 6     |
| Plesk                                                 | Hosting platform   | 6     |
| ProseMirror                                           | Code editor        | 6     |
| React Three Fiber                                     | JS library         | 6     |
| ReadSpeaker                                           | Accessibility      | 6     |
| Rust                                                  | Language           | 6     |
| Shiki                                                 | JS library         | 6     |
| Sitefinity                                            | CMS                | 6     |
| Smush                                                 | WordPress plugin   | 6     |
| Speed Kit                                             | CDN                | 6     |
| Sprig                                                 | Analytics          | 6     |
| Squarespace                                           | Website builder    | 6     |
| Stop User Enumeration                                 | WordPress plugin   | 6     |
| StorifyMe                                             | UI widget          | 6     |
| The Events Calendar                                   | WordPress plugin   | 6     |
| Typography.com                                        | Font service       | 6     |
| Unbounce                                              | Forms & scheduling | 6     |
| Usabilla                                              | Forms & scheduling | 6     |
| WeChat JS-SDK                                         | JS library         | 6     |
| WooCommerce                                           | E-commerce         | 6     |
| Yjs                                                   | JS library         | 6     |
| A8.net                                                | Ads & tags         | 5     |
| Acquia Web Governance                                 | Analytics          | 5     |
| AD EBiS                                               | Analytics          | 5     |
| Aditude                                               | Ads & tags         | 5     |
| AdPushup                                              | Ads & tags         | 5     |
| Astra                                                 | WordPress theme    | 5     |
| Azion                                                 | CDN                | 5     |
| Basis                                                 | Ads & tags         | 5     |
| Batch                                                 | Email & push       | 5     |
| Better Auth                                           | Authentication     | 5     |
| BlockAdBlock                                          | JS library         | 5     |
| Bricks                                                | WordPress theme    | 5     |
| Carbon                                                | Component library  | 5     |
| Cleave.js                                             | JS library         | 5     |
| Clerk                                                 | Authentication     | 5     |
| Clicky                                                | Analytics          | 5     |
| Conditional Fields for Contact Form 7                 | WordPress plugin   | 5     |
| Constructor                                           | Search engine      | 5     |
| CookieFirst                                           | Cookie consent     | 5     |
| dash.js                                               | Video player       | 5     |
| Download Monitor                                      | WordPress plugin   | 5     |
| Elfsight                                              | UI widget          | 5     |
| Embedly                                               | UI widget          | 5     |
| etracker                                              | Analytics          | 5     |
| F5 WAF for BIG-IP                                     | Bot protection     | 5     |
| FullContact                                           | Ads & tags         | 5     |
| Gainsight PX                                          | Product tours      | 5     |
| GeoJS                                                 | Backend            | 5     |
| Getsitecontrol                                        | Forms & scheduling | 5     |
| Gunicorn                                              | Web server         | 5     |
| html2canvas                                           | JS library         | 5     |
| Hubvisor                                              | Ads & tags         | 5     |
| Judge.me                                              | Reviews            | 5     |
| Kakao SDK for JavaScript                              | UI widget          | 5     |
| Knockout.js                                           | UI framework       | 5     |
| LogRocket                                             | Analytics          | 5     |
| Lunio                                                 | Ads & tags         | 5     |
| Mautic                                                | Analytics          | 5     |
| Media.net                                             | Ads & tags         | 5     |
| Mile                                                  | Ads & tags         | 5     |
| Navattic                                              | Product tours      | 5     |
| Oracle Infinity                                       | Analytics          | 5     |
| Pace                                                  | UI widget          | 5     |
| particles.js                                          | JS library         | 5     |
| PDF.js                                                | JS library         | 5     |
| Premium Addons for Elementor                          | WordPress plugin   | 5     |
| Project Agora                                         | Ads & tags         | 5     |
| Ptengine                                              | Analytics          | 5     |
| Queue-it                                              | E-commerce         | 5     |
| Radware Bot Manager                                   | Bot protection     | 5     |
| RB2B                                                  | Analytics          | 5     |
| Remix                                                 | App framework      | 5     |
| Roxot                                                 | Ads & tags         | 5     |
| SharePoint                                            | CMS                | 5     |
| simpleParallax.js                                     | JS library         | 5     |
| single-spa                                            | JS library         | 5     |
| SJCL                                                  | JS library         | 5     |
| skrollr                                               | JS library         | 5     |
| Snigel                                                | Ads & tags         | 5     |
| SortableJS                                            | JS library         | 5     |
| Sucuri                                                | CDN                | 5     |
| SVG Support                                           | WordPress plugin   | 5     |
| Tencent Cloud RUM                                     | Monitoring         | 5     |
| Tilda                                                 | Website builder    | 5     |
| Tiptap                                                | Code editor        | 5     |
| Tocbot                                                | UI widget          | 5     |
| Typesense                                             | Search engine      | 5     |
| Untitled UI design kit                                | Component library  | 5     |
| Userled                                               | Analytics          | 5     |
| Usersnap                                              | Monitoring         | 5     |
| Varify                                                | A/B testing        | 5     |
| WebMarkupMin                                          | Server framework   | 5     |
| WP Armour                                             | WordPress plugin   | 5     |
| WPForms                                               | WordPress plugin   | 5     |
| Wysistat                                              | Analytics          | 5     |
| XRegExp                                               | JS library         | 5     |
| Yotpo                                                 | Reviews            | 5     |
| Zag.js                                                | Component library  | 5     |
| Zephr                                                 | Paywall            | 5     |
| Zoho PageSense                                        | A/B testing        | 5     |
| a3 Lazy Load                                          | WordPress plugin   | 4     |
| Adapex                                                | Ads & tags         | 4     |
| Add to Calendar Button                                | UI widget          | 4     |
| AdFit                                                 | Ads & tags         | 4     |
| Adnuntius                                             | Ads & tags         | 4     |
| Advanced Ads                                          | WordPress plugin   | 4     |
| AffiliateWP                                           | WordPress plugin   | 4     |
| amCharts                                              | JS library         | 4     |
| Angie                                                 | Web server         | 4     |
| Aniview                                               | Ads & tags         | 4     |
| Auth0                                                 | Authentication     | 4     |
| Bloomreach                                            | Analytics          | 4     |
| Bloomreach Discovery                                  | Search engine      | 4     |
| Brevo                                                 | Email & push       | 4     |
| Carousel Slider Block for Gutenberg                   | WordPress plugin   | 4     |
| Cash                                                  | JS library         | 4     |
| Ceph                                                  | Hosting platform   | 4     |
| Chatbase                                              | Customer support   | 4     |
| Clickio                                               | Ads & tags         | 4     |
| Cloudflare Stream                                     | Video player       | 4     |
| Connexity                                             | Ads & tags         | 4     |
| Consent Pro                                           | Cookie consent     | 4     |
| CookieChimp                                           | Cookie consent     | 4     |
| daisyUI                                               | Component library  | 4     |
| DataLife Engine                                       | CMS                | 4     |
| Dianomi                                               | Ads & tags         | 4     |
| DigiCert Seal                                         | Reviews            | 4     |
| ElementsKit                                           | WordPress plugin   | 4     |
| EWWW Image Optimizer                                  | WordPress plugin   | 4     |
| EX.CO                                                 | Ads & tags         | 4     |
| First-id                                              | Ads & tags         | 4     |
| Flowbite                                              | Component library  | 4     |
| Flowbox                                               | Reviews            | 4     |
| GeeTest                                               | Bot protection     | 4     |
| GliaStudios                                           | Video player       | 4     |
| GlobalSign Seal                                       | Reviews            | 4     |
| GMO SSP                                               | Ads & tags         | 4     |
| GP Premium                                            | WordPress plugin   | 4     |
| Greenhouse                                            | Hiring             | 4     |
| Howl                                                  | Ads & tags         | 4     |
| Hugeicons                                             | Icon set           | 4     |
| iAdvize                                               | Customer support   | 4     |
| Iterate                                               | Forms & scheduling | 4     |
| JetMenu                                               | WordPress plugin   | 4     |
| JSPM                                                  | CDN                | 4     |
| Kadence Blocks                                        | WordPress plugin   | 4     |
| Kaltura                                               | Video player       | 4     |
| Kentico                                               | CMS                | 4     |
| Keycloak                                              | Authentication     | 4     |
| Klarna                                                | Payments           | 4     |
| Klaviyo Reviews                                       | Reviews            | 4     |
| Kobalte                                               | Component library  | 4     |
| Konva                                                 | JS library         | 4     |
| LeanData                                              | Forms & scheduling | 4     |
| lightGallery                                          | UI widget          | 4     |
| LiteSpeed Cache                                       | WordPress plugin   | 4     |
| Macromill                                             | Analytics          | 4     |
| MARS FLAG                                             | Search engine      | 4     |
| Media Chrome                                          | Video player       | 4     |
| MediaMath                                             | Ads & tags         | 4     |
| Menu Icons                                            | WordPress plugin   | 4     |
| Microsoft Entra ID                                    | Authentication     | 4     |
| Miso                                                  | Search engine      | 4     |
| Monetate                                              | A/B testing        | 4     |
| Myra                                                  | Bot protection     | 4     |
| Netmera                                               | Email & push       | 4     |
| Northbeam                                             | Analytics          | 4     |
| noUiSlider                                            | UI widget          | 4     |
| Numeral.js                                            | JS library         | 4     |
| OpenNext                                              | Build tool         | 4     |
| OptiMonk                                              | Forms & scheduling | 4     |
| Pagely                                                | Hosting platform   | 4     |
| Pendo                                                 | Analytics          | 4     |
| Popup Maker                                           | WordPress plugin   | 4     |
| Promptwatch                                           | Analytics          | 4     |
| QR Creator                                            | JS library         | 4     |
| Quintype                                              | CMS                | 4     |
| ReachDeck                                             | Accessibility      | 4     |
| Recurly                                               | Payments           | 4     |
| Rockerbox                                             | Ads & tags         | 4     |
| Salient                                               | WordPress theme    | 4     |
| SearchGov                                             | Search engine      | 4     |
| SearchWP                                              | WordPress plugin   | 4     |
| Servicepipe                                           | Bot protection     | 4     |
| Shariff                                               | UI widget          | 4     |
| Snitcher                                              | Analytics          | 4     |
| SoundCloud Widget                                     | UI widget          | 4     |
| Tally                                                 | Forms & scheduling | 4     |
| Terminalfour                                          | CMS                | 4     |
| TermsFeed                                             | Cookie consent     | 4     |
| ThumbmarkJS                                           | Bot protection     | 4     |
| TrackJS                                               | Monitoring         | 4     |
| TruValidate                                           | Bot protection     | 4     |
| Ultimate Addons for Elementor                         | WordPress plugin   | 4     |
| UniConsent                                            | Cookie consent     | 4     |
| UX Feedback                                           | Forms & scheduling | 4     |
| Velocity.js                                           | JS library         | 4     |
| Venmo                                                 | Payments           | 4     |
| Verint                                                | Customer support   | 4     |
| Veritonic                                             | Ads & tags         | 4     |
| Warmly                                                | Analytics          | 4     |
| Wayvia                                                | E-commerce         | 4     |
| WonderPush                                            | Email & push       | 4     |
| Wordfence                                             | WordPress plugin   | 4     |
| WP Popular Posts                                      | WordPress plugin   | 4     |
| Yext                                                  | Search engine      | 4     |
| Zoho SalesIQ                                          | Customer support   | 4     |
| 1mind                                                 | Customer support   | 3     |
| Ace                                                   | Code editor        | 3     |
| Acoustic                                              | Email & push       | 3     |
| AddSearch                                             | Search engine      | 3     |
| ADKAORA                                               | Ads & tags         | 3     |
| Adobe Advertising                                     | Ads & tags         | 3     |
| adstir                                                | Ads & tags         | 3     |
| Affirm                                                | Payments           | 3     |
| Airbridge                                             | Analytics          | 3     |
| Akismet                                               | WordPress plugin   | 3     |
| Albacross                                             | Analytics          | 3     |
| Alibaba Cloud OSS                                     | Hosting platform   | 3     |
| Amazon Connect                                        | Customer support   | 3     |
| AMP                                                   | App framework      | 3     |
| Apache APISIX                                         | Web server         | 3     |
| Apache ECharts                                        | JS library         | 3     |
| Appcues                                               | Product tours      | 3     |
| ArcGIS Maps SDK for JavaScript                        | Maps               | 3     |
| Asset CleanUp                                         | WordPress plugin   | 3     |
| Astra Pro                                             | WordPress plugin   | 3     |
| Audiohook                                             | Analytics          | 3     |
| Avada                                                 | WordPress theme    | 3     |
| beehiiv                                               | Email & push       | 3     |
| Better Stack                                          | Monitoring         | 3     |
| Bhashini                                              | Translation        | 3     |
| Cap                                                   | Bot protection     | 3     |
| Carrot quest                                          | Customer support   | 3     |
| CF7 Apps                                              | WordPress plugin   | 3     |
| Chargebee                                             | Payments           | 3     |
| Choices.js                                            | JS library         | 3     |
| CKEditor                                              | Code editor        | 3     |
| CodeMirror                                            | Code editor        | 3     |
| Concert                                               | Ads & tags         | 3     |
| Contensis                                             | CMS                | 3     |
| Cookie Compliance                                     | Cookie consent     | 3     |
| Cookie Information                                    | Cookie consent     | 3     |
| Cookie Reports                                        | Cookie consent     | 3     |
| Crisp                                                 | Customer support   | 3     |
| Curator                                               | UI widget          | 3     |
| DearFlip                                              | WordPress plugin   | 3     |
| DigitalOcean Spaces                                   | Hosting platform   | 3     |
| Django                                                | Server framework   | 3     |
| DMCA.com                                              | Bot protection     | 3     |
| dnd kit                                               | JS library         | 3     |
| Dynamic Conditions                                    | WordPress plugin   | 3     |
| Dynamic Visibility for Elementor                      | WordPress plugin   | 3     |
| Enlighter                                             | WordPress plugin   | 3     |
| EXIF.js                                               | JS library         | 3     |
| Exit Bee                                              | Ads & tags         | 3     |
| Extend                                                | E-commerce         | 3     |
| Feathr                                                | Analytics          | 3     |
| Feroot                                                | Bot protection     | 3     |
| FirstPromoter                                         | Ads & tags         | 3     |
| Flockler                                              | UI widget          | 3     |
| Flowplayer                                            | Video player       | 3     |
| fraud0                                                | Ads & tags         | 3     |
| glomex                                                | Video player       | 3     |
| Gravito                                               | Cookie consent     | 3     |
| HappyAddons                                           | WordPress plugin   | 3     |
| Highlighting Code Block                               | WordPress plugin   | 3     |
| Hybrid                                                | Ads & tags         | 3     |
| Index Exchange                                        | Ads & tags         | 3     |
| Infogram                                              | UI widget          | 3     |
| iPerceptions                                          | Forms & scheduling | 3     |
| JetEngine                                             | WordPress plugin   | 3     |
| jwt-decode                                            | JS library         | 3     |
| Kapa.ai                                               | Customer support   | 3     |
| KARAKURI                                              | Customer support   | 3     |
| KARTE                                                 | Analytics          | 3     |
| lemlist                                               | Analytics          | 3     |
| Litepicker                                            | UI widget          | 3     |
| Localize                                              | Translation        | 3     |
| Lucky Orange                                          | Analytics          | 3     |
| Magento                                               | E-commerce         | 3     |
| mark.js                                               | JS library         | 3     |
| Mather                                                | Analytics          | 3     |
| Media Tradecraft                                      | Ads & tags         | 3     |
| mediarithmics                                         | Ads & tags         | 3     |
| Menu Image                                            | WordPress plugin   | 3     |
| MetaSlider                                            | WordPress plugin   | 3     |
| Mieruca Heatmap                                       | Analytics          | 3     |
| Minute.ly                                             | Video player       | 3     |
| Moloco                                                | Ads & tags         | 3     |
| Mutiny                                                | A/B testing        | 3     |
| NAINS AFFILIATE                                       | Ads & tags         | 3     |
| Nelio A/B Testing                                     | WordPress plugin   | 3     |
| Nitro                                                 | Ads & tags         | 3     |
| Noibu                                                 | Monitoring         | 3     |
| Octadesk                                              | Customer support   | 3     |
| OpenWeb                                               | Comments           | 3     |
| optAd360                                              | Ads & tags         | 3     |
| Oracle Fusion Middleware                              | Web server         | 3     |
| Paddle                                                | Payments           | 3     |
| Pagefind                                              | Search engine      | 3     |
| Panzoom                                               | JS library         | 3     |
| Parsley                                               | JS library         | 3     |
| Partnerize                                            | Ads & tags         | 3     |
| Partytown                                             | JS library         | 3     |
| Perfmatters                                           | WordPress plugin   | 3     |
| Pocus                                                 | Analytics          | 3     |
| Poptin                                                | Forms & scheduling | 3     |
| Popupsmart                                            | Forms & scheduling | 3     |
| Post Views Counter                                    | WordPress plugin   | 3     |
| PrimeNG                                               | Component library  | 3     |
| Privacy Tools                                         | Cookie consent     | 3     |
| Recharts                                              | JS library         | 3     |
| Recurly Engage                                        | Forms & scheduling | 3     |
| Reka UI                                               | Component library  | 3     |
| Relyance AI                                           | Cookie consent     | 3     |
| Resonate                                              | Ads & tags         | 3     |
| RevSure                                               | Analytics          | 3     |
| Roistat                                               | Analytics          | 3     |
| RunCloud                                              | Hosting platform   | 3     |
| Sales Marker                                          | Analytics          | 3     |
| Salient Core                                          | WordPress plugin   | 3     |
| Sassy Social Share                                    | WordPress plugin   | 3     |
| ScrollReveal                                          | JS library         | 3     |
| SearchStax                                            | Search engine      | 3     |
| Seel                                                  | E-commerce         | 3     |
| Sentry for WordPress                                  | WordPress plugin   | 3     |
| ShortPixel                                            | CDN                | 3     |
| Sierra                                                | Customer support   | 3     |
| Simple Analytics                                      | Analytics          | 3     |
| SiteGround Speed Optimizer                            | WordPress plugin   | 3     |
| Sleeknote                                             | Forms & scheduling | 3     |
| Sly                                                   | UI widget          | 3     |
| Smart Slider 3                                        | WordPress plugin   | 3     |
| Smash Balloon                                         | WordPress plugin   | 3     |
| Snap.svg                                              | JS library         | 3     |
| Sojern                                                | Ads & tags         | 3     |
| Sonner                                                | UI widget          | 3     |
| Spara                                                 | Customer support   | 3     |
| Spectra                                               | WordPress plugin   | 3     |
| Stape                                                 | Ads & tags         | 3     |
| Statcounter                                           | Analytics          | 3     |
| Supabase                                              | Backend            | 3     |
| SuperNext                                             | Video player       | 3     |
| tarteaucitron.js                                      | Cookie consent     | 3     |
| Tawk.to                                               | Customer support   | 3     |
| TAXEL                                                 | Ads & tags         | 3     |
| TinyMCE                                               | Code editor        | 3     |
| Tocca.js                                              | JS library         | 3     |
| Tradedoubler                                          | Ads & tags         | 3     |
| transitions.dev                                       | UI widget          | 3     |
| Trendemon                                             | Analytics          | 3     |
| Twenty Twenty-Five                                    | WordPress theme    | 3     |
| Typeform                                              | Forms & scheduling | 3     |
| UberMenu                                              | WordPress plugin   | 3     |
| UIkit                                                 | CSS framework      | 3     |
| UserReport                                            | Analytics          | 3     |
| UserZoom                                              | Analytics          | 3     |
| VDO.AI                                                | Ads & tags         | 3     |
| Vike                                                  | App framework      | 3     |
| VK Ads                                                | Ads & tags         | 3     |
| Vuetify                                               | Component library  | 3     |
| Web Analytics Italia                                  | Analytics          | 3     |
| Weborama                                              | Ads & tags         | 3     |
| WebToffee GDPR Cookie Consent                         | WordPress plugin   | 3     |
| Webtrends Optimize                                    | A/B testing        | 3     |
| WP Consent API                                        | WordPress plugin   | 3     |
| WPConsent                                             | WordPress plugin   | 3     |
| wpDataTables                                          | WordPress plugin   | 3     |
| Yieldlove                                             | Ads & tags         | 3     |
| Zalo                                                  | Customer support   | 3     |
| Zemanta                                               | Ads & tags         | 3     |
| zeotap                                                | Ads & tags         | 3     |
| ACCESSTRADE                                           | Ads & tags         | 2     |
| accounting.js                                         | JS library         | 2     |
| Adhese                                                | Ads & tags         | 2     |
| ADITION                                               | Ads & tags         | 2     |
| AdMetricsPro                                          | Ads & tags         | 2     |
| Adtriba                                               | Ads & tags         | 2     |
| Adyen                                                 | Payments           | 2     |
| Affinity                                              | Ads & tags         | 2     |
| Afterpay                                              | Payments           | 2     |
| Alibaba Cloud CAPTCHA                                 | Bot protection     | 2     |
| Allyable                                              | Accessibility      | 2     |
| AM LottiePlayer                                       | WordPress plugin   | 2     |
| Amazon CloudWatch RUM                                 | Monitoring         | 2     |
| AMoAd                                                 | Ads & tags         | 2     |
| Animate It!                                           | WordPress plugin   | 2     |
| Apache Wicket                                         | Server framework   | 2     |
| AppConsent                                            | Cookie consent     | 2     |
| Appier                                                | Email & push       | 2     |
| Apple Podcasts Embed                                  | UI widget          | 2     |
| Arcade                                                | Product tours      | 2     |
| Ariakit                                               | Component library  | 2     |
| b→dash                                                | Analytics          | 2     |
| Bambuser                                              | E-commerce         | 2     |
| Barba.js                                              | JS library         | 2     |
| BBB Seal                                              | Reviews            | 2     |
| Beusable                                              | Analytics          | 2     |
| Billy Grace                                           | Analytics          | 2     |
| BitNinja                                              | Bot protection     | 2     |
| Blackbaud                                             | Payments           | 2     |
| Blackfire                                             | Monitoring         | 2     |
| Blitz                                                 | CMS                | 2     |
| Blocksy                                               | WordPress theme    | 2     |
| Bluecore                                              | Analytics          | 2     |
| Botfaqtor                                             | Bot protection     | 2     |
| Breeze                                                | WordPress plugin   | 2     |
| BugHerd                                               | Monitoring         | 2     |
| Caast                                                 | Video player       | 2     |
| CallRail                                              | Analytics          | 2     |
| Capture Higher Ed                                     | Analytics          | 2     |
| ChatPlus                                              | Customer support   | 2     |
| Chatwoot                                              | Customer support   | 2     |
| Click to Chat                                         | WordPress plugin   | 2     |
| Cobrowse                                              | Customer support   | 2     |
| Conductrics                                           | A/B testing        | 2     |
| ConfigCat                                             | A/B testing        | 2     |
| Creatable                                             | E-commerce         | 2     |
| D·engage                                              | Email & push       | 2     |
| DeeperDive                                            | Search engine      | 2     |
| Disqus                                                | Comments           | 2     |
| Docusaurus                                            | Site generator     | 2     |
| Dynamics 365 Marketing                                | Analytics          | 2     |
| Efilli                                                | Cookie consent     | 2     |
| EmbedPress                                            | WordPress plugin   | 2     |
| Enfold                                                | WordPress theme    | 2     |
| Eskimi                                                | Ads & tags         | 2     |
| esm.sh                                                | CDN                | 2     |
| Evidon                                                | Cookie consent     | 2     |
| Ezoic                                                 | Ads & tags         | 2     |
| favico.js                                             | JS library         | 2     |
| Firelight Lightbox                                    | WordPress plugin   | 2     |
| Flagsmith                                             | A/B testing        | 2     |
| FlexSearch                                            | JS library         | 2     |
| Flip-Pay                                              | Paywall            | 2     |
| Flipdesk                                              | Customer support   | 2     |
| Flocktory                                             | Ads & tags         | 2     |
| Flourish                                              | UI widget          | 2     |
| FlowPaper                                             | WordPress plugin   | 2     |
| Fly.io                                                | Hosting platform   | 2     |
| Formidable Forms                                      | WordPress plugin   | 2     |
| Formstack                                             | Forms & scheduling | 2     |
| Forsta Digital Feedback                               | Forms & scheduling | 2     |
| FullCalendar                                          | UI widget          | 2     |
| Fuse.js                                               | JS library         | 2     |
| GeotargetingWP                                        | WordPress plugin   | 2     |
| Ghost                                                 | CMS                | 2     |
| Granian                                               | Web server         | 2     |
| Granify                                               | A/B testing        | 2     |
| Hand Talk                                             | Accessibility      | 2     |
| HeroUI                                                | Component library  | 2     |
| Higher Logic Thrive Marketing                         | Email & push       | 2     |
| Hogan.js                                              | JS library         | 2     |
| Hubbub                                                | WordPress plugin   | 2     |
| Hydrogen                                              | App framework      | 2     |
| Iconoir                                               | Icon set           | 2     |
| iframemanager                                         | Cookie consent     | 2     |
| Infinity                                              | Analytics          | 2     |
| Inspectlet                                            | Analytics          | 2     |
| Instafeed                                             | UI widget          | 2     |
| Instana                                               | Monitoring         | 2     |
| Intelligems                                           | A/B testing        | 2     |
| InvestingChannel                                      | Ads & tags         | 2     |
| IPMeta                                                | Analytics          | 2     |
| jBox                                                  | UI widget          | 2     |
| Jekyll                                                | Site generator     | 2     |
| Jetpack                                               | WordPress plugin   | 2     |
| JetSearch                                             | WordPress plugin   | 2     |
| JetTabs                                               | WordPress plugin   | 2     |
| JivoChat                                              | Customer support   | 2     |
| Jixie                                                 | Ads & tags         | 2     |
| Jotform                                               | Forms & scheduling | 2     |
| Juicer                                                | UI widget          | 2     |
| Just Detect Adblock                                   | JS library         | 2     |
| Kadence                                               | WordPress theme    | 2     |
| Koala                                                 | Analytics          | 2     |
| Kochava                                               | Analytics          | 2     |
| Kount                                                 | Bot protection     | 2     |
| Kueez                                                 | Ads & tags         | 2     |
| Labrador CMS                                          | CMS                | 2     |
| Lagoon                                                | Hosting platform   | 2     |
| LayerSlider                                           | WordPress plugin   | 2     |
| Layui                                                 | Component library  | 2     |
| Leadsy                                                | Analytics          | 2     |
| LearnDash                                             | WordPress plugin   | 2     |
| Lexical                                               | Code editor        | 2     |
| Lineicons                                             | Icon set           | 2     |
| Link Whisper                                          | WordPress plugin   | 2     |
| ListenLoop                                            | Analytics          | 2     |
| LOGLY                                                 | Ads & tags         | 2     |
| Lordicon                                              | Icon set           | 2     |
| Lytics                                                | Analytics          | 2     |
| MadKudu                                               | Analytics          | 2     |
| MailerLite                                            | Email & push       | 2     |
| Mantine                                               | Component library  | 2     |
| Mantis                                                | Ads & tags         | 2     |
| Mapy.com                                              | Maps               | 2     |
| MC4WP                                                 | WordPress plugin   | 2     |
| Mediavine                                             | Ads & tags         | 2     |
| Meilisearch                                           | Search engine      | 2     |
| Meta pixel for WordPress                              | WordPress plugin   | 2     |
| Metricool                                             | Analytics          | 2     |
| Mida                                                  | A/B testing        | 2     |
| Milestone Schema Manager                              | Analytics          | 2     |
| Mobon                                                 | Ads & tags         | 2     |
| MonetizationOS                                        | Paywall            | 2     |
| MooTools                                              | JS library         | 2     |
| Movable Ink Da Vinci                                  | Email & push       | 2     |
| MyFonts                                               | Font service       | 2     |
| Naive UI                                              | Component library  | 2     |
| Netigate Digital                                      | Forms & scheduling | 2     |
| NiCE CXone                                            | Customer support   | 2     |
| Nuance Digital Engagement Platform                    | Customer support   | 2     |
| Okta                                                  | Authentication     | 2     |
| Onclusive                                             | Analytics          | 2     |
| OpenCms                                               | CMS                | 2     |
| Opta                                                  | UI widget          | 2     |
| Optibase                                              | A/B testing        | 2     |
| Page Builder by SiteOrigin                            | WordPress plugin   | 2     |
| PartnerBoost                                          | Ads & tags         | 2     |
| PDF Poster                                            | WordPress plugin   | 2     |
| PerfOps                                               | Monitoring         | 2     |
| Petite-Vue                                            | UI framework       | 2     |
| Pinterest Widgets                                     | UI widget          | 2     |
| PixiJS                                                | JS library         | 2     |
| Polylang                                              | WordPress plugin   | 2     |
| Poool                                                 | Paywall            | 2     |
| popIn                                                 | Ads & tags         | 2     |
| Popups for Divi                                       | WordPress plugin   | 2     |
| PowerPack for Elementor                               | WordPress plugin   | 2     |
| Profile Builder                                       | WordPress plugin   | 2     |
| ProfilePress                                          | WordPress plugin   | 2     |
| Propensity                                            | Analytics          | 2     |
| Prototype                                             | JS library         | 2     |
| PushAlert                                             | Email & push       | 2     |
| PushEngage                                            | Email & push       | 2     |
| Pym.js                                                | JS library         | 2     |
| Qortex                                                | Ads & tags         | 2     |
| Qualaroo                                              | Forms & scheduling | 2     |
| Quasar                                                | Component library  | 2     |
| Railway                                               | Hosting platform   | 2     |
| RawGit                                                | CDN                | 2     |
| Read the Docs                                         | Hosting platform   | 2     |
| Redux Framework                                       | WordPress plugin   | 2     |
| Render                                                | Hosting platform   | 2     |
| Reo.Dev                                               | Analytics          | 2     |
| Responsive Lightbox                                   | WordPress plugin   | 2     |
| Retargetly                                            | Ads & tags         | 2     |
| Rhymix                                                | CMS                | 2     |
| Rithum                                                | E-commerce         | 2     |
| Royal Addons for Elementor                            | WordPress plugin   | 2     |
| Rybená                                                | Accessibility      | 2     |
| Safe Report Comments                                  | WordPress plugin   | 2     |
| Safe SVG                                              | WordPress plugin   | 2     |
| SaleCycle                                             | Forms & scheduling | 2     |
| screenfull                                            | JS library         | 2     |
| script.aculo.us                                       | JS library         | 2     |
| Sea.js                                                | JS library         | 2     |
| Seedtag                                               | Ads & tags         | 2     |
| Shaka Player                                          | Video player       | 2     |
| ShinyStat                                             | Analytics          | 2     |
| ShopMy                                                | Ads & tags         | 2     |
| Siema                                                 | UI widget          | 2     |
| Simple Banner                                         | WordPress plugin   | 2     |
| Simple CAPTCHA with Cloudflare Turnstile              | WordPress plugin   | 2     |
| Site Search 360                                       | Search engine      | 2     |
| Site24x7                                              | Monitoring         | 2     |
| SiteOrigin Corp                                       | WordPress theme    | 2     |
| SiteOrigin Widgets Bundle                             | WordPress plugin   | 2     |
| Slideout.js                                           | UI widget          | 2     |
| SockJS                                                | JS library         | 2     |
| SparkLoop                                             | Email & push       | 2     |
| Splitting                                             | JS library         | 2     |
| Spreaker                                              | UI widget          | 2     |
| Statamic                                              | CMS                | 2     |
| Storyteller                                           | Video player       | 2     |
| Subscribers                                           | Email & push       | 2     |
| Supership                                             | Ads & tags         | 2     |
| Tailwind Plus                                         | Component library  | 2     |
| Talkdesk                                              | Customer support   | 2     |
| Telegram Widgets                                      | UI widget          | 2     |
| Tidio                                                 | Customer support   | 2     |
| Toastify JS                                           | UI widget          | 2     |
| Tobii                                                 | UI widget          | 2     |
| Toolset                                               | WordPress plugin   | 2     |
| TopoJSON                                              | JS library         | 2     |
| TotalSurvey                                           | WordPress plugin   | 2     |
| Travel Audience                                       | Ads & tags         | 2     |
| Trusted Shops                                         | Reviews            | 2     |
| Trustindex                                            | Reviews            | 2     |
| Ultimate Blocks                                       | WordPress plugin   | 2     |
| Unlimited Elements for Elementor                      | WordPress plugin   | 2     |
| Userback                                              | Monitoring         | 2     |
| Userflow                                              | Product tours      | 2     |
| UserVoice                                             | Customer support   | 2     |
| uSonar                                                | Analytics          | 2     |
| Visual Composer Website Builder                       | WordPress plugin   | 2     |
| VitePress                                             | Site generator     | 2     |
| WebEngage                                             | Email & push       | 2     |
| Widget Options                                        | WordPress plugin   | 2     |
| Wisepops                                              | Forms & scheduling | 2     |
| WooCommerce Subscriptions                             | WordPress plugin   | 2     |
| WordLift                                              | Analytics          | 2     |
| WordPress.com                                         | Hosting platform   | 2     |
| WP Fastest Cache                                      | WordPress plugin   | 2     |
| WP Media Folder                                       | WordPress plugin   | 2     |
| WP Popups                                             | WordPress plugin   | 2     |
| WP RSS Aggregator                                     | WordPress plugin   | 2     |
| WP Search with Algolia                                | WordPress plugin   | 2     |
| WP-Polls                                              | WordPress plugin   | 2     |
| WPFront Scroll Top                                    | WordPress plugin   | 2     |
| wz_tooltip                                            | UI widget          | 2     |
| Yellow.ai                                             | Customer support   | 2     |
| Yett                                                  | Cookie consent     | 2     |
| Zoho Forms                                            | Forms & scheduling | 2     |
| Zox News                                              | WordPress theme    | 2     |
| Adcash                                                | Ads & tags         | 1     |
| Adsterra                                              | Ads & tags         | 1     |
| Affiliatly                                            | Ads & tags         | 1     |
| Aimtell                                               | Email & push       | 1     |
| Airbrake                                              | Monitoring         | 1     |
| Akka HTTP                                             | Web server         | 1     |
| Ally                                                  | Accessibility      | 1     |
| Amazon Pay                                            | Payments           | 1     |
| Anubis                                                | Bot protection     | 1     |
| AnyTrack                                              | Ads & tags         | 1     |
| Ashby                                                 | Hiring             | 1     |
| Basin                                                 | Forms & scheduling | 1     |
| Blogger                                               | CMS                | 1     |
| Bootstrap Blocks                                      | WordPress plugin   | 1     |
| Borlabs Cookie                                        | Cookie consent     | 1     |
| Braintree                                             | Payments           | 1     |
| Bunny Stream                                          | Video player       | 1     |
| Categories Images                                     | WordPress plugin   | 1     |
| CDN77                                                 | CDN                | 1     |
| CHEQ                                                  | Bot protection     | 1     |
| CivicPlus                                             | CMS                | 1     |
| CleanTalk                                             | WordPress plugin   | 1     |
| Content Views                                         | WordPress plugin   | 1     |
| Coral                                                 | Comments           | 1     |
| coss ui                                               | Component library  | 1     |
| Crowdin                                               | Translation        | 1     |
| Curalate                                              | Reviews            | 1     |
| CyberPanel                                            | Hosting platform   | 1     |
| Date Range Picker                                     | UI widget          | 1     |
| Decagon                                               | Customer support   | 1     |
| Dialogflow Messenger                                  | Customer support   | 1     |
| Divi Carousel Lite                                    | WordPress plugin   | 1     |
| DocAccess                                             | Accessibility      | 1     |
| Drag and Drop Multiple File Upload for Contact Form 7 | WordPress plugin   | 1     |
| Drift                                                 | Customer support   | 1     |
| Edlio                                                 | CMS                | 1     |
| Eleventy                                              | Site generator     | 1     |
| Elm                                                   | App framework      | 1     |
| Engageware                                            | Customer support   | 1     |
| Eventbrite                                            | Forms & scheduling | 1     |
| Feedify                                               | Email & push       | 1     |
| FlyingPress                                           | WordPress plugin   | 1     |
| focus-trap                                            | JS library         | 1     |
| Fontshare                                             | Font service       | 1     |
| FOSJsRoutingBundle                                    | JS library         | 1     |
| Front Chat                                            | Customer support   | 1     |
| GA Connector                                          | Ads & tags         | 1     |
| Global-e                                              | E-commerce         | 1     |
| Google Analytics for WooCommerce                      | WordPress plugin   | 1     |
| govDelivery                                           | Email & push       | 1     |
| Guideflow                                             | Product tours      | 1     |
| HandL UTM Grabber                                     | WordPress plugin   | 1     |
| Helix Ultimate                                        | CMS                | 1     |
| HERE Maps                                             | Maps               | 1     |
| Honeybadger                                           | Monitoring         | 1     |
| Ibexa                                                 | CMS                | 1     |
| IDB-Keyval                                            | JS library         | 1     |
| Inkeep                                                | Customer support   | 1     |
| InstantClick                                          | JS library         | 1     |
| Instaread                                             | Video player       | 1     |
| Jannah                                                | WordPress theme    | 1     |
| JetSmartFilters                                       | WordPress plugin   | 1     |
| Joinchat                                              | WordPress plugin   | 1     |
| Jssor Slider                                          | UI widget          | 1     |
| Loox                                                  | Reviews            | 1     |
| Loqate                                                | E-commerce         | 1     |
| MANGO OFFICE                                          | Analytics          | 1     |
| Mapbox                                                | Maps               | 1     |
| MinMaxify                                             | E-commerce         | 1     |
| Mintlify                                              | Website builder    | 1     |
| Minty                                                 | E-commerce         | 1     |
| Mithril                                               | UI framework       | 1     |
| Nette                                                 | Server framework   | 1     |
| Neve                                                  | WordPress theme    | 1     |
| NeverBounce                                           | Email & push       | 1     |
| Olark                                                 | Customer support   | 1     |
| Open Props                                            | CSS framework      | 1     |
| Open Web Analytics                                    | Analytics          | 1     |
| OpenReplay                                            | Monitoring         | 1     |
| Orama                                                 | Search engine      | 1     |
| Page scroll to id                                     | WordPress plugin   | 1     |
| PageFly                                               | Website builder    | 1     |
| Pirsch                                                | Analytics          | 1     |
| Plethora Tabs + Accordions                            | WordPress plugin   | 1     |
| Polymer                                               | JS library         | 1     |
| POWR                                                  | Forms & scheduling | 1     |
| Preline                                               | Component library  | 1     |
| PrimeReact                                            | Component library  | 1     |
| Privy                                                 | Authentication     | 1     |
| protobuf.js                                           | JS library         | 1     |
| PublishPress Taxonomies                               | WordPress plugin   | 1     |
| Qwik                                                  | App framework      | 1     |
| Rate My Post                                          | WordPress plugin   | 1     |
| Raygun                                                | Monitoring         | 1     |
| Razorpay                                              | Payments           | 1     |
| Recharge                                              | Payments           | 1     |
| Redo                                                  | E-commerce         | 1     |
| Remodal                                               | UI widget          | 1     |
| REVIEWS.io                                            | Reviews            | 1     |
| ShareASale                                            | Ads & tags         | 1     |
| Shiprocket Promise                                    | E-commerce         | 1     |
| Shopify Forms                                         | Forms & scheduling | 1     |
| Signifyd                                              | Bot protection     | 1     |
| Silverstripe                                          | CMS                | 1     |
| Simon AI                                              | Analytics          | 1     |
| Simple Lightbox                                       | WordPress plugin   | 1     |
| Skeepers                                              | Reviews            | 1     |
| Skullet                                               | UI widget          | 1     |
| Sovrn                                                 | Ads & tags         | 1     |
| Sphinx                                                | Site generator     | 1     |
| StackBlitz                                            | Code editor        | 1     |
| STOQ                                                  | E-commerce         | 1     |
| Strapi                                                | CMS                | 1     |
| Stytch                                                | Authentication     | 1     |
| tagDiv Composer                                       | WordPress plugin   | 1     |
| Tapcart                                               | E-commerce         | 1     |
| Tapfiliate                                            | Ads & tags         | 1     |
| The Hotels Network                                    | E-commerce         | 1     |
| The Moneytizer                                        | Ads & tags         | 1     |
| Tipped                                                | UI widget          | 1     |
| Tom Select                                            | UI widget          | 1     |
| Transifex                                             | Translation        | 1     |
| TransUnion TruAudience                                | Ads & tags         | 1     |
| tRPC                                                  | JS library         | 1     |
| TrueVault                                             | Cookie consent     | 1     |
| Trustmary                                             | Reviews            | 1     |
| UI SDK                                                | Component library  | 1     |
| UIS                                                   | Analytics          | 1     |
| Umbraco                                               | CMS                | 1     |
| UserGems                                              | Analytics          | 1     |
| VanillaMasker                                         | JS library         | 1     |
| Vaul                                                  | UI widget          | 1     |
| vBulletin                                             | CMS                | 1     |
| visx                                                  | JS library         | 1     |
| W3 Total Cache                                        | WordPress plugin   | 1     |
| WalkMe                                                | Product tours      | 1     |
| Web Awesome                                           | Component library  | 1     |
| whos.amung.us                                         | Analytics          | 1     |
| WooCommerce PayPal Payments                           | WordPress plugin   | 1     |
| WP Accessibility                                      | WordPress plugin   | 1     |
| WP Statistics                                         | Analytics          | 1     |
| WP Video Popup                                        | WordPress plugin   | 1     |
| WP-Optimize                                           | WordPress plugin   | 1     |
| Wyllo                                                 | Bot protection     | 1     |
| Xajax                                                 | JS library         | 1     |
| XenForo                                               | CMS                | 1     |
| Yotpo Loyalty                                         | E-commerce         | 1     |
