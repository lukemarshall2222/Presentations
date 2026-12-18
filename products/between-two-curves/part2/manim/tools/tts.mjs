#!/usr/bin/env node
/* Narration builder for the Manim project (adapted from the Remotion one in rtic-guide).
   Reads narration/FNN.txt (a '# FNN · title' line, then the voiceover with {sN} cues and <gap N> silences),
   calls the ElevenLabs CLI (text-to-speech convert_with_timestamps), and writes
     audio/FNN.mp3   the narration
     audio/FNN.js    window.NARR["FNN"] = {duration, cues, gaps, words, ...}
   Unchanged text + model + voice is skipped. Run tools/timing.mjs afterwards to rebuild timing.json.
   Usage: node tools/tts.mjs [--final] [--force] [--voice clyde|george|<id>] [FNN ...] */
import { readFileSync, writeFileSync, existsSync, readdirSync, mkdirSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const VOICES = {
  clyde: 'wyWA56cQNU2KqUW4eCsI',  // Clyde, Voice Library: deep British narrator
  george: 'JBFqnCBsd6RMkjVDRZzb', // George, premade British narrator
};
const CONFIG = {
  voice: 'clyde',
  testModel: 'eleven_multilingual_v2',
  finalModel: 'eleven_v4',
  outputFormat: 'mp3_44100_128',
};

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
// the API key lives in .env (git-ignored); the elevenlabs CLI reads ELEVENLABS_API_KEY from the environment
try { process.loadEnvFile(join(root, '.env')); } catch { /* no .env: the CLI's own sign-in is used */ }
const args = process.argv.slice(2);
const flag = f => args.includes(f);
const voiceIdx = args.indexOf('--voice');
const voiceArg = voiceIdx >= 0 ? args[voiceIdx + 1] : CONFIG.voice;
const voiceId = VOICES[voiceArg.toLowerCase()] || voiceArg;
const voiceName = Object.keys(VOICES).find(k => VOICES[k] === voiceId) || voiceId;
const only = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--voice');
const model = flag('--final') ? CONFIG.finalModel : CONFIG.testModel;
const outDir = join(root, 'audio');
mkdirSync(outDir, { recursive: true });
const narr = join(root, 'narration');
const SCENES = readdirSync(narr).filter(f => /^F\d\d\.txt$/.test(f)).sort()
  .map(f => ({ id: f.slice(0, 3), vo: readFileSync(join(narr, f), 'utf8') }));
const spoken = s => s;   // the narration is already written in spoken form (numbers as words)

// "{gather} Call it C." -> plain text plus the character offset of each cue
function parse(raw) {
  const body = raw.split('\n').filter(l => !l.trim().startsWith('#')).join(' ').replace(/\s+/g, ' ').trim();
  const cues = {};
  let plain = '';
  const re = /\{([a-z0-9_-]+)\}\s*/gi;
  let last = 0, m;
  while ((m = re.exec(body))) {
    plain += body.slice(last, m.index);
    if (cues[m[1]] != null) throw new Error(`duplicate cue {${m[1]}}`);
    cues[m[1]] = plain.length;
    last = m.index + m[0].length;
  }
  plain = (plain + body.slice(last)).replace(/\s+/g, ' ').trim();
  // a cue placed before an audio tag ("{flip} [curious] ...") belongs to the first spoken word after it
  for (const k in cues) {
    let o = cues[k];
    while (o < plain.length && /[\s[<]/.test(plain[o])) o = plain[o] === '[' ? plain.indexOf(']', o) + 1 : plain[o] === '<' ? plain.indexOf('>', o) + 1 : o + 1;
    cues[k] = o;
  }
  return { plain, cues };
}

// "[curious] Is it true?" -> "Is it true?": what captions show and what at(word) searches
const untag = s => s.replace(/\[[^\]]*\]/g, ' ').replace(/\s+/g, ' ').trim();

function words(chars, starts, ends) {
  const out = [];
  let cur = '', s = null, e = null;
  chars.forEach((c, i) => {
    if (/\s/.test(c)) { if (cur) out.push({ w: cur, s, e }); cur = ''; s = null; }
    else { if (s == null) s = starts[i]; e = ends[i]; cur += c; }
  });
  if (cur) out.push({ w: cur, s, e });
  return out.map(w => ({ w: w.w, s: Math.round(w.s * 1000) / 1000, e: Math.round(w.e * 1000) / 1000 }));
}

// MP3 helpers (CBR 128 kbps, 44.1 kHz, MPEG-1 Layer III frames, as ElevenLabs returns them)
const BR = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320];
function frames(buf) {
  let i = 0;
  if (buf.slice(0, 3).toString() === 'ID3') i = 10 + ((buf[6] << 21) | (buf[7] << 14) | (buf[8] << 7) | buf[9]);
  const out = [];
  while (i + 4 <= buf.length && buf[i] === 0xff && (buf[i + 1] & 0xe0) === 0xe0) {
    const L = Math.floor(144000 * BR[(buf[i + 2] >> 4) & 15] / 44100) + ((buf[i + 2] >> 1) & 1);
    out.push(buf.subarray(i, i + L)); i += L;
  }
  // drop a leading Xing/Info header frame: it would carry the wrong frame count after joining
  if (out.length && /Xing|Info/.test(out[0].subarray(0, 64).toString('latin1'))) out.shift();
  return out;
}
// one silent frame: a valid header copied from the stream, empty side info and no main data
function silentFrame(like) {
  const h = Buffer.from(like.subarray(0, 4)); h[2] &= ~0x02; // no padding
  const f = Buffer.alloc(Math.floor(144000 * BR[(h[2] >> 4) & 15] / 44100)); h.copy(f, 0); return f;
}
const FRAME_S = 1152 / 44100;

function tts(text, prev, next) {
  const a = ['text-to-speech', 'convert_with_timestamps', '--voice-id', voiceId, '--model-id', model, '--output-format', CONFIG.outputFormat, '--text', text, '--format', 'json'];
  // eleven_v3 rejects request stitching; the other models use it to keep the delivery continuous across a gap
  if (prev && model !== 'eleven_v3') a.push('--previous-text', prev);
  if (next && model !== 'eleven_v3') a.push('--next-text', next);
  return JSON.parse(execFileSync('elevenlabs', a, { maxBuffer: 256 * 1024 * 1024 }).toString());
}

let spent = 0;
for (const sc of SCENES) {
  const id = sc.id;
  if (only.length && !only.includes(id)) continue;
  const { plain, cues } = parse(spoken(sc.vo));
  const hash = createHash('sha256').update([model, voiceId, CONFIG.outputFormat, plain].join('\n')).digest('hex').slice(0, 16);
  const metaPath = join(outDir, `${id}.js`), mp3Path = join(outDir, `${id}.mp3`);
  if (!flag('--force') && existsSync(mp3Path) && existsSync(metaPath) && readFileSync(metaPath, 'utf8').includes(`"hash": "${hash}"`)) {
    console.log(`${id}: unchanged, skipped`);
    continue;
  }
  process.stdout.write(`${id}: ${plain.length} chars, ${voiceName} on ${model} … `);
  // split at <gap N> markers; render each piece, then join the audio with N seconds of silence
  const GAP = /\s*<gap ([\d.]+)>\s*/g, pieces = [], gaps = [];
  { let last = 0, m; while ((m = GAP.exec(plain))) { pieces.push(plain.slice(last, m.index)); gaps.push(+m[1]); last = m.index + m[0].length; } pieces.push(plain.slice(last)); }
  const a = { characters: [], character_start_times_seconds: [], character_end_times_seconds: [] };
  const mp3 = [];
  let tOff = 0, r, lastFrame = null;
  const gapAt = [];
  pieces.forEach((pc, k) => {
    // an empty piece (a frame that ends on, or starts with, a <gap N>) needs no request: only its silence is kept
    if (pc.trim()) {
      r = tts(pc, pieces.slice(0, k).join(' ').trim() || null, pieces.slice(k + 1).join(' ').trim() || null);
      const fr = frames(Buffer.from(r.audio_base64, 'base64'));
      const al = r.alignment;
      if (a.characters.length) { a.characters.push(' '); a.character_start_times_seconds.push(tOff); a.character_end_times_seconds.push(tOff); }
      a.characters.push(...al.characters);
      a.character_start_times_seconds.push(...al.character_start_times_seconds.map(v => v + tOff));
      a.character_end_times_seconds.push(...al.character_end_times_seconds.map(v => v + tOff));
      mp3.push(...fr);
      tOff += fr.length * FRAME_S;
      lastFrame = fr[fr.length - 1];
    }
    if (k < gaps.length) {
      if (!lastFrame) throw new Error('a <gap N> cannot open a frame');
      const n = Math.round(gaps[k] / FRAME_S), sf = silentFrame(lastFrame);
      gapAt.push({ at: Math.round(tOff * 1000) / 1000, d: Math.round(n * FRAME_S * 1000) / 1000 });
      for (let i = 0; i < n; i++) mp3.push(sf); tOff += n * FRAME_S;
    }
  });
  if (pieces.length > 1) console.log(`\n  joined ${pieces.length} pieces with ${gaps.join(', ')} s of silence`);
  const heard = a.characters.join('');
  if (heard !== plain.replace(GAP, ' ').trim()) console.warn(`\n  warning: alignment text differs from input; cue times are approximate`);
  // a cue offset in the marked-up text -> index in the joined alignment (each <gap N> and its spaces became one ' ')
  const shift = off => { let d = 0; for (const m of plain.matchAll(GAP)) if (m.index < off) d += m[0].length - 1; return off - d; };
  const at = off => {
    const i = Math.min(shift(off), a.characters.length - 1);
    return Math.round(a.character_start_times_seconds[i] * 1000) / 1000;
  };
  const cueTimes = Object.fromEntries(Object.entries(cues).map(([k, off]) => [k, at(off)]));
  // a frame that ends on a <gap N> lasts until the silence ends
  const duration = Math.round(Math.max(a.character_end_times_seconds.at(-1), pieces.at(-1).trim() ? 0 : tOff) * 1000) / 1000;
  writeFileSync(mp3Path, pieces.length > 1 ? Buffer.concat(mp3) : Buffer.from(r.audio_base64, 'base64'));
  const meta = { id, model, voice: voiceName, voiceId, hash, duration, cues: cueTimes, gaps: gapAt, text: untag(plain.replace(GAP, ' ')), script: plain.replace(GAP, ' ').trim(), words: words(a.characters, a.character_start_times_seconds, a.character_end_times_seconds) };
  writeFileSync(metaPath, `window.NARR = window.NARR || {};\nwindow.NARR["${id}"] = ${JSON.stringify(meta, null, 1)};\n`);
  spent += plain.length;
  const qc = r.quality_check ? ` · quality_check ${JSON.stringify(r.quality_check)}` : '';
  console.log(`${duration.toFixed(1)} s · cues ${Object.entries(cueTimes).map(([k, v]) => `${k}@${v.toFixed(1)}`).join(' ')}${qc}`);
}
console.log(spent ? `Done. ~${spent} characters billed.` : 'Done. Nothing billed.');
