# apnadeen.com

The website of the Apna Deen app, served by GitHub Pages from this repository's `main` branch at
https://apnadeen.com (domain setup: `docs/domain/apnadeen.com.md` in the app repository).

| File | What it is |
|---|---|
| `index.html` | Landing page, English |
| `ur/index.html` | Landing page, Urdu |
| `about/`, `sources/` (and `ur/about/`, `ur/sources/`) | About page and Sources and methods page |
| `privacy.html`, `terms.html` | Privacy policy and terms of use (linked from the app and Google Play) |
| `style.css` | Styles shared by the landing pages |
| `fonts/` | Noto Nastaliq Urdu (SIL Open Font License 1.1), cut down to the letters the pages use |
| `img/` | Screenshots, icons and social-preview images (from the Play Store graphics) |
| `404.html`, `robots.txt`, `sitemap.xml` | Not-found page and files for search engines |
| `CNAME` | Tells GitHub Pages to serve the site at `apnadeen.com`. Don't delete it |
| `data/hadeethenc/` | HadeethEnc.com hadiths with explanations, one gzipped JSON per app language, downloaded by the app; written by `tool/hadeethenc/build.py publish` in the app repository. Text unchanged, as HadeethEnc's terms require |

Plain HTML and CSS: no build step. Preview locally with

```bash
python3 -m http.server 8792
```

and open http://127.0.0.1:8792/.

## After changing the Urdu text

The Urdu font only contains the letters the pages already use. If new Urdu text shows in a different font, rebuild
`fonts/nastaliq-ur.woff2` from the full Noto Nastaliq Urdu font (https://github.com/notofonts/nastaliq) with
fontTools (`pip install fonttools brotli`):

```bash
python3 -c "import re;import glob;t=''.join(open(f).read() for f in glob.glob('**/*.html',recursive=True));print(''.join(sorted({c for c in t if '؀'<=c<='ۿ' or 'ﭐ'<=c<='﻿'}))+' 0123456789.,:()-۰۱۲۳۴۵۶۷۸۹«»،؛؟۔')" > /tmp/chars.txt
pyftsubset NotoNastaliqUrdu.ttf --text-file=/tmp/chars.txt --layout-features='*' --name-IDs='*' --name-languages='*' --flavor=woff2 --output-file=fonts/nastaliq-ur.woff2
```

Update `lastmod` in `sitemap.xml` when a page changes.

Google Play buttons carry a tag (`&referrer=utm_source%3Dapnadeen.com%26utm_medium%3Dwebsite%26utm_campaign%3D<page>`) so
Play Console shows installs that came from each page; give new pages their own `utm_campaign`.
