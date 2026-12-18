// S0 cold open, S1 reading the machine's own words
import React, {useMemo} from 'react';
import {EffectComposer, DepthOfField} from '@react-three/postprocessing';
import {C, FONT, MONO, rgba, useS, Sv, Tx, Lbl, Room, Board, W, ARCH, CORAL, MEAS, X86NOTE, mix, seg, cl01, monoStack, PieceDefs, Piece, AsmCard, RustBit, ADD_TEN_RS, body} from '../world';
import {Note, Illus} from '../series';
import {RustCard, TerminalCard} from '../rustkit';
import {Stage3D, Settle, useFontsReady, project, V3, drawTexture} from '../lib3d';
import {cardTexture, Board3D, sq3, lathe, THREE} from '../tex3d';
import {H} from '../kit';
import * as code from '../code';

// ------------------------------------------------------------------ the crosstable (S0001, recalled in S0902)
const PAPER = '#efe6d2', INK = '#2b2118', CORAL_INK = '#c4482f';
export const Crosstable: React.FC<{x: number; y: number; p: number; marks: number; x86?: number; second?: number; secondHead?: string}> = ({x, y, p, marks, x86 = 0, second = 0, secondHead = 'Acquire / Release'}) => {
  const rows = code.LOCK_RUNS, rh = 36.5, c0 = 170, c1 = 250, cw2 = 260;
  const shown = Math.floor(p * rows.length + 1e-6), part = p * rows.length - shown;
  const wide = second > 0 || x86 > 0;
  const Wt = c0 + c1 + 150 + (wide ? cw2 : 0);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: Wt, height: 120 + rows.length * rh, background: PAPER, borderRadius: 6, boxShadow: '0 24px 60px rgba(0,0,0,0.6)', transform: 'rotate(-0.6deg)', color: INK}}>
      <div style={{position: 'absolute', left: Wt / 2 - 14, top: -14, width: 28, height: 28, borderRadius: 14, background: 'radial-gradient(circle at 35% 35%, #f0d27a, #8a6a22)', boxShadow: '0 3px 6px rgba(0,0,0,0.5)'}} />
      <div style={{position: 'absolute', left: 0, top: 26, width: Wt, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 28, letterSpacing: 3, textTransform: 'uppercase'}}>crosstable</div>
      <div style={{position: 'absolute', left: 0, top: 78, width: Wt, height: 2, background: INK}} />
      {[['run', 0, c0], ['final count', c0, c1]].map(([t, l, w]) => <div key={t as string} style={{position: 'absolute', left: (l as number) + 18, top: 56, fontFamily: FONT, fontSize: 24, fontWeight: 700}}>{t}</div>)}
      {wide ? <div style={{position: 'absolute', left: c0 + c1 + 150, top: 50, width: cw2, height: 28 + rows.length * rh + 40, background: second > 0 ? 'transparent' : 'repeating-linear-gradient(45deg, rgba(43,33,24,0.12) 0 6px, transparent 6px 14px)', opacity: Math.max(x86, second), borderLeft: `2px solid ${INK}`}}>
        <div style={{position: 'absolute', left: 14, top: 4, fontFamily: FONT, fontSize: 24, fontWeight: 700}}>{second > 0 ? secondHead : 'x86-64'}</div>
        {second > 0 ? null : <div style={{position: 'absolute', left: 14, top: 300, width: cw2 - 28, fontFamily: FONT, fontSize: 24, fontWeight: 700, fontStyle: 'italic', color: '#6d5b45', textAlign: 'center'}}>compiled, not run</div>}
      </div> : null}
      {rows.map((v, i) => {
        const yy = 92 + i * rh;
        const typed = i < shown ? 1 : i === shown ? part : 0;
        const s = String(v), n = Math.round(s.length * typed);
        const short = 4000000 - v;
        const mk = cl01(marks * rows.length - i);
        const sv = second > 0 ? cl01(second * rows.length - i) : 0;
        return <React.Fragment key={i}>
          <div style={{position: 'absolute', left: 18, top: yy, fontFamily: FONT, fontSize: 24, fontWeight: 600, color: '#5b4a36'}}>run {i + 1}</div>
          <div style={{position: 'absolute', left: c0 + 18, top: yy - 2, fontFamily: monoStack(MONO), fontSize: 27, fontWeight: 700}}>{s.slice(0, n)}</div>
          {typed >= 1 && short > 0 ? <div style={{position: 'absolute', left: c0 + c1, top: yy - 2, fontFamily: monoStack(MONO), fontSize: 26, fontWeight: 700, color: CORAL_INK, opacity: mk}}>−{short}</div> : null}
          {typed >= 1 && short === 0 ? <div style={{position: 'absolute', left: c0 + 14, top: yy + 31, width: 7 * 16.2 + 8, height: 4, background: '#b79a6a', opacity: mk}} /> : null}
          {sv > 0 ? <div style={{position: 'absolute', left: c0 + c1 + 150 + 18, top: yy - 2, fontFamily: monoStack(MONO), fontSize: 27, fontWeight: 700}}>{'4000000'.slice(0, Math.round(7 * cl01(sv * 1.5)))}</div> : null}
          {i % 2 ? <div style={{position: 'absolute', left: 0, top: yy - 4, width: Wt, height: rh, background: 'rgba(43,33,24,0.05)'}} /> : null}
        </React.Fragment>;
      })}
    </div>
  );
};

export const S0001: React.FC = () => {
  const S = useS();
  const p = S.lin('counter', S.at('most') - S.at('counter') - 10, 6);
  const marks = S.lin('nineteen', S.at('most') - S.at('nineteen') - 4);
  return <>
    <Room lamp={[30, 30]} />
    <Crosstable x={110} y={150} p={p} marks={marks} x86={S.ease('same', 16)} />
    <div style={{position: 'absolute', left: 1060, top: 190, width: 760}}>
      <Lbl x={0} y={0} s={40} wt={800} o={S.lin('counter', 12)}>four threads, one lock,</Lbl>
      <Lbl x={0} y={54} s={40} wt={800} o={S.lin('counter', 12, 6)}>a million increments each</Lbl>
      <Lbl x={0} y={150} s={34} wt={600} c={C.dim} o={S.lin('four', 10)}>should print</Lbl>
      <Lbl x={0} y={196} s={76} wt={800} mono c={C.green} o={S.lin('four', 12)}>4000000</Lbl>
      <Lbl x={0} y={340} s={44} wt={800} c={CORAL} o={S.lin('nineteen', 12)}>19 of 20 runs short</Lbl>
      <Lbl x={0} y={404} s={32} wt={600} c={C.dim} o={S.lin('tf', 12)}>by 24 to 233</Lbl>
    </div>
    <Note x={1060} y={720} w={760} at="nineteen" d={10}>{MEAS}</Note>
    <Note x={1060} y={770} w={760} at="same">{X86NOTE}: there, the buggy loop and the correct one are the same instructions</Note>
    {S.on('below') ? <Lbl x={1060} y={890} s={40} wt={800} c={C.gold} o={S.lin('below', 12)}>below the code ↓</Lbl> : null}
  </>;
};

const TITLE = 'Two Letters Short';
// arrival order of the title's letter tiles (spaces stay empty): scrambled, seeded by hand
const ORDER = [2, 12, 0, 7, 14, 4, 9, 13, 1, 6, 11, 5, 8, 10, 3];
export const S0002: React.FC = () => {
  const S = useS();
  const sq = 100, bx = 160, by = 150;
  // one word per rank: Two on rank 1, Letters on rank 3, Short on rank 5
  const place: [number, number][] = [];
  [['Two', 1, 2], ['Letters', 3, 0], ['Short', 5, 1]].forEach(([w, r, f0]) => (w as string).split('').forEach((_, i) => place.push([r as number, (f0 as number) + i])));
  const letters = TITLE.replace(/ /g, '').split('');
  const slots = letters.map((ch, k) => ({ch, k}));
  const t0 = S.at(0, 4), per = Math.max(3, (S.at('actually') - t0) / slots.length);
  return <>
    <Room lamp={[30, 40]} />
    <Sv>
      <PieceDefs />
      <Board x={bx} y={by} sq={sq} id="t" />
      {slots.map((s, j) => {
        const order = ORDER.indexOf(s.k) >= 0 ? ORDER.indexOf(s.k) : j;
        const f0 = t0 + order * per, pp = cl01((S.f - f0) / 9);
        if (pp <= 0) return null;
        const [r, f] = place[s.k];
        const x = bx + f * sq, y = by + r * sq;
        const drop = (1 - pp) * -60, sc = 1 + (1 - pp) * 0.25;
        return <g key={s.k} transform={`translate(${x + sq / 2},${y + sq / 2 + drop}) scale(${sc})`} opacity={Math.min(1, pp * 2)}>
          <rect x={-sq / 2 + 6} y={-sq / 2 + 10} width={sq - 12} height={sq - 12} rx={10} fill="rgba(0,0,0,0.4)" />
          <rect x={-sq / 2 + 4} y={-sq / 2 + 4} width={sq - 8} height={sq - 8} rx={10} fill="#f4ead2" stroke="#b79a6a" strokeWidth={3} />
          <text y={24} textAnchor="middle" fontFamily={FONT} fontSize={66} fontWeight={800} fill={W.ink}>{s.ch}</text>
        </g>;
      })}
    </Sv>
    <Lbl x={1040} y={420} w={800} s={40} wt={600} c={C.dim} o={S.lin('actually', 14)}>atomics on a real processor:</Lbl>
    <Lbl x={1040} y={474} w={800} s={40} wt={600} c={C.dim} o={S.lin('actually', 14, 4)}>instructions, caches and reordering</Lbl>
  </>;
};

// ------------------------------------------------------------------ S0101 two sets, one game (three.js LatheGeometry)
const ORNATE: [number, number][] = [[0, 0], [0.24, 0], [0.24, 0.06], [0.18, 0.08], [0.2, 0.11], [0.13, 0.14], [0.1, 0.3], [0.15, 0.33], [0.09, 0.36], [0.14, 0.4], [0.08, 0.44], [0.07, 0.5], [0.12, 0.53], [0.12, 0.56], [0.06, 0.6], [0.1, 0.67], [0.06, 0.74], [0, 0.75]];
const SLIM: [number, number][] = [[0, 0], [0.17, 0], [0.17, 0.03], [0.06, 0.06], [0.04, 0.45], [0.09, 0.5], [0.09, 0.56], [0, 0.6]];
// three pawn moves, as notation and as (from, to) squares [file, rank], rank 0 at the far side (black)
const MOVES: {n: string; side: 'w' | 'b'; from: [number, number]; to: [number, number]; cap?: [number, number]}[] = [
  {n: '1. e4', side: 'w', from: [4, 6], to: [4, 4]}, {n: '1… d5', side: 'b', from: [3, 1], to: [3, 3]}, {n: '2. exd5', side: 'w', from: [4, 4], to: [3, 3], cap: [3, 3]},
];
const Set3D: React.FC<{geo: THREE.LatheGeometry; x: number; k: number[]; white: string; black: string; tall: number}> = ({geo, x, k, white, black, tall}) => {
  const size = 3.4;
  const pieces: {f: number; r: number; side: 'w' | 'b'}[] = [];
  for (let f = 0; f < 8; f++) { pieces.push({f, r: 6, side: 'w'}); pieces.push({f, r: 1, side: 'b'}); }
  return <group position={[x, 0, 0]}>
    <Board3D size={size} />
    {pieces.map((pc, i) => {
      let f = pc.f, r = pc.r, y = 0, gone = false;
      MOVES.forEach((m, j) => {
        const pr = k[j];
        if (m.from[0] === f && m.from[1] === r && pr > 0) { f = mix(m.from[0], m.to[0], pr); r = mix(m.from[1], m.to[1], pr); y = Math.sin(Math.PI * pr) * 0.35; }
        if (m.cap && pc.side !== m.side && Math.round(f) === m.cap[0] && Math.round(r) === m.cap[1] && pr > 0.6) gone = true;
      });
      if (gone) return null;
      const [px, pz] = sq3(f, r, size);
      return <mesh key={i} geometry={geo} position={[px, y, pz]} scale={[tall, tall, tall]} castShadow><meshStandardMaterial color={pc.side === 'w' ? white : black} roughness={0.35} metalness={0.05} /></mesh>;
    })}
  </group>;
};
export const S0101: React.FC = () => {
  const S = useS();
  const g1 = useMemo(() => lathe(ORNATE, 48), []), g2 = useMemo(() => lathe(SLIM, 24), []);
  const k = MOVES.map((_, j) => S.ease('different', 22, j * 30));
  const nShown = k.filter(v => v > 0.5).length;
  const P: V3 = [0, 3.7, 5.2], L: V3 = [0, -0.2, 0.25];
  const lx = project([-2.3, 0, 2.2], P, L, 40, 1920, 860), rx = project([2.3, 0, 2.2], P, L, 40, 1920, 860);
  return <>
    <Room lamp={[50, 30]} />
    <Stage3D p={P} look={L} w={1920} h={860} style={{top: 150}}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} receiveShadow><planeGeometry args={[40, 40]} /><shadowMaterial opacity={0.4} /></mesh>
      <Set3D geo={g1} x={-2.3} k={k} white="#efe2c4" black="#3b2a20" tall={0.72} />
      <Set3D geo={g2} x={2.3} k={k} white="#e9eef5" black="#2c3440" tall={0.72} />
    </Stage3D>
    {(['x86', 'a8'] as const).map((a, i) => {
      const cue = i ? 'arm' : 'x86';
      const xx = i ? rx[0] : lx[0];
      return <div key={a} style={{position: 'absolute', left: xx - 320, top: 120, width: 640, textAlign: 'center', opacity: S.lin(cue, 12)}}>
        <div style={{display: 'inline-block', fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.bg, background: ARCH[a].c, borderRadius: 12, padding: '4px 22px'}}>{i ? 'ARM64' : 'x86-64'}</div>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, marginTop: 10}}>{i ? 'phones, embedded systems, newer laptops (including this one)' : 'most desktops, laptops and servers'}</div>
      </div>;
    })}
    {[lx, rx].map((p, i) => <div key={i} style={{position: 'absolute', left: p[0] - 300, top: 960, width: 600, textAlign: 'center', fontFamily: monoStack(MONO), fontSize: 34, fontWeight: 700, color: C.gold, opacity: S.lin('different', 10)}}>
      {MOVES.slice(0, Math.max(1, nShown)).map(m => m.n).join('   ')}</div>)}
    {S.on('both') ? <Lbl x={0} y={1000 - 4} w={1920} center s={28} c={C.dim} o={S.lin('both', 12)}>same game, different pieces</Lbl> : null}
  </>;
};

// ------------------------------------------------------------------ S0102 under the lens (a lens shader standing in for drei Fisheye)
const LENS_VS = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`;
const LENS_FS = `
uniform sampler2D a; uniform sampler2D b; uniform vec2 c; uniform float r; uniform float asp; varying vec2 vUv;
void main(){
  vec2 d = (vUv - c) * vec2(asp, 1.0); float q = length(d) / r;
  if (q < 1.0) {
    float k = 0.55 + 0.45 * q * q;
    vec2 uv = c + (vUv - c) * k;
    vec4 t = texture2D(b, uv);
    float rim = smoothstep(0.82, 1.0, q);
    gl_FragColor = vec4(mix(t.rgb, vec3(0.86,0.92,1.0), rim * 0.35) + vec3(0.05) * (1.0 - q), 1.0);
  } else { gl_FragColor = texture2D(a, vUv); }
}`;
const LensPlane: React.FC<{ta: THREE.Texture; tb: THREE.Texture; cx: number; r: number}> = ({ta, tb, cx, r}) => {
  const mat = useMemo(() => new THREE.ShaderMaterial({vertexShader: LENS_VS, fragmentShader: LENS_FS, toneMapped: false,
    uniforms: {a: {value: ta}, b: {value: tb}, c: {value: new THREE.Vector2(0.5, 0.5)}, r: {value: r}, asp: {value: 12 / 4.5}}}), [ta, tb]);
  mat.uniforms.c.value.set(cx, 0.5); mat.uniforms.r.value = r;
  return <mesh material={mat}><planeGeometry args={[12, 4.5]} /></mesh>;
};
/** The Rust line large, the assembly drawn small at the centre, where the lens stops and magnifies it. */
const lensTextures = () => {
  const rust = drawTexture(2400, 900, (g) => {
    g.fillStyle = '#1b1e25'; g.fillRect(0, 0, 2400, 900);
    g.font = `600 84px ${MONO}`; g.textBaseline = 'middle';
    const L = ADD_TEN_RS.split('\n');
    L.forEach((l, i) => { g.fillStyle = i === 1 ? C.gold : C.text; g.fillText(l, 300, 270 + i * 150); });
  });
  const asm = drawTexture(2400, 900, (g) => {
    g.fillStyle = '#10161d'; g.fillRect(0, 0, 2400, 900);
    const L = body(code.A8_ADD_TEN).split('\n').slice(0, 3).map(l => l.trim());
    g.font = `700 44px ${MONO}`; g.textBaseline = 'middle';
    L.forEach((l, i) => { const [m, ...rest] = l.split(' '); const x0 = 1200 - 150, y = 390 + i * 62;
      g.fillStyle = '#7fc4ff'; g.fillText(m, x0, y); g.fillStyle = C.text; g.fillText(' ' + rest.join(' '), x0 + m.length * 26.4, y); });
  });
  return {rust, asm};
};
export const S0102: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const tex = useMemo(() => fonts ? lensTextures() : null, [fonts]);
  // the lens slides in from the left, stops over the middle line, and holds there
  const cx = mix(0.06, 0.5, S.ease('machine', 40));
  const R0 = 0.4;
  return <>
    <Room lamp={[50, 25]} />
    {tex ? <Stage3D p={[0, 0, 6.3]} look={[0, 0, 0]} w={1920} h={700} style={{top: 120}} shadows={false} lights={false}>
      <LensPlane ta={tex.rust} tb={tex.asm} cx={cx} r={R0} />
      <mesh position={[(cx - 0.5) * 12, 0, 0.05]}><torusGeometry args={[R0 * 4.5, 0.07, 16, 96]} /><meshBasicMaterial color={W.brass} toneMapped={false} /></mesh>
      <mesh position={[(cx - 0.5) * 12 + R0 * 4.5 * 0.72, -R0 * 4.5 * 0.72, 0.05]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.2, 1.4, 0.1]} /><meshBasicMaterial color={W.walnut} toneMapped={false} /></mesh>
    </Stage3D> : null}
    <Lbl x={0} y={128} w={1920} center s={30} c={C.dim} o={S.lin('machine', 12)}>under the lens: what the processor actually runs</Lbl>
    <TerminalCard x={160} y={860} s={28} at="ask" cmd="rustc -O --emit asm --target x86_64-unknown-linux-gnu" title="asking for the assembly" lines={[]} />
    <Illus x={160} y={812} t="command trimmed" at="ask" />
    <div style={{position: 'absolute', left: 1180, top: 850, display: 'flex', flexDirection: 'column', gap: 16}}>
      {[['instruction', 'one line, one short name', 'machine'], ['register', 'a tiny slot inside the processor', 'registers']].map(([a, b2, cue], i) => <div key={i} style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.text, background: rgba(C.teal, 0.14), border: `2px solid ${rgba(C.teal, 0.6)}`, borderRadius: 999, padding: '6px 22px', opacity: S.lin(cue, 12, i ? 0 : 30)}}><b style={{color: C.teal}}>{a}</b>: {b2}</div>)}
    </div>
    <Illus x={1600} y={70} t="attribute trimmed" at="machine" />
  </>;
};

// ------------------------------------------------------------------ S0103 focus pull through three cards (T07)
export const S0103: React.FC = () => {
  const S = useS();
  const fonts = useFontsReady();
  const tex = useMemo(() => fonts ? [
    cardTexture(ADD_TEN_RS.split('\n'), {head: 'Rust', w: 1200, h: 520, size: 52}),
    cardTexture(code.A8_ADD_TEN.split('\n').slice(1), {arch: 'a8', w: 1200, h: 520, size: 56}),
    cardTexture(code.X86_ADD_TEN.split('\n').slice(1), {arch: 'x86', w: 1200, h: 520, size: 56}),
  ] : null, [fonts]);
  // part one, in 3D: the focus pulls from the Rust card to the ARM64 card
  const P3: V3[] = [[-4.6, 0.8, 0.6], [0.4, -0.7, -2.0], [5.4, 0.8, -4.6]];
  const t1 = S.ease('arm', 26);
  const tgt = (k: number): number => mix(P3[0][k], P3[1][k], t1);
  const CAMP: V3 = [tgt(0) * 0.75, 0.3 + tgt(1) * 0.4, tgt(2) + 7.4], LK: V3 = [tgt(0) * 0.85, tgt(1) * 0.8, tgt(2) - 2];
  const WW = 1920, HH = 900;
  // part two, from "x86": the scene settles into the two cards side by side, and the focus pulls on to x86-64
  const flat = S.ease('x86', 18), x86f = S.ease('x86', 24, 6);
  const arm0 = project([P3[1][0], P3[1][1] - 1.3, P3[1][2]], CAMP, LK, 40, WW, HH);
  const words = ['load', 'add', 'store'];
  const AX = 140, X86X = 1020, CY = 230, CW = 760;
  return <>
    {tex && flat < 1 ? <div style={{opacity: 1 - flat}}><Stage3D p={CAMP} look={LK} w={WW} h={HH} style={{top: 110}} shadows={false}>
      {P3.map((q, i) => <mesh key={i} position={q}><planeGeometry args={[5.2, 2.25]} /><meshBasicMaterial map={tex[i]} toneMapped={false} /></mesh>)}
      <color attach="background" args={[C.bg]} />
      <EffectComposer><DepthOfField target={[tgt(0), tgt(1), tgt(2)]} focusRange={2.0} bokehScale={6} /></EffectComposer>
      <Settle />
    </Stage3D></div> : null}
    {flat > 0 ? <>
      <div style={{position: 'absolute', inset: 0, background: C.bg, opacity: flat}} />
      <AsmCard code={body(code.A8_ADD_TEN)} arch="a8" x={AX} y={CY} w={CW} s={40} at="x86" style={{filter: `blur(${(1 - x86f) * 0 + (S.on('split') ? 0 : 1.2 * x86f)}px)`, opacity: flat * (S.on('split') ? 1 : 1 - 0.3 * x86f)}} />
      <AsmCard code={body(code.X86_ADD_TEN)} arch="x86" x={X86X} y={CY} w={CW} s={40} at="x86" d={4} style={{filter: `blur(${(1 - x86f) * 8}px)`}} />
      <RustCard code={ADD_TEN_RS} x={660} y={780} s={30} at="x86" d={10} />
    </> : null}
    {words.map((w, i) => {
      const a = S.lin(w, 10);
      const x = mix(arm0[0] - 210 + i * 140, AX + 30 + i * 150, flat), y = mix(110 + arm0[1] + 14, CY + 340, flat);
      return a > 0 ? <div key={w} style={{position: 'absolute', left: x, top: y, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.gold, opacity: a, border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 10, padding: '2px 14px', background: rgba(C.bg, 0.8)}}>{w}</div> : null;
    })}
    {S.on('x86') ? <div style={{position: 'absolute', left: X86X + 30, top: CY + 226, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.gold, opacity: S.lin('x86', 12, 30), border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 10, padding: '2px 14px'}}>load + add + store, in one</div> : null}
    <div style={{position: 'absolute', left: AX, top: 660, width: CW, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: ARCH.a8.c, opacity: S.lin('split', 12)}}>ARM64: reduced instruction set (RISC)</div>
    <div style={{position: 'absolute', left: X86X, top: 660, width: CW, fontFamily: FONT, fontSize: 32, fontWeight: 700, color: ARCH.x86.c, opacity: S.lin('split', 12)}}>x86-64: complex instruction set (CISC)</div>
    <Illus x={1580} y={130} t="attribute trimmed" />
  </>;
};
