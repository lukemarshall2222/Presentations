// Scenes for section 9: Computation
import React from 'react';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {C, M, FONT, MONO, H, Svg, Ring, rgba, useS} from '../kit';
import {ErrBlock, Mark, Term} from '../verus';
import {Fx, Illus} from '../fx';
import {Code, Lbl, lerp, mx, tx, Strip, Mach, Tok} from '../motifs';

const STRIP = ['arithmetic'];
const POW = [
  'spec fn pow(base: nat, exp: nat) -> nat',
  '    decreases exp,',
  '{',
  '    if exp == 0 { 1 } else { base * pow(base, (exp - 1) as nat) }',
  '}',
];

/** The interpreter, drawn as a small calculator. */
const Calc: React.FC<{x: number; y: number; s?: number; o?: number; lit?: boolean}> = ({x, y, s = 1, o = 1, lit}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 120 * s, height: 160 * s, opacity: o, borderRadius: 14 * s, background: 'linear-gradient(180deg, #3d4350, #2b3039)', border: `3px solid ${C.violet}`, boxSizing: 'border-box'}}>
    <div style={{position: 'absolute', left: 12 * s, top: 12 * s, width: 90 * s, height: 34 * s, borderRadius: 6 * s, background: lit ? rgba(C.green, 0.35) : '#151a14', border: `1.5px solid ${rgba(C.violet, 0.6)}`}} />
    <div style={{position: 'absolute', left: 12 * s, top: 56 * s, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 7 * s, width: 90 * s}}>
      {Array.from({length: 9}, (_, i) => <div key={i} style={{height: 22 * s, borderRadius: 4 * s, background: i === 8 ? rgba(C.violet, 0.7) : '#4b5260'}} />)}
    </div>
  </div>
);

// ---------------------------------------------------------------- F25 Compute, don't search
export const F25: React.FC = () => {
  const S = useS();
  // the fold display, in the region (1190, 330) .. (1790, 750)
  const FX = 1160, FY = 300, FW = 660, FH = 480, CX = 330, CY = 250;
  const d0 = S.at('16.1s'), d1 = S.at('16.6s');
  const dive = S.lin('16.1s', d1 - d0);
  const diving = S.f >= d0 && S.f < d1;
  const blur = Math.sin(Math.PI * dive) * 80;
  const opened = S.on('8.0s'), back = S.on('17.3s');
  const box = (k: number, z: number, key: string, grey?: boolean) => {
    const g = Math.pow(0.6, 8 - k) * z;
    const w = 600 * g, h = 420 * g;
    if (w > 9000 || w < 3) return null;
    return (
      <g key={key}>
        <rect x={CX - w / 2} y={CY - h / 2} width={w} height={h} rx={14 * g} fill={rgba(grey ? '#20242c' : C.violet, grey ? 0.9 : 0.07)} stroke={grey ? C.dim : C.violet} strokeWidth={3} strokeDasharray={grey ? '10 8' : undefined} />
        <text x={CX - w / 2 + 18 * g} y={CY - h / 2 + 42 * g} fill={grey ? C.dim : C.violet} fontFamily={MONO} fontSize={dive === 0 ? Math.max(24, 30 * g) : 30 * g} fontWeight={700}>{k === 0 && dive > 0.6 ? 'pow(2, 0) = 1' : `pow(2, ${k})`}</text>
      </g>
    );
  };
  const ladderAt = (k: number) => (k === 0 ? S.at('17.3s') : k === 8 ? S.at('18.5s') : S.at('17.3s') + 4 + (k - 1) * 5);
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.slate}>Compute, don’t search</H>
      <Code x={100} y={240} w={920} s={22} lines={POW.map(t => ({t, m: 's' as const}))} />
      <Code x={100} y={460} w={920} s={24} gut={false} lines={[
        {t: 'assert(pow(2, 8) == 256);', out: 's2', bg: M.bad, bgAt: '11.6s', node: <div style={{position: 'absolute', left: 420, top: -1}}><Mark x={0} y={0} s={36} kind="bad" at="11.6s" /></div>},
        {t: 'assert(pow(2, 8) == 256) by (compute);', at: 's2', bg: M.ok, bgAt: '20.6s', node: <div style={{position: 'absolute', left: 620, top: -1}}><Mark x={0} y={0} s={36} kind="ok" at="20.6s" /></div>},
      ]} />
      {/* the fold */}
      {!S.on('16.1s') ? (
        <Svg>
          <g transform={`translate(${FX} ${FY})`}>
            {!opened ? (
              <g>
                <rect x={CX - 300} y={CY - 210} width={600} height={420} rx={14} fill={rgba(C.violet, 0.08)} stroke={C.violet} strokeWidth={3} />
                <path d={`M${CX + 240},${CY - 210} L${CX + 300},${CY - 150} L${CX + 240},${CY - 150} Z`} fill={rgba(C.violet, 0.35)} stroke={C.violet} strokeWidth={2} />
                <text x={CX} y={CY + 16} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={48} fontWeight={700}>pow(2, 8)</text>
              </g>
            ) : (
              <g opacity={S.lin('8.0s', 10)}>
                {box(8, 1, 'o')}{box(7, 1, 'i', S.on('10.6s'))}
                <text x={CX - 200} y={CY + 14} textAnchor="end" fill={C.text} fontFamily={MONO} fontSize={40} fontWeight={700}>2 *</text>
                {S.on('10.6s') ? <text x={CX} y={CY + 60} textAnchor="middle" fill={C.amber} fontFamily={FONT} fontSize={56} fontWeight={800}>?</text> : null}
              </g>
            )}
          </g>
        </Svg>
      ) : null}
      {/* the dive, with zoom-blur only while it lasts */}
      {S.on('16.1s') && !back ? (
        <Fx x={FX} y={FY} w={FW} h={FH} effects={diving && blur > 0.5 ? [zoomBlur({amount: blur, center: [CX / FW, CY / FH], samples: 24})] : []}>
          <svg width={FW} height={FH} style={{position: 'absolute', left: 0, top: 0}}>
            {Array.from({length: 9}, (_, j) => box(8 - j, Math.pow(0.6, -8 * dive), 'd' + j))}
          </svg>
        </Fx>
      ) : null}
      {/* back up: the values climb */}
      {back ? Array.from({length: 9}, (_, k) => {
        if (S.f < ladderAt(k)) return null;
        const v = Math.pow(2, k);
        return (
          <div key={k} style={{position: 'absolute', left: 1260, top: 720 - k * 50, ...mx(28, k === 8 ? C.gold : C.text, 700), opacity: S.lin(ladderAt(k), 6)}}>
            {`pow(2, ${k}) = ${v}`}
          </div>
        );
      }) : null}
      {back ? <Lbl x={1260} y={772} at="17.3s" s={24} c={C.dim} w={700}>back up, one level at a time</Lbl> : null}
      <Lbl x={1580} y={322} at="20.6s" s={28} c={M.ok} mono w={700}>256 == 256</Lbl>
      <Lbl x={1580} y={362} at="20.6s" s={24} c={M.ok} w={700}>true</Lbl>
      {/* the interpreter docks */}
      {S.on('s2') ? <Calc x={lerp(1900, 1030, S.ease('s2', 18))} y={330} lit={S.on('20.6s')} /> : null}
      <Illus x={1030} y={276} t="interpreter: illustration" at="s2" />
      {/* the solver gets assert(true), and the fact as an assumption */}
      <Mach x={360} y={640} at="s3" ledgeW={340} ledge={[{t: 'pow(2, 8) == 256', at: '25.4s', c: M.tr}]} glow={S.on('22.6s') ? Math.max(0, 1 - S.lin('22.6s', 24, 10)) : 0} />
      {S.on('22.6s') ? (
        <div style={{position: 'absolute', left: lerp(100, 330, S.ease('22.6s', 14)), top: 690, opacity: 1 - S.lin('22.6s', 6, 12), transform: `scale(${1 - 0.4 * S.ease('22.6s', 14)})`, transformOrigin: 'right center'}}>
          <Tok c={C.teal} s={24}>assert(true)</Tok>
        </div>
      ) : null}
      <Lbl x={130} y={850} at="25.4s" s={24} c={M.tr} w={700}>kept as an assumption for later steps</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F26 Your turn: after a computation
export const F26: React.FC = () => {
  const S = useS();
  const DX = 1150, DY = 600, CH = 24;           // the display: mono 40, 24 px a character
  const holeX = DX + 5 * CH + 6, holeW = 290;
  const LX = 552, LY = 625;                     // the dowel on the ledge
  const reveal = S.on('s2') && !S.on('s3');
  const opened = S.on('14.1s');
  const move = S.ease('18.5s', 14);
  const tap = S.on('18.5s', 14) && !S.on('19.8s');
  const fit = S.on('19.8s');
  const dowelHere = !S.on('s3') && !fit;
  const dx = lerp(LX, holeX + 10, move), dy = lerp(LY, DY + 6, move) - Math.sin(Math.PI * move) * 120;
  const drill = S.on('14.1s') && !S.on('14.1s', 26) ? Math.sin(Math.PI * S.lin('14.1s', 26)) : 0;
  const swing = tap ? Math.abs(Math.sin((S.f - S.at('18.5s', 14)) / 4)) : 0;
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.slate}>Your turn: after a computation</H>
      <Ring x={1760} y={160} />
      <Code x={100} y={240} w={1000} s={26} lines={[
        {t: 'proof fn concrete_pow() {', m: 'p'},
        {t: '    assert(pow(2, 8) == 256) by (compute);', m: 'p', strike: 's3', out: S.at('s3', 16)},
        {t: '    assert(pow(2, 9) == 512);', m: 'p', bg: C.gold, bgAt: 's1', bgOut: 's2'},
        {t: '}', m: 'p'},
      ]} />
      {S.on('s1') && !S.on('s2') ? (
        <div style={{position: 'absolute', left: 100, top: 450, ...tx(32, 700, C.text), opacity: S.lin('s1', 10)}}>
          The second assert has no <span style={{fontFamily: MONO, color: C.gold}}>by</span>. Does it verify?
        </div>
      ) : null}
      <Lbl x={100} y={452} at="s2" out="s3" s={32} c={M.ok} w={800}>Yes.</Lbl>
      {/* the machine, with the computed fact as a dowel on its ledge */}
      <Mach x={300} y={560} ledgeW={360} ledge={[{t: 'pow(2, 8) == 256', ghost: true, at: '26.5s'}]} />
      {dowelHere || (fit && false) ? (
        <div style={{position: 'absolute', left: dx, top: dy, width: 270, height: 44, borderRadius: 22, background: `linear-gradient(180deg, ${rgba(M.tr, 0.45)}, ${rgba(M.tr, 0.22)})`, border: `2.5px solid ${M.tr}`, boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mx(24, C.text, 700)}}>
          pow(2, 8) == 256
        </div>
      ) : null}
      <Lbl x={560} y={720} at={0} out="18.5s" s={24} c={C.dim} w={600}>from the line above</Lbl>
      {/* the second assert's one unfolding, with a drilled hole */}
      {reveal || S.on('s3') ? (
        <div style={{position: 'absolute', left: DX, top: DY, ...mx(40, C.text, 700), lineHeight: '56px', opacity: S.lin('s2', 10)}}>
          {!opened ? 'pow(2, 9)' : fit && !S.on('s3') ? '512' : '2 * ('}
        </div>
      ) : null}
      {(reveal && opened && !fit) || S.on('s3') ? (
        <>
          <div style={{position: 'absolute', left: holeX, top: DY, width: holeW, height: 56, borderRadius: 28, background: '#07080b', boxShadow: 'inset 0 6px 14px rgba(0,0,0,0.9)', border: `2px solid ${C.line}`, boxSizing: 'border-box', opacity: S.on('s3') ? 1 : S.lin('14.1s', 18)}} />
          <div style={{position: 'absolute', left: holeX + holeW + 6, top: DY, ...mx(40, C.text, 700), lineHeight: '56px'}}>)</div>
        </>
      ) : null}
      {drill > 0 ? (
        <Svg>
          <g transform={`translate(${holeX + holeW / 2} ${DY - 150 + 110 * drill})`}>
            <rect x={-34} y={-80} width={68} height={60} rx={10} fill="#5a6170" stroke={C.slate} strokeWidth={2} />
            <polygon points="-10,-20 10,-20 0,40" fill="#c9ced8" />
          </g>
        </Svg>
      ) : null}
      {tap ? (
        <Svg>
          <g transform={`translate(${holeX + holeW + 70} ${DY - 30}) rotate(${-50 + 40 * swing})`}>
            <rect x={-6} y={-10} width={12} height={110} rx={4} fill="#a0794e" />
            <rect x={-40} y={-34} width={80} height={36} rx={6} fill="#6b7280" stroke={C.slate} strokeWidth={2} />
          </g>
        </Svg>
      ) : null}
      {fit && !S.on('s3') ? <Mark x={DX + 110} y={DY + 2} s={52} kind="ok" at="19.8s" /> : null}
      {fit && !S.on('s3') ? <Lbl x={DX} y={DY + 76} at="19.8s" s={26} c={C.text} mono w={700}>2 * 256</Lbl> : null}
      <Mark x={holeX + holeW + 50} y={DY + 2} s={52} kind="bad" at="23.6s" />
      <Lbl x={560} y={720} at="26.5s" s={24} c={C.dim} w={600}>the fact stays on the shelf</Lbl>
      <ErrBlock x={100} y={800} w={900} s={22} at="23.6s" msg="assertion failed" src="    assert(pow(2, 9) == 512);" caret={[11, 16]} />
    </>
  );
};

// ---------------------------------------------------------------- F27 Its limits, and memoize
type TN = {v: number; L: number; i: number};
const TREE: TN[] = (() => {
  const out: TN[] = [];
  let lvl = [30];
  for (let L = 0; L <= 6; L++) {
    lvl.forEach((v, i) => out.push({v, L, i}));
    lvl = lvl.flatMap(v => [v - 1, v - 2]);
  }
  return out;
})();
const TX0 = 160, TW = 1080, TY0 = 440, TDY = 64;
const tnX = (n: TN) => TX0 + (n.i + 0.5) * (TW / Math.pow(2, n.L));
const tnY = (n: TN) => TY0 + n.L * TDY;
const chX = (v: number) => TX0 + 20 + (30 - v) * 88;

export const F27: React.FC = () => {
  const S = useS();
  const seg = (a: string, b?: string) => S.on(a) && (b === undefined || !S.on(b));
  const track = S.ease('2.8s', 22);
  // the tape
  const tapeRun = Math.max(0, Math.min(S.f, S.at('s3')) - S.at('16.6s'));
  const tapeO = S.on('16.6s') ? 1 - S.lin('s3', 12, 10) : 0;
  // the tree
  const lvlAt = (L: number) => (L <= 3 ? S.at('s4', 10 + L * 30) : S.at('25.5s', (L - 4) * 10));
  const col = S.ease('31.3s', 22);
  const clock = S.lin('s4', S.at('27.0s') - S.at('s4'));
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.slate}>Its limits, and memoize</H>
      {/* 1: compute_only skips the solver */}
      <Code x={100} y={240} w={1100} s={26} gut={false} at="s1" out="s2" lines={['assert(pow(2, 8) == 256) by (compute_only);']} />
      {seg('s1', 's2') ? (
        <>
          <Calc x={300} y={440} s={1.4} o={S.lin('s1', 10)} />
          <Mach x={860} y={460} at="s1" ledgeW={0} />
          <Svg>
            <path d="M 470,640 C 560,860 1300,860 1420,560" fill="none" stroke={C.violet} strokeWidth={6} strokeDasharray="1600" strokeDashoffset={1600 * (1 - track)} strokeLinecap="round" />
          </Svg>
          <div style={{position: 'absolute', left: 1420, top: 480, width: 360, height: 120, borderRadius: 16, border: `3px solid ${S.on('6.3s') ? C.gold : C.line}`, background: '#111318', boxSizing: 'border-box', display: 'flex', alignItems: 'center', justifyContent: 'center', ...tx(34, 800, S.on('6.3s') ? C.gold : C.dim), opacity: S.lin('s1', 10)}}>
            {S.on('6.3s') ? 'true or fail' : 'verdict'}
          </div>
          <Lbl x={760} y={800} at="2.8s" s={24} c={C.violet} w={700}>around the solver, not through it</Lbl>
        </>
      ) : null}
      {/* 2: the interpreter sees only the expression */}
      <Code x={100} y={240} w={1100} s={26} gut={false} at="s2" out="s3" lines={[
        {t: 'let x = 2;', dim: '10.2s'},
        {t: 'assert(pow(2, x) == 4) by (compute_only);', node: (
          <>
            {S.on('10.2s') ? <div style={{position: 'absolute', left: 20.8 + 7 * 15.6 - 6, top: 2, width: 14 * 15.6 + 12, height: 34, border: `3px solid ${C.gold}`, borderRadius: 6, boxSizing: 'border-box', boxShadow: `0 0 18px ${rgba(C.gold, 0.6)}`, opacity: S.lin('10.2s', 8)}} /> : null}
            {S.on('14.7s') ? <div style={{position: 'absolute', left: 20.8 + 14 * 15.6, top: 5, width: 15.6, height: 28, background: '#2a2f39', border: `1.5px dashed ${C.dim}`, boxSizing: 'border-box', opacity: S.lin('14.7s', 6)}} /> : null}
          </>
        )},
      ]} />
      <Lbl x={1230} y={252} at="10.2s" out="s3" s={24} c={C.dim} w={700}>outside: not seen</Lbl>
      <Lbl x={1230} y={290} at="10.2s" out="s3" s={24} c={C.gold} w={700}>inside: all it sees</Lbl>
      {seg('s2', 's4') ? <Calc x={100} y={520} o={S.lin('s2', 10) * (S.on('s3') ? 1 - S.lin('s4', 8, -8) : 1)} /> : null}
      {tapeO > 0 ? (
        <div style={{position: 'absolute', left: 240, top: 500, width: 700, height: 400, overflow: 'hidden', opacity: tapeO}}>
          <div style={{position: 'absolute', left: 0, top: 380 - tapeRun * 9, width: 700, background: '#e9e4d6', borderRadius: 4, padding: '6px 0'}}>
            {Array.from({length: 40}, (_, k) => (
              <div key={k} style={{...mx(24, '#1a1c22', 600), lineHeight: '38px', paddingLeft: 14, borderBottom: '1px dashed #b9b3a3'}}>
                {'2 * '.repeat(Math.min(k, 6)) + (k > 6 ? '… * ' : '') + (k === 0 ? 'pow(2, x)' : `pow(2, x - ${k})`)}
              </div>
            ))}
          </div>
        </div>
      ) : null}
      <ErrBlock x={980} y={520} w={840} s={22} at="16.6s" out="s3" msg="`assert_by_compute` exceeded maximum recursion depth" />
      {/* 3: the let moved inside */}
      <Code x={100} y={240} w={1100} s={26} gut={false} at="s3" out="s4" lines={[
        'assert({',
        {t: '    let x = 2;', bg: C.gold, bgAt: 's3'},
        '    pow(2, x) == 4',
        '}) by (compute_only);',
      ]} />
      {seg('s3', 's4') ? <>
        <Lbl x={1230} y={300} at="19.6s" s={34} c={M.ok} mono w={700}>4 == 4</Lbl>
        <Mark x={1380} y={296} s={48} kind="ok" at="19.6s" />
      </> : null}
      {/* 4 and 5: fib(30)'s call tree, then memoize */}
      <Code x={100} y={240} w={1100} s={26} gut={false} at="s4" out="s5" lines={['assert(fib(30) == 832040) by (compute_only);']} />
      <Code x={100} y={240} w={1000} s={26} gut={false} at="s5" lines={[
        {t: '#[verifier::memoize]', bg: C.gold, bgAt: 's5', bgOut: '33.6s'},
        'spec fn fib(n: nat) -> nat',
        {t: 'assert(fib(93) == 12200160415121876738) by (compute_only);', at: '33.6s', node: <div style={{position: 'absolute', left: 940, top: 0}}><Mark x={0} y={0} s={36} kind="ok" at="33.6s" /></div>},
      ]} />
      {seg('s4') && !S.on('31.3s', 22) ? (
        <Svg>
          {TREE.filter(n => n.L > 0).map((n, k) => {
            const at = lvlAt(n.L);
            if (S.f < at) return null;
            const p = TREE.find(q => q.L === n.L - 1 && q.i === Math.floor(n.i / 2))!;
            return <line key={'e' + k} x1={tnX(p)} y1={tnY(p)} x2={tnX(n)} y2={tnY(n)} stroke={C.slate} strokeWidth={2} opacity={S.lin(at, 8) * (1 - col)} />;
          })}
          {TREE.map((n, k) => {
            const at = lvlAt(n.L);
            if (S.f < at) return null;
            const x = lerp(tnX(n), chX(n.v), col), y = lerp(tnY(n), 620, col);
            const o = S.lin(at, 8);
            return n.L <= 3 && col < 0.05 ? (
              <g key={k} opacity={o}>
                <rect x={x - 54} y={y - 19} width={108} height={38} rx={8} fill="#1c2029" stroke={C.violet} strokeWidth={2} />
                <text x={x} y={y + 8} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={600}>{`fib(${n.v})`}</text>
              </g>
            ) : <circle key={k} cx={x} cy={y} r={lerp(n.L <= 3 ? 14 : 8, 16, col)} fill={rgba(C.violet, 0.5)} stroke={C.violet} strokeWidth={2} opacity={o} />;
          })}
        </Svg>
      ) : null}
      {seg('s4', 's5') ? (
        <Svg>
          <g transform="translate(1460 470)" opacity={S.lin('s4', 10)}>
            <circle r={60} fill="#111318" stroke={S.on('27.0s') ? C.amber : C.slate} strokeWidth={4} />
            <path d={`M0,0 L0,-52 A52,52 0 ${clock > 0.5 ? 1 : 0},1 ${52 * Math.sin(2 * Math.PI * clock)},${-52 * Math.cos(2 * Math.PI * clock)} Z`} fill={rgba(C.amber, 0.45)} />
            <line x1={0} y1={0} x2={46 * Math.sin(2 * Math.PI * clock)} y2={-46 * Math.cos(2 * Math.PI * clock)} stroke={C.text} strokeWidth={4} strokeLinecap="round" />
          </g>
        </Svg>
      ) : null}
      <Lbl x={1250} y={y2(TY0 + 6 * TDY)} at="25.5s" out="s5" s={24} c={C.dim} w={600}>each level twice as wide</Lbl>
      <ErrBlock x={1280} y={600} w={540} s={22} at="27.0s" out="s5" msg="`assert_by_compute` timed out" />
      {S.on('31.3s', 22) ? (
        <Svg>
          {Array.from({length: 13}, (_, j) => 30 - j).map((v, j) => (
            <g key={v}>
              {j < 12 ? <line x1={chX(v) + 16} y1={620} x2={chX(v - 1) - 16} y2={620} stroke={C.violet} strokeWidth={3} /> : null}
              <circle cx={chX(v)} cy={620} r={16} fill={rgba(C.violet, 0.5)} stroke={C.violet} strokeWidth={2} />
              <text x={chX(v)} y={672} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={600}>{v}</text>
            </g>
          ))}
        </Svg>
      ) : null}
      <Lbl x={TX0} y={540} at={S.at('31.3s', 22)} s={26} c={C.violet} w={700}>fib(30) down to fib(18): each computed once</Lbl>
      <Term x={1140} y={430} w={680} s={24} at="36.2s" title="from the checked program" rows={[
        {t: 'verus fib.rs --compile && ./fib', cmd: true},
        {t: 'fib(93) = Some(12200160415121876738)', c: C.green},
      ]} />
      {/* 6: a whole range */}
      <Lbl x={100} y={730} at="s6" s={26} c={C.text} mono w={700}>(25..100int).all_spec(…)</Lbl>
      {S.on('s6') ? (
        <Svg>
          {Array.from({length: 75}, (_, j) => {
            const lit = S.lin('38.2s', 14) * 75 > j;
            return <rect key={j} x={100 + j * 23} y={780} width={20} height={40} rx={3} fill={rgba(lit ? C.green : C.slate, lit ? 0.6 : 0.15)} stroke={lit ? C.green : C.slate} strokeWidth={1.5} opacity={S.lin('s6', 8)} />;
          })}
        </Svg>
      ) : null}
      <Lbl x={100} y={830} at="s6" s={24} c={C.dim} mono w={600}>25</Lbl>
      <Lbl x={100 + 74 * 23 - 10} y={830} at="s6" s={24} c={C.dim} mono w={600}>99</Lbl>
    </>
  );
};
const y2 = (y: number) => y - 14;
