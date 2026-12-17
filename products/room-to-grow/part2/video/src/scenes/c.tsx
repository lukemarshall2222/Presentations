// Part 2: hash maps, who owns what's inside, and overwriting.
import React from 'react';
import {curves} from '@remotion/effects/curves';
import {C, FONT, MONO, H, Svg, Arrow, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, msgGeom} from '../rustkit';
import {Fx, Lab, Illus, Badge, Val, Tick} from '../motifs';
import {monoStack} from '../palette';
import {Standings, standingsGeom} from '../tray';
import {CODE, USE, OUT, E0382} from '../values.mjs';

const mono = monoStack(MONO);
type K = string | number;

/** A key chip that runs down the board's TEAM column and stops at a row (or runs off the bottom). */
const Runner: React.FC<{t: string; x: number; y0: number; y1: number; at: K; d?: number; dur?: number; miss?: boolean; c?: string}> = ({t, x, y0, y1, at, d = 0, dur = 22, miss, c = C.blue}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, dur, d);
  const fade = miss ? S.ease(at, 10, d + dur + 14) : 0;
  return (
    <div style={{position: 'absolute', left: x, top: interpolate(p, [0, 1], [y0, y1]) - 30, opacity: Math.min(1, S.lin(at, 6, d) * 1.5) * (1 - fade),
      fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.bg, background: c, borderRadius: 999, padding: '8px 22px', boxShadow: `0 0 22px ${rgba(c, 0.6)}`}}>{t}</div>
  );
};

// ------------------------------------------------------------------ S0501 Look up by key
export const S0501: React.FC = () => {
  const S = useS();
  const BX = 1180, BY = 300, BW = 620;
  // the std::collections shelf (top left) and HashMap sliding off it into the code card's first line
  const SX = 140, SY = 480;
  const shelf = ['BTreeMap', 'HashMap', 'HashSet', 'VecDeque'];
  const cx = 140, cy = 650, s = 30;
  const slide = S.ease('use', 24, 6);
  const hmX0 = SX + 10 + 1 * 200, hmY0 = SY - 64;
  const hmX1 = cx + 32 + 22 * s * 0.6, hmY1 = cy + 22 + 2;
  const code = USE + '\n\n' + CODE.newmap[1];
  return (<>
    <H at="board" color={C.blue}>Look up by key</H>
    <div style={{position: 'absolute', left: 140, top: 250, opacity: S.ease('board', 12, 6)}}>
      <Badge t="HashMap<K, V>" s={40} />
      <span style={{marginLeft: 26, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.dim}}>keys of type <span style={{color: C.teal, fontFamily: mono}}>K</span> → values of type <span style={{color: C.teal, fontFamily: mono}}>V</span></span>
    </div>
    <Lab x={140} y={330} s={26} c={C.dim} o={S.ease('board', 12, 30)}>elsewhere: a hash, a dictionary, an associative array</Lab>
    <Standings x={BX} y={BY} w={BW} at="board" d={10} rows={[{k: 'Blue', v: 10, at: 'insert', d: 8}, {k: 'Yellow', v: 50, at: 'yellow', d: 8, kc: C.gold}]} />
    <Illus x={BX + BW - 160} y={BY - 46} o={S.ease('board', 10, 10)} />
    {S.on('use') ? <>
      <div style={{position: 'absolute', left: SX - 10, top: SY, width: 840, height: 16, borderRadius: 6, background: 'linear-gradient(180deg, #6b5640, #4a3b2c)', boxShadow: '0 10px 20px rgba(0,0,0,0.4)', opacity: S.ease('use', 12)}} />
      <Lab x={SX} y={SY + 26} s={24} mono c={C.dim} o={S.ease('use', 12)}>std::collections</Lab>
      {shelf.map((t, i) => i === 1 ? null : (
        <div key={i} style={{position: 'absolute', left: SX + 10 + i * 200, top: SY - 64, width: 180, height: 60, borderRadius: 10, background: rgba(C.teal, 0.08), border: `2px solid ${rgba(C.teal, 0.35)}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: mono, fontSize: 24, color: rgba(C.teal, 0.6), opacity: S.ease('use', 12, i * 2)}}>{t}</div>
      ))}
      <div style={{position: 'absolute', left: interpolate(slide, [0, 1], [hmX0, hmX1 - 10]), top: interpolate(slide, [0, 1], [hmY0, hmY1]) - Math.sin(slide * Math.PI) * 60, width: 180, height: 60, borderRadius: 10,
        background: rgba(C.teal, 0.2 * (1 - slide)), border: `2px solid ${rgba(C.teal, 0.9 * (1 - slide))}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: mono, fontSize: interpolate(slide, [0, 1], [24, s]), fontWeight: 700, color: C.teal, opacity: slide >= 1 ? 0 : S.ease('use', 10)}}>HashMap</div>
      <Lab x={SX} y={SY + 66} s={24} c={C.dim} o={S.ease('use', 10, 30)}>not in the prelude, and no macro to build one</Lab>
    </> : null}
    <RustCard x={cx} y={cy} s={s} at="use" d={24} code={code} lineAt={['use', 'use', 'insert', 'insert', 'insert', 'yellow']} />
    {S.on('heap') ? <div style={{position: 'absolute', left: BX, top: BY + 400, opacity: S.ease('heap', 12)}}>
      <Badge t="HashMap<String, i32>" s={30} />
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 14}}>on the heap · one key type · one value type</div>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0502 Get, and walk it
export const S0502: React.FC = () => {
  const S = useS();
  const BX = 1180, BY = 250, BW = 620;
  const g = standingsGeom(BX, BY, BW);
  const lit = S.on('get', 22) && !S.on('red') ? S.ease('get', 8, 22) : 0;
  const chain = (k: K, d: number) => S.ease(k, 12, d);
  return (<>
    <H at="get" color={C.blue}>Get, and walk it</H>
    <RustCard x={110} y={250} s={28} at="get" code={CODE.get[1]} />
    <Standings x={BX} y={BY} w={BW} rows={[{k: 'Blue', v: 10, lit: 'get', out: undefined}, {k: 'Yellow', v: 50, kc: C.gold}]} />
    {lit > 0 ? <div style={{position: 'absolute', left: BX + 12, top: g.rowTop(0) - 4, width: BW - 24, height: 86, borderRadius: 12, border: `3px solid ${rgba(C.gold, 0.9 * lit)}`, boxShadow: `0 0 20px ${rgba(C.gold, 0.4 * lit)}`}} /> : null}
    <Runner t="Blue" x={BX + 260} y0={BY - 40} y1={g.rowMid(0)} at="get" dur={20} />
    {/* the result chain for Blue */}
    <div style={{position: 'absolute', left: 110, top: 450, display: 'flex', alignItems: 'center', gap: 16, fontFamily: mono, fontSize: 32}}>
      <span style={{opacity: chain('get', 26)}}><Val t="Some(&10)" color={C.teal} s={32} /></span>
      <span style={{opacity: chain('copied', 0), color: C.blue}}>.copied() →</span>
      <span style={{opacity: chain('copied', 8)}}><Val t="Some(10)" color={C.teal} s={32} /></span>
      <span style={{opacity: chain('copied', 18), color: C.blue}}>.unwrap_or(0) →</span>
      <span style={{opacity: chain('blue', 0)}}><Val t={OUT.get[0]} s={40} /></span>
    </div>
    <Lab x={110} y={410} s={24} c={C.dim} o={chain('get', 26)}>Blue</Lab>
    {/* Red: not there */}
    <Runner t="Red" x={BX + 260} y0={BY - 40} y1={g.rowTop(3) + 10} at="red" dur={30} miss c={C.red} />
    {S.on('red') ? <>
      <div style={{position: 'absolute', left: 110, top: 570, display: 'flex', alignItems: 'center', gap: 16, fontFamily: mono, fontSize: 32}}>
        <span style={{opacity: chain('red', 30)}}><Val t="None" color={C.teal} s={32} /></span>
        <span style={{opacity: chain('red', 36), color: C.blue}}>→</span>
        <span style={{opacity: chain('red', 40)}}><Val t={OUT.get[1]} s={40} /></span>
      </div>
      <Lab x={110} y={530} s={24} c={C.dim} o={chain('red', 30)}>Red</Lab>
      <Illus x={420} y={586} t="for example" o={chain('red', 40)} />
    </> : null}
    <RustCard x={110} y={720} s={28} at="loop" code={CODE.iter[1]} />
    <TerminalCard x={BX} y={720} s={28} at="order" lines={OUT.iterA} />
    <TerminalCard x={BX + 330} y={720} s={28} at="order" d={10} lines={OUT.iterB} />
    <Lab x={BX} y={680} s={22} c={C.dim} o={S.ease('order', 10)}>4 runs of 5</Lab>
    <Lab x={BX + 330} y={680} s={22} c={C.dim} o={S.ease('order', 10, 10)}>1 run of 5</Lab>
    <Illus x={BX + 330} y={950} t="order varies" o={S.ease('order', 10, 20)} />
  </>);
};

// ------------------------------------------------------------------ S0601 Values move in
export const S0601: React.FC = () => {
  const S = useS();
  const BX = 1060, BY = 250, BW = 760;
  const g = standingsGeom(BX, BY, BW, 78, 0.58);
  const mv = S.ease('moved', 24, 8);
  const cards = [{name: 'field_name', val: '"Favorite color"', x: 140, y: 310, tx: g.keyX - 4, ty: g.rowTop(0) + 12}, {name: 'field_value', val: '"Blue"', x: 140, y: 420, tx: g.valX - 18, ty: g.rowTop(0) + 12}];
  const err = S.ease('err', 12);
  const MX = 110, MY = 536, ms = 20;
  const mg = msgGeom(MX, MY, ms);
  const L = E0382.split('\n');
  const caretLine = L.findIndex(l => l.includes('^^^'));
  return (<>
    <H at="cards" color={C.violet}>Values move in</H>
    <Lab x={140} y={250} s={28} c={C.text} o={S.ease('cards', 12)}><span style={{color: C.teal, fontFamily: mono}}>i32</span> is <span style={{color: C.teal}}>Copy</span>: copied in · <span style={{color: C.teal, fontFamily: mono}}>String</span>: moved in</Lab>
    <Standings x={BX} y={BY + 80} w={BW} heads={['KEY', 'VALUE']} split={0.58} rowH={78} minRows={2} title="map" at="cards" s={32} rows={[]} />
    {cards.map((c, i) => {
      const g2 = standingsGeom(BX, BY + 80, BW, 78, 0.58);
      const tx = i === 0 ? g2.keyX - 4 : g2.valX - 18, ty = g2.rowTop(0) + 12;
      return (
        <React.Fragment key={i}>
          {mv > 0 ? <div style={{position: 'absolute', left: c.x - 8, top: c.y - 8, width: 520, height: 96, borderRadius: 14, border: `3px dashed ${rgba(err > 0 && i === 0 ? C.red : C.slate, 0.8)}`, opacity: mv}} /> : null}
          <div style={{position: 'absolute', left: interpolate(mv, [0, 1], [c.x, tx]), top: interpolate(mv, [0, 1], [c.y, ty]) - Math.sin(mv * Math.PI) * 40, opacity: S.ease('cards', 12, 8 + i * 6)}}>
            <div style={{fontFamily: mono, fontSize: interpolate(mv, [0, 1], [24, 0]), color: C.dim, height: interpolate(mv, [0, 1], [30, 0]), overflow: 'hidden'}}>{c.name}</div>
            <div style={{display: 'inline-block', fontFamily: mono, fontSize: interpolate(mv, [0, 1], [36, 30]), fontWeight: 700, color: '#e8d48a', background: rgba(C.gold, 0.1), border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 10, padding: '6px 16px', whiteSpace: 'pre'}}>{c.val}</div>
          </div>
        </React.Fragment>
      );
    })}
    <RustCard x={110} y={620} s={26} at="moved" code={CODE.own[1]} out="err" hl={[{line: 4, at: 'moved', from: 11, to: 34, color: C.gold}]} />
    <CompilerMessage text={E0382} x={MX} y={MY} s={ms} at="err" stagger={2} />
    {S.on('err', 30) ? <Svg>
      <Arrow x1={mg.colX(L[caretLine].indexOf('^') + 5)} y1={MY - 6} x2={140 + 240} y2={310 + 92} at="err" d={30} color={C.red} bend={-30} w={4} />
    </Svg> : null}
    {S.on('refs') ? <Lab x={1060} y={224} w={780} s={28} c={C.text} o={S.ease('refs', 12)}>insert references instead, and what they point to must outlive the map</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0701 Overwrite
export const S0701: React.FC = () => {
  const S = useS();
  const BX = 1100, BY = 300, BW = 640;
  const g = standingsGeom(BX, BY, BW);
  const fade = S.ease('replace', 26);
  const flip = S.ease('replace', 14, 28);
  const VX = g.valX - 30, VY = g.rowTop(0) + 4, VW = 200, VH = 70;
  return (<>
    <H at="board" color={C.gold}>Overwrite</H>
    <RustCard x={110} y={300} s={32} at="board" code={CODE.overwrite[1]} lineAt={['board', 'twice', 'print', 'print']} hl={[{line: 1, at: 'twice', d: 4, color: C.gold}]} />
    <Standings x={BX} y={BY} w={BW} at="board" rows={[{k: 'Blue', v: ''}]} minRows={2} />
    {/* the old score: its tone curve pulled down until it is black */}
    {S.on('board', 8) && flip < 0.5 ? (
      <Fx x={VX} y={VY} w={VW} h={VH} effects={fade > 0 ? [curves({points: [[0, 0], [0.5, 0.5 * (1 - fade)], [1, 1 - fade]], interpolation: 'linear'})] : []}>
        <div style={{position: 'absolute', left: 14, top: 0, height: VH, display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.gold, transform: `rotateX(${flip * 180}deg)`}}>10</div>
      </Fx>
    ) : null}
    {flip >= 0.5 ? <div style={{position: 'absolute', left: VX + 14, top: VY, height: VH, display: 'flex', alignItems: 'center', fontFamily: mono, fontSize: 40, fontWeight: 700, color: C.gold, perspective: 400}}>
      <span style={{display: 'inline-block', transform: `rotateX(${(1 - flip) * 180}deg)`}}>25</span>
    </div> : null}
    {S.on('twice') ? <Lab x={VX + 150} y={VY + 14} s={26} c={C.dim} o={S.ease('twice', 10) * (1 - fade)}>← 25 arrives</Lab> : null}
    <TerminalCard x={110} y={640} s={30} at="print" lines={[OUT.overwrite]} />
    {S.on('print') ? <Lab x={BX} y={BY + 320} s={28} c={C.dim} o={S.ease('print', 10, 10)}>one key, one value at a time</Lab> : null}
  </>);
};
