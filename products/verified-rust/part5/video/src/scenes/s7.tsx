// Scenes for section 7: Spec and proof in traits; View
import React from 'react';
import {C, M, In, H, Svg, rgba, useS} from '../kit';
import {CodeCard, Mark, Padlock} from '../verus';
import {Illus} from '../fx';
import {At, Cap, Pill, tx, mn, lerp, clamp01, Ttl} from '../motifs';

/** A small checkbox: empty, ticked, crossed or "?". */
const Box: React.FC<{state: '' | 'ok' | 'bad' | 'q'}> = ({state}) => {
  const c = state === 'ok' ? C.green : state === 'bad' ? C.red : state === 'q' ? C.amber : C.dim;
  return (
    <svg width={34} height={34} style={{flex: 'none'}}>
      <rect x={2} y={2} width={30} height={30} rx={6} fill={rgba(c, 0.12)} stroke={c} strokeWidth={3} />
      {state === 'ok' ? <path d="M8,17 L15,24 L26,10" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" /> : null}
      {state === 'bad' ? <path d="M9,9 L25,25 M25,9 L9,25" fill="none" stroke={c} strokeWidth={4} strokeLinecap="round" /> : null}
      {state === 'q' ? <text x={17} y={26} textAnchor="middle" fill={c} fontFamily="Figtree" fontWeight={800} fontSize={24}>?</text> : null}
    </svg>
  );
};

// ---------------------------------------------------------------- F20 A trait that asks for a proof
const U = [2, 5, 9];
/** S7-1: the trait is a form with three fields; a post-office distance chart has to mirror across its diagonal. */
export const F20: React.FC = () => {
  const S = useS();
  const bad = S.on('31.8s');
  const zeroUpper = S.on('34.8s');
  const val = (r: number, c: number) => (zeroUpper && U[r] < U[c] ? 0 : Math.abs(U[r] - U[c]));
  const st = (k: number): '' | 'ok' | 'bad' | 'q' => {
    if (S.on('36.4s') && k === 0) return 'bad';
    if (S.on('37.1s') && k === 1) return 'bad';
    if (S.on('37.1s') && k === 2) return 'q';
    if (S.on('28.8s') && !S.on('s3')) return 'ok';
    if (S.on('s3') && !S.on('36.4s')) return 'ok';
    return '';
  };
  const pulse = S.on('40.1s') ? Math.sin(clamp01((S.f - S.at('40.1s')) / 20) * Math.PI) : 0;
  const field = (c: string, at: string, h: number, children: React.ReactNode, extra?: React.CSSProperties) => (
    <div style={{position: 'relative', height: h, borderRadius: 12, border: `3px solid ${c}`, background: S.on(at) ? rgba(c, 0.08) : 'transparent', padding: '10px 16px', boxSizing: 'border-box', marginBottom: 14, ...extra}}>
      <div style={{opacity: S.lin(at, 10)}}>{children}</div>
    </div>
  );
  const rows = [['17.0s', 'symmetric', 'forall |x: &Self, y| x.dist(y) == y.dist(x),'], ['18.0s', 'zero exactly for equal', 'forall |x: &Self, y| x.dist(y) == 0 <==> x == y,'], ['21.0s', 'triangle inequality', 'forall |x: &Self, y, z| x.dist(y) <= x.dist(z) + z.dist(y),']];
  const RX = 1060, RW = 720;
  const ux = (u: number) => RX + 40 + (u / 10) * (RW - 80);
  const cellIdx = (r: number, c: number) => r * 3 + c;
  const filled = (r: number, c: number) => S.on('25.1s', cellIdx(r, c) * 4);
  const mirror = S.ease('28.8s', 16) * (S.on('36.4s') ? 1 - S.lin('36.4s', 8) : 1);
  return (
    <>
      <H color={C.teal}>A trait that asks for a proof</H>
      <In at="6.3s" x={100} y={250} w={900}>
        <div style={{...tx(26, 800, C.dim), marginBottom: 10}}>trait Distance: three fields to fill</div>
        {field(M.sp, '9.0s', 104, <>
          <div style={mn(24, C.text, 600)}><span style={{color: M.sp, fontWeight: 700}}>spec</span> fn dist(&amp;self, other: &amp;Self) -&gt; nat;</div>
          {S.on('s2') ? <div style={{...mn(24, bad ? C.red : C.dim, 600), marginTop: 6}}>for P: {bad ? '(self.u - other.u) as nat' : 'vstd::math::abs(self.u - other.u)'}</div> : null}
        </>)}
        {field(M.ex, '11.7s', 100, <>
          <div style={mn(24, C.text, 600)}>fn distance(&amp;self, other: &amp;Self) -&gt; (d: u64)</div>
          <div style={mn(24, C.text, 600)}>    <span style={{color: M.pf, fontWeight: 700}}>ensures</span> d as nat == self.dist(other),</div>
        </>)}
        {field(M.pf, '14.2s', 290, <>
          <div style={mn(24, C.text, 600)}><span style={{color: M.pf, fontWeight: 700}}>proof</span> fn valid_distance_metric()  {S.on('27.5s') ? <span style={{color: C.gold, fontWeight: 700}}>{'{ }'}</span> : null}</div>
          {rows.map(([k, t, code], i) => S.on(k) ? (
            <div key={k} style={{display: 'flex', gap: 12, alignItems: 'flex-start', marginTop: 12, opacity: S.lin(k, 8)}}>
              <Box state={st(i)} />
              <div><div style={tx(24, 700, C.text)}>{t}</div><div style={mn(22, C.dim, 500)}>{code}</div></div>
            </div>
          ) : null)}
        </>, {boxShadow: pulse ? `0 0 ${40 * pulse}px ${rgba(C.teal, 0.8 * pulse)}` : undefined})}
      </In>
      {/* the road and three post offices */}
      {S.on('23.7s') ? (
        <div style={{opacity: S.lin('23.7s', 10)}}>
          <div style={{position: 'absolute', left: RX, top: 390, width: RW, height: 14, borderRadius: 7, background: '#4a505e'}} />
          {U.map((u, i) => (
            <div key={i} style={{position: 'absolute', left: ux(u) - 40, top: 290, width: 80, opacity: S.lin('23.7s', 8, i * 5)}}>
              <svg width={80} height={90}><path d="M10,40 L40,12 L70,40 Z" fill="#a85a4a" /><rect x={16} y={40} width={48} height={44} fill="#e9dcc4" /><rect x={34} y={58} width={14} height={26} fill="#5a4636" /></svg>
              <div style={{...mn(24, C.text, 700), textAlign: 'center', marginTop: 14}}>{'ABC'[i]}</div>
              <div style={{...mn(22, C.dim, 600), textAlign: 'center', width: 120, marginLeft: -20}}>u = {u}</div>
            </div>
          ))}
          <div style={{position: 'absolute', left: RX + RW - 160, top: 250, opacity: 1}}><Illus x={0} y={0} t="for example" /></div>
        </div>
      ) : null}
      {/* the distance chart */}
      {S.on('25.1s') ? (
        <div style={{position: 'absolute', left: 1180, top: 560, opacity: S.lin('25.1s', 8)}}>
          <div style={{position: 'absolute', left: 0, top: -48, ...tx(24, 700, C.dim), whiteSpace: 'nowrap'}}>dist(row, column)</div>
          {[0, 1, 2].map(i => <div key={'c' + i} style={{position: 'absolute', left: 80 + i * 130, top: 0, width: 120, textAlign: 'center', ...mn(26, C.dim, 700)}}>{'ABC'[i]}</div>)}
          {[0, 1, 2].map(i => <div key={'r' + i} style={{position: 'absolute', left: 20, top: 44 + i * 90, ...mn(26, C.dim, 700), lineHeight: '80px'}}>{'ABC'[i]}</div>)}
          {[0, 1, 2].map(r => [0, 1, 2].map(c => {
            const diag = r === c;
            const changed = zeroUpper && U[r] < U[c];
            const flash = S.on('37.1s') && changed ? Math.sin(clamp01((S.f - S.at('37.1s')) / 16) * Math.PI) : 0;
            return (
              <div key={`${r}${c}`} style={{position: 'absolute', left: 80 + c * 130, top: 44 + r * 90, width: 120, height: 80, borderRadius: 8, border: `2px solid ${diag && mirror > 0 ? C.gold : C.line}`, background: diag ? rgba(C.gold, 0.15 * mirror) : changed ? rgba(C.red, 0.15 + 0.4 * flash) : C.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(34, changed ? C.red : C.text, 700), opacity: filled(r, c) ? 1 : 0}}>{val(r, c)}</div>
            );
          }))}
          {mirror > 0 ? <svg width={500} height={340} style={{position: 'absolute', left: 0, top: 0}}><line x1={80} y1={44} x2={470} y2={314} stroke={C.gold} strokeWidth={4} strokeDasharray="10 8" opacity={mirror} /></svg> : null}
          {S.on('36.4s') ? <svg width={500} height={340} style={{position: 'absolute', left: 0, top: 0}}><line x1={80} y1={44} x2={250} y2={160} stroke={C.red} strokeWidth={4} strokeDasharray="10 8" /><line x1={300} y1={196} x2={470} y2={314} stroke={C.red} strokeWidth={4} strokeDasharray="10 8" /></svg> : null}
        </div>
      ) : null}
      <At at="28.8s" x={1060} y={900} out="s3"><div style={tx(26, 700, C.gold)}>the two halves mirror: the solver sees all three facts</div></At>
      <At at="40.1s" x={1060} y={900}><div style={tx(26, 700, C.teal)}>the trait demands a proof; every impl supplies one</div></At>
    </>
  );
};

// ---------------------------------------------------------------- F21 View
/** S7-2: the Stack's back room behind a dark counter screen; requests and receipts pass only through the hatch. */
export const F21: React.FC = () => {
  const S = useS();
  const scr = S.ease('11.3s', 22);
  const RX = 100, RY = 250, RW = 820, RH = 330;
  const form = (k: string, d: number) => {
    if (!S.on(k, d)) return null;
    const p = S.ease(k, 24, d);
    return {x: lerp(200, 460, p), y: lerp(860, RY + RH - 40, p), o: 1 - clamp01((p - 0.8) / 0.2)};
  };
  const f7 = form('s2', 0), f9 = form('s2', 26);
  const glassPulse = S.on('28.5s') ? Math.sin(clamp01((S.f - S.at('28.5s')) / 20) * Math.PI) : 0;
  return (
    <>
      <H color={C.violet}>View</H>
      {/* back room */}
      <div style={{position: 'absolute', left: RX, top: RY, width: RW, height: RH, borderRadius: 16, background: '#262019', border: '3px solid #5a4a3a'}} />
      <div style={{position: 'absolute', left: RX + 20, top: RY + 14, ...tx(24, 700, '#b8a68e')}}>Stack: the back room</div>
      <At at="7.6s" x={RX + 40} y={RY + 70}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
          <div style={{position: 'relative', width: 44, height: 54}}><Padlock x={0} y={0} s={44} c={C.slate} /></div>
          <div style={{padding: '10px 18px', borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), ...mn(28, C.text, 700)}}>data: Vec&lt;u64&gt;</div>
          <div style={tx(24, 600, C.dim)}>private</div>
        </div>
      </At>
      <At at="9.4s" x={RX + 40} y={RY + 180}>
        <div style={{padding: '10px 18px', borderRadius: 10, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.12), ...mn(28, C.violet, 700)}}>s@ : Seq&lt;u64&gt;</div>
      </At>
      {/* the counter screen: plain dark opacity, with a hatch at its foot */}
      {S.on('11.3s') ? (
        <div style={{position: 'absolute', left: RX, top: RY + RH * (1 - scr), width: RW, height: RH * scr, overflow: 'hidden', borderRadius: 16, background: '#0c0d11', border: `3px solid ${glassPulse ? C.gold : '#3a404d'}`, boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 0, width: RW, top: 110, textAlign: 'center', ...tx(40, 800, '#4a505e'), letterSpacing: 6}}>CLOSED</div>
        </div>
      ) : null}
      {S.on('11.3s') ? <div style={{position: 'absolute', left: RX + RW / 2 - 110, top: RY + RH - 56, width: 220, height: 56, borderRadius: '12px 12px 0 0', background: '#3a2e24', border: '3px solid #8a7158', borderBottom: 'none', opacity: S.lin('11.3s', 10, 16), boxSizing: 'border-box'}}><div style={{...tx(24, 700, '#d9c8a8'), textAlign: 'center', marginTop: 12}}>hatch</div></div> : null}
      <div style={{position: 'absolute', left: RX - 20, top: RY + RH, width: RW + 40, height: 22, background: '#6b5640', borderRadius: 6}} />
      <At at="7.6s" x={100} y={985}><Illus x={0} y={0} /></At>
      {/* the request forms in a rack */}
      <CodeCard at="s1" x={1000} y={250} w={820} s={22} title={<Ttl>push (request form)</Ttl>} lines={[
        'pub fn push(&mut self, val: u64)',
        '    ensures final(self)@ == old(self)@.push(val),',
      ]} hl={[{at: '18.6s', a: 1, b: 2, until: '21.8s'}]} border={S.on('18.6s') && !S.on('21.8s') ? C.gold : C.line} />
      <CodeCard at="s1" d={6} x={1000} y={430} w={820} s={22} title={<Ttl>is_empty (request form)</Ttl>} lines={[
        'pub fn is_empty(&self) -> (result: bool)',
        '    ensures result <==> self@.len() == 0,',
      ]} hl={[{at: '21.8s', a: 1, b: 2, until: 's2'}]} border={S.on('21.8s') && !S.on('s2') ? C.gold : C.line} />
      {/* the client on the public side */}
      <At at="s2" x={140} y={830}><Pill c={C.blue} s={30}>client</Pill></At>
      {[f7, f9].map((f, i) => f && f.o > 0 ? <div key={i} style={{position: 'absolute', left: f.x, top: f.y, opacity: f.o, padding: '6px 14px', background: '#f3efe6', borderRadius: 6, ...mn(24, '#16181d', 700), transform: 'rotate(-4deg)'}}>push {i ? 9 : 7}</div> : null)}
      <In at="25.5s" x={400} y={680} from="down"><div style={{display: 'flex', alignItems: 'center', gap: 12}}><div style={{padding: '8px 16px', background: '#f3efe6', borderRadius: 6, ...mn(26, '#16181d', 700)}}>s@ == seq![7, 9]</div></div></In>
      <Mark x={720} y={678} s={46} at="25.5s" />
      <In at="26.8s" x={400} y={760} from="down"><div style={{padding: '8px 16px', background: '#f3efe6', borderRadius: 6, ...mn(26, '#16181d', 700)}}>!is_empty()</div></In>
      <Mark x={720} y={758} s={46} at="26.8s" />
      <At at="28.5s" x={400} y={850} out="s3"><div style={tx(26, 700, C.gold)}>only forms and receipts: never behind the glass</div></At>
      {/* standard views */}
      {[['31.9s', 'Vec<T>', 'Seq<T>'], ['33.4s', 'HashMap<K, V>', 'Map<K, V>'], ['35.0s', 'HashSet<K>', 'Set<K>']].map(([k, a, b], i) => (
        <In key={k} at={k} x={1000} y={620 + i * 58} w={820} from="left">
          <div style={{display: 'flex', gap: 20, alignItems: 'center', ...mn(28, C.text, 600)}}><span style={{width: 260, color: C.blue}}>{a}</span><span style={{color: C.dim}}>→</span><span style={{color: C.violet}}>{b}</span></div>
        </In>
      ))}
      <In at="36.8s" x={1000} y={810} w={820}>
        <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
          <div style={{width: 120, height: 70, borderRadius: 8, border: '3px solid #8a7158', background: rgba('#9fd3ff', 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(22, C.text, 600)}}>data@</div>
          <div style={tx(26, 700, C.text)}>open: callers see through</div>
        </div>
        <div style={{...tx(24, 600, C.dim), marginTop: 14}}><span style={mn(24, C.gold, 700)}>DeepView</span> applies views to nested elements</div>
      </In>
    </>
  );
};
