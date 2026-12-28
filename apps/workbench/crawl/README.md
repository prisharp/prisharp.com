# Crawl

How many of the sites in [`sites.json`](sites.json), the top 10000 of Tranco list [N2V3W](https://tranco-list.eu/list/N2V3W), show each technology, and below, how many of a sample of smaller sites from the same list. Written by `pnpm crawl --report` from the pages `pnpm crawl` saved; see [`scripts/crawl.mjs`](../scripts/crawl.mjs).

5712 of 10000 addresses showed a page of their own, and led to 5274 different sites. Each site is counted once. One that answered with an error or a block page is left out, and many of the top addresses are servers with no page, such as CDNs and APIs. Only counts are written here. [`pages.json`](pages.json) has the numbers prisharp.com's technology pages draw, with up to 10 example sites for a technology, and `pnpm crawl --report <id>` lists the saved sites that show one, with the evidence.

- [Top sites](#top-sites)
- [Smaller sites](#smaller-sites)

## Smaller sites

1000 sites in [`sample.json`](sample.json), drawn at random from ranks 100,001 to 1,000,000 of the same list by `pnpm crawl --draw`, with seed 14. 628 of 1000 saved addresses showed a page of their own, and led to 628 different sites.

Measured before the run, on its first 20 sites: 85 seconds with 8 sites at a time, and 0.84 MB saved a site, so about 71 minutes and 0.84 GB for all 1000. The run took 85 minutes and saved 670 MB.

512 of 1114 technologies show on none of them.

| Technology                       | Category           | Sites |
| -------------------------------- | ------------------ | ----- |
| Google Tag Manager               | Ads & tags         | 333   |
| Google Analytics                 | Analytics          | 319   |
| Google Fonts                     | Font service       | 316   |
| Cloudflare                       | Hosting platform   | 312   |
| jQuery                           | JS library         | 305   |
| core-js                          | JS library         | 234   |
| Cloudflare Web Analytics         | Analytics          | 178   |
| Font Awesome                     | Icon set           | 177   |
| Bootstrap                        | CSS framework      | 166   |
| WordPress                        | CMS                | 144   |
| React                            | UI framework       | 143   |
| Facebook Pixel                   | Ads & tags         | 123   |
| jsDelivr                         | CDN                | 119   |
| Swiper                           | UI widget          | 107   |
| Google Ads                       | Ads & tags         | 97    |
| Nginx                            | Web server         | 96    |
| jQuery UI                        | UI widget          | 94    |
| Webpack                          | Build tool         | 91    |
| jQuery Migrate                   | JS library         | 87    |
| Tailwind                         | CSS framework      | 79    |
| Slick                            | UI widget          | 76    |
| Yoast SEO                        | WordPress plugin   | 71    |
| cdnjs                            | CDN                | 62    |
| Apache HTTP Server               | Web server         | 60    |
| Microsoft Advertising            | Ads & tags         | 56    |
| Vue                              | UI framework       | 53    |
| PHP                              | Language           | 52    |
| Sentry                           | Monitoring         | 49    |
| Vite                             | Build tool         | 47    |
| Microsoft Clarity                | Analytics          | 45    |
| Modernizr                        | JS library         | 44    |
| reCAPTCHA                        | Bot protection     | 44    |
| Next.js                          | App framework      | 43    |
| Day.js                           | JS library         | 40    |
| Google AdSense                   | Ads & tags         | 38    |
| Owl Carousel                     | UI widget          | 34    |
| Elementor                        | WordPress plugin   | 31    |
| Goober                           | CSS-in-JS          | 31    |
| Google Hosted Libraries          | CDN                | 31    |
| LazySizes                        | JS library         | 31    |
| Preact                           | UI framework       | 30    |
| Twemoji                          | JS library         | 30    |
| Amazon CloudFront                | CDN                | 28    |
| Amazon Web Services              | Hosting platform   | 28    |
| HubSpot Analytics                | Analytics          | 28    |
| js-cookie                        | JS library         | 28    |
| LinkedIn Insight Tag             | Ads & tags         | 28    |
| Next.js App Router               | App framework      | 28    |
| Shopify                          | E-commerce         | 27    |
| Site Kit by Google               | WordPress plugin   | 27    |
| Turbopack                        | Build tool         | 27    |
| Contact Form 7                   | WordPress plugin   | 26    |
| Funding Choices                  | Cookie consent     | 26    |
| GSAP                             | JS library         | 26    |
| Rank Math                        | WordPress plugin   | 26    |
| Lucide                           | Icon set           | 25    |
| Popper                           | JS library         | 25    |
| YouTube                          | Video player       | 25    |
| HubSpot Forms                    | Forms & scheduling | 24    |
| Moment.js                        | JS library         | 24    |
| Radix UI                         | Component library  | 23    |
| Shop Pay                         | Payments           | 23    |
| Waypoints                        | JS library         | 23    |
| LiteSpeed                        | Web server         | 22    |
| Underscore.js                    | JS library         | 21    |
| Google Publisher Tag             | Ads & tags         | 20    |
| Isotope                          | UI widget          | 20    |
| Plesk                            | Hosting platform   | 20    |
| TikTok Pixel                     | Ads & tags         | 20    |
| Adobe Fonts                      | Font service       | 19    |
| Klaviyo                          | Email & push       | 19    |
| Matomo                           | Analytics          | 19    |
| unpkg                            | CDN                | 19    |
| WP Engine                        | Hosting platform   | 19    |
| Animate.css                      | CSS framework      | 18    |
| Cookiebot                        | Cookie consent     | 18    |
| FancyBox                         | UI widget          | 18    |
| Lit                              | UI framework       | 18    |
| Sign in with Google              | Authentication     | 18    |
| ASP.NET                          | Server framework   | 17    |
| Elementor Pro                    | WordPress plugin   | 17    |
| Facebook SDK for JavaScript      | UI widget          | 17    |
| OneTrust                         | Cookie consent     | 17    |
| Apple Pay                        | Payments           | 16    |
| PayPal                           | Payments           | 16    |
| PhotoSwipe                       | UI widget          | 16    |
| OpenAI Ads                       | Ads & tags         | 15    |
| Rolldown                         | Build tool         | 15    |
| Select2                          | UI widget          | 15    |
| Yandex Metrica                   | Analytics          | 15    |
| Campaign Manager 360             | Ads & tags         | 14    |
| Cloudflare Turnstile             | Bot protection     | 14    |
| Fontsource                       | Font service       | 14    |
| HubSpot Cookie Banner            | Cookie consent     | 14    |
| Motion                           | JS library         | 14    |
| Vimeo                            | Video player       | 14    |
| AOS                              | JS library         | 13    |
| Material Icons                   | Icon set           | 13    |
| RxJS                             | JS library         | 13    |
| Vercel                           | Hosting platform   | 13    |
| Alpine.js                        | UI framework       | 12    |
| CookieYes                        | Cookie consent     | 12    |
| Hotjar                           | Analytics          | 12    |
| HubSpot Chat                     | Customer support   | 12    |
| Klaviyo Reviews                  | Reviews            | 12    |
| Splide                           | UI widget          | 12    |
| vanilla-lazyload                 | JS library         | 12    |
| WooCommerce                      | E-commerce         | 12    |
| Zod                              | JS library         | 12    |
| Criteo                           | Ads & tags         | 11    |
| DOMPurify                        | JS library         | 11    |
| HubSpot Ads                      | Ads & tags         | 11    |
| Judge.me                         | Reviews            | 11    |
| Lodash                           | JS library         | 11    |
| Masonry                          | UI widget          | 11    |
| Nuxt                             | App framework      | 11    |
| WPBakery                         | WordPress plugin   | 11    |
| Amazon S3                        | Hosting platform   | 10    |
| Autoptimize                      | WordPress plugin   | 10    |
| Drupal                           | CMS                | 10    |
| Emotion                          | CSS-in-JS          | 10    |
| Envoy                            | Web server         | 10    |
| Flickity                         | UI widget          | 10    |
| Hostinger                        | Hosting platform   | 10    |
| IIS                              | Web server         | 10    |
| Ionicons                         | Icon set           | 10    |
| React Router                     | App framework      | 10    |
| RequireJS                        | JS library         | 10    |
| styled-components                | CSS-in-JS          | 10    |
| Astro                            | App framework      | 9     |
| Cloudflare Rocket Loader         | JS library         | 9     |
| Fastly                           | CDN                | 9     |
| Google Maps                      | Maps               | 9     |
| GTM4WP                           | WordPress plugin   | 9     |
| GTranslate                       | Translation        | 9     |
| Slider Revolution                | WordPress plugin   | 9     |
| Svelte                           | UI framework       | 9     |
| Webflow                          | Website builder    | 9     |
| WPML                             | WordPress plugin   | 9     |
| X for Websites                   | UI widget          | 9     |
| All in One SEO                   | WordPress plugin   | 8     |
| Axios                            | JS library         | 8     |
| Capacitor                        | App framework      | 8     |
| Flatpickr                        | JS library         | 8     |
| Google Cloud                     | Hosting platform   | 8     |
| ID5                              | Ads & tags         | 8     |
| OneSignal                        | Email & push       | 8     |
| PostHog                          | Analytics          | 8     |
| Reddit Pixel                     | Ads & tags         | 8     |
| VWO                              | A/B testing        | 8     |
| WP Rocket                        | WordPress plugin   | 8     |
| Caddy                            | Web server         | 7     |
| Express                          | Server framework   | 7     |
| Intercom                         | Customer support   | 7     |
| LiveIntent                       | Ads & tags         | 7     |
| Max Mega Menu                    | WordPress plugin   | 7     |
| MediaElement.js                  | Video player       | 7     |
| Pinterest Tag                    | Ads & tags         | 7     |
| Prebid.js                        | Ads & tags         | 7     |
| RTB House                        | Ads & tags         | 7     |
| ZoomInfo                         | Analytics          | 7     |
| Anime.js                         | JS library         | 6     |
| Backbone.js                      | UI framework       | 6     |
| Base UI                          | Component library  | 6     |
| Bitrix                           | CMS                | 6     |
| Cookie-Script                    | Cookie consent     | 6     |
| Gravity Forms                    | WordPress plugin   | 6     |
| Hulk Form Builder                | Forms & scheduling | 6     |
| Lightbox                         | UI widget          | 6     |
| LiveChat                         | Customer support   | 6     |
| OpenResty                        | Web server         | 6     |
| Picturefill                      | JS library         | 6     |
| QRCode.js                        | JS library         | 6     |
| shadcn/ui                        | Component library  | 6     |
| Solid                            | UI framework       | 6     |
| sprintf.js                       | JS library         | 6     |
| SweetAlert2                      | JS library         | 6     |
| Tealium                          | Ads & tags         | 6     |
| Usercentrics                     | Cookie consent     | 6     |
| web-vitals                       | JS library         | 6     |
| X Pixel                          | Ads & tags         | 6     |
| Yahoo! JAPAN Ads                 | Ads & tags         | 6     |
| AddToAny                         | UI widget          | 5     |
| Ahrefs Web Analytics             | Analytics          | 5     |
| Amazon Ads                       | Ads & tags         | 5     |
| Bootstrap Icons                  | Icon set           | 5     |
| Complianz                        | Cookie consent     | 5     |
| Crazy Egg                        | Analytics          | 5     |
| Firebase                         | Backend            | 5     |
| Google API Client                | JS library         | 5     |
| HubSpot CMS                      | CMS                | 5     |
| iubenda                          | Cookie consent     | 5     |
| js-xss                           | JS library         | 5     |
| Kinsta                           | Hosting platform   | 5     |
| Lenis                            | JS library         | 5     |
| LiteSpeed Cache                  | WordPress plugin   | 5     |
| Mailchimp                        | Email & push       | 5     |
| Micromodal.js                    | JS library         | 5     |
| Mousetrap                        | JS library         | 5     |
| OpenX                            | Ads & tags         | 5     |
| Phosphor Icons                   | Icon set           | 5     |
| Pingdom RUM                      | Monitoring         | 5     |
| Popup Maker                      | WordPress plugin   | 5     |
| PrestaShop                       | E-commerce         | 5     |
| Ruby on Rails                    | Server framework   | 5     |
| Segment                          | Analytics          | 5     |
| Siteimprove Analytics            | Analytics          | 5     |
| TanStack Router                  | JS library         | 5     |
| The Events Calendar              | WordPress plugin   | 5     |
| Tiny Slider                      | UI widget          | 5     |
| UserWay                          | Accessibility      | 5     |
| AB Tasty                         | A/B testing        | 4     |
| Advanced Ads                     | WordPress plugin   | 4     |
| Amplitude                        | Analytics          | 4     |
| Awin                             | Ads & tags         | 4     |
| Baidu Tongji                     | Analytics          | 4     |
| Borlabs Cookie                   | Cookie consent     | 4     |
| Bunny CDN                        | CDN                | 4     |
| Calendly                         | Forms & scheduling | 4     |
| Comscore                         | Analytics          | 4     |
| Datadog                          | Monitoring         | 4     |
| DataTables                       | UI widget          | 4     |
| DDoS-Guard                       | CDN                | 4     |
| FileSaver.js                     | JS library         | 4     |
| Google Interactive Media Ads     | Ads & tags         | 4     |
| Hammer.js                        | JS library         | 4     |
| Kadence Blocks                   | WordPress plugin   | 4     |
| Kobalte                          | Component library  | 4     |
| lightGallery                     | UI widget          | 4     |
| loadCSS                          | JS library         | 4     |
| Lottie                           | JS library         | 4     |
| Material Symbols                 | Icon set           | 4     |
| MonsterInsights                  | WordPress plugin   | 4     |
| MUI                              | Component library  | 4     |
| Programmable Search Engine       | Search engine      | 4     |
| React Aria                       | Component library  | 4     |
| Sitecore                         | CMS                | 4     |
| Snap Pixel                       | Ads & tags         | 4     |
| StackAdapt                       | Ads & tags         | 4     |
| Stimulus                         | UI framework       | 4     |
| Storyblok                        | CMS                | 4     |
| TablePress                       | WordPress plugin   | 4     |
| Taboola                          | Ads & tags         | 4     |
| Three.js                         | JS library         | 4     |
| TranslatePress                   | WordPress plugin   | 4     |
| Trustpilot                       | Reviews            | 4     |
| Varnish                          | Web server         | 4     |
| Venmo                            | Payments           | 4     |
| W3 Total Cache                   | WordPress plugin   | 4     |
| Xandr                            | Ads & tags         | 4     |
| Zendesk                          | Customer support   | 4     |
| accessiBe                        | Accessibility      | 3     |
| Adobe Launch                     | Ads & tags         | 3     |
| Ally                             | Accessibility      | 3     |
| Angular                          | UI framework       | 3     |
| Apollo Client                    | JS library         | 3     |
| Apollo.io                        | Analytics          | 3     |
| Application Insights             | Monitoring         | 3     |
| Auth.js                          | Authentication     | 3     |
| Avada Builder                    | WordPress plugin   | 3     |
| Azure Front Door                 | CDN                | 3     |
| Bazaarvoice                      | Reviews            | 3     |
| Brevo                            | Email & push       | 3     |
| ClickCease                       | Bot protection     | 3     |
| Clicky                           | Analytics          | 3     |
| Cloudflare Zaraz                 | Ads & tags         | 3     |
| Commanders Act                   | Ads & tags         | 3     |
| Consentmanager                   | Cookie consent     | 3     |
| Contentsquare                    | Analytics          | 3     |
| Convert                          | A/B testing        | 3     |
| CryptoJS                         | JS library         | 3     |
| detectIncognito                  | JS library         | 3     |
| Didomi                           | Cookie consent     | 3     |
| Divi                             | WordPress plugin   | 3     |
| Embla Carousel                   | UI widget          | 3     |
| Equativ                          | Ads & tags         | 3     |
| ExoClick                         | Ads & tags         | 3     |
| FlyingPress                      | WordPress plugin   | 3     |
| FormatJS                         | JS library         | 3     |
| Foundation                       | CSS framework      | 3     |
| Framer                           | Website builder    | 3     |
| Gatsby                           | App framework      | 3     |
| Getsitecontrol                   | Forms & scheduling | 3     |
| GLightbox                        | UI widget          | 3     |
| Google for WooCommerce           | WordPress plugin   | 3     |
| GP Premium                       | WordPress plugin   | 3     |
| Grafana Faro                     | Monitoring         | 3     |
| Headless UI                      | Component library  | 3     |
| Heroku                           | Hosting platform   | 3     |
| IMask                            | JS library         | 3     |
| InMobi Choice                    | Cookie consent     | 3     |
| Instafeed                        | UI widget          | 3     |
| Instagram Embed                  | UI widget          | 3     |
| Jetpack                          | WordPress plugin   | 3     |
| JW Player                        | Video player       | 3     |
| Knockout.js                      | UI framework       | 3     |
| Laravel                          | Server framework   | 3     |
| Leadfeeder                       | Analytics          | 3     |
| Leaflet                          | Maps               | 3     |
| LINE Tag                         | Ads & tags         | 3     |
| LiveInternet                     | Analytics          | 3     |
| Livewire                         | Server framework   | 3     |
| Lotame                           | Ads & tags         | 3     |
| Magento                          | E-commerce         | 3     |
| Menu Image                       | WordPress plugin   | 3     |
| Netlify                          | Hosting platform   | 3     |
| New Relic                        | Monitoring         | 3     |
| Number Flow                      | UI widget          | 3     |
| Optable                          | Ads & tags         | 3     |
| Parcel                           | Build tool         | 3     |
| Plausible                        | Analytics          | 3     |
| Plyr                             | Video player       | 3     |
| Polyfill.io                      | JS library         | 3     |
| Searchanise                      | Search engine      | 3     |
| ShareThis                        | UI widget          | 3     |
| ShopMy                           | Ads & tags         | 3     |
| Simpli.fi                        | Ads & tags         | 3     |
| Smash Balloon                    | WordPress plugin   | 3     |
| Snowplow                         | Analytics          | 3     |
| Stencil                          | UI framework       | 3     |
| STOQ                             | E-commerce         | 3     |
| Stripe                           | Payments           | 3     |
| TanStack Start                   | App framework      | 3     |
| Termly                           | Cookie consent     | 3     |
| TYPO3                            | CMS                | 3     |
| Umami                            | Analytics          | 3     |
| Vercel Analytics                 | Analytics          | 3     |
| WP Armour                        | WordPress plugin   | 3     |
| WP Statistics                    | Analytics          | 3     |
| Yandex Advertising Network       | Ads & tags         | 3     |
| Adagio                           | Ads & tags         | 2     |
| Adobe Analytics                  | Analytics          | 2     |
| Adobe Experience Manager         | CMS                | 2     |
| Adobe Target                     | A/B testing        | 2     |
| AdRiver                          | Ads & tags         | 2     |
| AdRoll                           | Ads & tags         | 2     |
| AdSense for Search               | Ads & tags         | 2     |
| Affirm                           | Payments           | 2     |
| Akamai                           | CDN                | 2     |
| Akismet                          | WordPress plugin   | 2     |
| AngularJS                        | UI framework       | 2     |
| Ant Design                       | Component library  | 2     |
| AppsFlyer                        | Analytics          | 2     |
| Attentive                        | Email & push       | 2     |
| Axeptio                          | Cookie consent     | 2     |
| BigCommerce                      | E-commerce         | 2     |
| Blockify                         | Bot protection     | 2     |
| Blogger                          | CMS                | 2     |
| Bloomreach                       | Analytics          | 2     |
| Boomerang                        | Monitoring         | 2     |
| Bugsnag                          | Monitoring         | 2     |
| Bulma                            | CSS framework      | 2     |
| Burst Statistics                 | Analytics          | 2     |
| CDNFonts                         | Font service       | 2     |
| Chart.js                         | JS library         | 2     |
| Chartbeat                        | Analytics          | 2     |
| Cloudinary                       | CDN                | 2     |
| Contentful                       | CMS                | 2     |
| Cookie Compliance                | Cookie consent     | 2     |
| Cookie Information               | Cookie consent     | 2     |
| Download Monitor                 | WordPress plugin   | 2     |
| Dropzone                         | JS library         | 2     |
| Dynatrace                        | Monitoring         | 2     |
| Element Plus                     | Component library  | 2     |
| ElementsKit                      | WordPress plugin   | 2     |
| Elevar                           | Ads & tags         | 2     |
| Essential Addons for Elementor   | WordPress plugin   | 2     |
| Ezoic                            | Ads & tags         | 2     |
| FullStory                        | Analytics          | 2     |
| G2                               | Ads & tags         | 2     |
| GN Publisher                     | WordPress plugin   | 2     |
| GoDaddy                          | Hosting platform   | 2     |
| Gorgias                          | Customer support   | 2     |
| i18next                          | JS library         | 2     |
| Image Watermark                  | WordPress plugin   | 2     |
| InStockNotify                    | E-commerce         | 2     |
| Intelligems                      | A/B testing        | 2     |
| Joomla                           | CMS                | 2     |
| js-sha256                        | JS library         | 2     |
| Kbite                            | E-commerce         | 2     |
| Mediavine                        | Ads & tags         | 2     |
| MetaSlider                       | WordPress plugin   | 2     |
| Microsoft Advertising UET plugin | WordPress plugin   | 2     |
| Mouseflow                        | Analytics          | 2     |
| Mustache.js                      | JS library         | 2     |
| Naver Analytics                  | Analytics          | 2     |
| Okendo                           | Reviews            | 2     |
| OptinMonster                     | Forms & scheduling | 2     |
| Oxygen                           | WordPress plugin   | 2     |
| Page Builder by SiteOrigin       | WordPress plugin   | 2     |
| Page Links To                    | WordPress plugin   | 2     |
| Page scroll to id                | WordPress plugin   | 2     |
| PageFly                          | Website builder    | 2     |
| Pinterest Widgets                | UI widget          | 2     |
| Powerful Contact Form Builder    | Forms & scheduling | 2     |
| QuadMenu                         | WordPress plugin   | 2     |
| Quantcast                        | Analytics          | 2     |
| Raptive                          | Ads & tags         | 2     |
| RD Station                       | Analytics          | 2     |
| Redo                             | E-commerce         | 2     |
| Refersion                        | Ads & tags         | 2     |
| Responsive Lightbox              | WordPress plugin   | 2     |
| REVIEWS.io                       | Reviews            | 2     |
| Revive Adserver                  | Ads & tags         | 2     |
| Roxot                            | Ads & tags         | 2     |
| Royal Addons for Elementor       | WordPress plugin   | 2     |
| Salesforce Marketing Cloud       | Analytics          | 2     |
| Sanity                           | CMS                | 2     |
| ScrollMagic                      | JS library         | 2     |
| Search & Filter                  | WordPress plugin   | 2     |
| Shopify Forms                    | Forms & scheduling | 2     |
| Slate                            | Analytics          | 2     |
| SmartNews Ads                    | Ads & tags         | 2     |
| Smartsupp                        | Customer support   | 2     |
| Smile.io                         | E-commerce         | 2     |
| Statsig                          | A/B testing        | 2     |
| SvelteKit                        | App framework      | 2     |
| Tabler Icons                     | Icon set           | 2     |
| tagDiv Composer                  | WordPress plugin   | 2     |
| Tawk.to                          | Customer support   | 2     |
| Tippy.js                         | JS library         | 2     |
| Tolstoy                          | Video player       | 2     |
| TrafficStars                     | Ads & tags         | 2     |
| Turbo                            | UI framework       | 2     |
| UAParser.js                      | JS library         | 2     |
| Ultimate Addons for Elementor    | WordPress plugin   | 2     |
| Umbraco                          | CMS                | 2     |
| Video.js                         | Video player       | 2     |
| Visually                         | A/B testing        | 2     |
| Whatmore                         | E-commerce         | 2     |
| WP Fastest Cache                 | WordPress plugin   | 2     |
| WP Popular Posts                 | WordPress plugin   | 2     |
| WP Responsive Recent Post Slider | WordPress plugin   | 2     |
| WP Show Posts                    | WordPress plugin   | 2     |
| WP-Optimize                      | WordPress plugin   | 2     |
| WP-PageNavi                      | WordPress plugin   | 2     |
| WPFront Scroll Top               | WordPress plugin   | 2     |
| Yotpo                            | Reviews            | 2     |
| Zoho SalesIQ                     | Customer support   | 2     |
| 6sense                           | Analytics          | 1     |
| A8.net                           | Ads & tags         | 1     |
| ActiveCampaign                   | Email & push       | 1     |
| Ad Lightning                     | Ads & tags         | 1     |
| Ada                              | Customer support   | 1     |
| Adjust                           | Analytics          | 1     |
| ADMAN                            | Ads & tags         | 1     |
| Admiral                          | Ads & tags         | 1     |
| Adscore                          | Ads & tags         | 1     |
| Akamai mPulse                    | Monitoring         | 1     |
| Algolia Insights                 | Analytics          | 1     |
| AMP                              | App framework      | 1     |
| Angie                            | Web server         | 1     |
| Apache ECharts                   | JS library         | 1     |
| AppLovin                         | Ads & tags         | 1     |
| Appwrite                         | Backend            | 1     |
| Assertive Yield                  | Ads & tags         | 1     |
| Audigent                         | Ads & tags         | 1     |
| AudioEye                         | Accessibility      | 1     |
| Awesomplete                      | UI widget          | 1     |
| Bitmovin                         | Video player       | 1     |
| Bizible                          | Analytics          | 1     |
| Braze                            | Email & push       | 1     |
| Breeze                           | WordPress plugin   | 1     |
| browser-update.org               | JS library         | 1     |
| Chakra UI                        | Component library  | 1     |
| Chatwoot                         | Customer support   | 1     |
| Choices.js                       | JS library         | 1     |
| CivicPlus                        | CMS                | 1     |
| CleanTalk                        | WordPress plugin   | 1     |
| Clickagy                         | Ads & tags         | 1     |
| cmdk                             | UI widget          | 1     |
| CNZZ                             | Analytics          | 1     |
| CodeMirror                       | Code editor        | 1     |
| Confiant                         | Ads & tags         | 1     |
| Craft CMS                        | CMS                | 1     |
| daisyUI                          | Component library  | 1     |
| DataDome                         | Bot protection     | 1     |
| Digiteka                         | Video player       | 1     |
| Doofinder                        | Search engine      | 1     |
| DoubleVerify                     | Ads & tags         | 1     |
| Dynamic Yield                    | A/B testing        | 1     |
| Ecwid                            | E-commerce         | 1     |
| ElasticPress                     | WordPress plugin   | 1     |
| Elfsight                         | UI widget          | 1     |
| Embedly                          | UI widget          | 1     |
| Factors.ai                       | Analytics          | 1     |
| FLUX                             | Ads & tags         | 1     |
| focus-visible                    | JS library         | 1     |
| Formidable Forms                 | WordPress plugin   | 1     |
| Forter                           | Bot protection     | 1     |
| Gemius                           | Analytics          | 1     |
| Genesys Cloud                    | Customer support   | 1     |
| GitHub Pages                     | Hosting platform   | 1     |
| Global-e                         | E-commerce         | 1     |
| glomex                           | Video player       | 1     |
| Google Reader Revenue Manager    | Paywall            | 1     |
| HeroUI                           | Component library  | 1     |
| hls.js                           | JS library         | 1     |
| htmx                             | UI framework       | 1     |
| Hugo                             | Site generator     | 1     |
| HUMAN                            | Bot protection     | 1     |
| Ibexa                            | CMS                | 1     |
| Iconify                          | Icon set           | 1     |
| Iconoir                          | Icon set           | 1     |
| iframe-resizer                   | JS library         | 1     |
| impact.com                       | Ads & tags         | 1     |
| Inertia.js                       | App framework      | 1     |
| intl-tel-input                   | UI widget          | 1     |
| iSpot.tv                         | Ads & tags         | 1     |
| Jotform                          | Forms & scheduling | 1     |
| js-base64                        | JS library         | 1     |
| JSON3                            | JS library         | 1     |
| Keycloak                         | Authentication     | 1     |
| KickFire                         | Ads & tags         | 1     |
| Kilkaya                          | Analytics          | 1     |
| Kit                              | Email & push       | 1     |
| Klevu                            | Search engine      | 1     |
| LaunchDarkly                     | A/B testing        | 1     |
| Lead Forensics                   | Analytics          | 1     |
| Loox                             | Reviews            | 1     |
| Mantine                          | Component library  | 1     |
| Marked                           | JS library         | 1     |
| Marketo                          | Analytics          | 1     |
| Marketo Forms                    | Forms & scheduling | 1     |
| MathJax                          | JS library         | 1     |
| Mautic                           | Analytics          | 1     |
| Mediascope                       | Analytics          | 1     |
| MediaWiki                        | CMS                | 1     |
| Medietall                        | Analytics          | 1     |
| MGID                             | Ads & tags         | 1     |
| Mixpanel                         | Analytics          | 1     |
| MNTN                             | Ads & tags         | 1     |
| MobX                             | JS library         | 1     |
| MoEngage                         | Email & push       | 1     |
| Monotype Fonts                   | Font service       | 1     |
| Mux                              | Video player       | 1     |
| NitroPack                        | CDN                | 1     |
| Oktopost                         | Analytics          | 1     |
| optAd360                         | Ads & tags         | 1     |
| Optimizely CMS                   | CMS                | 1     |
| Osano                            | Cookie consent     | 1     |
| Paddle                           | Payments           | 1     |
| Panda CSS                        | CSS-in-JS          | 1     |
| Pantheon                         | Hosting platform   | 1     |
| Pardot                           | Analytics          | 1     |
| PartnerStack                     | Ads & tags         | 1     |
| Partytown                        | JS library         | 1     |
| Perfmatters                      | WordPress plugin   | 1     |
| Piano Analytics                  | Analytics          | 1     |
| Platform.sh                      | Hosting platform   | 1     |
| Plone                            | CMS                | 1     |
| Podscribe                        | Ads & tags         | 1     |
| Post Views Counter               | WordPress plugin   | 1     |
| Postscript                       | Email & push       | 1     |
| Prism                            | JS library         | 1     |
| Prismic                          | CMS                | 1     |
| ProfitWell                       | Analytics          | 1     |
| Pubstack                         | Ads & tags         | 1     |
| PubSubJS                         | JS library         | 1     |
| Punycode.js                      | JS library         | 1     |
| Pusher                           | Backend            | 1     |
| Qualtrics                        | Forms & scheduling | 1     |
| Radix Icons                      | Icon set           | 1     |
| Railway                          | Hosting platform   | 1     |
| Raygun                           | Monitoring         | 1     |
| Remix Icon                       | Icon set           | 1     |
| Render                           | Hosting platform   | 1     |
| Rollbar                          | Monitoring         | 1     |
| Rspack                           | Build tool         | 1     |
| Salesforce Personalization       | A/B testing        | 1     |
| SAP Customer Data Cloud          | Authentication     | 1     |
| Sign in with Apple               | Authentication     | 1     |
| SiteGround Speed Optimizer       | WordPress plugin   | 1     |
| Skimlinks                        | Ads & tags         | 1     |
| SoundCloud Widget                | UI widget          | 1     |
| Spotify Pixel                    | Ads & tags         | 1     |
| Statcounter                      | Analytics          | 1     |
| Sucuri                           | CDN                | 1     |
| Supabase                         | Backend            | 1     |
| SystemJS                         | JS library         | 1     |
| TanStack Query                   | JS library         | 1     |
| Tengine                          | Web server         | 1     |
| Top.Mail.Ru                      | Analytics          | 1     |
| Typesense                        | Search engine      | 1     |
| UIkit                            | CSS framework      | 1     |
| Unbounce                         | Forms & scheduling | 1     |
| Unified ID 2.0                   | Ads & tags         | 1     |
| User Insight                     | Analytics          | 1     |
| Varioqub                         | A/B testing        | 1     |
| vBulletin                        | CMS                | 1     |
| Viant                            | Ads & tags         | 1     |
| VK Open API                      | UI widget          | 1     |
| Vuetify                          | Component library  | 1     |
| webcomponents.js                 | JS library         | 1     |
| WebEngage                        | Email & push       | 1     |
| Weglot                           | Translation        | 1     |
| Wistia                           | Video player       | 1     |
| Wix                              | Website builder    | 1     |
| WordPress Multisite              | CMS                | 1     |
| Yahoo ConnectID                  | Ads & tags         | 1     |
| Zag.js                           | Component library  | 1     |
| Zipkin                           | Monitoring         | 1     |

## Top sites

113 of 1114 technologies show on none of them.

| Technology                        | Category           | Sites |
| --------------------------------- | ------------------ | ----- |
| Google Tag Manager                | Ads & tags         | 3238  |
| Google Analytics                  | Analytics          | 2921  |
| jQuery                            | JS library         | 2182  |
| core-js                           | JS library         | 2014  |
| Cloudflare                        | Hosting platform   | 1969  |
| React                             | UI framework       | 1761  |
| Webpack                           | Build tool         | 1423  |
| Google Fonts                      | Font service       | 1363  |
| Facebook Pixel                    | Ads & tags         | 959   |
| Nginx                             | Web server         | 937   |
| Tailwind                          | CSS framework      | 922   |
| Google Ads                        | Ads & tags         | 866   |
| Font Awesome                      | Icon set           | 840   |
| Cloudflare Web Analytics          | Analytics          | 811   |
| Amazon Web Services               | Hosting platform   | 758   |
| Microsoft Advertising             | Ads & tags         | 748   |
| Amazon CloudFront                 | CDN                | 744   |
| Next.js                           | App framework      | 742   |
| OneTrust                          | Cookie consent     | 734   |
| jsDelivr                          | CDN                | 723   |
| Swiper                            | UI widget          | 715   |
| WordPress                         | CMS                | 709   |
| Google Publisher Tag              | Ads & tags         | 693   |
| Bootstrap                         | CSS framework      | 650   |
| Sentry                            | Monitoring         | 591   |
| LinkedIn Insight Tag              | Ads & tags         | 520   |
| Preact                            | UI framework       | 519   |
| Microsoft Clarity                 | Analytics          | 514   |
| Day.js                            | JS library         | 456   |
| Vue                               | UI framework       | 436   |
| cdnjs                             | CDN                | 415   |
| Next.js App Router                | App framework      | 408   |
| jQuery UI                         | UI widget          | 405   |
| Funding Choices                   | Cookie consent     | 403   |
| Vite                              | Build tool         | 393   |
| Apache HTTP Server                | Web server         | 369   |
| jQuery Migrate                    | JS library         | 356   |
| Yoast SEO                         | WordPress plugin   | 352   |
| Criteo                            | Ads & tags         | 337   |
| Radix UI                          | Component library  | 324   |
| Prebid.js                         | Ads & tags         | 323   |
| Slick                             | UI widget          | 323   |
| Lit                               | UI framework       | 320   |
| Campaign Manager 360              | Ads & tags         | 319   |
| RxJS                              | JS library         | 319   |
| Google AdSense                    | Ads & tags         | 315   |
| Amazon Ads                        | Ads & tags         | 312   |
| reCAPTCHA                         | Bot protection     | 301   |
| Reddit Pixel                      | Ads & tags         | 299   |
| TikTok Pixel                      | Ads & tags         | 294   |
| Turbopack                         | Build tool         | 291   |
| ID5                               | Ads & tags         | 287   |
| GSAP                              | JS library         | 284   |
| X Pixel                           | Ads & tags         | 281   |
| HubSpot Analytics                 | Analytics          | 264   |
| Sign in with Google               | Authentication     | 264   |
| RTB House                         | Ads & tags         | 258   |
| YouTube                           | Video player       | 251   |
| Google Hosted Libraries           | CDN                | 245   |
| LazySizes                         | JS library         | 242   |
| Lotame                            | Ads & tags         | 241   |
| Comscore                          | Analytics          | 240   |
| Lodash                            | JS library         | 238   |
| Zod                               | JS library         | 233   |
| Yandex Metrica                    | Analytics          | 229   |
| Adobe Launch                      | Ads & tags         | 227   |
| Fastly                            | CDN                | 224   |
| Adobe Analytics                   | Analytics          | 222   |
| Envoy                             | Web server         | 220   |
| Modernizr                         | JS library         | 211   |
| Akamai                            | CDN                | 210   |
| Goober                            | CSS-in-JS          | 204   |
| Drupal                            | CMS                | 202   |
| OpenX                             | Ads & tags         | 200   |
| Adobe Fonts                       | Font service       | 199   |
| Google Cloud                      | Hosting platform   | 199   |
| OpenAI Ads                        | Ads & tags         | 199   |
| Emotion                           | CSS-in-JS          | 193   |
| js-cookie                         | JS library         | 192   |
| Datadog                           | Monitoring         | 187   |
| styled-components                 | CSS-in-JS          | 187   |
| unpkg                             | CDN                | 185   |
| HubSpot Forms                     | Forms & scheduling | 175   |
| Motion                            | JS library         | 172   |
| React Router                      | App framework      | 172   |
| Hotjar                            | Analytics          | 171   |
| Popper                            | JS library         | 166   |
| Matomo                            | Analytics          | 162   |
| web-vitals                        | JS library         | 151   |
| FancyBox                          | UI widget          | 145   |
| HubSpot Cookie Banner             | Cookie consent     | 145   |
| New Relic                         | Monitoring         | 145   |
| Tealium                           | Ads & tags         | 143   |
| Lucide                            | Icon set           | 141   |
| PHP                               | Language           | 141   |
| Rspack                            | Build tool         | 140   |
| Adobe Experience Manager          | CMS                | 137   |
| Twemoji                           | JS library         | 137   |
| Amplitude                         | Analytics          | 136   |
| Vercel                            | Hosting platform   | 135   |
| LiveIntent                        | Ads & tags         | 132   |
| Owl Carousel                      | UI widget          | 132   |
| The Trade Desk                    | Ads & tags         | 132   |
| Chartbeat                         | Analytics          | 131   |
| LiveRamp                          | Ads & tags         | 125   |
| Marketo                           | Analytics          | 125   |
| Nuxt                              | App framework      | 123   |
| Rolldown                          | Build tool         | 123   |
| Didomi                            | Cookie consent     | 121   |
| Facebook SDK for JavaScript       | UI widget          | 121   |
| Yahoo ConnectID                   | Ads & tags         | 121   |
| Svelte                            | UI framework       | 119   |
| Varnish                           | Web server         | 117   |
| Amazon S3                         | Hosting platform   | 116   |
| Boomerang                         | Monitoring         | 116   |
| Parcel                            | Build tool         | 116   |
| Splide                            | UI widget          | 115   |
| Underscore.js                     | JS library         | 114   |
| HubSpot Ads                       | Ads & tags         | 112   |
| Marfeel                           | Analytics          | 109   |
| VWO                               | A/B testing        | 109   |
| Cookiebot                         | Cookie consent     | 107   |
| Webflow                           | Website builder    | 107   |
| DOMPurify                         | JS library         | 106   |
| Video.js                          | Video player       | 106   |
| Moment.js                         | JS library         | 105   |
| Pinterest Tag                     | Ads & tags         | 104   |
| ZoomInfo                          | Analytics          | 102   |
| Taboola                           | Ads & tags         | 100   |
| Contentsquare                     | Analytics          | 99    |
| Cxense                            | Analytics          | 99    |
| Snap Pixel                        | Ads & tags         | 99    |
| Cloudflare Turnstile              | Bot protection     | 98    |
| Select2                           | UI widget          | 98    |
| Epsilon                           | Ads & tags         | 97    |
| Base UI                           | Component library  | 95    |
| Snowplow                          | Analytics          | 91    |
| Astro                             | App framework      | 90    |
| Optable                           | Ads & tags         | 90    |
| Cloudflare Rocket Loader          | JS library         | 88    |
| Blockthrough                      | Ads & tags         | 87    |
| detectIncognito                   | JS library         | 87    |
| Parse.ly                          | Analytics          | 87    |
| ExoClick                          | Ads & tags         | 86    |
| OpenResty                         | Web server         | 86    |
| PubMatic                          | Ads & tags         | 85    |
| Waypoints                         | JS library         | 85    |
| Alpine.js                         | UI framework       | 84    |
| Qualified                         | Customer support   | 84    |
| Animate.css                       | CSS framework      | 83    |
| Plausible                         | Analytics          | 83    |
| Google Interactive Media Ads      | Ads & tags         | 82    |
| vanilla-lazyload                  | JS library         | 81    |
| Angular                           | UI framework       | 80    |
| FormatJS                          | JS library         | 78    |
| Akamai mPulse                     | Monitoring         | 77    |
| CookieYes                         | Cookie consent     | 77    |
| G2                                | Ads & tags         | 77    |
| Permutive                         | Ads & tags         | 77    |
| StackAdapt                        | Ads & tags         | 77    |
| Siteimprove Analytics             | Analytics          | 76    |
| Yahoo! JAPAN Ads                  | Ads & tags         | 76    |
| Hammer.js                         | JS library         | 75    |
| iframe-resizer                    | JS library         | 75    |
| PostHog                           | Analytics          | 75    |
| Contentful                        | CMS                | 74    |
| Qualtrics                         | Forms & scheduling | 74    |
| WP Engine                         | Hosting platform   | 74    |
| AOS                               | JS library         | 73    |
| Optimizely                        | A/B testing        | 72    |
| Piano                             | Paywall            | 72    |
| Express                           | Server framework   | 68    |
| TrustArc                          | Cookie consent     | 68    |
| Vimeo                             | Video player       | 68    |
| Rank Math                         | WordPress plugin   | 67    |
| Spotify Pixel                     | Ads & tags         | 66    |
| Usercentrics                      | Cookie consent     | 66    |
| Osano                             | Cookie consent     | 65    |
| Audigent                          | Ads & tags         | 64    |
| Prism                             | JS library         | 63    |
| Ruby on Rails                     | Server framework   | 63    |
| Segment                           | Analytics          | 63    |
| Xandr                             | Ads & tags         | 63    |
| Elementor                         | WordPress plugin   | 62    |
| Gemius                            | Analytics          | 62    |
| JW Player                         | Video player       | 62    |
| LiveInternet                      | Analytics          | 62    |
| WPML                              | WordPress plugin   | 62    |
| Wistia                            | Video player       | 61    |
| Crazy Egg                         | Analytics          | 60    |
| Site Kit by Google                | WordPress plugin   | 59    |
| CryptoJS                          | JS library         | 58    |
| js-xss                            | JS library         | 58    |
| Quantcast                         | Analytics          | 58    |
| React Aria                        | Component library  | 58    |
| shadcn/ui                         | Component library  | 58    |
| Contact Form 7                    | WordPress plugin   | 57    |
| Imperva                           | CDN                | 57    |
| Magnite                           | Ads & tags         | 57    |
| Pantheon                          | Hosting platform   | 57    |
| WP Rocket                         | WordPress plugin   | 57    |
| 6sense                            | Analytics          | 56    |
| AppsFlyer                         | Analytics          | 56    |
| MobX                              | JS library         | 56    |
| Netlify                           | Hosting platform   | 56    |
| Sailthru                          | Email & push       | 56    |
| Adobe Target                      | A/B testing        | 55    |
| Confiant                          | Ads & tags         | 55    |
| Ketch                             | Cookie consent     | 55    |
| ASP.NET                           | Server framework   | 53    |
| Piano Analytics                   | Analytics          | 53    |
| Intercom                          | Customer support   | 52    |
| Marketo Forms                     | Forms & scheduling | 52    |
| Yandex Advertising Network        | Ads & tags         | 52    |
| Apollo Client                     | JS library         | 51    |
| Backbone.js                       | UI framework       | 51    |
| Flickity                          | UI widget          | 51    |
| HubSpot Chat                      | Customer support   | 51    |
| Material Icons                    | Icon set           | 51    |
| OneSignal                         | Email & push       | 51    |
| Top.Mail.Ru                       | Analytics          | 51    |
| Admiral                           | Ads & tags         | 50    |
| focus-visible                     | JS library         | 50    |
| Google Reader Revenue Manager     | Paywall            | 50    |
| RequireJS                         | JS library         | 50    |
| WordPress Multisite               | CMS                | 50    |
| 33Across                          | Ads & tags         | 49    |
| Bootstrap Icons                   | Icon set           | 49    |
| Echobox                           | Analytics          | 49    |
| MUI                               | Component library  | 49    |
| Azure Front Door                  | CDN                | 48    |
| Elementor Pro                     | WordPress plugin   | 48    |
| LiteSpeed                         | Web server         | 48    |
| Lottie                            | JS library         | 48    |
| Programmable Search Engine        | Search engine      | 48    |
| Tippy.js                          | JS library         | 48    |
| Adjust                            | Analytics          | 47    |
| Ahrefs Web Analytics              | Analytics          | 47    |
| Firebase                          | Backend            | 47    |
| hls.js                            | JS library         | 47    |
| InMobi Choice                     | Cookie consent     | 47    |
| Statsig                           | A/B testing        | 47    |
| Yahoo Ads                         | Ads & tags         | 47    |
| Brandmetrics                      | Ads & tags         | 46    |
| DoubleVerify                      | Ads & tags         | 46    |
| Axios                             | JS library         | 45    |
| Dynatrace                         | Monitoring         | 45    |
| TrafficStars                      | Ads & tags         | 45    |
| Trustpilot                        | Reviews            | 45    |
| AddToAny                          | UI widget          | 44    |
| JSON3                             | JS library         | 44    |
| DataDome                          | Bot protection     | 43    |
| Digital Analytics Program         | Analytics          | 43    |
| Fontsource                        | Font service       | 43    |
| Foundation                        | CSS framework      | 43    |
| Nielsen                           | Analytics          | 43    |
| X for Websites                    | UI widget          | 43    |
| Flatpickr                         | JS library         | 42    |
| AEM Operational Telemetry         | Monitoring         | 41    |
| DataTables                        | UI widget          | 41    |
| Consentmanager                    | Cookie consent     | 40    |
| Isotope                           | UI widget          | 40    |
| Picturefill                       | JS library         | 40    |
| Sourcepoint                       | Cookie consent     | 40    |
| Demandbase                        | Analytics          | 39    |
| Headless UI                       | Component library  | 39    |
| Integral Ad Science               | Ads & tags         | 39    |
| SpeedCurve                        | Monitoring         | 39    |
| Stripe                            | Payments           | 39    |
| PhotoSwipe                        | UI widget          | 38    |
| Stencil                           | UI framework       | 38    |
| Novatiq                           | Ads & tags         | 37    |
| sprintf.js                        | JS library         | 37    |
| HubSpot CMS                       | CMS                | 36    |
| Stimulus                          | UI framework       | 36    |
| Braze                             | Email & push       | 35    |
| Ensighten                         | Ads & tags         | 35    |
| Heroicons                         | Icon set           | 35    |
| Mustache.js                       | JS library         | 35    |
| Pubstack                          | Ads & tags         | 35    |
| Quora Pixel                       | Ads & tags         | 35    |
| Salesforce Personalization        | A/B testing        | 35    |
| Sign in with Apple                | Authentication     | 35    |
| Teads                             | Ads & tags         | 35    |
| WordPress VIP                     | Hosting platform   | 35    |
| Intimate Merger                   | Ads & tags         | 34    |
| MNTN                              | Ads & tags         | 34    |
| Baidu Tongji                      | Analytics          | 33    |
| Lozad.js                          | JS library         | 33    |
| QRCode.js                         | JS library         | 33    |
| True Anthem                       | Analytics          | 33    |
| UserWay                           | Accessibility      | 33    |
| Algolia Insights                  | Analytics          | 32    |
| Bombora                           | Ads & tags         | 32    |
| Heap                              | Analytics          | 32    |
| Hugo                              | Site generator     | 32    |
| IIS                               | Web server         | 32    |
| iubenda                           | Cookie consent     | 32    |
| LaunchDarkly                      | A/B testing        | 32    |
| Plesk                             | Hosting platform   | 32    |
| Sanity                            | CMS                | 32    |
| Three.js                          | JS library         | 32    |
| Transcend                         | Cookie consent     | 32    |
| Bizible                           | Analytics          | 31    |
| DDoS-Guard                        | CDN                | 31    |
| Innovid                           | Ads & tags         | 31    |
| Kameleoon                         | A/B testing        | 31    |
| Masonry                           | UI widget          | 31    |
| mParticle                         | Analytics          | 31    |
| Pardot                            | Analytics          | 31    |
| Sitecore                          | CMS                | 31    |
| Vercel Analytics                  | Analytics          | 31    |
| AB Tasty                          | A/B testing        | 30    |
| AdSense for Search                | Ads & tags         | 30    |
| DotMetrics                        | Analytics          | 30    |
| GTM4WP                            | WordPress plugin   | 30    |
| Pushly                            | Email & push       | 30    |
| Quantum Metric                    | Analytics          | 30    |
| UAParser.js                       | JS library         | 30    |
| Adobe Experience Platform Web SDK | Analytics          | 29    |
| AdRoll                            | Ads & tags         | 29    |
| Google Maps                       | Maps               | 29    |
| Tengine                           | Web server         | 29    |
| Zendesk                           | Customer support   | 29    |
| FingerprintJS                     | Bot protection     | 28    |
| FullStory                         | Analytics          | 28    |
| Gatsby                            | App framework      | 28    |
| Grafana Faro                      | Monitoring         | 28    |
| Intellimize                       | A/B testing        | 28    |
| RudderStack                       | Analytics          | 28    |
| Vercel Speed Insights             | Monitoring         | 28    |
| Google API Client                 | JS library         | 27    |
| MediaElement.js                   | Video player       | 27    |
| Revive Adserver                   | Ads & tags         | 27    |
| SvelteKit                         | App framework      | 27    |
| Adagio                            | Ads & tags         | 26    |
| Branch                            | Analytics          | 26    |
| Mixpanel                          | Analytics          | 26    |
| Shopify                           | E-commerce         | 26    |
| Slate                             | Analytics          | 26    |
| accessiBe                         | Accessibility      | 25    |
| cmdk                              | UI widget          | 25    |
| Convert                           | A/B testing        | 25    |
| Gravity Forms                     | WordPress plugin   | 25    |
| IMask                             | JS library         | 25    |
| js-base64                         | JS library         | 25    |
| Medallia                          | Forms & scheduling | 25    |
| Algolia                           | Search engine      | 24    |
| Application Insights              | Monitoring         | 24    |
| Arc XP                            | CMS                | 24    |
| Auth.js                           | Authentication     | 24    |
| Clay                              | Analytics          | 24    |
| FileSaver.js                      | JS library         | 24    |
| GeoEdge                           | Ads & tags         | 24    |
| GfK                               | Analytics          | 24    |
| i18next                           | JS library         | 24    |
| Leaflet                           | Maps               | 24    |
| LINE Tag                          | Ads & tags         | 24    |
| loadCSS                           | JS library         | 24    |
| Micromodal.js                     | JS library         | 24    |
| Oracle Eloqua                     | Analytics          | 24    |
| Page Links To                     | WordPress plugin   | 24    |
| Podscribe                         | Ads & tags         | 24    |
| Skimlinks                         | Ads & tags         | 24    |
| Solid                             | UI framework       | 24    |
| AngularJS                         | UI framework       | 23    |
| Apollo.io                         | Analytics          | 23    |
| Clearbit                          | Analytics          | 23    |
| Mousetrap                         | JS library         | 23    |
| Polyfill.io                       | JS library         | 23    |
| TYPO3                             | CMS                | 23    |
| Adnami                            | Ads & tags         | 22    |
| Capterra                          | Ads & tags         | 22    |
| Cloudinary                        | CDN                | 22    |
| imgix                             | CDN                | 22    |
| KaTeX                             | JS library         | 22    |
| Lenis                             | JS library         | 22    |
| Material Symbols                  | Icon set           | 22    |
| Nano Stores                       | JS library         | 22    |
| PartnerStack                      | Ads & tags         | 22    |
| TablePress                        | WordPress plugin   | 22    |
| Turbo                             | UI framework       | 22    |
| WPBakery                          | WordPress plugin   | 22    |
| Ant Design                        | Component library  | 21    |
| Bunny CDN                         | CDN                | 21    |
| Framer                            | Website builder    | 21    |
| HUMAN                             | Bot protection     | 21    |
| Jotai                             | JS library         | 21    |
| Leadfeeder                        | Analytics          | 21    |
| Magellan AI                       | Ads & tags         | 21    |
| Post Views Counter                | WordPress plugin   | 21    |
| PubSubJS                          | JS library         | 21    |
| Salesloft                         | Analytics          | 21    |
| Autosize                          | JS library         | 20    |
| BrightEdge                        | Analytics          | 20    |
| Cloudflare Zaraz                  | Ads & tags         | 20    |
| Commanders Act                    | Ads & tags         | 20    |
| Curation Media                    | Ads & tags         | 20    |
| GTranslate                        | Translation        | 20    |
| impact.com                        | Ads & tags         | 20    |
| Wunderkind                        | Email & push       | 20    |
| Algolia DocSearch                 | Search engine      | 19    |
| Brightcove                        | Video player       | 19    |
| Caddy                             | Web server         | 19    |
| htmx                              | UI framework       | 19    |
| Instagram Embed                   | UI widget          | 19    |
| SweetAlert2                       | JS library         | 19    |
| TechTarget                        | Ads & tags         | 19    |
| Vector                            | Analytics          | 19    |
| WP-PageNavi                       | WordPress plugin   | 19    |
| Ad Lightning                      | Ads & tags         | 18    |
| Element Plus                      | Component library  | 18    |
| intl-tel-input                    | UI widget          | 18    |
| js-sha256                         | JS library         | 18    |
| Klaviyo                           | Email & push       | 18    |
| Max Mega Menu                     | WordPress plugin   | 18    |
| AgeVerif                          | Authentication     | 17    |
| Assertive Yield                   | Ads & tags         | 17    |
| Autoptimize                       | WordPress plugin   | 17    |
| Chakra UI                         | Component library  | 17    |
| DataGrail                         | Cookie consent     | 17    |
| Essential Addons for Elementor    | WordPress plugin   | 17    |
| Heroku                            | Hosting platform   | 17    |
| Iconify                           | Icon set           | 17    |
| Mouseflow                         | Analytics          | 17    |
| SAP Customer Data Cloud           | Authentication     | 17    |
| ScrollMagic                       | JS library         | 17    |
| Vidyard                           | Video player       | 17    |
| Angular Material                  | Component library  | 16    |
| Awin                              | Ads & tags         | 16    |
| Bugsnag                           | Monitoring         | 16    |
| Dreamdata                         | Analytics          | 16    |
| FLUX                              | Ads & tags         | 16    |
| Freestar                          | Ads & tags         | 16    |
| Ionicons                          | Icon set           | 16    |
| ip-api                            | Backend            | 16    |
| Kong                              | Web server         | 16    |
| LiveChat                          | Customer support   | 16    |
| MathJax                           | JS library         | 16    |
| Pingdom RUM                       | Monitoring         | 16    |
| Punycode.js                       | JS library         | 16    |
| Queryly                           | Search engine      | 16    |
| ShareThis                         | UI widget          | 16    |
| tvScientific                      | Ads & tags         | 16    |
| Umami                             | Analytics          | 16    |
| All in One SEO                    | WordPress plugin   | 15    |
| Bulma                             | CSS framework      | 15    |
| Chili Piper                       | Forms & scheduling | 15    |
| EqualWeb                          | Accessibility      | 15    |
| fluct                             | Ads & tags         | 15    |
| Kilkaya                           | Analytics          | 15    |
| MonsterInsights                   | WordPress plugin   | 15    |
| Nativo                            | Ads & tags         | 15    |
| Piwik PRO                         | Analytics          | 15    |
| Rokt                              | Ads & tags         | 15    |
| StyleX                            | CSS-in-JS          | 15    |
| Survicate                         | Forms & scheduling | 15    |
| Termly                            | Cookie consent     | 15    |
| VK Open API                       | UI widget          | 15    |
| Anonymised                        | Ads & tags         | 14    |
| AudioEye                          | Accessibility      | 14    |
| Boomtrain                         | Email & push       | 14    |
| Chart.js                          | JS library         | 14    |
| Complianz                         | Cookie consent     | 14    |
| Contentstack                      | CMS                | 14    |
| Cookie Control                    | Cookie consent     | 14    |
| Coveo                             | Search engine      | 14    |
| Digioh                            | Forms & scheduling | 14    |
| ElasticPress                      | WordPress plugin   | 14    |
| ES6-Promise                       | JS library         | 14    |
| Glide.js                          | UI widget          | 14    |
| Howler.js                         | JS library         | 14    |
| LiteSpeed Cache                   | WordPress plugin   | 14    |
| Mediascope                        | Analytics          | 14    |
| mmenu.js                          | UI widget          | 14    |
| Naver Analytics                   | Analytics          | 14    |
| Prismic                           | CMS                | 14    |
| SmartNews Ads                     | Ads & tags         | 14    |
| Sparteo                           | Ads & tags         | 14    |
| Treasure Data                     | Analytics          | 14    |
| Weglot                            | Translation        | 14    |
| whos.amung.us                     | Analytics          | 14    |
| YUI                               | JS library         | 14    |
| Anime.js                          | JS library         | 13    |
| Builder.io                        | CMS                | 13    |
| Cookie-Script                     | Cookie consent     | 13    |
| Elastic APM                       | Monitoring         | 13    |
| Insider                           | A/B testing        | 13    |
| Kinsta                            | Hosting platform   | 13    |
| Laravel                           | Server framework   | 13    |
| Lightbox                          | UI widget          | 13    |
| Livewire                          | Server framework   | 13    |
| Maze                              | Analytics          | 13    |
| Monotype Fonts                    | Font service       | 13    |
| Perfmatters                       | WordPress plugin   | 13    |
| Rakuten Advertising               | Ads & tags         | 13    |
| Raptive                           | Ads & tags         | 13    |
| TanStack Router                   | JS library         | 13    |
| Unified ID 2.0                    | Ads & tags         | 13    |
| Viafoura                          | Comments           | 13    |
| BlueConic                         | Analytics          | 12    |
| Browsi                            | Ads & tags         | 12    |
| ClickCease                        | Bot protection     | 12    |
| Dub                               | Analytics          | 12    |
| Firework                          | Video player       | 12    |
| Forter                            | Bot protection     | 12    |
| hCaptcha                          | Bot protection     | 12    |
| HockeyStack                       | Analytics          | 12    |
| JuicyAds                          | Ads & tags         | 12    |
| Liferay                           | CMS                | 12    |
| Mapp Intelligence                 | Analytics          | 12    |
| Outbrain                          | Ads & tags         | 12    |
| Phosphor Icons                    | Icon set           | 12    |
| Playwire                          | Ads & tags         | 12    |
| Salesforce Marketing Cloud        | Analytics          | 12    |
| Shop Pay                          | Payments           | 12    |
| Smartocto                         | Analytics          | 12    |
| SystemJS                          | JS library         | 12    |
| Tabler Icons                      | Icon set           | 12    |
| ActiveCampaign                    | Email & push       | 11    |
| Apache Traffic Server             | Web server         | 11    |
| Attentive                         | Email & push       | 11    |
| Bunny Fonts                       | Font service       | 11    |
| Catchpoint                        | Monitoring         | 11    |
| CleverTap                         | Analytics          | 11    |
| Common Room                       | Analytics          | 11    |
| Dropzone                          | JS library         | 11    |
| Fathom                            | Analytics          | 11    |
| Floating UI                       | JS library         | 11    |
| Geniee                            | Ads & tags         | 11    |
| GP Premium                        | WordPress plugin   | 11    |
| GrowthBook                        | A/B testing        | 11    |
| IO Technologies                   | Analytics          | 11    |
| iSpot.tv                          | Ads & tags         | 11    |
| jsrsasign                         | JS library         | 11    |
| Kasada                            | Bot protection     | 11    |
| LivePerson                        | Customer support   | 11    |
| Mailchimp                         | Email & push       | 11    |
| Oktopost                          | Analytics          | 11    |
| OptinMonster                      | Forms & scheduling | 11    |
| Plyr                              | Video player       | 11    |
| Rollbar                           | Monitoring         | 11    |
| Salesforce Commerce Cloud         | E-commerce         | 11    |
| TanStack Start                    | App framework      | 11    |
| Tencent EdgeOne                   | CDN                | 11    |
| Trackonomics                      | Ads & tags         | 11    |
| webcomponents.js                  | JS library         | 11    |
| Wix                               | Website builder    | 11    |
| Zipkin                            | Monitoring         | 11    |
| AdForge                           | Ads & tags         | 10    |
| AdOcean                           | Ads & tags         | 10    |
| Ads Ninja                         | Ads & tags         | 10    |
| Adscore                           | Ads & tags         | 10    |
| Angie                             | Web server         | 10    |
| Captify                           | Ads & tags         | 10    |
| Clickagy                          | Ads & tags         | 10    |
| Customer.io                       | Email & push       | 10    |
| DataLife Engine                   | CMS                | 10    |
| Divi                              | WordPress plugin   | 10    |
| ES Module Shims                   | JS library         | 10    |
| Fundraise Up                      | Payments           | 10    |
| Genesys Cloud                     | Customer support   | 10    |
| GLightbox                         | UI widget          | 10    |
| Google Code Prettify              | JS library         | 10    |
| hotkeys-js                        | JS library         | 10    |
| Influ2                            | Ads & tags         | 10    |
| Joomla                            | CMS                | 10    |
| JSEncrypt                         | JS library         | 10    |
| MapLibre GL                       | Maps               | 10    |
| Marked                            | JS library         | 10    |
| MicroAd                           | Ads & tags         | 10    |
| pako                              | JS library         | 10    |
| Panda CSS                         | CSS-in-JS          | 10    |
| Platform.sh                       | Hosting platform   | 10    |
| Sirdata                           | Cookie consent     | 10    |
| Sophi                             | Paywall            | 10    |
| UnoCSS                            | CSS framework      | 10    |
| Varioqub                          | A/B testing        | 10    |
| VLibras                           | Accessibility      | 10    |
| Adform                            | Ads & tags         | 9     |
| AdRiver                           | Ads & tags         | 9     |
| Apple Pay                         | Payments           | 9     |
| AppLovin                          | Ads & tags         | 9     |
| Brightspot                        | CMS                | 9     |
| Capacitor                         | App framework      | 9     |
| Cludo                             | Search engine      | 9     |
| CookieHub                         | Cookie consent     | 9     |
| D3.js                             | JS library         | 9     |
| Decibel                           | Analytics          | 9     |
| Dynamic Yield                     | A/B testing        | 9     |
| GitHub Pages                      | Hosting platform   | 9     |
| InsurAds                          | Ads & tags         | 9     |
| Intentsify                        | Analytics          | 9     |
| Invoca                            | Analytics          | 9     |
| Membrana Media                    | Ads & tags         | 9     |
| PayPal                            | Payments           | 9     |
| ProfitWell                        | Analytics          | 9     |
| Pusher                            | Backend            | 9     |
| Remix Icon                        | Icon set           | 9     |
| Search & Filter                   | WordPress plugin   | 9     |
| Sift                              | Bot protection     | 9     |
| Simpli.fi                         | Ads & tags         | 9     |
| Skai                              | Ads & tags         | 9     |
| Slider Revolution                 | WordPress plugin   | 9     |
| Smaato                            | Ads & tags         | 9     |
| Stay22                            | Ads & tags         | 9     |
| Storylane                         | Product tours      | 9     |
| TranslatePress                    | WordPress plugin   | 9     |
| Unify                             | Analytics          | 9     |
| User Insight                      | Analytics          | 9     |
| Viant                             | Ads & tags         | 9     |
| Vibe                              | Ads & tags         | 9     |
| ADMAN                             | Ads & tags         | 8     |
| AdOpt                             | Cookie consent     | 8     |
| AdRecover                         | Ads & tags         | 8     |
| Advanced Ads                      | WordPress plugin   | 8     |
| Awesomplete                       | UI widget          | 8     |
| Bazaarvoice                       | Reviews            | 8     |
| CaliberMind                       | Analytics          | 8     |
| CDNFonts                          | Font service       | 8     |
| CNZZ                              | Analytics          | 8     |
| Disqus                            | Comments           | 8     |
| Equativ                           | Ads & tags         | 8     |
| i-mobile                          | Ads & tags         | 8     |
| Inertia.js                        | App framework      | 8     |
| Jentis                            | Analytics          | 8     |
| JsBarcode                         | JS library         | 8     |
| JSZip                             | JS library         | 8     |
| Kestrel                           | Web server         | 8     |
| Klaro                             | Cookie consent     | 8     |
| Lead Forensics                    | Analytics          | 8     |
| MoEngage                          | Email & push       | 8     |
| Mux                               | Video player       | 8     |
| Nextdoor Ads                      | Ads & tags         | 8     |
| OnClickA                          | Ads & tags         | 8     |
| Plone                             | CMS                | 8     |
| Primis                            | Ads & tags         | 8     |
| Radix Icons                       | Icon set           | 8     |
| Statuspage                        | Monitoring         | 8     |
| TanStack Query                    | JS library         | 8     |
| Tapad                             | Ads & tags         | 8     |
| Tiny Slider                       | UI widget          | 8     |
| Unleash                           | A/B testing        | 8     |
| Vuetify                           | Component library  | 8     |
| Wemass                            | Ads & tags         | 8     |
| XenForo                           | CMS                | 8     |
| Ada                               | Customer support   | 7     |
| Admicro                           | Ads & tags         | 7     |
| AppDynamics                       | Monitoring         | 7     |
| Bitrix                            | CMS                | 7     |
| browser-update.org                | JS library         | 7     |
| Coralogix                         | Monitoring         | 7     |
| Dailymotion                       | Video player       | 7     |
| DatoCMS                           | CMS                | 7     |
| Emarsys                           | Email & push       | 7     |
| Embla Carousel                    | UI widget          | 7     |
| Factors.ai                        | Analytics          | 7     |
| Gladly                            | Customer support   | 7     |
| HProfits                          | Ads & tags         | 7     |
| Instant.page                      | JS library         | 7     |
| ipapi                             | Backend            | 7     |
| KickFire                          | Ads & tags         | 7     |
| Knotch                            | Analytics          | 7     |
| Magnolia                          | CMS                | 7     |
| Medietall                         | Analytics          | 7     |
| Metadata.io                       | Ads & tags         | 7     |
| MGID                              | Ads & tags         | 7     |
| noUiSlider                        | UI widget          | 7     |
| PathFactory                       | Analytics          | 7     |
| Performax                         | Ads & tags         | 7     |
| Publift                           | Ads & tags         | 7     |
| Rambler Top-100                   | Analytics          | 7     |
| RD Station                        | Analytics          | 7     |
| Request Metrics                   | Monitoring         | 7     |
| Securiti                          | Cookie consent     | 7     |
| Silktide                          | Analytics          | 7     |
| Storyblok                         | CMS                | 7     |
| TradingView Widgets               | UI widget          | 7     |
| Usabilla                          | Forms & scheduling | 7     |
| UsableNet                         | Accessibility      | 7     |
| Viously                           | Ads & tags         | 7     |
| Adcash                            | Ads & tags         | 6     |
| Axeptio                           | Cookie consent     | 6     |
| Bitmovin                          | Video player       | 6     |
| BuySellAds                        | Ads & tags         | 6     |
| Calendly                          | Forms & scheduling | 6     |
| daisyUI                           | Component library  | 6     |
| Digiteka                          | Video player       | 6     |
| European Unified ID               | Ads & tags         | 6     |
| Evolok                            | Paywall            | 6     |
| Freshchat                         | Customer support   | 6     |
| GDPR Cookie Compliance            | Cookie consent     | 6     |
| GeoJS                             | Backend            | 6     |
| GoDaddy                           | Hosting platform   | 6     |
| Help Scout                        | Customer support   | 6     |
| Jetboost                          | UI widget          | 6     |
| Keen-Slider                       | UI widget          | 6     |
| Knockout.js                       | UI framework       | 6     |
| lightGallery                      | UI widget          | 6     |
| MediaWiki                         | CMS                | 6     |
| NitroPack                         | CDN                | 6     |
| Number Flow                       | UI widget          | 6     |
| Onetag                            | Ads & tags         | 6     |
| Optimizely CMS                    | CMS                | 6     |
| Payload                           | CMS                | 6     |
| ProseMirror                       | Code editor        | 6     |
| React Three Fiber                 | JS library         | 6     |
| Roxot                             | Ads & tags         | 6     |
| Shiki                             | JS library         | 6     |
| Sitefinity                        | CMS                | 6     |
| SortableJS                        | JS library         | 6     |
| Speed Kit                         | CDN                | 6     |
| Squarespace                       | Website builder    | 6     |
| Statcounter                       | Analytics          | 6     |
| Stop User Enumeration             | WordPress plugin   | 6     |
| StorifyMe                         | UI widget          | 6     |
| The Events Calendar               | WordPress plugin   | 6     |
| TrafficJunky                      | Ads & tags         | 6     |
| Typesense                         | Search engine      | 6     |
| Unbounce                          | Forms & scheduling | 6     |
| WooCommerce                       | E-commerce         | 6     |
| WP Fastest Cache                  | WordPress plugin   | 6     |
| XRegExp                           | JS library         | 6     |
| Yjs                               | JS library         | 6     |
| A8.net                            | Ads & tags         | 5     |
| Aditude                           | Ads & tags         | 5     |
| AdPushup                          | Ads & tags         | 5     |
| Better Auth                       | Authentication     | 5     |
| Carbon                            | Component library  | 5     |
| Clerk                             | Authentication     | 5     |
| Clicky                            | Analytics          | 5     |
| Cloudflare Stream                 | Video player       | 5     |
| Constructor                       | Search engine      | 5     |
| CookieFirst                       | Cookie consent     | 5     |
| dash.js                           | Video player       | 5     |
| Download Monitor                  | WordPress plugin   | 5     |
| Elfsight                          | UI widget          | 5     |
| Embedly                           | UI widget          | 5     |
| etracker                          | Analytics          | 5     |
| FullContact                       | Ads & tags         | 5     |
| Getsitecontrol                    | Forms & scheduling | 5     |
| Judge.me                          | Reviews            | 5     |
| Kakao SDK for JavaScript          | UI widget          | 5     |
| LogRocket                         | Analytics          | 5     |
| Mautic                            | Analytics          | 5     |
| Menu Image                        | WordPress plugin   | 5     |
| Mile                              | Ads & tags         | 5     |
| Navattic                          | Product tours      | 5     |
| Project Agora                     | Ads & tags         | 5     |
| RB2B                              | Analytics          | 5     |
| Remix                             | App framework      | 5     |
| Snigel                            | Ads & tags         | 5     |
| Sucuri                            | CDN                | 5     |
| Tilda                             | Website builder    | 5     |
| Tiptap                            | Code editor        | 5     |
| TrackJS                           | Monitoring         | 5     |
| UIkit                             | CSS framework      | 5     |
| Wordfence                         | WordPress plugin   | 5     |
| WP Armour                         | WordPress plugin   | 5     |
| WP Popular Posts                  | WordPress plugin   | 5     |
| WPForms                           | WordPress plugin   | 5     |
| Wysistat                          | Analytics          | 5     |
| Yotpo                             | Reviews            | 5     |
| Zag.js                            | Component library  | 5     |
| Zephr                             | Paywall            | 5     |
| Zoho PageSense                    | A/B testing        | 5     |
| AdFit                             | Ads & tags         | 4     |
| Adnuntius                         | Ads & tags         | 4     |
| AMP                               | App framework      | 4     |
| Aniview                           | Ads & tags         | 4     |
| Auth0                             | Authentication     | 4     |
| Bloomreach                        | Analytics          | 4     |
| Bloomreach Discovery              | Search engine      | 4     |
| Breeze                            | WordPress plugin   | 4     |
| Brevo                             | Email & push       | 4     |
| Chatbase                          | Customer support   | 4     |
| Clickio                           | Ads & tags         | 4     |
| Connexity                         | Ads & tags         | 4     |
| ElementsKit                       | WordPress plugin   | 4     |
| EX.CO                             | Ads & tags         | 4     |
| Flowbite                          | Component library  | 4     |
| Greenhouse                        | Hiring             | 4     |
| Hugeicons                         | Icon set           | 4     |
| Jetpack                           | WordPress plugin   | 4     |
| Kadence Blocks                    | WordPress plugin   | 4     |
| Kaltura                           | Video player       | 4     |
| Kentico                           | CMS                | 4     |
| Keycloak                          | Authentication     | 4     |
| Klarna                            | Payments           | 4     |
| Klaviyo Reviews                   | Reviews            | 4     |
| Kobalte                           | Component library  | 4     |
| Macromill                         | Analytics          | 4     |
| MARS FLAG                         | Search engine      | 4     |
| Media Chrome                      | Video player       | 4     |
| Microsoft Entra ID                | Authentication     | 4     |
| Miso                              | Search engine      | 4     |
| Monetate                          | A/B testing        | 4     |
| Northbeam                         | Analytics          | 4     |
| OptiMonk                          | Forms & scheduling | 4     |
| Partytown                         | JS library         | 4     |
| Pendo                             | Analytics          | 4     |
| Popup Maker                       | WordPress plugin   | 4     |
| Quintype                          | CMS                | 4     |
| SearchGov                         | Search engine      | 4     |
| SearchWP                          | WordPress plugin   | 4     |
| SoundCloud Widget                 | UI widget          | 4     |
| Tally                             | Forms & scheduling | 4     |
| Tawk.to                           | Customer support   | 4     |
| Terminalfour                      | CMS                | 4     |
| Ultimate Addons for Elementor     | WordPress plugin   | 4     |
| Venmo                             | Payments           | 4     |
| Veritonic                         | Ads & tags         | 4     |
| W3 Total Cache                    | WordPress plugin   | 4     |
| Warmly                            | Analytics          | 4     |
| Zoho SalesIQ                      | Customer support   | 4     |
| Ace                               | Code editor        | 3     |
| AddSearch                         | Search engine      | 3     |
| Affirm                            | Payments           | 3     |
| Akismet                           | WordPress plugin   | 3     |
| Albacross                         | Analytics          | 3     |
| Apache ECharts                    | JS library         | 3     |
| Appcues                           | Product tours      | 3     |
| Asset CleanUp                     | WordPress plugin   | 3     |
| beehiiv                           | Email & push       | 3     |
| Better Stack                      | Monitoring         | 3     |
| Chargebee                         | Payments           | 3     |
| Choices.js                        | JS library         | 3     |
| CodeMirror                        | Code editor        | 3     |
| Concert                           | Ads & tags         | 3     |
| Cookie Compliance                 | Cookie consent     | 3     |
| Cookie Information                | Cookie consent     | 3     |
| Crisp                             | Customer support   | 3     |
| Curator                           | UI widget          | 3     |
| dnd kit                           | JS library         | 3     |
| FirstPromoter                     | Ads & tags         | 3     |
| Flockler                          | UI widget          | 3     |
| glomex                            | Video player       | 3     |
| Infogram                          | UI widget          | 3     |
| Kapa.ai                           | Customer support   | 3     |
| Localize                          | Translation        | 3     |
| Lucky Orange                      | Analytics          | 3     |
| Magento                           | E-commerce         | 3     |
| MetaSlider                        | WordPress plugin   | 3     |
| Nitro                             | Ads & tags         | 3     |
| OpenWeb                           | Comments           | 3     |
| optAd360                          | Ads & tags         | 3     |
| Paddle                            | Payments           | 3     |
| Pagefind                          | Search engine      | 3     |
| Petite-Vue                        | UI framework       | 3     |
| Pocus                             | Analytics          | 3     |
| PrimeNG                           | Component library  | 3     |
| Recharts                          | JS library         | 3     |
| Reka UI                           | Component library  | 3     |
| Sassy Social Share                | WordPress plugin   | 3     |
| SearchStax                        | Search engine      | 3     |
| Sierra                            | Customer support   | 3     |
| Simple Analytics                  | Analytics          | 3     |
| SiteGround Speed Optimizer        | WordPress plugin   | 3     |
| Smash Balloon                     | WordPress plugin   | 3     |
| Sonner                            | UI widget          | 3     |
| Supabase                          | Backend            | 3     |
| SuperNext                         | Video player       | 3     |
| Telegram Widgets                  | UI widget          | 3     |
| transitions.dev                   | UI widget          | 3     |
| tRPC                              | JS library         | 3     |
| Typeform                          | Forms & scheduling | 3     |
| UserReport                        | Analytics          | 3     |
| Vike                              | App framework      | 3     |
| Yieldlove                         | Ads & tags         | 3     |
| Adhese                            | Ads & tags         | 2     |
| Adyen                             | Payments           | 2     |
| Afterpay                          | Payments           | 2     |
| Apple Podcasts Embed              | UI widget          | 2     |
| Arcade                            | Product tours      | 2     |
| Ariakit                           | Component library  | 2     |
| Bunny Stream                      | Video player       | 2     |
| Caast                             | Video player       | 2     |
| Chatwoot                          | Customer support   | 2     |
| Discord Widget                    | UI widget          | 2     |
| Docusaurus                        | Site generator     | 2     |
| Dynamics 365 Marketing            | Analytics          | 2     |
| Ezoic                             | Ads & tags         | 2     |
| Flagsmith                         | A/B testing        | 2     |
| Flourish                          | UI widget          | 2     |
| Fly.io                            | Hosting platform   | 2     |
| Formidable Forms                  | WordPress plugin   | 2     |
| Ghost                             | CMS                | 2     |
| HeroUI                            | Component library  | 2     |
| Hydrogen                          | App framework      | 2     |
| Iconoir                           | Icon set           | 2     |
| Instafeed                         | UI widget          | 2     |
| Intelligems                       | A/B testing        | 2     |
| Ivory Search                      | WordPress plugin   | 2     |
| Jekyll                            | Site generator     | 2     |
| JivoChat                          | Customer support   | 2     |
| Jotform                           | Forms & scheduling | 2     |
| Juicer                            | UI widget          | 2     |
| LearnDash                         | WordPress plugin   | 2     |
| Lexical                           | Code editor        | 2     |
| MailerLite                        | Email & push       | 2     |
| Mantine                           | Component library  | 2     |
| Mediavine                         | Ads & tags         | 2     |
| Meilisearch                       | Search engine      | 2     |
| Naive UI                          | Component library  | 2     |
| Okta                              | Authentication     | 2     |
| OpenCms                           | CMS                | 2     |
| Page Builder by SiteOrigin        | WordPress plugin   | 2     |
| Pinterest Widgets                 | UI widget          | 2     |
| Poool                             | Paywall            | 2     |
| PrimeVue                          | Component library  | 2     |
| Quasar                            | Component library  | 2     |
| Railway                           | Hosting platform   | 2     |
| Read the Docs                     | Hosting platform   | 2     |
| Render                            | Hosting platform   | 2     |
| Responsive Lightbox               | WordPress plugin   | 2     |
| Royal Addons for Elementor        | WordPress plugin   | 2     |
| Safe SVG                          | WordPress plugin   | 2     |
| Shaka Player                      | Video player       | 2     |
| ShopMy                            | Ads & tags         | 2     |
| Spreaker                          | UI widget          | 2     |
| Statamic                          | CMS                | 2     |
| tagDiv Composer                   | WordPress plugin   | 2     |
| Tailwind Plus                     | Component library  | 2     |
| Tidio                             | Customer support   | 2     |
| Tolstoy Comments                  | Comments           | 2     |
| Userflow                          | Product tours      | 2     |
| Vaul                              | UI widget          | 2     |
| visx                              | JS library         | 2     |
| VitePress                         | Site generator     | 2     |
| WebEngage                         | Email & push       | 2     |
| Wisepops                          | Forms & scheduling | 2     |
| WPFront Scroll Top                | WordPress plugin   | 2     |
| Zoho Forms                        | Forms & scheduling | 2     |
| Airbrake                          | Monitoring         | 1     |
| Ally                              | Accessibility      | 1     |
| Ashby                             | Hiring             | 1     |
| Basin                             | Forms & scheduling | 1     |
| Blogger                           | CMS                | 1     |
| Borlabs Cookie                    | Cookie consent     | 1     |
| Braintree                         | Payments           | 1     |
| CivicPlus                         | CMS                | 1     |
| CleanTalk                         | WordPress plugin   | 1     |
| Coral                             | Comments           | 1     |
| coss ui                           | Component library  | 1     |
| Craft CMS                         | CMS                | 1     |
| Crowdin                           | Translation        | 1     |
| Decagon                           | Customer support   | 1     |
| Drift                             | Customer support   | 1     |
| Eleventy                          | Site generator     | 1     |
| Elm                               | App framework      | 1     |
| Eventbrite                        | Forms & scheduling | 1     |
| FlyingPress                       | WordPress plugin   | 1     |
| Fontshare                         | Font service       | 1     |
| Formspree                         | Forms & scheduling | 1     |
| Global-e                          | E-commerce         | 1     |
| Guideflow                         | Product tours      | 1     |
| HERE Maps                         | Maps               | 1     |
| Honeybadger                       | Monitoring         | 1     |
| Hostinger                         | Hosting platform   | 1     |
| Ibexa                             | CMS                | 1     |
| Inkeep                            | Customer support   | 1     |
| Loox                              | Reviews            | 1     |
| Lovable                           | AI builder         | 1     |
| Mapbox                            | Maps               | 1     |
| Mintlify                          | Website builder    | 1     |
| Mithril                           | UI framework       | 1     |
| Olark                             | Customer support   | 1     |
| Open Props                        | CSS framework      | 1     |
| OpenReplay                        | Monitoring         | 1     |
| Orama                             | Search engine      | 1     |
| Page scroll to id                 | WordPress plugin   | 1     |
| PageFly                           | Website builder    | 1     |
| Pico CSS                          | CSS framework      | 1     |
| Pirsch                            | Analytics          | 1     |
| Polymer                           | JS library         | 1     |
| Preline                           | Component library  | 1     |
| PrimeReact                        | Component library  | 1     |
| Privy                             | Authentication     | 1     |
| Qwik                              | App framework      | 1     |
| Raygun                            | Monitoring         | 1     |
| Razorpay                          | Payments           | 1     |
| Recharge                          | Payments           | 1     |
| Redo                              | E-commerce         | 1     |
| REVIEWS.io                        | Reviews            | 1     |
| Shopify Forms                     | Forms & scheduling | 1     |
| Silverstripe                      | CMS                | 1     |
| Sphinx                            | Site generator     | 1     |
| StackBlitz                        | Code editor        | 1     |
| STOQ                              | E-commerce         | 1     |
| Strapi                            | CMS                | 1     |
| Stytch                            | Authentication     | 1     |
| Tom Select                        | UI widget          | 1     |
| Transifex                         | Translation        | 1     |
| UI SDK                            | Component library  | 1     |
| Umbraco                           | CMS                | 1     |
| vBulletin                         | CMS                | 1     |
| WalkMe                            | Product tours      | 1     |
| Web Awesome                       | Component library  | 1     |
| WP Statistics                     | Analytics          | 1     |
| WP-Optimize                       | WordPress plugin   | 1     |
| Yotpo Loyalty                     | E-commerce         | 1     |
