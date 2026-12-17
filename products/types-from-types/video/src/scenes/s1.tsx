// Scenes for section 1: Simple types in ninety seconds
import React from 'react';
import {C, M, H, In, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Ex, Badge, Cap, BedPlan, Layer, Shelf, Wires, chX, lerp, clamp01, exW, txt, CW, RULE_COL} from '../motifs';

/** A brace under a span, with a label. */
const Brace: React.FC<{x: number; y: number; w: number; o: number; c?: string; label: string; s?: number}> = ({x, y, w, o, c = C.dim, label, s = 24}) => o > 0 ? (
  <>
    <Layer o={o}><path d={`M${x},${y} q0,14 14,14 H${x + w / 2 - 12} q12,0 12,14 q0,-14 12,-14 H${x + w - 14} q14,0 14,-14`} fill="none" stroke={c} strokeWidth={3} /></Layer>
    <div style={{position: 'absolute', left: x + w / 2 - 200, top: y + 34, width: 400, textAlign: 'center', opacity: o, ...txt(s, 600, c), fontStyle: 'italic'}}>{label}</div>
  </>
) : null;

// ---------------------------------------------------------------- F03 Terms, types, judgements
export const F03: React.FC = () => {
  const S = useS();
  const TS = 44, TY = 250;
  const types = [{t: 'α', x: 120}, {t: 'α → β', x: 260}, {t: '(α → β) → α', x: 520}];
  const J = 'Γ ⊢ M : A', JS = 64, JX = 120, JY = 620;
  const jx = (i: number) => JX + i * JS * CW;
  const EX = 'x : α, y : α → β ⊢ y x : β', ES = 34, EXX = 1040, EY = 590;
  // the plan
  const PX = 1040, PY = 660, PW = 780, PH = 330;
  const planO = S.ease('22.4s', 18);
  const lead = S.ease('24.32s', 16);
  const symX = PX + 200, symY = PY + 150;
  return (
    <>
      <H color={M.ty}>Terms, types, judgements</H>
      {types.map((t, i) => <In key={i} at="3.2s" d={i * 5} x={t.x} y={TY}><Ex t={t.t} s={TS} /></In>)}
      <Brace x={260} y={TY + 64} w={exW('α → β', TS)} o={S.lin('8.56s', 12)} label="functions from α to β" />
      {/* terms */}
      {[
        {k: 'variable', t: 'x', c: M.tm, x: 120},
        {k: 'application', t: 'M N', c: M.app, x: 420},
        {k: 'function', t: 'λx : A. M', c: M.lam, x: 760},
      ].map((c, i) => (
        <In key={i} at="terms" d={i * 6} x={c.x} y={420} w={c.k === 'function' ? 330 : 270} h={130}>
          <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, padding: '12px 20px', background: rgba(c.c, 0.08), border: `2px solid ${rgba(c.c, 0.7)}`}}>
            <div style={{...txt(24, 800, c.c), letterSpacing: 2, textTransform: 'uppercase'}}>{c.k}</div>
            <div style={{marginTop: 10}}>
              <Ex t={c.t} s={40} cols={c.k === 'function' && S.on('16.48s') ? {3: M.ty, 5: M.ty} : {}} glow={c.k === 'function' && S.on('16.48s') ? {3: S.lin('16.48s', 10), 5: S.lin('16.48s', 10)} : {}} />
            </div>
          </div>
        </In>
      ))}
      {/* the judgement */}
      <In at="judgement" x={JX} y={JY}><Ex t={J} s={JS} /></In>
      <Brace x={jx(0) - 4} y={JY + 86} w={JS * CW + 8} o={S.lin('19.36s', 10)} label="context" c={M.ctx} />
      <Brace x={jx(4) - 4} y={JY + 86} w={JS * CW + 8} o={S.lin('20.4s', 10)} label="term" c={M.tm} />
      <Brace x={jx(8) - 4} y={JY + 86} w={JS * CW + 8} o={S.lin('21.36s', 10)} label="type" c={M.ty} />
      {/* the example, redrawn as a planting plan */}
      <In at="22.4s" x={EXX} y={EY}><Ex t={EX} s={ES} /></In>
      <Illus x={EXX + exW(EX, ES) + 20} y={EY + 8} t="for example" at="22.4s" />
      {planO > 0 ? (
        <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, opacity: planO, borderRadius: 10, background: '#e9e3d4', border: '3px solid #b9ab88', boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}}>
          <svg width={PW} height={PH} style={{position: 'absolute', left: 0, top: 0}}>
            {Array.from({length: 13}).map((_, i) => <line key={i} x1={i * 60 + 30} y1={0} x2={i * 60 + 30} y2={PH} stroke="#cfc6b0" strokeWidth={1.5} />)}
            {Array.from({length: 7}).map((_, i) => <line key={'h' + i} x1={0} y1={i * 60 + 20} x2={PW} y2={i * 60 + 20} stroke="#cfc6b0" strokeWidth={1.5} />)}
          </svg>
          <div style={{position: 'absolute', left: 24, top: 14, ...txt(22, 800, '#6b6250'), letterSpacing: 2, textTransform: 'uppercase'}}>plan</div>
          {/* the key */}
          <div style={{position: 'absolute', right: 20, bottom: 20, width: 300, padding: '12px 18px', borderRadius: 8, background: '#dcd5c3', border: `3px solid ${M.ctx}`}}>
            <div style={{...txt(20, 800, '#4f5563'), letterSpacing: 2, textTransform: 'uppercase'}}>key</div>
            <Ex t="x : α" s={32} c="#2f3440" />
            <Ex t="y : α → β" s={32} c="#2f3440" />
          </div>
        </div>
      ) : null}
      {planO > 0 ? (
        <>
          {[{t: 'y', x: symX}, {t: 'x', x: symX + 110}].map((p, i) => (
            <div key={i} style={{position: 'absolute', left: p.x - 36, top: symY - 36, width: 72, height: 72, borderRadius: 36, opacity: planO, background: '#cdd9c0', border: '3px solid #6e8a5a', display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
              <Ex t={p.t} s={44} c="#23301b" />
            </div>
          ))}
          <Layer>
            {[{x1: symX, y1: symY + 36, x2: PX + PW - 320 + 18 + 1.5 * 32 * CW, y2: PY + PH - 20 - 12 - 40 + 20}, {x1: symX + 110, y1: symY + 36, x2: PX + PW - 320 + 18 + 0.5 * 32 * CW, y2: PY + PH - 20 - 12 - 80 + 20}].map((l, i) => {
              const len = Math.hypot(l.x2 - l.x1, l.y2 - l.y1);
              return <line key={i} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} stroke={M.ctx} strokeWidth={3} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - lead)} />;
            })}
          </Layer>
          <Cap x={PX + 30} y={PY + PH - 70} at="24.32s" d={12} s={26} c="#4f5563">x is an α, y is an α → β</Cap>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F04 Three rules, and flags
const CardFrame: React.FC<{x: number; y: number; w: number; h: number; name: string; c: string; at: string; children?: React.ReactNode}> = ({x, y, w, h, name, c, at, children}) => (
  <In at={at} x={x} y={y} w={w} h={h} from="down">
    <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', borderRadius: 20, background: `linear-gradient(180deg, ${C.panel2}, ${C.panel})`, border: `2px solid ${rgba(c, 0.55)}`, borderTop: `6px solid ${c}`, boxShadow: '0 18px 44px rgba(0,0,0,0.45)'}}>
      <div style={{position: 'absolute', left: 20, top: 12, ...txt(26, 800, c), fontFamily: 'inherit'}}><Ex t={`(${name})`} s={26} c={c} w={700} /></div>
      {/* the pin */}
      <div style={{position: 'absolute', left: w / 2 - 9, top: -14, width: 18, height: 18, borderRadius: 9, background: c, boxShadow: '0 3px 6px rgba(0,0,0,0.5)'}} />
      {children}
    </div>
  </In>
);
export const F04: React.FC = () => {
  const S = useS();
  const RS = 28, CY = 250, CH = 230;
  // card positions
  const V = {x: 100, w: 420}, A = {x: 560, w: 600}, B = {x: 1200, w: 620};
  const ctr = (w: number, t: string, s = RS) => (w - exW(t, s)) / 2;
  // (appl) demo: A slides against A →, the pair drops away
  const slide = S.ease('10s', 16), drop = S.ease('11.36s', 16);
  // (abst): x : A moves from the premiss into the λ
  const mv = S.ease('22.96s', 26);
  const pT = 'Γ, x : A ⊢ M : B', cT = 'Γ ⊢ λx : A. M : A → B';
  const px0 = B.x + ctr(B.w, pT) + 3 * RS * CW, py0 = CY + 62;
  const cx0 = B.x + ctr(B.w, cT) + 5 * RS * CW, cy0 = CY + 62 + 66;
  // flags
  const FX = 260, FY = 600, FL = 78;
  const rows = [
    {f: true, t: 'x : α', d: 0}, {f: true, t: 'f : α → β', d: 1},
    {n: '1', t: 'x : α', r: 'var', d: 2}, {n: '2', t: 'f : α → β', r: 'var', d: 2}, {n: '3', t: 'f x : β', r: 'appl', d: 2},
  ];
  const flagP = S.ease('28.72s', 12), poleP = S.ease('29.76s', 20);
  return (
    <>
      <H color={M.lam}>Three rules, and flags</H>
      {/* (var) */}
      <CardFrame x={V.x} y={CY} w={V.w} h={CH} name="var" c={M.tm} at="1.6s">
        <div style={{position: 'absolute', left: ctr(V.w, 'x : α ⊢ x : α', 32), top: 96}}><Ex t="x : α ⊢ x : α" s={32} /></div>
        {S.on('5.04s') ? <svg width={V.w} height={CH} style={{position: 'absolute', left: 0, top: 0}}>
          {(() => { const x1 = ctr(V.w, 'x : α ⊢ x : α', 32) + 4.5 * 32 * CW, x2 = ctr(V.w, 'x : α ⊢ x : α', 32) + 12.5 * 32 * CW; const p = S.ease('5.04s', 16);
            return <path d={`M${x1},140 C${x1},${140 + 50} ${x2},${140 + 50} ${x2},140`} fill="none" stroke={M.ty} strokeWidth={2.5} strokeDasharray="400 400" strokeDashoffset={400 * (1 - p)} />; })()}
        </svg> : null}
        <Cap x={20} y={CH - 40} at="5.04s" d={10} s={22}>the type its declaration says</Cap>
      </CardFrame>
      {/* (appl) */}
      <CardFrame x={A.x} y={CY} w={A.w} h={CH} name="appl" c={M.app} at="appl">
        <div style={{position: 'absolute', left: 0, right: 0, top: 58, display: 'flex', justifyContent: 'center', gap: 40}}>
          <Ex t="Γ ⊢ M : A → B" s={RS} /><Ex t="Γ ⊢ N : A" s={RS} />
        </div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 104, height: 3, background: rgba(C.text, 0.7)}} />
        <div style={{position: 'absolute', left: ctr(A.w, 'Γ ⊢ M N : B'), top: 116}}><Ex t="Γ ⊢ M N : B" s={RS} /></div>
      </CardFrame>
      {S.on('10s') ? (() => {
        const bx = A.x + 150, by = CY + CH + 40;
        return (
          <div style={{position: 'absolute', left: bx, top: by}}>
            <div style={{position: 'absolute', left: 0, top: 0, opacity: 1}}>
              <div style={{display: 'flex', alignItems: 'center'}}>
                <div style={{opacity: 1 - drop, transform: `translateY(${drop * 30}px)`}}><Ex t="A →" s={40} /></div>
                <div style={{width: 40 * CW * 4, opacity: 1}}><Ex t=" B" s={40} /></div>
              </div>
            </div>
            <div style={{position: 'absolute', left: lerp(240, -40 * CW * 2.2, slide), top: 0, opacity: 1 - drop, transform: `translateY(${drop * 30}px)`}}><Ex t="A" s={40} c={M.app} /></div>
            <Cap x={0} y={70} at="11.36s" s={24} style={{whiteSpace: 'nowrap'}}>gives a B</Cap>
          </div>
        );
      })() : null}
      {/* (abst) */}
      <CardFrame x={B.x} y={CY} w={B.w} h={CH} name="abst" c={M.lam} at="abst">
        <div style={{position: 'absolute', left: ctr(B.w, pT), top: 58}}><Ex t={pT} s={RS} hide={mv > 0 ? [3, 4, 5, 6, 7] : []} /></div>
        <div style={{position: 'absolute', left: 30, right: 30, top: 104, height: 3, background: rgba(C.text, 0.7)}} />
        <div style={{position: 'absolute', left: ctr(B.w, cT), top: 124}}><Ex t={cT} s={RS} hide={mv < 1 ? [5, 6, 7, 8, 9] : []} /></div>
      </CardFrame>
      {mv > 0 && mv < 1 ? <Ex t="x : A" s={RS} x={lerp(px0, cx0, mv)} y={lerp(py0, cy0, mv) - Math.sin(mv * Math.PI) * 50} c={M.lam} style={{textShadow: `0 0 12px ${rgba(M.lam, 0.8)}`}} /> : null}
      {mv >= 1 ? <div style={{position: 'absolute', left: cx0 - 6, top: cy0 - 2, width: 5 * RS * CW + 12, height: RS * 1.35, borderRadius: 8, border: `2px solid ${rgba(M.lam, 0.8 * (1 - S.lin('22.96s', 20, 40)))}`}} /> : null}
      {/* flags as garden row markers */}
      <Illus x={1500} y={FY} t="for example" at="flags" />
      {S.on('flags') ? (
        <>
          <Layer>
            {rows.map((r, i) => r.f ? (() => {
              const sx = FX + (r.d || 0) * 60, sy = FY + i * FL;
              const last = FY + (rows.length - 1) * FL + 40;
              const len = last - sy;
              return (
                <g key={i} opacity={S.lin('flags', 10, i * 4)}>
                  <rect x={sx - 5} y={sy - 6} width={10} height={58} rx={3} fill="#a98a5f" />
                  <line x1={sx} y1={sy + 50} x2={sx} y2={last} stroke={M.ctx} strokeWidth={3} strokeDasharray={`${len} ${len}`} strokeDashoffset={len * (1 - poleP)} />
                </g>
              );
            })() : null)}
          </Layer>
          {rows.map((r, i) => {
            const y = FY + i * FL;
            const o = S.lin('flags', 10, i * 4);
            if (r.f) {
              return (
                <div key={i} style={{position: 'absolute', left: FX + (r.d || 0) * 60 + 8, top: y - 4, opacity: o}}>
                  <div style={{padding: '2px 14px', borderRadius: '2px 12px 12px 2px', background: rgba(M.ctx, 0.25 * flagP + 0.02), border: `2px solid ${rgba(M.ctx, 0.25 + 0.6 * flagP)}`, transform: `scaleX(${lerp(0.96, 1, flagP)})`, transformOrigin: 'left'}}>
                    <Ex t={r.t} s={30} />
                  </div>
                </div>
              );
            }
            return (
              <div key={i} style={{position: 'absolute', left: FX - 130, top: y, opacity: o, width: 1200}}>
                <Ex t={`(${r.n})`} s={26} c={C.dim} x={0} y={4} />
                <Ex t={r.t} s={30} x={(r.d || 0) * 60 + 150} y={0} />
                <Ex t={`(${r.r})`} s={26} c={RULE_COL[r.r!]} x={620} y={4} />
                {[0, 1].map(k => <div key={k} style={{position: 'absolute', left: 130 + k * 60 - 7, top: 16, width: 14, height: 14, borderRadius: 7, background: M.ok, opacity: S.lin('31.2s', 8, (i - 2) * 4)}} />)}
              </div>
            );
          })}
          <Cap x={FX + 840} y={FY + 2 * FL + 6} at="31.2s" d={10} s={24} c={M.ok}>may use this declaration</Cap>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- F05 Computing, and a fixed set of types
export const F05: React.FC = () => {
  const S = useS();
  const R = '(λx : α. f x) y', RS = 50, RX = 120, RY = 250;
  const lift = S.ease('3.44s', 12), flow = S.ease('4.96s', 24);
  const rx2 = RX + exW(R, RS) + 40;
  const yX0 = chX(RX, RS, 14), yX1 = chX(RX, RS, 11);
  // y travels along the wire: down under, across, up into x
  const base = RY + RS * 1.25;
  const wt = flow;
  const yPos = wt <= 0 ? {x: yX0, y: RY - 30 * lift} : {x: lerp(yX0, yX1, wt), y: RY - 30 * (1 - wt) + Math.sin(wt * Math.PI) * 70};
  const done = S.on('4.96s', 24);
  const catO = S.ease('18.16s', 18);
  const CX = 1000, CY = 260, CWd = 400, CH = 560;
  const curl = S.on('29.52s') ? Math.sin(clamp01(S.lin('29.52s', 26)) * Math.PI) : 0;
  return (
    <>
      <H color={M.lam}>Computing, and a fixed set of types</H>
      <In at={0} x={RX} y={RY}><Ex t={R} s={RS} hide={!S.on('3.44s') ? [] : done ? [] : [14]} cols={done ? {11: M.tm} : {}} /></In>
      <Wires x={RX} y={RY} s={RS} a={2} bs={[11]} c={M.lam} p={S.ease(0, 20, 6)} depth={36} />
      {S.on('3.44s') && !done ? <Ex t="y" s={RS} x={yPos.x - RS * CW / 2} y={yPos.y} c={M.tm} style={{textShadow: `0 0 14px ${rgba(M.tm, 0.8)}`}} /> : null}
      {done ? <div style={{position: 'absolute', left: chX(RX, RS, 11) - RS * 0.3 - 2, top: RY + 4, width: RS * 0.6 + 4, height: RS * 1.2, borderRadius: 8, background: rgba(M.lam, 0.18 * (1 - S.lin('4.96s', 30, 30)))}} /> : null}
      {done ? <Ex t="y" s={RS * 0.6} x={chX(RX, RS, 11) - RS * 0.18} y={RY - RS * 0.75} c={M.lam} o={1 - S.lin('4.96s', 30, 30)} /> : null}
      <In at="4.96s" d={20} x={rx2} y={RY}><Ex t="→β f y" s={RS} /></In>
      {/* subject reduction */}
      <Shelf x={RX} y={470} items={[{t: 'f : α → β'}, {t: 'y : α'}]} o={S.lin('same', 12)} s={30} />
      {[{cx: RX + exW(R, RS) / 2}, {cx: rx2 + exW('→β f y', RS) - exW('f y', RS) / 2}].map((b, i) => S.on('9.2s') ? (
        <div key={i} style={{position: 'absolute', left: b.cx - 50, top: RY + 110, width: 100, display: 'flex', justifyContent: 'center', opacity: S.lin('9.2s', 10, i * 4)}}>
          <Badge t={S.on('12.4s') ? 'β' : ' '} s={36} dash={!S.on('12.4s')} />
        </div>
      ) : null)}
      {S.on('12.4s') ? (() => {
        const x1 = RX + exW(R, RS) / 2 + 40, x2 = rx2 + exW('→β f y', RS) - exW('f y', RS) / 2 - 40, y = RY + 140;
        const p = S.ease('12.4s', 14);
        return (
          <>
            <Layer><line x1={x1} y1={y} x2={lerp(x1, x2, p)} y2={y} stroke={M.ok} strokeWidth={4} /></Layer>
            <Cap x={(x1 + x2) / 2 - 100} y={y + 14} w={200} center={false} at="12.4s" d={8} s={24} c={M.ok} style={{textAlign: 'center'}}>same type</Cap>
          </>
        );
      })() : null}
      {/* the seed catalogue */}
      {catO > 0 ? (
        <div style={{position: 'absolute', left: CX + (1 - catO) * 200, top: CY, width: CWd, height: CH, opacity: catO, borderRadius: 6, background: '#ece6d6', boxShadow: '0 18px 40px rgba(0,0,0,0.5)', overflow: 'hidden'}}>
          <div style={{padding: '18px 26px 6px', ...txt(22, 800, '#7a6a48'), letterSpacing: 3, textTransform: 'uppercase'}}>catalogue</div>
          <div style={{padding: '0 26px', ...txt(44, 800, '#2a2c33')}}>types</div>
          <div style={{margin: '8px 26px', height: 2, background: '#bcae8c'}} />
          {['α', 'β', 'α → β', 'β → α', 'α → α', '(α → β) → α', '…'].map((t, i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 12, padding: '4px 26px', background: i === 2 && S.on('19.76s', 14) ? rgba(M.ok, 0.25) : undefined}}>
              <Ex t={t} s={30} c="#5b48b8" />
              {i === 2 && S.on('19.76s', 14) ? <span style={{...txt(30, 800, '#2f8f5e'), opacity: S.lin('19.76s', 8, 14)}}>✓</span> : null}
            </div>
          ))}
          <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '12px 26px', borderTop: '2px solid #bcae8c', opacity: S.lin('22.04s', 12), ...txt(26, 700, '#7a6a48'), fontStyle: 'italic'}}>no questions asked</div>
          {curl > 0 ? <div style={{position: 'absolute', right: 0, bottom: 0, width: 80 * curl, height: 80 * curl, background: 'linear-gradient(135deg, #ece6d6 50%, #b9ad91 50%)'}} /> : null}
        </div>
      ) : null}
      {S.on('19.76s') ? (
        <div style={{position: 'absolute', left: CX + CWd + 40, top: CY + 220 + (1 - S.ease('19.76s', 12)) * 0, opacity: S.lin('19.76s', 10)}}>
          <Ex t="α → β" s={36} />
          <Layer o={S.lin('19.76s', 10, 8)}><path d={`M${CX + CWd + 30},${CY + 246} L${CX + CWd - 30},${CY + 246}`} stroke={M.ok} strokeWidth={3} strokeDasharray="6 6" /></Layer>
        </div>
      ) : null}
      {/* the twist-tie */}
      {S.on('26.68s') ? (
        <>
          <Layer o={S.lin('26.68s', 10)}>
            <path d={`M${CX + CWd - 50},${CY - 14} q60,-20 66,40 q4,40 -40,30`} fill="none" stroke="#7fbf6a" strokeWidth={7} strokeLinecap="round" strokeDasharray="200 200" strokeDashoffset={200 * (1 - S.ease('26.68s', 18))} />
          </Layer>
          <Cap x={CX + CWd + 30} y={CY - 10} at="26.68s" d={8} s={24} c="#9fd68a">remember this</Cap>
        </>
      ) : null}
      {/* the bed plan, small */}
      <BedPlan x={1400} y={600} w={440} h={330} s={20} g={{tt: S.ease('24.8s', 24)}} cap={0} q={S.lin('grid', 12) * 0.8} o={S.lin('grid', 14)} />
      <Cap x={1400 + 92} y={950} at="24.8s" s={22} c={M.lam} it={false}>only terms on terms</Cap>
    </>
  );
};
