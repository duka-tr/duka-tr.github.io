**English** · [Türkçe](README.tr.md)

<p align="center">
  <img src="assets/img/duka/logo.svg" alt="duka.tr logo" width="96" height="96">
</p>

<h1 align="center">duka.tr</h1>

**Source of the [duka.tr](https://duka.tr) website: the home page, app pages and privacy policies.**

duka.tr builds simple apps and web tools that keep your data on your own devices; many are open source. This
repository is the site that presents them. What goes on the site, and how it is written, follows the
[duka.tr guidelines](https://github.com/duka-tr/.github/blob/main/GUIDELINES.md). It is plain HTML and CSS with one small script, served by GitHub Pages. There is no build
step, no framework, no external fonts, no cookies, no analytics and no trackers.

**Live:** [duka.tr](https://duka.tr)

---

## Pages

| Path | Page |
| --- | --- |
| [`/`](https://duka.tr/) | Home page: principles and products, newest first |
| [`/duo/`](https://duka.tr/duo/) | [Duo](https://github.com/duka-tr/duo), file and message sharing between your devices, Windows and Android |
| [`/duo/privacy/`](https://duka.tr/duo/privacy/) | Duo privacy policy (linked from the app) |
| [`/scan-read/`](https://duka.tr/scan-read/) | [ScanRead](https://github.com/duka-tr/scan-read), on-device screen translation for Android |
| [`/scan-read/privacy/`](https://duka.tr/scan-read/privacy/) | ScanRead privacy policy (linked from the app) |
| `/scanread/`, `/scanread/privacy/` | Old ScanRead addresses; they redirect to the new ones because released apps link to them |
| [`/keyway/`](https://duka.tr/keyway/) | [KeyWay](https://github.com/duka-tr/keyway), password vault for Windows (Microsoft Store) |
| [`/keyway/privacy/`](https://duka.tr/keyway/privacy/) | KeyWay privacy policy (Partner Center privacy policy URL) |
| [`/keyway/terms/`](https://duka.tr/keyway/terms/) | KeyWay terms of use |
| [`/keyway/server/`](https://duka.tr/keyway/server/) | KeyWay Server, shared vaults for teams; a separate product, not open source |
| [`/diff/`](https://duka.tr/diff/) | [Diff](https://github.com/duka-tr/diff), served from its own repository |
| [`/diff/privacy/`](https://duka.tr/diff/privacy/) | Diff privacy policy, kept in the Diff repository (it uses this site's styles) |
| [`/games/`](https://duka.tr/games/) | Browser games (Sancaktar). Not linked from the other pages for now |
| `404.html` | "Page not found" page for the whole domain |

`/diff/` is not in this repository. GitHub Pages serves the `duka-tr/diff` project site under this domain. Its
privacy page loads `/assets/css/style.css`, `lang.js` and `theme.js` from here, so keep those paths stable.

## Privacy

The site follows the same rules as the apps:

- No cookies, analytics, tracking pixels, external fonts or third-party scripts.
- Every page has a Content Security Policy that allows only files from duka.tr itself, so nothing can be loaded
  from another server by accident.
- The only things stored in the browser are the language you pick with the **EN / TR** buttons (`duka.lang`) and
  a light or dark theme you pick with the theme button (`duka.theme`), both in `localStorage`. Nothing is stored if
  you never press them, and going back to the automatic theme removes `duka.theme`.

## Theme

Pages follow the system's light or dark setting. The round button after **EN / TR** cycles automatic → light →
dark; `assets/js/theme.js` sets the choice as `<html data-theme>` before the page is drawn, and `style.css` puts it
above the system setting. When you add dark colors, write them twice, as the existing blocks do: once inside
`@media (prefers-color-scheme: dark)` under `:root:not([data-theme="light"])`, and once under
`:root[data-theme="dark"]`. Without JavaScript the button is hidden and pages follow the system.

## Languages

Every page is in English and Turkish. Both languages are in the same HTML file, and `assets/js/lang.js` picks one
before the page is drawn:

1. `#english` or `#turkce` in the URL (the privacy policy uses these anchors),
2. the language the visitor chose earlier with the **EN / TR** buttons,
3. the browser's language list,
4. English.

Without JavaScript the pages are shown in English, and the privacy policy shows both languages.

Marking text in HTML:

```html
<p data-l="en">Translate the text on your screen.</p>
<p data-l="tr">Ekrandaki metni çevirin.</p>

<!-- Inline, inside a single element -->
<h2><span data-l="en">Support</span><span data-l="tr">Destek</span></h2>

<!-- Page title and aria-labels -->
<html lang="en" data-title-en="…" data-title-tr="…">
<nav aria-label="Main menu" data-aria-en="Main menu" data-aria-tr="Ana menü">
```

## Running locally

The pages use root-relative paths (`/assets/css/style.css`), so serve the repository root over HTTP instead of opening
the files directly:

```sh
python -m http.server 8000
# or
npx serve .
```

Then open <http://localhost:8000>. `/diff/` will not work locally because it lives in another repository.

## Deployment

GitHub Pages publishes the `main` branch as is. `CNAME` sets the custom domain, and `.nojekyll` turns off Jekyll so
that every file, including `.well-known/`, is served unchanged. A push to `main` is live within a few minutes.

## Adding an app page

Names, page sections and texts follow the [guidelines](https://github.com/duka-tr/.github/blob/main/GUIDELINES.md)
(sections 3 and 9). The address is the repository name: `duka.tr/<repo>/`.

1. Create `<repo>/index.html`, starting from `duo/index.html`: shared header, language and theme buttons and footer.
2. Add the icon as `assets/img/<repo>/logo.svg`, plus `icon-512.png` for `apple-touch-icon` and `og:image`, and the
   screenshots, one per language (`-en`, `-tr`).
3. Give the page its own accent color with a body class, like `theme-duo` in `assets/css/style.css`.
4. Put the privacy policy at `<repo>/privacy/` (and terms of use at `<repo>/terms/`), starting from
   `duo/privacy/index.html`.
5. Add a product card at the top of the list on the home page (`#apps`), and the pages to `sitemap.xml`. The footer
   and `404.html` do not list products, so they stay the same. A product that is not open source gets no GitHub
   button; its second button links to where it can be downloaded.
6. Add the product's name to `NOTICE`, and a line to the organization profile,
   [`duka-tr/.github` → `profile/README.md`](https://github.com/duka-tr/.github/blob/main/profile/README.md).

## Project structure

```
.
├── index.html                Home page
├── 404.html                  Not-found page for the whole domain
├── duo/
│   ├── index.html            Duo page
│   └── privacy/index.html    Duo privacy policy
├── scan-read/
│   ├── index.html            ScanRead page
│   └── privacy/index.html    ScanRead privacy policy
├── scanread/                 Old ScanRead addresses, redirecting to scan-read/
├── keyway/
│   ├── index.html            KeyWay page
│   ├── privacy/index.html    KeyWay privacy policy
│   ├── terms/index.html      KeyWay terms of use
│   └── server/index.html     KeyWay Server page
├── games/
│   ├── index.html            Games page (not linked for now)
│   └── sancaktar/            Sancaktar, a browser game
├── assets/
│   ├── css/style.css         Shared styles, light and dark themes, per-app accent colors
│   ├── js/lang.js            English / Turkish language selection
│   ├── js/theme.js           Automatic / light / dark theme selection
│   ├── js/games.js           Opens a game over the games page
│   ├── js/redirect.js        Sends an old address to the new one, keeping the #fragment
│   └── img/                  One folder per product: duka/, duo/, scan-read/, keyway/, diff/, games/
│                             (logo.svg for the header and favicon, icon PNG for sharing previews)
├── docs/images/              Social preview image for GitHub
├── .well-known/security.txt  Contact for security reports
├── favicon.ico               duka.tr logo for pages that name no icon of their own
├── robots.txt, sitemap.xml   Search engine hints
├── CNAME                     Custom domain for GitHub Pages
└── LICENSE, NOTICE
```

## Support and contact

- Report problems with the site in [Issues](https://github.com/duka-tr/duka-tr.github.io/issues). Report problems
  with an app in that app's repository.
- Contact: [support@duka.tr](mailto:support@duka.tr)

## Contributing

Fixes for typos, translations and accessibility are welcome as pull requests. Please keep the site dependency-free.
Every visible text needs both an English and a Turkish version. See the [contributing guide](https://github.com/duka-tr/.github/blob/main/CONTRIBUTING.md) for the ground
rules, and report security issues privately as described in the [security policy](https://github.com/duka-tr/.github/blob/main/SECURITY.md).

## License

Copyright 2026 duka.tr. The code is licensed under the [Apache License 2.0](LICENSE).

The product names, logos and screenshots are not covered by the license; see [NOTICE](NOTICE).
