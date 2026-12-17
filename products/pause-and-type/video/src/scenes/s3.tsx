// Scenes for section 3: Annotate it, or show you can't
import React from 'react';
import {C, MONO, Svg, Ring, rgba, useS} from '../kit';
import {At, PTag, QCard, QStrip, Legend, Ans, Banner, Term, Cap, Badge, Verdict, Mark, txt, lerp, mo, mixc} from '../motifs';

const TA = 'λxy. x(λz. y)y', TB = 'λxy. x(λz. x)y', DIFF = 11;
export const P3Strip = () => (
  <QStrip><span>Annotate every bound variable, or show you can't:</span>{mo(`(a) ${TA}`, C.text)}{mo(`(b) ${TB}`, C.text)}</QStrip>
);

// ---------------------------------------------------------------- F09 Q: annotate it, or show you can't
export const F09: React.FC = () => {
  const S = useS();
  const X = 200, YA = 380, YB = 560, s = 60, cw = s * 0.6;
  const over = S.on('2.56s') ? S.ease('2.56s', 16) : 0;
  const sep = S.on('3.76s') ? S.ease('3.76s', 18) : 0;
  const bx = lerp(1500, X, over), by = lerp(YA, YB, sep);
  const merged = over > 0.95 && sep < 0.05;
  const sheet = (x: number, y: number, o: number, tint: boolean) => (
    <div style={{position: 'absolute', left: x - 24, top: y - 14, width: TA.length * cw + 48, height: s * 1.3 + 28, borderRadius: 14, background: tint ? 'rgba(235,231,224,0.06)' : 'transparent', border: `2px ${tint ? 'dashed' : 'solid'} ${rgba(C.slate, 0.5)}`, opacity: o}} />
  );
  const slots = (y: number) => (
    <div style={{position: 'absolute', left: X, top: y + 96, display: 'flex', gap: 30, opacity: S.lin('7.12s', 10)}}>
      {['λx', 'λy', 'λz'].map(b => (
        <span key={b} style={{display: 'flex', alignItems: 'center', gap: 8}}>
          <span style={txt(26, 700, C.blue, true)}>{b} :</span>
          <span style={{width: 70, height: 34, borderRadius: 8, border: `2.5px dashed ${C.lilac}`, display: 'inline-block'}} />
        </span>
      ))}
    </div>
  );
  const opts = (y: number) => (
    <div style={{position: 'absolute', left: 1050, top: y + 18, display: 'flex', gap: 16, opacity: 0.6 * S.lin('11.76s', 10)}}>
      <span style={{...txt(26, 700, C.lilac), padding: '4px 14px', borderRadius: 8, border: `2px solid ${rgba(C.lilac, 0.6)}`}}>annotation</span>
      <span style={{padding: '2px 12px', borderRadius: 8, border: `2px solid ${rgba(C.red, 0.6)}`}}><Mark ok={false} s={30} /></span>
    </div>
  );
  return (
    <>
      <PTag k={3} title="Annotate it, or show you can't" />
      <QCard y={200} h={640}>
        <div style={{position: 'absolute', left: 40, top: 24, width: 1360, whiteSpace: 'normal', ...txt(30, 600, C.text)}}>
          Add a type to every bound variable so that the term has a type, or show that no choice works.
        </div>
      </QCard>
      <At x={0} y={0} at="1.6s" dy={10}>
        {sheet(X, YA, 1, false)}
        <div style={{position: 'absolute', left: X - 70, top: YA + 14, ...txt(28, 700, C.slate)}}>(a)</div>
        <div style={{position: 'absolute', left: X, top: YA}}>
          <Term t={TA} s={s} paint={i => i === DIFF ? (S.on('2.56s') ? {color: C.amber, transform: `translateX(${merged ? -9 : 0}px)`} : undefined) : undefined} />
        </div>
      </At>
      {over > 0 ? (
        <>
          {sheet(bx, by, 1, true)}
          {sep > 0.5 ? <div style={{position: 'absolute', left: X - 70, top: YB + 14, ...txt(28, 700, C.slate), opacity: sep}}>(b)</div> : null}
          <div style={{position: 'absolute', left: bx, top: by}}>
            <Term t={TB} s={s} paint={i => i === DIFF ? {color: C.amber, transform: `translateX(${merged ? 9 : 0}px)`} : {opacity: merged ? 0 : 1}} />
          </div>
          {sep > 0.9 ? [YA, YB].map(y => <div key={y} style={{position: 'absolute', left: X + DIFF * cw + 2, top: y + s * 1.3 - 2, width: cw - 4, height: 5, borderRadius: 3, background: C.amber, opacity: S.lin('3.76s', 8, 16)}} />) : null}
        </>
      ) : null}
      {S.on('7.12s') ? <>{slots(YA)}{slots(YB)}</> : null}
      {S.on('11.76s') ? <>{opts(YA)}{opts(YB)}</> : null}
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F10 W: one letter makes the difference
/** A type label lettered on like a place name: outline strokes draw, then the fill comes in. */
const Letter: React.FC<{x: number; y: number; t: string; at: string; s?: number; c?: string; drop?: number; path?: string; id?: string}> = ({x, y, t, at, s = 30, c = C.lilac, drop = 0, path, id}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.lin(at, 18);
  const fill = S.lin(at, 8, 12);
  const props = {fill: c, fillOpacity: fill * (1 - drop), stroke: c, strokeWidth: 1.4, strokeDasharray: 300, strokeDashoffset: 300 * (1 - p), strokeOpacity: 1 - drop, fontFamily: MONO, fontWeight: 700, fontSize: s} as const;
  if (path && id) {
    return (
      <g transform={`translate(0,${drop * 40})`}>
        <defs><path id={id} d={path} /></defs>
        <text {...props}><textPath href={`#${id}`} startOffset="50%" textAnchor="middle">{t}</textPath></text>
      </g>
    );
  }
  return <text x={x} y={y + drop * 40} textAnchor="middle" {...props}>{t}</text>;
};
export const F10: React.FC = () => {
  const S = useS();
  const X = 160, YA = 400, YB = 690, s = 48, cw = s * 0.6;
  const cx = (c: number) => X + c * cw + cw / 2;
  const drop = S.on('ans') ? S.ease('ans', 16) : 0;
  const swap = S.on('28.08s') ? S.ease('28.08s', 30) : 0;
  const sw = Math.sin(swap * Math.PI);
  const snap = S.on('25.76s') ? S.ease('25.76s', 8) : 0;
  const box = (y: number, at: string, c: string) => S.on(at) ? <div style={{position: 'absolute', left: X - 20, top: y - 12, width: TA.length * cw + 40, height: s * 1.3 + 24, borderRadius: 14, border: `3px solid ${c}`, opacity: S.lin(at, 10)}} /> : null;
  const PX = 1080, PY = 300, ps = 34, pcw = ps * 0.6;
  return (
    <>
      <P3Strip />
      <Legend glow={[['appl', 'x', 'ans'], ['types', '4.8s', 'x']]} />
      <div style={{position: 'absolute', left: X - 80, top: YA + 10, ...txt(28, 700, C.slate)}}>(a)</div>
      <div style={{position: 'absolute', left: X, top: YA}}><Term t={TA} s={s} paint={i => i === DIFF ? C.amber : undefined} /></div>
      <Svg>
        <Letter x={cx(11)} y={YA - 12} t="β" at="4.8s" drop={drop} />
        <Letter x={cx(8)} y={YA - 12} t="γ" at="6.0s" drop={drop} />
        <Letter x={0} y={0} t="γ → β" at="7.04s" s={26} drop={drop} id="arcA" path={`M${cx(6) - 20},${YA - 44} Q${cx(9)},${YA - 92} ${cx(12) + 30},${YA - 44}`} />
        <Letter x={0} y={0} t="(γ → β) → β → δ" at="10.96s" s={26} drop={drop} id="arcX" path={`M${cx(1) - 40},${YA - 100} Q${cx(4)},${YA - 128} ${cx(9) + 60},${YA - 110}`} />
        {S.on('10.96s') ? <line x1={cx(1)} y1={YA - 6} x2={cx(1)} y2={YA - 92} stroke={rgba(C.lilac, 0.5 * (1 - drop))} strokeWidth={2} strokeDasharray="4 5" /> : null}
      </Svg>
      <Ans x={X - 20} y={500} at="14.24s" s={30}>
        <div>
          <div>λx : (γ → β) → β → δ. λy : β. x(λz : γ. y)y</div>
          <div style={{color: C.lilac, marginTop: 4}}>: ((γ → β) → β → δ) → β → δ</div>
        </div>
      </Ans>
      {/* (b) */}
      {S.on('b') ? (
        <>
          <div style={{position: 'absolute', left: X - 80, top: YB + 10, ...txt(28, 700, C.slate), opacity: S.lin('b', 10)}}>(b)</div>
          <div style={{position: 'absolute', left: X, top: YB, opacity: S.lin('b', 10)}}>
            <Term t={TB} s={s} paint={i => i === DIFF ? {color: C.amber, textShadow: S.on('17.92s') ? `0 0 14px ${C.amber}` : undefined} : i === 5 && S.on('19.44s') ? {color: C.amber, textShadow: `0 0 14px ${C.amber}`} : undefined} />
          </div>
        </>
      ) : null}
      {S.on('snap') ? (
        <>
          <div style={{position: 'absolute', left: cx(5) - 40, top: YB + 74, opacity: S.lin('snap', 10), transform: `translateX(${snap > 0 && snap < 1 ? Math.sin(snap * 20) * 6 : 0}px)`}}>
            <Badge t="σ" s={30} kind={snap > 0.5 ? 'x' : 'u'} />
          </div>
          <div style={{position: 'absolute', left: cx(5) + 30, top: YB + 80, opacity: S.lin('snap', 10), ...txt(26, 600, C.dim)}}>x's type, applied to {mo('λz : γ. x', C.text)}</div>
        </>
      ) : null}
      {S.on('22.4s') ? (
        <div style={{position: 'absolute', left: cx(5) - 40, top: YB + 136, opacity: S.lin('22.4s', 10), display: 'flex', alignItems: 'center', gap: 6}}>
          <span style={txt(30, 700, mixc(C.lilac, C.red, snap), true)}>σ ≡ (γ → </span>
          <span style={{...txt(30, 700, mixc(C.lilac, C.red, snap), true), padding: '0 6px', borderRadius: 8, border: `2.5px solid ${mixc(C.lilac, C.red, snap)}`}}>σ</span>
          <span style={txt(30, 700, mixc(C.lilac, C.red, snap), true)}>) → …</span>
          <span style={{...txt(26, 600, C.dim), marginLeft: 16}}>{mo('σ', C.dim)} would contain itself</span>
        </div>
      ) : null}
      <Verdict x={X + TA.length * cw + 40} y={YB + 8} at="25.76s" ok={false} t="no annotation works" />
      {/* swapping one letter */}
      {S.on('28.08s') ? (
        <div style={{opacity: S.lin('28.08s', 8)}}>
          {[0, 1].map(r => (
            <div key={r} style={{position: 'absolute', left: PX, top: PY + r * 60}}>
              <Term t={r === 0 ? TA : TB} s={ps} paint={i => i === DIFF ? {opacity: 0} : undefined} />
            </div>
          ))}
          <div style={{position: 'absolute', left: PX + DIFF * pcw, top: PY + 60 * sw, ...txt(ps, 700, C.amber, true), width: pcw, textAlign: 'center', lineHeight: `${ps * 1.3}px`}}>y</div>
          <div style={{position: 'absolute', left: PX + DIFF * pcw, top: PY + 60 - 60 * sw, ...txt(ps, 700, C.amber, true), width: pcw, textAlign: 'center', lineHeight: `${ps * 1.3}px`}}>x</div>
          <div style={{position: 'absolute', left: PX + TA.length * pcw + 20, top: PY + 4, opacity: S.on('29.6s') ? 1 : 0}}><Mark ok s={34} /></div>
          <div style={{position: 'absolute', left: PX + TA.length * pcw + 20, top: PY + 64, opacity: S.on('31.44s') ? 1 : 0}}><Mark ok={false} s={34} /></div>
        </div>
      ) : null}
      {box(YA, '29.6s', C.green)}
      {box(YB, '31.44s', C.red)}
      <Banner>Swapping one letter turns a legal term into one with no type at all.</Banner>
    </>
  );
};
