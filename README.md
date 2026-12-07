# DBMS Complete Notes — Gate Smashers (140 lectures)

Lecture-by-lecture notes for the **[DBMS (Database Management System) Complete Playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y)** by Gate Smashers, in the order the course teaches it.

- **140 / 140 lectures**, numbered exactly as in the playlist
- **12 units** — foundations, keys, ER model, normalization, joins, relational algebra, SQL, subqueries, PL/SQL & views, transactions, indexing & B-trees, recovery & advanced
- **560 real video stills** — the four frames YouTube publishes for each lecture, shown beside the notes
- **`notes.md`** — every lecture as markdown, readable directly on GitHub
- **`index.html`** — a single-page site that parses `notes.md`: searchable, filterable by unit, stills open full size

## Open the site

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

(Serve it rather than double-clicking the file — the page reads `notes.md`.)

GitHub Pages ready: Settings → Pages → Deploy from branch → `main` / root.

## Layout

```
notes.md      all 140 lectures: note, board description, video link
index.html    the site shell
app.js        parses notes.md, renders cards, search, filter, lightbox
styles.css    styling
```

## How the notes were built

Lecture titles, video ids and order come from the playlist itself. The four stills per lecture are the real frames YouTube serves for that video (`i.ytimg.com/vi/<id>/maxresdefault.jpg` and `maxres1-3.jpg`), not redrawn diagrams.

### Fidelity note — read this

Two things were asked for and could not be done from the machine that generated this repo, because YouTube answers it with *"Sign in to confirm you're not a bot"*:

1. **Verbatim transcripts.** `yt-dlp`, YouTube's own `get_transcript` endpoint (WEB and ANDROID clients, with visitor data) and the public transcript mirrors all failed — 403, 401, 400 and Cloudflare challenges. So the notes follow each lecture's stated topic and the standard DBMS content it covers, in the course's terminology (candidate key, prime attribute, closure, cascading rollback, and so on), rather than quoting the teacher word for word.
2. **Frames at chosen timestamps.** Capturing the board at a specific minute needs player access, which is blocked. The four published stills are used instead: real frames, but only the four YouTube exposes per video.

To upgrade this to a verbatim build, export a cookies file from a signed-in browser and rerun extraction with `yt-dlp --write-auto-subs --cookies cookies.txt`; the stills can then be replaced with captured diagram frames.

## Credit

All lectures and stills belong to **Gate Smashers**. This repo is an independent study aid, not affiliated with or endorsed by the channel.
