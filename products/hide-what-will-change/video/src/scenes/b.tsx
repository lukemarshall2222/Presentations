// Chapters 3 and 4: modules; classes, and a comparison.
import React from 'react';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {Foot} from '../lib';
import {ModuleBox, SpindleDesk, Listing, Illus, Fx, shade, lerp, clamp01, PUB, PRIV, DATA, TOK, CALL, CLS} from '../motifs';

const ln = (x: number, y: number, t: React.ReactNode, s = 28, c: string = C.text, o = 1, extra?: React.CSSProperties) => (
  <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: s, color: c, opacity: o, whiteSpace: 'pre', ...extra}}>{t}</div>
);

// ---------------------------------------------------------------- S0301 A black box in the text
const PAGE = [
  'program Evaluator;',
  '',
  'type token = (plus, minus, …);',
  'var lookahead : token;',
  '    lookvalue : integer;',
  '    ch : char;',
  '    tok : array [char] of token;',
  'procedure getch; …',
  'procedure getnum; …',
  'procedure scan; …',
  '',
  'procedure expr; …',
  'begin … end.',
];
export const S0301: React.FC = () => {
  const S = useS();
  const PX = 160, PY = 260, PW = 1300, LH = 44;
  const boxP = S.ease('box', 30, 6);
  const split = S.ease('split', 22);
  const lift = S.ease('split', 30, 18);
  const pulse = S.on('priv') ? 0.5 + 0.5 * Math.sin((S.f - S.at('priv')) / 6) : 0;
  const privHi = S.lin('priv', 10) * (S.on('clock') ? 1 - S.lin('clock', 10) : 1);
  // the faint copy that tries to peel away at run time, then snaps back
  const peelOut = S.ease('clock', 22, 20), back = S.sp('clock', 50, {damping: 9, stiffness: 180});
  const peel = S.on('clock', 50) ? peelOut * (1 - back) : peelOut;
  const MX = 560, MY = 300, MW = 560, s = 28;
  const nameH = s * 1.9, row = s * 1.5, PH = 4 * row + 46, VH = 4 * row + 46, topH = nameH + PH;
  const box = (o = 1) => <ModuleBox x={0} y={0} w={MW} name="Scanner" pub={['token', 'lookahead', 'lookvalue', 'scan']} priv={['ch', 'tok', 'getch', 'getnum']} s={s} o={o} />;
  const pageO = 1 - 0.85 * split;
  // the box drawn round lines 3 to 10 of the page
  const bx = PX + 40, by = PY + 24 + 2 * LH - 8, bw = 760, bh = 8 * LH + 8;
  const per = 2 * (bw + bh);
  const ang = (S.f - S.at('clock')) * 6;
  return (
    <>
      <H color={PUB}>A black box in the text</H>
      <In at="box" x={PX} y={PY} w={PW} h={640} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 10, background: '#222d55', boxShadow: '0 20px 50px rgba(0,0,0,0.45)'}} />
      </In>
      {S.on('box') ? PAGE.map((t, i) => ln(PX + 60, PY + 30 + i * LH, t, 30, i >= 2 && i <= 9 ? C.text : C.dim, pageO * S.lin('box', 10))) : null}
      {S.on('box', 6) && split < 1 ? (
        <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: 1 - split}}>
          <rect x={bx} y={by} width={bw} height={bh} rx={18} fill="none" stroke={PUB} strokeWidth={5} strokeDasharray={`${per} ${per}`} strokeDashoffset={per * (1 - boxP)} />
        </svg>
      ) : null}
      {split > 0 ? (
        <>
          {/* the private half stays flat on the page */}
          <div style={{position: 'absolute', left: MX, top: MY, width: MW, height: topH + VH + 10, opacity: split, clipPath: `inset(${topH}px 0 0 0)`}}>{box()}</div>
          {/* the public half (with its name bar) lifts off the page and casts a shadow */}
          <Fx x={MX - 60} y={MY - 60} w={MW + 120} h={Math.ceil(topH + 160)} effects={[dropShadow({radius: 4 + 18 * lift, offsetX: 0, offsetY: 4 + 24 * lift, opacity: 0.9 * lift, color: '#000000'})]}>
            <div style={{position: 'absolute', left: 60, top: 60 - 16 * lift, width: MW, height: topH, overflow: 'hidden', opacity: split}}>{box()}</div>
          </Fx>
          {peel > 0.01 ? (
            <div style={{position: 'absolute', left: MX + 70 * peel, top: MY + 40 * peel, width: MW, opacity: 0.32 * Math.min(1, peel * 3), transform: `rotate(${4 * peel}deg)`}}>{box()}</div>
          ) : null}
          {privHi > 0 ? <div style={{position: 'absolute', left: MX - 8, top: MY + topH - 4, width: MW + 16, height: VH + 12, borderRadius: '0 0 24px 24px', border: `4px solid ${rgba(PRIV, 0.5 + 0.5 * pulse)}`, opacity: privHi}} /> : null}
        </>
      ) : null}
      <In at="split" d={20} x={1500} y={MY + 70} w={380}><T s={30} w={800} c={PUB}>interface</T><T s={26} w={500} c={C.dim}>visible outside: the public view</T></In>
      <In at="priv" x={1500} y={MY + topH + 60} w={380}><T s={30} w={800} c={C.slate}>implementation</T><T s={26} w={500} c={C.dim}>everything else: the private view</T></In>
      {S.on('clock') ? (
        <div style={{position: 'absolute', left: 1700, top: 110, width: 110, height: 110, borderRadius: 55, border: `4px solid ${C.dim}`, opacity: S.lin('clock', 10)}}>
          <div style={{position: 'absolute', left: 53, top: 14, width: 4, height: 42, background: C.gold, transformOrigin: '2px 41px', transform: `rotate(${ang}deg)`}} />
          <div style={{position: 'absolute', left: -40, top: 116, width: 190, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim}}>run time</div>
        </div>
      ) : null}
      <Foot at="clock" d={60} y={940} s={32} c={C.gold}>fixed in the program text · no copies at run time</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Scanner and Parser
const Squiggle: React.FC<{x: number; y: number; w: number; p: number}> = ({x, y, w, p}) => {
  const n = Math.max(2, Math.round(w / 12));
  let d = `M${x},${y}`;
  for (let i = 1; i <= n; i++) d += ` L${x + (i * w) / n},${y + (i % 2 ? 6 : 0)}`;
  return <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}><path d={d} fill="none" stroke={C.red} strokeWidth={3.5} opacity={p} /></svg>;
};
export const S0302: React.FC = () => {
  const S = useS();
  const s = 28;
  const CX = 610, CY = 300, CW = 720, cs = 30, cw = cs * 0.6, lh = cs * 1.6;
  const t = S.f - S.at('auto');
  const typed = (full: string, start: number, n: number, per = 2) => full.slice(0, Math.max(0, Math.min(n, Math.floor((t - start) / per))));
  // line 1: "if look" -> dropdown -> "lookahead" -> rest of the line
  let l1 = '';
  if (t >= 0) {
    if (t < 14) l1 = typed('if look', 0, 7);
    else if (t < 40) l1 = 'if look';
    else l1 = 'if lookahead' + typed(' = number then', 42, 14, 1);
  }
  let l2 = '';
  if (t >= 58) {
    if (t < 66) l2 = typed('  sc', 58, 4);
    else if (t < 86) l2 = '  sc';
    else l2 = '  scan;';
  }
  const ts = S.f - S.at('squig');
  const l3 = ts >= 0 ? 'getch;'.slice(0, Math.min(6, Math.floor(ts / 2))) : '';
  const drop = (y: number, x: number, items: string[]) => (
    <div style={{position: 'absolute', left: x, top: y, minWidth: 300, borderRadius: 10, background: '#1b2444', border: `2px solid ${rgba(PUB, 0.8)}`, boxShadow: '0 12px 30px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
      <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 800, letterSpacing: 1.5, color: PUB, padding: '6px 14px', textTransform: 'uppercase', background: rgba(PUB, 0.12)}}>from Scanner</div>
      {items.map((it, i) => <div key={it} style={{fontFamily: MONO, fontSize: 26, padding: '6px 14px', color: C.text, background: i === 0 ? rgba(PUB, 0.22) : undefined}}>{it}</div>)}
    </div>
  );
  // the parser box: term and factor slide from the public half to the private half
  const PXb = 1400, PYb = 280, PW = 420, nameH = s * 1.9, row = s * 1.5, PH = 3 * row + 46;
  const sink = S.ease('parser', 26, 24);
  return (
    <>
      <H color={PUB}>Scanner and Parser</H>
      <In at="boxes" x={0} y={0} w={1920} h={1080} from="fade">
        <ModuleBox x={100} y={280} w={430} name="Scanner" pub={['scan', 'token', 'lookahead', 'lookvalue']} priv={['ch', 'tok', 'getch', 'getnum']} s={s} />
      </In>
      <In at="boxes" d={40} x={CX} y={CY} w={CW} h={330}>
        <div style={{width: '100%', height: '100%', borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.45)}`}}>
          <div style={{fontFamily: MONO, fontSize: 22, fontWeight: 700, color: C.dim, padding: '10px 24px', borderBottom: `1px solid ${C.line}`}}>inside Parser</div>
        </div>
      </In>
      {ln(CX + 30, CY + 70, l1, cs)}
      {ln(CX + 30, CY + 70 + lh, l2, cs)}
      {ln(CX + 30, CY + 70 + 2 * lh, l3, cs, ts > 14 ? C.red : C.text)}
      {t >= 0 && l1 && !S.on('auto', 40) && S.on('auto', 6) ? <div style={{position: 'absolute', left: CX + 30 + l1.length * cw, top: CY + 74, width: 3, height: cs * 1.1, background: C.text}} /> : null}
      {S.on('auto', 14) && !S.on('auto', 40) ? drop(CY + 70 + lh, CX + 30 + 3 * cw, ['lookahead', 'lookvalue']) : null}
      {S.on('auto', 66) && !S.on('auto', 86) ? drop(CY + 70 + 2 * lh, CX + 30 + 2 * cw, ['scan']) : null}
      {ts > 14 ? <Squiggle x={CX + 30} y={CY + 70 + 2 * lh + cs * 1.2} w={6 * cw} p={S.lin('squig', 8, 14)} /> : null}
      <In at="squig" d={18} x={CX + 30 + 7 * cw} y={CY + 70 + 2 * lh} w={460}><T s={26} w={700} c={C.red}>✕ not in Scanner’s interface</T></In>
      <In at="auto" d={10} x={CX} y={CY + 350} w={CW}><T s={26} w={600} c={C.dim}>Only Scanner’s public names are offered.</T></In>
      {S.on('parser') ? (
        <div style={{opacity: S.lin('parser', 12)}}>
          <ModuleBox x={PXb} y={PYb} w={PW} name="Parser" pub={['expr']} priv={[]} ph={PH} vh={2 * row + 46} s={s} />
          {['term', 'factor'].map((n, k) => (
            <div key={n} style={{position: 'absolute', left: PXb + 22 + 2.5, top: lerp(PYb + nameH + 20 + (k + 1) * row, PYb + nameH + PH + 20 + k * row, sink), fontFamily: MONO, fontSize: s, fontWeight: 600, lineHeight: `${row}px`, color: sink > 0.5 ? C.slate : C.text, zIndex: 4}}>{n}</div>
          ))}
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0303 Design with modules
const PENCIL = '#7a7466', INK = '#1c2340', PAPER = '#ece5d3';
const OPS = [
  {n: 'getch', g: 0, sx: 1000, sy: 430, tx: 480, ty: 440, pub: false},
  {n: 'getnum', g: 0, sx: 880, sy: 880, tx: 480, ty: 850, pub: false},
  {n: 'scan', g: 0, sx: 1120, sy: 900, tx: 790, ty: 850, pub: true},
  {n: 'expr', g: 1, sx: 780, sy: 450, tx: 1440, ty: 440, pub: true},
  {n: 'term', g: 1, sx: 960, sy: 700, tx: 1130, ty: 850, pub: false},
  {n: 'factor', g: 1, sx: 690, sy: 900, tx: 1440, ty: 850, pub: false},
];
const BLOB = [{x: 640, y: 645, t: 'characters'}, {x: 1280, y: 645, t: 'tokens'}];
const GRP = [{x: 370, y: 375, w: 540, h: 560, n: 'Scanner', pubn: 'scan'}, {x: 1010, y: 375, w: 540, h: 560, n: 'Parser', pubn: 'expr'}];
export const S0303: React.FC = () => {
  const S = useS();
  const strings = S.ease('role', 30, 150);
  const pull = S.ease('role', 70, 200);
  const ink = S.ease('iface', 40);
  const hatch = S.ease('impl', 30);
  const step = (k: number, t: string, at: string) => (
    <div style={{position: 'absolute', left: 230 + k * 330, top: 266, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: S.on(at) ? INK : rgba(INK, 0.3)}}>{k + 1} · {t}</div>
  );
  return (
    <>
      <H color={PUB}>Design with modules</H>
      <In at="role" x={200} y={250} w={1520} h={760} from="fade">
        <div style={{width: '100%', height: '100%', borderRadius: 8, background: PAPER, boxShadow: '0 20px 50px rgba(0,0,0,0.5)', backgroundImage: `linear-gradient(${rgba('#5b7fb0', 0.12)} 1px, transparent 1px), linear-gradient(90deg, ${rgba('#5b7fb0', 0.12)} 1px, transparent 1px)`, backgroundSize: '40px 40px'}} />
      </In>
      {S.on('role') ? (
        <>
          {step(0, 'role · pencil', 'role')}{step(1, 'interface · ink', 'iface')}{step(2, 'implementation · hatching', 'impl')}
          <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            {/* hatching inside each outline */}
            <defs>
              <pattern id="hatch" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                <rect width="18" height="18" fill={PAPER} />
                <line x1="0" y1="0" x2="0" y2="18" stroke={PENCIL} strokeWidth="5" />
              </pattern>
            </defs>
            {BLOB.map((b, i) => (
              <ellipse key={i} cx={b.x} cy={b.y} rx={170} ry={105} fill="none" stroke={PENCIL} strokeWidth={3} strokeDasharray="2200" strokeDashoffset={2200 * (1 - S.ease('role', 30, 10 + i * 12))} />
            ))}
            {OPS.map((o, i) => {
              const x = lerp(o.sx, o.tx, pull), y = lerp(o.sy, o.ty, pull);
              const b = BLOB[o.g];
              return strings > 0 ? <line key={i} x1={x} y1={y} x2={lerp(x, b.x, strings * 0.75)} y2={lerp(y, b.y, strings * 0.75)} stroke={PENCIL} strokeWidth={2} strokeDasharray="6 5" opacity={1 - ink * 0.6} /> : null;
            })}
            {GRP.map((g, i) => {
              const per = 2 * (g.w + g.h);
              return ink > 0 ? <rect key={i} x={g.x} y={g.y} width={g.w} height={g.h} rx={40} fill={hatch > 0 ? 'url(#hatch)' : 'none'} fillOpacity={hatch * 0.92} stroke={INK} strokeWidth={6} strokeDasharray={`${per} ${per}`} strokeDashoffset={per * (1 - ink)} /> : null;
            })}
          </svg>
          {BLOB.map((b, i) => (
            <div key={i} style={{position: 'absolute', left: b.x - 120, top: b.y - 20, width: 240, textAlign: 'center', fontFamily: FONT, fontStyle: 'italic', fontSize: 30, fontWeight: 600, color: PENCIL, opacity: S.lin('role', 12, 20) * (1 - hatch)}}>{b.t}</div>
          ))}
          {OPS.map((o, i) => {
            const x = lerp(o.sx, o.tx, pull), y = lerp(o.sy, o.ty, pull);
            const hidden = !o.pub ? hatch : hatch * 0.85;
            return (
              <div key={i} style={{opacity: S.lin('role', 10, 60 + i * 6) * (1 - hidden)}}>
                <div style={{position: 'absolute', left: x - 11, top: y - 11, width: 22, height: 22, borderRadius: 11, background: PENCIL}} />
                <div style={{position: 'absolute', left: x - 80, top: y + 16, width: 160, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: PENCIL}}>{o.n}</div>
              </div>
            );
          })}
          {GRP.map((g, i) => (
            <div key={i} style={{opacity: S.lin('iface', 12, 30)}}>
              <div style={{position: 'absolute', left: g.x + 30, top: g.y - 46, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: INK}}>{g.n}</div>
              <div style={{position: 'absolute', left: g.x + g.w / 2 - 80, top: g.y - 22, width: 160, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: INK, background: PAPER, border: `4px solid ${INK}`, borderRadius: 10, padding: '2px 0'}}>{g.pubn}</div>
            </div>
          ))}
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0304 Imitating a type with a module
export const S0304: React.FC = () => {
  const S = useS();
  const DX = 640, DY = 320;
  const sO = S.ease('s', 18), tO = S.ease('t', 18);
  const land = S.at('push', 24);
  const fall = S.ease('push', 14, 10);
  const pushed = S.on(land);
  const hand = (at: string, k: number) => {
    const p = S.ease(at, 22, 18);
    if (p <= 0) return null;
    const sx = DX + 120 + k * 200 - 40, sy = DY + 20;
    return <div style={{position: 'absolute', left: lerp(sx, 1520, p), top: lerp(sy, 420 + k * 120, p), opacity: p < 1 ? 1 : 0, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.gold, background: rgba(C.gold, 0.15), border: `2px solid ${C.gold}`, borderRadius: 8, padding: '2px 10px'}}>#{k + 1}</div>;
  };
  const v = (k: number, name: string, at: string) => {
    const has = S.ease(at, 10, 40) > 0.99;
    return (
      <In at="desk" d={20 + k * 6} x={1440} y={400 + k * 120} w={340} h={90}>
        <div style={{height: '100%', display: 'flex', alignItems: 'center', gap: 18, padding: '0 22px', borderRadius: 14, background: rgba(C.panel, 0.9), border: `2px solid ${C.line}`, fontFamily: MONO, fontSize: 34, fontWeight: 700}}>
          <span style={{color: C.text}}>{name}</span><span style={{color: C.dim}}>=</span>
          <span style={{color: has ? C.gold : C.dim}}>{has ? `#${k + 1}` : '?'}</span>
        </div>
      </In>
    );
  };
  return (
    <>
      <H color={PUB}>Imitating a type with a module</H>
      <In at="desk" x={DX} y={DY - 70} w={760}><T s={32} w={800} c={C.text} center style={{fontFamily: MONO}}>StackManager</T></In>
      <In at="desk" x={0} y={0} w={1920} h={1080} from="fade">
        <SpindleDesk x={DX} y={DY} stacks={[{name: '#1', notes: pushed ? ['10'] : [], o: sO}, {name: '#2', notes: [], o: tO}]} />
      </In>
      {S.on('push', 10) && !pushed ? (
        <div style={{position: 'absolute', left: DX + 120 - 64, top: lerp(DY + 60, DY + 270, fall), width: 128, height: 40, borderRadius: 4, background: '#f4ecd6', color: '#2a2418', fontFamily: MONO, fontSize: 24, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 8px rgba(0,0,0,0.4)'}}>10</div>
      ) : null}
      {hand('s', 0)}{hand('t', 1)}
      {v(0, 's', 's')}{v(1, 't', 't')}
      <In at="desk" d={30} x={100} y={330} w={460}><T s={26} w={700} c={C.dim}>exports</T><T s={27} w={700} c={PUB} style={{fontFamily: MONO}}>stack, newstack, push, pop</T></In>
      {[{at: 's', t: 's := newstack;'}, {at: 't', t: 't := newstack;'}, {at: 'push', t: 'push(10, s);'}].map((l, i) => (
        <In key={i} at={l.at} x={100} y={500 + i * 70} w={480} from="left">
          <div style={{fontFamily: MONO, fontSize: 32, color: C.text, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.4)}`, borderRadius: 10, padding: '6px 16px'}}>{l.t}</div>
        </In>
      ))}
      <Foot at="push" d={40} y={900} s={32} c={C.gold}>every call carries the stack’s number</Foot>
    </>
  );
};

// ---------------------------------------------------------------- S0401 A class is a type
const CLASS_SRC = `class Stack {
public:
    Stack();          // constructor
    void push(char);
    char pop();
private:
    // the data
};`;
export const S0401: React.FC = () => {
  const S = useS();
  const up = S.ease('fold', 30, 30), down = S.ease('flat', 26, 10);
  const stand = up * (1 - down);
  const pushed = S.on('push', 16);
  const dial = S.ease('dial', 18);
  const card = (k: number, name: string, v: number) => {
    const rot = lerp(-86, 0, clamp01(stand * 1.15 - k * 0.15));
    const ctor = stand > 0.85 || (S.on('fold') && !S.on('flat') && up > 0.85);
    return (
      <div key={k} style={{position: 'absolute', left: 1020 + k * 380, top: 560, width: 250, height: 300, transformOrigin: '50% 100%', transform: `perspective(1100px) rotateX(${rot}deg)`, borderRadius: 14, background: 'linear-gradient(180deg,#1f2a50,#151c36)', border: `3px solid ${CLS}`, boxShadow: '0 16px 30px rgba(0,0,0,0.45)'}}>
        <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: CLS, padding: '10px 18px'}}>{name}</div>
        <div style={{margin: '4px 18px', padding: '6px 10px', borderRadius: 8, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: ctor ? C.green : C.dim, background: ctor ? rgba(C.green, 0.15) : 'transparent', border: `2px solid ${ctor ? C.green : C.line}`}}>top = {pushed ? 1 : 0}</div>
        {pushed ? <div style={{margin: '16px 18px', height: 70, borderRadius: 8, border: `3px solid ${DATA}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: DATA, opacity: S.lin('push', 8, 16)}}>{v}</div> : null}
      </div>
    );
  };
  const code = [
    {at: 'fold', t: '{   Stack s, t;'},
    {at: 'push', t: '    s.push(7); t.push(8);'},
    {at: 'flat', t: '}   // ~Stack() would run here'},
  ];
  return (
    <>
      <H color={CLS}>A class is a type</H>
      <In at="decl" x={100} y={270} w={700}>
        <Listing x={0} y={0} w={700} s={28} lang="cpp" code={CLASS_SRC} />
      </In>
      {code.map((l, i) => (
        <In key={i} at={l.at} x={100} y={680 + i * 50} w={740} from="left">
          <div style={{fontFamily: MONO, fontSize: 28, color: i === 2 ? C.dim : C.text, whiteSpace: 'pre'}}>{l.t}</div>
        </In>
      ))}
      {/* the page of the pop-up book, lying flat */}
      <In at="decl" d={20} x={0} y={0} w={1920} h={1080} from="fade">
        <div style={{position: 'absolute', left: 900, top: 520, width: 900, height: 480, transformOrigin: '50% 100%', transform: 'perspective(1100px) rotateX(62deg)', borderRadius: 12, background: '#2a3463', border: `2px solid ${rgba(C.slate, 0.5)}`, boxShadow: '0 30px 60px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: 40, top: 370, fontFamily: MONO, fontSize: 64, fontWeight: 700, color: rgba(CLS, 0.75)}}>class Stack</div>
        </div>
      </In>
      {S.on('fold') ? [card(0, 's', 7), card(1, 't', 8)] : null}
      <In at="fold" d={50} x={1000} y={300} w={800} out="flat"><T s={28} w={700} c={C.green} center>constructor runs as each one is created</T></In>
      <In at="push" d={30} x={1000} y={300} w={800} out="flat"><T s={28} w={700} c={C.text} center>no creation call</T></In>
      <In at="flat" d={20} x={1000} y={300} w={800}><T s={28} w={700} c={C.dim} center>end of the block: the destructor’s moment</T></In>
      {dial > 0 ? (
        <>
          <div style={{position: 'absolute', left: 110, top: 880, width: 86, height: 86, borderRadius: 43, border: `5px solid ${rgba(C.dim, 0.5)}`, opacity: dial}}>
            <div style={{position: 'absolute', left: 38, top: 8, width: 6, height: 32, borderRadius: 3, background: rgba(C.dim, 0.6)}} />
          </div>
          <div style={{position: 'absolute', left: 220, top: 880, opacity: dial}}>
            <T s={30} w={800} c={C.dim}>customize</T>
            <T s={26} w={500} c={C.dim}>what object-oriented programming adds</T>
          </div>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0402 One problem, three ways
const IN = [1, 1, 2, 3, 3, 3, 1, 0];
const GROUPS = [[0, 1], [2], [3, 4, 5], [6], [7]];
const DUP_SRC = `read(x);
while x <> 0 do begin
    write(x);
    repeat read(next) until next <> x;
    x := next
end`;
const COLS = ['procedures', 'modules', 'classes'];
const COLC = [CALL, PUB, CLS];
const ColumnBars: React.FC<{x: number; n: number; p: number; c: string; top: number}> = ({x, n, p, c, top}) => {
  const ws = [300, 220, 340, 260, 180, 320, 280, 240, 300, 200, 330, 260, 220, 300, 250];
  return (
    <>
      {Array.from({length: n}, (_, i) => {
        const y = 930 - (n - i) * ((930 - top) / n);
        const show = p * n >= n - i;
        return show ? <div key={i} style={{position: 'absolute', left: x + 30, top: y, width: ws[i % ws.length], height: 18, borderRadius: 9, background: rgba(c, 0.45)}} /> : null;
      })}
    </>
  );
};
export const S0402: React.FC = () => {
  const S = useS();
  const m1 = S.ease('merge', 20), m2 = S.ease('merge', 24, 26), m3 = S.ease('merge', 20, 56);
  const out = 1 - S.lin('cols', 12);
  const R = 52, Y = 420, X = (i: number) => 340 + i * 176;
  const gx = (g: number[]) => g.reduce((a, i) => a + X(i), 0) / g.length;
  const colsP = S.ease('cols', 50, 10);
  return (
    <>
      <H color={C.blue}>One problem, three ways</H>
      {out > 0 ? (
        <div style={{opacity: out}}>
          <In at="drops" x={200} y={300} w={1520} h={240} from="fade">
            <div style={{width: '100%', height: '100%', borderRadius: 18, background: `linear-gradient(160deg, ${rgba('#9fc6ff', 0.1)}, ${rgba('#9fc6ff', 0.03)})`, border: `2px solid ${rgba('#9fc6ff', 0.35)}`}} />
          </In>
          {S.on('drops') ? IN.map((v, i) => {
            const g = GROUPS.find(gg => gg.includes(i))!;
            const mp = g.length === 2 ? m1 : g.length === 3 ? m2 : 0;
            const x = lerp(X(i), gx(g), mp);
            const dry = i === 7 ? m3 : 0;
            const r = R * (1 + 0.22 * mp) * (1 - 0.7 * dry);
            const keep = g[0] === i || mp < 0.98;
            if (!keep) return null;
            return (
              <div key={i} style={{position: 'absolute', left: x - r, top: Y - r, width: 2 * r, height: 2 * r, borderRadius: r, opacity: S.lin('drops', 10, i * 4) * (1 - dry),
                background: `radial-gradient(circle at 35% 30%, ${rgba('#ffffff', 0.55)}, ${rgba('#7fb2ff', 0.35)} 40%, ${rgba('#3d6fc2', 0.35)} 100%)`, border: `2px solid ${rgba('#bcd6ff', 0.7)}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40 * (1 - 0.5 * dry), fontWeight: 700, color: C.text}}>{v}</div>
            );
          }) : null}
          {m3 > 0.5 ? <div style={{position: 'absolute', left: X(7) - 80, top: Y + 70, width: 160, textAlign: 'center', fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.dim, opacity: m3}}>end marker</div> : null}
          <In at="drops" d={60} x={200} y={600} w={820}>
            <Listing x={0} y={0} w={820} s={28} lang="pascal" code={DUP_SRC} />
          </In>
          <In at="merge" d={70} x={1100} y={620} w={620}>
            <T s={30} w={700} c={C.dim}>it writes</T>
            <div style={{display: 'flex', gap: 16, marginTop: 10}}>{[1, 2, 3, 1].map((v, i) => <div key={i} style={{width: 72, height: 72, borderRadius: 12, border: `3px solid ${C.green}`, background: rgba(C.green, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 38, fontWeight: 700}}>{v}</div>)}</div>
          </In>
        </div>
      ) : null}
      {S.on('cols') ? (
        <>
          {COLS.map((n, k) => (
            <In key={k} at="cols" d={k * 6} x={200 + k * 560} y={300} w={460}><T s={32} w={800} c={COLC[k]}>{n}</T></In>
          ))}
          {COLS.map((_, k) => <ColumnBars key={k} x={200 + k * 560} n={[14, 15, 14][k]} p={colsP} c={COLC[k]} top={[410, 400, 412][k]} />)}
          <Svg><Arrow x1={180} y1={396} x2={1740} y2={396} at="cols" d={60} color={C.gold} w={4} dash head={false} /></Svg>
          <In at="cols" d={70} x={200} y={950} w={1520}><T s={28} w={700} c={C.gold} center>about the same amount of code</T></In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0403 What changes
// Each column: 11 lines. 0-6 are schematic, 7-10 the calls in the main loop.
type Tok = {t: string; from: number; to: number; drop?: boolean};
const CALLS: {src: string; dst: string; toks: Tok[]}[] = [
  {src: 'readentry(e)', dst: 'e.read()', toks: [{t: 'read', from: 0, to: 2}, {t: 'entry', from: 4, to: 6, drop: true}, {t: '(', from: 9, to: 6}, {t: 'e', from: 10, to: 0}, {t: ')', from: 11, to: 7}, {t: '.', from: -1, to: 1}]},
  {src: 'writeentry(e)', dst: 'e.write()', toks: [{t: 'write', from: 0, to: 2}, {t: 'entry', from: 5, to: 7, drop: true}, {t: '(', from: 10, to: 7}, {t: 'e', from: 11, to: 0}, {t: ')', from: 12, to: 8}, {t: '.', from: -1, to: 1}]},
  {src: 'equalentry(e, f)', dst: 'e.equal(f)', toks: [{t: 'equal', from: 0, to: 2}, {t: 'entry', from: 5, to: 7, drop: true}, {t: '(', from: 10, to: 7}, {t: 'e', from: 11, to: 0}, {t: ', ', from: 12, to: 8, drop: true}, {t: 'f', from: 14, to: 8}, {t: ')', from: 15, to: 9}, {t: '.', from: -1, to: 1}]},
  {src: 'copyentry(e, f)', dst: 'e.copy(f)', toks: [{t: 'copy', from: 0, to: 2}, {t: 'entry', from: 4, to: 6, drop: true}, {t: '(', from: 9, to: 6}, {t: 'e', from: 10, to: 0}, {t: ', ', from: 11, to: 7, drop: true}, {t: 'f', from: 13, to: 7}, {t: ')', from: 14, to: 8}, {t: '.', from: -1, to: 1}]},
];
const BARW = [330, 260, 380, 300, 220, 360, 280];
const MARKS: number[][] = [[0, 1, 2, 3, 5, 7, 8, 9, 10], [0, 1, 2, 3], [0, 1, 2, 3]];
const REGION = ['', 'entry manager', 'class Entry'];
export const S0403: React.FC = () => {
  const S = useS();
  const PY = 320, PH = 620, PW = 520, LH = 50, fs = 26, cw = fs * 0.6;
  const PXs = [100, 700, 1300];
  const markAt = ['procs', 'mods', 'cls'];
  const lineY = (k: number) => PY + 30 + k * LH;
  const callTok = (x: number, y: number, call: typeof CALLS[0], p: number) => {
    if (p <= 0) return ln(x, y, call.src, fs);
    return (
      <>
        {call.toks.map((tk, i) => {
          const fx = tk.from < 0 ? tk.to : tk.from;
          const px = lerp(fx, tk.to, tk.drop ? 0 : p);
          const o = tk.from < 0 ? p : tk.drop ? 1 - p : 1;
          const dy = tk.drop ? 40 * p : tk.t === 'e' ? -18 * Math.sin(Math.PI * p) : 0;
          return <div key={i} style={{position: 'absolute', left: x + px * cw, top: y + dy, fontFamily: MONO, fontSize: fs, whiteSpace: 'pre', opacity: o, color: tk.drop ? C.red : tk.t === 'e' ? C.gold : C.text}}>{tk.t}</div>;
        })}
      </>
    );
  };
  return (
    <>
      <H color={C.blue}>What changes</H>
      <In at="search" x={1180} y={140} w={640} h={64}>
        <div style={{height: '100%', display: 'flex', alignItems: 'center', gap: 16, padding: '0 22px', borderRadius: 32, background: '#1b2444', border: `2px solid ${C.gold}`}}>
          <div style={{width: 26, height: 26, borderRadius: 13, border: `4px solid ${C.gold}`, position: 'relative'}}><div style={{position: 'absolute', left: 22, top: 22, width: 14, height: 5, background: C.gold, transform: 'rotate(45deg)'}} /></div>
          <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text}}>find: the entries’ record type</span>
        </div>
      </In>
      {COLS.map((n, k) => {
        const x = PXs[k];
        const marks = MARKS[k];
        const mp = S.lin(markAt[k], 20);
        return (
          <In key={k} at="search" d={k * 5} x={0} y={0} w={1920} h={1080} from="fade">
            <div style={{position: 'absolute', left: x, top: PY - 54, fontFamily: FONT, fontSize: 32, fontWeight: 800, color: COLC[k]}}>{n}</div>
            <div style={{position: 'absolute', left: x, top: PY, width: PW, height: PH, borderRadius: 16, background: '#0d1328', border: `2px solid ${rgba(COLC[k], 0.5)}`}} />
            {REGION[k] ? (
              <div style={{position: 'absolute', left: x + 14, top: lineY(0) - 12, width: PW - 64, height: (k === 2 ? 5 : 4) * LH + 4, borderRadius: 10, background: `${shade()}`, border: `2px solid ${rgba(COLC[k], 0.6)}`}}>
                <div style={{position: 'absolute', right: -50, top: -66, fontFamily: MONO, fontSize: 22, fontWeight: 700, color: COLC[k]}}>{REGION[k]}</div>
              </div>
            ) : null}
            {BARW.map((w, i) => k === 2 && i === 4 ? null : (
              <div key={i} style={{position: 'absolute', left: x + 30, top: lineY(i) + 6, width: w, height: 16, borderRadius: 8, background: marks.includes(i) && mp > 0 ? rgba(C.gold, 0.25 + 0.45 * mp) : rgba(C.slate, 0.3)}} />
            ))}
            {CALLS.map((c, i) => (
              <div key={i}>{callTok(x + 30, lineY(7 + i) - 4, c, k === 2 ? S.ease('suffix', 24, i * 12) : 0)}</div>
            ))}
            {/* the scrollbar and its find marks */}
            <div style={{position: 'absolute', left: x + PW - 30, top: PY + 14, width: 16, height: PH - 28, borderRadius: 8, background: rgba(C.slate, 0.15)}} />
            {marks.map(i => (
              <div key={i} style={{position: 'absolute', left: x + PW - 34, top: lineY(i) + 8, width: 24, height: 8, borderRadius: 3, background: C.gold, opacity: mp}} />
            ))}
            {k === 2 ? (
              <>
                <div style={{position: 'absolute', left: x + PW - 34, top: lineY(4) + 8, width: 24, height: 8, borderRadius: 3, background: CLS, opacity: S.lin('cls', 12, 30)}} />
                <div style={{position: 'absolute', left: x + 30, top: lineY(4), fontFamily: MONO, fontSize: 22, fontWeight: 700, color: CLS, opacity: S.lin('cls', 12, 30)}}>constructor</div>
              </>
            ) : null}
          </In>
        );
      })}
      <Foot at="end" d={10} y={960} s={30} c={C.text}>The difference is how well the organization is supported, and how plainly a reader sees it.</Foot>
    </>
  );
};
