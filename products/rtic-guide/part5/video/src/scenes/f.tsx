// Chapters 8–9: big messages, and the three tools (S0801, S0802, S0901).
import React from 'react';
import {C, FONT, MONO, rgba, useS} from '../kit';
import {W, ez, lin, lerp, clamp01, Title, Lab, Illus, Cap, Code, TaskCard, Svg} from '../motifs';
import {V, CODE, fmtInt} from '../values';
import {TITLE} from '../script.mjs';

// ---------------------------------------------------------------- S0801 Two copies, or one pointer
/** A thick catalogue volume; fill 0..1 is how much of it has been copied in. */
const Volume: React.FC<{x: number; y: number; fill?: number; label?: string; o?: number; ghost?: boolean}> = ({x, y, fill = 1, label, o = 1, ghost}) => (
  <g opacity={o * (ghost ? 0.3 : 1)}>
    <rect x={x} y={y} width={120} height={170} rx={6} fill={rgba('#5a3b22', 0.35)} stroke={rgba(W.brass, 0.5)} strokeWidth={2} strokeDasharray={fill < 1 ? '5 5' : undefined} />
    <rect x={x} y={y + 170 * (1 - fill)} width={120} height={170 * fill} rx={6} fill="#6b3f22" stroke={W.brass} strokeWidth={2} />
    {fill > 0.6 ? <>
      <rect x={x + 10} y={y + 20} width={100} height={6} fill={W.brass} /><rect x={x + 10} y={y + 144} width={100} height={6} fill={W.brass} />
      <text x={x + 60} y={y + 94} textAnchor="middle" fill={W.brassL} fontFamily={FONT} fontSize={18} fontWeight={800}>{label}</text>
    </> : null}
  </g>
);
export const S0801: React.FC = () => {
  const S = useS();
  const {buffer_bytes, bytes_by_value, pointer_bytes, bytes_by_pointer} = V.copies;
  const st = [{x: 220, t: 'sender'}, {x: 900, t: 'channel'}, {x: 1580, t: 'receiver'}];
  const c1 = ez(S, 'twice', 40), c2 = ez(S, 'twice', 40, 50);
  const ptr = ez(S, 'ptr', 12);
  const card = ez(S, 'ptr', 70, 10);
  const outside = ez(S, 'outside', 16);
  const byValue = c2 >= 1 ? bytes_by_value : c1 >= 1 ? buffer_bytes : 0;
  const byPtr = card >= 1 ? bytes_by_pointer : card >= 0.5 ? pointer_bytes : 0;
  // the clerk's hand: travels along whichever volume is being copied
  const hand = c1 > 0 && c1 < 1 ? [st[1].x + 60, 300 + 170 * (1 - c1)] : c2 > 0 && c2 < 1 ? [st[2].x + 60, 300 + 170 * (1 - c2)] : null;
  const wy = (x: number) => lerp(640, 610, (x - 280) / 1360);
  const cx = card <= 0.5 ? lerp(st[0].x + 60, st[1].x + 60, card / 0.5) : lerp(st[1].x + 60, st[2].x + 60, (card - 0.5) / 0.5);
  return (
    <>
      <Title>Two copies, or one pointer</Title>
      <Svg>
        {st.map((s, i) => <g key={i}>
          <rect x={s.x - 50} y={480} width={220} height={12} rx={3} fill={W.wood} stroke={i === 0 && outside > 0 ? 'none' : 'none'} />
          <text x={s.x + 60} y={530} textAnchor="middle" fill={rgba(W.ink, 0.75)} fontFamily={FONT} fontSize={24} fontWeight={700}>{s.t}</text>
        </g>)}
        {outside > 0 ? <g opacity={outside}><rect x={st[0].x - 66} y={290} width={252} height={212} rx={10} fill="none" stroke={W.amber} strokeWidth={3} strokeDasharray="8 7" />
          <text x={st[0].x + 60} y={278} textAnchor="middle" fill={W.amber} fontFamily={FONT} fontSize={22} fontWeight={700} fontStyle="italic">the allocator's</text></g> : null}
        <Volume x={st[0].x} y={310} label={`${buffer_bytes} bytes`} />
        <Volume x={st[1].x} y={310} fill={c1} label={`${buffer_bytes} bytes`} ghost={ptr > 0} />
        <Volume x={st[2].x} y={310} fill={c2} label={`${buffer_bytes} bytes`} ghost={ptr > 0} />
        {hand ? <g transform={`translate(${hand[0]},${hand[1]})`}><ellipse cx={0} cy={0} rx={30} ry={18} fill="#d8b48e" /><rect x={10} y={-4} width={60} height={8} rx={4} fill="#d8b48e" /><line x1={-14} y1={4} x2={-36} y2={24} stroke="#2a2210" strokeWidth={4} /></g> : null}
        {/* the canister line the shelfmark card travels along */}
        {ptr > 0 ? <g opacity={ptr}>
          <line x1={280} y1={wy(280)} x2={1640} y2={wy(1640)} stroke={W.wire} strokeWidth={3} />
          <g transform={`translate(${cx},${wy(cx) + 14})`}><rect x={-46} y={0} width={92} height={50} rx={4} fill={W.paper} stroke={W.brassD} strokeWidth={2} />
            <text x={0} y={33} textAnchor="middle" fill="#2a2210" fontFamily={MONO} fontSize={22} fontWeight={800}>P·017</text></g>
        </g> : null}
      </Svg>
      <div style={{position: 'absolute', left: 1240, top: 190, width: 580, textAlign: 'right', fontFamily: MONO, fontSize: 30, fontWeight: 700, lineHeight: 1.5}}>
        <div style={{color: W.brassL, opacity: ez(S, 'twice', 10)}}>by value: {byValue} bytes copied</div>
        <div style={{color: W.mint, opacity: ptr}}>by pointer: {byPtr} bytes copied</div>
      </div>
      <Illus x={100} y={190} />
      <Cap x={100} y={720} w={1720} s={25} o={ez(S, 'twice', 14, 90)}>by value: sender → channel → receiver = {V.copies.copies} copies × {buffer_bytes} bytes = {bytes_by_value} bytes</Cap>
      <Cap x={100} y={790} w={1720} s={25} o={ez(S, 'ptr', 14, 60)}>by pointer: {V.copies.copies} copies of a {pointer_bytes}-byte pointer (32-bit chip)</Cap>
      <Cap x={100} y={860} w={1720} s={25} o={ez(S, 'outside', 14)}>a global allocator, or a fixed memory pool</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0802 A pool of blocks
const CB = {x: 1020, y: 200, w: 470, h: 420};
const PER_SHELF = 64, SHELVES = V.pool.capacity / 64;
export const S0802: React.FC = () => {
  const S = useS();
  const stack = (k: number) => ez(S, 'init', 10, k * 7);
  const take = ez(S, 'take', 24);
  const gaps = [{s: 2, i: 20}, {s: 5, i: 41}];
  const back0 = ez(S, 'ret', 18), back1 = ez(S, 'ret', 18, 40);
  const travel = ez(S, 'take', 30, 26);
  const read = ez(S, 'read', 16), real = ez(S, 'real', 16);
  const spineX = (i: number) => CB.x + 30 + i * 6.4;
  const shelfY = (k: number) => CB.y + 30 + k * 48;
  const out = (j: number) => (j === 0 ? take * (1 - back0) : take * (1 - back1));
  return (
    <>
      <Title>A pool of blocks</Title>
      <Code x={100} y={180} w={880} s={16} code={CODE.s8_pool} hl={[{at: 'read', a: 1, b: 2, c: C.red, until: 'real'}]} />
      <Code x={100} y={290} w={880} s={15} code={CODE.s8_init} hl={[{at: 'init', a: 3, b: 6, until: 'take'}, {at: 'take', a: 13, b: 17, until: 'ret'}, {at: 'ret', a: 21, b: 22, until: 'read'}, {at: 'read', a: 12, b: 13, c: C.red, until: 'real'}]} />
      <Svg>
        <rect x={CB.x} y={CB.y} width={CB.w} height={CB.h} rx={8} fill={W.woodD} stroke={W.wood} strokeWidth={8} />
        {[...Array(SHELVES)].map((_, k) => {
          const p = stack(k);
          return <g key={k}>
            <rect x={CB.x + 16} y={shelfY(k) + 40} width={CB.w - 32} height={6} fill={W.wood} />
            <g transform={`translate(${(1 - p) * 300},0)`} opacity={p}>
              {[...Array(PER_SHELF)].map((_, i) => {
                const gi = gaps.findIndex(g => g.s === k && g.i === i);
                if (gi >= 0 && out(gi) > 0.5) return null;
                return <rect key={i} x={spineX(i)} y={shelfY(k)} width={4.6} height={38} fill={p >= 1 ? W.paper : W.paperD} opacity={p >= 1 ? 0.9 : 0.6} />;
              })}
            </g>
          </g>;
        })}
        {/* the two boxes, banded in brass, and the tags that travel to foo and bar */}
        {take > 0 && take < 1 ? gaps.map((g, j) => <rect key={j} x={spineX(g.i) + 20 * take} y={shelfY(g.s) - 30 * take} width={8} height={38} fill={W.paper} stroke={W.brass} strokeWidth={2} />) : null}
        {take > 0 ? <line x1={1560} y1={470} x2={1800} y2={470} stroke={W.wire} strokeWidth={3} opacity={take} /> : null}
        {take > 0 ? [0, 1].map(j => {
          const o = out(j);
          if (o <= 0.02) return null;
          const tx = lerp(1560, j === 0 ? 1640 : 1770, travel);
          return <g key={j} opacity={o}><rect x={tx - 26} y={478} width={52} height={26} rx={4} fill={W.brass} /><text x={tx} y={497} textAnchor="middle" fill="#2a2210" fontFamily={MONO} fontSize={16} fontWeight={800}>Box</text></g>;
        }) : null}
      </Svg>
      <Lab x={CB.x} y={CB.y + CB.h + 10} s={22} c={W.brassL} mono wt={700}>{V.pool.capacity} blocks</Lab>
      <TaskCard x={1540} y={200} name="init" kind="init" s={20} o={1 - ez(S, 'take', 10)} />
      <TaskCard x={1540} y={290} name="i2c0" kind="hw" s={20} o={ez(S, 'take', 10)} />
      <TaskCard x={1580} y={380} name="foo" kind="sw" s={20} o={ez(S, 'take', 10, 20)} />
      <TaskCard x={1710} y={380} name="bar" kind="sw" s={20} o={ez(S, 'take', 10, 20) * (1 - ez(S, 'ret', 12, 30))} />
      {/* the two open notebooks */}
      {read > 0 ? <div style={{position: 'absolute', left: 1020, top: 660, opacity: read, display: 'flex', gap: 20, alignItems: 'flex-end'}}>
        <div style={{width: 150, height: 120, background: W.paper, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 800, color: '#2a2210', boxShadow: '0 6px 16px rgba(0,0,0,0.4)'}}>{V.copies.buffer_bytes}</div>
        <div style={{fontFamily: MONO, fontSize: 22, color: W.brassL, width: 110}}>one page: <span style={{color: C.ty}}>u8</span></div>
      </div> : null}
      {real > 0 ? <div style={{position: 'absolute', left: 1380, top: 640, opacity: real, display: 'flex', gap: 16, alignItems: 'flex-end'}}>
        <div style={{position: 'relative', width: 170, height: 140}}>
          {[...Array(8)].map((_, k) => <div key={k} style={{position: 'absolute', left: k * 3, top: k * -2, width: 150, height: 130, background: W.paper, border: `1px solid ${W.paperD}`, borderRadius: 4, backgroundImage: `repeating-linear-gradient(0deg, transparent 0 9px, ${rgba('#5a4520', 0.25)} 9px 10px)`}} />)}
        </div>
        <div style={{fontFamily: MONO, fontSize: 22, color: W.brassL}}><span style={{color: C.ty}}>[u8; {V.copies.buffer_bytes}]</span><br />{V.copies.buffer_bytes} pages</div>
      </div> : null}
      <Illus x={CB.x + CB.w - 150} y={CB.y - 40} />
      <Cap x={1020} y={830} w={800} s={21} o={read}>as written, each block holds one byte (<span style={{fontFamily: MONO}}>u8</span>): <span style={{fontFamily: MONO}}>P.alloc({V.copies.buffer_bytes})</span> boxes the number {V.copies.buffer_bytes}</Cap>
      <Cap x={1020} y={914} w={800} s={21} o={real}>for real buffers, the block type is the buffer: <span style={{fontFamily: MONO}}>[u8; {V.copies.buffer_bytes}]</span></Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0901 Three tools
export const S0901: React.FC = () => {
  const S = useS();
  const lamps = [{k: 'ch', c: W.brass, t: 'channel: a fixed queue; senders wait when full; ends report when the other is gone'},
    {k: 'mono', c: W.amber, t: 'monotonic: wait for a span, until an instant, or with a deadline; measured from the plan'},
    {k: 'ptr', c: W.mint, t: 'pointer: send the address, not the buffer'}];
  const MX = 420;
  const titleO = ez(S, 'ptr', 20, 40);
  return (
    <>
      <Svg>
        <rect x={MX - 220} y={800} width={440} height={60} fill="#1a2330" stroke={rgba(W.brass, 0.4)} />
        <rect x={MX - 8} y={180} width={16} height={620} fill={W.wire} />
        <line x1={MX - 70} y1={200} x2={MX + 70} y2={200} stroke={W.wire} strokeWidth={6} />
        {lamps.map((l, i) => {
          const y = 300 + i * 170;
          const on = ez(S, l.k, 14);
          return <g key={i}>
            <line x1={MX} y1={y} x2={MX + 60} y2={y} stroke={W.wire} strokeWidth={4} />
            {on > 0 ? <circle cx={MX + 90} cy={y} r={60} fill={rgba(l.c, 0.25 * on)} /> : null}
            <circle cx={MX + 90} cy={y} r={30} fill={on > 0 ? l.c : '#1c2430'} stroke={W.brassD} strokeWidth={4} opacity={0.3 + 0.7 * Math.max(on, 0.0001)} />
          </g>;
        })}
      </Svg>
      {lamps.map((l, i) => <div key={i} style={{position: 'absolute', left: MX + 170, top: 300 + i * 170 - 40, width: 1200, opacity: ez(S, l.k, 14, 6), transform: `translateX(${(1 - ez(S, l.k, 14, 6)) * 20}px)`, fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text, lineHeight: 1.3}}>
        <span style={{color: l.c, fontWeight: 800}}>{l.t.split(':')[0]}:</span>{l.t.slice(l.t.indexOf(':') + 1)}
      </div>)}
      <div style={{position: 'absolute', left: MX - 300, top: 880, width: 1500, opacity: titleO, fontFamily: FONT, fontSize: 64, fontWeight: 800, color: C.text}}>{TITLE}</div>
      <Illus x={MX - 300} y={190} />
    </>
  );
};
