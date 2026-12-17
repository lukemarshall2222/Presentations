// Shared, boxed and structs: slides 5-1, 5-2, 5-3, 6-1, 6-2.
import React from 'react';
import {wave} from '@remotion/effects/wave';
import {flannel} from '@remotion/effects/flannel';
import {C, FONT, MONO, rgba, useS, In, T, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Head, Cap, mix, clamp01, bell} from '../base';
import {Ledger} from '../motifs';

const Seven: React.FC<{x: number; y: number; v?: string; c?: string}> = ({x, y, v = '7', c = C.text}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 130, height: 130, boxSizing: 'border-box', borderRadius: 16, background: C.panel2, border: `3px solid ${rgba('#e6c07b', 0.85)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 64, fontWeight: 700, color: c, boxShadow: '0 12px 28px rgba(0,0,0,0.45)'}}>{v}</div>
);
/** A glass display case around a 220×220 well; lift 0..1 raises and fades the glass. */
const Case: React.FC<{x: number; y: number; lift?: number; plate?: string; children?: React.ReactNode; s?: number}> = ({x, y, lift = 0, plate, children, s = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 260, height: 330, transform: `scale(${s})`, transformOrigin: '0 0'}}>
    <div style={{position: 'absolute', left: 0, top: 270, width: 260, height: 40, borderRadius: 6, background: 'linear-gradient(180deg, #5b4636, #3f3026)'}} />
    {plate ? <div style={{position: 'absolute', left: 30, top: 280, width: 200, textAlign: 'center', fontFamily: FONT, fontSize: 15, fontWeight: 700, color: '#e9dfc4'}}>{plate}</div> : null}
    <div style={{position: 'absolute', left: 65, top: 120}}>{children}</div>
    <div style={{position: 'absolute', left: 10, top: 40 - lift * 260, width: 240, height: 230, boxSizing: 'border-box', border: `3px solid ${rgba('#cfe6ff', 0.75)}`, borderBottom: 'none', borderRadius: '10px 10px 0 0', background: `linear-gradient(135deg, ${rgba('#cfe6ff', 0.16)}, ${rgba('#cfe6ff', 0.04)} 40%, ${rgba('#cfe6ff', 0.12)})`, opacity: 1 - lift}}>
      <div style={{position: 'absolute', left: 20, top: 14, width: 10, height: 150, borderRadius: 5, background: rgba('#ffffff', 0.25), transform: 'skewX(-12deg)'}} />
    </div>
  </div>
);

// ---------------------------------------------------------------- 5-1 · packaging comes off
export const S0201: React.FC = () => {
  const S = useS();
  const g = S.ease('gone', 26);
  const flap = S.ease('gone', 22, 6);
  return (
    <>
      <Head at="two">Shared references and boxes</Head>
      <In at="two" x={150} y={250} from="up"><div /></In>
      {S.on('two') ? (
        <div style={{opacity: S.lin('two', 12)}}>
          <div style={{position: 'absolute', left: 160, top: 230, width: 300, textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: '#e6c07b', opacity: 1 - g}}>&amp;u32</div>
          <Case x={180} y={300} lift={g} plate={g < 0.5 ? "look, don't touch" : undefined}><Seven x={0} y={0} /></Case>
          <div style={{position: 'absolute', left: 700, top: 230, width: 300, textAlign: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: '#e6c07b', opacity: 1 - g}}>Box&lt;u32&gt;</div>
          {/* the moving box: walls fold flat, flaps fall away */}
          <div style={{position: 'absolute', left: 740, top: 380 + 150 * flap, width: 220, height: 190 * (1 - flap), background: 'linear-gradient(180deg, #b98a55, #9a6f42)', border: '3px solid #6f4f2c', borderRadius: 6, opacity: 1 - 0.8 * flap, boxSizing: 'border-box'}}>
            <div style={{position: 'absolute', left: 60, top: 70 * (1 - flap), width: 100, height: 18, background: rgba('#e9dfc4', 0.7)}} />
          </div>
          <div style={{position: 'absolute', left: 740, top: 352, width: 110, height: 34, background: '#a47a4b', border: '3px solid #6f4f2c', transformOrigin: '0 100%', transform: `rotate(${-30 - 90 * flap}deg) translateY(${flap * 80}px)`, opacity: 1 - flap}} />
          <div style={{position: 'absolute', left: 850, top: 352, width: 110, height: 34, background: '#a47a4b', border: '3px solid #6f4f2c', transformOrigin: '100% 100%', transform: `rotate(${30 + 90 * flap}deg) translateY(${flap * 80}px)`, opacity: 1 - flap}} />
          <div style={{position: 'absolute', left: 785, top: 420 + 0 * flap, opacity: flap}}><Seven x={0} y={0} /></div>
          {g > 0 ? <>
            <div style={{position: 'absolute', left: 160, top: 640, width: 300, textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.violet, opacity: g}}>u32</div>
            <div style={{position: 'absolute', left: 700, top: 640, width: 300, textAlign: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.violet, opacity: g}}>u32</div>
          </> : null}
        </div>
      ) : null}
      <In at="why" x={150} y={760} w={1250} from="up">
        <T s={30} w={600}><span style={{fontFamily: MONO, color: '#e6c07b'}}>&amp;T</span>  nobody can change it while you look, so a copy is as good</T>
      </In>
      <In at="why" d={70} x={150} y={815} w={1250} from="up">
        <T s={30} w={600}><span style={{fontFamily: MONO, color: '#e6c07b'}}>Box&lt;T&gt;</span>  the only owner, so the contents are all there is</T>
      </In>
      <Ledger stage={4} at="ledger" />
    </>
  );
};

// ---------------------------------------------------------------- 5-2 · the exception (wave)
export const S0202: React.FC = () => {
  const S = useS();
  const w = S.on('cell', 20) ? clamp01((S.f - S.at('cell', 20)) / 18) * (1 - S.lin('alts', 20)) : 0;
  const changed = S.on('cell', 46);
  return (
    <>
      <Head at="cell">Interior mutability</Head>
      <In at="cell" x={160} y={230} w={520} from="fade"><T s={40} w={700} c="#e6c07b" center style={{fontFamily: MONO}}>Cell&lt;u32&gt;</T></In>
      {S.on('cell') ? (
        <div style={{opacity: S.lin('cell', 12)}}>
          <Case x={290} y={300}>
            <Fx x={-10} y={-10} w={150} h={150} effects={w > 0 ? [wave({amplitude: 7 * w, wavelength: 40, phase: S.f / 4, direction: 'horizontal'})] : []}>
              <div style={{position: 'absolute', left: 10, top: 10}}><Seven x={0} y={0} v={changed ? '8' : '7'} c={changed ? C.red : C.text} /></div>
            </Fx>
          </Case>
          <svg width={300} height={120} style={{position: 'absolute', left: 30, top: 380, overflow: 'visible'}}>
            <path d="M20,60 L230,60" stroke={C.teal} strokeWidth={5} />
            <polygon points="250,60 226,48 226,72" fill={C.teal} />
          </svg>
          <div style={{position: 'absolute', left: 30, top: 340, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.teal}}>&amp; held</div>
          <div style={{position: 'absolute', left: 160, top: 650, width: 520, textAlign: 'center', fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.red, opacity: S.lin('cell', 12, 46)}}>changed behind a shared reference</div>
          <div style={{position: 'absolute', left: 160, top: 694, width: 520, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, opacity: S.lin('cell', 12, 70)}}>std's Cell: no specification</div>
        </div>
      ) : null}
      {(['PredCell', 'PCell'] as const).map((n, i) => {
        if (!S.on('alts', i * 40)) return null;
        const o = S.sp('alts', i * 40);
        const x = 780 + i * 340;
        return (
          <div key={n} style={{position: 'absolute', left: x, top: 330, opacity: Math.min(1, o * 1.5), transform: `translateY(${(1 - o) * 30}px)`}}>
            <div style={{width: 280, textAlign: 'center', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.violet, marginBottom: 8}}>{n}</div>
            <div style={{position: 'relative', width: 280, height: 240}}>
              <Case x={10} y={-30} s={0.95}>
                {i === 0 ? (
                  <div style={{width: 130, height: 130, boxSizing: 'border-box', borderRadius: 10, background: '#efe8d4', border: '3px solid #b59b62', padding: 10, color: '#2b2d33', fontFamily: MONO, fontSize: 22, fontWeight: 700, lineHeight: 1.3}}>rule<br /><span style={{fontSize: 30}}>P(v)</span></div>
                ) : (
                  <svg width={130} height={130}><circle cx={44} cy={60} r={26} fill="none" stroke="#f4f4f8" strokeWidth={9} /><rect x={66} y={54} width={58} height={13} rx={4} fill="#f4f4f8" /><rect x={100} y={66} width={10} height={20} fill="#f4f4f8" /><rect x={114} y={66} width={10} height={14} fill="#f4f4f8" /></svg>
                )}
              </Case>
            </div>
            <div style={{width: 280, textAlign: 'center', fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 80}}>{i === 0 ? 'contents described by a predicate' : 'read and written through a ghost permission'}</div>
          </div>
        );
      })}
      <Ledger stage={4} />
    </>
  );
};

// ---------------------------------------------------------------- 5-3 · pause
export const S0203: React.FC = () => {
  const S = useS();
  const a = S.ease('a', 20);
  const items = ['&u32', 'Box<u32>', '&mut u32'];
  return (
    <>
      <In at="q" x={100} y={140} w={1320} from="fade"><T s={42} w={800}>Which one reaches the logic as something other than a plain <span style={{fontFamily: MONO, color: '#e6c07b'}}>u32</span>?</T></In>
      {items.map((it, i) => {
        const flat = i < 2 ? a : 0;
        const mutHi = i === 2 ? a : 0;
        return (
          <In key={it} at="q" d={10 + i * 8} x={150 + i * 420} y={420} from="up">
            <div style={{width: 340, height: 180, boxSizing: 'border-box', borderRadius: 18, background: 'linear-gradient(180deg, #4a5160, #323844)', boxShadow: `0 ${16 * (1 - flat)}px 0 #20242c, 0 ${30 * (1 - flat)}px 40px rgba(0,0,0,${0.5 * (1 - flat)})`, transform: `translateY(${flat * 16}px) scaleY(${1 - 0.35 * flat})`, border: `4px solid ${mutHi ? rgba(C.red, mutHi) : 'transparent'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 44, fontWeight: 700, color: '#e6c07b'}}>
              {flat > 0.6 ? <span style={{color: C.violet}}>u32</span> : it}
            </div>
          </In>
        );
      })}
      <Cap at="a" d={50} y={720} w={1320} s={32} c={C.text}>a mutable borrow can't disappear: someone is waiting to see what you write</Cap>
      <Ring x={1680} y={800} />
      <Ledger stage={4} />
    </>
  );
};

// ---------------------------------------------------------------- 6-1 · forms and dials
const Form: React.FC<{x: number; y: number; title: string; fields: [string, string, React.ReactNode?][]; at: string; fillAt?: string; w?: number}> = ({x, y, title, fields, at, fillAt, w = 400}) => {
  const S = useS();
  return (
    <In at={at} x={x} y={y} w={w} from="up">
      <div style={{boxSizing: 'border-box', width: w, borderRadius: 10, background: '#ece6d6', border: '3px solid #c9bfa6', boxShadow: '0 18px 40px rgba(0,0,0,0.5)', padding: '18px 22px', color: '#2b2d33'}}>
        <div style={{fontFamily: MONO, fontSize: 28, fontWeight: 800, color: '#7a2f2f', borderBottom: '2px solid #c9bfa6', paddingBottom: 8}}>{title}</div>
        {fields.map(([n, ty, v], i) => (
          <div key={n} style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 16}}>
            <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, width: 40}}>{n}</div>
            <div style={{flex: 1, height: 64, boxSizing: 'border-box', border: '2px solid #8a8f99', borderRadius: 6, background: '#f8f4ea', display: 'flex', alignItems: 'center', paddingLeft: 14, fontFamily: MONO, fontSize: 32, fontWeight: 700}}>
              {fillAt && S.on(fillAt, 10 + i * 12) ? <span style={{opacity: S.lin(fillAt, 8, 10 + i * 12)}}>{v}</span> : null}
            </div>
            <div style={{fontFamily: MONO, fontSize: 22, color: '#6b6f78', width: 70}}>{ty}</div>
          </div>
        ))}
      </div>
    </In>
  );
};
export const S0204: React.FC = () => {
  const S = useS();
  const click = S.ease('opt', 10, 24);
  const ang = mix(-40, 40, click);
  const open = S.ease('opt', 16, 34);
  return (
    <>
      <Head at="point">Structs and enums</Head>
      <Illus x={100} y={190} t="for example" at="point" />
      <Form x={100} y={250} title="struct Point" fields={[['x', 'i32', '3'], ['y', 'i32', '4']]} at="point" fillAt="point" />
      <In at="point" d={30} x={100} y={520} w={400} from="fade"><T s={26} w={700} c={C.violet} center>a record</T></In>
      <In at="opt" x={600} y={250} w={460} from="up">
        <div style={{position: 'relative', width: 460, height: 320}}>
          <div style={{position: 'absolute', left: 0, top: 0, fontFamily: MONO, fontSize: 30, fontWeight: 800, color: '#e6c07b'}}>Option&lt;T&gt;</div>
          <svg width={260} height={240} style={{position: 'absolute', left: 0, top: 60}}>
            <circle cx={130} cy={130} r={96} fill="#2c313b" stroke="#8a8f99" strokeWidth={5} />
            <circle cx={130} cy={130} r={12} fill="#e6c07b" />
            <line x1={130} y1={130} x2={130 + 78 * Math.sin(ang * Math.PI / 180)} y2={130 - 78 * Math.cos(ang * Math.PI / 180)} stroke="#e6c07b" strokeWidth={9} strokeLinecap="round" />
            {[-40, 40].map((a, i) => <circle key={i} cx={130 + 100 * Math.sin(a * Math.PI / 180)} cy={130 - 100 * Math.cos(a * Math.PI / 180)} r={7} fill={C.dim} />)}
          </svg>
          <div style={{position: 'absolute', left: 6, top: 64, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: click < 0.5 ? C.text : C.dim}}>None</div>
          <div style={{position: 'absolute', left: 196, top: 64, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: click >= 0.5 ? C.text : C.dim}}>Some</div>
          <div style={{position: 'absolute', left: 290, top: 150, width: 150 * open, height: 110, overflow: 'hidden', boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${rgba('#e6c07b', 0.8)}`, background: C.panel2, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text, opacity: open}}>T</div>
        </div>
      </In>
      <In at="opt" d={30} x={600} y={590} w={460} from="fade"><T s={26} w={700} c={C.violet}>a sum type</T></In>
      <Form x={1080} y={250} title="struct S" w={360} fields={[['r', '&u32', '7']]} at="s" fillAt="s" />
      <In at="s" d={30} x={1080} y={430} w={360} from="fade"><T s={24} w={600} c={C.dim}>holds a plain <span style={{fontFamily: MONO, color: C.violet}}>u32</span>, no arrow</T></In>
      <Ledger stage={5} at="s" />
    </>
  );
};

// ---------------------------------------------------------------- 6-2 · covered fields (flannel)
export const S0205: React.FC = () => {
  const S = useS();
  const drape = S.ease('hidden', 30, 20);
  return (
    <>
      <Head at="hidden">Fields you can't see</Head>
      <Illus x={260} y={210} t="for example" at="hidden" />
      <In at="hidden" x={260} y={260} w={640} from="up">
        <div style={{position: 'relative', boxSizing: 'border-box', width: 640, borderRadius: 10, background: '#ece6d6', border: '3px solid #c9bfa6', boxShadow: '0 18px 40px rgba(0,0,0,0.5)', padding: '20px 26px', color: '#2b2d33'}}>
          <div style={{fontFamily: MONO, fontSize: 30, fontWeight: 800, color: '#7a2f2f', borderBottom: '2px solid #c9bfa6', paddingBottom: 8}}>pub struct Store</div>
          {['items', 'count', 'cache'].map(f => (
            <div key={f} style={{display: 'flex', alignItems: 'center', gap: 16, marginTop: 18}}>
              <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, width: 100}}>{f}</div>
              <div style={{flex: 1, height: 60, border: '2px solid #8a8f99', borderRadius: 6, background: '#f8f4ea'}} />
              <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 700, color: '#8a3b3b'}}>private</div>
            </div>
          ))}
          <div style={{height: 10}} />
        </div>
      </In>
      {drape > 0 ? (
        <Fx x={268} y={330} w={624} h={290} effects={[flannel({amount: 1, size: 90, softness: 0.25, baseColor: '#7c3a45', stripeColor: '#1e1420'})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 624, height: 290 * drape, background: '#c88', borderRadius: '0 0 10px 10px', boxShadow: '0 10px 20px rgba(0,0,0,0.4)'}} />
        </Fx>
      ) : null}
      <In at="hidden" d={60} x={260} y={660} w={640} from="fade"><T s={28} w={700} c={C.violet} center>an opaque type, here</T></In>
      {S.on('tag') ? (
        <div style={{position: 'absolute', left: 930, top: 400, opacity: S.lin('tag', 10), transform: `rotate(${6 * (1 - S.sp('tag'))}deg)`}}>
          <svg width={200} height={110}>
            <line x1={0} y1={30} x2={40} y2={40} stroke={C.dim} strokeWidth={3} />
            <path d="M40,10 L170,10 L195,55 L170,100 L40,100 Z" fill="#e9dfc4" stroke="#b59b62" strokeWidth={3} />
            <circle cx={60} cy={55} r={8} fill={C.bg} />
            <text x={110} y={74} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={52} fill="#4b3a8c">@</text>
          </svg>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim, marginTop: 6, marginLeft: 40}}>its view</div>
        </div>
      ) : null}
      <Ledger stage={6} at="tag" />
    </>
  );
};
