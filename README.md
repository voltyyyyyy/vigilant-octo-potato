# TAISP Notes

The course index is at the site root. SC1302 Ethics is at /sc1302/ and builds from the Markdown in ethics/. The SC2500 course at /sc2500/ builds 41 course pages with pre-rendered KaTeX, local SVG illustrations, lesson navigation, and browser-side search.

Run `npm ci`, `npm run build`, and `npm run check` for a clean build and link verification. Run `npm run dev -- --ip 127.0.0.1` for a loopback-only Cloudflare Workers preview.

The interactive Probability Lab lives at /sc2500/labs/. Workers redirects preserve earlier lesson and lab links.

The static asset directory is `dist`. The existing public Worker is `taisp-notes`. Before any deployment, confirm the account, check whether that Worker already exists, and confirm the intended audience and access controls. A default Workers URL can be publicly reachable.

