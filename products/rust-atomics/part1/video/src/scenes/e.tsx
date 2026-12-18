import React from 'react';
import {C, FONT, MONO, H, T, In, Svg, rgba, useS} from '../kit';
import {RustCard, CompilerMessage, rustGeom} from '../rustkit';
import {TH, Illus} from '../series';
import {H_, mix, seg, lerp, Tx, Draw, Guy, Room, Carton, Shelf, Cap, Window} from '../world';
import * as K from '../code';

const Mn: React.FC<{c?: string; children: React.ReactNode}> = ({c = C.teal, children}) => <span style={{fontFamily: MONO, color: c, fontSize: '0.94em'}}>{children}</span>;
/** A removal sticker: teal "can move" (Send) or gold "can be shared" (Sync). peel 0..1 curls it off. */
const Sticker: React.FC<{x: number; y: number; kind: 'send' | 'sync'; s?: number; rot?: number; p?: number; peel?: number}> = ({x, y, kind, s = 1, rot = 0, p = 1, peel = 0}) => {
  if (p <= 0.01 || peel >= 0.99) return null; const c = kind === 'send' ? C.teal : C.gold;
  return <g transform={`translate(${x + peel * 40},${y - peel * 70}) rotate(${rot - peel * 40}) scale(${s * (1.5 - 0.5 * Math.min(1, p))})`} opacity={Math.min(1, p * 2) * (1 - seg(peel, 0.6, 1))}><rect x={-86} y={-34} width={172} height={68} rx={12} fill="#000" opacity={0.2} transform="translate(3,5)" /><rect x={-86} y={-34} width={172} height={68} rx={12} fill={c} />{kind === 'send' ? <path d="M-70,0 h20 m-9,-9 l10,9 l-10,9" stroke={C.bg} strokeWidth={5} fill="none" /> : <g stroke={C.bg} strokeWidth={5} fill="none"><circle cx={-66} cy={0} r={9} /><circle cx={-54} cy={0} r={9} /></g>}<Tx x={18} y={0} s={kind === 'send' ? 24 : 22} c={C.bg}>{kind === 'send' ? 'can move' : 'can share'}</Tx></g>;
};

// ------------------------------------------------------------------ S0601: removal stickers
export const S0601: React.FC = () => {
  const S = useS(); const X = 100, Y = 235, W = 1750, HH = 770, fy = Y + HH - 120;
  const tb = S.ease('table', 34);
  const bx = [{t: 'i32', at: 'int', send: 'int', sync: 'int'}, {t: 'Arc<i32>', at: 'arc', send: 'arc', sync: 'arc'}, {t: 'Rc<i32>', at: 'rc'}, {t: 'Cell<i32>', at: 'cell', send: 'give'}] as {t: string; at: string; send?: string; sync?: string}[];
  const rows: [string[], boolean, boolean, number][] = [[['i32', 'bool', 'str'], true, true, 0], [['Arc<i32>', 'AtomicI32', 'Mutex<i32>'], true, true, 1], [['Cell<i32>', 'RefCell<i32>'], true, false, 3], [['Rc<i32>', '*mut i32'], false, false, 2]];
  const rowY = (i: number) => Y + 155 + i * 146;
  return (
    <>
      <H>Two questions about a type</H>
      <Svg>
        <Room id="s61" x={X} y={Y} w={W} h={HH} floor={120} lx={0.5}>
          {tb < 0.5 ? <g opacity={1 - tb * 2}>
            {S.on('send') ? <g opacity={S.lin('send', 10)}><circle cx={X + 190} cy={Y + 110} r={62} fill={C.teal} /><circle cx={X + 190} cy={Y + 110} r={26} fill={H_.wallD} /><rect x={X + 190} y={Y + 48} width={150} height={38} fill={C.teal} /><Tx x={X + 290} y={Y + 124} s={54} a="start" mono c={C.teal}>Send</Tx><Tx x={X + 440} y={Y + 126} s={32} a="start">give it to another thread</Tx></g> : null}
            {S.on('sync') ? <g opacity={S.lin('sync', 10)}><circle cx={X + 1050} cy={Y + 110} r={62} fill={C.gold} /><circle cx={X + 1050} cy={Y + 110} r={26} fill={H_.wallD} /><rect x={X + 1050} y={Y + 48} width={150} height={38} fill={C.gold} /><Tx x={X + 1150} y={Y + 124} s={54} a="start" mono c={C.gold}>Sync</Tx><Tx x={X + 1300} y={Y + 126} s={32} a="start">share it between threads</Tx></g> : null}
          </g> : <g opacity={(tb - 0.5) * 2}><rect x={X + 50} y={Y + 34} width={W - 100} height={HH - 70} rx={20} fill="#12161d" opacity={0.82} /><Tx x={X + 1190} y={Y + 96} s={44} mono c={C.teal}>Send</Tx><Tx x={X + 1510} y={Y + 96} s={44} mono c={C.gold}>Sync</Tx>
            {rows.map(([names, a, b, from], i) => <g key={i}><path d={`M${X + 80},${rowY(i) - 15} h${W - 160}`} stroke={rgba(C.slate, 0.3)} strokeWidth={2} />{names.map((n, k) => <Tx key={n} x={X + 260 + [0, 270, 540][k] + (k ? 0 : 0)} y={rowY(i) + 60} s={36} mono a="start">{n}</Tx>)}
              {a ? <Sticker x={X + 1190} y={rowY(i) + 60} kind="send" /> : <Tx x={X + 1190} y={rowY(i) + 60} s={44} c={C.red}>no</Tx>}{b ? <Sticker x={X + 1510} y={rowY(i) + 60} kind="sync" /> : <Tx x={X + 1510} y={rowY(i) + 60} s={44} c={C.red}>no</Tx>}{void from}</g>)}</g>}
          {bx.map((b, i) => {
            const on = S.on(b.at); const row = rows.findIndex(r => r[3] === i), x = lerp(X + 250 + i * 416, X + 160, tb), y = lerp(fy + 60, rowY(row) + 104, tb), sc = lerp(1, 0.36, tb);
            return <g key={b.t} transform={`translate(${x},${y}) scale(${sc})`} opacity={on ? 1 : 0.5}><Carton x={0} y={0} w={330} h={280} label={tb < 0.5 ? b.t : undefined} s={40} />
              {tb < 0.4 && on ? <>{b.send ? <Sticker x={-40} y={-240} kind="send" s={1.06} rot={-6} p={S.ease(b.send, 14, 6)} /> : null}{b.sync ? <Sticker x={44} y={-44} kind="sync" s={1.06} rot={5} p={S.ease(b.sync, 14, 16)} /> : null}
                {i === 3 && S.on('ref') ? <Sticker x={44} y={-44} kind="sync" s={1.06} rot={5} p={S.ease('ref', 14, -4)} peel={S.ease('ref', 24, 22)} /> : null}{i === 2 && S.on('rc', 12) ? <g opacity={S.lin('rc', 8, 12)}><rect x={-100} y={-80} width={200} height={64} rx={12} fill="#7b2730" /><Tx x={0} y={-48} s={38} c="#ffe6e2">neither</Tx></g> : null}</> : null}</g>;
          })}
        </Room>
      </Svg>
    </>
  );
};

// ------------------------------------------------------------------ S0602: a shelf that doesn't bend
export const S0602: React.FC = () => {
  const S = useS(); const X = 1010, Y = 235, W = 840, HH = 770, sx = X + 110, sy = Y + 470, sw = 620;
  const inn = S.on('in'), h = S.ease('out', 18, -16), ph = S.ease('phantom', 22), lift = S.ease('no', 26, 16), ptr = S.ease('in', 20), sg = S.lin('impl', 56, 4), bend = 26 * (inn ? ptr * 1.6 : h);
  const gx = 100, gy = 235, g = rustGeom(gx, gy, 38);
  const L = K.UNSAFE_IMPL.split('\n'), len = [L[4].length, L[5].length], p1 = seg(sg, 0, 0.5), p2 = seg(sg, 0.5, 1), row = p1 < 1 ? 0 : 1, col = row === 0 ? p1 * len[0] : p2 * len[1];
  return (
    <>
      <H>Automatic, unless you say otherwise</H>
      {!inn ? <RustCard code={K.NOT_SYNC} x={100} y={235} s={37} w={860} at={0} d={4} hl={[{line: 1, at: 'every', out: 'out', color: C.teal}, {line: 2, at: 'out'}]} lineAt={[undefined, undefined, 'out', undefined]} /> :
        <RustCard code={L.slice(0, 3).join('\n') + '\n\n\n'} x={100} y={235} s={38} w={860} at="in" style={{height: 44 + 6 * 57}} />}
      {inn ? <>{[0, 1].map(i => { const p = i ? p2 : p1; return p > 0 ? <div key={i} style={{position: 'absolute', left: 0, top: 0}}><div style={{position: 'absolute', left: g.colX(0), top: g.lineTop(4 + i), height: g.lh, lineHeight: `${g.lh}px`, fontFamily: MONO, fontStyle: 'italic', fontSize: 38, whiteSpace: 'pre', color: '#ffe7b0'}}>{L[4 + i].slice(0, Math.floor(p * len[i]))}</div></div> : null; })}
        {sg > 0 && sg < 1 ? <Svg><g transform={`translate(${g.colX(col)},${g.lineY(4 + row) + 12}) rotate(-52)`}><path d="M0,0 L34,-9 L40,0 L34,9 Z" fill={H_.brass} /><path d="M4,0 H30" stroke={H_.ink} strokeWidth={2.5} /><rect x={38} y={-11} width={52} height={22} rx={6} fill="#1c2740" /><rect x={88} y={-14} width={10} height={28} fill={H_.brass} /><rect x={98} y={-15} width={130} height={30} rx={13} fill="#27365a" /><rect x={104} y={-12} width={116} height={7} rx={3} fill="#fff" opacity={0.25} /></g></Svg> : null}</> : null}
      <In at="every" x={100} y={545} w={860} out="out"><T s={40} w={800}>every field is <Mn>Send</Mn></T><T s={40} w={800} c={C.teal}>so the struct is <Mn>Send</Mn></T></In>
      <In at="phantom" x={100} y={545} w={860} out="in"><T s={40} w={800}><Mn>PhantomData</Mn>: acts like a field,</T><T s={40} w={800} c={C.gold}>takes 0 bytes</T></In>
      <In at="promise" x={100} y={660} w={860}><T s={44} w={800} c={C.gold}>A promise the compiler can't check.</T><T s={34} c={C.dim} style={{marginTop: 10}}>it takes your word for it</T></In>
      <Svg>
        <Room id="s62" x={X} y={Y} w={W} h={HH} floor={90} lx={0.5}>
          <Window x={X + W - 190} y={Y + 70} w={110} h={140} />
          <path d={`M${sx},${sy + 8} H${sx + sw}`} stroke={C.dim} strokeWidth={3} strokeDasharray="8 9" opacity={0.6} />
          <Shelf x={sx} y={sy} w={sw} bend={bend} />
          <Cap x={sx + 80} y={sy - 320} t="struct X" n={8} mono s={34} c={C.teal} />
          {!inn ? <>{h > 0 || S.on('every') ? <Carton x={sx + 190} y={sy + bend * 0.85 - (1 - Math.max(h, S.ease('every', 16))) * 200} w={230} h={150} label="handle" s={36} /> : null}
            {ph > 0 ? <g opacity={Math.min(1, ph * 2)} transform={`translate(0,${-(1 - ph) * 180})`}><rect x={sx + 340} y={sy + bend * 0.8 - 150} width={230} height={150} rx={4} fill={rgba(C.gold, 0.06)} stroke={C.gold} strokeWidth={5} strokeDasharray="13 10" /><path d={`M${sx + 340},${sy + bend * 0.8 - 150} l16,-22 h198 l16,22`} fill="none" stroke={C.gold} strokeWidth={5} strokeDasharray="13 10" /><Tx x={sx + 455} y={sy + bend * 0.8 - 72} s={34} mono c={C.gold}>Cell&lt;()&gt;</Tx></g> : null}</> :
            <g transform={`translate(0,${-(1 - ptr) * 200})`} opacity={ptr}><rect x={sx + 170} y={sy + bend * 0.95 - 170} width={280} height={170} rx={6} fill="#7a3f48" /><rect x={sx + 170} y={sy + bend * 0.95 - 170} width={280} height={14} fill="#fff" opacity={0.15} /><Tx x={sx + 310} y={sy + bend * 0.95 - 84} s={40} mono c="#ffe6e2">*mut i32</Tx><path d={`M${sx + 450},${sy + bend - 120} q70,-20 90,-90`} stroke="#d9a0a0" strokeWidth={7} fill="none" /><path d={`M${sx + 524},${sy + bend - 200} l20,-22 l6,30 z`} fill="#d9a0a0" /></g>}
          {h > 0.5 || (inn && ptr > 0.5) ? <g><path d={`M${sx + sw + 30},${sy + 8} V${sy + 8 + bend}`} stroke={C.gold} strokeWidth={6} /><path d={`M${sx + sw + 18},${sy + 8} h24 M${sx + sw + 18},${sy + 8 + bend} h24`} stroke={C.gold} strokeWidth={5} /></g> : null}
          {!inn && h > 0.5 ? <><Cap x={sx + 190} y={sy + 92} t="4 bytes" n={7} s={32} c={C.gold} />{S.on('no') ? <Cap x={sx + 455} y={sy + 92} t="+ 0 bytes" n={9} s={32} c={C.gold} o={S.lin('no', 10)} /> : null}</> : null}
          {S.on('every', 8) && !inn ? <><Sticker x={sx + 180} y={sy + 190} kind="send" s={1.35} p={S.ease('every', 14, 10)} /><Sticker x={sx + 440} y={sy + 190} kind="sync" s={1.35} p={S.ease('every', 14, 30)} peel={lift} /></> : null}
          {inn && !S.on('impl') ? <Tx x={sx + 310} y={sy + 190} s={36} c={C.red} o={S.lin('in', 10, 12)}>neither Send nor Sync</Tx> : null}
          {S.on('impl') ? <><Sticker x={sx + 180} y={sy + 190} kind="send" s={1.35} p={S.ease('impl', 12, 32)} /><Sticker x={sx + 440} y={sy + 190} kind="sync" s={1.35} p={S.ease('impl', 12, 60)} /></> : null}
        </Room>
      </Svg>
    </>
  );
};

// ------------------------------------------------------------------ S0603: the stair gate
export const S0603: React.FC = () => {
  const S = useS(); const X = 960, Y = 235, W = 890, HH = 500, fy = Y + HH - 46, gx = X + 500;
  const scan = S.lin('everything', 46), sw = S.ease('swap', 16), l3 = S.on('swap', 24), open = S.ease('swap', 24, 34), walk = S.ease('swap', 40, 56);
  const bx = lerp(X + 110, X + 290, S.ease('asks', 26)) + walk * 215, by = fy - 120 - Math.max(0, walk - 0.35) * 110;
  const items: [string, string][] = [['i32', C.gold], ['Vec<i32>', C.blue], [sw > 0.5 ? 'Arc<i32>' : 'Rc<i32>', sw > 0.5 ? C.teal : C.red]];
  return (
    <>
      <H>Caught at the door</H>
      {S.on('swap', 8) ? <RustCard code={K.ARC_SEND} x={100} y={250} s={38} w={820} at="swap" d={8} hl={[{line: 0, at: 'swap', d: 14, from: 8, to: 16, color: C.teal}]} /> : <RustCard code={K.RC_SEND} x={100} y={250} s={38} w={820} at="stopped" hl={[{line: 2, at: 'one', color: C.red}]} />}
      <Svg>
        <Room id="s63" x={X} y={Y} w={W} h={HH} floor={46} lx={0.6}>
          {[0, 1, 2, 3, 4, 5].map(i => <g key={i}><rect x={gx + 60 + i * 62} y={fy - (i + 1) * 46} width={W} height={HH} fill={mix(H_.wood, '#000000', 0.06 * i)} /><rect x={gx + 56 + i * 62} y={fy - (i + 1) * 46} width={W} height={10} fill={H_.woodL} /></g>)}
          <Guy x={bx - 60} y={fy + 24 - Math.max(0, walk - 0.35) * 110} who="A" s={1.2} look={0.7} hr={[60, -122]} hl={[10, -116]} walk={(walk > 0 && walk < 1) ? walk * 6 : S.ease('asks', 26) < 0.98 && S.on('asks') ? S.ease('asks', 26) * 4 : 0} />
          {items.map(([t, c], i) => { const y = by - 22 - i * 52; return <g key={i}><rect x={bx - 78 + i * 8} y={y - 26} width={196} height={50} rx={12} fill={mix(c, '#12161d', 0.25)} /><rect x={bx - 78 + i * 8} y={y - 26} width={196} height={12} rx={6} fill="#fff" opacity={0.15} /><Tx x={bx + 20 + i * 8} y={y} s={30} mono c={C.bg}>{t}</Tx></g>; })}
          <path d={`M${bx - 96},${by} h224 l-22,108 h-180 z`} fill="#c9b48a" />{[0, 1, 2, 3].map(i => <path key={i} d={`M${bx - 88 + i * 5},${by + 22 + i * 24} h${208 - i * 10}`} stroke="#9c8659" strokeWidth={5} strokeDasharray="20 12" strokeDashoffset={i * 16} />)}<rect x={bx - 102} y={by - 8} width={236} height={18} rx={9} fill="#ddcaa2" />
          {scan > 0 && scan < 1 && !S.on('swap') ? <rect x={bx - 110} y={by - 30 - scan * 104 - 16} width={260} height={32} rx={8} fill="#ffffff" opacity={0.28} /> : null}
          {/* gate */}
          <rect x={gx - 16} y={fy - 196} width={20} height={216} rx={4} fill={H_.cream} /><g transform={`translate(${gx},${fy - 180}) scale(${Math.cos(open * 1.4)},1)`}><rect x={0} y={0} width={170} height={16} rx={6} fill={H_.cream} /><rect x={0} y={150} width={170} height={16} rx={6} fill={H_.cream} />{[0, 1, 2, 3, 4, 5].map(i => <rect key={i} x={8 + i * 28} y={6} width={11} height={156} rx={4} fill={H_.cream} />)}</g>
          <Cap x={gx + 110} y={Y + 72} t="F: Send" n={7} mono s={38} c={C.teal} />
          {S.on('asks', 10) ? <g><rect x={X + 40} y={Y + 30} width={280} height={84} rx={20} fill="#12161d" opacity={0.9} />{[0, 1, 2].map(i => { const lit = S.on('everything', 12 + i * 15), c = i < 2 ? C.green : l3 ? C.green : C.red; return <circle key={i} cx={X + 104 + i * 76} cy={Y + 72} r={24} fill={lit ? c : '#39404d'} />; })}</g> : null}
        </Room>
      </Svg>
      <CompilerMessage text={K.E0277_TRIM} x={100} y={770} s={32} w={1290} at="doesnt" out="swap" />
      <Illus x={1430} y={800} t="output trimmed" at="doesnt" d={8} out="swap" />
      <In at="one" x={100} y={560} w={820} out="swap"><T s={42} w={800} c={C.red}>one <Mn c={C.red}>Rc</Mn> is enough to refuse it all</T></In>
      <In at="swap" x={100} y={790} w={1750}><T s={50} w={800} c={C.green}>With an <Mn c={C.green}>Arc</Mn>, every light is green, and it compiles.</T></In>
    </>
  );
};
void FONT; void TH; void Draw;
