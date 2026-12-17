// Scenes for section 8: Variable modes
import React from 'react';
import {burlap} from '@remotion/effects/burlap';
import {C, M, FONT, MONO, H, In, Svg, rgba, useS, interpolate, CL} from '../kit';
import {paintRust} from '../verus';
import {Fx, Illus} from '../fx';
import {Corner, Lb, Err, Cap, CodeRow, lerp, clamp01} from '../motifs';

/** A little ghost, outline only. */
const Ghost: React.FC<{x: number; y: number; s?: number; c?: string; o?: number}> = ({x, y, s = 1, c = C.teal, o = 1}) => (
  <svg style={{position: 'absolute', left: x, top: y, overflow: 'visible', opacity: o}} width={1} height={1}>
    <g transform={`scale(${s})`}>
      <path d="M0,60 V24 A30,30 0 0 1 60,24 V60 L50,52 L40,60 L30,52 L20,60 L10,52 Z" fill={rgba(c, 0.12)} stroke={c} strokeWidth={3} strokeDasharray="6 4" />
      <circle cx={20} cy={26} r={4} fill={c} /><circle cx={40} cy={26} r={4} fill={c} />
    </g>
  </svg>
);
const Coin: React.FC<{x: number; y: number; flat?: number; cut?: boolean; o?: number}> = ({x, y, flat = 0, cut, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 70, height: 70, borderRadius: 35, opacity: o, transform: `scaleY(${1 - 0.85 * flat})`, transformOrigin: 'bottom', background: cut ? 'transparent' : rgba(C.teal, 0.85), border: `4px ${cut ? 'dashed' : 'solid'} ${C.teal}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: cut ? C.teal : C.bg, textAlign: 'center', lineHeight: '62px', boxSizing: 'border-box'}}>t</div>
);

// ---------------------------------------------------------------- F23 Two kinds of ghost
const GRID = [
  ['spec code', 'always', '—', '—'],
  ['proof code', 'default', 'if marked', '—'],
  ['exec code', 'let ghost', 'let tracked', 'default'],
];
export const F23: React.FC = () => {
  const S = useS();
  const fadeCols = S.lin('9.8s', 14);
  const voices = [0, 1, 2, 3].map(i => S.on(`${17.4 + i * 0.35}s`) ? S.lin(`${17.4 + i * 0.35}s`, 10) : 0);
  const give = S.ease('22.2s', 16);
  const second = S.on('23.4s') ? S.ease('23.4s', 12) : 0;
  const walk = S.ease('26.2s', 24);
  const fall = S.on('27.3s') ? S.ease('27.3s', 12) : 0;
  const NOTES = [0, 2, 1, 3, 4, 2];
  return (
    <>
      <H color={C.teal}>Two kinds of ghost</H>
      <div style={{position: 'absolute', left: 140, top: 236, fontFamily: MONO, fontSize: 30, whiteSpace: 'pre', color: C.text, background: '#111318', border: `2px solid ${C.gold}`, borderRadius: 12, padding: '6px 18px'}}>
        {paintRust('proof fn bit_len_ends(', 'a')}<span style={{position: 'relative'}}>n{S.on('3.8s') ? <span style={{position: 'absolute', left: -8, top: -6, width: 32, height: 46, borderRadius: '16px 16px 6px 6px', border: `3px dashed ${C.teal}`, opacity: S.lin('3.8s', 10)}} /> : null}</span>{paintRust(': u64)', 'b')}
      </div>
      <Lb x={140} y={300} s={26} c={C.teal} at="3.8s">n is ghost, without saying so</Lb>
      {/* the modes grid */}
      {S.on('s1') ? (
        <div style={{position: 'absolute', left: 140, top: 350}}>
          <div style={{display: 'flex', marginLeft: 200}}>
            {['ghost', 'tracked', 'exec'].map((h, j) => <div key={h} style={{width: 170, fontFamily: FONT, fontSize: 26, fontWeight: 800, color: j === 2 ? C.blue : C.teal, textAlign: 'center'}}>{h}</div>)}
          </div>
          {GRID.map((r, i) => {
            const k = `${6.6 + i * 0.9}s`;
            if (!S.on(k)) return null;
            return (
              <div key={i} style={{display: 'flex', marginTop: 10, opacity: S.lin(k, 8)}}>
                <div style={{width: 200, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.dim, lineHeight: '64px'}}>{r[0]}</div>
                {r.slice(1).map((c, j) => {
                  const solid = j === 2 ? 1 : 1 - fadeCols;
                  const col = j === 2 ? C.blue : C.teal;
                  return <div key={j} style={{width: 160, height: 60, marginRight: 10, borderRadius: 10, border: `3px solid ${c === '—' ? C.line : col}`, background: c === '—' ? undefined : rgba(col, 0.35 * solid), fontFamily: MONO, fontSize: 22, fontWeight: 700, color: c === '—' ? C.dim : C.text, textAlign: 'center', lineHeight: '54px'}}>{c}</div>;
                })}
              </div>
            );
          })}
          <div style={{marginTop: 14, marginLeft: 200, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: C.blue, opacity: S.lin('9.8s', 10)}}>only exec variables are compiled</div>
        </div>
      ) : null}
      {/* a ghost fact, sung as a round */}
      {S.on('16.3s') ? (
        <>
          <Lb x={1020} y={236} s={26} c={C.dim}>a ghost Token: just a fact</Lb>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {[0, 1, 2, 3].map(v => {
              const o = v === 0 ? S.lin('16.3s', 10) : voices[v];
              if (o <= 0) return null;
              const y0 = 300 + v * 70;
              return (
                <g key={v} opacity={o}>
                  {[0, 1, 2, 3, 4].map(l => <line key={l} x1={1020} y1={y0 + l * 10} x2={1560} y2={y0 + l * 10} stroke={C.line} strokeWidth={1.5} />)}
                  {NOTES.map((n, i) => <ellipse key={i} cx={1060 + v * 40 + i * 70} cy={y0 + 40 - n * 10} rx={11} ry={8} fill={v === 0 || S.on('18.2s') ? C.green : C.teal} />)}
                </g>
              );
            })}
          </svg>
          <Lb x={1600} y={320} s={26} c={C.green} at="17.4s" w={800}>copied freely</Lb>
          <Lb x={1020} y={590} s={24} mono at="17.4s"><span>{paintRust('let a = t; let b = t;   // ghost t', 'g')}</span><span style={{color: C.green}}>  ✓</span></Lb>
          <Illus x={1600} y={380} t="a round: illustration" at="17.4s" />
        </>
      ) : null}
      {/* a tracked coin */}
      {S.on('s3') ? (
        <>
          <Coin x={lerp(1060, 1300, give)} y={680} o={1 - 0.0 * give} />
          <Lb x={1020} y={640} s={24} c={C.teal} at="s3">tracked: owned like a real value</Lb>
          <div style={{position: 'absolute', left: 1280, top: 770, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.blue}}>consume(t)</div>
          {S.on('23.4s') ? <div style={{position: 'absolute', left: 1460, top: 700, width: 70, height: 70, borderRadius: 35, border: `3px dashed ${C.red}`, transform: `scale(${1 - 0.4 * second})`, opacity: 0.9}} /> : null}
          {S.on('23.4s') ? <div style={{position: 'absolute', left: 1440, top: 770, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.red}}>consume(t)</div> : null}
          <Err x={1020} y={820} s={22} at="23.8s" head="error[E0382]" msg="use of moved value: `t`" />
        </>
      ) : null}
      {/* a ghost passing itself off as tracked */}
      {S.on('s4') ? (
        <>
          <div style={{position: 'absolute', left: 640, top: 720, width: 200, height: 90, borderRadius: 12, border: `3px solid ${C.teal}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal, textAlign: 'center', lineHeight: '84px'}}>tracked _</div>
          <Ghost x={lerp(260, 470, walk)} y={700} s={1.4} />
          <Coin x={lerp(320, 530, walk)} y={lerp(720, 770, fall)} cut flat={fall} />
          <Err x={240} y={884} s={22} at="27.6s" msg="expression has mode spec, expected mode proof" />
          <Illus x={240} y={676} t="coin, cut-out: illustration" at="s4" />
        </>
      ) : null}
      <Corner blink={9} at={0} />
    </>
  );
};

// ---------------------------------------------------------------- F24 Crossing into exec code
const GX = 960, GY = 280;
export const F24: React.FC = () => {
  const S = useS();
  const walk1 = S.ease('s1', 30);
  const bundle = S.ease('9.4s', 12);
  const cross = S.ease('11.0s', 50);
  const open = S.ease('13.5s', 14);
  const burl = S.on('9.4s') && S.f < S.at('9.4s') + 90;
  const sackX = lerp(560, 1260, cross), sackY = 330;
  const g10 = S.ease('15.5s', 30);
  const coinX = S.on('s3') ? lerp(560, 1260, S.ease('s3', 40)) : 560;
  const inc = S.on('19.6s');
  const sackFill = '#b58a52';
  return (
    <>
      <H color={C.teal}>Crossing into exec code</H>
      {/* the exec gate */}
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        <rect x={GX - 60} y={GY} width={24} height={300} fill={C.blue} />
        <rect x={GX + 36} y={GY} width={24} height={300} fill={C.blue} />
        <rect x={GX - 80} y={GY - 10} width={160} height={22} rx={6} fill={C.blue} />
        <line x1={300} y1={GY + 300} x2={1700} y2={GY + 300} stroke={C.line} strokeWidth={4} />
      </svg>
      <Lb x={GX - 170} y={GY - 58} s={26} c={C.blue} w={800}>exec signature: real values only</Lb>
      {/* bare ghost, stopped */}
      {S.on('s1') && !S.on('9.4s') ? (
        <>
          <Ghost x={lerp(400, GX - 160, walk1)} y={GY + 160} s={1.6} />
          <Lb x={lerp(380, GX - 180, walk1) - 50} y={GY + 270} s={24} mono c={C.teal} at="s1">bound: int</Lb>
        </>
      ) : null}
      <CodeRow x={200} y={640} t="fn takes(x: u32, ghost bound: int)" at="7.1s" out="s2" />
      <Err x={900} y={640} s={24} at="7.1s" out="s2" msg="expected `:`" />
      {/* the sack */}
      {S.on('9.4s') && !S.on('s3') ? (
        <>
          {open < 1 ? (
            <Fx x={sackX - 20} y={sackY - 20} w={240} h={260} effects={burl ? [burlap({amount: 0.85, size: 6, roughness: 0.7, seed: 4, color: '#3a2710'})] : []}>
              <div style={{position: 'absolute', left: 20, top: 40 + 60 * open, width: 200, height: 200 - 60 * open, borderRadius: '40% 40% 30% 30%', background: sackFill, opacity: bundle}} />
              <div style={{position: 'absolute', left: 95, top: 20, width: 50, height: 34, borderRadius: 8, background: '#8a6534', opacity: bundle * (1 - open)}} />
              <div style={{position: 'absolute', left: 20, top: 140, width: 200, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 800, color: '#2a1a08', opacity: bundle}}>Ghost&lt;int&gt;</div>
            </Fx>
          ) : null}
          {S.on('13.5s') ? <Ghost x={sackX + 40} y={sackY + 40 - 50 * open} s={1.6} o={open} /> : null}
          {S.on('13.5s') ? <Lb x={sackX + 30} y={sackY - 50} s={24} mono c={C.teal} at="13.5s">bound</Lb> : null}
          {S.on('15.5s') ? (
            <>
              <div style={{position: 'absolute', left: lerp(560, 1500, g10), top: 540, width: 160, height: 36, borderRadius: 8, background: sackFill}} />
              <div style={{position: 'absolute', left: lerp(560, 1500, g10), top: 500, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>Ghost(10)</div>
            </>
          ) : null}
          <CodeRow x={200} y={640} t="fn takes(x: u32, Ghost(bound): Ghost<int>) requires x < bound" s={24} at="9.4s" />
          <CodeRow x={200} y={710} t="takes(5, Ghost(10))" s={24} at="15.5s" />
          <Illus x={1400} y={250} t="gate, sack: illustration" at="9.4s" />
        </>
      ) : null}
      {/* tracked wrapper, plain */}
      {S.on('s3') ? (
        <>
          <div style={{position: 'absolute', left: coinX, top: GY + 140, width: 270, height: 150, borderRadius: 20, background: rgba(sackFill, 0.5), border: `3px solid ${sackFill}`}}>
            <div style={{position: 'absolute', left: 100, top: 20, width: 70, height: 70, borderRadius: 35, background: C.teal}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 100, textAlign: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 800, color: C.text}}>Tracked&lt;&amp;mut int&gt;</div>
          </div>
          <div style={{position: 'absolute', left: 1560, top: GY + 60, width: 140, height: 80, borderRadius: 12, border: `3px solid ${C.blue}`, fontFamily: MONO, fontSize: 34, fontWeight: 700, color: inc ? C.green : C.text, textAlign: 'center', lineHeight: '74px'}}>g: {inc ? 11 : 10}</div>
          <CodeRow x={200} y={640} t="fn bump(Tracked(g): Tracked<&mut int>)" s={24} at="s3" />
          <Lb x={200} y={700} s={24} mono at="s3" d={6}><span>{paintRust('    ensures *final(g) == *old(g) + 1', 'tr')}</span></Lb>
        </>
      ) : null}
      {/* let ghost */}
      {S.on('s4') ? (
        <>
          <div style={{position: 'absolute', left: 200, top: 780, width: 420, height: 70, borderRadius: 12, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.08), fontFamily: MONO, fontSize: 26, color: C.text, lineHeight: '64px', paddingLeft: 16, boxSizing: 'border-box'}}>{paintRust('proof { x = 7; }', 'p')}<span style={{color: C.green}}>  ✓</span></div>
          <Lb x={200} y={750} s={22} mono c={C.dim} at="21.4s">let ghost mut x = 5int;</Lb>
          <Lb x={680} y={796} s={26} mono at="23.0s"><span>{paintRust('x = 9;', 'q')}</span><span style={{color: C.red}}>  ✗</span></Lb>
          <Err x={900} y={780} s={22} at="23.6s" msg="cannot access spec-mode place in executable context" />
          <Cap at="26.0s" y={880} x={260} w={1560} s={28} c={C.teal}>Running code only passes running values. Ghosts ride along in a box the compiler can erase.</Cap>
        </>
      ) : null}
      <Corner />
    </>
  );
};

// ---------------------------------------------------------------- F25 The cheat sheet
type CRowT = {sig: string; call: string; notes: ('r' | 's' | 'd')[]; k: string; resp: string; bar: string};
const ROWS: CRowT[] = [
  {sig: 'proof fn example(tracked x: X, y: Y)', call: 'proof { example(x, y); }', notes: ['r', 's'], k: 's1', resp: '7.6s', bar: '8.1s'},
  {sig: 'proof fn make() -> (tracked ret: (Tracked<X>, Ghost<Y>))', call: 'let tracked (Tracked(x), Ghost(y)) = make();', notes: ['d', 'd'], k: 's2', resp: '14.2s', bar: '14.7s'},
  {sig: 'fn example_exec(Tracked(x): Tracked<X>, Ghost(y): Ghost<Y>)', call: 'example_exec(Tracked(x), Ghost(y))', notes: ['d', 'd'], k: 's3', resp: '18.8s', bar: '19.2s'},
  {sig: 'fn f(Tracked(x): Tracked<&mut X>)', call: 'f(Tracked(&mut x))', notes: ['d'], k: 's4', resp: '22.9s', bar: '23.3s'},
];
const Head: React.FC<{x: number; y: number; k: 'r' | 's' | 'd'; c: string; glow?: number}> = ({x, y, k, c, glow = 0}) => (
  <g>
    {glow > 0 ? <circle cx={x} cy={y} r={20} fill={rgba(C.gold, 0.35 * glow)} /> : null}
    {k === 'r' ? <circle cx={x} cy={y} r={11} fill={c} /> : k === 's' ? <rect x={x - 10} y={y - 10} width={20} height={20} fill={c} /> : <polygon points={`${x},${y - 13} ${x + 13},${y} ${x},${y + 13} ${x - 13},${y}`} fill={c} />}
    <line x1={x + (k === 'd' ? 13 : 10)} y1={y} x2={x + (k === 'd' ? 13 : 10)} y2={y - 40} stroke={c} strokeWidth={3} />
  </g>
);
/** Code with the lower-case mode words chipped and the capitalised wrappers boxed, each from its key. */
const Marked: React.FC<{t: string; chips: number; boxes: number}> = ({t, chips, boxes}) => {
  const parts = t.split(/(\btracked\b|\bghost\b|Tracked\((?:[^()]*)\)|Ghost\((?:[^()]*)\))/);
  return (
    <>
      {parts.map((p, i) => {
        if (/^(tracked|ghost)$/.test(p)) return <span key={i} style={{color: C.teal, fontWeight: 700, background: rgba(C.teal, 0.3 * chips), borderRadius: 6, padding: '0 2px'}}>{p}</span>;
        if (/^(Tracked|Ghost)\(/.test(p)) return <span key={i} style={{outline: chips >= 0 && boxes > 0 ? `2px solid ${rgba(C.gold, boxes)}` : undefined, borderRadius: 4}}>{paintRust(p, 'w' + i)}</span>;
        return <span key={i}>{paintRust(p, 'p' + i)}</span>;
      })}
    </>
  );
};
export const F25: React.FC = () => {
  const S = useS();
  const chips = S.lin('26.4s', 10), boxes = S.lin('29.6s', 10);
  const RY0 = 232, RH = 160;
  return (
    <>
      <H color={C.teal}>The cheat sheet</H>
      <div style={{position: 'absolute', left: 1080, top: 150, display: 'flex', gap: 26, fontFamily: FONT, fontSize: 24, fontWeight: 700, color: C.dim}}>
        <span><span style={{color: C.teal}}>●</span> tracked</span><span><span style={{color: C.teal}}>■</span> ghost</span><span><span style={{color: C.gold}}>◆</span> wrapped</span>
      </div>
      <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {ROWS.map((r, i) => {
          if (!S.on(r.k)) return null;
          const y0 = RY0 + i * RH;
          const o = S.lin(r.k, 10);
          return (
            <g key={i} opacity={o}>
              {[0, 1].map(l => [0, 1, 2].map(s => <line key={`${l}${s}`} x1={130} y1={y0 + 28 + l * 66 + s * 9} x2={1850} y2={y0 + 28 + l * 66 + s * 9} stroke={rgba(C.line, 0.6)} strokeWidth={1} />))}
              {r.notes.map((n, j) => <Head key={'u' + j} x={160 + j * 40} y={y0 + 46} k={n} c={n === 'd' ? C.gold : C.teal} glow={i === 0 && j === 1 ? S.lin('6.1s', 10) : 0} />)}
              {S.on(r.resp) ? r.notes.map((n, j) => <Head key={'d' + j} x={160 + j * 40} y={y0 + 112} k={n} c={n === 'd' ? C.gold : C.teal} />) : null}
              {S.on(r.bar) ? <><line x1={1840} y1={y0 + 20} x2={1840} y2={y0 + 128} stroke={C.green} strokeWidth={5} /><line x1={1850} y1={y0 + 20} x2={1850} y2={y0 + 128} stroke={C.green} strokeWidth={2} /></> : null}
            </g>
          );
        })}
      </svg>
      {ROWS.map((r, i) => {
        const y0 = RY0 + i * RH;
        return (
          <React.Fragment key={i}>
            {S.on(r.k) ? <div style={{position: 'absolute', left: 260, top: y0 + 14, fontFamily: MONO, fontSize: 26, whiteSpace: 'pre', color: C.text, opacity: S.lin(r.k, 10)}}><Marked t={r.sig} chips={chips} boxes={boxes} /></div> : null}
            {S.on(r.resp) ? <div style={{position: 'absolute', left: 300, top: y0 + 80, fontFamily: MONO, fontSize: 26, whiteSpace: 'pre', color: C.text, opacity: S.lin(r.resp, 10)}}><Marked t={r.call} chips={chips} boxes={boxes} /></div> : null}
          </React.Fragment>
        );
      })}
      <Lb x={740} y={RY0 + 50} s={24} c={C.gold} at="6.1s" out="s2">y: ghost by default</Lb>
      <Lb x={1020} y={RY0 + 3 * RH + 92} s={24} c={C.green} at="23.3s">6 verified, 0 errors</Lb>
      <Lb x={260} y={890} s={28} c={C.text} w={700} at="26.4s"><span style={{color: C.teal}}>tracked, ghost</span>: declare a mode  ·  <span style={{color: C.gold}}>Tracked(…), Ghost(…)</span>: wrap and unwrap</Lb>
      <Illus x={1560} y={160} t="shape notes" />
      <Corner />
    </>
  );
};
