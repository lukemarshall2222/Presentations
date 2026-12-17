// Scenes for section 4: The key travels separately: PCell
import React from 'react';
import {vibrance} from '@remotion/effects/vibrance';
import {outline} from '@remotion/effects/outline';
import {lut} from '@remotion/effects/lut';
import {C, M, In, H, Svg, Arrow, rgba, useS} from '../kit';
import {CodeCard, Mark, ModeChip, Padlock} from '../verus';
import {Fx, Illus} from '../fx';
import {Tx, KeyCard, KeyGlyph, CellBox, Roll, Msg, ResLine, Hand, codeY, codeX, mono, txt, lerp, ip, along, clamp01, TEAL, BLUE, LIL, GOLD} from '../motifs';

// ---------------------------------------------------------------- F10 Two things, not one
const PC = [
  'fn main() {',
  '    let (cell, Tracked(mut perm)) = PCell::new(5u64);',
  '    assert(perm.id() == cell.id());',
  '    assert(perm.value() == 5);',
  '    let r1 = &cell;',
  '    let r2 = &cell;',
  '    r1.write(Tracked(&mut perm), 13);',
  '    let y = r2.read(Tracked(&perm));',
  '    assert(y == 13);',
  '    let x = cell.into_inner(Tracked(perm));',
  '    assert(x == 13);',
  '}',
];
const PCM = ['', 'e', 'p', 'p', 'e', 'e', 'e', 'e', 'p', 'e', 'p', ''] as const;
/** Animation S4-1: PCell::new splits into a blue box and the key card; lending on a tether, showing at arm's
    length; the rule's muted "5 or 13" beside the key's exact 13, lifted by vibrance. */
export const F10: React.FC = () => {
  const S = useS();
  const X = 100, Y = 250, s = 24;
  const ly = (i: number) => codeY(Y, s, i);
  const seam = S.ease('6.6s', 18);
  const box = S.ease('9.8s', 20), card = S.ease('12.8s', 20);
  const tether = S.on('21.1s') ? (S.on('26.4s') ? 1 - S.ease('26.4s', 18) : S.ease('21.1s', 16)) : 0;
  const v13 = S.ease('26.4s', 12);
  const show = S.on('28.6s') ? S.ease('28.6s', 16) : 0;
  const yc = S.on('29.6s') ? S.ease('29.6s', 24) : 0;
  const KX = 1160, KY = 600;
  const vT = (S.f - S.at('41.8s')) / 30;
  const vib = S.on('41.8s') ? ip(vT, [0, 0.5], [0, 1]) : 0;
  const yPos = along([[KX + 300, KY + 60], [codeX(X, s, 33), ly(8)]], yc);
  const keyCard = (
    <KeyCard x={0} y={0} w={560} type="PointsTo<u64>" sub="for #1" holds={<Roll a="5" b="13" p={v13} />} rot={-5 * show} glow={vib} />
  );
  return (
    <>
      <H color={TEAL}>Two things, not one</H>
      <CodeCard x={X} y={Y} w={860} s={s} gut lines={PC.map((t, i) => ({t, m: PCM[i]}))}
        hl={[{at: '6.6s', a: 2, b: 2, until: 's1'}, {at: 's1', a: 7, b: 7, until: 's2'}, {at: 's2', a: 8, b: 9, until: 's3'}]} />
      {/* PCell::new(5u64), split along a seam */}
      {S.on('5.0s') && card < 1 ? (
        <div style={{position: 'absolute', left: 1160, top: 330, opacity: S.lin('5.0s', 10) * (1 - card)}}>
          <div style={{...mono(40, C.text, 700), clipPath: 'inset(0 0 50% 0)', transform: `translateY(${-30 * seam}px)`}}>PCell::new(5u64)</div>
          <div style={{...mono(40, C.text, 700), clipPath: 'inset(50% 0 0 0)', transform: `translateY(${30 * seam}px)`, position: 'absolute', top: 0}}>PCell::new(5u64)</div>
          {seam > 0 ? <div style={{position: 'absolute', left: -10, right: -10, top: 25, height: 3, background: TEAL, opacity: seam * (1 - box)}} /> : null}
        </div>
      ) : null}
      {box > 0 ? <CellBox x={1200} y={lerp(310, 300, box)} w={220} h={130} plate="#1" v="" o={box} /> : null}
      {box > 0 ? <Tx x={1450} y={340} s={26} c={C.dim} o={box}>a cell: just an address, with an id</Tx> : null}
      {/* the key card, with the vibrance lift on "exactly" */}
      {card > 0 ? (
        vib > 0 ? (
          <Fx x={KX - 30} y={KY - 30} w={640} h={190} effects={vT < 2.6 ? [vibrance({amount: vib})] : []}>
            <div style={{position: 'absolute', left: 30, top: 30}}>{keyCard}</div>
          </Fx>
        ) : <div style={{position: 'absolute', left: KX, top: KY + (1 - card) * -120, opacity: card}}>{keyCard}</div>
      ) : null}
      {card > 0 ? <Tx x={KX} y={KY + 150} s={24} c={C.dim} o={card}>a ghost token: which cell, and what's inside</Tx> : null}
      {/* lend: a tether to the write line */}
      {tether > 0 ? <Svg><path d={`M${KX},${KY + 60} Q${1000},${ly(7) + 40} ${lerp(KX, 960, tether)},${lerp(KY + 60, ly(7), tether)}`} fill="none" stroke={TEAL} strokeWidth={4} /></Svg> : null}
      {S.on('21.1s') && !S.on('s2') ? <Tx x={980} y={ly(7) - 52} s={24} c={TEAL} w={700}>&amp;mut perm: lent</Tx> : null}
      {/* show: held out toward the read line; y copies 13 */}
      {show > 0 && !S.on('s3') ? <Svg><line x1={KX - 10} y1={KY + 40} x2={960} y2={ly(8)} stroke={TEAL} strokeWidth={3} strokeDasharray="6 8" opacity={show} /></Svg> : null}
      {S.on('28.6s') && !S.on('s3') ? <Tx x={980} y={ly(8) - 4} s={24} c={TEAL} w={700}>&amp;perm: shown</Tx> : null}
      {yc > 0 && yc < 1 ? <Tx x={yPos[0]} y={yPos[1] - 20} s={34} mn w={700} c={GOLD}>13</Tx> : null}
      <Mark x={codeX(X, s, 21)} y={ly(9) - 20} kind="ok" at="33.5s" s={40} />
      <ResLine x={100} y={720} at="33.5s" v={1} e={0} />
      {/* with a rule vs with the key */}
      {S.on('39.3s') ? (
        <div style={{position: 'absolute', left: KX + 20, top: KY + 200, opacity: 0.55 * S.lin('39.3s', 10)}}>
          <div style={{display: 'inline-block', padding: '8px 20px', borderRadius: 12, background: '#4a505c', border: `3px solid ${LIL}`, ...mono(30, C.text, 700), filter: 'saturate(0.3)'}}>5 or 13</div>
          <span style={{marginLeft: 16, ...txt(24, 600, C.dim)}}>with a rule</span>
        </div>
      ) : null}
      <In at="s3" x={100} y={800} w={900}><Tx x={0} y={0} s={30} w={600} c={C.dim} width={900}>With a rule, a read gave you something allowed.</Tx></In>
      <In at="41.8s" x={100} y={850} w={900}><Tx x={0} y={0} s={32} w={800} c={TEAL} width={900}>With the key, you know exactly what's there.</Tx></In>
      <Illus x={1600} y={960} at="21.1s" />
    </>
  );
};

// ---------------------------------------------------------------- F11 A new mode: tracked
/** Animation S4-2: a fourth mode chip; a hollow photocopy of the key (outline) passes straight through read's
    slot; a name tag rewritten on a move; a card swipe refused at the wrong plate. */
export const F11: React.FC = () => {
  const S = useS();
  const cols = [100, 690, 1280], W = 540;
  // column 1: the photocopy
  const copy = S.ease('8.3s', 20);
  const oT = (S.f - S.at('8.3s')) / 30;
  const outlined = S.on('8.3s') && oT < 4.2;
  const greyed = S.on('8.3s') && oT >= 4.2;
  const pass = S.on('14.5s') ? S.ease('14.5s', 30) : 0;
  const cx = cols[0] + lerp(0, 220, pass) + 10, cy = lerp(lerp(390, 520, copy), 690, Math.min(1, pass * 2));
  const photo = (o: number, c: string) => <KeyCard x={0} y={0} w={300} name="g" holds="5" c={c} hollow o={o} />;
  // column 2: the name tag
  const moved = S.on('27.8s');
  // column 3: the swipe
  const swipe = S.on('36.1s') ? S.ease('36.1s', 22) : 0;
  const back = S.on('37.7s') ? S.ease('37.7s', 18) : 0;
  return (
    <>
      <H color={TEAL}>A new mode: tracked</H>
      <div style={{position: 'absolute', left: 900, top: 140, display: 'flex', gap: 14, alignItems: 'center'}}>
        <ModeChip m="s" s={24} /><ModeChip m="p" s={24} /><ModeChip m="e" s={24} />
        {S.on('2.2s') ? <span style={{opacity: S.lin('2.2s', 10), transform: `scale(${0.8 + 0.2 * S.sp('2.2s')})`, display: 'inline-block'}}><span style={{display: 'inline-block', ...mono(24, TEAL, 700), background: rgba(TEAL, 0.14), border: `3px solid ${TEAL}`, borderRadius: 999, padding: '4px 16px'}}>tracked · ghost, but owned</span></span> : null}
      </div>
      {/* column 1 */}
      <In at="s1" x={cols[0]} y={260} w={W}><div style={mono(24, C.text, 600)}>{'let ghost g = perm;\nassert(g.value() == 5);'}</div></In>
      {S.on('s1') ? <Mark x={cols[0] + 360} y={292} kind="ok" at="11.4s" s={40} /> : null}
      {S.on('14.5s') ? <Tx x={cols[0]} y={600} s={24} mn w={600} o={S.lin('14.5s', 8)}>cell.read(Tracked(&amp;g));</Tx> : null}
      {S.on('14.5s') ? <div style={{position: 'absolute', left: cols[0] + 200, top: 660, width: 14, height: 110, borderRadius: 7, background: '#0b0c10', border: `3px solid ${BLUE}`}} /> : null}
      {S.on('8.3s') ? (
        outlined ? (
          <>
            <Fx x={cx - 20} y={cy - 20} w={340} h={150} effects={[outline({width: 3, color: TEAL, outlineOnly: true})]}>
              <div style={{position: 'absolute', left: 20, top: 20, width: 300, height: 100, borderRadius: 16, border: `4px solid ${TEAL}`}} />
              <div style={{position: 'absolute', left: 40, top: 50}}><KeyGlyph s={38} /></div>
            </Fx>
            <div style={{position: 'absolute', left: cx + 100, top: cy + 14, ...mono(26, TEAL, 700)}}>g</div>
            <div style={{position: 'absolute', left: cx + 100, top: cy + 48, ...txt(26, 600, TEAL)}}>holds <span style={mono(28, TEAL, 700)}>5</span></div>
          </>
        ) : <div style={{position: 'absolute', left: cx, top: cy}}>{photo(1, greyed ? C.slate : TEAL)}</div>
      ) : null}
      {S.on('8.3s') ? <Tx x={cols[0]} y={350} s={24} c={C.dim} o={copy}>a photo of the key</Tx> : null}
      {pass >= 1 ? <Mark x={cols[0] + 400} y={700} kind="bad" at="16.0s" s={40} /> : null}
      <Msg x={cols[0]} y={820} at="16.8s" s={22} w={W} t="expression has mode spec," sub={['expected mode proof']} />
      {/* column 2 */}
      {S.on('s2') ? (
        <div style={{opacity: S.lin('s2', 10)}}>
          <div style={{position: 'absolute', left: cols[1], top: 260, ...mono(24, C.text, 600)}}>
            let tracked t1 = <span style={{textDecoration: moved ? 'line-through' : 'none', textDecorationColor: M.bad, color: moved ? C.dim : C.text}}>perm</span>;{'\n'}let tracked t2 = <span style={{textDecoration: moved ? 'line-through' : 'none', textDecorationColor: M.bad, color: moved ? C.dim : C.text}}>perm</span>;
          </div>
          <KeyCard x={cols[1]} y={420} w={440} name="PointsTo<u64>" holds="5" />
          <div style={{position: 'absolute', left: cols[1] + 300, top: 380, padding: '2px 14px', borderRadius: 8, background: '#e6ddc8', ...mono(26, '#22252c', 700), transform: 'rotate(6deg)'}}>
            <Roll a="perm" b="t1" p={S.ease('27.8s', 10)} h={34} />
          </div>
        </div>
      ) : null}
      <Svg><Arrow x1={cols[1] + 470} y1={330} x2={cols[1] + 290} y2={322} at="29.2s" color={M.bad} w={4} bend={-30} /></Svg>
      <Msg x={cols[1]} y={620} at="30.3s" s={22} w={W} t="use of moved value: `perm`" kind="error" />
      {/* column 3 */}
      {S.on('s3') ? <Tx x={cols[2]} y={260} s={22} mn w={600} o={S.lin('s3', 10)}>a.write(Tracked(&amp;mut perm_b), 13);</Tx> : null}
      {S.on('s3') ? <CellBox x={cols[2] + 20} y={400} w={180} h={120} plate="#1" v="a" vs={36} o={S.lin('s3', 10)} /> : null}
      {S.on('36.1s') ? (
        <div style={{position: 'absolute', left: cols[2] + lerp(300, 100, swipe) + lerp(0, 200, back), top: 580}}>
          <KeyCard x={0} y={0} w={330} name="perm_b" sub="for #2" c={back > 0 ? M.bad : TEAL} />
        </div>
      ) : null}
      <Msg x={cols[2]} y={760} at="37.7s" s={22} w={W} t="precondition not satisfied" />
      <In at="39.4s" x={100} y={930} w={1720}><Tx x={0} y={0} s={30} w={700} width={1720} center>Tracked ghost state is checked by the borrow checker you already know, then erased.</Tx></In>
      <Illus x={cols[0] + 340} y={350} at="8.3s" />
    </>
  );
};

// ---------------------------------------------------------------- F12 What it costs at run time
/** A 3D .cube LUT that pulls teal and lilac toward the ground colour by t; other colours pass through. */
const lutCache: Record<string, string> = {};
const ghostLut = (t: number) => {
  const k = t.toFixed(2);
  if (lutCache[k]) return lutCache[k];
  const N = 25, bg = [0x16 / 255, 0x18 / 255, 0x1d / 255];
  const rows: string[] = [`LUT_3D_SIZE ${N}`];
  for (let bi = 0; bi < N; bi++) for (let gi = 0; gi < N; gi++) for (let ri = 0; ri < N; ri++) {
    const r = ri / (N - 1), g = gi / (N - 1), b = bi / (N - 1);
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
    let h = 0;
    if (d > 0) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
    const sat = mx ? d / mx : 0;
    const near = (c: number, wdt: number) => clamp01(1 - Math.abs(((h - c + 540) % 360) - 180) / wdt);
    const w = clamp01((sat - 0.15) / 0.15) * clamp01((mx - 0.2) / 0.2) * Math.max(near(172, 26), near(256, 20));
    const m = w * t;
    rows.push([r, g, b].map((v, i) => (v + (bg[i] - v) * m).toFixed(4)).join(' '));
  }
  return (lutCache[k] = rows.join('\n'));
};
export const F12: React.FC = () => {
  const S = useS();
  const grade = S.on('3.3s') ? ip(S.f, [S.at('3.3s'), S.at('5.1s'), S.at('10.8s'), S.at('11.5s')], [0, 1, 1, 0]) : 0;
  const gq = Math.round(grade * 10) / 10;
  const ghostGone = S.on('11.3s');
  const tilt = S.on('s2') ? (S.on('s3') ? 1 - S.ease('s3', 26) : S.ease('s2', 26)) : 0;
  const lanes = S.ease('25.0s', 16);
  const cross = S.ease('25.8s', 26);
  const reach = S.ease('29.3s', 18);
  const world = (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `translateY(${-430 * tilt}px)`}}>
      {/* the cell, its key and proof lines */}
      {!S.on('25.0s') ? (
        <div style={{opacity: 1 - tilt}}>
          <CellBox x={900} y={380} w={180} h={140} plate={S.on('7.1s') ? undefined : '#1'} v="13" />
          {S.on('7.1s') ? <Tx x={820} y={540} s={30} mn w={700} c={BLUE} o={S.lin('7.1s', 10) * (1 - S.lin('s2', 10))} width={340} center>UnsafeCell&lt;u64&gt;</Tx> : null}
          {!ghostGone ? (
            <>
              <div style={{position: 'absolute', left: 1180, top: 360, display: 'flex', alignItems: 'center', gap: 14, padding: '12px 20px', borderRadius: 16, border: `3px solid ${TEAL}`, background: rgba(TEAL, 0.12)}}>
                <KeyGlyph s={38} /><div><div style={mono(26, TEAL, 700)}>perm: PointsTo&lt;u64&gt;</div><div style={mono(26, TEAL, 600)}>holds 13</div></div>
              </div>
              <div style={{position: 'absolute', left: 1180, top: 500, ...mono(26, TEAL, 600), lineHeight: 1.5}}>{'assert(perm.id() == cell.id());\nassert(perm.value() == 13);'}</div>
            </>
          ) : null}
          {(['checks', 'lock', 'counter'] as const).map((w, i) => {
            const at = ['9.0s', '9.8s', '10.6s'][i];
            return S.on(at) ? (
              <div key={w} style={{position: 'absolute', left: 760 + i * 170, top: 640, ...txt(30, 600, C.dim), opacity: 0.8 * S.lin(at, 8) * (1 - S.lin('s2', 10))}}>
                {w}<div style={{position: 'absolute', left: -4, right: -4, top: 20, height: 3, background: M.bad, transformOrigin: 'left', transform: `scaleX(${S.ease(at, 8, 6)})`}} />
              </div>
            ) : null;
          })}
        </div>
      ) : null}
      {/* the footing */}
      <div style={{position: 'absolute', left: 990, top: 560, width: 0, height: 240, borderLeft: `3px dashed ${C.line}`, opacity: tilt * clamp01((tilt - 0.5) * 2)}} />
      <In at="21.0s" out="s3" x={650} y={800} w={680} h={80} from="down"><div style={{height: '100%', borderRadius: 12, background: rgba(LIL, 0.2), border: `3px solid ${LIL}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text)}}><span style={mono(28, LIL, 700)}>InvCell</span>&nbsp;· verified on PCell</div></In>
      <In at="19.4s" out="s3" x={610} y={890} w={760} h={80} from="down"><div style={{height: '100%', borderRadius: 12, background: rgba(TEAL, 0.2), border: `3px solid ${TEAL}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(28, 700, C.text)}}><span style={mono(28, TEAL, 700)}>write · read · replace</span>&nbsp;· verified</div></In>
      <In at="13.1s" out="s3" x={570} y={980} w={840} h={130} from="down">
        <div style={{position: 'relative', height: '100%', borderRadius: 12, background: rgba(C.orange, 0.22), border: `3px solid ${C.orange}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
          <div style={txt(28, 700, C.orange)}>trusted core · external_body</div>
          {S.on('14.4s') ? <div style={{...mono(26, C.text, 600), opacity: S.lin('14.4s', 10)}}>new · borrow · borrow_mut · into_inner</div> : null}
          <Padlock x={20} y={30} s={48} />
        </div>
      </In>
    </div>
  );
  return (
    <>
      <Fx x={0} y={0} w={1920} h={1080} effects={gq > 0 ? [lut({content: ghostLut(gq)})] : []}>{world}</Fx>
      <H color={TEAL}>What it costs at run time</H>
      {S.on('s1') && !S.on('s2') ? <Tx x={100} y={240} s={40} w={800} o={S.lin('s1', 10)}>Nothing.</Tx> : null}
      {/* threads */}
      {lanes > 0 ? (
        <div style={{opacity: lanes}}>
          <Svg>
            <line x1={160} y1={560} x2={1760} y2={560} stroke={C.slate} strokeWidth={3} strokeDasharray="10 10" />
            <line x1={160} y1={820} x2={1760} y2={820} stroke={C.slate} strokeWidth={3} strokeDasharray="10 10" />
          </Svg>
          <Tx x={160} y={500} s={26} w={700} c={C.dim}>thread 1</Tx>
          <Tx x={160} y={760} s={26} w={700} c={C.dim}>thread 2</Tx>
          <CellBox x={900} y={lerp(410, 670, cross)} w={180} h={130} v="13" />
          <KeyCard x={1240} y={420} w={420} type="PointsTo<u64>" holds="13" />
          <Hand x={lerp(1500, 1160, reach)} y={735} a={180} open={1} o={S.lin('29.3s', 8)} />
          {reach > 0.8 ? <MiniKeyEmpty x={1200} y={870} /> : null}
          <Tx x={1000} y={300} s={28} w={600} c={C.dim} width={800}>PCell is <span style={mono(28, C.text, 700)}>Send</span> and <span style={mono(28, C.text, 700)}>Sync</span></Tx>
          <Illus x={1600} y={960} />
        </div>
      ) : null}
    </>
  );
};
const MiniKeyEmpty: React.FC<{x: number; y: number}> = ({x, y}) => (
  <div style={{position: 'absolute', left: x, top: y, display: 'flex', alignItems: 'center', gap: 12}}>
    <KeyGlyph s={34} c={C.dim} hollow dashed /><span style={txt(26, 700, M.bad)}>no key to show</span>
  </div>
);
