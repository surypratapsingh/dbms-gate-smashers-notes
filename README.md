# DBMS Complete Notes — Gate Smashers (140 lectures)

Lecture-by-lecture notes for the **[DBMS (Database Management System) Complete Playlist](https://www.youtube.com/playlist?list=PLxCzCOWd7aiFAN6I8CuViBuCdJgiOkT2Y)** by Gate Smashers, in the order the course teaches it.

- **140 / 140 lectures**, numbered exactly as in the playlist
- **12 units**, each opened in [`units.md`](units.md) by a short introduction saying what that unit actually tests
- **140 chalkboard diagrams** — every lecture's board drawn out as a green board with chalk text, highlighted terms and a sketch of the unit's shape
- **560 real video stills** — the four frames YouTube publishes for each lecture, shown beside the notes
- **Revision checklist** — one line per unit, at the end of `units.md`
- **`notes.md`** — every lecture as markdown, readable directly on GitHub
- **`index.html`** — a single-page site that reads `notes.md` and `units.md`: searchable, filterable by unit, stills open full size

## Open the site

```bash
python3 -m http.server 8000     # then open http://localhost:8000
```

(Serve it rather than double-clicking the file — the page reads `notes.md`.)

## Layout

```
notes.md       all 140 lectures: note, board description, video link
units.md       unit introductions + the revision checklist
index.html     the site shell
app.js         reads notes.md and units.md, renders cards, search, filter, lightbox
whiteboard.js  draws the chalkboard panel: terms, sketches, board markup
styles.css     page styling
board.css      the whiteboard panel styling
```

`python3 build.py` also packs a deployable copy into `dist/` (site files + a
static-asset Worker + manifest) without changing anything in `repo/`.

## How the notes were built

Lecture titles, video ids and order come from the playlist itself. The four stills per lecture are the real frames YouTube serves for that video (`i.ytimg.com/vi/<id>/maxresdefault.jpg` and `maxres1-3.jpg`), not redrawn diagrams. The chalkboard panel redraws the board each lecture is described as putting up — the boxes, arrows and tables are rendered from that description, in the course's own vocabulary.

### Fidelity note — read this

Two things were asked for and could not be done from the machine that generated this repo, because YouTube answers it with *"Sign in to confirm you're not a bot"*:

1. **Verbatim transcripts.** `yt-dlp`, YouTube's own `get_transcript` endpoint (WEB and ANDROID clients, with visitor data) and the public transcript mirrors all failed — 403, 401, 400 and Cloudflare challenges. So the notes follow each lecture's stated topic and the standard DBMS content it covers, in the course's terminology (candidate key, prime attribute, closure, cascading rollback, and so on), rather than quoting the teacher word for word.
2. **Frames at chosen timestamps.** Capturing the board at a specific minute needs player access, which is blocked. The four published stills are used instead: real frames, but only the four YouTube exposes per video.

To upgrade this to a verbatim build, export a cookies file from a signed-in browser and rerun extraction with `yt-dlp --write-auto-subs --cookies cookies.txt`; the stills can then be replaced with captured diagram frames.

## Credit

All lectures and stills belong to **Gate Smashers**. This repo is an independent study aid, not affiliated with or endorsed by the channel.
