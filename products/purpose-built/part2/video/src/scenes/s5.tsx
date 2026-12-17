// Scenes for section 5: The organigram (S5-1 .. S5-4)
import React from 'react';
import {longShadows} from '@remotion/effects/long-shadows';
import {C, MONO, rgba, useS, Svg, In, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Bx, Flag, Place, LSvg, Org, ORG, ORG_E, Chev, rev, chain, polyAt, polyD, polyLen, ChipIcon, Rest, txt, clamp01, lerp, mix} from '../motifs';

const OX = 110, OY = 215;
const ALL = ['main', 'display', 'sensor', 'logging', 'rendering', 'sensorK', 'loggingK', 'text', 'images', 'gen', 'lcd', 'back', 'flash', 'par', 'pwm', 'spi'];
const Podium: React.FC<{w: number; x: number; y: number; o?: number}> = ({w, x, y, o = 1}) => (
  <path d={`M${x - w / 2 + 14},${y} L${x + w / 2 - 14},${y} L${x + w / 2},${y + 18} L${x - w / 2},${y + 18} Z`} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} strokeLinejoin="round" opacity={o} />
);

// S5-1: orders and answers along every edge; an error climbing the whole chain to Main
export const F12: React.FC = () => {
  const S = useS();
  const at: Record<string, string | number> = {
    main: '6.80s', display: '10.88s', sensor: '11.76s', logging: '12.56s', sensorK: S.at('11.76s', 8), loggingK: S.at('12.56s', 8), rendering: '15.20s',
    text: '17.12s', images: '18.52s', gen: '19.20s', lcd: '20.32s', back: '21.28s', flash: '26.40s', spi: '27.68s', par: '30.96s', pwm: '33.20s',
  };
  const frame = S.ease('3.52s', 16);
  const boss = S.ease('8.48s', 12);
  const ord = S.on('35.36s') ? (S.f - S.at('35.36s')) / 36 : -1;
  const ans = S.on('36.88s') ? (S.f - S.at('36.88s')) / 36 : -1;
  const errPath = chain(rev(ORG_E['flash-spi1']), rev(ORG_E['text-flash']), rev(ORG_E['rendering-text']), rev(ORG_E['display-rendering']), rev(ORG_E['main-display']));
  const e0 = S.at('39.20s'), e1 = S.at('41.28s');
  const et = S.f < e0 ? -1 : clamp01((S.f - e0) / (e1 - e0));
  // when the chevron passes each box (fractions along errPath)
  const L = polyLen(errPath);
  const cum = (n: number) => polyLen(chain(...[rev(ORG_E['flash-spi1']), rev(ORG_E['text-flash']), rev(ORG_E['rendering-text']), rev(ORG_E['display-rendering']), rev(ORG_E['main-display'])].slice(0, n))) / L;
  const passes: Record<string, number> = {flash: cum(1), text: cum(2), rendering: cum(3), display: cum(4), main: 1};
  const look: Record<string, any> = {};
  Object.entries(passes).forEach(([id, p]) => { if (et >= p - 0.01) look[id] = {lit: id === 'main' ? 0.6 : 0.5, ring: id === 'main' ? C.red : undefined, c: undefined}; });
  if (et >= 1) look.main = {lit: 0.4, ring: C.red};
  const edges = Object.keys(ORG_E).filter(e => !['flash-spi3', 'psn-flash', 'logging-psn'].includes(e));
  return (
    <>
      <div style={{position: 'absolute', left: 70, top: 120, width: 1780, height: 900, borderRadius: 24, border: `3px solid ${rgba(C.dim, 0.2)}`, opacity: frame}}>
        <div style={{position: 'absolute', right: 24, top: 16, ...txt(26, 700, rgba(C.dim, 0.8)), letterSpacing: 2, textTransform: 'uppercase'}}>organisation chart</div>
      </div>
      <Place x={OX} y={OY}>
        <Org ids={ALL} at={at} look={look} under={S.on('6.80s') ? <Podium x={700} y={72} w={lerp(220, 300, boss)} /> : null}>
          <LSvg>
            {ord >= 0 && ord < 1 ? edges.map(e => <Chev key={e} pts={ORG_E[e]} t={ord} c={C.blue} o={Math.sin(ord * Math.PI)} />) : null}
            {ans >= 0 && ans < 1 ? edges.map(e => <Chev key={e} pts={rev(ORG_E[e])} t={ans} c={C.teal} o={Math.sin(ans * Math.PI)} />) : null}
            {et >= 0 && et < 1 ? <Chev pts={errPath} t={et} c={C.red} s={1.5} /> : null}
            {et >= 0 ? <path d={polyD(errPath)} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - et)} opacity={0.6} /> : null}
          </LSvg>
        </Org>
      </Place>
      <Lb at="8.48s" x={OX + 830} y={OY + 10} s={28} c={C.dim} wt={600}>the boss</Lb>
      <Lb at="35.36s" x={1440} y={560} s={34} c={C.blue}>orders go down</Lb>
      <Lb at="36.88s" x={1440} y={640} s={34} c={C.teal}>answers come back up</Lb>
      <Lb at="39.20s" x={1440} y={720} s={34} c={C.red}>and so do errors</Lb>
    </>
  );
};

// S5-2: Rendering on a conductor's podium, its long shadow over its two users; rests taking turns
export const F13: React.FC = () => {
  const S = useS();
  const dimAll = S.ease('0.48s', 14);
  const keep = ['flash', 'text', 'images', 'rendering'];
  const lineL = S.ease('3.28s', 16), lineR = S.ease('4.96s', 16);
  const lift = S.ease('18.48s', 18);
  // shadow window: grows 18.48 .. 19.36, holds, fades out 21.52 .. 22.4
  const s0 = S.at('18.48s'), s1 = S.at('19.36s'), s2 = S.at('21.52s'), s3 = S.at('22.40s');
  const sh = S.f < s0 || S.f > s3 ? 0 : S.f < s1 ? (S.f - s0) / (s1 - s0) : S.f <= s2 ? 1 : 1 - (S.f - s2) / (s3 - s2);
  const fxOn = S.f >= s0 && S.f <= s3;
  const turn = S.on('23.16s');
  const decided = S.on('24.48s');
  const look: Record<string, any> = {};
  ALL.forEach(id => { look[id] = {o: keep.includes(id) ? (id === 'flash' ? 1 : lerp(1, 0.75, dimAll)) : lerp(1, 0.25, dimAll)}; });
  look.flash.lit = 0.4;
  if (lift > 0) look.rendering = {o: 0};
  // request dots (10.96 s), then one at a time (21.52 s .. )
  const req = S.on('10.96s') ? clamp01((S.f - S.at('10.96s')) / 20) : -1;
  const jostle = req >= 1 ? Math.sin((S.f - S.at('10.96s')) / 2.2) * 6 * (1 - S.lin('14.16s', 10)) : 0;
  const t1 = S.on('21.52s') ? clamp01((S.f - S.at('21.52s')) / 18) : -1;
  const t2 = turn ? clamp01((S.f - S.at('23.16s')) / 18) : -1;
  const ec: Record<string, string> = {};
  if (lineL > 0) ec['text-flash'] = C.gold;
  if (lineR > 0) ec['images-flash'] = C.gold;
  const RN = ORG.rendering;
  return (
    <>
      <Place x={OX} y={OY}>
        <Org ids={ALL} look={look} ec={ec}>
          <LSvg>
            {lineL > 0 ? <path d={polyD(rev(ORG_E['text-flash']))} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="200 200" strokeDashoffset={200 * (1 - lineL)} /> : null}
            {lineR > 0 ? <path d={polyD(rev(ORG_E['images-flash']))} fill="none" stroke={C.gold} strokeWidth={6} strokeDasharray="200 200" strokeDashoffset={200 * (1 - lineR)} /> : null}
            {req >= 0 && !S.on('21.52s') ? [ORG_E['text-flash'], ORG_E['images-flash']].map((pts, i) => { const [x, y] = polyAt(pts, req); return <circle key={i} cx={x + (req >= 1 ? (i ? jostle : -jostle) : 0)} cy={y} r={11} fill={C.gold} />; }) : null}
            {t1 >= 0 && t1 < 1 ? (() => { const [x, y] = polyAt(turn ? ORG_E['images-flash'] : ORG_E['text-flash'], turn ? t2 : t1); return <circle cx={x} cy={y} r={11} fill={C.gold} />; })() : null}
            {t2 >= 0 && t2 < 1 ? (() => { const [x, y] = polyAt(ORG_E['images-flash'], t2); return <circle cx={x} cy={y} r={11} fill={C.gold} />; })() : null}
            {S.on('21.52s') ? <Rest x={turn ? 70 : 330} y={520} c={C.text} /> : null}
          </LSvg>
          {/* the podium layer: Rendering lifted, casting its long shadow down and across its branch */}
          {lift > 0 ? (
            <Fx x={0} y={0} w={700} h={700} effects={fxOn ? [longShadows({length: Math.max(0, 540 * sh), angle: 130, color: '#4a6fa8', opacity: clamp01(0.55 * sh)})] : []}>
              <div style={{position: 'absolute', left: 300, top: RN.y + 74 - 10 * lift, width: 436 - 0, height: 22, opacity: lift}}>
                <div style={{width: 436, height: 22, boxSizing: 'border-box', background: '#3a404d', border: `3px solid ${C.slate}`, borderRadius: '4px 4px 8px 8px'}} />
              </div>
              <div style={{position: 'absolute', left: RN.x, top: RN.y - 12 * lift, width: RN.w, height: RN.h, transform: `perspective(600px) rotateX(${8 * lift}deg) scale(${1 + 0.06 * lift})`, transformOrigin: '50% 100%', boxSizing: 'border-box', borderRadius: 14, border: `4px solid ${C.blue}`, background: `linear-gradient(180deg, ${rgba(C.blue, 0.45)}, ${rgba(C.blue, 0.25)}), ${C.bg}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(31, 700, C.text)}}>Rendering</div>
            </Fx>
          ) : null}
        </Org>
      </Place>
      <Flag x={OX + 330} y={OY + 590} at="8.88s" c={decided ? C.green : C.red} s={26}>{decided ? '✓' : '!'}</Flag>
      <In at="14.16s" x={OX + 330} y={OY + 646}><Pill c={C.dim} s={26}>free?</Pill></In>
      <Lb at="10.96s" x={1430} y={560} w={420} s={32} c={C.red} wrap>two users can contend for one resource</Lb>
      <Lb at="18.48s" x={1430} y={300} w={420} s={32} c={C.blue} wrap>both have the same boss: Rendering</Lb>
      <Lb at="24.48s" x={1430} y={720} w={420} s={34} c={C.green} wrap>one boss decides who goes first</Lb>
    </>
  );
};

// S5-3: the flash's memory map with spare room for the serial number; two boss traces meeting (pause 1)
export const F14: React.FC = () => {
  const S = useS();
  const ids = [...ALL, 'psn'];
  const look: Record<string, any> = {};
  const lg = S.ease('14.72s', 12);
  if (lg > 0) look.logging = {lit: 0.5 * lg};
  const land = S.ease('26.60s', 22);
  const spiR = S.on('27.80s');
  if (S.on('26.60s')) look.flash = {ring: C.red, lit: 0.3};
  if (spiR) look.spi = {ring: C.red, lit: 0.3};
  const gold = S.ease('30.04s', 30), blue = S.ease('33.96s', 30);
  const pulse = S.on('35.32s') ? Math.sin(clamp01((S.f - S.at('35.32s')) / 24) * Math.PI) : 0;
  const psnPts = ORG_E['psn-flash'];
  const hang = S.ease('18.64s', 14);
  const trace = (pts: number[][], p: number, c: string) => { const L = polyLen(pts); return p > 0 ? <path d={polyD(pts)} fill="none" stroke={c} strokeWidth={7 + 4 * pulse} strokeLinejoin="round" strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - clamp01(p))} opacity={0.9} /> : null; };
  // the traces climb box by box: first leg up to the user, second leg on up to the boss
  const g1 = clamp01(gold * 2), g2 = clamp01(gold * 2 - 1), b1 = clamp01(blue * 2), b2 = clamp01(blue * 2 - 1);
  if (g1 >= 1) { look.text = {lit: 0.5}; look.images = {lit: 0.5}; }
  if (g2 >= 1) look.rendering = {lit: 0.6};
  if (b1 >= 1) look.psn = {lit: 0.5};
  if (b2 >= 1) look.logging = {lit: 0.7};
  // card and memory map in the right column
  const chip = S.ease('8.16s', 12) * (1 - S.ease('11.20s', 10));
  const greyed = S.ease('10.48s', 12);
  const map = S.ease('11.60s', 16);
  const room = S.ease('12.16s', 10), sn = S.ease('13.12s', 18);
  const RX = 1410, RW = 440;
  return (
    <>
      <Place x={OX} y={OY}>
        <Org ids={ids} extra={['logging-psn']} at={{psn: '16.56s'}} look={look} eat={{'logging-psn': '16.56s'}}>
          <LSvg>
            {hang > 0 && land <= 0 ? <path d={`M1181,334 L1181,${334 + 120 * hang}`} stroke={C.blue} strokeWidth={4} strokeDasharray="10 8" fill="none" /> : null}
            {land > 0 ? (() => { const L = polyLen(psnPts); return <path d={polyD(psnPts)} fill="none" stroke={C.blue} strokeWidth={4} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - land)} strokeLinejoin="round" />; })() : null}
            {spiR ? <path d={polyD(ORG_E['flash-spi3'])} stroke={rgba(C.dim, 0.9)} strokeWidth={3.5} opacity={S.ease('27.80s', 10)} /> : null}
            {trace(rev(ORG_E['text-flash']), g1, C.gold)}
            {trace(rev(ORG_E['images-flash']), g1, C.gold)}
            {trace(rev(ORG_E['rendering-text']), g2, C.gold)}
            {trace(rev(ORG_E['rendering-images']), g2, C.gold)}
            {trace(rev(psnPts), b1, C.blue)}
            {trace(rev(ORG_E['logging-psn']), b2, C.blue)}
            {pulse > 0 ? <circle cx={203} cy={595} r={60 + 30 * pulse} fill="none" stroke={C.gold} strokeWidth={5} opacity={pulse} /> : null}
          </LSvg>
        </Org>
      </Place>
      <Lb at="35.32s" x={OX + 340} y={OY + 694} s={34} c={C.gold}>two bosses</Lb>
      {/* the requirement card */}
      <In at="0.88s" x={RX} y={360} w={RW} from="down">
        <div style={{background: rgba(C.panel2, 0.95), border: `2.5px solid ${rgba(C.lilac, 0.6)}`, borderTop: `6px solid ${C.lilac}`, borderRadius: 16, padding: '16px 22px', minHeight: 170}}>
          <div style={{...txt(24, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>new requirement</div>
          {[['Every unit: a serial number', '3.20s'], ['written at the factory', '4.80s'], ['reported on request', '6.52s']].map(([t, k]) => <div key={t} style={{...txt(30, 600, C.text), marginTop: 6, opacity: S.ease(k, 10)}}>{t}</div>)}
        </div>
      </In>
      {chip > 0 ? <>
        <Svg><g opacity={chip * (1 - 0.5 * greyed)}><ChipIcon x={RX + 70} y={640} w={110} h={70} c={mix(C.slate, C.line, greyed)} /></g></Svg>
        {[['cost', '8.80s'], ['board space', '9.64s'], ['code', '10.48s']].map(([t, k], i) => S.on(k) ? <div key={t} style={{position: 'absolute', left: RX + 150 + [0, 96, 0][i], top: 594 + [0, 0, 50][i], opacity: chip * S.ease(k, 8)}}><Pill c={C.dim} s={24}>{t}</Pill></div> : null)}
      </> : null}
      {map > 0 ? (
        <div style={{position: 'absolute', left: RX, top: 590, width: RW, opacity: map, transform: `scaleX(${0.6 + 0.4 * map})`, transformOrigin: '0 50%'}}>
          <div style={{...txt(24, 700, C.dim), marginBottom: 6}}>external flash</div>
          <div style={{display: 'flex', height: 70, borderRadius: 10, overflow: 'hidden', border: `3px solid ${C.slate}`}}>
            {[['Version', 0.26], ['Image data', 0.27], ['Font data', 0.24]].map(([t, w]) => <div key={t as string} style={{width: `${(w as number) * 100}%`, background: rgba(C.lilac, 0.16), borderRight: `2px solid ${C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 700, C.text), whiteSpace: 'normal', textAlign: 'center', lineHeight: 1.05}}>{t}</div>)}
            <div style={{flex: 1, position: 'relative', border: `3px dashed ${rgba(C.dim, 0.5 + 0.5 * room)}`, background: rgba(C.text, 0.05 + 0.1 * room)}}>
              {sn > 0 ? <div style={{position: 'absolute', inset: 4, borderRadius: 6, background: rgba(C.lilac, 0.5), border: `2px solid ${C.lilac}`, transform: `translateX(${(1 - sn) * 120}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 800, C.text, true)}}>SN</div> : <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(22, 600, C.dim)}}>free</div>}
            </div>
          </div>
        </div>
      ) : null}
      <In at="19.76s" x={RX} y={760} w={RW}>
        <div style={{background: rgba(C.amber, 0.08), border: `2.5px solid ${rgba(C.amber, 0.7)}`, borderRadius: 16, padding: '16px 22px', ...txt(34, 700, C.text), whiteSpace: 'normal'}}>Which box now answers to two bosses?</div>
      </In>
      <Ring x={1760} y={190} />
    </>
  );
};

// S5-4: a read cut in half on a timeline, then replayed in turns at the owner flag; a call stack aside
const SNB = ['S', 'N', '0', '0', '4', '2'];
export const F15: React.FC = () => {
  const S = useS();
  const K = 0.78, PX0 = 90, PY0 = 190;
  const g = (x: number, y: number) => [PX0 + x * K, PY0 + y * K];
  const ids = [...ALL, 'psn'];
  const shared = S.on('28.24s');
  const look: Record<string, any> = {};
  if (shared) { look.flash = {ring: C.dim}; look.spi = {ring: C.dim}; }
  // the timeline
  const TL0 = S.at('6.88s');
  const tl = S.ease('6.88s', 14);
  const replay = S.on('18.32s');
  const cellsT = (S.f - TL0) / (S.at('8.08s') - TL0) * 3; // cells filled by the PSN read (3 by "halfway")
  const cut = S.at('10.16s');
  const imgFill = S.on('12.12s') ? clamp01((S.f - S.at('12.12s')) / 24) * 3 : 0;
  const bad = S.on('13.44s');
  const rp = replay ? clamp01((S.f - S.at('18.32s')) / 22) : 0;
  const owner = S.on('19.36s') ? 'rendering' : 'logging';
  const CX = 330, CY = 900, CW = 104;
  const cells = SNB.map((b, i) => {
    if (replay) return {t: rp * 6 > i ? b : '', c: C.lilac, red: false, img: false};
    const pre = S.f < cut ? Math.min(6, cellsT) : Math.min(3, cellsT);
    if (i < 3 && pre > i) return {t: b, c: C.lilac, red: false, img: false};
    if (i >= 3 && imgFill > i - 3) return {t: '', c: bad ? C.red : C.rose, red: bad, img: true};
    return {t: '', c: C.lilac, red: false, img: false};
  });
  const imgBarX = replay ? lerp(CX + 6 * CW + 20, CX + 6 * CW + 20, 0) : CX + 3 * CW;
  // the call stack aside
  const st = S.ease('30.88s', 14);
  const flagPos = g(ORG.flash.x + ORG.flash.w + 26, ORG.flash.y + 40);
  return (
    <>
      <Place x={PX0} y={PY0} s={K}>
        <Org ids={ids} extra={['logging-psn', 'psn-flash', 'flash-spi3']} look={look} />
      </Place>
      {/* interrupt / thread */}
      <Svg>{S.on('3.52s') ? (() => { const [x, y] = g(ORG.images.x + ORG.images.w - 20, ORG.images.y - 10); return <path d={`M${x + 18},${y - 52} L${x},${y - 14} L${x + 16},${y - 14} L${x + 2},${y + 22}`} fill="none" stroke={C.rose} strokeWidth={6} strokeLinejoin="round" strokeLinecap="round" opacity={S.ease('3.52s', 8)} />; })() : null}</Svg>
      <Lb at="3.52s" x={1130} y={200} s={30} c={C.rose}>images used in an interrupt</Lb>
      <Lb at="5.84s" x={1130} y={246} s={30} c={C.rose}>or a separate thread</Lb>
      {/* the timeline */}
      {tl > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 820, width: 1000, height: 180, opacity: tl}}>
          <div style={{position: 'absolute', left: 0, top: 4, ...txt(24, 700, C.blue)}}>Print serial number</div>
          <div style={{position: 'absolute', left: CX - 100, top: 0, height: 34, width: (replay ? rp * 6 : Math.min(S.f < cut ? 6 : 3, Math.max(0, cellsT))) * CW, background: rgba(C.blue, 0.6), border: `2px solid ${C.blue}`, borderRadius: 8}} />
          {S.f >= cut ? <div style={{position: 'absolute', left: replay ? CX - 100 + 6 * CW + 10 : imgBarX - 100, top: 40, height: 30, width: replay ? (S.on('19.36s') ? 120 : 0) : Math.max(0, imgFill) * CW, minWidth: 8, background: rgba(C.rose, 0.6), border: `2px solid ${C.rose}`, borderRadius: 8}} /> : null}
          {S.f >= cut ? <div style={{position: 'absolute', left: 0, top: 42, ...txt(24, 700, C.rose)}}>Images</div> : null}
          {cells.map((c, i) => (
            <div key={i} style={{position: 'absolute', left: CX - 100 + i * CW, top: 84, width: CW - 10, height: 60, boxSizing: 'border-box', borderRadius: 8, border: `3px solid ${c.t || c.img ? c.c : rgba(C.lilac, 0.35)}`, background: c.t || c.img ? rgba(c.c, 0.25) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(30, 800, C.text, true)}}>
              {c.img ? (c.red ? <span style={{color: C.red}}>✗</span> : <svg width={40} height={30}><rect x={1} y={1} width={38} height={28} rx={4} fill="none" stroke={C.rose} strokeWidth={2.5} /><path d="M4,27 L15,14 L22,21 L28,15 L36,27 Z" fill={C.rose} /></svg>) : c.t}
            </div>
          ))}
          {bad && !replay ? <div style={{position: 'absolute', left: CX - 100 + 6 * CW + 10, top: 96, ...txt(30, 800, C.red)}}>corrupted</div> : null}
          {S.on('19.36s') ? <div style={{position: 'absolute', left: CX - 100 + 6 * CW + 150, top: 96, ...txt(34, 800, C.green)}}>✓</div> : null}
        </div>
      ) : null}
      <Illus x={100} y={1000 - 34} at="6.88s" t="for example" />
      {/* the owner flag */}
      <Svg>{S.on('15.92s') ? <line x1={flagPos[0] - 22} y1={flagPos[1] + 12} x2={flagPos[0]} y2={flagPos[1] + 60} stroke={C.slate} strokeWidth={5} opacity={S.ease('15.92s', 10)} /> : null}</Svg>
      <Flag x={flagPos[0]} y={flagPos[1] + 180} at="15.92s" s={24}>owner: <span style={{color: owner === 'rendering' ? C.text : rgba(C.dim, 0.6)}}>rendering</span> | <span style={{color: owner === 'logging' ? C.text : rgba(C.dim, 0.6)}}>logging</span></Flag>
      {/* the rule note */}
      <In at="22.72s" x={1140} y={380} w={360}>
        <div style={{position: 'relative', height: 70, width: lerp(470, 300, S.ease('26.64s', 14)), border: `2.5px solid ${C.dim}`, borderRadius: 12, background: rgba(C.panel2, 0.9), padding: '12px 16px', boxSizing: 'border-box'}}>
          <div style={{...txt(30, 700, C.text), whiteSpace: 'nowrap'}}>A and B, but watch out for C</div>
        </div>
      </In>
      <Lb at="26.64s" x={1140} y={490} s={28} c={C.dim} wt={600}>hard to write down</Lb>
      <Lb at="28.24s" x={1140} y={540} s={28} c={C.dim} wt={600}>every shared box: a second thought</Lb>
      {/* call stack aside */}
      {st > 0 ? (
        <div style={{position: 'absolute', left: 1150, top: 640, width: 700, height: 340, opacity: st, borderRadius: 16, border: `2.5px solid ${rgba(C.dim, 0.5)}`, background: rgba(C.panel, 0.9)}}>
          <div style={{position: 'absolute', left: 20, top: 12, ...txt(24, 700, C.dim), letterSpacing: 2, textTransform: 'uppercase'}}>step through it from main</div>
          {[['main()', '32.32s'], ['display_draw()', '33.76s'], ['render_text()', '33.76s']].map(([t, k], i) => S.on(k, i === 2 ? 8 : 0) ? (
            <div key={t} style={{position: 'absolute', left: 24 + i * 24, top: 62 + i * 70, padding: '8px 16px', borderRadius: 8, border: `2px solid ${C.blue}`, background: rgba(C.blue, 0.14), opacity: S.ease(k, 10, i === 2 ? 8 : 0), ...txt(28, 700, C.text, true)}}>{t}</div>
          ) : null)}
          <svg width={700} height={340} style={{position: 'absolute', left: 0, top: 0}}>
            {[0, 1, 2].map(i => {
              const p = S.ease('35.28s', 12, i * 6);
              const nx = 560, ny = 80 + i * 90;
              return p > 0 ? <g key={i} opacity={p}>
                <line x1={300 + i * 24} y1={86 + i * 70} x2={nx - 40} y2={ny} stroke={C.gold} strokeWidth={3} strokeDasharray="6 6" />
                <rect x={nx - 40} y={ny - 22} width={80} height={44} rx={8} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={3} />
                {i > 0 ? <line x1={nx} y1={ny - 68} x2={nx} y2={ny - 22} stroke={C.dim} strokeWidth={3} /> : null}
              </g> : null;
            })}
          </svg>
          {S.on('35.28s') ? <div style={{position: 'absolute', left: 470, top: 296, ...txt(24, 700, C.gold), opacity: S.ease('35.28s', 12, 12)}}>who calls whom</div> : null}
          <div style={{position: 'absolute', right: 16, top: 12}}><span style={{...txt(20, 700, C.dim), border: `1.5px solid ${rgba(C.dim, 0.5)}`, borderRadius: 8, padding: '3px 10px', letterSpacing: 2, textTransform: 'uppercase'}}>for example</span></div>
        </div>
      ) : null}
    </>
  );
};
