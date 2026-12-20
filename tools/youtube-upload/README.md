# youtube-upload

Uploads finished videos to YouTube through the YouTube Data API. **Every upload is private unless you pass `--privacy`.**

## Setup (once)

1. In the [Google Cloud console](https://console.cloud.google.com/), create a project and enable **YouTube Data API v3**.
2. Under **APIs & Services → OAuth consent screen**, set it up as *External*, and add your own Google account as a test user.
3. Under **Credentials → Create credentials → OAuth client ID**, choose **Desktop app**. Download the JSON and save it here as `client_secret.json`.
4. Run any upload. Your browser opens once to ask for permission; the token is saved here as `.token.json`.

Both files are secrets and are ignored by git. While the consent screen is in "Testing", Google expires the sign-in after 7 days and the script asks you to sign in again.

## Use

```
cd tools/youtube-upload
node upload.mjs ../../products/never-late --dry-run     # show title, description, files; send nothing
node upload.mjs ../../products/never-late               # upload, private
node upload.mjs --all                                   # every products/**/out/*.mp4 not uploaded yet
node upload.mjs --all pause-and --playlist PLxxxx       # filter by name, add to a playlist
node upload.mjs video.mp4 --privacy unlisted --title "My title"
node upload.mjs --all --finish                          # add thumbnails or captions that failed earlier
```

For each video it sends the MP4 (resumable, in 32 MB pieces), then the thumbnail and the `.srt` captions if they sit next to it, and writes `<name>.youtube.json` beside the MP4 with the video id. A second run skips anything with that record; `--force` uploads again.

- **Title**: the deck's title (with ", part N" for multi-part series).
- **Description**: the deck's intro paragraph, then the chapter list. YouTube shows chapters when the first is `0:00`, there are at least three, and each lasts 10 s or more.
- **Category**: Education (27). Not marked as made for kids. Subscribers are not notified.

## Another channel

Give it a short name with `--channel` (or `YT_CHANNEL=name`):

```
node upload.mjs --channel second --who                  # sign in once, choosing that account or brand channel; prints the channel
node upload.mjs ../../products/never-late --channel second
```

Each name keeps its own sign-in in `.token.<name>.json` and its own records in `<video>.youtube.<name>.json`, so a video already on the first channel still uploads to the second. Without `--channel` nothing changes: `.token.json` and `<video>.youtube.json` as before. Only uploads to the original channel are written into `deck/video.json` for the viewer. Every run prints the channel before it uploads.

The same `client_secret.json` works for any account that is a test user on the OAuth consent screen. For a channel owned by an account that isn't, either add that account as a test user, or point `YT_CLIENT_SECRET` at another project's client file. Upload limits are per channel; the API quota is per Google Cloud project.

## Limits

- Google limits uploads per project per day. When the limit is hit the script stops and tells you; run it again the next day.
- Custom thumbnails and videos over 15 minutes need a verified channel (youtube.com/verify).
- Check Google's current documentation on whether uploads from a new, unaudited API project can be made public later; the rule has changed more than once.
