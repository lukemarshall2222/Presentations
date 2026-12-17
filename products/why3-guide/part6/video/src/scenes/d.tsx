// Chapters 6 and 7: function literals in programs; a value chosen by its contract, and close.
import React from 'react';
import {pixelate} from '@remotion/effects/pixelate';
import {noise} from '@remotion/effects/noise';
import {C, FONT, MONO, In, T, H, Svg, Arrow, rgba, useS, interpolate, CL, Ring} from '../kit';
import {Fx, Illus, Code, W, Lb, Note, ChipAt, GoalChip, ToolRoll, lerp, clamp01, Strike} from './_shared';
import {LIT_ORDER, DUP, ANY_COUNT} from '../model';

// ---------------------------------------------------------------- S0601 The matching tool
const KeyShape: React.FC<{x: number; y: number; c?: string; w?: number; teeth?: number[]}> = ({x, y, c = '#d9c27a', w = 150, teeth = [10, 22, 6, 18, 12]}) => (
  <g transform={`translate(${x},${y})`}>
    <circle cx={0} cy={0} r={26} fill={c} stroke="#5a4a1a" strokeWidth={3} /><circle cx={-6} cy={0} r={9} fill="#0a0f1f" />
    <path d={`M24,-10 L${w},-10 L${w},6 ${teeth.map((t, i) => `L${w - 14 - i * 22},${6 + t} L${w - 24 - i * 22},6`).join(' ')} L24,10 Z`} fill={c} stroke="#5a4a1a" strokeWidth={3} />
  </g>
);
const Machine: React.FC<{x: number; y: number; s?: number; jaw: 'lit' | 'none' | 'any' | 'idle'; title?: string}> = ({x, y, s = 1, jaw, title}) => (
  <g transform={`translate(${x},${y}) scale(${s})`}>
    <rect x={0} y={60} width={520} height={190} rx={18} fill="#2c3550" stroke="#4a5578" strokeWidth={4} />
    <rect x={40} y={20} width={140} height={60} rx={8} fill="#56607e" /><rect x={340} y={20} width={140} height={60} rx={8} fill="#56607e" />
    <KeyShape x={70} y={50} c="#b8bcc8" teeth={[0, 0, 0, 0, 0]} w={110} />
    <KeyShape x={370} y={50} w={110} />
    {jaw === 'none' ? <rect x={225} y={30} width={70} height={60} rx={8} fill="none" stroke={W.invalid} strokeWidth={4} strokeDasharray="8 8" /> :
      <g>
        <rect x={225} y={30} width={30} height={60} rx={6} fill={jaw === 'lit' ? W.proved : jaw === 'any' ? C.teal : '#8a92a8'} />
        <rect x={265} y={30} width={30} height={60} rx={6} fill={jaw === 'lit' ? W.proved : jaw === 'any' ? C.teal : '#8a92a8'} />
        {jaw === 'lit' || jaw === 'any' ? <rect x={215} y={20} width={90} height={80} rx={12} fill="none" stroke={jaw === 'lit' ? W.proved : C.teal} strokeWidth={3} opacity={0.6} /> : null}
      </g>}
    {title ? <text x={260} y={170} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={30} fill={C.text}>{title}</text> : null}
  </g>
);
export const S0601: React.FC = () => {
  const S = useS();
  return (
    <>
      <H color={C.gold}>The matching tool</H>
      <Svg><g opacity={S.lin('lit', 10)}><Machine x={240} y={250} s={1.1} jaw={S.on('jaw', 10) ? 'lit' : 'idle'} /></g></Svg>
      <In at="lit" d={6} x={240} y={560} w={760}>
        <div style={{fontFamily: MONO, fontSize: 34, color: C.text, background: '#3a4462', borderRadius: '0 0 16px 16px', padding: '12px 22px', textAlign: 'center'}}>[|t1 =&gt; u1; t2 =&gt; u2; _ =&gt; u3|]</div>
      </In>
      <In at="nat" x={240} y={650} w={760}>
        <div style={{fontFamily: MONO, fontSize: 32, color: C.text, textAlign: 'center'}}>[|e0; e1; e2|]</div>
        <div style={{display: 'flex', justifyContent: 'center', gap: 74, fontFamily: MONO, fontSize: 24, color: C.gold, marginLeft: 20}}><span>0</span><span>1</span><span>2</span></div>
        <div style={{fontFamily: FONT, fontSize: 24, fontStyle: 'italic', color: C.dim, textAlign: 'center'}}>domain over nat</div>
      </In>
      <Lb at="jaw" d={10} x={540} y={208} s={30} mono c={W.proved} wt={700}>(=) : t -&gt; t -&gt; bool</Lb>
      <Svg>
        <g opacity={S.lin('two', 10)}><Machine x={1080} y={230} s={0.62} jaw="lit" /></g>
        <g opacity={S.lin('two', 10, 10)}><Machine x={1080} y={470} s={0.62} jaw="none" /></g>
        <g opacity={S.lin('logic', 10)}><Machine x={1080} y={710} s={0.62} jaw="any" /></g>
      </Svg>
      <Lb at="two" x={1430} y={300} s={26} c={C.text} wt={700}>program, = on t in scope</Lb>
      <ChipAt at="two" d={8} x={1430} y={340} status="proved" size={24} name="well typed" />
      <Lb at="two" d={10} x={1430} y={540} s={26} c={C.text} wt={700}>program, no = on t</Lb>
      <ChipAt at="two" d={18} x={1430} y={580} status="invalid" size={24} name="not well typed" />
      <Lb at="logic" x={1430} y={780} s={26} c={C.text} wt={700}>logic</Lb>
      <Lb at="logic" d={8} x={1430} y={822} s={26} c={C.teal} wt={600}>polymorphic equality fits every key</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0602 / S0603 firing order
const LitBoxes: React.FC<{at: string | number; lit?: (n: string) => number}> = ({at, lit = () => 0}) => {
  const tok = (t: string, box?: boolean) => box ? (
    <span style={{display: 'inline-block', border: `3px solid ${lit(t) > 0 ? C.gold : C.line}`, background: rgba(C.gold, 0.25 * lit(t)), borderRadius: 10, padding: '2px 12px', margin: '0 4px', color: C.text}}>{t}</span>
  ) : <span style={{color: C.dim}}>{t}</span>;
  return (
    <In at={at} x={0} y={0} from="fade">
      <div style={{position: 'absolute', left: 260, top: 300, width: 1400, textAlign: 'center', fontFamily: MONO, fontSize: 50, color: C.text, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 18, padding: '26px 0'}}>
        {tok('[|')}{tok('t1', true)}{tok(' => ')}{tok('u1', true)}{tok('; ')}{tok('t2', true)}{tok(' => ')}{tok('u2', true)}{tok('; _ => ')}{tok('u3', true)}{tok('|]')}
      </div>
    </In>
  );
};
const Slots: React.FC<{at: string | number; x?: number; y?: number; fill?: number[]}> = ({at, x = 560, y = 560, fill = []}) => (
  <In at={at} d={6} x={x} y={y} from="fade">
    <div style={{display: 'flex', gap: 26}}>
      {[0, 1, 2, 3, 4].map(i => (
        <div key={i} style={{textAlign: 'center', color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 800, color: C.dim}}>{i + 1}</div>
          <div style={{width: 120, height: 84, borderRadius: 12, border: `3px ${fill[i] ? 'solid' : 'dashed'} ${fill[i] ? C.gold : C.line}`, background: rgba(C.gold, 0.15 * (fill[i] ?? 0)), display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.text, opacity: 0.3 + 0.7 * (fill[i] ?? 0)}}>{fill[i] ? LIT_ORDER[i] : ''}</div>
        </div>
      ))}
    </div>
  </In>
);
export const S0602: React.FC = () => (
  <>
    <H color={C.gold}>Pause: which runs first?</H>
    <LitBoxes at="q" />
    <Slots at="q" x={630} y={540} />
    <Lb at="q" d={8} x={0} y={460} w={1920} center s={28} c={C.dim} wt={600}>five expressions: two keys, two values, a default</Lb>
    <Ring x={1720} y={760} />
  </>
);
const TRANS = `let def'e = u3 in
let d'i1 = t2 in
let r'i1 = u2 in
let d'i0 = t1 in
let r'i0 = u1 in
fun x'x -> if x'x = d'i0 then r'i0 else
           if x'x = d'i1 then r'i1 else
           def'e`;
export const S0603: React.FC = () => {
  const S = useS();
  const cues = ['p1', 'p2', 'p3', 'p4', 'p5'];
  const fired = cues.map(k => (S.on(k) ? 1 : 0));
  const spark = (i: number) => {
    const a = S.on(cues[i]) ? Math.max(0, 1 - (S.f - S.at(cues[i])) / 14) : 0;
    const b = S.on('tr') ? Math.max(0, 1 - Math.abs(S.f - (S.at('tr') + 10 + i * 14)) / 7) : 0;
    return Math.max(a, b);
  };
  const flashLine = S.on('tr') ? cues.map((_, i) => (Math.abs(S.f - (S.at('tr') + 10 + i * 14)) < 7 ? i + 1 : 0)).find(v => v) : undefined;
  const hl = S.on('test') ? [6, 7] : flashLine ? [flashLine] : [];
  const PX = (i: number) => 200 + i * 160;
  return (
    <>
      <H color={C.gold}>Firing order</H>
      <Svg>
        <g opacity={S.lin('fire', 10)}>
          <rect x={120} y={280} width={820} height={250} rx={26} fill="#3a3f4c" stroke="#5c6478" strokeWidth={5} />
          <text x={530} y={512} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={rgba('#ffffff', 0.55)} letterSpacing={6}>FIRING ORDER 1 2 3 4 5</text>
          {LIT_ORDER.map((n, i) => {
            const sp = spark(i);
            return <g key={n}>
              <circle cx={PX(i)} cy={380} r={56} fill="#262a34" stroke="#5c6478" strokeWidth={4} />
              <rect x={PX(i) - 14} y={316} width={28} height={64} rx={8} fill="#ece4d2" stroke="#2a1c0e" strokeWidth={3} />
              {sp > 0 ? <g opacity={sp}>
                <circle cx={PX(i)} cy={380} r={40 + 30 * sp} fill={rgba(C.gold, 0.35)} />
                {[0, 60, 120, 180, 240, 300].map(a => <line key={a} x1={PX(i) + Math.cos(a * Math.PI / 180) * 30} y1={380 + Math.sin(a * Math.PI / 180) * 30} x2={PX(i) + Math.cos(a * Math.PI / 180) * (50 + 20 * sp)} y2={380 + Math.sin(a * Math.PI / 180) * (50 + 20 * sp)} stroke={C.gold} strokeWidth={5} strokeLinecap="round" />)}
              </g> : null}
              <text x={PX(i)} y={466} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={34} fill={C.text}>{n}</text>
            </g>;
          })}
        </g>
      </Svg>
      <Slots at="fire" x={150} y={570} fill={fired} />
      <In at="tr" x={1020} y={270} w={800}>
        <Code size={25} code={TRANS} hl={hl} hlColor={C.gold} tag="copied from the source" />
      </In>
      <In at="wins" x={150} y={780} w={1700}>
        <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
          <Code size={30} code={'[|1 => 10; 1 => 20; _ => 0|] 1'} />
          <span style={{fontFamily: MONO, fontSize: 36, color: C.gold, fontWeight: 700}}>= {DUP}</span>
          <span style={{fontFamily: FONT, fontSize: 26, color: C.dim, fontStyle: 'italic'}}>derived from the translation</span>
        </div>
      </In>
      <Illus x={150} y={740} at="wins" d={4} />
    </>
  );
};

// ---------------------------------------------------------------- S0701 The claw machine
const PRIZES = [[700, 700, 7], [790, 690, 42], [870, 710, 63], [960, 692, 15], [1050, 708, 88], [1140, 694, 30], [1220, 704, 71], [745, 630, 5], [835, 624, 96], [1010, 628, 24], [1100, 632, 50], [1185, 640, 19]];
const PCOL = ['#e56b6f', '#5b9dff', '#ffcf5c', '#3fd6c6', '#b08cff', '#ff9d4d'];
export const S0701: React.FC = () => {
  const S = useS();
  const drop = S.ease('want', 18, 6), lift = S.ease('want', 22, 34);
  const clawY = lerp(lerp(330, 620, drop), 400, lift);
  const grabbed = S.on('want', 26);
  const pix = S.on('grab') ? 1 : S.lin('want', 10, 46);
  const tilt = S.ease('exists', 16);
  return (
    <>
      <H color={C.violet}>The claw machine</H>
      {/* cabinet */}
      <Svg>
        <g opacity={S.lin('want', 10)}>
          <rect x={600} y={240} width={720} height={720} rx={24} fill="#3a2a5a" stroke="#6a4aa0" strokeWidth={5} />
          <rect x={640} y={300} width={640} height={470} rx={10} fill={rgba('#a8c8ff', 0.08 + 0.12 * tilt)} stroke={tilt > 0 ? W.proved : '#9ab0d8'} strokeWidth={tilt > 0 ? 6 : 3} />
          <line x1={640} y1={320} x2={1280} y2={320} stroke="#9aa3b8" strokeWidth={6} />
          {PRIZES.map(([x, y, v], i) => i === 3 && grabbed ? null : <g key={i}>
            <circle cx={x} cy={y} r={40} fill={PCOL[i % PCOL.length]} stroke="#1d1a14" strokeWidth={3} />
            <text x={x} y={y + 11} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#10131c">{v}</text>
          </g>)}
          <rect x={1180} y={780} width={110} height={150} rx={10} fill="#1a1230" stroke="#6a4aa0" strokeWidth={4} />
          <text x={1235} y={870} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={24} fill={C.dim}>chute</text>
        </g>
      </Svg>
      {/* the grabbed prize, pixelated so its number can't be read */}
      <Fx x={900} y={360} w={120} h={380} effects={grabbed && pix > 0.05 ? [pixelate({blockSize: Math.max(2, Math.round(26 * pix))})] : []}>
        {grabbed ? <svg width={120} height={380} style={{position: 'absolute', left: 0, top: 0}}>
          <circle cx={60} cy={clawY + 80 - 360} r={40} fill={PCOL[3]} stroke="#1d1a14" strokeWidth={3} />
          <text x={60} y={clawY + 91 - 360} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={30} fill="#10131c">15</text>
        </svg> : null}
      </Fx>
      <Svg>
        <g opacity={S.lin('want', 10)}>
          <line x1={960} y1={320} x2={960} y2={clawY} stroke="#c8ccd6" strokeWidth={5} />
          <rect x={936} y={clawY - 6} width={48} height={22} rx={6} fill="#c8ccd6" />
          <path d={`M940,${clawY + 14} C905,${clawY + 50} 912,${clawY + 80} ${grabbed ? 922 : 900},${clawY + 100}`} stroke="#c8ccd6" strokeWidth={7} fill="none" strokeLinecap="round" />
          <path d={`M980,${clawY + 14} C1015,${clawY + 50} 1008,${clawY + 80} ${grabbed ? 998 : 1020},${clawY + 100}`} stroke="#c8ccd6" strokeWidth={7} fill="none" strokeLinecap="round" />
        </g>
        {grabbed ? <line x1={922} y1={clawY + 96} x2={960} y2={clawY + 140} stroke={C.gold} strokeWidth={3} /> : null}
      </Svg>
      {grabbed ? (
        <div style={{position: 'absolute', right: 1920 - 1010, top: clawY + 130, transform: `rotate(${Math.sin(S.f / 9) * 3}deg)`, transformOrigin: '100% 0', background: '#f4ecd8', borderRadius: 8, border: `3px solid ${C.gold}`, padding: '6px 14px', fontFamily: MONO, fontSize: 26, fontWeight: 700, color: '#1d1a14', whiteSpace: 'nowrap', zIndex: 3}}>
          {S.on('pat') ? 'returns { (a,b) -> a <= b }' : '0 <= result < 100'}
        </div>
      ) : null}
      <In at="want" d={4} x={70} y={300} w={515}>
        <Code size={25} w={515} tag="copied from the source" code={'let x =\n  any int\n  ensures { 0 <= result < 100 }\nin ...'} hl={S.on('rely') ? [3] : []} hlColor={C.violet} />
        <div style={{fontFamily: FONT, fontSize: 25, color: C.dim, marginTop: 10, opacity: S.lin('rely', 10)}}>the code after sees only the contract</div>
      </In>
      <In at="pat" x={70} y={600} w={515}>
        <Code size={25} w={515} code={'any (int,int)\n  returns { (a,b) -> a <= b }'} />
      </In>
      {/* no side effects */}
      {['writes', 'raises'].map((k, i) => (
        <In key={k} at="nofx" d={i * 8} x={1470} y={280 + i * 70} from="right">
          <div style={{position: 'relative', fontFamily: MONO, fontSize: 32, color: C.dim, padding: '0 6px'}}>{k}<Strike p={S.ease('nofx', 12, 10 + i * 8)} /></div>
        </In>
      ))}
      <Lb at="nofx" d={20} x={1470} y={430} s={26} c={C.dim} wt={600}>no effects in its contract</Lb>
      <In at="exists" d={8} x={1470} y={520} w={400}>
        <div style={{fontFamily: MONO, fontSize: 26, color: C.text, background: W.code, border: `2px solid ${W.codeEdge}`, borderRadius: 12, padding: '10px 16px'}}>exists result: int.<br />&nbsp;&nbsp;0 &lt;= result &lt; 100</div>
      </In>
      <ChipAt at="exists" d={20} x={1470} y={640} status="proved" name="the case is not empty" size={24} />
      <Lb at="exists" d={30} x={1470} y={700} s={26} c={C.dim} wt={600}>{`${ANY_COUNT} values qualify`}</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0702 Trusted unopened
const FALSES = ['1 = 2', 'false', '0 > 1'];
export const S0702: React.FC = () => {
  const S = useS();
  const split = S.lin('split', 12);
  const nz = S.on('any') ? interpolate(S.f - S.at('any'), [0, 8, 50, 70], [0, 0.85, 0.85, 0.25], CL) : 0;
  const bad = S.on('bad', 6);
  return (
    <>
      <H color={C.red}>Trusted unopened</H>
      {/* before the split: the two forms side by side */}
      <div style={{opacity: 1 - split}}>
        <In at="can" x={100} y={300} w={820}>
          <Code size={26} code={'let x = any int ensures { P } in …'} />
          <div style={{fontFamily: FONT, fontSize: 26, color: C.text, margin: '8px 0 28px'}}>obligation: <span style={{fontFamily: MONO}}>exists result: int. P</span></div>
          <Code size={26} code={'val x: int ensures { P } in x'} />
          <div style={{fontFamily: FONT, fontSize: 26, color: C.red, marginTop: 8, fontWeight: 700}}>no obligation at all</div>
        </In>
      </div>
      {/* after the split: the empty claw machine */}
      {split > 0 ? <div style={{position: 'absolute', left: 160, top: 280, opacity: split, color: C.text}}>
        <svg width={560} height={520}>
          <rect x={10} y={10} width={540} height={500} rx={20} fill="#3a2a5a" stroke="#6a4aa0" strokeWidth={5} />
          <rect x={40} y={60} width={480} height={320} rx={10} fill={rgba('#a8c8ff', 0.08)} stroke="#9ab0d8" strokeWidth={3} />
          <line x1={280} y1={70} x2={280} y2={180} stroke="#c8ccd6" strokeWidth={5} />
          <path d="M262,180 C240,210 246,230 252,246 M298,180 C320,210 314,230 308,246" stroke="#c8ccd6" strokeWidth={7} fill="none" strokeLinecap="round" />
          <text x={280} y={330} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={28} fill={C.dim}>empty: no value fits</text>
          <text x={280} y={440} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={26} fill={C.text}>any int ensures {'{ … }'}</text>
        </svg>
        <div style={{marginTop: 16}}><GoalChip name="exists result: int. result < 0 /\ result > 0" status="invalid" size={22} /></div>
        <div style={{fontFamily: FONT, fontSize: 26, color: W.invalid, marginTop: 8, fontWeight: 700}}>no witness: the goal can't be closed</div>
      </div> : null}
      <div style={{position: 'absolute', left: 960, top: 250, width: 4, height: 740, background: C.line, opacity: split}} />
      {/* the right half: the can, noisy when anything follows */}
      <Fx x={990} y={240} w={860} h={760} effects={nz > 0.01 ? [noise({amount: nz, seed: Math.floor(S.f / 2)})] : []}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 860, height: 760, opacity: S.lin('can', 10)}}>
          <div style={{position: 'absolute', left: 30, top: 600, width: 800, height: 20, background: '#6a4a2a', borderRadius: 4}} />
          <svg width={860} height={760} style={{position: 'absolute', left: 0, top: 0}}>
            <rect x={230} y={170} width={340} height={430} rx={18} fill="#9aa3b8" stroke="#4a5168" strokeWidth={5} />
            {[200, 230, 540, 570].map(y => <line key={y} x1={232} y1={y} x2={568} y2={y} stroke="#6a7389" strokeWidth={3} />)}
            <ellipse cx={400} cy={172} rx={170} ry={22} fill="#c4cad8" stroke="#4a5168" strokeWidth={4} />
            {/* the opener, unused */}
            <g transform="translate(660,460) rotate(-20)"><rect x={0} y={0} width={30} height={130} rx={10} fill="#3a3f4c" /><rect x={-14} y={-30} width={58} height={40} rx={8} fill="#c8ccd6" stroke="#4a5168" strokeWidth={3} /></g>
          </svg>
          <div style={{position: 'absolute', left: 250, top: 270, width: 300, height: 240, background: '#f4ecd8', borderRadius: 6, padding: '16px 14px', boxSizing: 'border-box', color: '#1d1a14'}}>
            <div style={{fontFamily: MONO, fontSize: 25, fontWeight: 700, color: '#1d1a14', lineHeight: 1.4}}>val x: int<br />ensures {'{'}<br />&nbsp;{bad ? 'result < 0 /\\' : '…'}<br />&nbsp;{bad ? 'result > 0' : ''}{'}'}<br />in x</div>
          </div>
          {S.on('granted') ? <div style={{position: 'absolute', left: 330, top: 520, transform: `rotate(-14deg) scale(${lerp(1.6, 1, S.ease('granted', 8))})`, opacity: S.lin('granted', 6), border: '5px solid #c23a3a', color: '#c23a3a', borderRadius: 8, padding: '2px 14px', fontFamily: FONT, fontWeight: 900, fontSize: 40, letterSpacing: 3}}>ASSUMED</div> : null}
          {S.on('any') && S.f - S.at('any') < 42 ? FALSES.map((t, i) => (
            <div key={t} style={{position: 'absolute', left: 60 + i * 250, top: 60 + (i % 2) * 50, opacity: Math.abs(Math.sin((S.f - S.at('any') + i * 5) / 3)) > 0.4 ? 1 : 0.2, color: C.text}}>
              <GoalChip name={t} status="proved" size={30} />
            </div>
          )) : null}
        </div>
      </Fx>
      <Illus x={1660} y={250} at="bad" />
      <Lb at="granted" d={10} x={1010} y={890} s={26} c={C.dim} wt={600}>existence taken for granted: no goal</Lb>
      <Lb at="any" d={50} x={1010} y={940} s={28} c={W.invalid} wt={800}>from a false assumption, anything follows</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0703 Rolled up
export const S0703: React.FC = () => {
  const S = useS();
  const ks = ['t1', 't2', 't3', 't4', 't5', 't6', 't7', 't8'];
  const rollAt = S.at('t8') + 64;
  const close = S.f < rollAt ? 0 : interpolate(S.f, [rollAt, rollAt + 50], [0, 1], CL);
  const tie = S.f < rollAt + 46 ? 0 : interpolate(S.f, [rollAt + 46, rollAt + 60], [0, 1], CL);
  return (
    <>
      <ToolRoll open={1 - close} tie={tie} caps={ks.map(() => 1)} outY={ks.map(k => -170 * (1 - S.ease(k, 18)))} bright={ks.map(k => S.lin(k, 8) - S.lin(k, 16, 26) * 0.7)} />
      <In at="t8" d={30} x={0} y={110} w={1920} from="fade"><T s={84} w={800} center lh={1}>State, Ghosts and Loops</T></In>
      <In at="t8" d={44} x={0} y={890} w={1920} from="fade"><T s={40} w={600} c={C.gold} center>Know what each construct promises the prover.</T></In>
    </>
  );
};
