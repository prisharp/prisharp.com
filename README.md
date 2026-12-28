# Prisharp

See the tech behind any site, in one click. Prisharp is a browser extension for Chromium browsers and Firefox: click it on any page for the technologies the site is built with, and the evidence for each.

## Technologies

Each one is detected only from evidence it alone leaves, and the popup shows that evidence. Missing one? [Request it](https://github.com/prisharp/prisharp.com/issues/new?template=technology.yml), or add it yourself as [`apps/extension`](apps/extension#add-a-technology) explains.

<!-- technologies:start -->

Prisharp detects 1097 technologies in 44 categories. See them all on [prisharp.com](https://prisharp.com/docs/technologies/).

<!-- technologies:end -->

## Load the dev version

The dev version is the extension as it is on `main`, ahead of the store and not yet released. It may have bugs, so use the store version for everyday browsing.

1. On [prisharp.com](https://prisharp.com), open the menu beside "Add to Chrome" and choose "Download the dev version (.zip)", or press Shift+A.
2. Unzip it.
3. Open `chrome://extensions` and turn on Developer mode.
4. Click "Load unpacked" and choose the folder.

## Develop

A [Vite+](https://viteplus.dev) monorepo:

| App                                | What it is                                                      |
| ---------------------------------- | --------------------------------------------------------------- |
| [`apps/extension`](apps/extension) | The extension                                                   |
| [`apps/web`](apps/web)             | [prisharp.com](https://prisharp.com) and its docs               |
| [`apps/workbench`](apps/workbench) | The crawl of popular sites and the head-to-head with Wappalyzer |

```bash
pnpm install
pnpm dev        # the site
pnpm ready      # check, test and build everything
```

## License

MIT
