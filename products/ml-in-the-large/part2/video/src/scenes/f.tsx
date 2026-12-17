// Chapter 7: style (S0701 include, S0702 curves and the misuse of open, S0703 the method with its icons).
import React from 'react';
import {curves} from '@remotion/effects/curves';
import {C, FONT, MONO, H, rgba, useS} from '../kit';
import {SmlListing, Fx, Lab, Mono, Mark, Illus, ez, lerp, clamp01, paintSml, smlLine, lineY, colX} from '../motifs';
import {SMALLBIG, BAD1, BAD2, lines} from '../code';
import {wordF, ModBox, DPath} from './common';

// ================================================================ S0701 Good style
export const S0701: React.FC = () => {
  const S = useS();
  const fS = S.at('small'), fD = S.at('diff'), fI = S.at('include'), fL = S.at('light');
  const grow = S.on('include') ? ez(S, fI, 30) : 0;
  const lit = S.on('light') ? ez(S, fL, 12) : 0;
  const SM = {x: 260, y: 470, w: 440, h: 130}, BG = {x: 150, y: 330, w: 660, h: 470};
  return (
    <>
      <H>Good style</H>
      <div style={{position: 'absolute', left: SM.x, top: SM.y, width: SM.w, height: SM.h, boxSizing: 'border-box', borderRadius: 16, border: `3px dashed ${C.gold}`, background: rgba(C.gold, 0.06 + 0.12 * lit), boxShadow: lit > 0 ? `0 0 ${28 * lit}px ${rgba(C.teal, 0.5)}` : undefined, opacity: ez(S, fS, 14)}}>
        <div style={{position: 'absolute', left: 16, top: -20, background: C.bg, padding: '0 10px', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.gold}}>SmallTbl</div>
        <Mono x={30} y={44} s={30} c={C.text}>{paintSml('sig ... end')}</Mono>
      </div>
      {grow > 0 ? (
        <div style={{position: 'absolute', left: lerp(SM.x, BG.x, grow), top: lerp(SM.y, BG.y, grow), width: lerp(SM.w, BG.w, grow), height: lerp(SM.h, BG.h, grow), boxSizing: 'border-box', borderRadius: 22, border: `4px dashed ${C.amber}`, background: rgba(C.amber, 0.04 + 0.08 * lit), boxShadow: lit > 0 ? `0 0 ${28 * lit}px ${rgba(C.violet, 0.45)}` : undefined}}>
          <div style={{position: 'absolute', left: 16, top: -22, background: C.bg, padding: '0 10px', fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.amber, opacity: grow}}>BigTbl</div>
          <Mono x={30} y={30} s={26} c={C.text} o={ez(S, fI + 20, 10)}>{paintSml('include SmallTbl')}</Mono>
          <Mono x={30} y={BG.h - 120} s={26} c={C.text} o={ez(S, fI + 26, 10)}>{paintSml('datatype DebugInfo = ...')}</Mono>
          <Mono x={30} y={BG.h - 72} s={26} c={C.text} o={ez(S, fI + 32, 10)}>{paintSml('val printInfo: unit -> unit')}</Mono>
        </div>
      ) : null}
      {S.on('diff') ? <SmlListing x={940} y={260} w={880} s={24} code={SMALLBIG} o={ez(S, fD, 14)} hl={[{at: 'include', a: 3, b: 8, c: C.amber}]} /> : null}
      {/* each functor asks for just the signature it uses */}
      {S.on('light') ? (
        <div style={{opacity: lit}}>
          <Illus x={940} y={620} t="for example" />
          <div style={{position: 'absolute', left: 940, top: 670, padding: '10px 18px', borderRadius: 12, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.1), fontFamily: MONO, fontSize: 26, fontWeight: 600, whiteSpace: 'pre'}}>{paintSml('functor UseTbl(structure T: SmallTbl)')}</div>
          <div style={{position: 'absolute', left: 940, top: 760, padding: '10px 18px', borderRadius: 12, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.1), fontFamily: MONO, fontSize: 26, fontWeight: 600, whiteSpace: 'pre', opacity: ez(S, fL + 12, 10)}}>{paintSml('functor DebugTbl(structure T: BigTbl)')}</div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M940,700 C820,700 820,560 ${SM.x + SM.w},560`} fill="none" stroke={C.teal} strokeWidth={4} strokeDasharray="10 8" />
            <path d={`M940,790 C860,790 860,780 ${BG.x + BG.w},780`} fill="none" stroke={C.violet} strokeWidth={4} strokeDasharray="10 8" opacity={ez(S, fL + 12, 10)} />
          </svg>
        </div>
      ) : null}
      {S.on('small') ? <Lab x={150} y={860} w={700} s={28} c={C.text} weight={600} o={ez(S, fS + 20, 12)}>Small signatures: a functor's parameters show exactly what it needs.</Lab> : null}
    </>
  );
};

// ================================================================ S0702 Bad style
const B2S = 30;
const B2 = {x: 100, y: 300, w: 920};
const CANDS = ['MyPervasives', 'ErrorReports', 'PrintFcns', 'Table', 'BigTable', 'Aux'];
export const S0702: React.FC = () => {
  const S = useS();
  const fL = S.at('list'), fH = S.at('hops'), f1 = S.at('h1'), f2 = S.at('h2'), f3 = S.at('h3'), fO = S.at('open'), fo = S.at('o1'), fM = S.at('murky'), fS = S.at('sf');
  const p1 = 1 - (S.on('open') ? ez(S, fO, 14) : 0);
  const p2 = S.on('open') ? ez(S, fO + 6, 14) : 0;
  // structures opened one at a time between "open six" and "guesswork"; each step pulls the midtones down
  const span = Math.max(30, S.at('murky') - fo + 30);
  const opened = S.on('o1') ? clamp01((S.f - fo) / span) * 6 : 0;
  const k = Math.min(6, opened);
  const fade = S.on('sf') ? ez(S, fS, 20) : 0;
  const BL = lines(BAD1);
  const tl = BL.findIndex(l => l.includes('Table.lookup'));
  const tlx = colX(100, 22, BL[tl].indexOf('Table.lookup') + 6), tly = lineY(260, 22, tl + 1);
  const HOP = [{t: "Table's declaration", y: 300, f: f1}, {t: 'its signature, if it has one', y: 470, f: f2}, {t: 'its code', y: 640, f: f3}];
  const b2 = lines(BAD2);
  // the open line: each structure name lights as it is opened
  const openLine = (i: number, ln: string): React.ReactNode | undefined => {
    if (i !== 3 && i !== 4) return undefined;
    const out: React.ReactNode[] = []; let at = 0, key = 0;
    for (const n of CANDS) {
      const j = ln.indexOf(n, at);
      if (j < 0 || (n === 'Table' && ln.indexOf('BigTable') === j - 3)) continue;
      out.push(<span key={key++}>{smlLine(ln.slice(at, j))}</span>);
      const idx = CANDS.indexOf(n);
      out.push(<span key={key++} style={{background: rgba(C.amber, k > idx ? 0.28 : 0), borderRadius: 6}}>{paintSml(n)}</span>);
      at = j + n.length;
    }
    out.push(<span key={key++}>{paintSml(ln.slice(at))}</span>);
    return <>{out}</>;
  };
  const lkX = colX(B2.x, B2S, b2[5].length) + 8, lkY = lineY(B2.y, B2S, 6);
  return (
    <>
      <H>Bad style</H>
      {p1 > 0 ? (
        <div style={{opacity: p1}}>
          <SmlListing x={100} y={260} w={820} s={22} code={BAD1} hl={[{at: 'list', a: 3, b: 9, c: C.amber, until: 'hops'}, {at: 'hops', a: 11, b: 11, c: C.gold}]} />
          {S.on('list') ? <Lab x={100} y={700} w={820} s={26} c={C.amber} weight={600} o={ez(S, fL + 20, 12)}>seven structures listed by name: if a couple were missing, nothing would notice</Lab> : null}
          {HOP.map((h, i) => S.f >= h.f ? (
            <div key={i}>
              <div style={{position: 'absolute', left: 1180, top: h.y, width: 560, height: 100, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${rgba(C.gold, 0.8)}`, background: rgba(C.gold, 0.08), display: 'flex', alignItems: 'center', paddingLeft: 26, fontFamily: FONT, fontSize: 30, fontWeight: 700, opacity: ez(S, h.f, 10)}}>{h.t}</div>
            </div>
          ) : null)}
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {HOP.map((h, i) => {
              if (S.f < h.f) return null;
              const p = ez(S, h.f - 6, 14);
              const x0 = i === 0 ? tlx : 1460, y0 = i === 0 ? tly : HOP[i - 1].y + 100;
              const x1 = i === 0 ? 1180 : 1460, y1 = h.y + (i === 0 ? 50 : 0);
              return <path key={i} d={i === 0 ? `M${x0},${y0} C${x0 + 200},${y0} 1000,${y1} ${lerp(x0, x1, p)},${lerp(y0, y1, p)}` : `M${x0},${y0} L${x0},${lerp(y0, y1, p)}`} fill="none" stroke={C.gold} strokeWidth={4} strokeDasharray="10 7" />;
            })}
          </svg>
          {S.on('h3') ? <Lab x={1180} y={780} w={620} s={24} c={C.dim} weight={600} o={ez(S, f3 + 30, 12)}>and still no telling whether <span style={{fontFamily: MONO}}>lookup</span> has side effects that matter elsewhere</Lab> : null}
        </div>
      ) : null}
      {p2 > 0 ? (
        <div style={{opacity: p2}}>
          <Fx x={B2.x - 20} y={B2.y - 20} w={B2.w + 40} h={420} effects={k > 0 ? [curves({points: [[0, 0], [0.25, Math.max(0.02, 0.25 - 0.035 * k)], [0.5, Math.max(0.07, 0.5 - 0.07 * k)], [0.75, Math.max(0.14, 0.75 - 0.1 * k)], [1, 1 - 0.08 * k]], interpolation: 'smooth'})] : []}>
            <SmlListing x={20} y={20} w={B2.w} s={B2S} code={BAD2} line={openLine} />
          </Fx>
          <Lab x={B2.x} y={B2.y + 420} w={900} s={26} c={C.dim} weight={600} o={ez(S, fO + 20, 12)}><span style={{fontFamily: MONO}}>open S</span> adds all of S's bindings: fine for one structure used everywhere, such as <span style={{fontFamily: MONO}}>MyPervasives</span></Lab>
          {CANDS.map((n, i) => (
            <div key={n} style={{position: 'absolute', left: 1360, top: 270 + i * 100, width: 400, height: 72, boxSizing: 'border-box', borderRadius: 12, border: `2.5px solid ${rgba(C.slate, 0.6)}`, display: 'flex', alignItems: 'center', paddingLeft: 22, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text, opacity: S.on('o1') ? ez(S, fo + i * (span / 6), 10) : 0}}>{n}</div>
          ))}
          {S.on('murky') ? (
            <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
              {CANDS.map((n, i) => {
                const p = ez(S, fM + i * 3, 16);
                const x2 = 1356, y2 = 306 + i * 100;
                return (
                  <g key={n}>
                    <DPath d={`M${lkX},${lkY} C${lkX + 160},${lkY} ${x2 - 200},${y2} ${x2},${y2}`} p={p} c={C.amber} w={3.5} />
                    <text x={x2 - 46} y={y2 - 10} fill={C.amber} fontFamily={FONT} fontWeight={800} fontSize={30} opacity={ez(S, fM + i * 3 + 10, 8)}>?</text>
                  </g>
                );
              })}
            </svg>
          ) : null}
          {S.on('murky') ? <Lab x={B2.x} y={B2.y + 480} s={30} c={C.amber} o={ez(S, fM + 20, 12)}>which one declares <span style={{fontFamily: MONO}}>lookup</span>? guesswork</Lab> : null}
        </div>
      ) : null}
      {fade > 0 ? (
        <div style={{position: 'absolute', left: 100, top: 860, width: 1720, padding: '16px 26px', boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${C.green}`, background: `linear-gradient(${rgba(C.green, 0.14)}, ${rgba(C.green, 0.06)}), ${C.bg}`, fontFamily: FONT, fontSize: 30, fontWeight: 600, color: C.text, opacity: fade}}>
          Signatures and functors only: a functor's parameter list is exhaustive, and each parameter's signature says what <span style={{fontFamily: MONO}}>lookup</span> is.
        </div>
      ) : null}
    </>
  );
};

// ================================================================ S0703 Close
const ICON = 120;
const Icon: React.FC<{k: number; o: number}> = ({k, o}) => {
  const box = (x: number, y: number, w: number, h: number, c: string, dashed = false) => <rect x={x} y={y} width={w} height={h} rx={8} fill={rgba(c, 0.14)} stroke={c} strokeWidth={4} strokeDasharray={dashed ? '8 6' : undefined} />;
  return (
    <svg width={ICON} height={90} style={{opacity: o}}>
      {k === 0 ? <>{box(30, 6, 60, 20, C.slate)}{box(10, 32, 100, 26, C.gold)}{box(30, 64, 60, 20, C.slate)}</> : null}
      {k === 1 ? <><text x={18} y={56} fontFamily={MONO} fontWeight={700} fontSize={38} fill={C.text}>Sym</text><line x1={16} y1={68} x2={98} y2={68} stroke={C.green} strokeWidth={6} strokeLinecap="round" /></> : null}
      {k === 2 ? <>{box(8, 6, 104, 78, C.blue)}{box(20, 22, 38, 30, C.gold)}{box(64, 40, 38, 30, C.teal)}</> : null}
      {k === 3 ? <>{box(14, 30, 92, 44, C.gold, true)}<rect x={24} y={38} width={72} height={28} rx={6} fill={rgba(C.green, 0.3)} stroke={C.green} strokeWidth={3} /><text x={52} y={22} fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.green}>✓</text></> : null}
      {k === 4 ? <>{box(6, 6, 36, 22, C.gold)}{box(78, 6, 36, 22, C.teal)}{box(42, 60, 36, 22, C.blue)}<path d="M24,28 C24,44 60,44 60,60 M96,28 C96,44 60,44 60,60" fill="none" stroke={C.slate} strokeWidth={3} /></> : null}
    </svg>
  );
};
const STEPS = ['Sketch in signatures.', 'Abstract over free identifiers with functors.', 'Put dependencies in as substructures.', 'State the sharing.', 'Assemble at the end.'];
export const S0703: React.FC = () => {
  const S = useS();
  const fc = ['l1', 'l2', 'l3', 'l4', 'l5'].map(c => S.at(c));
  return (
    <>
      <H>The method</H>
      {STEPS.map((t, i) => S.f >= fc[i] - 2 ? (
        <div key={i} style={{position: 'absolute', left: 200, top: 270 + i * 140, display: 'flex', alignItems: 'center', gap: 40, opacity: ez(S, fc[i], 12), transform: `translateX(${(1 - ez(S, fc[i], 16)) * -30}px)`}}>
          <Icon k={i} o={1} />
          <div style={{fontFamily: FONT, fontSize: 52, fontWeight: 700, color: C.text}}>{t}</div>
        </div>
      ) : null)}
    </>
  );
};
