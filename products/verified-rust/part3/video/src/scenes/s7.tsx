// Scenes for section 7: exists and choose
import React from 'react';
import {radialProgressivePixelate} from '@remotion/effects/radial-progressive-pixelate';
import {C, M, MONO, H, Svg, Arrow, rgba, useS, Ring, rnd} from '../kit';
import {ErrBlock, Mark} from '../verus';
import {Fx, Illus} from '../fx';
import {PCode, pcXY, Stamp, Cap, Token, lerp, txt, useFade} from '../motifs';

/** A two-line note/error block (for messages too long for one line). */
const Msg: React.FC<{x: number; y: number; w: number; at: string; out?: string; kind: 'note' | 'error'; lines: string[]; src?: string; caret?: [number, number]}> = ({x, y, w, at, out, kind, lines, src, caret}) => {
  const S = useS();
  if (!S.on(at) || (out && S.on(out))) return null;
  const col = kind === 'error' ? M.bad : C.blue;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: S.lin(at, 10), boxSizing: 'border-box', borderRadius: 12, background: '#0b0c10', border: `2px solid ${kind === 'error' ? rgba(M.bad, 0.6) : C.line}`, padding: '10px 18px', fontFamily: MONO, fontSize: 22, lineHeight: 1.45, whiteSpace: 'pre', color: '#c9ced8'}}>
      {lines.map((l, i) => <div key={i} style={{color: C.text, fontWeight: 700}}>{i === 0 ? <><span style={{color: col}}>{kind}</span>{l}</> : l}</div>)}
      {src ? <div><span style={{color: C.blue}}>{'   | '}</span>{src}</div> : null}
      {caret ? <div><span style={{color: C.blue}}>{'   | '}</span>{' '.repeat(caret[0])}<span style={{color: kind === 'error' ? M.bad : C.text, fontWeight: 700}}>{'^'.repeat(caret[1])}</span></div> : null}
    </div>
  );
};

// ---------------------------------------------------------------- F18 exists: the other direction
const EX = '    assert(exists|i: int| #[trigger] is_even(i));';
export const F18: React.FC = () => {
  const S = useS();
  const fade = useFade();
  const PX = 100, PY = 420, s = 26;
  const swing = S.ease('2.6s', 18);
  const away = S.on('28.9s') ? S.lin('28.9s', 12) : 0;
  const BX = 1300, BY = 760; // witness box centre
  const terms = [2, 3, 4].map(l => pcXY(PX, PY, s, l, l === 3 ? 19 : 18));
  const qx = [BX - 150, BX, BX + 150], qy = 590;
  // token k: rises to the queue on "three", steps into the box on its word, back out after
  const tok = (k: number) => {
    if (!S.on('21.2s')) return null;
    const r = S.ease('21.2s', 14, k * 3);
    let x = lerp(terms[k].x, qx[k], r), y = lerp(terms[k].y, qy, r);
    const inK = ['22.2s', '23.2s', '24.2s'][k];
    const outK = [S.at('22.2s') + 18, S.at('23.2s') + 18, S.at('25.4s')][k];
    const i1 = S.ease(inK, 8) * (1 - S.ease(outK, 8));
    const fin = k === 0 ? S.ease('26.1s', 10) : 0;
    const inBox = Math.max(i1, fin);
    x = lerp(x, BX, inBox); y = lerp(y, BY, inBox);
    const col = k === 1 ? (S.on('23.2s') ? M.bad : C.text) : S.on(inK) ? M.ok : C.text;
    return <Token key={k} x={x} y={y} t={String(k + 4)} c={col} o={r * (1 - away)} r={38} s={32} />;
  };
  const evens = [2, 8, 10, 12, 14, 16, 18, 20];
  return (
    <>
      <H color={C.teal}>exists: the other direction</H>
      {/* the two directions */}
      <div style={{position: 'absolute', left: 100, top: 250, ...txt(30, 700, C.text, true)}}>forall</div>
      <div style={{position: 'absolute', left: 100, top: 320, ...txt(30, 700, C.text, true)}}>exists</div>
      <Svg>
        <Arrow x1={260} y1={270} x2={560} y2={270} at={0} color={C.gold} w={4} />
        <Arrow x1={lerp(260, 560, swing)} y1={340} x2={lerp(560, 260, swing)} y2={340} at={0} color={C.gold} w={4} />
      </Svg>
      <div style={{position: 'absolute', left: 350, top: 226, ...txt(24, 700, C.gold)}}>trigger</div>
      <div style={{position: 'absolute', left: 350, top: 352, ...txt(24, 700, C.gold)}}>trigger</div>
      <div style={{position: 'absolute', left: 600, top: 250, ...txt(30, 700, S.on('5.6s') ? C.text : C.dim)}}>instances to use</div>
      <div style={{position: 'absolute', left: 600, top: 320, ...txt(30, 700, S.on('9.3s') ? C.text : C.dim)}}>candidates to try {swing > 0.5 ? <span style={{color: C.dim, fontWeight: 500}}>(from the proof's terms)</span> : null}</div>
      {/* the proof */}
      <PCode x={PX} y={PY} w={1000} s={s} at="s1" lines={[
        {t: 'proof fn test_exists_succeeds() {', m: 'p'},
        {t: '    assert(is_even(4));', m: 'p', out: '28.9s', gold: [{a: 11, b: 21, at: '18.8s'}]},
        {t: '    assert(!is_even(5));', m: 'p', out: '28.9s', gold: [{a: 12, b: 22, at: '18.8s'}]},
        {t: '    assert(is_even(6));', m: 'p', out: '28.9s', gold: [{a: 11, b: 21, at: '18.8s'}]},
        {t: EX, m: 'p', ok: '27.0s', vout: '28.9s', bad: '37.7s', gold: [{a: 26, b: 46, at: '18.8s'}], u: [{a: 11, b: 47, at: '37.7s'}]},
        {t: '}', m: 'p'},
      ]} />
      {/* the witness box */}
      {S.on('14.2s') ? (
        <div style={{position: 'absolute', left: BX - 70, top: BY - 70, width: 140, height: 140, opacity: S.lin('14.2s', 10), borderRadius: 18, border: `4px solid ${C.teal}`, background: rgba(C.teal, 0.08)}}>
          <div style={{position: 'absolute', left: -40, right: -40, top: 150, height: 8, borderRadius: 4, background: C.slate}} />
          <div style={{position: 'absolute', left: -40, right: -40, top: 166, textAlign: 'center', ...txt(26, 700, C.teal)}}>witness</div>
        </div>
      ) : null}
      {[0, 1, 2].map(tok)}
      {/* even numbers drifting past outside the proof, never crossing in */}
      {S.on('31.4s') ? evens.map((n, k) => {
        const t = (S.f - S.at('31.4s')) / 30;
        const x = 1180 + ((k * 90 + t * 40) % 680), y = 430 + (k % 4) * 60 + Math.sin(t + k) * 10;
        return <div key={n} style={{position: 'absolute', left: x, top: y, opacity: 0.35 * S.lin('31.4s', 20, k * 3), ...txt(36, 700, C.dim, true)}}>{n}</div>;
      }) : null}
      {S.on('34.6s') ? <Stamp x={700} y={PY + 150 + Math.sin(S.f / 7) * 8} faces={['is_even(?)']} s={28} o={S.lin('34.6s', 10)} /> : null}
      <Cap x={840} y={PY + 70} at="34.6s" s={26} c={C.dim}>nothing to land on</Cap>
      <ErrBlock x={PX} y={PY + 330} w={1000} s={22} at="37.7s" msg="assertion failed" src={EX} caret={[11, 36]} results={[1, 1]} />
      <Illus x={1590} y={150} at="14.2s" />
    </>
  );
};

// ---------------------------------------------------------------- F19 Your turn: an odd candidate
const OX = '    assert(exists|i: int| #[trigger] is_even(i));';
export const F19: React.FC = () => {
  const S = useS();
  const PX = 140, PY = 290, s = 28, W = 1000;
  const g5 = pcXY(PX, PY, s, 2, 12);
  const rise = S.ease('21.2s', 14);
  const path = S.ease('26.5s', 24);
  const edge = S.on('30.5s') ? S.lin('30.5s', 12) : 0;
  return (
    <>
      <H color={C.amber}>Your turn: an odd candidate</H>
      {/* the sheet of paper */}
      <div style={{position: 'absolute', left: PX - 30, top: PY - 30, width: W + 60, height: 300, borderRadius: 6, background: '#1d2027', border: `4px solid ${edge ? C.gold : '#cfc8b8'}`, boxShadow: edge ? `0 0 30px ${rgba(C.gold, 0.5 * edge)}` : '0 20px 50px rgba(0,0,0,0.6)'}} />
      <div style={{position: 'absolute', left: PX + W + 30 - 46, top: PY - 30, width: 0, height: 0, borderTop: `46px solid ${C.bg}`, borderLeft: '46px solid #3a3d44'}} />
      <PCode x={PX} y={PY} w={W} s={s} bg="transparent" border="transparent" style={{boxShadow: 'none'}} lines={[
        {t: 'proof fn test_exists_by_odd() {', m: 'p'},
        {t: '    assert(!is_even(5));', m: 'p', gold: [{a: 12, b: 22, at: '2.8s'}]},
        {t: OX, m: 'p', gold: [{a: 26, b: 46, at: 0}], bad: '16.2s', u: [{a: 11, b: 47, at: '16.2s'}]},
        {t: '}', m: 'p'},
      ]} />
      <Cap x={PX + 500} y={650} w={1400} center at="s1" out="s2" s={36} c={C.text} wt={700}>The proof mentions is_even(5). Does the exists verify?</Cap>
      <Ring x={1760} y={160} />
      <ErrBlock x={PX - 30} y={620} w={1060} s={22} at="16.2s" msg="assertion failed" src={OX} caret={[11, 36]} />
      {/* the candidate 5, checked */}
      {S.on('21.2s') ? <Token x={lerp(g5.x + 120, 560, rise)} y={lerp(g5.y + 20, 860, rise)} t="5" c={S.on('22.4s') ? M.bad : C.text} s={34} r={40} /> : null}
      {S.on('22.4s') ? <div style={{position: 'absolute', left: 620, top: 836, opacity: S.lin('22.4s', 8), ...txt(30, 700, M.bad)}}>is_even(5): ✗  5 is odd</div> : null}
      {/* the edge of the page */}
      {S.on('26.5s') ? (
        <>
          <Stamp x={900} y={PY + 82} faces={['is_even(?)']} s={24} o={S.lin('26.5s', 8)} />
          <div style={{position: 'absolute', left: 1330, top: PY - 10, opacity: 0.35 * S.lin('26.5s', 10), ...txt(64, 800, C.dim, true)}}>6</div>
          <Svg><line x1={1010} y1={PY + 40} x2={lerp(1010, PX + W + 26, path)} y2={PY + 40} stroke={C.gold} strokeWidth={4} strokeDasharray="8 10" /><line x1={PX + W + 26} y1={PY + 15} x2={PX + W + 26} y2={PY + 65} stroke={C.gold} strokeWidth={6} opacity={path >= 1 ? 1 : 0} /></Svg>
        </>
      ) : null}
      <Cap x={PX + W + 50} y={PY + 220} at="30.5s" s={30} c={C.gold} w={560}>candidates come only from the page</Cap>
      <Illus x={1590} y={960} at="26.5s" />
    </>
  );
};

// ---------------------------------------------------------------- F20 choose: take the witness out
/** A drawstring bag. */
export const Bag: React.FC<{x: number; y: number; o?: number; lump?: number; label?: string}> = ({x, y, o = 1, lump = 0, label}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 300, height: 300, opacity: o}}>
    <svg width={300} height={300} style={{position: 'absolute', overflow: 'visible'}}>
      <path d="M95,70 C40,110 20,200 60,250 C100,290 200,290 240,250 C280,200 260,110 205,70 Z" fill={rgba(C.violet, 0.22)} stroke={C.violet} strokeWidth={4} />
      <path d="M95,70 Q150,52 205,70" fill="none" stroke={C.violet} strokeWidth={6} />
      <path d="M150,60 q-20,-30 -40,-20 M150,60 q20,-30 40,-20" fill="none" stroke={C.violet} strokeWidth={4} />
      {lump ? <ellipse cx={150} cy={215} rx={44} ry={30} fill={rgba(C.violet, 0.4 * lump)} /> : null}
    </svg>
    {label ? <div style={{position: 'absolute', left: -60, right: -60, top: 300, textAlign: 'center', ...txt(24, 700, C.violet, true)}}>{label}</div> : null}
  </div>
);
/** The hook: a line from above ending in a J, its tip at (x, y). */
export const Hook: React.FC<{x: number; y: number; top: number; o?: number}> = ({x, y, top, o = 1}) => (
  <Svg><g opacity={o}><line x1={x + 20} y1={top} x2={x + 20} y2={y - 30} stroke={C.teal} strokeWidth={5} /><path d={`M${x + 20},${y - 30} V${y} a20,20 0 0 1 -40,0`} fill="none" stroke={C.teal} strokeWidth={6} strokeLinecap="round" /></g></Svg>
);
export const F20: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 240, s = 26;
  const BXo = 1320, BYo = 520;
  const dip = (k: string, up: string) => S.on(k) ? S.ease(k, 10) * (1 - S.ease(up, 14)) : 0;
  const h1 = dip('19.4s', '20.8s');
  const lifted = S.on('20.8s') ? S.ease('20.8s', 14) : 0;
  const second = S.on('s4');
  const h2 = dip('39.0s', '39.9s');
  const lifted2 = S.on('39.9s') ? S.ease('39.9s', 14) : 0;
  const hx = BXo + 150, hy = (d: number) => lerp(BYo - 20, BYo + 190, d);
  const tokY = BYo - 110;
  return (
    <>
      <H color={C.teal}>choose: take the witness out</H>
      <PCode x={PX} y={PY} w={1100} s={s} out="s4" lines={[
        {t: 'uninterp spec fn f(i: int) -> bool;', m: 's'},
        {t: ''},
        {t: 'proof fn test_choose_succeeds()', m: 'p'},
        {t: '    requires', m: 'p'},
        {t: '        exists|i: int| f(i),', m: 'p'},
        {t: '{'},
        {t: '    let i_witness = choose|i: int| f(i);', m: 'p', at: 's2', tw: true},
        {t: '    assert(f(i_witness));', m: 'p', at: '25.4s', ok: '30.7s'},
        {t: '}'},
      ]} />
      <PCode x={PX} y={PY} w={1100} s={s} at="s4" lines={[
        {t: 'proof fn test_choose_same() {', m: 'p'},
        {t: '    let x = choose|i: int| f(i);', m: 'p'},
        {t: '    let y = choose|i: int| f(i);', m: 'p', at: '39.0s'},
        {t: '    assert(x == y);', m: 'p', ok: '40.7s'},
        {t: '}'},
      ]} />
      {/* f, a black box that shows only its type */}
      {S.on('5.4s') ? (
        <div style={{position: 'absolute', left: 1300, top: 240, width: 340, height: 130, opacity: S.lin('5.4s', 10) * (second ? 0.4 : 1), borderRadius: 14, background: '#050608', border: `3px solid ${C.slate}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={txt(34, 800, C.text, true)}>f</div>
          <div style={txt(28, 600, S.on('9.0s') ? C.text : C.dim)}>int → bool</div>
        </div>
      ) : null}
      {/* the bag */}
      {S.on('14.4s') ? <Bag x={BXo} y={BYo} o={S.lin('14.4s', 12)} lump={S.lin('15.5s', 10)} label="exists|i: int| f(i)" /> : null}
      <Cap x={BXo + 320} y={BYo + 200} at="15.5s" out="s2" s={26} c={C.violet}>at least one</Cap>
      {S.on('19.4s') && !second ? <Hook x={hx} y={lifted > 0 ? lerp(hy(1), tokY, lifted) : hy(h1)} top={BYo - 148} /> : null}
      {S.on('20.8s') ? (
        <>
          <Token x={hx} y={lerp(hy(1), tokY, lifted) + 46} t={second ? 'x' : 'i_witness'} s={24} r={second ? 40 : 70} c={C.teal} />
          {!second ? <div style={{position: 'absolute', left: hx + 80, top: lerp(hy(1), tokY, lifted) + 26, padding: '4px 12px', borderRadius: 8, border: `2px ${S.on('26.6s') ? 'solid' : 'dashed'} ${C.text}`, background: S.on('26.6s') ? rgba(C.text, 0.12) : 'transparent', opacity: S.on('26.6s') ? 1 : 0.55, ...txt(24, 700, C.text, true)}}>f(i_witness)</div> : null}
        </>
      ) : null}
      <Cap x={1300} y={170} at="23.4s" out="s4" s={26} c={C.dim}>the choice operator</Cap>
      {second && S.on('39.0s') ? <Hook x={hx} y={lifted2 > 0 ? lerp(hy(1), tokY, lifted2) : hy(h2)} top={BYo - 148} /> : null}
      {second && S.on('39.9s') ? <Token x={hx} y={lerp(hy(1), tokY, lifted2) + 46} t="y" s={24} r={40} c={C.gold} o={0.9} /> : null}
      <Cap x={hx + 60} y={tokY + 30} at="40.7s" s={28} c={C.text} mono>x == y</Cap>
      <Illus x={1590} y={960} at="5.4s" />
    </>
  );
};

// ---------------------------------------------------------------- F21 No exists, no promise
const NOTE1 = [': recommendation not met: cannot prove that there exist values that', '      satisfy the condition of the choose expression'];
export const F21: React.FC = () => {
  const S = useS();
  const PX = 100, PY = 240, s = 24;
  const pair = S.on('s3');
  const tokX = 1520, tokY = 380;
  const up = S.on('3.3s') ? S.ease('3.3s', 16) : 0;
  const drop = S.on('22.9s') ? S.ease('22.9s', 16) : 0;
  const ty = lerp(lerp(560, tokY, up), 820, drop);
  const pix = S.on('25.9s') ? S.lin('25.9s', S.at('28.2s') - S.at('25.9s')) : 0;
  const pixOn = S.on('25.9s') && !S.on('s3');
  const tagW = 250, tagH = 56;
  return (
    <>
      <H color={C.teal}>No exists, no promise</H>
      <PCode x={PX} y={PY} w={1100} s={s} out="s3" lines={[
        {t: 'proof fn test_choose_fails()', m: 'p'},
        {t: '    requires', m: 'p', out: '1.4s'},
        {t: '        exists|i: int| f(i),', m: 'p', out: '1.4s'},
        {t: '{'},
        {t: '    let i_witness = choose|i: int| f(i);', m: 'p', u: [{a: 35, b: 39, at: '10.2s', c: C.text}]},
        {t: '    assert(i_witness < 0 || i_witness >= 0);', m: 'p', ok: '22.9s'},
        {t: '    assert(f(i_witness));', m: 'p', bad: '19.1s', u: [{a: 11, b: 23, at: '19.1s'}]},
        {t: '}'},
      ]} />
      {S.on('1.4s') && !S.on('s1') ? <div style={{position: 'absolute', left: 1300, top: lerp(450, 300, S.lin('1.4s', 16)), opacity: 1 - S.lin('1.4s', 16), ...txt(26, 700, C.violet, true)}}>exists|i: int| f(i)</div> : null}
      {/* the token, out of empty air */}
      {S.on('3.3s') && !pair ? (
        <>
          <Hook x={tokX} y={ty - 46} top={260} o={1 - drop} />
          <Token x={tokX} y={ty} t="i_witness" s={22} r={66} c={C.teal} />
          <Fx x={tokX + 76} y={ty - 28} w={tagW} h={tagH} effects={pixOn ? [radialProgressivePixelate({center: [0.5, 0.5], width: 1.2, height: 1.6, start: 0, startBlockSize: lerp(1, 6, pix), endBlockSize: lerp(1, 34, pix)})] : []}>
            <div style={{position: 'absolute', left: 4, top: 4, width: tagW - 8, height: tagH - 8, boxSizing: 'border-box', borderRadius: 8, border: `2px dashed ${C.text}`, background: '#22262f', display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(24, 700, C.text, true)}}>f(i_witness)</div>
          </Fx>
          {S.on('28.2s') ? <div style={{position: 'absolute', left: tokX + 76, top: ty + 34, opacity: S.lin('28.2s', 10), ...txt(26, 700, C.slate)}}>unknown</div> : null}
        </>
      ) : null}
      {S.on('22.9s') && !pair ? (
        <Svg>
          <g opacity={S.lin('22.9s', 10)}>
            <line x1={1260} y1={900} x2={1800} y2={900} stroke={C.slate} strokeWidth={4} />
            {[-2, -1, 0, 1, 2].map(k => <g key={k}><line x1={1530 + k * 110} y1={890} x2={1530 + k * 110} y2={910} stroke={C.slate} strokeWidth={3} /><text x={1530 + k * 110} y={945} textAnchor="middle" fontFamily={MONO} fontSize={24} fill={C.dim}>{k}</text></g>)}
          </g>
        </Svg>
      ) : null}
      <Msg x={PX} y={600} w={1180} at="10.2s" out="s3" kind="note" lines={NOTE1} src="    let i_witness = choose|i: int| f(i);" caret={[35, 4]} />
      {/* s3: the pair */}
      <PCode x={PX} y={PY} w={1100} s={s} at="s3" lines={[
        {t: 'proof fn test_choose_succeeds2() {', m: 'p'},
        {t: '    assert(less_than(3, 7));', m: 'p', strike: '38.9s', gold: [{a: 11, b: 26, at: '35.6s', out: '38.9s'}]},
        {t: '    let (x, y) = choose|i: int, j: int| less_than(i, j);', m: 'p'},
        {t: '    assert(x < y);', m: 'p', bad: '42.4s', u: [{a: 11, b: 16, at: '42.4s'}]},
        {t: '}'},
      ]} />
      {S.on('32.7s') ? (
        <>
          <Svg><path d="M1380,420 Q1480,470 1580,420" fill="none" stroke={C.text} strokeWidth={3} opacity={S.lin('32.7s', 10)} /></Svg>
          <Token x={1380} y={420} t={S.on('35.6s') && !S.on('38.9s') ? '3' : S.on('38.9s') ? '' : 'x'} s={30} r={42} c={C.teal} o={S.lin('32.7s', 10)} />
          <Token x={1580} y={420} t={S.on('35.6s') && !S.on('38.9s') ? '7' : S.on('38.9s') ? '' : 'y'} s={30} r={42} c={C.teal} o={S.lin('32.7s', 10)} />
        </>
      ) : null}
      <Illus x={1380} y={500} at="35.6s" t="for example" />
      <Msg x={PX} y={560} w={1180} at="39.9s" kind="note" lines={NOTE1} src="    let (x, y) = choose|i: int, j: int| less_than(i, j);" caret={[40, 15]} />
      <Illus x={1590} y={960} at="3.3s" />
    </>
  );
};
