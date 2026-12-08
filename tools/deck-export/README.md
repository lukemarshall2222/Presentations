# deck-export

Turns a browser deck (`products/<name>/deck/`) into an MP4 for upload.

```
cd tools/deck-export
node export.mjs ../../products/never-late        # one deck
node export-all.mjs --list                       # what is done and what is left
node export-all.mjs                              # every deck without a video, one at a time
node export-all.mjs pause-and                    # only decks whose name contains this
```

Each run writes, in the project's `out/` folder:

- `<name>.mp4`: 1920×1080, 30 fps, narration and sound effects mixed in
- `<name>.chapters.txt`: timestamps to paste into the YouTube description
- `<name>.srt`: captions to upload as subtitles

How it works: the deck's own page is loaded in an iframe inside a Remotion composition. For each
video frame the right scene is mounted and its timeline is set to that exact time, so the picture
is what the deck shows. Scene lengths and gaps are read from the deck's player. Rendering runs at
about real time or faster; it needs network access for the deck's fonts and libraries.

`node_modules` is not tracked: run `npm install` here once on a fresh clone.
