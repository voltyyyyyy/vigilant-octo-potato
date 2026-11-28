# TAISP Notes

The course index is at the site root. SC1302 Ethics is at /sc1302/ and builds from the Markdown in ethics/. The SC2500 course at /sc2500/ builds 41 course pages with pre-rendered KaTeX, local SVG illustrations, lesson navigation, and browser-side search.

Run `npm ci`, `npm run build`, and `npm run check` for a clean build and link verification. Run `npm run dev -- --ip 127.0.0.1` for a loopback-only Cloudflare Workers preview.

The interactive Probability Lab lives at /sc2500/labs/. Workers redirects preserve earlier lesson and lab links.

The static asset directory is `dist`. The existing public Worker is `taisp-notes`. Before any deployment, confirm the account, check whether that Worker already exists, and confirm the intended audience and access controls. A default Workers URL can be publicly reachable.


## Enable shared discussions

The static build includes course formats and displays an unavailable message when the comments API has no backend. For shared discussions, use the following setup on the existing `taisp-notes` Worker in the account that owns `taisp-notes.voltyyyyyy2001.workers.dev`.

1. Run `npx wrangler whoami` and `npx wrangler deployments list --name taisp-notes` to confirm the intended account and read access to the existing Worker. If access is denied, use a session already authorized to manage it or ask the account owner to run the setup.
2. In **Workers & Pages → D1**, select an existing database dedicated to these comments, or create `taisp-notes-comments` within the free allocation. Copy its database ID. Copy `wrangler.d1.example.jsonc` to `wrangler.d1.production.jsonc`, fill in the database ID and name, and retain the existing Worker’s production settings and any bindings when preparing the update. The binding name must be `COMMENTS_DB`. The local production config is ignored by Git.
3. Run `npm ci`, `npm run build`, and `npm run check`. Apply the schema with `npx wrangler d1 migrations apply COMMENTS_DB --remote --config wrangler.d1.production.jsonc`.
4. Run `npx wrangler deploy --config wrangler.d1.production.jsonc --dry-run`, then, once the Worker and configuration match, `npx wrangler deploy --config wrangler.d1.production.jsonc`. Check both course homes and the two public read endpoints, `/api/comments/sc2500` and `/api/comments/sc1302`. Initial feeds may be empty.

The dashboard can run the schema SQL in the D1 console. If you use the CLI migration command, let it apply the schema and track it for future migrations. Uploading `dist` by itself updates the course formats but leaves discussion unavailable. The API runs from `comments-worker.mjs` with the `ASSETS` and `COMMENTS_DB` bindings.

## Moderate comments

In the same D1 database’s **Console**, list the pending comments:

```sql
SELECT id, course, display_name, body, datetime(created_at / 1000, 'unixepoch') AS submitted_utc
FROM comments
WHERE status = 'pending'
ORDER BY created_at, id;
```

Replace `123` with the reviewed ID. Approve or reject using one of these statements:

```sql
UPDATE comments SET status = 'approved' WHERE id = 123 AND status = 'pending';
UPDATE comments SET status = 'rejected' WHERE id = 123 AND status = 'pending';
```

To take down an approved comment, update its status to `rejected`. Public reads only return approved comments from the requested course, with up to 50 latest entries. The API stores comment text, optional display name, course, timestamp and moderation state. It does not collect email addresses or store raw IPs. The shared quota is 12 submissions per course in 10 minutes, and identical recent text in the same course is rejected.

For local D1 testing, copy the template to `wrangler.d1.local.jsonc`, set a UUID used only for local testing, and apply migrations with `--local` using that config before running `wrangler dev` with the same config. Keep test comments in the local database.

Run the D1 preview on port 8791 and the default static preview on port 8792, then run node test-discussion.mjs. The test removes its own rows from the local database.
