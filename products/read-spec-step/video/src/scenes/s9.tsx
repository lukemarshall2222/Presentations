// Scenes for section 9: Outro (S9-1 the summit register, four rules signed in; S9-2 the trailhead board, then the opening page labelled)
import React from 'react';
import {C, rgba, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {KCard, cg, Lbl, QTag, VChip, Slot, Register, Fingerpost, armTip, Cairn, RouteProfile, routePts, txt, lerp, clamp01, mix, useF, MONOF, MAG, TAN} from '../motifs';
import {PAGE, PAGE_LINES, PIECES, PX, PS, PW, PH, Piece, Strip} from './s0';

// ================================================================ S9-1 Four rules
export const F32: React.FC = () => {
  const {S, fi} = useF();
  const open = S.on('0.92s') ? S.ease('0.92s', 22) : 0;
  const RGX = 120, RGY = 210, RGW = 1180, RGH = 770;
  // rule blocks: number, phrase, key
  const rules = [
    {n: '1', t: 'values, not references', k: '2.88s', x: RGX + 34, y: RGY + 34},
    {n: '2', t: 'a get and a put', k: '8.72s', x: RGX + 34, y: RGY + 404},
    {n: '3', t: 'checked execution', k: '16.72s', x: RGX + RGW / 2 + 34, y: RGY + 34},
    {n: '4', t: 'specs compose', k: '23.76s', x: RGX + RGW / 2 + 34, y: RGY + 404},
  ];
  const put = fi('15.76s', 10);
  const FPX = RGX + RGW / 2 + 270, FPY = RGY + 370;
  const tape = S.on('20.08s') ? S.lin('20.08s', 14) : 0;
  // the route card
  const CX = 1360, CY = 220, CW = 470, CH = 620;
  const prof = {x: CX + 40, y: CY + 150, w: CW - 80, h: 220};
  const pts = routePts(prof.x, prof.y, prof.w, prof.h);
  const legLit = [fi('32.48s', 10), fi('33.60s', 10), fi('34.80s', 10)];
  const legNames = ['read the shape', 'write the spec', 'step through it'];
  const legC = [C.text, C.gold, C.teal];
  return (
    <>
      <H color={C.gold} at="0.00s">Four rules</H>
      {S.on('0.92s') ? <Register x={RGX} y={RGY} w={RGW} h={RGH} open={open} o={clamp01(open * 2)} /> : null}
      {rules.map((r, i) => (
        <In key={i} at={r.k} x={r.x} y={r.y} w={520} from="up">
          <div style={{display: 'flex', alignItems: 'baseline', gap: 18}}>
            <span style={{...txt(52, 800, C.gold)}}>{r.n}</span>
            <span style={{...txt(38, 700, C.text), fontStyle: 'italic'}}>{r.t}</span>
          </div>
          <div style={{marginTop: 6, width: 440, height: 2, background: rgba(TAN, 0.45)}} />
        </In>
      ))}
      {/* 1: the value chip, and its return hook */}
      {S.on('2.88s') ? <VChip x={RGX + 200} y={RGY + 220} c={C.slate} s={44} o={fi('2.88s', 10, 6)}>5</VChip> : null}
      <Svg>
        {S.on('7.68s') ? <path d={`M${RGX + 250},${RGY + 220} C${RGX + 360},${RGY + 220} ${RGX + 360},${RGY + 300} ${RGX + 300},${RGY + 300}`} fill="none" stroke={C.green} strokeWidth={4} strokeDasharray="200" strokeDashoffset={200 * (1 - fi('7.68s', 12))} /> : null}
        {S.on('7.68s') ? <polygon points={`${RGX + 300},${RGY + 288} ${RGX + 280},${RGY + 300} ${RGX + 300},${RGY + 312}`} fill={C.green} opacity={fi('7.68s', 6, 10)} /> : null}
      </Svg>
      {S.on('7.68s') ? <VChip x={RGX + 230} y={RGY + 300} c={C.green} s={36} o={fi('7.68s', 8, 10)}>6</VChip> : null}
      <Lbl x={RGX + 380} y={RGY + 280} s={26} c={C.green} italic o={fi('7.68s', 10, 10)}>comes back out</Lbl>
      {/* 2: the two slots */}
      <Slot x={RGX + 90} y={RGY + 560} w={160} h={100} label="get" c={C.slate} o={fi('8.72s', 10, 6)}><span style={txt(40, 700, C.text, true)}>x</span></Slot>
      <Slot x={RGX + 320} y={RGY + 560} w={160} h={100} label="put" c={mix(C.slate, MAG, put)} glow={put} o={fi('8.72s', 10, 10)}><span style={txt(40, 700, mix(C.text, MAG, put), true)}>x'</span></Slot>
      {/* 3: the fingerpost */}
      {S.on('16.72s') ? (
        <Svg>
          <Fingerpost x={FPX} y={FPY} sc={0.48} id="f32fp" o={fi('16.72s', 10, 6)} arms={{ok: {label: 0}, fail: {tape, label: 0}, div: {label: 0, tape: S.on('20.08s', 6) ? S.lin('20.08s', 14, 6) : 0}}} />
        </Svg>
      ) : null}
      {(['ok', 'fail', 'div'] as const).map((k, i) => {
        const t = armTip(FPX, FPY, 0.48, k);
        const left = k === 'fail';
        return <Lbl key={k} x={left ? t.x - 110 : t.x + 12} y={t.y - 18} width={left ? 100 : undefined} s={26} mono w={800} c={[C.green, C.red, C.dim][i]} o={fi('16.72s', 10, 6)} style={left ? {textAlign: 'right'} : undefined}>{['ok v', 'fail e', 'div'][i]}</Lbl>;
      })}
      {/* 4: the cairn */}
      <Cairn x={RGX + RGW / 2 + 220} y={RGY + 740} sh={48} baseAt="23.76s" stones={[
        {at: '23.76s', d: 8, w: 260, lit: fi('31.36s', 8)},
        {at: '23.76s', d: 14, w: 220, lit: fi('31.36s', 8, 6)},
        {at: '23.76s', d: 20, w: 180, lit: fi('31.36s', 8, 12)},
      ]} />
      {S.on('28.08s') ? <VChip x={RGX + RGW / 2 + 480} y={RGY + 620} c={C.green} s={34} o={fi('28.08s', 10)}>@[step]</VChip> : null}
      <Lbl x={RGX + RGW / 2 + 400} y={RGY + 690} s={26} c={C.gold} italic o={fi('31.36s', 10)}>bottom-up</Lbl>
      {/* the route card, clipped to the register's corner */}
      <In at="0.92s" d={8} x={CX} y={CY} w={CW} h={CH} from="pop">
        <div style={{position: 'absolute', inset: 0, borderRadius: 22, transform: 'rotate(2deg)', background: `repeating-linear-gradient(180deg, transparent 0 47px, ${rgba(TAN, 0.09)} 47px 49px), linear-gradient(180deg, #1a2140, #141a33)`, border: `3px solid ${rgba(TAN, 0.7)}`, boxShadow: '0 18px 40px rgba(0,0,0,0.5)'}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 36, textAlign: 'center', ...txt(46, 800, C.text)}}>Read, <span style={{color: C.gold}}>Spec</span>, <span style={{color: C.teal}}>Step</span></div>
        </div>
        <div style={{position: 'absolute', left: CW / 2 - 40, top: -18, width: 80, height: 36, borderRadius: 8, background: '#7a6a52', border: `2.5px solid ${TAN}`}} />
      </In>
      {S.on('0.92s') ? (
        <>
          <Svg style={{opacity: fi('0.92s', 12, 8)}}>
            <RouteProfile x={prof.x} y={prof.y} w={prof.w} h={prof.h} legs={[1, 1, 1]} lit={legLit} />
          </Svg>
          {legNames.map((t, i) => (
            <Lbl key={i} x={CX + 60} y={CY + 420 + i * 56} s={32} w={700} c={mix(C.dim, legC[i], legLit[i])} o={fi('0.92s', 12, 8) * (0.45 + 0.55 * legLit[i])}>
              <span style={{color: mix(C.dim, C.gold, legLit[i]), fontFamily: MONOF, marginRight: 14}}>{i + 1}</span>{t}
            </Lbl>
          ))}
          {pts.slice(1).map((p, i) => legLit[i] > 0 ? <div key={i} style={{position: 'absolute', left: p[0] - 16, top: p[1] - 16, width: 32, height: 32, borderRadius: 99, boxShadow: `0 0 24px ${rgba(C.gold, 0.8 * legLit[i])}`}} /> : null)}
        </>
      ) : null}
      <Illus x={CX + 40} y={CY + CH + 40} t="illustration" at="0.92s" />
    </>
  );
};

// ================================================================ S9-2 Where the code comes from, and the last word
const DY = 150; // the page sits lower than in S0-1, under the headline
export const F33: React.FC = () => {
  const {S, fi, fo} = useF();
  // trailhead board, then slide aside on "page"
  const aside = S.on('12.04s') ? S.ease('12.04s', 18) : 0;
  const BX = 260, BY = 450, BW = 1400, BH = 360;
  const boardO = fi('1.68s', 10) * (1 - aside);
  const pageIn = fi('12.04s', 14, 6);
  const bright = 0.62 + 0.38 * fi('26.08s', 20);
  const g = cg(PX, 70 + DY, PS);
  // which tags have become labels
  const conv = [fi('13.76s', 10), fi('13.76s', 10), fi('17.52s', 10), fi('18.24s', 10), fi('21.60s', 10)];
  const lblAt = (l: number) => g.col(PAGE_LINES[l].length) + 40;
  return (
    <>
      <H color={C.gold} at="0.00s">Where the code comes from, and the last word</H>
      {/* the strip, small, above the board */}
      {boardO > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: boardO, transform: `translate(${-aside * 900}px, -150px)`}}>
          <Strip />
        </div>
      ) : null}
      {boardO > 0 ? (
        <div style={{position: 'absolute', left: BX - aside * 900, top: BY, width: BW, height: BH, opacity: boardO}}>
          <div style={{position: 'absolute', left: 120, top: BH, width: 26, height: 180, background: '#5a4a36', border: `2.5px solid ${TAN}`}} />
          <div style={{position: 'absolute', right: 120, top: BH, width: 26, height: 180, background: '#5a4a36', border: `2.5px solid ${TAN}`}} />
          <div style={{position: 'absolute', inset: 0, borderRadius: 18, background: 'repeating-linear-gradient(180deg, #3a2f22 0 68px, #33291d 68px 70px)', border: `4px solid ${TAN}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}} />
          <div style={{position: 'absolute', left: 50, top: 40, ...txt(28, 700, TAN)}}>for your own crate</div>
          <div style={{position: 'absolute', left: 50, top: 110, opacity: fi('2.72s', 10), ...txt(32, 700, C.text, true), whiteSpace: 'pre'}}>charon cargo --preset=aeneas</div>
          <div style={{position: 'absolute', left: 50, top: 190, opacity: fi('5.20s', 10), ...txt(32, 700, C.text, true), whiteSpace: 'pre'}}>aeneas -backend lean -split-files -dest … crate.llbc</div>
          <div style={{position: 'absolute', left: 50, top: 290, opacity: fi('8.16s', 10), ...txt(30, 500, C.dim), fontStyle: 'italic'}}>a Lake project that requires the Aeneas Lean library</div>
          <div style={{position: 'absolute', right: 30, top: 36}}><Illus x={-110} y={0} t="sketch" at="1.68s" /></div>
        </div>
      ) : null}
      {/* the opening page, clear */}
      {pageIn > 0 ? (
        <div style={{position: 'absolute', left: 0, top: DY, width: 1920, height: 1080 - DY, opacity: pageIn}}>
          <div style={{opacity: bright}}>
            <KCard x={PX} y={70} w={PW} s={PS} title="Lean · excerpts of generated code" code={PAGE} />
          </div>
          {PIECES.map((p, i) => <Piece key={i} l={p.l} t={p.t} o={1} c={mix(C.amber, p.grp <= 1 ? MAG : p.grp <= 3 ? C.teal : C.gold, conv[p.grp])} />)}
        </div>
      ) : null}
      {pageIn > 0 ? PIECES.filter(p => p.tag).map((p, i) => <QTag key={i} x={lblAt(p.l) - 10} y={g.mid(p.l)} s={32} o={pageIn * (1 - conv[p.grp])} />) : null}
      <Lbl x={lblAt(1) - 20} y={g.line(1) + 4} s={28} w={700} c={MAG} o={conv[0]}>a way to put a borrow back · rule 2</Lbl>
      <Svg>
        {S.on('17.52s') ? <path d={`M${lblAt(8) - 20},${g.mid(8)} L${lblAt(8)},${g.mid(8)} L${lblAt(8)},${g.mid(9)} L${lblAt(9) - 20},${g.mid(9)}`} fill="none" stroke={C.teal} strokeWidth={3} opacity={Math.max(conv[2], conv[3])} /> : null}
      </Svg>
      <Lbl x={lblAt(8) + 20} y={(g.mid(8) + g.mid(9)) / 2 - 18} s={28} w={700} c={C.teal} o={conv[2]}>a loop deciding<span style={{opacity: conv[3]}}> · rule 4</span></Lbl>
      <Lbl x={lblAt(10) - 20} y={g.line(10) + 4} s={28} w={700} c={C.gold} o={conv[4]}>termination: your proof</Lbl>
      <Lbl x={960} y={PH + 70 + DY + 34} center width={1600} s={36} w={600} c={C.text} italic o={fi('30.00s', 14)}>your Rust program, every effect written down</Lbl>
    </>
  );
};
