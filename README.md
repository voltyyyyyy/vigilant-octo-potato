# SC2500 Lecture Notes

This project builds 41 course pages with pre-rendered KaTeX, local SVG illustrations, lesson navigation, and browser-side search.

Run `npm ci`, `npm run build`, and `npm run check` for a clean build and link verification. Run `npm run dev -- --ip 127.0.0.1` for a loopback-only Cloudflare Workers preview.

The static asset directory is `dist`. The proposed Worker name is `sc2500-notes`. Before any deployment, confirm the account, check whether that Worker already exists, and confirm the intended audience and access controls. A default Workers URL can be publicly reachable.

