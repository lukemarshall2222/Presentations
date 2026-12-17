// Deep models, sizedness, close: slides 7-1, 7-2, 8-1, 8-2, 9-1, 10-1.
import React from 'react';
import {lines} from '@remotion/effects/lines';
import {C, FONT, MONO, rgba, useS, In, T, Ring, Svg} from '../kit';
import {Fx} from '../fx';
import {Src, Src0, Head, Cap, mix} from '../base';
import {Screen, ShadeRow, ShadeText, Lamp, Audience, EQ_SPEC, BS_SPEC, POINT, LAWS} from '../motifs';

// ---------------------------------------------------------------- 7-1 · stained glass (lines)
const GX = 140, GY = 220, GW = 840, GH = 560, PANES = 3;
const GLASS = [['#e05a4f', '#f2b134'], ['#4f9de0', '#5fd99a', '#b39dff'], ['#f2b134']];
const NUMS = [['3', '1'], ['4', '1', '5'], ['9']];
export const S0501: React.FC = () => {
  const S = useS();
  const lead = S.ease('lead', 20);
  const light = S.ease('light', 30);
  const pw = (GW - 40) / PANES;
  const windowShape = (
    <svg width={GW} height={GH} style={{position: 'absolute', left: 0, top: 0}}>
      <path d={`M0,${GH} L0,${GW / 2} A${GW / 2},${GW / 2} 0 0 1 ${GW},${GW / 2} L${GW},${GH} Z`} fill="#fff" />
    </svg>
  );
  return (
    <>
      <Head at="glass">Deep models</Head>
      {/* the window: a dark arched frame */}
      <In at="glass" x={GX} y={GY} from="fade">
        <svg width={GW} height={GH} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M0,${GH} L0,${GW / 2} A${GW / 2},${GW / 2} 0 0 1 ${GW},${GW / 2} L${GW},${GH} Z`} fill="#4a505c" stroke="#5a6070" strokeWidth={6} />
        </svg>
        {/* light through each pane: the deep model's colours */}
        <svg width={GW} height={GH} style={{position: 'absolute', left: 0, top: 0, opacity: light}}>
          <defs><clipPath id="arch"><path d={`M0,${GH} L0,${GW / 2} A${GW / 2},${GW / 2} 0 0 1 ${GW},${GW / 2} L${GW},${GH} Z`} /></clipPath></defs>
          <g clipPath="url(#arch)">
            {GLASS.map((cols, p) => cols.map((c, k) => {
              const h = (GH - 40) / cols.length;
              return <rect key={`${p}-${k}`} x={20 + p * pw} y={20 + k * h} width={pw} height={h} fill={rgba(c, 0.55)} />;
            }))}
          </g>
        </svg>
        {GLASS.map((cols, p) => cols.map((c, k) => {
          const h = (GH - 40) / cols.length;
          return <div key={`${p}-${k}`} style={{position: 'absolute', left: 20 + p * pw, top: 20 + k * h + h / 2 - 26, width: pw, textAlign: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 800, color: '#fff', opacity: light, textShadow: '0 2px 6px rgba(0,0,0,0.6)'}}>{NUMS[p][k]}</div>;
        }))}
        {/* the leading: dark lines between the panes (lines generator, masked to the window) */}
        {lead > 0.01 ? (
          <div style={{position: 'absolute', left: 0, top: 0, opacity: lead, mixBlendMode: 'multiply'}}>
            <Fx w={GW} h={GH} effects={[lines({colors: ['#0b0c0f', '#0b0c0f'], direction: 'vertical', thickness: 12, gap: pw - 12, offset: 140, maskToSourceAlpha: true} as any)]}>{windowShape}</Fx>
          </div>
        ) : null}
        {[0, 1, 2].map(p => <div key={p} style={{position: 'absolute', left: 20 + p * pw, top: GH - 70, width: pw, textAlign: 'center', fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text, opacity: lead * (1 - light)}}>Vec&lt;u32&gt;</div>)}
      </In>
      <In at="lead" d={10} x={1060} y={270} w={760} from="right">
        <T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>view: shallow</T>
        <T s={40} w={700} mono c={C.violet} style={{marginTop: 8}}>Seq&lt;Vec&lt;u32&gt;&gt;</T>
        <T s={24} w={500} c={C.dim} style={{marginTop: 6}}>the panes, not what's in them</T>
      </In>
      <In at="light" d={10} x={1060} y={500} w={760} from="right">
        <T s={26} w={800} c={C.dim} style={{letterSpacing: 2, textTransform: 'uppercase'}}>deep model: all the way down</T>
        <T s={40} w={700} mono c={C.gold} style={{marginTop: 8}}>Seq&lt;Seq&lt;Int&gt;&gt;</T>
      </In>
      <Cap at="why" y={850} s={30} c={C.text}>==, ordering and hashing compare contents all the way down</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 7-2 · who uses the deep model
export const S0502: React.FC = () => (
  <>
    <Head at="eq">Who uses the deep model</Head>
    <Src x={100} y={220} w={1720} s={24} title="creusot-std/src/std/cmp.rs" lines={EQ_SPEC} at="eq" hl={[{at: 'eq', a: 2, b: 2, c: C.gold}]} />
    <Src x={100} y={470} w={1720} s={24} title="creusot-std/src/std/slice.rs" lines={BS_SPEC} at="bs" hl={[{at: 'bs', a: 1, b: 3, c: C.gold}]} />
    <Cap at="bs" d={30} y={820} s={28} c={C.dim}>equality and search are both specified through deep_model()</Cap>
  </>
);

// ---------------------------------------------------------------- the letterpress, shared by 8-1 and 8-2
const Slug: React.FC<{t: string; c?: string; o?: number; dy?: number}> = ({t, c = '#cfd3da', o = 1, dy = 0}) => (
  <span style={{display: 'inline-block', margin: '0 3px', padding: '4px 8px', borderRadius: 4, background: 'linear-gradient(180deg, #555b66, #3b4049)', border: '1px solid #6b7280', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: c, opacity: o, transform: `translateY(${dy}px)`, boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.35)'}}>{t}</span>
);
const Press: React.FC<{x: number; y: number; w: number; down: number; children: React.ReactNode}> = ({x, y, w, down, children}) => (
  <div style={{position: 'absolute', left: x, top: y, width: w, height: 320}}>
    {/* the platen, which comes down onto the bed */}
    <div style={{position: 'absolute', left: 20, top: mix(-10, 96, down), width: w - 40, height: 36, borderRadius: 8, background: 'linear-gradient(180deg, #7b818c, #4b505a)', boxShadow: '0 12px 24px rgba(0,0,0,0.5)', zIndex: 2}} />
    <div style={{position: 'absolute', left: w / 2 - 14, top: -40, width: 28, height: mix(30, 136, down), background: '#3f444d'}} />
    {/* the bed with the forme of type */}
    <div style={{position: 'absolute', left: 0, top: 140, width: w, height: 160, borderRadius: 12, background: '#22262d', border: '3px solid #4b505a', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'flex-start', padding: '0 22px', boxSizing: 'border-box', gap: 10}}>
      {children}
    </div>
  </div>
);
const Print: React.FC<{x: number; y: number; w: number; p: number; children: React.ReactNode}> = ({x, y, w, p, children}) => (
  p > 0.01 ? (
    <div style={{position: 'absolute', left: mix(x - 220, x, p), top: y, width: w, opacity: Math.min(1, p * 1.5), borderRadius: 6, background: '#f3ead4', boxShadow: '0 14px 30px rgba(0,0,0,0.45)', padding: '20px 26px', boxSizing: 'border-box'}}>{children}</div>
  ) : null
);
const Ink: React.FC<{c?: string; s?: number; children: React.ReactNode}> = ({c = '#1d1b18', s = 30, children}) => (
  <div style={{fontFamily: MONO, fontSize: s, fontWeight: 700, color: c, whiteSpace: 'nowrap', lineHeight: 1.5}}>{children}</div>
);

// ---------------------------------------------------------------- 8-1 · the letterpress
export const S0503: React.FC = () => {
  const S = useS();
  const swap = S.ease('press', 16);
  const down = S.on('press', 22) ? S.ease('press', 10, 22) * (1 - S.ease('press', 10, 36)) : 0;
  const print = S.ease('press', 20, 40);
  return (
    <>
      <Head at="set">Deriving a deep model</Head>
      <Press x={120} y={260} w={820} down={down}>
        <div><Slug t="#[derive(DeepModel)]" c="#a3a9b6" /></div>
        <div style={{position: 'relative'}}>
          <Slug t="pub struct Foo {" /><Slug t="bar:" />
          <span style={{position: 'relative', display: 'inline-block'}}>
            <Slug t="u32" c="#e6c07b" o={1 - swap} dy={-40 * swap} />
            <span style={{position: 'absolute', left: 0, top: 0}}><Slug t="Int" c={C.violet} o={swap} dy={40 * (1 - swap)} /></span>
          </span>
          <Slug t="}" />
        </div>
      </Press>
      <In at="set" x={120} y={590} w={820} from="fade"><T s={22} w={600} c={C.dim}>creusot-std's own example: Foo becomes FooDeepModel</T></In>
      <Print x={1040} y={380} w={760} p={print}>
        <Ink>pub struct FooDeepModel {'{'}</Ink>
        <Ink>{'    '}bar: <span style={{color: '#6b3fb0'}}>Int</span>,</Ink>
        <Ink>{'}'}</Ink>
        {S.on('ord', 30) ? <Ink c="#b5472f" s={24}>+ OrdLogic, PartialOrdLogic: sortable</Ink> : null}
      </Print>
      <Src x={120} y={660} w={1100} s={20} title="creusot-std/src/model.rs" lines={POINT} at="ord" hl={[{at: 'ord', a: 2, b: 2, c: '#e0735b'}]} />
    </>
  );
};

// ---------------------------------------------------------------- 8-2 · pause
export const S0504: React.FC = () => {
  const S = useS();
  const down = S.on('a') ? S.ease('a', 10) * (1 - S.ease('a', 10, 14)) : 0;
  const print = S.ease('a', 20, 18);
  return (
    <>
      <Head at="q">What type is points in the deep model?</Head>
      <Press x={120} y={260} w={900} down={down}>
        <div><Slug t="#[derive(DeepModel)]" c="#a3a9b6" /></div>
        <div><Slug t="struct Score {" /><Slug t="name:" /><Slug t="String," c="#e6c07b" /><Slug t="points:" /><Slug t="u32" c="#e6c07b" /><Slug t="}" /></div>
      </Press>
      <In at="q" x={120} y={590} from="fade"><T s={22} w={600} c={C.dim}>for example</T></In>
      <Ring x={1500} y={450} />
      <Print x={1100} y={380} w={720} p={print}>
        <Ink>struct ScoreDeepModel {'{'}</Ink>
        {S.on('name', 6) ? <Ink>{'    '}name: <span style={{color: '#6b3fb0'}}>Seq&lt;char&gt;</span>,</Ink> : null}
        <Ink>{'    '}points: <span style={{color: '#6b3fb0'}}>Int</span>,</Ink>
        <Ink>{'}'}</Ink>
      </Print>
      <Cap at="a" d={30} y={760} x={1100} w={720} s={26} c={C.dim}>generated and hidden: named as &lt;Score as DeepModel&gt;::DeepModelTy</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 9-1 · the balloon and the tether
export const S0601: React.FC = () => {
  const S = useS();
  const grow = S.ease('balloon', 40);
  const r = mix(60, 190, grow) + 6 * Math.sin(S.f / 9) * grow;
  const rope = S.ease('rope', 26);
  const merge = S.ease('merge', 26);
  const DX = 960, DT = 470, DB = 690;
  return (
    <>
      <Head at="door">The sizedness snag</Head>
      {/* the wall and its door */}
      <div style={{position: 'absolute', left: DX - 20, top: 200, width: 40, height: DT - 200, background: '#3b3f49', borderRadius: 4}} />
      <div style={{position: 'absolute', left: DX - 20, top: DB, width: 40, height: 920 - DB, background: '#3b3f49', borderRadius: 4}} />
      <In at="door" x={DX + 30} y={DT + 14} w={360} from="fade"><T s={24} w={700} c={C.gold}>door: known-size return type</T></In>
      {/* the balloon: no fixed size */}
      {S.on('balloon') ? (
        <div style={{position: 'absolute', left: 470 - r, top: 470 - r, width: 2 * r, height: 2 * r * 1.1, borderRadius: '50% 50% 48% 48%', background: `radial-gradient(circle at 35% 30%, #f6b8a8, #d9604f 60%, #a83f33)`, opacity: 1 - 0.35 * merge, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 40px rgba(0,0,0,0.4)'}}>
          <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, color: '#fff'}}>[T] · str</span>
        </div>
      ) : null}
      {S.on('balloon') ? <In at="balloon" d={30} x={240} y={800} w={460} from="fade"><T s={24} w={600} c={C.dim} center>no fixed size: won't fit</T></In> : null}
      {/* the tether: &'static T, through the door */}
      <Svg>
        {rope > 0 ? <path d={`M470,${470 + 1.1 * r} C 600,760 800,640 ${mix(470, 1300, rope)},600`} fill="none" stroke="#c9a46b" strokeWidth={6} strokeLinecap="round" /> : null}
      </Svg>
      {rope > 0.6 ? (
        <div style={{position: 'absolute', left: 1080, top: 330, opacity: S.lin('rope', 10, 16)}}>
          <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 800, color: C.text, background: rgba(C.teal, 0.18), border: `2.5px solid ${C.teal}`, borderRadius: 10, padding: '6px 14px'}}>&amp;'static T</div>
        </div>
      ) : null}
      <In at="rope" d={24} x={1080} y={400} w={760} from="fade"><T s={24} w={600} c={C.dim}>in Rust: a pointer with a known size</T></In>
      {merge > 0.01 ? (
        <div style={{position: 'absolute', left: 1290, top: 540, opacity: merge, transform: `scale(${0.8 + 0.2 * merge})`}}>
          <div style={{width: 200, height: 120, borderRadius: '50% 50% 46% 46%', background: `radial-gradient(circle at 35% 30%, #f6b8a8, #d9604f 60%, #a83f33)`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 0 0 4px ${C.teal}`}}>
            <span style={{fontFamily: MONO, fontSize: 30, fontWeight: 800, color: '#fff'}}>T</span>
          </div>
        </div>
      ) : null}
      <In at="merge" d={14} x={1060} y={690} w={760} from="fade"><T s={26} w={700} c={C.teal}>in logic: a shared reference is its value</T></In>
      <Src x={1040} y={780} w={820} s={18} title="tests/should_succeed/traits/18_trait_laws.rs" lines={LAWS} at="merge" d={30} />
    </>
  );
};

// ---------------------------------------------------------------- 10-1 · the screen, last time
export const S0701: React.FC = () => {
  const S = useS();
  const dimLamp = 1 - S.ease('end', 30, 20);
  const ttl = S.lin('end', 20, 40);
  return (
    <>
      <Lamp x={120} y={420} on={dimLamp} />
      <Screen x={300} y={200} w={760} h={520} lit={dimLamp}>
        <div style={{opacity: 1 - ttl}}><ShadeRow x={(760 - 3 * 120 - 60) / 2} y={190} n={3} s={120} gap={30} /></div>
        <div style={{opacity: ttl}}>
          <ShadeText x={0} y={170} w={760} s={72} center>Seen From Outside</ShadeText>
          <ShadeText x={0} y={270} w={760} s={30} center o={0.75}>Verifying Rust with Creusot</ShadeText>
        </div>
      </Screen>
      <Audience x={380} y={770} n={6} w={600} />
      <In at="view" x={1130} y={250} w={700} from="right">
        <T s={40} w={800} mono c={C.violet}>view (@)</T>
        <T s={30} w={600} c={C.text} style={{marginTop: 8}}>what a value means: shallow, for specs</T>
      </In>
      <In at="deep" x={1130} y={450} w={700} from="right">
        <T s={40} w={800} mono c={C.gold}>deep model</T>
        <T s={30} w={600} c={C.text} style={{marginTop: 8}}>the same, all the way down: for ==, ordering, hashing</T>
      </In>
      <In at="end" x={1130} y={660} w={700} from="fade"><T s={28} w={600} c={C.dim}>callers reason about what it represents, and never see your fields</T></In>
    </>
  );
};
