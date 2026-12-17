// The rules, Ghost<T>, tokens: slides 4-1, 4-2, 5-1, 6-1.
import React from 'react';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {tear} from '@remotion/effects/tear';
import {lensBlur} from '@remotion/effects/lens-blur';
import {C, MONO, FONT, rgba, useS, In, T, Svg, Arrow, Ring} from '../kit';
import {Fx} from '../fx';
import {Src, Src0, Head, Cap, Mark, geo, paint, L} from '../base';
import {G, MistFloor, Ground, GhostBox, RealBox, Tag, ErrCard, PROG, PROG_GHOST, CAPTURE, CAPTURE_ERR, MUTATE, MUTATE_ERR, MORE_ERR, PASS, PCELL} from '../motifs';

// ---------------------------------------------------------------- 4-1 · delete them all (irisWipe)
const PX = 100, PY = 210, PW = 860, PS = 30;
const RULES = [
  {i: '↻', t: 'must terminate: loops need a variant', at: 'r1'},
  {i: 'ƒ', t: 'calls only #[check(ghost)] functions', at: 'r2'},
  {i: '⧉', t: 'reads real data only by copying it', at: 'r3'},
  {i: '▢', t: 'writes only ghost data; no return or break out', at: 'r4'},
];
export const S0201: React.FC = () => {
  const S = useS();
  const g = geo(PS, true);
  // the base panel shows the ghost lines blank; each ghost line is its own row, wiped by an iris
  const base = PROG.map((l, i) => (PROG_GHOST.includes(i + 1) ? {t: ''} : l));
  const R = Math.hypot(PW / 2, g.lh / 2) + 20;
  const done = S.on('wipe', 10 + 26 * 2 + 26);
  return (
    <>
      <Head at="prog">Delete every ghost block</Head>
      <Src x={PX} y={PY} w={PW} s={PS} title="for example" lines={base} at="prog" />
      {PROG_GHOST.map((ln, k) => {
        const p = S.ease('wipe', 24, 10 + 26 * k);
        const top = PY + g.th + g.pt + (ln - 1) * g.lh;
        if (!S.on('prog', 10)) return null;
        if (p >= 0.999) return null;
        const row = (
          <div style={{position: 'absolute', left: 0, top: 0, width: PW - 4, height: g.lh, background: rgba(G.light, 0.1)}}>
            <div style={{fontFamily: MONO, fontSize: PS, lineHeight: `${g.lh}px`, whiteSpace: 'pre', color: G.light, paddingLeft: g.padL}}>{PROG[ln - 1].t}</div>
          </div>
        );
        return (
          <div key={ln} style={{position: 'absolute', left: PX + 2, top, opacity: S.lin('prog', 10, 10)}}>
            <Fx w={PW - 4} h={g.lh} effects={p > 0.01 ? [irisWipe({center: [0.5, 0.5], points: 64, outerRadius: R * p, feather: 8})] : []}>{row}</Fx>
          </div>
        );
      })}
      <In at="prog" d={10} x={PX} y={PY + 440} from="fade"><T s={24} w={700} c={G.light}>three ghost lines, drawn pale</T></In>
      <In at="prog" d={16} x={1040} y={210} w={360} from="right">
        <div style={{padding: '18px 24px', borderRadius: 14, background: C.panel, border: `2px solid ${C.line}`}}>
          <T s={22} w={700} c={C.dim}>output</T>
          <T s={30} w={700} mono c={C.text} style={{marginTop: 8}}>before: 12</T>
          <div style={{opacity: done ? 1 : 0}}><T s={30} w={700} mono c={C.green} style={{marginTop: 6}}>after:  12 ✓</T></div>
        </div>
      </In>
      <In at="wipe" d={10 + 26 * 3 + 10} x={1440} y={250} from="fade"><T s={26} w={700} c={C.green}>same behaviour</T></In>
      {RULES.map((r, i) => (
        <In key={i} at={r.at} x={1040} y={440 + i * 104} w={820} from="left">
          <div style={{display: 'flex', alignItems: 'center', gap: 18}}>
            <div style={{width: 62, height: 62, borderRadius: 14, border: `2.5px solid ${G.light}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 32, color: G.light}}>{r.i}</div>
            <T s={28} w={700} c={C.text}>{r.t}</T>
          </div>
        </In>
      ))}
    </>
  );
};

// ---------------------------------------------------------------- 4-2 · pause: taking a Vec (tear)
export const S0202: React.FC = () => {
  const S = useS();
  const t = S.ease('a', 30, 6);
  const pull = S.ease('a', 20);
  return (
    <>
      <Head at="q">Taking a Vec</Head>
      <Src x={100} y={210} w={900} s={30} title="tests/should_fail/ghost/capture_non_copy_data.rs" lines={CAPTURE} at="q" hl={[{at: 'a', a: 2, b: 2, c: C.red}]} />
      <In at="q" d={10} x={100} y={430} from="up"><T s={40} w={800}>Accepted?</T></In>
      <MistFloor x={1120} y={200} w={700} h={260} />
      <div style={{position: 'absolute', left: 1120, top: 830, width: 700}}><Ground x={0} y={0} w={700} /></div>
      <div style={{position: 'absolute', left: 1260, top: 610 - 50 * pull, opacity: S.lin('q', 12, 8)}}>
        <Fx w={420} h={200} effects={t > 0.01 ? [tear({progress: 0.15 + 1.0 * t, angle: 0, rotation: 14, jaggedness: 16})] : []}>
          <div style={{position: 'absolute', left: 50, top: 30}}><RealBox w={320} h={140} label="v" sub="Vec<i32> · [3, 1, 4]" s={44} c={C.blue} /></div>
        </Fx>
      </div>
      <Svg><Arrow x1={1470} y1={600} x2={1470} y2={470} at="a" color={C.red} w={4} dash /></Svg>
      <Ring x={860} y={560} />
      <In at="a" d={14} x={100} y={640} w={1000} from="up"><ErrCard lines={CAPTURE_ERR} s={20} /></In>
      <Cap at="a" d={30} y={900} s={30} c={C.gold}>a Vec isn't Copy: ghost code would take it away from the real program</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 5-1 · seen from below (lensBlur)
export const S0301: React.FC = () => {
  const S = useS();
  const sharp = S.ease('up', 26);
  const radius = 26 * (1 - sharp);
  return (
    <>
      <Head at="below">Ghost&lt;T&gt;</Head>
      <MistFloor x={160} y={200} w={1600} h={300}>
        <div style={{position: 'absolute', left: 640, top: 50}}>
          <Fx w={320} h={220} effects={radius > 0.3 ? [lensBlur({radius, irisShape: 'circle', samples: 128})] : []}>
            <div style={{position: 'absolute', left: 70, top: 50}}><GhostBox w={180} h={120} label="2" sub="g" s={46} /></div>
          </Fx>
        </div>
        <In at="below" d={14} x={1000} y={120} from="fade"><T s={26} w={700} c={G.mid}>from below: only a blurred shape</T></In>
        <In at="up" d={16} x={1000} y={170} from="fade"><T s={30} w={800} mono c={G.light}>g@ == 2</T></In>
      </MistFloor>
      <In at="below" d={6} x={160} y={510} from="fade"><T s={24} w={600} c={C.dim}>in the real program: a value of size zero</T></In>
      <Src x={160} y={570} w={760} s={28} title="for example" lines={PASS} at="pass" />
      <Svg><Arrow x1={540} y1={570} x2={780} y2={470} at="pass" d={10} color={C.green} w={4} dash /></Svg>
      <In at="pass" d={16} x={160} y={790} from="fade"><T s={24} w={700} c={C.green}>hold it, pass it, return it: allowed</T></In>
      <Src x={1000} y={570} w={760} s={26} title="tests/should_fail/ghost/mutate_in_program.rs" lines={MUTATE} at="q" hl={[{at: 'a', a: 3, b: 3, c: C.red}]} />
      <Ring x={1690} y={400} />
      <In at="a" d={10} x={1000} y={810} w={820} from="up"><ErrCard lines={[MUTATE_ERR[0], ...MORE_ERR]} s={16} /></In>
    </>
  );
};

// ---------------------------------------------------------------- 6-1 · the permit
export const S0302: React.FC = () => {
  const S = useS();
  const readP = S.ease('read', 20), writeP = S.ease('write', 24);
  const permX = 700 + 520 * writeP;
  return (
    <>
      <Head at="new">A permission in the ghost heap</Head>
      <Src x={100} y={200} w={1720} s={24} title="creusot-std/src/cell/pcell.rs" lines={PCELL} at="new" hl={[{at: 'new', a: 1, b: 1, c: G.mid, until: 'read'}, {at: 'read', a: 2, b: 2, c: G.mid, until: 'write'}, {at: 'write', a: 3, b: 3, c: G.mid}]} />
      <MistFloor x={100} y={410} w={1720} h={240}>
        <In at="new" d={20} x={permX - 100} y={60} from="up">
          <div style={{boxShadow: readP > 0 ? `0 0 ${30 * readP}px ${rgba(G.light, 0.5)}` : undefined, borderRadius: 16}}>
            <GhostBox w={260} h={120} label="Perm" sub="PCell<i32>" s={40} />
          </div>
        </In>
      </MistFloor>
      <div style={{position: 'absolute', left: 100, top: 900, width: 1720}}><Ground x={0} y={0} w={1720} /></div>
      <In at="new" d={8} x={180} y={740} from="up"><Tag c={C.text} s={26}>PCell::new(7)</Tag></In>
      <In at="new" d={16} x={600} y={720} from="up"><RealBox w={260} h={130} label="7" sub="PCell<i32>" s={44} c={C.blue} /></In>
      <Svg>
        <Arrow x1={420} y1={765} x2={590} y2={780} at="new" d={14} color={C.dim} w={4} />
        <Arrow x1={330} y1={735} x2={600} y2={600} at="new" d={22} out="write" color={G.light} w={4} dash />
        <Arrow x1={980} y1={760} x2={840} y2={600} at="read" d={6} out="write" color={G.light} w={4} dash />
      </Svg>
      <In at="read" x={920} y={760} from="up"><Tag c={C.text} s={24}>borrow(…)  shows &amp;Perm</Tag></In>
      <In at="write" x={1340} y={760} from="up"><Tag c={C.gold} s={24}>set(…)  takes &amp;mut Perm</Tag></In>
      <In at="second" x={1340} y={830} from="up"><Tag c={C.red} s={24}>second set(…)</Tag></In>
      <Svg><line x1={1300} y1={700} x2={1300} y2={880} stroke={C.red} strokeWidth={6} strokeLinecap="round" opacity={S.lin('second', 12, 10)} /></Svg>
      <In at="second" d={14} x={920} y={836} from="fade"><T s={22} w={700} c={C.red}>one &amp;mut Perm: one writer</T></In>
      <Cap at="free" y={960} s={28} c={G.light}>the Perm doesn't exist when the program runs</Cap>
    </>
  );
};
