// Scenes for section 11: Closures
import React from 'react';
import {whiteBalance} from '@remotion/effects/white-balance';
import {C, M, In, H, Svg, rgba, useS} from '../kit';
import {CodeCard, Mark} from '../verus';
import {Fx, Illus} from '../fx';
import {Msg, At, Cap, Wire, tx, mn, lerp, clamp01} from '../motifs';

const PAPER = '#f3efe6', INK = '#16181d', TEAL_INK = '#1f8a7d';

// ---------------------------------------------------------------- F30 A closure is a function with a contract
/** S11-1: the closure unfolds into a function box with its own card; the card's requires peels off; 200 bounces off it. */
export const F30: React.FC = () => {
  const S = useS();
  const unfold = S.ease('3.0s', 26, 4);
  const BX = 1120, BY0 = 280, BW = 560;
  const into = S.ease('5.3s', 22) * (1 - S.ease('s2', 20));
  const by = lerp(BY0, 660, into);
  const peel = S.on('s3') ? 1 - S.ease('s3', 20) : S.ease('s2', 30, 6);
  const bar = S.ease('14.6s', 24);
  const barOut = S.lin('s3', 10);
  // the 200 token: flies in on "hundred", bounces on "fails"
  const fly = S.ease('17.1s', 16);
  const back = S.ease('18.3s', 20);
  const jolt = S.on('18.3s') && !S.on('23.8s') ? Math.sin((S.f - S.at('18.3s')) / 3) * 4 * (1 - S.lin('18.3s', 60)) + 2 * (1 - S.ease('23.8s', 10)) : 0;
  const settle = S.on('23.8s') ? S.ease('23.8s', 14) : 0;
  return (
    <>
      <H color={C.teal}>A closure is a function with a contract</H>
      <CodeCard x={100} y={250} w={820} s={24} gut lines={[
        {t: 'let double = |x: u8| -> (res: u8)', m: 'e'},
        {t: '    requires 0 <= x < 128', m: 's', out: 's2'},
        {t: '    requires 0 <= x < 128', m: 's', at: 's3'},
        {t: '    ensures res == 2 * x', m: 's'},
        {t: '{', m: 'e'},
        {t: '    2 * x', m: 'e'},
        {t: '};', m: 'e'},
        {t: 'let w = vec_map(&v, double);', m: 'e', at: 's1', out: 's2'},
        {t: 'assert(w[2] == 40);', m: 'p', at: 's1', out: 's2'},
        {t: 'let z = double(200);', m: 'e', at: 's3'},
      ]} hl={[
        {at: '3.0s', a: 2, b: 4, c: C.teal, until: '5.3s'},
        {at: '6.4s', a: 9, b: 9, c: C.green, until: '8.0s'},
        {at: '14.6s', a: 6, b: 6, c: C.red, until: 's3'},
        {at: '18.3s', a: 10, b: 10, c: C.red},
      ]} />
      <Mark x={500} y={516} s={42} at="6.4s" out="s2" />
      <Msg at="14.6s" out="s3" x={100} y={560} w={820} s={22} lines={[
        'error: possible arithmetic underflow/overflow',
        '8 |         2 * x',
        '  |         ^^^^^',
        'verification results:: 1 verified, 1 errors',
      ]} />
      <Msg at="18.3s" x={100} y={640} w={1060} s={22} lines={[
        'error: Call to non-static function fails to satisfy `callee.requires(args)`',
        '13 |     let z = double(200);',
        '   |             ^^^^^^^^^^^',
        'verification results:: 1 verified, 1 errors',
      ]} />

      {/* vec_map, a socket the box slides into */}
      {S.on('s1') && !S.on('s2', 20) ? (
        <div style={{position: 'absolute', left: BX - 40, top: 620, width: BW + 80, height: 360, borderRadius: 20, border: `3px dashed ${C.blue}`, background: rgba(C.blue, 0.06), opacity: S.lin('s1', 10) * (1 - S.lin('s2', 16))}}>
          <div style={{position: 'absolute', left: 20, top: -42, ...mn(26, C.blue, 700)}}>vec_map(&amp;v, _)</div>
        </div>
      ) : null}

      {/* the function box with its own contract card */}
      {S.on('3.0s') ? (
        <div style={{position: 'absolute', left: BX, top: by, width: BW, opacity: clamp01(unfold * 2), transform: `rotate(${jolt}deg)`, transformOrigin: '50% 0%'}}>
          <div style={{boxSizing: 'border-box', width: BW, borderRadius: 16, border: `3px solid ${C.blue}`, background: '#141a26', padding: '14px 20px 20px', boxShadow: settle > 0 ? `0 0 ${18 * settle}px ${rgba(C.green, 0.5)}` : undefined}}>
            <div style={{...mn(26, C.blue, 700)}}>|x: u8| -&gt; (res: u8)</div>
            <div style={{position: 'relative', marginTop: 14, perspective: 900}}>
              {/* requires half: unfolds first; peels off on {s2} */}
              <div style={{height: 80, boxSizing: 'border-box', background: PAPER, borderRadius: '10px 10px 0 0', padding: '10px 16px', transformOrigin: '50% 100%',
                transform: `rotateX(${(1 - clamp01(unfold * 2)) * 90}deg) translate(${peel * -120}px, ${peel * 260}px) rotate(${peel * -24}deg)`, opacity: 1 - peel,
                border: S.on('17.1s') && !S.on('23.8s') ? `3px solid ${S.on('18.3s') ? C.red : C.gold}` : '3px solid transparent'}}>
                <div style={tx(24, 700, '#6b5f45')}>what callers promise</div>
                <div style={mn(24, INK, 700)}><span style={{color: TEAL_INK, fontWeight: 800}}>requires</span> 0 &lt;= x &lt; 128</div>
              </div>
              <div style={{height: 80, boxSizing: 'border-box', background: PAPER, borderRadius: '0 0 10px 10px', borderTop: '2px solid #c9c2b2', padding: '10px 16px', transformOrigin: '50% 0%', transform: `rotateX(${-(1 - clamp01(unfold * 2 - 1)) * 90}deg)`}}>
                <div style={tx(24, 700, '#6b5f45')}>what it promises back</div>
                <div style={mn(24, INK, 700)}><span style={{color: TEAL_INK, fontWeight: 800}}>ensures</span> res == 2 * x</div>
              </div>
            </div>
          </div>
        </div>
      ) : null}
      {/* a named function's outline slides over it and matches */}
      {S.on('8.0s') && !S.on('s2', 10) ? (
        <div style={{position: 'absolute', left: lerp(BX + 260, BX, S.ease('8.0s', 20)), top: 660, width: BW, height: 252, boxSizing: 'border-box', borderRadius: 16, border: `3px dashed ${C.gold}`, opacity: S.lin('8.0s', 8) * (1 - S.lin('s2', 10))}}>
          <div style={{position: 'absolute', right: 14, top: -38, ...mn(24, C.gold, 700)}}>fn double</div>
        </div>
      ) : null}

      {/* the overflow bar for 2 * x */}
      {S.on('14.6s') && barOut < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('14.6s', 8) * (1 - barOut)}}>
          <div style={{position: 'absolute', left: BX, top: 760, width: 520, height: 0, borderTop: `3px dashed ${C.dim}`}} />
          <div style={{position: 'absolute', left: BX, top: 724, ...mn(24, C.dim, 700)}}>255</div>
          <div style={{position: 'absolute', left: BX + 200, top: 940 - 250 * bar, width: 110, height: 250 * bar, borderRadius: '8px 8px 0 0', background: 250 * bar > 180 ? C.red : C.amber}} />
          <div style={{position: 'absolute', left: BX + 120, top: 944, width: 270, textAlign: 'center', ...mn(24, C.text, 700)}}>2 * x</div>
          <div style={{position: 'absolute', left: BX + 340, top: 820, ...mn(24, C.text, 600)}}>x: any u8</div>
        </div>
      ) : null}

      {/* the 200 token */}
      {S.on('17.1s') && back < 1 ? (
        <div style={{position: 'absolute', left: lerp(lerp(940, BX - 90, fly), 960, back), top: lerp(lerp(700, 380, fly), 560, back), width: 84, height: 84, borderRadius: 42, background: S.on('18.3s') ? C.red : C.gold, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(28, INK, 800), opacity: 1 - back * 0.9}}>200</div>
      ) : null}
      <At at="3.0s" x={1600} y={975}><Illus x={0} y={0} /></At>
    </>
  );
};

// ---------------------------------------------------------------- F31 Capture
/** S11-2: the closure picks up k; its copy is frozen (white-balance cools it); a table of closure traits. */
export const F31: React.FC = () => {
  const S = useS();
  // white-balance window: from "frozen" to just after "constant"
  const t0 = S.at('9.8s'), t1 = S.at('13.5s');
  const cool = S.ease('9.8s', 30);
  const warmBack = S.ease('12.0s', t1 - S.at('12.0s'));
  const temp = -cool * (1 - warmBack);
  const fxOn = S.f >= t0 && S.f < t1;
  const frost = S.lin('10.5s', 20);
  // the closure's k chip: gold before, then the cold colour the effect hands over to
  const chipCold = S.on('12.0s');
  const chipBg = chipCold ? '#bfe3ff' : C.gold;
  const chipBorder = chipCold ? '#7cc4ff' : '#c9952e';
  const k1 = {x: 414, y: 279}, k8 = {x: 401, y: 502}, k9 = {x: 454, y: 534};
  const rowsAt = ['19.9s', '21.9s', '24.6s'];
  const rows = [['FnOnce', 'may move', true], ['FnMut', 'may borrow mutably', false], ['Fn', 'borrows immutably', true]] as const;
  const TX = 1180, TY = 620;
  const reach = S.ease('33.0s', 20);
  return (
    <>
      <H color={C.teal}>Capture</H>
      <CodeCard x={100} y={250} w={1040} s={22} gut lines={[
        {t: 'fn add_k(v: &Vec<u8>, k: u8) -> (w: Vec<u8>)', m: 'e'},
        {t: '    requires forall|i: int| 0 <= i < v.len() ==> v[i] + k <= 255,', m: 's'},
        {t: '    ensures', m: 's'},
        {t: '        w.len() == v.len(),', m: 's'},
        {t: '        forall|i: int| #![auto] 0 <= i < v.len() ==> w[i] == v[i] + k,', m: 's'},
        {t: '{', m: 'e'},
        {t: '    vec_map(v, |x: u8| -> (y: u8)', m: 'e'},
        {t: '        requires x + k <= 255', m: 's'},
        {t: '        ensures y == x + k', m: 's'},
        {t: '    { x + k })', m: 'e'},
        {t: '}', m: 'e'},
      ]} hl={[{at: '3.8s', a: 7, b: 10, until: 's2'}]} />
      <Mark x={1070} y={258} s={44} at="14.8s" />
      <Svg>
        <Wire d={`M300,486 C20,486 20,236 200,236 L${k1.x - 6},236 Q${k1.x + 6},236 ${k1.x + 6},${k1.y - 14}`} p={S.ease('3.8s', 22)} o={1 - S.lin('s2', 12)} />
        {S.on('7.2s') && !S.on('s2') ? [k8, k9].map((k, i) => (
          <circle key={i} cx={k.x + 6} cy={k.y} r={20} fill="none" stroke={C.gold} strokeWidth={3.5} opacity={S.lin('7.2s', 8, i * 4)} />
        )) : null}
      </Svg>

      {/* add_k's frame, its k, and the closure's frozen copy */}
      <In at="3.8s" x={1180} y={250} w={640}>
        <div style={{position: 'relative', height: 300, boxSizing: 'border-box', borderRadius: 18, border: `2px dashed ${C.line}`}}>
          <div style={{position: 'absolute', left: 18, top: 12, ...mn(24, C.blue, 700)}}>add_k</div>
          <div style={{position: 'absolute', left: 30, top: 120, width: 90, height: 70, borderRadius: 12, background: C.gold, border: '3px solid #c9952e', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(34, INK, 800)}}>k</div>
          <div style={{position: 'absolute', left: 200, top: 60, width: 410, height: 210, boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.blue}`, background: '#141a26'}}>
            <div style={{position: 'absolute', left: 16, top: 12, ...mn(24, C.blue, 700)}}>|x| x + k</div>
          </div>
        </div>
      </In>
      {S.on('3.8s') ? (
        <Svg><path d="M1300,405 C1340,405 1380,405 1428,405" stroke={C.gold} strokeWidth={4} fill="none" markerEnd="" opacity={S.lin('3.8s', 10, 10)} /></Svg>
      ) : null}
      {S.on('3.8s') ? (
        <Fx x={1410} y={350} w={180} h={130} effects={fxOn ? [whiteBalance({temperature: temp})] : []} style={{opacity: S.lin('3.8s', 10, 12)}}>
          <div style={{position: 'absolute', left: 40, top: 20, width: 90, height: 70, borderRadius: 12, background: chipBg, border: `3px solid ${chipBorder}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(34, INK, 800),
            boxShadow: frost > 0 ? `0 0 0 ${4 * frost}px ${rgba('#e8f6ff', 0.85 * frost)}, 0 0 ${16 * frost}px ${rgba('#9fd8ff', 0.8 * frost)}` : undefined}}>k</div>
        </Fx>
      ) : null}
      <At at="13.5s" x={1610} y={385}><div style={{padding: '4px 12px', borderRadius: 8, border: '2px solid #7cc4ff', background: rgba('#7cc4ff', 0.12), ...mn(24, '#bfe3ff', 700)}}>const</div></At>
      <At at="9.8s" x={1410} y={492}><div style={tx(24, 700, '#9fd8ff')}>frozen when made</div></At>

      {/* the closure traits table */}
      <In at="s2" x={TX} y={TY} w={640}>
        <div style={{display: 'flex', borderBottom: `2px solid ${C.line}`, paddingBottom: 8}}>
          <div style={{width: 150, ...tx(24, 800, C.dim)}}>trait</div>
          <div style={{width: 300, ...tx(24, 800, C.dim)}}>may capture by</div>
          <div style={{width: 190, ...tx(24, 800, C.dim), opacity: S.lin('27.5s', 10)}}>in Verus</div>
        </div>
      </In>
      {rows.map(([t, may, ok], i) => S.on(rowsAt[i]) ? (
        <div key={t} style={{position: 'absolute', left: TX, top: TY + 56 + i * 58, width: 640, height: 50, display: 'flex', alignItems: 'center', opacity: S.lin(rowsAt[i], 10), borderBottom: `1px solid ${C.line}`}}>
          <div style={{width: 150, ...mn(26, C.blue, 700)}}>{t}</div>
          <div style={{width: 300, ...tx(26, 600, C.text)}}>{may}</div>
          <div style={{width: 190, height: 44, borderRadius: 8, background: S.on('27.5s') ? rgba(ok ? C.green : C.red, (ok || S.on('30.3s') ? 0.14 : 0) * S.lin('27.5s', 10, i * 4)) : undefined}} />
        </div>
      ) : null)}
      {[0, 2].map(i => <Mark key={i} x={TX + 480} y={TY + 54 + i * 58} s={46} at="27.5s" d={i * 4} />)}
      <Mark x={TX + 480} y={TY + 54 + 58} s={46} kind="bad" at="30.3s" />

      {/* a closure that bumps a counter outside itself */}
      <CodeCard at="s3" x={100} y={660} w={600} s={22} gut lines={[
        {t: 'let mut count: u8 = 0;', m: 'e'},
        {t: 'let mut inc = || {', m: 'e'},
        {t: '    count = count + 1;', m: 'e'},
        {t: '};', m: 'e'},
      ]} hl={[{at: '34.6s', a: 3, b: 3, c: C.red}]} />
      {S.on('s3') ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: S.lin('s3', 10)}}>
          <div style={{position: 'absolute', left: 760, top: 690, width: 150, height: 110, boxSizing: 'border-box', borderRadius: 12, border: `3px solid ${C.blue}`, background: '#141a26', display: 'flex', alignItems: 'center', justifyContent: 'center', ...mn(26, C.blue, 700)}}>inc</div>
          <div style={{position: 'absolute', left: 1000, top: 700, width: 140, height: 90, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${S.on('34.6s') ? C.red : C.blue}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
            <div style={mn(22, C.dim, 600)}>count</div>
            <div style={mn(30, C.text, 800)}>{S.on('33.6s') && !S.on('34.6s') ? '1?' : '0'}</div>
          </div>
          <Svg><Wire d="M910,745 C950,700 970,700 1000,735" p={reach} c={S.on('34.6s') ? C.red : C.gold} w={5} /></Svg>
        </div>
      ) : null}
      <Msg at="34.6s" x={100} y={850} w={1440} s={22} lines={[
        'error: Verus does not currently support closures capturing a mutable reference for variables of any mode',
        '7 |         count = count + 1;',
        '  |         ^^^^^^^^^^^^^^^^^',
      ]} />
    </>
  );
};
