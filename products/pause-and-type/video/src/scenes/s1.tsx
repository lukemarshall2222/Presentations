// Scenes for section 1: Can these be typed?
import React from 'react';
import {C, MONO, Svg, Ring, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {At, PTag, QCard, QStrip, Legend, Ans, Banner, Verdict, Mark, Term, Town, Path, Cap, Badge, txt, lerp, mo, qp, mixc} from '../motifs';

const TERMS = ['xxy', 'xyy', 'xyx', 'x(xy)', 'x(yx)'];
export const P1Strip = () => (
  <QStrip>
    <span>Find types for x and y, or show none can:</span>
    {TERMS.map((t, i) => <span key={t}>{mo(`(${'abcde'[i]}) ${t}`, C.text)}</span>)}
  </QStrip>
);

// ---------------------------------------------------------------- F04 Q: can these be typed?
export const F04: React.FC = () => {
  const S = useS();
  const CX = 130, CY = 360, CWD = 256, GAP = 20, SP = 50;
  const blink = S.on('4.2s') ? (S.lin('4.2s', 6) < 1 ? 1 - S.lin('4.2s', 6) : S.lin('4.2s', 6, 6)) : 1;
  return (
    <>
      <PTag k={1} title="Can these be typed?" />
      <QCard y={200} h={640} w={1440}>
        <div style={{position: 'absolute', left: 40, top: 30, ...txt(32, 600, C.text), whiteSpace: 'normal', width: 1300}}>
          For each one, find types for {mo('x')} and {mo('y')} that make it work, or show that none can.
        </div>
      </QCard>
      {TERMS.map((t, k) => {
        const x0 = CX + k * (CWD + GAP);
        const chars = Array.from(t);
        const left = x0 + (CWD - chars.length * SP) / 2;
        return (
          <At key={t} x={0} y={0} at="1.9s" d={k * 3} dy={20}>
            <div style={{position: 'absolute', left: x0, top: CY, width: CWD, height: 330, borderRadius: 18, background: rgba(C.slate, 0.08), border: `2px solid ${rgba(C.slate, 0.45)}`}} />
            <div style={{position: 'absolute', left: x0 + 14, top: CY + 10, ...txt(26, 700, C.slate)}}>({'abcde'[k]})</div>
            {chars.map((ch, i) => {
              const v = ch === 'x' || ch === 'y';
              const cx = left + i * SP + SP / 2;
              return (
                <React.Fragment key={i}>
                  <div style={{position: 'absolute', left: cx - SP / 2, width: SP, top: CY + 60, textAlign: 'center', ...txt(60, 700, C.text, true)}}>{ch}</div>
                  {v && S.on('3.5s') ? (
                    <div style={{position: 'absolute', left: cx - 23, top: CY + 150, width: 46, height: 42, boxSizing: 'border-box', borderRadius: 8, border: `2.5px dashed ${C.lilac}`, opacity: S.lin('3.5s', 8) * blink, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                      {S.on('6.4s') ? <span style={{...txt(22, 700, C.grey, true), opacity: S.lin('6.4s', 10), transform: `translateY(${(1 - S.ease('6.4s', 12)) * -16}px)`}}>{ch === 'x' ? '?₁' : '?₂'}</span> : null}
                    </div>
                  ) : null}
                  {v && S.on('3.5s') ? <div style={{position: 'absolute', left: cx - 1, top: CY + 136, width: 2, height: 14, background: rgba(C.lilac, 0.6), opacity: S.lin('3.5s', 8)}} /> : null}
                </React.Fragment>
              );
            })}
            {S.on('10.2s') ? (
              <div style={{position: 'absolute', left: x0, width: CWD, top: CY + 240, display: 'flex', justifyContent: 'center', gap: 12, opacity: 0.55 * S.lin('10.2s', 10)}}>
                <span style={{...txt(24, 700, C.lilac), padding: '2px 12px', borderRadius: 8, border: `2px solid ${rgba(C.lilac, 0.6)}`}}>types</span>
                <span style={{...txt(24, 700, C.red), padding: '2px 10px', borderRadius: 8, border: `2px solid ${rgba(C.red, 0.6)}`, display: 'flex', alignItems: 'center', gap: 4}}><Mark ok={false} s={22} />none</span>
              </div>
            ) : null}
          </At>
        );
      })}
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- the badge seen at rising zoom (S1-2)
const Lf: React.FC<{t: string; s: number; c?: string; glow?: number}> = ({t, s, c = C.grey, glow = 0}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: s * 1.2, padding: `${s * 0.08}px ${s * 0.22}px`, borderRadius: s * 0.18, background: glow ? rgba(C.amber, 0.3 * glow) : 'transparent', ...txt(s, 700, c, true)}}>{t}</span>
);
const Arr: React.FC<{a: React.ReactNode; b: React.ReactNode; s: number; c?: string; bg?: string; copy?: boolean}> = ({a, b, s, c = C.lilac, copy}) => (
  <span style={{display: 'inline-flex', alignItems: 'center', gap: s * 0.25, padding: `${s * 0.18}px ${s * 0.3}px`, borderRadius: s * 0.3, border: `${Math.max(2, s * 0.06)}px ${copy ? 'dashed' : 'solid'} ${c}`, background: rgba(c, 0.1)}}>
    {a}<span style={{...txt(s, 700, c, true), transform: 'scaleX(0.7)', display: 'inline-block'}}>→</span>{b}
  </span>
);
const Lens: React.FC<{x: number; y: number; w: number; h: number; z: number; ox: number; oy: number; label: string; over?: React.ReactNode; children: React.ReactNode}> = ({x, y, w, h, z, ox, oy, label, over, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: 22, border: `2px solid ${C.line}`, background: rgba(C.panel, 0.7), overflow: 'hidden'}}>
    <div style={{position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: `${ox}px ${oy}px`}}>{children}</div>
    <div style={{position: 'absolute', left: 18, top: 12, ...txt(24, 700, C.dim)}}>{label} · zoom ×{z.toFixed(1)}</div>
    {over}
  </div>
);

// ---------------------------------------------------------------- F05 W: (a), (b), (c)
export const F05: React.FC = () => {
  const S = useS();
  const ph = S.on('c') ? 2 : S.on('b') ? 1 : 0;
  const LX = 100, LY = [290, 440, 590];
  // zoom per phase
  const zA = 1 + 0.5 * S.ease('4.8s', 20) + 0.8 * S.ease('a', 30);
  const zB = 1 + 0.35 * S.ease('16.6s', 20);
  const zC = 1 + 0.45 * S.ease('c2', 24);
  const s = 56;
  const snapA = S.on('11.5s') ? S.ease('11.5s', 8) : 0;
  const snapC = S.on('33.3s') ? S.ease('33.3s', 8) : 0;
  const shake = (k: string) => S.on(k) && S.f - S.at(k) < 12 ? Math.sin((S.f - S.at(k)) * 2.2) * 8 * (1 - (S.f - S.at(k)) / 12) : 0;
  let badge: React.ReactNode = null, z = 1, ox = 200, oy = 300, note: React.ReactNode = null;
  if (ph === 0) {
    const col = mixc(C.lilac, C.red, snapA);
    z = zA; ox = 130; oy = 330;
    if (!S.on('4.8s')) badge = <Lf t="?₁" s={s} />;
    else {
      const d2 = S.on('a');
      const copy = (sc: number, deep: boolean) => <Arr copy c={col} s={sc} a={deep ? <Arr copy c={col} s={sc * 0.6} a={<Lf t="…" s={sc * 0.36} c={col} />} b={<Lf t="?₃" s={sc * 0.36} c={col} />} /> : <Lf t="?₂" s={sc * 0.6} c={C.grey} />} b={<Lf t="?₃" s={sc * 0.6} c={col} />} />;
      badge = <Arr c={col} s={s} a={S.on('7.5s') ? copy(s * 0.6, d2) : <Lf t="?₂" s={s} />} b={<Lf t="?₃" s={s} />} />;
    }
    note = (
      <>
        {S.on('7.5s') && !S.on('11.5s') ? <div style={{position: 'absolute', left: 120, top: 470, ...txt(28, 700, C.lilac, true), opacity: S.lin('7.5s', 10)}}>input ?₂ ≡ ?₁, the whole badge</div> : null}
        {S.on('a') && !S.on('11.5s') ? <div style={{position: 'absolute', left: 120, top: 510, ...txt(28, 700, C.dim), opacity: S.lin('a', 10)}}>and so on</div> : null}
      </>
    );
  } else if (ph === 1) {
    z = zB; ox = 120; oy = 300;
    const glow = S.on('18.6s') ? S.lin('18.6s', 8) : 0;
    if (!S.on('14.2s')) badge = <Lf t="?₁" s={s} />;
    else badge = <Arr s={s} a={<Lf t="α" s={s} c={C.lilac} glow={glow} />} b={S.on('16.6s') ? <Arr s={s * 0.7} a={<Lf t="α" s={s * 0.7} c={C.lilac} glow={glow} />} b={<Lf t="β" s={s * 0.7} c={C.lilac} />} /> : <Lf t="?₂" s={s} />} />;
    note = S.on('14.2s') ? <div style={{position: 'absolute', left: 120, top: 470, ...txt(28, 700, C.grey, true), opacity: S.lin('14.2s', 10)}}>y : α</div> : null;
  } else {
    const col = mixc(C.lilac, C.red, snapC);
    z = zC; ox = 120; oy = 300;
    const pin = S.on('30.56s');
    if (!S.on('26.5s')) badge = <Lf t="?₁" s={s} />;
    else badge = <Arr c={col} s={s} a={<Lf t="α" s={s} c={col} />} b={S.on('c2') ? <Arr c={col} s={s * 0.7} a={pin ? <Arr copy c={col} s={s * 0.42} a={<Lf t="α" s={s * 0.42} c={col} />} b={<Lf t="…" s={s * 0.42} c={col} />} /> : <Lf t="?₁" s={s * 0.7} c={C.grey} />} b={<Lf t="?₄" s={s * 0.7} />} /> : <Lf t="?₃" s={s} />} />;
    note = (
      <>
        {S.on('26.5s') && !S.on('c2') ? <div style={{position: 'absolute', left: 120, top: 470, ...txt(28, 700, C.grey), opacity: S.lin('26.5s', 10)}}>{mo('?₃', C.grey)} must take {mo('x')}</div> : null}
        {pin && !S.on('33.3s') ? <div style={{position: 'absolute', left: 120, top: 470, ...txt(28, 700, C.lilac, true), opacity: S.lin('30.56s', 10)}}>second input ?₁ ≡ the whole badge</div> : null}
      </>
    );
  }
  const snap = ph === 0 ? shake('11.5s') : ph === 2 ? shake('33.3s') : 0;
  const lbl = ['x in xxy', 'x in xyy', 'x in xyx'][ph];
  return (
    <>
      <P1Strip />
      <Legend glow={[['appl', 0]]} />
      {['xxy', 'xyy', 'xyx'].map((t, k) => {
        const act = ph === k;
        return (
          <div key={t} style={{position: 'absolute', left: LX, top: LY[k], width: 440, height: 130, borderRadius: 16, border: `2px solid ${act ? rgba(C.slate, 0.8) : C.line}`, background: act ? rgba(C.slate, 0.08) : 'transparent', opacity: k === 0 || S.on(k === 1 ? 'b' : 'c') ? 1 : 0.35}}>
            <div style={{position: 'absolute', left: 18, top: 16, ...txt(26, 700, C.slate)}}>({'abc'[k]})</div>
            <div style={{position: 'absolute', left: 80, top: 8}}><Term t={t} s={56} /></div>
            {k === 0 && S.on('1.6s') ? [0, 1].map(i => <div key={i} style={{position: 'absolute', left: 80 + i * 33.6, top: 12, width: 33.6, height: 66, borderRadius: 8, border: `3px solid ${i === 0 ? C.amber : C.grey}`, opacity: S.lin('1.6s', 8)}} />) : null}
          </div>
        );
      })}
      <Verdict x={LX + 300} y={LY[0] + 24} at="11.5s" ok={false} />
      <Cap x={LX + 80} y={LY[0] + 84} at="11.5s" c={C.red} s={24} w={700}>not typable</Cap>
      <Verdict x={LX + 300} y={LY[1] + 24} at="22.9s" ok />
      <Verdict x={LX + 300} y={LY[2] + 24} at="35.68s" ok={false} />
      <Cap x={LX + 80} y={LY[2] + 84} at="35.68s" c={C.red} s={24} w={700}>not typable</Cap>
      <Lens x={600} y={280} w={920} h={560} z={z} ox={ox} oy={oy} label={lbl} over={note}>
        <div style={{position: 'absolute', left: 120, top: 200, transform: `translateX(${snap}px)`}}>
          <div style={{...txt(26, 600, C.dim), marginBottom: 8}}>type of {mo('x')}</div>
          {badge}
        </div>
      </Lens>
      <Ans x={600} y={860} at="22.9s" s={28}>x : α → α → β,  y : α,  xyy : β</Ans>
    </>
  );
};

// ---------------------------------------------------------------- F06 W: (d), (e)
export const F06: React.FC = () => {
  const S = useS();
  const DX = 100, EX = 800, TY = 280;
  // (d) the loop road
  const A = [220, 560], B = [600, 560];
  const swing = S.on('7.04s') ? S.ease('7.04s', 24) : 0;
  const bx = lerp(B[0], A[0], swing), by = lerp(B[1], A[1], swing) - Math.sin(swing * Math.PI) * 160;
  const loopD = `M${A[0] + 20},${A[1] - 24} C${A[0] + 220},${A[1] - 260} ${A[0] + 400},${A[1] + 40} ${A[0] + 30},${A[1] + 26}`;
  const drive = S.on('11.6s') ? S.ease('11.6s', 30) : 0;
  const lp = (t: number) => {
    // a point on the loop (cubic), t in 0..1
    const P = [[A[0] + 20, A[1] - 24], [A[0] + 220, A[1] - 260], [A[0] + 400, A[1] + 40], [A[0] + 30, A[1] + 26]];
    const u = 1 - t;
    return [0, 1].map(k => u * u * u * P[0][k] + 3 * u * u * t * P[1][k] + 3 * u * t * t * P[2][k] + t * t * t * P[3][k]);
  };
  const [mx, my] = drive > 0 && drive < 1 ? lp((drive * 2) % 1) : [A[0], A[1] - 44];
  // (e)
  const slideQ = S.on('16.72s') ? S.ease('16.72s', 16) : 0;
  const tally = ['✗', '✓', '✗', '✓', '✓'];
  const pulse = S.on('26.0s') ? 1 + 0.25 * Math.sin(Math.min(1, S.lin('26.0s', 24)) * Math.PI * 2) : 1;
  return (
    <>
      <P1Strip />
      <Legend glow={[['appl', 0, 'd'], ['types', 'd', 't']]} />
      {/* (d) */}
      <div style={{position: 'absolute', left: DX, top: TY, width: 660, height: 450, borderRadius: 18, border: `2px solid ${C.line}`}} />
      <div style={{position: 'absolute', left: DX + 18, top: TY + 14, ...txt(26, 700, C.slate)}}>(d)</div>
      <div style={{position: 'absolute', left: DX + 80, top: TY + 6}}><Term t="x(xy)" s={52} /></div>
      <Svg>
        {/* two uses of x */}
        <Arrow2 at="2.08s" x1={DX + 95} y1={TY + 80} x2={DX + 210} y2={TY + 80} />
        <Arrow2 at="2.08s" d={5} x1={DX + 95} y1={TY + 80} x2={DX + 160} y2={TY + 80} bend={30} />
      </Svg>
      <Cap x={DX + 300} y={TY + 22} at="3.36s" s={24} c={C.dim}>x on y, and x on x y</Cap>
      {S.on('d') ? (
        <>
          <Svg>
            {swing < 1 ? <Path d={`M${A[0] + 36},${A[1]} L${bx - 40},${by}`} at="d" dur={12} c={C.lilac} w={6} len={420} /> : null}
            {swing > 0.6 ? <path d={loopD} fill="none" stroke={C.lilac} strokeWidth={6} strokeLinecap="round" opacity={(swing - 0.6) / 0.4} /> : null}
            <Town x={A[0]} y={A[1]} a="α" />
            {swing < 1 ? <Town x={bx} y={by} a="β" o={1 - swing} /> : null}
            {drive > 0 ? <circle cx={mx} cy={my} r={14} fill={C.amber} stroke={C.bg} strokeWidth={3} /> : null}
            {drive > 0 ? <text x={mx + 18} y={my - 14} fill={C.amber} fontFamily={MONO} fontSize={24} fontWeight={700}>y</text> : null}
          </Svg>
          <Illus x={DX + 500} y={TY + 330} at="d" />
          <div style={{position: 'absolute', left: DX + 400, top: 540}}>
            {S.on('9.36s') ? <Badge t={S.on('9.92s') ? 'x : α → α' : 'x : α → ?'} s={28} /> : <Cap x={0} y={0} at="d" s={26} c={C.dim}>type of x</Cap>}
          </div>
        </>
      ) : null}
      <Ans x={DX + 20} y={650} at="11.6s" s={26}>x : α → α, y : α, x(xy) : α</Ans>
      {/* (e) */}
      <div style={{position: 'absolute', left: EX, top: TY, width: 700, height: 450, borderRadius: 18, border: `2px solid ${C.line}`, opacity: S.on('e') ? 1 : 0.3}} />
      <div style={{position: 'absolute', left: EX + 18, top: TY + 14, ...txt(26, 700, C.slate), opacity: S.on('e') ? 1 : 0.3}}>(e)</div>
      <div style={{position: 'absolute', left: EX + 80, top: TY + 6, opacity: S.on('e') ? 1 : 0.3}}><Term t="x(yx)" s={52} /></div>
      {S.on('e') ? (
        <>
          <div style={{position: 'absolute', left: EX + 60, top: TY + 140, display: 'flex', alignItems: 'center', gap: 14}}>
            <span style={txt(28, 700, C.grey, true)}>x :</span>
            <Badge t="α" s={32} shape style={{boxShadow: slideQ > 0.9 ? `0 0 16px ${rgba(C.lilac, 0.8)}` : undefined}} />
            <span style={{...txt(32, 700, C.lilac, true)}}>→</span>
            <Badge t="β" s={32} shape />
          </div>
          {S.on('14.08s') ? (
            <div style={{position: 'absolute', left: EX + 60, top: TY + 230, display: 'flex', alignItems: 'center', gap: 14, opacity: S.lin('14.08s', 10)}}>
              <span style={txt(28, 700, C.grey, true)}>y :</span>
              <Badge t="(α → β)" s={32} />
              <span style={{...txt(32, 700, C.lilac, true)}}>→</span>
              <span style={{display: 'inline-block', transform: `translate(${lerp(0, -168, slideQ) * (S.on('18.64s') ? 0 : 1)}px, ${lerp(0, -90, slideQ) * (S.on('18.64s') ? 0 : 1)}px)`}}>
                <Badge t={S.on('18.64s') ? 'α' : '?'} s={32} kind={S.on('18.64s') ? 'ty' : 'u'} shape />
              </span>
            </div>
          ) : null}
          {slideQ > 0 && !S.on('18.64s') ? <Cap x={EX + 400} y={TY + 180} at="16.72s" s={24} c={C.lilac}>clipped to x's input</Cap> : null}
          <Cap x={EX + 60} y={TY + 310} at="15.2s" s={26} c={C.dim}>y takes x, and gives back what x can take</Cap>
        </>
      ) : null}
      <Ans x={EX + 20} y={650} at="21.56s" s={26}>x : α → β, y : (α → β) → α, x(yx) : β</Ans>
      {/* tally */}
      {S.on('22.4s') ? (
        <div style={{position: 'absolute', left: 100, top: 810, display: 'flex', gap: 22}}>
          {tally.map((m, i) => {
            const ok = m === '✓';
            const p = S.on('22.4s', i * 3) ? S.ease('22.4s', 8, i * 3) : 0;
            const thumb = !ok && S.on('30.56s') ? S.ease('30.56s', 12) : 0;
            return (
              <div key={i} style={{position: 'relative', width: 120, height: 80, opacity: p}}>
                <div style={{width: 120, height: 80, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${ok ? C.green : C.red}`, background: rgba(ok ? C.green : C.red, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, transform: `scale(${ok ? 0.7 + 0.3 * p : pulse})`}}>
                  <span style={txt(24, 700, C.text)}>({'abcde'[i]})</span><Mark ok={ok} s={32} />
                </div>
                {thumb > 0 ? (
                  <div style={{position: 'absolute', left: -4, top: -74, opacity: thumb, transform: `scale(${0.6 + 0.4 * thumb})`, transformOrigin: 'left center'}}>
                    <Arr c={C.red} s={30} a={<Arr copy c={C.red} s={22} a={<Lf t="…" s={18} c={C.red} />} b={<Lf t="?" s={18} c={C.red} />} />} b={<Lf t="?" s={24} c={C.red} />} />
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      ) : null}
      <Banner>The two that fail, fail for one reason: some variable's type would have to contain itself.</Banner>
    </>
  );
};

const Arrow2: React.FC<{at: string; d?: number; x1: number; y1: number; x2: number; y2: number; bend?: number}> = ({at, d = 0, x1, y1, x2, y2, bend = 60}) => {
  const S = useS();
  if (!S.on(at, d)) return null;
  const p = S.ease(at, 14, d);
  const L = 400;
  const [cx, cy] = qp(x1, y1, x2, y2, bend, 0.5);
  return <path d={`M${x1},${y1} Q${2 * cx - (x1 + x2) / 2},${2 * cy - (y1 + y2) / 2} ${x2},${y2}`} fill="none" stroke={C.amber} strokeWidth={4} strokeDasharray={`${L} ${L}`} strokeDashoffset={L * (1 - p)} />;
};
