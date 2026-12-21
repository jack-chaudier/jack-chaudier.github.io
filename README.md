# jack-chaudier.github.io

My personal site: [jack-chaudier.github.io](https://jack-chaudier.github.io).

One HTML page, one stylesheet, and one small script for the light/dark toggle.
No build step, no web fonts, no third-party requests. Without JavaScript the
page follows the system colour scheme. GitHub Pages serves the repository root
from `main`.

| File | Purpose |
| :--- | :--- |
| `index.html` | The page |
| `style.css` | Styles, light and dark |
| `theme.js` | Theme toggle; remembers the choice in `localStorage` |
| `404.html` | Not-found page |
| `jack-gaffney.jpg` | Portrait |
| `favicon.ico`, `favicon.svg`, `apple-touch-icon.png` | Icons |
| `robots.txt`, `sitemap.xml` | For crawlers |

Preview locally:

```sh
python3 -m http.server 8000
```
