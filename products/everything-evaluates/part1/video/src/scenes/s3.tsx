// Scenes for section 3: Types (S3-1 … S3-5)
import React from 'react';
import {dotGrid} from '@remotion/effects/dot-grid';
import {C, FONT, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Editor, NopeM, Cap, Mono, TTag, typed, lerp, clamp01, txt, Tick, Jar, Plate, INK, mix} from '../motifs';

const Tile: React.FC<{t: string; c?: string; s?: number; style?: React.CSSProperties}> = ({t, c = C.gold, s = 44, style}) => (
  <div style={{display: 'inline-block', ...txt(s, 800, c, true), border: `3px solid ${c}`, borderRadius: 12, padding: `2px ${s * 0.45}px`, background: mix(C.bg, c, 0.15), ...style}}>{t}</div>
);

// ---------------------------------------------------------------- S3-1 · Four jobs of a type (dotGrid: memory behind the jar)
export const F17: React.FC = () => {
  const S = useS();
  const a = S.at('6.32s'), b = S.at('s2', 14);
  const fxOn = S.f >= a && S.f < b;
  const fo = clamp01((S.f - a) / 12) * (1 - clamp01((S.f - S.at('s2')) / 14));
  const row = S.on('7.28s') ? S.lin('7.28s', 8) : 0;
  const JX = 660, JY = 250, JW = 600, JH = 720;
  const rules = S.on('3.44s') ? S.ease('3.44s', 16) : 0;
  const lines: [string, string, string, string][] = [
    ['storage', 'how it sits in memory', '6.32s', C.teal], ['contents', 'what you meant', '9.96s', C.teal],
    ['warnings', 'mistakes ruled out', '17.92s', C.teal], ['routine code', 'written for you', '24.40s', C.teal],
  ];
  const settle = S.on('15.28s') ? S.ease('15.28s', 16) : 0;
  const outline = S.on('12.16s') ? S.ease('12.16s', 16) : 0;
  const bump = S.on('19.12s') ? Math.sin(Math.PI * Math.min(1, S.lin('19.12s', 30))) : 0;
  return (
    <>
      <H color={C.teal}>Four jobs of a type</H>
      {fxOn && fo > 0.001 ? (
        <Fx x={100} y={220} w={1720} h={800} style={{opacity: fo}} effects={[dotGrid({dotSize: 12, gridSize: 40, invert: false})]}>
          <div style={{position: 'absolute', inset: 0, background: rgba(C.slate, 0.55)}} />
          <div style={{position: 'absolute', left: 0, width: 1720, top: 320 - 20, height: 40, background: C.gold, opacity: row}} />
        </Fx>
      ) : null}
      {S.on('6.32s') && !S.on('s2', 14) ? <Cap at="6.32s" x={110} y={460} w={500} s={28} c={C.dim}>memory cells</Cap> : null}
      {S.on('7.28s') && !S.on('s2', 14) ? <Cap at="7.28s" x={110} y={565} w={500} s={28} c={C.gold}>where the value sits</Cap> : null}
      <In at="1.68s" x={0} y={0} from="fade"><Svg><Jar x={JX} y={JY} w={JW} h={JH} fill="#1a1d23" /></Svg></In>
      {/* the contents, and a teal outline drawn round them */}
      {S.on('1.68s') ? (
        <div style={{position: 'absolute', left: 860 + 50 * (1 - settle), top: 370 - 10 * (1 - settle), transform: `rotate(${-8 * (1 - settle)}deg)`, opacity: S.lin('1.68s', 12)}}>
          <Tile t="value" s={40} />
        </div>
      ) : null}
      {outline > 0 ? <Svg><rect x={830} y={352} width={260} height={100} rx={16} fill="none" stroke={C.teal} strokeWidth={3} strokeDasharray={`${720 * outline} 720`} /></Svg> : null}
      <Tick x={1105} y={370} at="15.28s" s={44} />
      {/* the label */}
      <In at="1.68s" x={JX + 40} y={480} w={JW - 80} h={440} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', background: '#efe6d2', borderRadius: 10, boxShadow: '0 6px 18px rgba(0,0,0,0.4)', position: 'relative'}}>
          {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: 24, top: 100 + i * 98, height: 2, width: (JW - 128) * rules, background: rgba('#2b2a26', 0.35)}} />)}
          {lines.map(([k, v, at], i) => S.on(at) ? (
            <div key={i} style={{position: 'absolute', left: 26, top: 40 + i * 98, opacity: S.ease(at, 12), ...txt(30, 500, '#2b2a26')}}>
              <span style={{fontWeight: 800, color: '#1f6b62'}}>{k}:</span> {v}
            </div>
          ) : null)}
        </div>
      </In>
      {/* warnings: a number and a string that won't add */}
      {S.on('19.12s') ? (
        <>
          <div style={{position: 'absolute', left: 140 + 120 * bump, top: 640}}><Tile t="1" /></div>
          <div style={{position: 'absolute', left: 420 - 120 * bump, top: 640}}><Tile t={'"a"'} /></div>
          {bump > 0.85 ? <div style={{position: 'absolute', left: 320, top: 620, ...txt(48, 800, C.red)}}>✗</div> : null}
          <Illus x={140} y={590} at="19.12s" />
        </>
      ) : null}
      <Cap at="21.60s" x={140} y={740} s={32} c={C.dim}>fewer tests</Cap>
      <Cap at="31.36s" x={100} y={840} w={520} s={28} c={C.dim} out="33.52s">a type can even say: this sort returns a reordering of its input</Cap>
      {S.on('1.68s') ? <Illus x={JX + JW + 30} y={940} at="1.68s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-2 · Every value wears a type tag (a pantry shelf of Nat jars with no end)
export const F18: React.FC = () => {
  const S = useS();
  const line = typed(S, '#eval (1 + 2 : Nat)', '10.72s');
  const pan = S.on('24.64s') ? S.ease('24.64s', 60) : 0;
  const shelf = S.on('21.44s') ? S.ease('21.44s', 20) : 0;
  const SY = 900, JW = 130, JH = 190, SP = 190;
  const jarAt = (k: number) => (k === 0 ? S.at('22.80s') : k === 1 ? S.at('23.60s') : k === 2 ? S.at('24.12s') : S.at('24.64s', (k - 3) * 4));
  return (
    <>
      <H color={C.teal}>Every value wears a type tag</H>
      <Editor x={100} y={250} w={560} s={42} at="8.88s" lines={[line || ' ']} marks={[{at: '12.88s', line: 1, a: 13, b: 18, c: C.teal}]}
        info={{w: 240, at: 's1', reps: [{line: 1, at: '15.04s', t: '3'}]}} />
      {/* s2: a jar with a 3, and its tag */}
      {S.on('17.04s') ? (
        <>
          <In at="17.04s" x={0} y={0} from="pop"><Svg><Jar x={1150} y={240} w={210} h={270} /></Svg></In>
          <In at="17.04s" x={1225} y={350} from="pop"><div style={txt(64, 800, C.gold, true)}>3</div></In>
          <TTag x={1180} y={440} at="18.40s" s={34} />
          <Illus x={1390} y={250} at="17.04s" />
        </>
      ) : null}
      {shelf > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${-1150 * pan}px)`}}>
            <Svg>
              <rect x={-40 + (1 - shelf) * -1500} y={SY} width={4200} height={20} rx={4} fill="#2a2620" stroke={rgba(INK, 0.7)} strokeWidth={3} />
              {Array.from({length: 16}, (_, k) => k).filter(k => S.f >= jarAt(k)).map(k => {
                const p = clamp01((S.f - jarAt(k)) / 8);
                return <g key={k} opacity={p} transform={`translate(0 ${(1 - p) * -30})`}><Jar x={150 + k * SP} y={SY - JH} w={JW} h={JH} /></g>;
              })}
            </Svg>
            {Array.from({length: 16}, (_, k) => k).filter(k => S.f >= jarAt(k)).map(k => (
              <React.Fragment key={k}>
                <div style={{position: 'absolute', left: 150 + k * SP, top: SY - JH + 50, width: JW, textAlign: 'center', ...txt(48, 800, C.gold, true), opacity: clamp01((S.f - jarAt(k)) / 8)}}>{k}</div>
                <TTag x={150 + k * SP + 16} y={SY - 70} at={jarAt(k)} s={24} />
              </React.Fragment>
            ))}
          </div>
        </div>
      ) : null}
      <Cap at="25.76s" x={1380} y={600} w={440} s={44} c={C.teal} plain w8={800}>no largest …</Cap>
      <Cap at="28.76s" x={100} y={600} w={900} s={34} c={C.dim}>the default type for a number like 3</Cap>
      {shelf > 0 ? <Illus x={100} y={940} at="21.44s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S3-3 · Subtraction that stops at zero (an egg tray that empties and stops)
export const F19: React.FC = () => {
  const S = useS();
  const TX = 1120, TY = 330; // tray
  const lift = S.on('5.04s') ? S.ease('5.04s', 26) : 0;
  const emptyT = S.on('6.96s');
  const drift = S.on('7.92s') ? S.ease('7.92s', 22) : 0;
  const nl = S.on('11.28s') ? S.ease('11.28s', 18) : 0;
  const NX = 1060, NW = 660, NY = 660, nx = (v: number) => NX + ((v + 3) / 6) * NW;
  const dotV = S.on('15.44s') ? lerp(1, -1, S.ease('15.44s', 20)) : 1;
  const roll = S.on('21.36s') ? S.lin('21.36s', 30) : 0;
  const tv = !S.on('18.08s') ? '' : roll < 0.33 ? '1' : roll < 0.66 ? '0' : '4294967295';
  const bright = S.on('27.44s') ? Math.sin(Math.PI * S.lin('27.44s', 20)) : 0;
  return (
    <>
      <H color={C.teal}>Subtraction that stops at zero</H>
      <Editor x={100} y={250} w={520} s={38} at="0.40s" lines={['#eval (1 - 2 : Nat)', {t: '#eval (1 - 2 : Int)', at: '11.28s'}]}
        info={{w: 220, at: '6.96s', reps: [{line: 1, at: '6.96s', t: '0'}, {line: 2, at: '15.44s', t: '-1'}]}} />
      {/* the egg tray */}
      {S.on('3.76s') ? (
        <>
          <In at="3.76s" x={0} y={0} from="fade">
            <Svg>
              <path d={`M${TX},${TY} L${TX + 420},${TY} L${TX + 400},${TY + 90} L${TX + 20},${TY + 90} Z`} fill="#22252c" stroke={INK} strokeWidth={3.5} strokeLinejoin="round" />
              {[0, 1, 2].map(i => <ellipse key={i} cx={TX + 90 + i * 120} cy={TY + 8} rx={48} ry={16} fill="#111318" stroke={rgba(INK, 0.6)} strokeWidth={2.5} />)}
            </Svg>
          </In>
          <Svg>
            {/* the one egg, lifted out with the first dashed outline */}
            <ellipse cx={TX + 90} cy={TY - 24 - 120 * lift} rx={36} ry={46} fill="#efe6d2" stroke={INK} strokeWidth={2.5} opacity={emptyT ? 1 - S.lin('6.96s', 10) : S.lin('3.76s', 10)} />
            {lift > 0 ? [0, 1].map(i => <ellipse key={i} cx={TX + 90 + i * 120} cy={TY - 24 - 120 * lift} rx={40} ry={50} fill="none" stroke={i ? C.red : C.slate} strokeWidth={3} strokeDasharray="8 8" opacity={(emptyT ? 1 - S.lin('6.96s', 12) : 1) * Math.min(1, lift * 2)} />) : null}
          </Svg>
          <TTag x={TX + 440} y={TY + 20} at="3.76s" s={32} />
          {emptyT ? <div style={{position: 'absolute', left: TX + 180, top: TY + 110, ...txt(72, 800, C.gold, true), opacity: S.lin('6.96s', 10), textShadow: bright > 0 ? `0 0 ${30 * bright}px ${rgba(C.gold, 0.9)}` : undefined, transform: `scale(${1 + 0.2 * bright})`}}>0</div> : null}
          <Illus x={TX + 440} y={TY - 50} at="3.76s" />
        </>
      ) : null}
      {S.on('7.92s') ? (
        <div style={{position: 'absolute', left: lerp(1800, TX + 290, drift), top: TY + 120, ...txt(56, 700, C.slate, true), opacity: Math.min(1, drift * 2)}}>
          -1{drift > 0.9 ? <span style={{position: 'absolute', left: -6, top: '48%', height: 5, width: 80 * S.ease('7.92s', 8, 20), background: C.red, borderRadius: 3}} /> : null}
        </div>
      ) : null}
      <Cap at="7.92s" d={20} x={TX + 400} y={TY + 140} s={32} c={C.red} plain w8={700}>no negatives</Cap>
      <Cap at="25.12s" x={TX + 440} y={TY + 80} w={340} s={26} c={C.teal}>no largest to wrap to</Cap>
      {/* the Int number line */}
      {nl > 0 ? (
        <div style={{opacity: nl, transform: `translateX(${(1 - nl) * 60}px)`}}>
          <Svg>
            <line x1={NX - 20} y1={NY} x2={NX + NW + 20} y2={NY} stroke={C.teal} strokeWidth={4} strokeLinecap="round" />
            {[-3, -2, -1, 0, 1, 2, 3].map(v => <g key={v}><line x1={nx(v)} x2={nx(v)} y1={NY - 12} y2={NY + 12} stroke={C.teal} strokeWidth={3} /><text x={nx(v)} y={NY + 50} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={30}>{v < 0 ? `−${-v}` : v}</text></g>)}
            {S.on('13.28s') ? <circle cx={nx(dotV)} cy={NY} r={16} fill={C.gold} opacity={S.lin('13.28s', 8)} /> : null}
          </Svg>
          <TTag x={NX + NW + 30} y={NY - 26} at="11.28s" t=": Int" s={30} />
        </div>
      ) : null}
      {/* the C timer */}
      {S.on('18.08s') ? (
        <In at="18.08s" x={120} y={640} w={760} from="up">
          <div style={{boxSizing: 'border-box', width: 760, borderRadius: 30, border: `3px solid ${C.slate}`, background: '#1b1e24', padding: '22px 30px'}}>
            <div style={{...txt(24, 700, C.slate), letterSpacing: 2, textTransform: 'uppercase'}}>kitchen timer · C, unsigned, 32-bit</div>
            <div style={{marginTop: 14, borderRadius: 12, background: '#0c1310', border: `2px solid ${rgba(C.slate, 0.5)}`, padding: '8px 24px', textAlign: 'right', ...txt(68, 700, tv.length > 2 ? C.red : C.slate, true)}}>{tv}</div>
          </div>
        </In>
      ) : null}
      {S.on('18.08s') ? <Illus x={120} y={596} at="18.08s" /> : null}
      <Cap at="21.36s" d={22} x={120} y={900} w={760} s={28} c={C.dim}>1 − 2 wraps round to the largest number</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-4 · #check reads the tag (a sealed jar read, then a jar tipped out)
export const F20: React.FC = () => {
  const S = useS();
  const sweep = S.on('18.08s') ? S.lin('18.08s', 22) : 0;
  const tip = S.on('20.24s') ? S.ease('20.24s', 14) : 0;
  const out = S.on('20.24s') ? S.ease('20.24s', 16, 8) : 0;
  const JX = 760, JY = 560, JW = 240, JH = 330;
  return (
    <>
      <H color={C.blue}>#check reads the tag</H>
      <Editor x={100} y={250} w={560} s={40} at="4.00s" lines={[typed(S, '#check (1 - 2 : Int)', '5.20s') || ' ']}
        info={{w: 440, at: '8.88s', reps: [{line: 1, at: '8.88s', t: <span><span style={{color: C.text}}>1 - 2</span><span style={{color: C.teal}}> : Int</span></span>}]}} />
      {S.on('14.24s') ? (
        <div style={{position: 'absolute', left: 710, top: 450, opacity: 0.6 * S.lin('14.24s', 10), ...txt(44, 600, C.dim, true)}}>
          -1<span style={{position: 'absolute', left: -6, top: '48%', height: 4, width: 66 * S.ease('14.24s', 10, 8), background: C.red, borderRadius: 2}} />
          <span style={{...txt(26, 500, C.dim), fontStyle: 'italic', marginLeft: 24}}>never computed</span>
        </div>
      ) : null}
      {S.on('s2') ? (
        <>
          <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transformOrigin: `${JX + JW}px ${JY + JH}px`, transform: `rotate(${75 * tip}deg)`}}>
            <In at="s2" x={0} y={0} from="fade"><Svg><Jar x={JX} y={JY} w={JW} h={JH} fill="#2a2620" /></Svg></In>
            <TTag x={JX + 40} y={JY + 160} t=": Int" at="s2" s={40} rot={0} />
            {sweep > 0 && sweep < 1 ? <div style={{position: 'absolute', left: JX + 30 + 190 * sweep, top: JY + 140, width: 4, height: 100, background: C.blue, boxShadow: `0 0 14px ${C.blue}`}} /> : null}
          </div>
          {S.on('20.24s') ? (
            <>
              <Svg><Plate cx={1300} cy={880} r={170} o={S.lin('20.24s', 8)} /></Svg>
              <div style={{position: 'absolute', left: lerp(JX + JW + 40, 1240, out), top: lerp(JY + JH - 60, 800, out), opacity: Math.min(1, out * 2)}}><Tile t="-1" s={54} /></div>
            </>
          ) : null}
          <Illus x={JX} y={JY - 60} at="s2" />
        </>
      ) : null}
      <Cap at="18.08s" x={140} y={660} s={42} c={C.blue} plain w8={800}>#check reads the tag</Cap>
      <Cap at="20.72s" x={1500} y={800} s={42} c={C.gold} plain w8={800}>#eval opens it</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S3-5 · Lean says no: a type mismatch (a two-jar tray refused by a one-jar holder)
export const F21: React.FC = () => {
  const S = useS();
  const low = S.on('19.04s') ? S.ease('19.04s', 18) : 0;
  const rock = S.on('20.16s') ? Math.sin(S.lin('20.16s', 40) * Math.PI * 3) * (1 - S.lin('20.16s', 40)) * 7 : 0;
  const HX = 520, HY = 850; // the holder ring's centre
  return (
    <>
      <H color={C.red}>Lean says no: a type mismatch</H>
      <Editor x={100} y={250} w={840} s={30} at="2.92s" lines={[typed(S, '#check String.append ["hello", " "] "world"', '5.20s') || ' ']}
        marks={[{at: '6.88s', line: 1, a: 21, b: 35, c: C.gold}]} />
      <NopeM x={980} y={250} w={840} s={30} at="11.60s"
        msg={['Application type mismatch: The argument', '  ["hello", " "]', 'has type', '  List String', 'but is expected to have type', '  String']}
        marks={[{line: 4, a: 2, b: 13, at: '15.12s'}, {line: 6, a: 2, b: 8, at: '17.68s'}]} plain="a list, where one string is expected" plainAt="s2" />
      {S.on('s2') ? (
        <>
          <In at="s2" x={0} y={0} from="fade">
            <Svg>
              <rect x={HX - 150} y={HY + 10} width={300} height={40} rx={8} fill="#22252c" stroke={INK} strokeWidth={3} />
              <ellipse cx={HX} cy={HY} rx={90} ry={24} fill="#111318" stroke={INK} strokeWidth={4} />
            </Svg>
          </In>
          <TTag x={HX + 170} y={HY - 10} t="String" at="s2" s={30} rot={0} />
          <div style={{position: 'absolute', left: HX - 170, top: lerp(470, HY - 210, low), width: 340, transformOrigin: '50% 100%', transform: `rotate(${rock}deg)`, opacity: S.on('19.04s') ? S.lin('19.04s', 8) : 0}}>
            <svg width={340} height={200} style={{display: 'block'}}>
              <Jar x={40} y={10} w={110} h={160} />
              <Jar x={190} y={10} w={110} h={160} />
              <rect x={10} y={170} width={320} height={24} rx={6} fill="#2a2620" stroke={INK} strokeWidth={3} />
            </svg>
            <TTag x={60} y={70} t="List String" at="19.04s" s={26} rot={0} />
          </div>
          <Tick x={HX + 200} y={HY - 160} at="20.16s" d={10} ok={false} s={60} />
          <Illus x={HX - 170} y={HY + 80} at="s2" />
        </>
      ) : null}
      <Cap at="22.36s" x={900} y={820} s={44} c={C.green} plain w8={800}>caught before it runs</Cap>
    </>
  );
};
void FONT; void Mono;
