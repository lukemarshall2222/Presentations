// Scenes for section 5: Types are values too (S5-1 … S5-3)
import React from 'react';
import {cornerPin} from '@remotion/effects/corner-pin';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Editor, NopeM, Cap, Mono, TTag, typed, lerp, clamp01, txt, Tick, Jar, Bowl, INK, mix, geo, quadMatrix} from '../motifs';

const Tile: React.FC<{t: string; c?: string; s?: number; style?: React.CSSProperties}> = ({t, c = C.gold, s = 44, style}) => (
  <div style={{display: 'inline-block', ...txt(s, 800, c, true), border: `3px solid ${c}`, borderRadius: 12, padding: `2px ${s * 0.4}px`, background: mix(C.bg, c, 0.15), ...style}}>{t}</div>
);

// ---------------------------------------------------------------- S5-1 · Defining a type (cornerPin: the Str label peeled back)
export const F28: React.FC = () => {
  const S = useS();
  const s = 36, EX = 100, EY = 330;
  const G = geo(EX, EY, s);
  const LX = 1250, LY = 540, LW = 300, LH = 120;
  const a = S.at('26.80s'), b = S.at('29.44s');
  const fxOn = S.f >= a && S.f < b;
  const p = clamp01((S.f - a) / Math.max(1, b - a));
  const pe = p * p * (3 - 2 * p);
  const TR: [number, number] = [1 - 0.6 * pe, 0], BR: [number, number] = [1 - 0.75 * pe, 1 - 0.7 * pe], BL: [number, number] = [0, 1 - 0.58 * pe];
  const press = S.on('13.28s', 14) ? S.sp('13.28s', 14) : 0;
  const shown = S.on('29.44s') ? S.ease('29.44s', 12) : 0;
  const label = (
    <div style={{position: 'absolute', left: 0, top: 0, width: LW, height: LH, boxSizing: 'border-box', background: '#efe6d2', border: '2px solid #cdbf9f', borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(64, 800, '#2b2a26', true)}}>Str</div>
  );
  return (
    <>
      <H color={C.violet}>Defining a type</H>
      <Cap at="4.24s" x={EX} y={250} s={32} c={C.dim}>types are expressions too</Cap>
      <Editor x={EX} y={EY} w={880} s={s} at="8.08s" lines={[typed(S, 'def Str : Type := String', '8.08s') || ' ', {t: typed(S, 'def aStr : Str := "This is a string."', '16.08s') || ' ', at: '16.08s'}]} />
      <Tick x={G.col(37) + 10} y={G.row(1) + 4} at="19.76s" s={40} />
      {S.on('13.28s') ? (
        <>
          <In at="13.28s" x={0} y={0} from="fade"><Svg><Jar x={1180} y={330} w={440} h={560} /></Svg></In>
          <TTag x={LX + 18} y={LY + 26} t="String" at="13.28s" s={50} rot={0} />
          {shown > 0 ? <div style={{position: 'absolute', left: LX + 10, top: LY + 18, width: 270, height: 84, borderRadius: 10, boxShadow: `0 0 ${30 * shown}px ${rgba(C.teal, 0.7)}`}} /> : null}
          {press > 0 ? (
            fxOn ? (
              <Fx x={LX} y={LY} w={LW} h={LH} effects={[cornerPin({topLeft: [0, 0], topRight: TR, bottomRight: BR, bottomLeft: BL})]}>{label}</Fx>
            ) : (
              <div style={{position: 'absolute', left: LX, top: LY, width: LW, height: LH, opacity: Math.min(1, press * 1.6), transformOrigin: '0 0',
                transform: S.on('29.44s') ? quadMatrix(LW, LH, [[0, 0], [TR[0] * LW, TR[1] * LH], [BR[0] * LW, BR[1] * LH], [BL[0] * LW, BL[1] * LH]]) : `scale(${1.2 - 0.2 * press})`}}>{label}</div>
            )
          ) : null}
          <Illus x={1180} y={910} at="13.28s" />
        </>
      ) : null}
      <Cap at="24.80s" x={EX} y={620} w={1000} s={38} c={C.text} plain w8={700}>a defined name can be replaced by its definition</Cap>
      <Cap at="29.44s" x={EX} y={700} w={1000} s={32} c={C.teal}>under the Str label: String</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S5-2 · Lean says no: a numeral with nowhere to go (a conversion chart inside the cupboard door)
export const F29: React.FC = () => {
  const S = useS();
  const fan = S.on('23.12s') ? S.ease('23.12s', 18) : 0;
  const go = S.on('34.80s') ? S.ease('34.80s', 16) : 0;
  const door = S.on('29.96s') ? S.ease('29.96s', 22) : 0;
  const CX = 1040, CY = 600, CW = 640, CH = 390;
  const rows: [string, string][] = [['Nat', '31.84s'], ['Int', '32.64s'], ['Float', '33.20s']];
  const scan = S.on('34.80s') ? clamp01((S.f - S.at('34.80s', 10)) / Math.max(1, S.at('37.52s') - S.at('34.80s', 10))) : 0;
  const tags = ['Nat', 'Int', 'Float', 'UInt8'];
  const OX = 160, OY = 700;
  return (
    <>
      <H color={C.red}>Lean says no: a numeral with nowhere to go</H>
      <Editor x={100} y={250} w={780} s={32} at="2.40s" lines={[typed(S, 'def NaturalNumber : Type := Nat', '2.40s') || ' ', {t: typed(S, 'def thirtyEight : NaturalNumber := 38', '7.84s') || ' ', at: '7.84s'}]} />
      <NopeM x={910} y={250} w={910} s={28} at="13.60s"
        msg={['failed to synthesize instance of type class', '  OfNat NaturalNumber 38', 'numerals are polymorphic in Lean, but the', 'numeral `38` cannot be used …']}
        marks={[{line: 2, a: 2, b: 24, at: '16.08s', c: C.red}]} plain="no way to read 38 as a NaturalNumber" plainAt={S.at('16.08s', 14)} />
      {/* the numeral, and what it could stand for */}
      {S.on('23.12s') ? tags.map((t, i) => (
        <div key={i} style={{position: 'absolute', left: OX + 260 * fan, top: OY + (i - 1.5) * 76 * fan, opacity: 0.6 * fan * (1 - go), display: 'flex', alignItems: 'center', gap: 10}}>
          <Tile t="38" s={34} style={{opacity: 0.6}} /><span style={{...txt(28, 700, C.teal, true), border: `2px solid ${C.teal}`, borderRadius: 8, padding: '0 10px'}}>{t}</span>
        </div>
      )) : null}
      {S.on('23.12s') && !S.on('34.80s', 16) ? <Illus x={OX + 260} y={OY - 200} t="for example" at="23.12s" /> : null}
      {S.on('21.36s') ? (
        <div style={{position: 'absolute', left: lerp(OX, CX - 220, go), top: lerp(OY - 10, CY + 70 + scan * 170, go), opacity: S.lin('21.36s', 10)}}>
          <Tile t="38" s={56} />
          {go > 0 ? <div style={{marginTop: 8, opacity: go}}><span style={{...txt(24, 700, '#2b2a26', true), background: '#efe6d2', borderRadius: 6, padding: '2px 10px'}}>NaturalNumber</span></div> : null}
        </div>
      ) : null}
      {/* the cupboard and its chart */}
      {S.on('29.96s') ? (
        <>
          <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, boxSizing: 'border-box', border: `3px solid ${INK}`, borderRadius: 10, background: '#1a1d23', opacity: S.lin('29.96s', 8)}}>
            <div style={{position: 'absolute', left: 30, top: 24, right: 30, bottom: 24, background: '#efe6d2', borderRadius: 6, padding: '18px 26px', boxSizing: 'border-box'}}>
              <div style={{...txt(28, 800, '#2b2a26'), marginBottom: 14}}>how to read a numeral</div>
              {rows.map(([t, at], i) => S.on(at) ? (
                <div key={i} style={{display: 'flex', alignItems: 'center', gap: 20, height: 62, borderTop: '1.5px solid rgba(43,42,38,0.25)', opacity: S.ease(at, 10), background: scan > 0 && Math.floor(scan * 3.2) === i ? 'rgba(106,169,255,0.25)' : undefined}}>
                  <span style={{...txt(36, 700, '#1f6b62', true), width: 140, paddingLeft: 10}}>{t}</span>
                  <span style={txt(36, 800, '#2f8f5b')}>✓</span>
                </div>
              ) : null)}
              {S.on('37.52s') ? <div style={{position: 'absolute', right: 30, bottom: 14, ...txt(44, 800, C.red), opacity: S.lin('37.52s', 8)}}>✗ no match</div> : null}
            </div>
          </div>
          <div style={{position: 'absolute', left: CX, top: CY, width: CW, height: CH, perspective: 1600}}>
            <div style={{position: 'absolute', inset: 0, transformOrigin: 'left center', transform: `rotateY(${-105 * door}deg)`, background: '#2a2620', border: `3px solid ${INK}`, borderRadius: 10, opacity: door > 0.95 ? 0 : 1}}>
              <div style={{position: 'absolute', right: 30, top: CH / 2 - 30, width: 16, height: 60, borderRadius: 8, border: `2.5px solid ${INK}`}} />
            </div>
          </div>
          <Illus x={CX + CW + 12} y={CY} at="29.96s" />
        </>
      ) : null}
      {scan > 0 && scan < 1 ? <Svg><line x1={CX + 40} x2={CX + CW - 40} y1={CY + 100 + scan * 190} y2={CY + 100 + scan * 190} stroke={C.blue} strokeWidth={3} /></Svg> : null}
      <Cap at="37.52s" x={100} y={940} w={900} s={30} c={C.dim}>the chart is read by name; the label hides Nat</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S5-3 · Two fixes, and glass labels (a label made of glass; dough rising over its bowl)
export const F30: React.FC = () => {
  const S = useS();
  const swell = S.on('34.56s') ? S.ease('34.56s', S.at('35.44s') - S.at('34.56s') + 10) * (S.on('38.40s') ? 1 - S.ease('38.40s', 20) : 1) : 0;
  const glass = S.on('24.80s') ? S.sp('24.80s') : 0;
  const sight = S.on('26.88s') ? S.ease('26.88s', 16) : 0;
  const JX = 1330, JY = 520, BX = 400, BY = 860;
  return (
    <>
      <H color={C.violet}>Two fixes, and glass labels</H>
      {[0, 1].map(i => (
        <In key={i} at="1.12s" d={i * 4} x={100 + i * 880} y={240} w={840} h={250} from="up">
          <div style={{width: '100%', height: '100%', boxSizing: 'border-box', border: `2.5px dashed ${rgba(C.slate, 0.6)}`, borderRadius: 18, padding: '10px 20px'}}>
            <div style={{...txt(24, 700, C.slate), letterSpacing: 2, textTransform: 'uppercase'}}>fix {i + 1}</div>
          </div>
        </In>
      ))}
      <Mono x={130} y={300} s={26} t="def thirtyEight : NaturalNumber := (38 : Nat)" at="3.20s" under={[{a: 35, b: 45, at: '6.40s', c: C.teal}]} />
      <Tick x={130 + 46 * 15.6 + 10} y={304} at="7.52s" s={38} />
      <Cap at="10.64s" x={130} y={380} s={30} c={C.dim}>NaturalNumber is Nat, by definition</Cap>
      <In at="13.28s" x={1010} y={290} from="pop"><span style={{...txt(30, 800, C.violet, true), border: `2.5px solid ${C.violet}`, borderRadius: 10, padding: '2px 14px', background: rgba(C.violet, 0.14)}}>abbrev</span></In>
      <Cap at="13.28s" x={1180} y={294} s={26} c={C.dim}>instead of def</Cap>
      <Mono x={1010} y={350} s={28} t="abbrev N : Type := Nat" at="15.44s" />
      <Mono x={1010} y={400} s={28} t="def thirtyNine : N := 39" at="20.24s" />
      <Tick x={1010 + 25 * 16.8 + 10} y={404} at="20.24s" d={8} s={38} />
      {/* the glass label */}
      {S.on('24.80s') ? (
        <>
          <In at="24.80s" x={0} y={0} from="fade"><Svg><Jar x={JX} y={JY} w={260} h={380} /></Svg></In>
          <TTag x={JX + 50} y={JY + 200} t="Nat" at="24.80s" s={48} rot={0} />
          <div style={{position: 'absolute', left: JX + 30, top: JY + 160, width: 200, height: 150, borderRadius: 12, border: `2.5px solid ${rgba('#ffffff', 0.6)}`, background: 'linear-gradient(135deg, rgba(255,255,255,0.16), rgba(255,255,255,0.04) 60%, rgba(255,255,255,0.12))', opacity: Math.min(1, glass * 1.5), transform: `scale(${1.2 - 0.2 * glass})`}}>
            <div style={{position: 'absolute', left: 12, top: 6, ...txt(36, 800, rgba('#ffffff', 0.85), true)}}>N</div>
          </div>
          <Illus x={JX} y={JY - 50} at="24.80s" />
          <Cap at="24.80s" x={JX - 260} y={JY + 40} w={240} s={28} c={C.dim}>a label made of glass</Cap>
        </>
      ) : null}
      {S.on('26.88s') ? (
        <>
          <In at="26.88s" x={JX + 330} y={JY + 200} from="right"><Tile t="39" s={48} /></In>
          <Svg><line x1={JX + 320} y1={JY + 236} x2={lerp(JX + 320, JX + 60, sight)} y2={JY + 236} stroke={C.gold} strokeWidth={3.5} strokeDasharray="10 8" /></Svg>
        </>
      ) : null}
      <Cap at="30.56s" x={980} y={950} w={840} s={34} c={C.teal} plain w8={700}>reducible: always unfolded</Cap>
      {/* the dough */}
      {S.on('s3') ? (
        <>
          <div style={{position: 'absolute', left: BX - 190 * (1 + 4.2 * swell), top: BY - 50 - 360 * swell * 1.0, width: 380 * (1 + 4.2 * swell), height: 110 + 440 * swell, borderRadius: '50% 50% 30% 30% / 70% 70% 30% 30%', background: 'radial-gradient(ellipse at 50% 40%, #f2e3c4, #d9c49a)', opacity: S.lin('s3', 10), display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
            <div style={{...txt(30 + 24 * swell, 700, '#5a4a30', swell < 0.25), textAlign: 'center', whiteSpace: 'normal', width: '80%'}}>{swell < 0.25 ? 'N' : swell < 0.6 ? 'unfolded … unfolded …' : 'unfolded … unfolded … unfolded … unfolded … unfolded …'}</div>
          </div>
          <Svg><Bowl cx={BX} y={BY} w={460} h={130} /></Svg>
          <Illus x={BX - 230} y={BY + 140 - 20} at="s3" />
          <Cap at="34.56s" x={BX + 260} y={BY + 20} s={28} c={C.dim} out="35.44s">balloons…</Cap>
        </>
      ) : null}
    </>
  );
};
void FONT; void MONO; void Arrow;
