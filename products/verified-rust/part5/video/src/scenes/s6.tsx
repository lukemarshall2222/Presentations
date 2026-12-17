// Scenes for section 6: Contracts on traits
import React from 'react';
import {regionBlur} from '@remotion/effects/region-blur';
import {C, M, In, H, Svg, Arrow, Ring, rgba, useS} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Fx, Illus} from '../fx';
import {Msg, At, Ask, Cap, Pill, tx, mn, lerp, clamp01} from '../motifs';

const TRAIT = [
  {t: 'trait Compressor {', m: 'e' as const},
  {t: '    fn compress(&self, input: u64) -> (output: u64)', m: 'e' as const},
  {t: '        ensures output <= input;', m: 's' as const},
  {t: '}', m: 'e' as const},
];

/** A postcard from the pad: the trait's ensures row is printed across its top. */
const Postcard: React.FC<{w: number; h: number; who?: string; print?: string; printC?: string; children?: React.ReactNode; style?: React.CSSProperties}> = ({w, h, who, print = '#8a8070', printC, children, style}) => (
  <div style={{position: 'relative', width: w, height: h, boxSizing: 'border-box', borderRadius: 10, background: '#f3efe6', border: '2px solid #c9c2b2', boxShadow: '0 12px 30px rgba(0,0,0,0.5)', padding: '14px 18px', ...style}}>
    <div style={{...mn(24, printC || print, 700), borderBottom: '2px dashed #c9c2b2', paddingBottom: 8}}>ensures output &lt;= input</div>
    {who ? <div style={{position: 'absolute', right: 14, top: -34, ...mn(24, C.text, 700)}}>{who}</div> : null}
    {children}
  </div>
);

// ---------------------------------------------------------------- F16 One card for every impl
/** S6-1: the trait is a pad of pre-printed postcards; every impl's card carries the printed row. */
export const F16: React.FC = () => {
  const S = useS();
  const fan = Math.sin(clamp01((S.f - S.at('8.2s')) / 30) * Math.PI) * (S.on('8.2s') ? 1 : 0);
  const t1 = S.ease('s1', 22), t2 = S.ease('s2', 22);
  const zoom = S.ease('24.4s', 20) * (1 - S.ease('29.6s', 20));
  const dark = S.lin('27.4s', 12);
  const red = S.on('29.0s');
  const PX = 110, PY = 500, PW = 440, PH = 250;
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: '1600px 500px', transform: `scale(${1 + 0.2 * zoom})`}}>
        <H color={C.teal}>One card for every impl</H>
        <CodeCard x={100} y={250} w={900} s={26} gut lines={TRAIT} hl={[{at: '8.2s', a: 3, b: 3, until: 's1'}]} />
        {/* the pad */}
        {[4, 3, 2, 1, 0].map(i => (
          <div key={i} style={{position: 'absolute', left: PX + i * 6, top: PY - i * 6, transformOrigin: '20% 100%', transform: `rotate(${-fan * i * 5}deg)`}}>
            <Postcard w={PW} h={PH} print={i === 0 && S.on('31.1s') ? C.red : undefined} />
          </div>
        ))}
        <div style={{position: 'absolute', left: PX, top: PY + PH + 14, ...tx(26, 700, C.dim), opacity: 1 - S.lin('31.1s', 8)}}>trait Compressor: a pad of pre-printed cards</div>
        {/* HalfCompressor's card */}
        {S.on('s1') ? (
          <div style={{position: 'absolute', left: lerp(PX, 640, t1), top: lerp(PY, 500, t1), transform: `rotate(${(1 - t1) * -8}deg)`}}>
            <Postcard w={520} h={PH} who="HalfCompressor">
              <div style={{...tx(24, 700, '#8a8070'), marginTop: 6}}>inherited</div>
              <div style={{...mn(26, '#2b54a8', 700), marginTop: 22, fontStyle: 'italic', opacity: S.lin('17.4s', 12)}}>ensures output == input / 2</div>
            </Postcard>
          </div>
        ) : null}
        <Mark x={1170} y={500} s={44} at="20.7s" />
        <Mark x={1170} y={600} s={44} at="20.7s" d={4} />
        {/* Doubler's card */}
        {S.on('s2') ? (
          <div style={{position: 'absolute', left: lerp(PX, 1220, t2), top: lerp(PY, 500, t2), transform: `rotate(${(1 - t2) * -8}deg)`}}>
            <Postcard w={610} h={PH} who="Doubler" printC={red ? C.red : dark > 0 ? `rgba(30,30,30,${0.5 + 0.5 * dark})` : undefined}>
              <div style={{...mn(22, '#16181d', 600), marginTop: 26, lineHeight: 1.4}}>{'if input < 100 { input * 2 } else { input }'}</div>
            </Postcard>
          </div>
        ) : null}
        <Mark x={1550} y={430} s={48} kind="bad" at="29.0s" />
        <Svg><Arrow x1={1222} y1={760} x2={PX + PW + 8} y2={PY + PH + 10} at="31.1s" color={C.red} w={5} bend={12} dur={16} /></Svg>
        <At at="0.5s" x={100} y={985} out="31.1s"><Illus x={0} y={0} /></At>
      </div>
      <Msg at="31.1s" x={100} y={790} w={1240} s={22} lines={[
        'error: postcondition not satisfied',
        ' 6 |         ensures output <= input;',
        '   |                 ^^^^^^^^^^^^^^^ failed this postcondition',
        '14 |         if input < 100 { input * 2 } else { input }',
        '   |         ------------------------------------------- at the end of the function body',
        'verification results:: 1 verified, 1 errors',
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- F17 Add promises, never demands
/** S6-2: a generic caller sends 0 down a pipe through the trait's gate and trips a wire it cannot see. */
export const F17: React.FC = () => {
  const S = useS();
  const roll = S.ease('17.2s', 46);
  const tokX = Math.min(lerp(500, 1600, roll), 1330);
  const pipeO = S.lin('s2', 10) * (1 - S.lin('s3', 10));
  const topDim = S.on('s2');
  return (
    <>
      <H color={C.teal}>Add promises, never demands</H>
      <div style={{opacity: topDim ? 1 - 0.55 * S.lin('s2', 12) : 1}}>
        <CodeCard x={100} y={250} w={920} s={24} gut lines={[
          {t: 'impl Compressor for HalfCompressor {', m: 'e'},
          {t: '    fn compress(&self, input: u64) -> (output: u64)', m: 'e'},
          {t: '        requires input > 0,', m: 's', at: '1.8s', c: S.on('s1') ? C.red : undefined},
          {t: '        ensures output == input / 2,', m: 's'},
          {t: '    {', m: 'e'},
          {t: '        input / 2', m: 'e'},
          {t: '    }', m: 'e'},
          {t: '}', m: 'e'},
        ]} hl={[{at: '1.8s', a: 3, b: 3}, {at: 's1', a: 3, b: 3, c: C.red}]} />
        <Mark x={1040} y={322} s={46} kind="bad" at="s1" />
        <Msg at="8.2s" x={100} y={590} w={1720} s={22} lines={[
          'error: trait method implementation cannot declare `requires` clauses; these can only be inherited from the trait declaration',
          '  --> impl_requires.rs:12:5',
          '12 |     fn compress(&self, input: u64) -> (output: u64)',
          '   |     ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^',
        ]} out="s2" />
      </div>
      {/* the pipe */}
      {pipeO > 0.01 ? (
        <div style={{opacity: pipeO}}>
          <div style={{position: 'absolute', left: 100, top: 640, width: 380, height: 240, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.1), padding: 16}}>
            <div style={mn(28, C.blue, 700)}>C: Compressor</div>
            <div style={{...tx(24, 600, C.dim), marginTop: 6}}>a generic caller</div>
            {S.on('15.1s') ? <div style={{marginTop: 18, padding: '8px 12px', background: '#f3efe6', borderRadius: 8, ...mn(22, '#16181d', 700), opacity: S.lin('15.1s', 10)}}>ensures output &lt;= input</div> : null}
          </div>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={480} y={735} width={1000} height={50} rx={10} fill="#22262f" stroke="#4a505e" strokeWidth={3} />
            {/* gate with the trait's card, open */}
            <rect x={860} y={690} width={12} height={140} fill={C.teal} />
            {/* the tripwire */}
            <line x1={1340} y1={735} x2={1340} y2={785} stroke={C.red} strokeWidth={3} strokeDasharray="6 5" />
          </svg>
          <div style={{position: 'absolute', left: 790, top: 838, ...tx(24, 700, C.teal)}}>gate: trait's card (open)</div>
          <div style={{position: 'absolute', left: 1240, top: 690, ...mn(22, C.red, 700), opacity: 0.85}}>input &gt; 0</div>
          <div style={{position: 'absolute', left: 1480, top: 680, width: 330, height: 160, boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(28, C.blue, 700)}}>HalfCompressor</div>
          {S.on('17.2s') ? <div style={{position: 'absolute', left: tokX - 22, top: 738, width: 44, height: 44, borderRadius: 22, background: C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(26, C.bg, 800), transform: `rotate(${roll * 720}deg)`}}>0</div> : null}
          <Mark x={1310} y={840} s={50} kind="bad" at="18.8s" />
          <At at="s2" x={100} y={985}><Illus x={0} y={0} /></At>
        </div>
      ) : null}
      {/* the ledger */}
      {S.on('s3') ? (
        <div style={{position: 'absolute', left: 120, top: 660, opacity: S.lin('s3', 12)}}>
          <div style={{display: 'flex', gap: 30}}>
            <div style={{width: 420, padding: '16px 20px', borderRadius: 14, border: `2px solid ${C.green}`, background: rgba(C.green, 0.1), ...tx(30, 700, C.text)}}>impl may add <span style={mn(30, C.teal, 700)}>ensures</span> <span style={{color: C.green}}>↑</span></div>
            <div style={{position: 'relative', width: 420, padding: '16px 20px', borderRadius: 14, border: `2px solid ${C.red}`, background: rgba(C.red, 0.08), ...tx(30, 700, C.dim)}}>impl may add <span style={mn(30, C.teal, 700)}>requires</span>
              <div style={{position: 'absolute', left: 14, right: 14, top: 36, height: 4, background: C.red}} />
            </div>
          </div>
          <div style={{...tx(36, 800, C.gold), marginTop: 50, opacity: S.lin('23.5s', 10)}}>promise more, never ask for more</div>
        </div>
      ) : null}
      <CodeCard at="s4" x={1080} y={650} w={740} s={24} gut lines={[
        {t: 'trait Bounded {', m: 'e'},
        {t: '    fn clamp(&self, val: u64, lo: u64, hi: u64)', m: 'e'},
        {t: '        -> (result: u64)', m: 'e'},
        {t: '        requires lo <= hi,', m: 's'},
        {t: '        ensures lo <= result <= hi;', m: 's'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '30.4s', a: 4, b: 4}]} style={{}} />
      <At at="30.4s" x={1080} y={900}><div style={tx(28, 700, C.gold)}>inherited by every impl</div></At>
    </>
  );
};

// ---------------------------------------------------------------- F18 Your turn: same assert, two callers
/** S6-3: two callers, one roster with one name on it; the pause. */
export const F18: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.amber}>Your turn: same assert, two callers</H>
      <CodeCard x={100} y={350} w={820} s={25} gut lines={[
        {t: 'fn compress_generic<C: Compressor>(c: &C, x: u64) {', m: 'e'},
        {t: '    let r = c.compress(x);', m: 'e'},
        {t: '    assert(r == x / 2);', m: 'p'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '6.8s', a: 1, b: 4, until: '9.6s'}, {at: 's2', a: 3, b: 3, c: C.red}]} border={S.on('6.8s') && !S.on('9.6s') ? C.gold : C.line} />
      <CodeCard x={980} y={350} w={840} s={25} gut lines={[
        {t: 'fn compress_concrete(c: &HalfCompressor, x: u64) {', m: 'e'},
        {t: '    let r = c.compress(x);', m: 'e'},
        {t: '    assert(r == x / 2);', m: 'p'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '9.6s', a: 1, b: 4, until: 's1'}, {at: '19.8s', a: 3, b: 3, c: C.green}]} border={S.on('9.6s') && !S.on('s1') ? C.gold : C.line} />
      <Mark x={1420} y={434} s={46} at="19.8s" />
      <Mark x={520} y={434} s={46} kind="bad" at="23.4s" />
      <In at="23.4s" x={100} y={560} w={820}><div style={{background: '#0b0c10', border: `2px solid ${rgba(C.red, 0.6)}`, borderRadius: 12, padding: '10px 18px', ...mn(22, C.dim)}}>verification results:: <span style={{color: C.red, fontWeight: 700}}>3 verified, 1 errors</span></div></In>
      {/* the roster */}
      <In at="1.0s" x={660} y={630} w={600}>
        <div style={{borderRadius: 14, background: '#f3efe6', padding: '14px 22px', boxShadow: '0 14px 30px rgba(0,0,0,0.5)'}}>
          <div style={{...tx(24, 800, '#6b5f45'), letterSpacing: 1, textTransform: 'uppercase'}}>impls of Compressor in this program</div>
          <div style={{...mn(30, '#16181d', 700), marginTop: 12, padding: '4px 10px', borderRadius: 8, background: S.on('12.2s') ? rgba(C.gold, 0.6) : 'transparent'}}>HalfCompressor</div>
          {[0, 1].map(i => <div key={i} style={{height: 34, marginTop: 10, borderBottom: '3px dashed #c9c2b2'}} />)}
        </div>
      </In>
      <At at="1.0s" x={100} y={985}><Illus x={0} y={0} /></At>
      <Ask at="s1">Same assert, two callers. Which verify?</Ask>
      <Ring x={1760} y={160} />
    </>
  );
};

// ---------------------------------------------------------------- F19 Why: a caller sees what it can name
/** S6-4: inside the generic function the caller can't be named, so it is blurred (region-blur). */
export const F19: React.FC = () => {
  const S = useS();
  const B0 = S.at('15.0s'), B1 = S.at('s2');
  const blur = S.f < B0 ? 0 : S.f < B1 ? clamp01((S.f - B0) / 30) : 1 - clamp01((S.f - B1) / 12);
  const fxOn = blur > 0.01;
  const shapes = ['HalfCompressor', 'Zipper', '?', '?'];
  const PW = 840, PH = 600;
  const panel = (
    <>
      <div style={{position: 'absolute', left: 0, top: 0, width: PW, height: PH, boxSizing: 'border-box', borderRadius: 18, background: C.panel, border: `3px solid ${C.line}`}} />
      <div style={{position: 'absolute', left: 24, top: 20, ...tx(28, 700, C.dim)}}>inside <span style={mn(28, C.blue, 700)}>compress_generic</span></div>
      <div style={{position: 'absolute', left: 90, top: 100, width: 380, height: 200, borderRadius: 16, border: `4px dashed ${C.blue}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
        <div style={mn(40, C.blue, 800)}>C</div>
        {S.on('11.8s') ? <div style={{...mn(24, C.text, 600), marginTop: 10, padding: '4px 12px', background: rgba(C.teal, 0.15), borderRadius: 8, opacity: S.lin('11.8s', 10)}}>ensures output &lt;= input</div> : null}
      </div>
      {/* type silhouettes passing through C */}
      {S.on('3.7s') && !S.on('11.8s') ? shapes.map((t, i) => {
        const st = S.at('3.7s') + i * 22;
        const p = clamp01((S.f - st) / 30);
        const stay = i >= 2;
        const x = stay ? lerp(-200, 520 + (i - 2) * 150, Math.min(1, p)) : lerp(-200, 900, p);
        if (S.f < st) return null;
        return <div key={i} style={{position: 'absolute', left: x, top: stay ? 130 : 170, width: stay ? 130 : 240, height: stay ? 130 : 60, borderRadius: 12, border: `3px ${stay ? 'dashed' : 'solid'} ${C.slate}`, background: stay ? 'transparent' : rgba(C.slate, 0.25), display: 'flex', alignItems: 'center', justifyContent: 'center', ...(stay ? tx(48, 800, C.slate) : mn(24, C.text, 600)), opacity: stay ? 1 : Math.sin(p * Math.PI)}}>{t}</div>;
      }) : null}
      <Mark x={90} y={340} s={44} at="13.8s" label={<span style={mn(26, C.green, 700)}>r &lt;= x</span>} />
      <Mark x={90} y={400} s={44} kind="bad" at="13.8s" d={6} label={<span style={mn(26, C.red, 700)}>r == x / 2</span>} />
      {/* the program's one caller, at the edge */}
      {S.on('15.0s') ? (
        <div style={{position: 'absolute', left: 280, top: 470, width: 540, padding: '14px 18px', boxSizing: 'border-box', borderRadius: 12, border: `2px solid ${C.gold}`, background: rgba(C.gold, 0.08), opacity: S.lin('15.0s', 8)}}>
          <div style={tx(24, 700, C.dim)}>the program's one caller</div>
          <div style={{...mn(22, C.text, 600), marginTop: 6}}>compress_generic(&amp;HalfCompressor, 10)</div>
        </div>
      ) : null}
    </>
  );
  return (
    <>
      <H color={C.teal}>Why: a caller sees what it can name</H>
      {S.on('s1') ? (
        <div style={{opacity: S.lin('s1', 10)}}>
          <Fx x={100} y={260} w={PW} h={PH} effects={fxOn ? [regionBlur({topLeft: [290 / PW, 460 / PH], bottomRight: [830 / PW, 590 / PH], blurRadius: 34 * blur, feather: 20 * blur, roundness: 0.3})] : []}>{panel}</Fx>
        </div>
      ) : null}
      <At at="3.7s" x={100} y={985}><Illus x={0} y={0} t="illustration" /></At>
      {/* right panel */}
      {S.on('s2') ? (
        <div style={{position: 'absolute', left: 1000, top: 260, width: 820, height: PH, boxSizing: 'border-box', borderRadius: 18, background: C.panel, border: `3px solid ${C.line}`, opacity: S.lin('s2', 10)}}>
          <div style={{position: 'absolute', left: 24, top: 20, ...tx(28, 700, C.dim)}}>inside <span style={mn(28, C.blue, 700)}>compress_concrete</span></div>
          <div style={{position: 'absolute', left: 90, top: 100, width: 460, height: 200, borderRadius: 16, border: `4px solid ${C.blue}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
            {S.on('22.8s') ? <div style={{...mn(24, C.text, 600), padding: '2px 10px', background: rgba(C.teal, 0.15), borderRadius: 8}}>ensures output &lt;= input</div> : null}
            {S.on('22.8s') ? <div style={{...mn(24, C.text, 600), padding: '2px 10px', background: rgba(C.teal, 0.15), borderRadius: 8}}>ensures output == input / 2</div> : null}
          </div>
          {S.on('19.8s') ? <div style={{position: 'absolute', left: 380, top: lerp(40, 76, S.sp('19.8s')), transform: 'rotate(6deg)'}}><Pill c={C.gold} s={26} mono solid>HalfCompressor</Pill></div> : null}
          <Mark x={90} y={340} s={44} at="22.8s" label={<span style={mn(26, C.green, 700)}>r == x / 2</span>} />
        </div>
      ) : null}
      <Cap at="28.0s" y={905} s={40}>A caller sees only the contract it can name.</Cap>
    </>
  );
};
