# Workbench

The crawl of popular sites and the head-to-head with Wappalyzer, kept apart from the extension that ships. It reads the extension's catalog, `detect` and `collect` from the `extension` package, so what it measures is what the extension does. Run every command below from this folder.

```bash
pnpm install
pnpm test       # the crawl's and the benchmark's own tests
```

The browser comes from Playwright, a dev dependency of this app only.

## Measure it against Wappalyzer

`pnpm bench` visits the sites in [`bench/sites.json`](bench/sites.json) with both Prisharp and Wappalyzer, and scores each tool's precision, recall and version accuracy against verdicts checked by hand in [`bench/verdicts.json`](bench/verdicts.json), each with the evidence it rests on, by the rules in [`bench/DEFINITIONS.md`](bench/DEFINITIONS.md). The latest score is in [`bench/README.md`](bench/README.md). Wappalyzer is downloaded from the Chrome Web Store on each run and never committed, its tracking is turned off so it sends nothing back, and its fingerprints are never read: it shows where to look, and each verdict quotes the file, header or global in the saved page that decides it. Each site is opened twice, once refusing its cookie banner and once accepting it, and the score is given by group of sites, such as small WordPress sites or news and media, on a test set and on a holdout that no new signal is ever written from. `pnpm bench:pick` lists the candidates for each group from the saved crawl, by what each page shows on its face and never by what either tool found; [`bench/SITES.md`](bench/SITES.md) says which were kept and why. After adding verdicts, `pnpm bench --score` scores again without visiting the sites.

`pnpm look` opens the same sites without Wappalyzer and reads each one the way the extension does, at load, 2, 5 and 10 seconds later, and once more after the cookie banner is answered, as when the popup opens. `pnpm look --score` prints what each later look adds over the one at load, judged against the same verdicts, and the time `collect` takes; `pnpm look --cookies` prints what reading cookie names would add.

## Find where a technology is used

`pnpm crawl` visits the top 10,000 sites of a public ranking, the Tranco list kept in [`crawl/sites.json`](crawl/sites.json), less those left out below, once a month each, as an ordinary browser would. For each it saves what the page loaded to a folder for the month, such as `node_modules/.cache/crawl/2026-12`, never committed: its files, headers, the text of its scripts and stylesheets, its HTML, and the names of its globals, classes, attributes and element keys. A full crawl takes about five hours and stops and resumes where it left off; `pnpm crawl --retry` visits again, once, the sites that didn't open, and `pnpm crawl:keep` leaves those out until then. A crawl that runs past the end of its month goes on with `--month`, as `pnpm crawl --month 2027-01`. `pnpm crawl --list sample` visits instead the 1,000 smaller sites in [`crawl/sample.json`](crawl/sample.json), drawn at random from ranks 100,001 to 1,000,000 of the same list by `pnpm crawl --draw <csv>`.

Adult, betting, lottery, piracy, malware and scam sites are left out of both lists. `null` stands in the place of each, so the others keep their rank. They were found in December 2026 on [HaGeZi's blocklists](https://github.com/hagezi/dns-blocklists) and Cloudflare's filter for families, and by what their saved pages say, and looked over by hand: ordinary sites on those lists, such as file hosts, dating apps and sports news, stay. When one that isn't known yet is opened, `leaveOut` in [`scripts/shown.mjs`](scripts/shown.mjs) tells it by its address, its title or its description, the crawl keeps nothing of its page, and it prints the address at the end. Put `null` in its place in the list, as for one found by hand, and run `pnpm crawl --report` again.

The saved crawl is kept between sessions in private repositories: the list of what is kept, which site shows what, and the pages of December 2026 in [`prisharp/crawl`](https://github.com/prisharp/crawl), cloned next to this one, and the pages of each later month in one of its own, such as `prisharp/crawl-2027-01`, as GitHub asks for less than 5 GB in each. Create the month's repository, private, before its first `pnpm crawl:keep`, which packs the saved sites of every month not yet kept and pushes them, and `pnpm crawl:restore` unpacks the newest month kept whole, or another with `--month 2026-12`. A month takes about 8 GB unpacked.

The commands below read the newest month in which every site of both lists was visited, so a crawl under way changes nothing until it ends. `--month` names another. The search, `--unknown`, `--check` and `--report <id>` never read the benchmark's holdout sites.

- `pnpm crawl --search 'js\.driftt\.com'` lists the saved sites where a regex matches, with the text around it. `--in resources,scripts` looks only in those fields, and `--list sample` only in the smaller sites, or `--list sites` in the top 10,000.
- `pnpm crawl --report <id>` runs the catalog on every saved site, offline, and lists the sites that show one technology, with the evidence. It reads each page as saved, so a technology added after the crawl is checked without visiting any site again.
- `pnpm colors` reads the colors of every logo in the extension and writes them to `apps/web/src/technologies/colors.json`, for the charts on prisharp.com. Run it after a logo is added or changed.
- `pnpm crawl --report` writes how many sites show each technology to [`crawl/README.md`](crawl/README.md), the same counts to `crawl/counts.json` and to a file for the month in `crawl/months`, and to [`crawl/pages.json`](crawl/pages.json) the numbers each technology page on prisharp.com draws, with the 10 most visited sites as examples, or half of a technology's sites when it has fewer than 20. The pages are built from `counts.json` and `pages.json`. It reads every finished month again with today's catalog, so all are counted by the same rules, and stops when a kept month isn't on this machine; `--month` reads one alone, and an older one writes only its own files. Which site shows which technology goes to the private `prisharp/crawl`, never here: `shown.json` for the newest month, and `results/2026-12.json` for each month, with both lists, the versions and the day of each visit. `pnpm crawl:keep` pushes them. `pnpm pages` writes `crawl/pages.json` again from that list, without reading the saved sites, after a technology gets a page or a company is added to the pages' table. `pnpm combinations` does the same for [`crawl/combinations.json`](crawl/combinations.json), how many of the top sites use two or three technologies together, which prisharp.com/stacks draws, with up to 10 example sites each, only from those `pages.json` already names. There, sites that show nearly the same technologies count as one, so a company with a site for each country counts once: two with at least 12 each that share 85% of them, or two with one name, such as shop.com and shop.co.uk, that share half. Each site is counted once, though several addresses can lead to it. One that shows on far more sites than it could is a false positive to look at.
- With two finished months or more, `pnpm crawl --report` also writes `crawl/changes.json`: how many sites showed each technology in each month and the one before, by the rule in [`scripts/compare.mjs`](scripts/compare.mjs). It counts only sites that showed their own page in both months, not an error or a block page, and only what the saved page says. prisharp.com/trends lists the biggest changes of the newest month from it, on the top sites. Say that a technology rose or fell from this file alone, never from the counts of two months in `crawl/months`.

## Once a month, by hand

After the month's crawl, look over the catalog for technologies that have announced they are shutting down, or that their makers no longer support, starting with those in `crawl/counts.json` on the most sites. Give each an `ending`, with its date and the official page that says so, as the top of [`categories.js`](../extension/src/catalog/categories.js) describes. Open the `source` of each one already marked, in case its date moved.

## Add technologies from the crawl

- `pnpm crawl --unknown` lists what 2 or more saved sites load or show that no technology in the catalog matches, most sites first: third-party hosts, packages served by jsDelivr, cdnjs, unpkg and esm.sh, WordPress plugins, Shopify apps, `generator` meta tags, response headers and globals. It leaves out the site's own hosts, the hosts of vendors already in the catalog, headers every site sends, globals the browser or a bundler leaves, and the consent APIs (`__tcfapi`, `__uspapi`, `__gpp`) every consent tool sets. On a domain many companies serve from, such as cloudfront.net or googleapis.com, it names the host instead. It writes the list to `node_modules/.cache/crawl-unknown.md`, never committed, with two sites for each. What shows with a technology already found on 90% of its sites, or on 65% of them and 5 times as often as that technology shows on any site, is listed apart as likely that technology's own: a new signal for it rather than a new technology. WordPress plugins and Shopify apps always show with their platform, so they stay in the first list. `--min 5` lists only what shows on 5 or more sites. `--list sample` reads only the smaller sites, or `--list sites` the top 10,000, and writes a list of its own, such as `crawl-unknown-sample.md`. `--again` ranks again from what the last run of the same list read, without reading every site.
- `pnpm crawl --check <id>` runs one technology on every saved site, offline, and passes it when:
  - it's found on at least 2 sites other than its own website, from the top 10,000, the smaller sites, or one of each;
  - on each of them, from a name it gives itself, such as its files, a global, an element, a header or a meta tag, or from words in the page's text on a site that loads the vendor's files;
  - none of its files is already claimed by another technology, other than one it implies, a CDN, a CMS or a hosting platform.

  - or, when the saved sites are too few, it was opened on 2 live sites, as below.

  It lists each site with the evidence, and the sites to open live when a match came only from words in the page's text. Give several ids, as `--check plyr,fontshare`, to check a batch in one pass.

- `pnpm live <id> <url> <url>` is for a technology too new or too rare for the saved crawl. It opens each address, reads it the way the extension does, and records the sites in [`crawl/live.json`](crawl/live.json), with the date and the evidence, when the technology shows on at least 2 of them. The same rules hold: neither site is its own, it's found from a name it gives itself, and none of its files is another technology's. The two are different hosts, neither belongs to its makers, and each chose it: a tool that the sites' shared platform adds by itself doesn't count. The command can't tell those last two, so a person looks at them. Streamdown was left out this way on 26 December 2026, as both sites ran on Mintlify, whose banner is made with it.

A technology that fails the check is not added: it's listed in an issue until it passes. Only the owner can allow an exception, for one named technology at a time, and an earlier exception is no reason for another. Each is listed here with what it was found on:

- coss ui, allowed on 26 December 2026: on 1 site in the saved crawl, cal.com, whose design system it is, and opened live on bklit.com and maple.dev.
- Skullet, allowed on 29 December 2026: in the saved crawl only from words in the code of 1 site, sparkpostmail.com, which now opens bird.com, and opened live on heroicons-animated.com, lapse.hackclub.com and bird.com.
- Rust, allowed on 29 December 2026: in the saved crawl only from a word in the scripts of 9 sites, `__wbindgen_`, which the Rust tool wasm-bindgen writes, and opened live on discord.com/login, suno.com and benw.is. Scripts of nine embedded tools that have the word are left out.
- Untitled UI design kit, allowed on 29 December 2026: only from the `--untitled-ui` color names in the stylesheets of 6 sites in the saved crawl, all built with Webflow: bill.com, classlink.com, commonlit.org, menlosecurity.com, webpt.com and weticket.com. infoniqa.com has them too, past the part of its stylesheet the check reads.

A new technology passes `pnpm crawl --check` before it's added. In each batch, 1 in 10 of them, picked at random, is also opened live on a site that uses it, and `pnpm bench` runs before each release.

## Layout

```
scripts/
  crawl.mjs       visit, search, report on and check against the saved crawl
  candidates.mjs  what the saved sites load that no technology claims, and the checks
  live.mjs        a technology opened on live sites, for one the crawl has too few of
  answer.mjs      whether a site showed its own page, or an error or a block page
  compare.mjs     how a month compares with the one before
  months.mjs      the months of the crawl, on this machine and in prisharp/crawl
  shown.mjs       which site shows which technology, and which sites aren't named
  pages.mjs       what the technology pages need from that list
  combinations.mjs  which technologies the top sites use together
  keep.mjs        pack and restore the saved crawl
  store.mjs       the private repositories it is kept in, one for each month
  bench.mjs       the head-to-head with Wappalyzer
  pick.mjs        the candidate sites for each of the benchmark's groups
  look.mjs        what each later look at a page adds
test/           their tests
bench/          the head-to-head with Wappalyzer: sites, verdicts, results and the rules
crawl/          the sites the crawl visits, how many show each technology, and
                the counts of each month in months/
```

What the scripts save goes to `node_modules/.cache`, never committed. A copy saved before the crawl moved here, under `apps/extension/node_modules/.cache`, moves with `mv apps/extension/node_modules/.cache apps/workbench/node_modules/.cache` from the root of the repository. Pages saved before the months were kept apart, straight in `.cache/crawl`, are December 2026's: from `apps/workbench/node_modules/.cache`, run `mv crawl 2026-12 && mkdir crawl && mv 2026-12 crawl/`.
