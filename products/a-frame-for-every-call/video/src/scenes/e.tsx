// Chapters 7 and 8: nested scopes; activations and their records.
import React from 'react';
import {emboss} from '@remotion/effects/emboss';
import {regionBlur} from '@remotion/effects/region-blur';
import {vignette} from '@remotion/effects/vignette';
import {C, FONT, MONO, In, T, H, rgba, useS, Svg, Arrow} from '../kit';
import {Foot} from '../lib';
import {Fx, Illus, lerp, clamp01, kw, FC, FrameCard, frameH, LCard, along} from '../motifs';

// ---------------------------------------------------------------- S0701 Binding and bound
const SW = ['procedure swap(var x, y: T);', '  var z: T;', 'begin', '  z := x; x := y; y := z', 'end'];
const CX = 200, CY = 300, CS = 38, CWID = CS * 0.6, CLH = 70;
const pos = (line: number, col: number) => ({x: CX + col * CWID, y: CY + line * CLH});
const BIND = [{n: 'swap', l: 0, c: 10}, {n: 'x', l: 0, c: 19}, {n: 'y', l: 0, c: 22}, {n: 'z', l: 1, c: 6}];
const USES: Record<string, [number, number][]> = {z: [[3, 2], [3, 23]], x: [[3, 7], [3, 10]], y: [[3, 15], [3, 18]]};
export const S0701: React.FC = () => {
  const S = useS();
  const up = S.ease('emboss', 24, 8);
  return (
    <>
      <H color={FC.scope}>Binding and bound</H>
      <In at="emboss" x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: CX - 40, top: CY - 30, width: 900, height: 5 * CLH + 40, borderRadius: 18, background: '#0d1328', border: `2px solid ${rgba(C.slate, 0.4)}`}} />
        {SW.map((ln, i) => <div key={i} style={{position: 'absolute', left: CX, top: CY + i * CLH - 6, fontFamily: MONO, fontSize: CS, color: C.dim, whiteSpace: 'pre'}}>{ln}</div>)}
      </In>
      {S.on('emboss') ? (
        <Fx w={1920} h={1080} effects={[emboss({amount: 0.6 * up, size: 10, lineWidth: 3, depth: 0.8 * up})]}>
          {BIND.map((b, k) => { const p = pos(b.l, b.c); return <div key={k} style={{position: 'absolute', left: p.x - 6, top: p.y - 10 - 6 * up, padding: '0 6px', borderRadius: 6, background: C.teal, fontFamily: MONO, fontSize: CS, fontWeight: 800, color: C.bg, boxShadow: `0 ${8 * up}px ${14 * up}px rgba(0,0,0,0.6)`}}>{b.n}</div>; })}
        </Fx>
      ) : null}
      {Object.entries(USES).map(([n, us]) => us.map(([l, c], k) => S.on('tether') ? <div key={n + k} style={{position: 'absolute', left: pos(l, c).x - 2, top: pos(l, c).y - 8, fontFamily: MONO, fontSize: CS, color: C.text, fontWeight: 700, borderBottom: `3px solid ${C.teal}`}}>{n}</div> : null))}
      <Svg>
        {BIND.filter(b => b.n !== 'swap').map((b, bi) => USES[b.n].map(([l, c], k) => {
          const a = pos(b.l, b.c), z = pos(l, c);
          const p = S.ease('tether', 20, bi * 10 + k * 5);
          return <path key={b.n + k} d={`M${a.x + 10},${a.y + 40} C${a.x + 10},${a.y + 140} ${z.x + 10},${z.y - 90} ${z.x + 10},${z.y - 6}`} stroke={C.teal} strokeWidth={3} strokeDasharray="10 8" fill="none" opacity={p} />;
        }))}
        {S.on('tether', 40) ? <Arrow x1={pos(0, 13).x + 30} y1={CY - 20} x2={1300} y2={CY - 40} at="tether" d={40} color={C.gold} bend={-30} /> : null}
      </Svg>
      <In at="tether" d={46} x={1320} y={CY - 70}><T s={26} w={800} c={C.gold}>swap: usable outside</T></In>
      <In at="tether" d={20} x={1180} y={480} w={620}><T s={28} w={700} c={C.teal}>scope of x, y and z: the body</T></In>
      <In at="emboss" d={20} x={200} y={720} w={1500}><T s={26} w={700} c={C.dim}>raised: binding occurrences · flat: bound occurrences</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0702 Blocks in C
const BX = 160, BY = 250, BW = 900, BH = 680;
const blk = {main: [BX, BY, BW, BH], forb: [BX + 60, BY + 130, BW - 120, 290], ifb: [BX + 120, BY + 250, BW - 240, 130], whl: [BX + 60, BY + 460, BW - 120, 180]} as Record<string, number[]>;
const uv = (r: number[]) => ({topLeft: [(r[0] - BX) / BW, (r[1] - BY) / BH] as [number, number], bottomRight: [(r[0] + r[2] - BX) / BW, (r[1] + r[3] - BY) / BH] as [number, number]});
export const S0702: React.FC = () => {
  const S = useS();
  const sh = S.lin('boxes', 16, 20), holes = S.ease('holes', 20), cs = S.lin('c', 14);
  const probe = S.ease('probe', 36, 10);
  const BoxD: React.FC<{r: number[]; lab: string; decl?: string; c?: string}> = ({r, lab, decl, c = C.slate}) => (
    <div style={{position: 'absolute', left: r[0] - BX, top: r[1] - BY, width: r[2], height: r[3], borderRadius: 12, border: `2.5px solid ${rgba(c, 0.8)}`}}>
      <div style={{fontFamily: MONO, fontSize: 26, color: C.dim, padding: '6px 12px'}}>{lab}</div>
      {decl ? <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.text, padding: '0 28px'}}>{decl}</div> : null}
    </div>
  );
  const effects = holes > 0 ? [regionBlur({...uv(blk.ifb), blurRadius: 18 * holes, feather: 8}), regionBlur({...uv(blk.whl), blurRadius: 18 * holes, feather: 8})] : [];
  const pr = [lerp(BX + 520, BX, probe), lerp(BY + 210, BY, probe), lerp(80, BW, probe), lerp(50, BH, probe)];
  return (
    <>
      <H color={FC.scope}>Blocks in C</H>
      <In at="boxes" x={0} y={0} from="fade">
        <Fx x={BX} y={BY} w={BW} h={BH} effects={effects}>
          <div style={{position: 'absolute', inset: 0, background: rgba(C.teal, 0.16 * sh), borderRadius: 12}} />
          {holes > 0 ? <><div style={{position: 'absolute', left: blk.ifb[0] - BX, top: blk.ifb[1] - BY, width: blk.ifb[2], height: blk.ifb[3], background: rgba(C.bg, 0.8 * holes)}} /><div style={{position: 'absolute', left: blk.whl[0] - BX, top: blk.whl[1] - BY, width: blk.whl[2], height: blk.whl[3], background: rgba(C.bg, 0.8 * holes)}} /></> : null}
          {cs > 0 ? <div style={{position: 'absolute', left: blk.forb[0] - BX, top: blk.forb[1] - BY, width: blk.forb[2], height: blk.forb[3], background: rgba(C.amber, 0.14 * cs), borderRadius: 12}} /> : null}
          <BoxD r={blk.main} lab="int main(…) {" decl="int i;  /* i₁ */" />
          <BoxD r={blk.forb} lab="for (…) {" decl="int c;" />
          <BoxD r={blk.ifb} lab="if (…) {" decl="int i;  /* i₂ */" />
          <BoxD r={blk.whl} lab="while (…) {" decl="int i;  /* i₃ */" />
          <div style={{position: 'absolute', left: 540, top: 210, fontFamily: MONO, fontSize: 28, fontWeight: 800, color: C.gold}}>i++</div>
        </Fx>
      </In>
      {S.on('probe', 10) ? <div style={{position: 'absolute', left: pr[0], top: pr[1], width: pr[2], height: pr[3], border: `4px solid ${C.gold}`, borderRadius: 12, opacity: probe < 1 ? 1 : 0.6}} /> : null}
      <In at="boxes" d={20} x={1140} y={300} w={680}><T s={28} w={800} c={C.teal}>scope of i₁: shaded</T></In>
      <In at="holes" d={10} x={1140} y={380} w={680}><T s={28} w={700} c={C.text}>redeclaring i makes two holes</T></In>
      <In at="c" x={1140} y={460} w={680}><T s={28} w={700} c={C.amber}>scope of c: no holes</T></In>
      <In at="probe" d={20} x={1140} y={560} w={680}><T s={28} w={700} c={C.gold}>i++ means the innermost enclosing declaration: i₁</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0703 Nested procedures in Pascal
const W = {prog: [0, 0, 1600, 760], scan: [40, 90, 600, 300], getch: [80, 170, 300, 150], expr: [700, 90, 860, 640], term: [740, 190, 780, 500], factor: [780, 290, 700, 360]} as Record<string, number[]>;
export const S0703: React.FC = () => {
  const S = useS();
  const inF = S.ease('factor', 30, -20), out = S.ease('getch', 30);
  const z = inF * (1 - out);
  const sc = lerp(1, 1.55, z), fx = W.factor[0] + W.factor[2] / 2, fy = W.factor[1] + W.factor[3] / 2;
  const tx = lerp(0, 800 - fx * 1.55 + 0, z), ty = lerp(0, 330 - fy * 1.55 + 0, z);
  const Bx: React.FC<{k: string; val?: boolean; c?: string; extra?: React.ReactNode}> = ({k, val, c = C.slate, extra}) => {
    const r = W[k];
    const lit = (k === 'factor' && S.on('factor', 10) && !S.on('getch'));
    return (
      <div style={{position: 'absolute', left: r[0], top: r[1], width: r[2], height: r[3], borderRadius: 14, border: `2.5px solid ${rgba(c, 0.75)}`, background: rgba(c, 0.04)}}>
        <div style={{display: 'flex', gap: 14, alignItems: 'center', padding: '8px 14px'}}>
          <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 800, color: c}}>{k === 'prog' ? 'program Evaluator' : k}</span>
          {val ? <span style={{padding: '2px 10px', borderRadius: 6, background: rgba(C.teal, lit ? 0.6 : 0.2), border: `2px solid ${C.teal}`, fontFamily: MONO, fontSize: 20, fontWeight: 800}}>val</span> : null}
          {extra}
        </div>
      </div>
    );
  };
  return (
    <>
      <H color={FC.scope}>Nested procedures in Pascal</H>
      <In at="zoom" x={160} y={250} from="fade">
        <div style={{position: 'relative', width: 1600, height: 760, overflow: 'hidden', borderRadius: 16}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1600, height: 760, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${sc})`}}>
            <Bx k="prog" extra={<span style={{padding: '2px 10px', borderRadius: 6, background: rgba(C.gold, S.on('getch', 20) ? 0.6 : 0.15), border: `2px solid ${C.gold}`, fontFamily: MONO, fontSize: 20, fontWeight: 800}}>ch</span>} />
            <Bx k="scan" />
            <Bx k="getch" c={C.gold} />
            <Bx k="expr" val />
            <Bx k="term" val />
            <Bx k="factor" val c={C.teal} />
            {S.on('factor', 10) && !S.on('getch') ? <div style={{position: 'absolute', left: 840, top: 420, fontFamily: MONO, fontSize: 30, fontWeight: 800}}>… <span style={{borderBottom: `4px solid ${C.teal}`}}>val</span> …</div> : null}
            {S.on('getch', 10) ? <div style={{position: 'absolute', left: 110, top: 250, fontFamily: MONO, fontSize: 28, fontWeight: 800}}>read(<span style={{borderBottom: `4px solid ${C.gold}`}}>ch</span>)</div> : null}
            {S.on('getch', 16) ? (
              <svg width={1600} height={760} style={{position: 'absolute', left: 0, top: 0}}>
                <path d="M190,285 C160,160 200,60 300,30" stroke={C.gold} strokeWidth={4} fill="none" strokeDasharray="8 8" opacity={S.lin('getch', 14, 16)} />
              </svg>
            ) : null}
          </div>
        </div>
      </In>
      <In at="factor" d={20} x={1240} y={930}><T s={26} w={700} c={C.teal}>{S.on('getch') ? '' : "inside factor, val is factor's own"}</T></In>
      <In at="getch" d={30} x={160} y={930}><T s={26} w={700} c={C.gold}>inside getch, ch is the program's</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0801 Last in, first out
const TR = ['→ f(3)', '→ f(2)', '→ f(1)', '→ f(0)', '← f(0) = 1', '← f(1) = 1', '← f(2) = 2', '← f(3) = 6'];
const IND = [0, 1, 2, 3, 3, 2, 1, 0];
const TX = 560, TY = 280, TLH = 70;
export const S0801: React.FC = () => {
  const S = useS();
  const per = 20;
  const shown = S.on('trace') ? Math.min(8, 1 + Math.floor((S.f - S.at('trace')) / per)) : 0;
  const cur = Math.max(0, shown - 1);
  const cy = TY + cur * TLH + 30, cx = TX + IND[cur] * 70 + 100;
  const amt = S.on('spot') ? 0.85 * S.lin('spot', 16) * (1 - 0.75 * S.lin('brackets', 20)) : 0;
  const br = S.ease('brackets', 30);
  return (
    <>
      <Fx w={1920} h={1080} effects={amt > 0 ? [vignette({amount: amt, radius: 0.16, feather: 0.3, center: [cx / 1920, cy / 1080], color: '#05070f'} as any)] : []}>
        <div style={{position: 'absolute', inset: 0, background: C.bg}} />
        {TR.slice(0, shown).map((t, i) => (
          <div key={i} style={{position: 'absolute', left: TX + IND[i] * 70, top: TY + i * TLH, fontFamily: MONO, fontSize: 38, fontWeight: 700, color: i < 4 ? C.blue : C.amber}}>{t}</div>
        ))}
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          {[0, 1, 2, 3].map(k => {
            const a = TY + k * TLH + 26, b = TY + (7 - k) * TLH + 26, x = TX + k * 70 - 24;
            return br > 0 ? <path key={k} d={`M${x + 14},${a} L${x},${a} L${x},${lerp(a, b, br)} L${x + 14},${lerp(a, b, br)}`} stroke={C.gold} strokeWidth={4} fill="none" /> : null;
          })}
        </svg>
      </Fx>
      <H color={FC.loc}>Last in, first out</H>
      <In at="spot" x={160} y={280} w={340}><T s={28} w={700} c={C.dim}>control is in one activation at a time</T></In>
      <In at="brackets" d={20} x={160} y={460} w={340}><T s={28} w={800} c={C.gold}>they nest like parentheses</T></In>
      {S.on('baton') ? (
        <div style={{position: 'absolute', left: 1320, top: 820, opacity: S.lin('baton', 12)}}>
          <T s={24} w={700} c={C.dim}>coroutines: control goes back and forth</T>
          <div style={{position: 'relative', height: 60, marginTop: 10}}>
            <T s={28} w={800} mono style={{position: 'absolute', left: 0, top: 10}}>P</T>
            <T s={28} w={800} mono style={{position: 'absolute', left: 300, top: 10}}>Q</T>
            <div style={{position: 'absolute', left: 40 + 220 * (0.5 - 0.5 * Math.cos((S.f - S.at('baton')) / 8)), top: 18, width: 30, height: 14, borderRadius: 4, background: C.gold}} />
          </div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0802 Activation trees
const AT = [
  {id: 'f(3)', x: 760, y: 300, p: -1, ret: 7},
  {id: 'pred(3)', x: 520, y: 450, p: 0, ret: 2},
  {id: 'f(2)', x: 1000, y: 450, p: 0, ret: 7},
  {id: 'pred(2)', x: 760, y: 600, p: 2, ret: 4},
  {id: 'f(1)', x: 1240, y: 600, p: 2, ret: 7},
  {id: 'pred(1)', x: 1000, y: 750, p: 4, ret: 6},
  {id: 'f(0)', x: 1480, y: 750, p: 4, ret: 7},
];
export const S0802: React.FC = () => {
  const S = useS();
  const per = 18;
  const n = S.on('pred') ? Math.min(7, 1 + Math.floor((S.f - S.at('pred')) / per)) : S.on('grow') ? 1 : 0;
  const allBack = S.on('count', 10);
  return (
    <>
      <H color={FC.loc}>Activation trees</H>
      <Svg>
        {AT.slice(0, n).map((a, i) => a.p >= 0 ? (() => {
          const p = AT[a.p];
          const g = S.on('pred') ? clamp01((S.f - S.at('pred') - (i - 1) * per) / 12) : 0;
          return <path key={i} d={`M${p.x},${p.y + 34} C${p.x},${p.y + 90} ${a.x},${a.y - 90} ${a.x},${lerp(p.y + 34, a.y - 34, g)}`} stroke={C.green} strokeWidth={5} fill="none" />;
        })() : null)}
      </Svg>
      {AT.slice(0, n).map((a, i) => {
        const returned = allBack || n > a.ret;
        return (
          <div key={i} style={{position: 'absolute', left: a.x - 90, top: a.y - 34, width: 180, height: 68, borderRadius: 34, border: `3px solid ${a.id.startsWith('f') ? C.blue : C.violet}`, background: returned ? 'transparent' : rgba(a.id.startsWith('f') ? C.blue : C.violet, 0.25), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30, color: returned ? C.dim : C.text}}>{a.id}</div>
        );
      })}
      <In at="grow" d={10} x={1260} y={260} w={560}>
        <T s={24} w={700} c={C.dim}>f(n) = n * f(pred(n))</T>
        <T s={24} w={700} c={C.dim} style={{marginTop: 8}}>children: the calls, left to right</T>
      </In>
      <In at="count" x={160} y={760}>
        <div style={{padding: '14px 26px', borderRadius: 14, border: `3px solid ${C.green}`, background: rgba(C.green, 0.12)}}><T s={40} w={800}>7 activations</T></div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- S0803 What a record holds
const FIELDS = (n?: number) => [
  {k: 'parameter n', v: n === undefined ? '' : String(n), hi: n !== undefined, c: n !== undefined ? C.amber : undefined},
  {k: 'local variables', v: ''},
  {k: 'function result', v: ''},
  {k: 'saved state', v: ''},
  {k: 'control link', v: '', c: FC.ctl},
  {k: 'access link', v: '', c: FC.acc},
];
export const S0803: React.FC = () => {
  const S = useS();
  const st = (k: number) => S.ease('stamp', 24, k * 14);
  return (
    <>
      <H color={FC.loc}>What a record holds</H>
      <In at="form" x={0} y={0}><FrameCard x={200} y={280} w={460} title="frame for f: template" fields={FIELDS()} c={C.slate} /></In>
      {[3, 2].map((n, k) => S.on('stamp', k * 14) ? (
        <FrameCard key={n} x={lerp(200, 800 + k * 520, st(k))} y={lerp(280, 300, st(k))} w={460} title={`f(${n})`} fields={FIELDS(S.on('two') ? n : undefined)} c={C.blue} o={Math.min(1, st(k) * 2)} />
      ) : null)}
      <In at="stamp" d={30} x={800} y={720} w={980}><T s={28} w={700} c={C.dim}>same layout, every activation</T></In>
      <In at="two" d={10} x={800} y={780} w={980}><T s={28} w={800} c={C.amber}>both live at once, so each has its own n</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0804 Two links
const SX = 1060, SY0 = 270;
const LF = [{t: 'L', n: "n = 'L'"}, {t: 'D', n: "n = 'D'"}, {t: 'W₂', n: 'no n'}];
export const S0804: React.FC = () => {
  const S = useS();
  const fy = (k: number) => SY0 + k * 190;
  const dyn = S.on('dyn') && !S.on('lex');
  const u = dyn ? S.ease('dyn', 30, 20) : S.on('lex') ? S.ease('lex', 30, 20) : 0;
  const ctl = 'M1050,700 C960,660 960,560 1050,520';
  const acc = 'M1470,700 C1640,620 1640,380 1470,320';
  const bead = u > 0 ? along(dyn ? ctl : acc, u) : null;
  return (
    <>
      <H color={FC.loc}>Two links</H>
      <In at="frames" x={0} y={0} from="fade"><div style={{transform: 'scale(0.82)', transformOrigin: '120px 270px'}}><LCard /></div></In>
      {LF.map((f, k) => (
        <In key={k} at="frames" d={k * 8} x={0} y={0}>
          <FrameCard x={SX} y={fy(k)} w={420} title={f.t} fields={[{k: 'n', v: f.n === 'no n' ? '—' : f.n.slice(4), hi: (dyn && k === 1 && u > 0.95) || (!dyn && S.on('lex') && k === 0 && u > 0.95), c: C.amber}]} c={C.blue} />
        </In>
      ))}
      <In at="frames" d={12} x={1560} y={250}><T s={22} w={700} c={C.dim}>W₁ ran and was popped</T></In>
      <Svg>
        <path d={ctl} stroke={FC.ctl} strokeWidth={5} fill="none" opacity={S.lin('frames', 14, 20)} />
        <path d="M1050,510 C960,470 960,370 1050,330" stroke={FC.ctl} strokeWidth={5} fill="none" opacity={S.lin('frames', 14, 20)} />
        <path d={acc} stroke={FC.acc} strokeWidth={5} fill="none" opacity={S.lin('frames', 14, 30)} />
      </Svg>
      <In at="frames" d={20} x={880} y={420}><T s={22} w={800} c={FC.ctl}>control</T></In>
      <In at="frames" d={30} x={1600} y={480}><T s={22} w={800} c={FC.acc}>access</T></In>
      {bead ? <div style={{position: 'absolute', left: bead.x - 16, top: bead.y - 16, width: 32, height: 32, borderRadius: 32, background: dyn ? FC.ctl : FC.acc, boxShadow: `0 0 20px ${dyn ? FC.ctl : FC.acc}`}} /> : null}
      <In at="dyn" d={40} x={160} y={880} w={900}><T s={28} w={700} c={FC.ctl}>{S.on('lex') ? '' : "dynamic: follow control links, find D's n"}</T></In>
      <In at="lex" d={40} x={160} y={880} w={900}><T s={28} w={700} c={FC.acc}>lexical: the access link leads to L's n</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S0805 Heap or stack
export const S0805: React.FC = () => {
  const S = useS();
  const sweep = S.ease('heap', 40, 40);
  const per = 22;
  const t = S.on('stack') ? Math.floor((S.f - S.at('stack', 20)) / per) : -1;
  const depth = t < 0 ? 0 : t <= 2 ? t + 1 : Math.max(0, 5 - t);
  const gone = S.on('gone');
  const HEAP = [{x: 220, y: 330, t: 'P', keep: true}, {x: 420, y: 470, t: 'Q', keep: false}, {x: 260, y: 620, t: 'R', keep: true}, {x: 520, y: 700, t: 'S', keep: false}];
  return (
    <>
      <H color={FC.loc}>Heap or stack</H>
      <In at="heap" x={160} y={260}><T s={28} w={800} c={C.violet}>heap</T></In>
      {HEAP.map((h, k) => (
        <In key={k} at="heap" d={k * 6} x={h.x} y={h.y}>
          <div style={{width: 150, height: 90, borderRadius: 10, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.12), opacity: h.keep ? 1 : 1 - sweep, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 30}}>{h.t}</div>
        </In>
      ))}
      <Svg>
        {S.on('heap', 10) ? <><Arrow x1={170} y1={330} x2={220} y2={360} at="heap" d={10} color={C.gold} w={3} /><Arrow x1={170} y1={650} x2={260} y2={660} at="heap" d={14} color={C.gold} w={3} /></> : null}
      </Svg>
      {S.on('heap', 40) && sweep < 1 ? <div style={{position: 'absolute', left: lerp(380, 700, sweep), top: lerp(430, 700, sweep), width: 26, height: 130, borderRadius: 6, background: '#c49a5a', transform: 'rotate(30deg)'}} /> : null}
      <In at="heap" d={40} x={160} y={860} w={700}><T s={24} w={700} c={C.dim}>garbage collection sweeps what nothing reaches</T></In>
      <In at="stack" x={1060} y={260}><T s={28} w={800} c={C.blue}>stack</T></In>
      <In at="stack" x={1060} y={310}>
        <div style={{position: 'relative', width: 380, height: 540, borderRadius: 18, border: `3px solid ${C.slate}`, borderTop: 'none'}}>
          {['P', 'Q', 'R'].slice(0, depth).map((f, k) => (
            <div key={f} style={{position: 'absolute', left: 20, top: 20 + k * 120, width: 340, height: 100, borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.18), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 800, fontSize: 36}}>{f}</div>
          ))}
          {gone ? <div style={{position: 'absolute', left: 20, top: 20, width: 340, height: 100, borderRadius: 10, border: `3px dashed ${C.red}`, opacity: S.lin('gone', 12)}} /> : null}
          <svg width={380} height={540} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={`M190,${520} ${Array.from({length: 8}, (_, i) => `L${i % 2 ? 120 : 260},${lerp(520, 40 + depth * 120, (i + 1) / 8)}`).join(' ')}`} stroke={rgba(C.slate, 0.6)} strokeWidth={4} fill="none" />
          </svg>
        </div>
      </In>
      <In at="stack" d={20} x={1480} y={360} w={360}><T s={26} w={700} c={C.dim}>push P, Q, R</T><T s={26} w={700} c={C.dim} style={{marginTop: 8}}>pop R, Q, P</T></In>
      <In at="gone" d={10} x={1480} y={560} w={380}><T s={26} w={800} c={C.red}>a finished frame is gone: nothing may point into it</T></In>
      <Illus x={1480} y={780} t="illustration" />
    </>
  );
};

// ---------------------------------------------------------------- S0806 Static variables
export const S0806: React.FC = () => {
  const S = useS();
  const per = 24;
  const k = S.on('click') ? Math.floor((S.f - S.at('click')) / per) : -1;
  const pushed = Math.max(0, Math.min(4, k + 1));
  const count = pushed;
  const popT = k - 4; // 0.. after all pushed: results fill and frames pop
  const res = [1, 1, 2, 6];
  return (
    <>
      <H color={FC.loc}>Static variables</H>
      <In at="wall" x={160} y={280}>
        <T s={26} w={800} c={C.violet}>static area</T>
        <div style={{marginTop: 12, width: 300, padding: '20px 0', borderRadius: 16, border: `4px solid ${C.violet}`, background: rgba(C.violet, 0.14), textAlign: 'center'}}>
          <T s={24} w={700} c={C.dim} mono>static int count</T>
          <T s={96} w={800} mono c={C.amber}>{count}</T>
        </div>
      </In>
      <In at="wall" d={10} x={160} y={620} w={520}><T s={24} w={700} c={C.dim}>allocated once, before the run; shared by every activation</T></In>
      {[3, 2, 1, 0].map((n, i) => {
        if (i >= pushed) return null;
        const popped = popT >= 0 && 3 - i < popT; // f(0) pops first
        const r = popT >= 0 && 3 - i <= popT ? res[3 - i] : '';
        return <FrameCard key={n} x={900} y={260 + i * 165} w={420} title={`f(${n})`} fields={[{k: 'n', v: String(n)}, {k: 'result', v: r === '' ? '' : String(r), c: C.amber, hi: r !== ''}]} o={popped ? 0.25 : 1} />;
      })}
      <Svg>
        {Array.from({length: pushed}, (_, i) => S.f - S.at('click') - i * per < 16 ? <line key={i} x1={900} y1={300 + i * 165} x2={470} y2={420} stroke={C.gold} strokeWidth={4} opacity={1 - (S.f - S.at('click') - i * per) / 16} /> : null)}
      </Svg>
      <In at="click" d={per * 8} x={1380} y={500} w={440}><T s={28} w={800} c={C.amber}>after f(3): count is 4</T><T s={24} w={700} c={C.dim} style={{marginTop: 8}}>each frame had its own result</T></In>
    </>
  );
};
