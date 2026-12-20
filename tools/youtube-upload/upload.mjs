#!/usr/bin/env node
/* Uploads finished videos to YouTube with the YouTube Data API v3. Videos are PRIVATE unless told otherwise.

   Usage:
     node upload.mjs <video.mp4 | project folder> ... [options]
     node upload.mjs --all [name-filter ...] [options]      every products/** /out/*.mp4 not uploaded yet

   Options:
     --privacy private|unlisted|public   default: private
     --title "..."                       default: the deck's title (one video only)
     --playlist <playlist id>            add each uploaded video to this playlist
     --category <id>                     default: 27 (Education)
     --no-captions  --no-thumbnail       skip those steps
     --dry-run                           show what would be uploaded, send nothing
     --force                             upload again even if a record of an upload exists
     --finish                            for videos already uploaded: add a thumbnail or captions that failed earlier
     --channel <name>                    upload to another channel: keeps its own sign-in (.token.<name>.json) and its
                                         own upload records (<name>.youtube.<name>.json); also YT_CHANNEL=<name>
     --who                               sign in if needed, print which YouTube channel uploads go to, and stop

   For each video it uploads the MP4, then (if found next to it) the thumbnail and the captions, and
   writes <name>.youtube.json beside the MP4 with the video id, so a second run skips it.
   Setup (once): see README.md. No dependencies; Node 20 or later. */
import { createServer } from 'node:http';
import { createHash, randomBytes } from 'node:crypto';
import { execFile } from 'node:child_process';
import { chmodSync, closeSync, existsSync, openSync, readFileSync, readSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const products = join(here, '..', '..', 'products');
const SECRET = process.env.YT_CLIENT_SECRET || join(here, 'client_secret.json');
const VALUE = new Set(['--privacy', '--title', '--playlist', '--category', '--channel']);
const argv = process.argv.slice(2);
const flags = {}, pos = [];
for (let i = 0; i < argv.length; i++) {
  if (VALUE.has(argv[i])) flags[argv[i]] = argv[++i];
  else if (argv[i].startsWith('--')) flags[argv[i]] = true;
  else pos.push(argv[i]);
}
// no --channel: the original channel, with .token.json and <name>.youtube.json as before
const CHANNEL = flags['--channel'] || process.env.YT_CHANNEL || '';
if (CHANNEL && !/^[a-z0-9][a-z0-9_-]{0,39}$/i.test(CHANNEL)) die(`--channel must be a short name of letters, digits, - or _, not "${CHANNEL}"`);
const TOKEN = join(here, CHANNEL ? `.token.${CHANNEL}.json` : '.token.json');
const SCOPES = ['https://www.googleapis.com/auth/youtube.upload', 'https://www.googleapis.com/auth/youtube.force-ssl'];
const CHUNK = 32 * 1024 * 1024; // a multiple of 256 KiB, as resumable uploads require

const privacy = flags['--privacy'] || 'private';
if (!['private', 'unlisted', 'public'].includes(privacy)) die(`--privacy must be private, unlisted or public, not "${privacy}"`);
function die(msg) { console.error(msg); process.exit(1); }

// ---------------------------------------------------------------- which videos
function mp4sIn(dir) { const out = join(dir, 'out'); return existsSync(out) ? readdirSync(out).filter(f => f.endsWith('.mp4')).map(f => join(out, f)) : []; }
function allVideos() {
  const list = [];
  for (const p of readdirSync(products).sort()) {
    const dir = join(products, p);
    if (!statSync(dir).isDirectory()) continue;
    list.push(...mp4sIn(dir));
    for (const q of readdirSync(dir).filter(n => /^part/.test(n)).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))) list.push(...mp4sIn(join(dir, q)));
  }
  return list;
}
let videos;
if (flags['--who']) videos = [];
else if (flags['--all']) videos = allVideos().filter(v => !pos.length || pos.some(f => basename(v).includes(f)));
else {
  if (!pos.length) die('usage: node upload.mjs <video.mp4 | project folder> ... | --all   (see the top of this file)');
  videos = pos.flatMap(p => { const a = resolve(p); if (!existsSync(a)) die(`not found: ${p}`); return statSync(a).isDirectory() ? mp4sIn(a) : [a]; });
}
if (!videos.length && !flags['--who']) die('no videos found');
if (flags['--title'] && videos.length > 1) die('--title only makes sense with one video');

// ---------------------------------------------------------------- what to say about each
const first = (...paths) => paths.find(p => existsSync(p));
const strip = s => s.replace(/<[^>]+>/g, '').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim();
function describe(mp4) {
  const out = dirname(mp4), project = dirname(out), stem = mp4.replace(/\.mp4$/, '');
  const deckHtml = first(join(project, 'deck', 'index.html'));
  const html = deckHtml ? readFileSync(deckHtml, 'utf8') : '';
  const outline = first(join(project, 'OUTLINE.md'));
  const md = outline ? readFileSync(outline, 'utf8') : '';
  let title = flags['--title'] || (html.match(/<title>([^<]*)<\/title>/) || [])[1] || (md.match(/^# (.+)$/m) || [])[1] || basename(stem);
  title = strip(title);
  const part = basename(project).match(/^part(\d+)$/);
  if (part && !flags['--title'] && !/part\s*\d/i.test(title)) title += `, part ${part[1]}`;
  // a blurb: the deck's intro paragraph, else the outline's subtitle line
  const blurb = strip((html.match(/<div class="intro">[\s\S]*?<p>([\s\S]*?)<\/p>/) || [])[1] || (md.match(/^### (.+)$/m) || [])[1] || '').replace(/`/g, ''); // YouTube shows backticks as they are
  const chapFile = first(`${stem}.chapters.txt`, join(out, 'chapters.txt'));
  let chapters = chapFile ? readFileSync(chapFile, 'utf8').trim() : '';
  // YouTube reads 75:10 as a wrong time: past an hour, every stamp is written h:mm:ss
  const stamp = /^(?:(\d+):)?(\d+):(\d\d)(?=\s)/;
  const secs = l => { const m = l.match(stamp); return m ? (+(m[1] || 0)) * 3600 + (+m[2]) * 60 + (+m[3]) : -1; };
  if (chapters.split('\n').some(l => secs(l) >= 3600)) chapters = chapters.split('\n').map(l => { const t = secs(l); return t < 0 ? l : l.replace(stamp, `${Math.floor(t / 3600)}:${String(Math.floor(t / 60) % 60).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`); }).join('\n');
  // YouTube shows chapters only when the first is 0:00, there are three or more, and each is 10 s or longer
  let description = [blurb, chapters && `Chapters\n${chapters}`].filter(Boolean).join('\n\n').replace(/[<>]/g, '');
  while (Buffer.byteLength(description) > 4900) description = description.slice(0, -200);
  return {
    mp4, stem, title: title.replace(/[<>]/g, '').slice(0, 100), description,
    srt: flags['--no-captions'] ? null : first(`${stem}.srt`) || null,
    thumb: flags['--no-thumbnail'] ? null : first(`${stem}.thumbnail.png`, `${stem}.png`, join(out, 'thumbnail.png'), join(out, 'thumbnail.jpg'), join(project, 'deck', 'thumb.jpg')) || null,
    record: `${stem}.youtube${CHANNEL ? `.${CHANNEL}` : ''}.json`,
  };
}

// ---------------------------------------------------------------- sign in (OAuth 2.0, loopback, PKCE)
function client() {
  if (!existsSync(SECRET)) die(`Missing ${SECRET}\nCreate an OAuth client of type "Desktop app" in Google Cloud, download its JSON, and save it there. See README.md.`);
  const j = JSON.parse(readFileSync(SECRET, 'utf8')); const c = j.installed || j.web;
  if (!c || !c.client_id) die(`${SECRET} is not an OAuth client file`);
  return c;
}
async function tokenRequest(params) {
  const r = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(params) });
  const j = await r.json();
  if (!r.ok) throw new Error(`sign-in failed: ${j.error} ${j.error_description || ''}`);
  return j;
}
function saveToken(t) { writeFileSync(TOKEN, JSON.stringify(t, null, 1)); chmodSync(TOKEN, 0o600); }
async function signIn(c) {
  const verifier = randomBytes(48).toString('base64url'), state = randomBytes(16).toString('hex');
  const challenge = createHash('sha256').update(verifier).digest('base64url');
  const code = await new Promise((ok, fail) => {
    const srv = createServer((req, res) => {
      const u = new URL(req.url, 'http://127.0.0.1');
      if (u.pathname !== '/') { res.writeHead(404).end(); return; }
      const good = u.searchParams.get('state') === state && u.searchParams.get('code');
      res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' }).end(good ? 'Signed in. You can close this tab.' : `Sign-in did not complete: ${u.searchParams.get('error') || 'bad response'}`);
      const redirect = `http://127.0.0.1:${srv.address().port}`; // read before close(): address() is null afterwards
      srv.close();
      good ? ok({ code: good, redirect }) : fail(new Error(`sign-in did not complete: ${u.searchParams.get('error') || 'bad response'}`));
    });
    srv.listen(0, '127.0.0.1', () => {
      const redirect = `http://127.0.0.1:${srv.address().port}`;
      const url = 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: c.client_id, redirect_uri: redirect, response_type: 'code', scope: SCOPES.join(' '), access_type: 'offline', prompt: 'select_account consent', state, code_challenge: challenge, code_challenge_method: 'S256' });
      console.log(`Opening your browser to sign in to YouTube${CHANNEL ? ` for --channel ${CHANNEL}` : ''}. Pick the account and channel to upload to. If it does not open, visit:\n${url}\n`);
      execFile(process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'explorer' : 'xdg-open', [url], () => {});
    });
  });
  const t = await tokenRequest({ client_id: c.client_id, client_secret: c.client_secret || '', code: code.code, code_verifier: verifier, grant_type: 'authorization_code', redirect_uri: code.redirect });
  const tok = { refresh_token: t.refresh_token, access_token: t.access_token, expires: Date.now() + (t.expires_in - 60) * 1000 };
  saveToken(tok);
  return tok;
}
let tok = null;
async function access() {
  const c = client();
  if (!tok && existsSync(TOKEN)) tok = JSON.parse(readFileSync(TOKEN, 'utf8'));
  if (!tok || !tok.refresh_token) tok = await signIn(c);
  if (Date.now() > (tok.expires || 0)) {
    try {
      const t = await tokenRequest({ client_id: c.client_id, client_secret: c.client_secret || '', refresh_token: tok.refresh_token, grant_type: 'refresh_token' });
      tok = { ...tok, access_token: t.access_token, expires: Date.now() + (t.expires_in - 60) * 1000 }; saveToken(tok);
    } catch (e) { console.log(`${e.message}; signing in again`); tok = await signIn(c); }
  }
  return tok.access_token;
}

// ---------------------------------------------------------------- API calls
async function api(url, init = {}) {
  const r = await fetch(url, { ...init, headers: { authorization: `Bearer ${await access()}`, ...(init.headers || {}) } });
  const text = await r.text();
  let j = null; try { j = text ? JSON.parse(text) : null; } catch { /* not JSON */ }
  if (!r.ok) {
    const e = new Error(`${r.status} ${j?.error?.message || text.slice(0, 300)}`);
    e.status = r.status; e.reason = j?.error?.errors?.[0]?.reason; throw e;
  }
  return j;
}
async function whoAmI() {
  const ch = (await api('https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true'))?.items?.[0];
  return ch ? `${ch.snippet.title} (https://www.youtube.com/channel/${ch.id})` : 'this Google account has no YouTube channel';
}
let shown = false;
async function showChannel() { if (shown) return; shown = true; console.log(`Channel: ${await whoAmI()}${CHANNEL ? `   [--channel ${CHANNEL}]` : ''}`); }
const sleep = ms => new Promise(r => setTimeout(r, ms));

async function uploadVideo(v) {
  const size = statSync(v.mp4).size;
  const meta = { snippet: { title: v.title, description: v.description, categoryId: String(flags['--category'] || 27), defaultLanguage: 'en', defaultAudioLanguage: 'en' }, status: { privacyStatus: privacy, selfDeclaredMadeForKids: false, embeddable: true } };
  const start = await fetch('https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status&notifySubscribers=false', {
    method: 'POST', headers: { authorization: `Bearer ${await access()}`, 'content-type': 'application/json; charset=UTF-8', 'x-upload-content-type': 'video/mp4', 'x-upload-content-length': String(size) }, body: JSON.stringify(meta),
  });
  if (!start.ok) { const t = await start.text(); let m = t; try { m = JSON.parse(t).error.message; } catch { /* keep text */ } throw new Error(`could not start the upload: ${start.status} ${m}`); }
  const session = start.headers.get('location');
  const fd = openSync(v.mp4, 'r');
  try {
    let offset = 0, tries = 0;
    while (true) {
      const len = Math.min(CHUNK, size - offset), buf = Buffer.alloc(len);
      readSync(fd, buf, 0, len, offset);
      let r;
      try {
        r = await fetch(session, { method: 'PUT', headers: { 'content-length': String(len), 'content-range': `bytes ${offset}-${offset + len - 1}/${size}` }, body: buf });
      } catch (e) { r = { status: 599, headers: new Headers(), text: async () => e.message }; }
      if (r.status === 200 || r.status === 201) return JSON.parse(await r.text());
      if (r.status === 308) { const range = r.headers.get('range'); offset = range ? +range.split('-')[1] + 1 : offset; tries = 0; process.stdout.write(`\r  uploading ${Math.floor(offset / size * 100)}%  `); continue; }
      if ([500, 502, 503, 504, 599].includes(r.status) && tries < 8) {
        await sleep(Math.min(60000, 1000 * 2 ** tries++));
        // ask the server how much it has, and carry on from there
        const q = await fetch(session, { method: 'PUT', headers: { 'content-length': '0', 'content-range': `bytes */${size}` } }).catch(() => null);
        if (q && (q.status === 200 || q.status === 201)) return JSON.parse(await q.text());
        if (q && q.status === 308) { const range = q.headers.get('range'); offset = range ? +range.split('-')[1] + 1 : 0; }
        continue;
      }
      throw new Error(`upload failed: ${r.status} ${(await r.text()).slice(0, 300)}`);
    }
  } finally { closeSync(fd); }
}
async function setThumbnail(id, file) {
  const type = file.endsWith('.png') ? 'image/png' : 'image/jpeg';
  await api(`https://www.googleapis.com/upload/youtube/v3/thumbnails/set?videoId=${id}&uploadType=media`, { method: 'POST', headers: { 'content-type': type }, body: readFileSync(file) });
}
async function addCaptions(id, file) {
  const b = `b${randomBytes(12).toString('hex')}`;
  const body = Buffer.concat([
    Buffer.from(`--${b}\r\ncontent-type: application/json; charset=UTF-8\r\n\r\n${JSON.stringify({ snippet: { videoId: id, language: 'en', name: 'English', isDraft: false } })}\r\n--${b}\r\ncontent-type: application/octet-stream\r\n\r\n`),
    readFileSync(file), Buffer.from(`\r\n--${b}--\r\n`),
  ]);
  await api('https://www.googleapis.com/upload/youtube/v3/captions?part=snippet&uploadType=multipart', { method: 'POST', headers: { 'content-type': `multipart/related; boundary=${b}` }, body });
}
async function addToPlaylist(id, playlist) {
  await api('https://www.googleapis.com/youtube/v3/playlistItems?part=snippet', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ snippet: { playlistId: playlist, resourceId: { kind: 'youtube#video', videoId: id } } }) });
}

// the local viewer sends a rendered video to YouTube once its file is deleted: it reads the link from deck/video.json
function tellViewer(mp4, url) {
  if (CHANNEL) return; // the viewer links to the original channel only
  const meta = join(dirname(dirname(mp4)), 'deck', 'video.json');
  if (!existsSync(meta)) return;
  try { writeFileSync(meta, JSON.stringify({ ...JSON.parse(readFileSync(meta, 'utf8')), youtube: url }) + '\n'); } catch { /* leave it */ }
}

// ---------------------------------------------------------------- run
if (flags['--who']) { await showChannel(); process.exit(0); }
const todo = [];
for (const mp4 of videos) {
  const v = describe(mp4);
  if (existsSync(v.record) && !flags['--force']) {
    const rec = JSON.parse(readFileSync(v.record, 'utf8'));
    if (!flags['--finish']) { console.log(`skip  ${basename(mp4)}: already uploaded (${rec.url})`); continue; }
    // --finish: add the thumbnail or captions an earlier run could not, without uploading the video again
    if (!flags['--dry-run']) await showChannel();
    if (flags['--dry-run']) { console.log(`${basename(mp4)}: would add${v.thumb && !rec.thumbnail ? ' thumbnail' : ''}${v.srt && !rec.captions ? ' captions' : ''}`); continue; }
    if (v.thumb && !rec.thumbnail) try { await setThumbnail(rec.id, v.thumb); rec.thumbnail = true; console.log(`${basename(mp4)}: thumbnail set`); } catch (e) { console.log(`${basename(mp4)}: thumbnail not set: ${e.message}`); }
    if (v.srt && !rec.captions) try { await addCaptions(rec.id, v.srt); rec.captions = true; console.log(`${basename(mp4)}: captions added`); } catch (e) { console.log(`${basename(mp4)}: captions not added: ${e.message}`); }
    writeFileSync(v.record, JSON.stringify(rec, null, 1) + '\n');
    continue;
  }
  todo.push(v);
}
if (flags['--dry-run']) {
  for (const v of todo) console.log(`\n${basename(v.mp4)}  (${(statSync(v.mp4).size / 1e6).toFixed(0)} MB)\n  title:      ${v.title}\n  privacy:    ${privacy}\n  thumbnail:  ${v.thumb || 'none'}\n  captions:   ${v.srt || 'none'}\n  description:\n${v.description.split('\n').map(l => '    ' + l).join('\n')}`);
  console.log(`\n${todo.length} to upload, nothing sent (dry run)`);
  process.exit(0);
}
if (todo.length) await showChannel();
let ok = 0;
for (const v of todo) {
  console.log(`\n${basename(v.mp4)} → "${v.title}" (${privacy})`);
  let id;
  try { id = (await uploadVideo(v)).id; }
  catch (e) {
    console.error(`\n  ${e.message}`);
    if (/quota|uploadLimitExceeded|exceeded the number of videos/i.test(e.message)) { console.error('  The upload limit is used up (YouTube counts it over a rolling day). Run this again later: finished uploads are skipped.'); break; }
    continue;
  }
  const rec = { id, url: `https://youtu.be/${id}`, title: v.title, privacy, uploaded: new Date().toISOString(), thumbnail: false, captions: false };
  writeFileSync(v.record, JSON.stringify(rec, null, 1) + '\n');
  console.log(`\r  uploaded: ${rec.url}`);
  tellViewer(v.mp4, rec.url);
  if (v.thumb) try { await setThumbnail(id, v.thumb); rec.thumbnail = true; console.log('  thumbnail set'); } catch (e) { console.log(`  thumbnail not set: ${e.message}`); }
  if (v.srt) try { await addCaptions(id, v.srt); rec.captions = true; console.log('  captions added'); } catch (e) { console.log(`  captions not added: ${e.message}`); }
  if (flags['--playlist']) try { await addToPlaylist(id, flags['--playlist']); rec.playlist = flags['--playlist']; console.log('  added to playlist'); } catch (e) { console.log(`  not added to playlist: ${e.message}`); }
  writeFileSync(v.record, JSON.stringify(rec, null, 1) + '\n');
  ok++;
}
console.log(`\n${ok} uploaded${todo.length - ok ? `, ${todo.length - ok} not uploaded` : ''}`);
