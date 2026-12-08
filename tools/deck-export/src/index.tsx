/* Turns one browser deck into a video. The deck (its own index.html, player, scenes, audio) is the
   public folder of this bundle; it is loaded in an iframe and stepped frame by frame: for every video
   frame the right scene is mounted and its GSAP timeline is set to the exact time, so the picture is
   the same one the deck shows. The narration and sound effects are laid on the same clock. */
import React, {useLayoutEffect, useRef, useState} from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, continueRender, delayRender, registerRoot, staticFile, useCurrentFrame} from 'remotion';

export const FPS = 30;
const ADVANCE = 0.2; // the deck waits 200 ms after a frame ends before the next one
type Word = {w: string; s: number};
type Sfx = {name: string; t: number; gain: number};
export type Sc = {id: string; title: string; section: string; from: number; frames: number; total: number; audio: boolean; duration: number; words: Word[]; sfx: Sfx[]};
type Props = {scenes: Sc[]; title: string};

const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

/** Wait for the deck inside the iframe to be ready, then switch off everything that runs on its own clock. */
async function prepare(win: any) {
  for (let i = 0; i < 600 && !(win.Player && win.Reveal && win.Reveal.isReady && win.Reveal.isReady()); i++) await sleep(50);
  if (!win.Player) throw new Error('the deck did not load (no Player)');
  win.Player.opts.auto = false;
  win.Player.opts.sfx = false;
  win.HTMLMediaElement.prototype.play = function () { return Promise.resolve(); };
  win.Reveal.configure({transition: 'none', backgroundTransition: 'none', controls: false});
  const st = win.document.createElement('style');
  st.textContent = '#uiBar,#uiState,#uiCap,#uiGate,.reveal .controls{display:none!important}.reveal .slides section{transition:none!important}';
  win.document.head.appendChild(st);
  await win.document.fonts.ready;
  await sleep(100);
}

function show(win: any, id: string) {
  const st = win.Player.state;
  if (st && st.id === id) return;
  const section = win.Reveal.getSlides().find((s: any) => s.dataset.scene === id);
  if (!section) throw new Error(`no slide for ${id}`);
  win.Reveal.slide(win.Reveal.getIndices(section).h);
  if (!win.Player.state || win.Player.state.id !== id) win.Player.mount(section);
  win.Player.pause();
}

const Deck: React.FC<Props> = ({scenes}) => {
  const frame = useCurrentFrame();
  const ref = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const [boot] = useState(() => delayRender('deck load', {timeoutInMilliseconds: 120000}));
  const sc = scenes.find(s => frame >= s.from && frame < s.from + s.frames) || scenes[scenes.length - 1];

  useLayoutEffect(() => {
    if (!ready || !sc) return;
    const h = delayRender(`seek ${sc.id}`);
    const win: any = ref.current!.contentWindow;
    try {
      show(win, sc.id);
      win.Player.pause();
      win.Player.seek(Math.min((frame - sc.from) / FPS, sc.total));
    } catch (e) { console.error(e); }
    // the timeline is already set; give the browser one turn to lay it out
    let done = false;
    const go = () => { if (!done) { done = true; continueRender(h); } };
    win.requestAnimationFrame(() => win.requestAnimationFrame(go));
    setTimeout(go, 60);
  }, [frame, ready, sc]);

  return (
    <AbsoluteFill style={{background: '#000'}}>
      <iframe ref={ref} src={staticFile('index.html')} style={{width: 1920, height: 1080, border: 0}}
        onLoad={() => prepare(ref.current!.contentWindow).then(() => { setReady(true); continueRender(boot); })} />
      {scenes.map(s => (
        <React.Fragment key={s.id}>
          {s.audio ? <Sequence from={s.from} durationInFrames={Math.ceil(s.duration * FPS) + 2}><Audio src={staticFile(`audio/${s.id}.mp3`)} /></Sequence> : null}
          {s.sfx.map((e, i) => (
            <Sequence key={i} from={s.from + Math.round(e.t * FPS)} durationInFrames={150}><Audio src={staticFile(`sfx/${e.name}.mp3`)} volume={Math.min(1, e.gain * 0.5)} /></Sequence>
          ))}
        </React.Fragment>
      ))}
    </AbsoluteFill>
  );
};

/** Open the deck once, mount every scene, and read its real length and its sound-effect events. */
async function survey(): Promise<Props> {
  const f = document.createElement('iframe');
  f.style.cssText = 'position:fixed;left:0;top:0;width:1920px;height:1080px;border:0;opacity:0';
  f.src = staticFile('index.html');
  document.body.appendChild(f);
  await new Promise(r => f.addEventListener('load', r, {once: true}));
  const win: any = f.contentWindow;
  await prepare(win);
  const known = new Set<string>(win.SFX_LIST || []);
  const rec: Record<string, Sfx[]> = {};
  for (const id of Object.keys(win.SCENES)) {
    const s = win.SCENES[id], build = s.build;
    s.build = (tl: any, ctx: any) => {
      const orig = ctx.sfx; rec[id] = [];
      ctx.sfx = (name: string, t: number, gain = 1) => { if (known.has(name) && Number.isFinite(t)) rec[id].push({name, t: Math.max(0, t), gain}); orig(name, t, gain); };
      return build.call(s, tl, ctx);
    };
  }
  const scenes: Sc[] = [];
  let from = 0;
  for (const section of win.Reveal.getSlides()) {
    const id = section.dataset.scene;
    if (!id) continue;
    show(win, id);
    const total: number = win.Player.state.total;
    const n = (win.NARR || {})[id];
    const frames = Math.ceil((total + ADVANCE) * FPS);
    scenes.push({id, title: win.SCENES[id].title || id, section: section.dataset.section || '', from, frames, total, audio: !!n, duration: n ? n.duration : 0,
      words: n ? n.words.map((w: any) => ({w: w.w, s: w.s})) : [], sfx: (rec[id] || []).filter(e => e.t <= total)});
    from += frames;
  }
  const title = win.document.title;
  f.remove();
  return {scenes, title};
}

const Root: React.FC = () => (
  <Composition id="Deck" component={Deck} width={1920} height={1080} fps={FPS} durationInFrames={1} defaultProps={{scenes: [], title: ''} as Props}
    calculateMetadata={async () => {
      const props = await survey();
      const last = props.scenes[props.scenes.length - 1];
      return {durationInFrames: last ? last.from + last.frames + FPS : 1, props};
    }} />
);
registerRoot(Root);
