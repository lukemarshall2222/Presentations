// Scenes for section 0: Cold open
import React from 'react';
import {lensBlur} from '@remotion/effects/lens-blur';
import {C, M, MONO, H, Svg, Arrow, rgba, useS, rnd} from '../kit';
import {ErrBlock} from '../verus';
import {Fx, Illus} from '../fx';
import {PCode, pcXY, Cells, Inst, Cap, QBadge, ResLine, lerp, txt, useFade} from '../motifs';
import {Mark} from '../verus';

// ---------------------------------------------------------------- F01 Same fact, two answers
const TRIG = '        forall|i: int| 0 <= i < s.len() ==> #[trigger] is_even(s[i]),';
/** The definition as a card folded in half: closed it reads is_even(x); open, x % 2 == 0. */
const Note: React.FC<{x: number; y: number; open: number; w?: number; inner?: number; o?: number}> = ({x, y, open, w = 400, inner = 1, o = 1}) => {
  const h = 84;
  const ang = lerp(-180, 0, open);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, perspective: 1400, opacity: o}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: w, height: h, borderRadius: '0 0 12px 12px', background: rgba(C.violet, 0.16), border: `2.5px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <span style={{...txt(32, 700, C.text, true), opacity: inner}}>x % 2 == 0</span>
      </div>
      <div style={{position: 'absolute', left: 0, top: -h, width: w, height: h, transformOrigin: '50% 100%', transform: `rotateX(${ang}deg)`, transformStyle: 'preserve-3d'}}>
        <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', borderRadius: '12px 12px 0 0', background: '#2a2540', border: `2.5px solid ${C.violet}`, borderBottom: `1px dashed ${rgba(C.violet, 0.6)}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={txt(26, 600, C.dim, true)}>is_even(x) means</span>
        </div>
        <div style={{position: 'absolute', inset: 0, backfaceVisibility: 'hidden', transform: 'rotateX(180deg)', borderRadius: '0 0 12px 12px', background: '#2a2540', border: `2.5px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <span style={txt(34, 700, C.violet, true)}>is_even(x)</span>
        </div>
      </div>
    </div>
  );
};

export const F01: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const PX = 100, PY = 240, PW = 1200, s = 26;
  const back = S.ease('s3', 20); // the code steps back for the side-by-side
  const lines = [
    {t: 'proof fn test_use_forall(s: Seq<int>)', m: 'p' as const},
    {t: '    requires', m: 'p' as const},
    {t: '        5 <= s.len(),', m: 'p' as const},
    {t: TRIG, m: 'p' as const},
    {t: '{'},
    {t: '    assert(is_even(s[3]));', m: 'p' as const, at: 's1', tw: true, ok: '14.1s'},
    {t: '    assert(is_even(s[3]));', m: 'p' as const, at: 's2', out: '22.6s', o: 0.45},
    {t: '    assert(s[3] % 2 == 0);', m: 'p' as const, at: '22.6s', row: 6, bad: '27.5s', u: [{a: 11, b: 24, at: '27.5s'}]},
    {t: '}', row: 7},
  ];
  // the inside of the note travels into the copied line on "so"
  const fly = S.ease('21.9s', 22);
  const l7 = pcXY(PX, PY, s, 7, 11);
  const nX = 1360, nY = 650;
  const bridge = S.ease('30.2s', 26);
  const noteX = lerp(nX, 740, bridge), noteY = lerp(nY, 860, bridge);
  return (
    <>
      <H color={C.violet}>Same fact, two answers</H>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.6 * back}}>
        <PCode x={1310} y={PY} w={510} s={22} at={0} lines={[{t: 'spec fn is_even(i: int) -> bool {', m: 's'}, {t: '    i % 2 == 0', m: 's'}, {t: '}', m: 's'}]} />
        <PCode x={PX} y={PY} w={1180} s={s} at={8} lines={lines} h={pcH9(s)} />
        {/* the cell row, with its promise flicking on */}
        <Cells x={1330} y={420} n={5} cw={86} h={64} cell={i => ({
          bd: S.on('11.2s') && i === 3 ? C.text : undefined,
          txt: <span style={{...txt(24, 700, C.violet, true), opacity: S.lin(`${(5.8 + i * 0.85).toFixed(1)}s`, 6)}}>even</span>,
        })} />
        <ResLine x={PX} y={PY + pcH9(s) + 22} at="14.1s" out="27.5s" v={2} e={0} />
        <ErrBlock x={PX} y={PY + pcH9(s) + 18} w={760} at="27.5s" msg="assertion failed" src="    assert(s[3] % 2 == 0);" caret={[11, 13]} results={[1, 1]} />
      </div>
      {/* the folded definition note */}
      {S.on('19.0s') ? <Note x={noteX - (noteX === nX ? 0 : 0)} y={noteY} open={S.ease('19.0s', 24)} inner={1 - fly * (1 - bridge)} o={1} /> : null}
      {fly > 0 && fly < 1 && !S.on('s3') ? (
        <div style={{position: 'absolute', left: lerp(nX + 105, l7.x, fly), top: lerp(nY + 20, l7.y + 4, fly), ...txt(lerp(32, 26, fly), 700, C.violet, true)}}>{fly < 0.5 ? 'x % 2 == 0' : 's[3] % 2 == 0'}</div>
      ) : null}
      <Illus x={lerp(1360, 1600, bridge)} y={lerp(nY + 100, 940, bridge)} at="19.0s" t="illustration" />
      {/* s3: the two lines side by side, the note a bridge between them */}
      <div style={{position: 'absolute', left: 100, top: 850, opacity: fade('s3'), padding: '14px 22px', borderRadius: 12, background: '#111318', border: `2px solid ${C.line}`, ...txt(30, 500, C.text, true)}}>assert(is_even(s[3]));</div>
      <div style={{position: 'absolute', left: 1240, top: 850, opacity: fade('s3'), padding: '14px 22px', borderRadius: 12, background: '#111318', border: `2px solid ${C.line}`, ...txt(30, 500, C.text, true)}}>assert(s[3] % 2 == 0);</div>
      {S.on('s3') ? (
        <Svg>
          <line x1={540} y1={900} x2={740} y2={900} stroke={C.violet} strokeWidth={4} strokeDasharray="10 8" opacity={bridge} />
          <line x1={1140} y1={900} x2={1240} y2={900} stroke={C.violet} strokeWidth={4} strokeDasharray="10 8" opacity={bridge} />
        </Svg>
      ) : null}
      <Cap x={940} y={722} w={600} center at="30.2s" s={28} c={C.violet}>same fact, by definition</Cap>
      <Mark x={40} y={862} kind="ok" s={52} at="32.7s" />
      <Mark x={1830} y={862} kind="bad" s={52} at="32.7s" />
      {S.on('37.1s') ? <QBadge x={940} y={1004 - 30} s={56} o={S.ease('37.1s', 12)} /> : null}
      <Cap x={980} y={952} at="37.1s" s={28} c={C.gold}>what did the solver see?</Cap>
    </>
  );
};
const pcH9 = (s: number) => Math.round(s * 0.5) + 8 * Math.round(s * 1.5) + s * 0.5;

// ---------------------------------------------------------------- F02 Title card
type FC = {i: number; x: number; y: number; z: number};
const FIELD: FC[] = (() => {
  const out: FC[] = [];
  const is = [-3, -2, -1, 0, 1, 2, 4, 5, 6, 7, 3, 9, 10, 11, 12, -4, 13, 14, 15, -5, 16, 17];
  is.slice(0, 21).forEach((i, k) => {
    const z = 0.88 + rnd('fz' + k) * 0.25, col = k % 3, row = Math.floor(k / 3);
    out.push({i, x: 70 + col * 600 + rnd('fx' + k) * Math.max(0, 560 - 545 * z), y: 190 + row * 112 + rnd('fy' + k) * 40, z});
  });
  return out;
})();
const instT = (i: number) => `0 <= ${i} < s.len() ==> is_even(s[${i}])`;
export const F02: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const drift = (S.f / 30) * 1.5;
  const blurOn = S.on('5.9s') && !S.on('13.2s');
  const r = 16 * S.ease('5.9s', 20);
  const fieldO = 1 - S.ease('s2', 40);
  const tBlur = S.on('s2') && !S.on('13.1s') ? 16 * (1 - S.ease('s2', 48)) : 0;
  const rack = S.ease('10.2s', 18);
  const pt = {x: FIELD[10].x, y: FIELD[10].y};
  const field = (
    <>
      {FIELD.map((c, k) => (
        <Inst key={k} x={c.x + (k === 10 ? 0 : drift * c.z * (k % 2 ? 1 : -1))} y={c.y} t={instT(c.i)} s={Math.round(22 * c.z)} o={(0.3 + 0.7 * (c.z - 0.88) * 4) * Math.min(1, S.lin(0, 20, k * 2)) * (k === 10 ? 1 - rack : 1)} />
      ))}
    </>
  );
  return (
    <>
      <div style={{position: 'absolute', inset: 0, opacity: fieldO}}>
        <Fx x={0} y={0} w={1920} h={1080} effects={blurOn ? [lensBlur({radius: r, samples: 96, irisRoundness: 1})] : []}>{field}</Fx>
        {/* the instance for i = 3, racked into focus where the proof points */}
        <Inst x={pt.x} y={pt.y} t={instT(3)} s={30} o={rack} c={C.text} glow={C.text} circ={[[5, 6], [31, 32]]} />
        <Cap x={100} y={160} at="3.0s" out="s2" s={30} c={C.dim}>one for every i</Cap>
        <Illus x={1600} y={160} at="3.0s" />
        {/* the proof line in the sharp foreground */}
        {S.on('s1') ? (
          <div style={{position: 'absolute', left: lerp(-700, 160, S.ease('s1', 22)), top: 880, padding: '16px 26px', borderRadius: 14, background: '#111318', border: `2px solid ${C.teal}`, boxShadow: '0 20px 50px rgba(0,0,0,0.7)', ...txt(36, 500, C.text, true)}}>
            <span style={{color: M.pf, fontWeight: 700}}>assert</span>(<span style={{color: S.on('10.2s') ? C.gold : C.text, fontWeight: S.on('10.2s') ? 700 : 500}}>is_even(s[3])</span>);
          </div>
        ) : null}
        {S.on('10.2s') ? <Svg><Arrow x1={478} y1={880} x2={pt.x + 200} y2={pt.y + 56} at="10.2s" color={C.gold} w={3} bend={-60} head={false} dur={12} /></Svg> : null}
      </div>
      {S.on('s2') ? (
        <Fx x={0} y={300} w={1920} h={420} effects={tBlur > 0.3 ? [lensBlur({radius: tBlur, samples: 96, irisRoundness: 1})] : []}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 90, textAlign: 'center', opacity: S.lin('s2', 16), ...txt(128, 800, C.text)}}>What the Solver Sees</div>
        </Fx>
      ) : null}
      <Cap x={960} y={600} w={1400} center at="14.9s" s={40} c={C.dim} wt={500}>which instances it uses, and how to choose them</Cap>
      {fade('s2') > 0 ? <div style={{position: 'absolute', left: 860, top: 690, width: 200 * S.ease('14.9s', 20), height: 6, borderRadius: 3, background: C.blue, opacity: S.lin('14.9s', 10)}} /> : null}
    </>
  );
};
