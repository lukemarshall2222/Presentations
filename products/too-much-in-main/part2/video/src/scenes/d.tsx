// "Ignore the case".
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, Chip, In, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage} from '../rustkit';
import {Lab, Illus, Fx, Tick, Badge, Val, Rs} from '../motifs';
import {ClipBack, ClipFront, DeskFront, Fig, OfficeWindow, Plate, TestCard, Tx, catchOn, mono, lerp, smooth, mix, PAPER, INK, INK2, SKIN} from '../world';
import {CS_HEAD, CS_TAIL, CI_HEAD, CI_TAIL, CI_ASSERT, E0425, CI_FN, E0277_HELP, CI_OK, CI_OK_RESULT, UNI_OUT, UNI_OUT_E} from '../code';
import {grayscale} from '@remotion/effects/grayscale';
import {pixelate} from '@remotion/effects/pixelate';

// ------------------------------------------------------------------ S0401 An option you set once
export const S0401: React.FC = () => {
  const S = useS();
  const lit = S.on('once') ? catchOn(S.f - S.at('once', 4)) : 0;
  const on = (k: string, d: number) => interpolate(S.f, [S.at(k, d), S.at(k, d + 3), S.at(k, d + 22), S.at(k, d + 25)], [0, 1, 1, 0], CL);
  const b1 = on('arg', 34), b2 = on('every', 4);
  const up = S.ease('arg', 22, 4), over = smooth(S.lin('every', 12, -10)), down = smooth(S.lin('env', 30, 8));
  const PX = [250, 760, 1270], PY = 800, pw = 400;
  // the torch: lifted over page 1, then page 2, then put down
  const tx = lerp(lerp(lerp(-200, 210, up), 720, over), 130, down), ty = lerp(lerp(690, 650, up), 1000, down), tr = lerp(62, 0, down);
  const beam = Math.max(b1, b2);
  return (<>
    <Svg>
      <rect x={-60} y={-60} width={2040} height={900} fill="#171920" />
      <OfficeWindow x={820} y={206} w={1000} h={430} lit={lit} o={S.ease('opt', 16)} />
      <DeskFront y={720} glow={lit * 0.75} />
      {PX.map((x, i) => {
        const b = i === 0 ? b1 : i === 1 ? b2 : 0, l = Math.max(b, lit * 0.8);
        return <g key={i} transform={`translate(${x},${PY})`} opacity={S.ease('opt', 14, 8 + i * 6)}>
          <path d={`M34,0 L${pw - 10},0 L${pw + 24},176 L0,176 Z`} fill="#000" opacity={0.35} transform="translate(8,12)" />
          <path d={`M34,0 L${pw - 10},0 L${pw + 24},176 L0,176 Z`} fill={mix('#4a443a', lit > 0 && !b ? '#f3cfe2' : '#fff3d2', l)} />
          <Tx x={pw / 2 + 4} y={58} s={34} c={INK} m>{`search ${i + 1}`}</Tx>
          {[88, 116, 144].map((ly, k) => <path key={k} d={`M${52 - k * 4},${ly} h${[280, 240, 300][k]}`} stroke={INK} strokeWidth={5} opacity={0.35} />)}
        </g>;
      })}
      {/* the torch and its beam */}
      {beam > 0 ? (() => { const px = b1 > b2 ? PX[0] : PX[1]; return <path d={`M${tx + 74},${ty + 104} L${tx + 118},${ty + 82} L${px + pw + 10},${PY + 168} L${px + 16},${PY + 172} Z`} fill="#fff0bf" opacity={0.3 * beam} />; })() : null}
      {up > 0 ? <g transform={`translate(${tx},${ty}) rotate(${tr})`}>
        <g opacity={1 - down}><path d="M-190,-40 L-20,-30 L-20,34 L-190,44 Z" fill="#4a5674" /><rect x={-34} y={-36} width={22} height={74} rx={5} fill="#e9e4d8" /></g>
        <rect x={-30} y={-21} width={116} height={42} rx={9} fill="#2a2e38" /><rect x={-30} y={-21} width={116} height={13} rx={6} fill="#4d5464" /><path d="M86,-24 L112,-35 L132,-35 L132,35 L112,35 L86,24 Z" fill="#6d7588" /><path d="M86,-24 L112,-35 L132,-35 L132,-18 L86,-12 Z" fill="#9aa3b5" /><rect x={130} y={-31} width={8} height={62} rx={3} fill={beam > 0 ? '#fff4c8' : '#3a3f4c'} />
        <rect x={34} y={-29} width={20} height={10} rx={4} fill={beam > 0 ? C.gold : '#8a3a3a'} />
        <g opacity={1 - down}><rect x={-12} y={-30} width={46} height={60} rx={20} fill={SKIN} /><path d="M2,-28 v56 M18,-27 v54" stroke="#a5835f" strokeWidth={3} /></g>
      </g> : null}
    </Svg>
    <H at="opt" color={C.gold}>Set it once</H>
    {S.on('arg') ? <In at="arg" x={100} y={274} w={640} from="left"><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: C.text}}>an argument<div style={{fontSize: 30, fontWeight: 500, color: C.dim, marginTop: 4}}>typed every time</div></div></In> : null}
    {S.on('env') ? <In at="env" x={100} y={410} w={640} from="left"><div style={{fontFamily: FONT, fontSize: 36, fontWeight: 700, color: '#ff9ad6'}}>an environment variable<div style={{fontSize: 30, fontWeight: 500, color: C.dim, marginTop: 4}}>set once, for a whole terminal session</div></div></In> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 Red again
export const S0402: React.FC = () => {
  const S = useS();
  const shut = S.on('not') ? S.sp('not', 2, {damping: 11, stiffness: 300}) : 0, jolt = S.on('not', 2) ? Math.sin((S.f - S.at('not', 2)) * 1.5) * 6 * Math.exp(-(S.f - S.at('not', 2)) / 5) : 0;
  const ren = S.lin('rename', 14, 10), h1 = S.ease('duct', 10, -12) * (1 - Math.min(1, shut)), d2 = S.ease('new', 18), h2 = S.ease('nofn', 12);
  const FY = 774, c1 = S.ease('duct', 22, -20), walkIn = (k: string, d: number) => S.ease(k, 24, d);
  const leave = smooth(S.lin('not', 40, 30));
  const door = (x: number, name: string, o: number, col: string, hatch: number, eyes: boolean, flip: number, alt?: string) => (
    <g opacity={o} transform={`translate(${x},0)`}>
      <rect x={-18} y={302} width={236} height={FY - 302} fill="#14161c" /><rect x={0} y={318} width={200} height={FY - 318} fill={col} />
      <rect x={0} y={318} width={200} height={FY - 318} fill="#000" opacity={0.08} />{[70, 135].map(k => <path key={k} d={`M${k},318 V${FY}`} stroke="#000" strokeOpacity={0.25} strokeWidth={3} />)}
      {[[14, 336], [186, 336], [14, 560], [186, 560], [14, 750], [186, 750]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={6} fill="#b9954f" />)}
      <circle cx={174} cy={600} r={11} fill="#d9b25e" />
      {/* the hatch */}
      <rect x={34} y={392} width={132} height={58} rx={5} fill="#0c0d11" stroke="#b9954f" strokeWidth={5} />
      {hatch > 0.15 && eyes ? <g><rect x={40} y={398} width={120} height={46} fill="#f0c877" opacity={0.85} /><ellipse cx={100} cy={425} rx={42} ry={30} fill={SKIN} clipPath="inset(0 0 0 0)" opacity={0.0} /><rect x={58} y={400} width={84} height={42} rx={8} fill={SKIN} /><path d="M68,412 h24 M108,412 h24" stroke="#3a2f28" strokeWidth={5} strokeLinecap="round" /><circle cx={81} cy={424} r={5} fill="#1c1815" /><circle cx={121} cy={424} r={5} fill="#1c1815" /></g> : null}
      <rect x={40 + 122 * hatch} y={397} width={120 - 122 * hatch < 0 ? 0 : 120 * (1 - hatch)} height={48} fill={mix(col, '#ffffff', 0.12)} /><rect x={42 + 118 * hatch} y={412} width={Math.max(0, 8 * (1 - hatch))} height={18} fill="#d9b25e" />
      {/* the name over the door */}
      <g transform={`translate(100,262) scale(1,${Math.abs(1 - 2 * flip)})`}><rect x={-(alt ? 148 : 160)} y={-26} width={alt ? 296 : 320} height={52} rx={8} fill="#15171c" stroke={C.slate} strokeWidth={3} /><Tx x={0} y={10} s={28} c={C.text} m>{flip < 0.5 && alt ? alt : name}</Tx></g>
    </g>
  );
  const A = [...CS_HEAD.split('\n'), '    // …', CS_TAIL].join('\n'), B = [...CI_HEAD.split('\n'), '    // …', CI_TAIL, '    // …', ...CI_ASSERT.split('\n').map(l => '    ' + l)].join('\n');
  return (<>
    <H at="same" color={C.red}>Red again</H>
    <TestCard strLines={[4]} x={60} y={216} s={22} w={640} at="rename" title="src/lib.rs, tests, shortened" code={A} lineAt={[undefined, undefined, undefined, undefined, 'duct']} hl={[{line: 0, at: 'rename', d: 10, from: 3, to: 17, color: C.gold, out: 'duct'}, {line: 4, at: 'duct', color: C.gold, out: 'new'}]} />
    {S.on('new') ? <TestCard strLines={[4]} x={60} y={488} s={22} w={640} at="new" title="src/lib.rs, tests, shortened" code={B} border={C.red} lineAt={[undefined, undefined, undefined, undefined, 'two', undefined, 'two', 'two']} hl={[{line: 1, at: 'new', d: 16, from: 16, to: 22, color: C.gold, out: 'two'}, {line: 6, at: 'two', from: 4, to: 30, color: C.gold, out: 'nofn'}, {line: 7, at: 'nofn', from: 4, to: 27, color: C.red}]} /> : null}
    <Svg>
      <g opacity={S.ease('same', 16, 6)}>
        <rect x={750} y={216} width={1120} height={FY - 216} fill="#2b2529" />
        {Array.from({length: 13}, (_, r) => <path key={r} d={`M750,${250 + r * 42} H1870 M${780 + (r % 2) * 50},${250 + r * 42} v42 M${980 + (r % 2) * 50},${250 + r * 42} v42 M${1180 + (r % 2) * 50},${250 + r * 42} v42 M${1380 + (r % 2) * 50},${250 + r * 42} v42 M${1580 + (r % 2) * 50},${250 + r * 42} v42 M${1780 + (r % 2) * 50},${250 + r * 42} v42`} stroke="#1c181b" strokeWidth={4} clipPath="none" />)}
        <rect x={730} y={FY} width={1160} height={18} fill="#565c6b" />
      </g>
      {door(810 + jolt, 'case_sensitive', S.ease('same', 16, 10), '#5c2f33', h1, true, ren, 'one_result')}
      {/* the password, pinned to the door */}
      {S.on('rename') ? <g opacity={S.ease('rename', 12, 20)} transform={`translate(${852 + jolt},480) rotate(-3)`}><rect x={0} y={0} width={116} height={66} fill={PAPER} /><Tx x={58} y={22} s={19} c={INK2}>password</Tx><Tx x={58} y={54} s={30} c={INK} m>duct</Tx></g> : null}
      {c1 > 0 && leave < 1 ? <g opacity={1 - Math.max(0, leave - 0.6) * 2.5}><Fig x={lerp(1260, 1118, c1) + leave * 240} y={FY} s={0.84} color="#6b5a3a" hat="flat" walk={c1 < 1 || leave > 0 ? S.f * 0.35 : undefined}><Plate t="Duct tape." c={R_STR} w={176} s={26} /></Fig></g> : null}
      {d2 > 0 ? door(1260, 'case_insensitive', d2, '#2d4a52', h2, false, 1) : null}
      {d2 > 0 ? <g opacity={d2} transform="translate(1302,480) rotate(3)"><rect x={0} y={0} width={116} height={66} fill={PAPER} /><Tx x={58} y={22} s={19} c={INK2}>password</Tx><Tx x={58} y={54} s={30} c={INK} m>rUsT</Tx></g> : null}
      {S.on('new') ? <>
        <Fig x={lerp(1990, 1562, walkIn('two', -20))} y={FY} s={0.84} color="#4b5f8a" hat="fedora" walk={walkIn('two', -20) < 0.99 ? S.f * 0.35 : undefined}><Plate t="Rust:" c={R_STR} w={150} s={28} /></Fig>
        <Fig x={lerp(2140, 1756, walkIn('two', -8))} y={FY} s={0.84} color="#7a4f5f" hat="bun" hatColor="#3b2a26" walk={walkIn('two', -8) < 0.99 ? S.f * 0.35 : undefined}><Plate t="Trust me." c={R_STR} w={170} s={26} /></Fig></> : null}
      {h2 > 0.5 ? <Tx x={1360} y={430} s={22} c={C.red} o={h2}>no one</Tx> : null}
    </Svg>
    {S.on('not', 4) && !S.on('new') ? <Lab x={770} y={812} w={540} center s={30} c={C.green} o={S.ease('not', 12, 4)}>no match: the old test doing its job</Lab> : null}
    {S.on('nofn') ? <CompilerMessage text={E0425.split('\n').slice(0, 1).concat(E0425.split('\n').slice(3)).join('\n')} x={750} y={806} s={20} w={1110} at="nofn" d={6} /> : null}
    {S.on('nofn') ? <Lab x={1698} y={822} s={20} o={S.ease('nofn', 12, 20)}>output trimmed</Lab> : null}
    {S.on('see') ? <In at="see" x={60} y={908} w={640}><div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>to see it compile and fail: <span style={{fontSize: 28}}><Rs t="vec![]" /></span> first</div></In> : null}
  </>);
};
const R_STR = '#e8d48a';

// ------------------------------------------------------------------ S0403 Lowercase both sides
const UP = '#dfa646', LOW = C.teal;
export const S0403: React.FC = () => {
  const S = useS();
  const drain = smooth(S.lin('compare', 26)) * (1 - smooth(S.lin('push', 20)));
  const fs = 88, cw = fs * 0.6, BX = 850, BY = 214, BW = 1010, BH = 640;
  const rows: [string, number, string][] = [['rUsT', 1, 'query'], ['Rust:', 1, 'line'], ['Trust me.', 0, 'line']];
  const push = smooth(S.lin('push', 26)), clipIn = S.on('push', 4) ? S.sp('push', 4, {damping: 13}) : 0, snap = S.on('push', 24) ? S.sp('push', 24, {damping: 9, stiffness: 260}) : 0;
  const ry = [96, 280, 464];
  const colX = (c: number) => 150 + c * cw;
  const box = S.ease('compare', 14, 18) * (1 - S.lin('push', 8));
  return (<>
    <H at="card" color={C.gold}>Lowercase both sides</H>
    <RustCard x={60} y={220} s={23} at="card" title="src/lib.rs" code={CI_FN} hl={[{line: 4, at: 'q', color: C.gold}, {line: 8, at: 'l', color: C.gold}, {line: 9, at: 'push', color: C.teal}]} />
    <Fx x={BX} y={BY} w={BW} h={BH} effects={drain > 0.01 ? [grayscale({amount: drain})] : []}>
      {rows.map(([t, c, k], i) => {
        const vis = i === 0 ? S.ease('q', 14) * (1 - S.lin('push', 12)) : S.ease('l', 14, (i - 1) * 8);
        const y = ry[i] - (i ? push * 22 : 0);
        return vis > 0 ? <React.Fragment key={i}>
          <div style={{position: 'absolute', left: 120, top: y - 66, width: 560, height: 132, borderRadius: 8, background: '#22262f', border: '2px solid #444b5a', boxSizing: 'border-box', opacity: vis}} />
          <div style={{position: 'absolute', left: 16, top: y - 18, fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim, opacity: vis * (1 - push)}}>{k}</div>
          {t.split('').map((ch, j) => {
            const up = /[A-Z]/.test(ch), st: React.CSSProperties = {position: 'absolute', left: colX(c + j), top: y - 62, width: cw, textAlign: 'center', fontFamily: mono, fontSize: fs, fontWeight: 700, lineHeight: '124px'};
            return up ? <React.Fragment key={j}><div style={{...st, color: UP, opacity: vis * (1 - drain)}}>{ch}</div><div style={{...st, color: LOW, opacity: vis * drain}}>{ch.toLowerCase()}</div></React.Fragment> : <div key={j} style={{...st, color: LOW, opacity: vis}}>{ch}</div>;
          })}
        </React.Fragment> : null;
      })}
    </Fx>
    <Svg>
      {box > 0 ? <rect x={BX + colX(1) - 8} y={BY + ry[0] - 80} width={4 * cw + 16} height={(ry[2] - ry[0] + 160) * box} rx={14} fill="none" stroke={C.text} strokeWidth={6} /> : null}
      {clipIn > 0 ? <g transform={`translate(0,${(1 - clipIn) * -420})`}><ClipBack x={BX + 400} y={BY + 176} s={1.5} /><ClipFront x={BX + 400} y={BY + 202} s={1.7} open={1 - Math.min(1.05, snap)} label="results" /></g> : null}
    </Svg>
    {S.on('q') && !S.on('push') ? <div style={{position: 'absolute', left: BX + 720, top: BY + 64, opacity: S.ease('q', 12, 10) * (1 - S.lin('compare', 12, 8)), fontFamily: FONT, fontSize: 28, fontWeight: 700, lineHeight: 1.6}}><span style={{color: UP}}>capitals</span><br /><span style={{color: LOW}}>small letters</span></div> : null}
    {S.on('small') && !S.on('push') ? <Lab x={BX + 720} y={BY + 250} s={30} c={C.text} o={S.ease('small', 12)}>all the same<br />by now</Lab> : null}
    {S.on('push', 26) ? <Lab x={BX + 120} y={BY + 536} w={560} center s={30} c={C.teal} o={S.ease('push', 12, 26)}>kept as they were written</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 A new string
export const S0404: React.FC = () => {
  const S = useS();
  const FY = 770, wr = S.lin('makes', 30, 8), tag = smooth(S.lin('shadow', 34, 4)), hold = smooth(S.lin('amp', 24, -4)), ct = S.ease('contains', 22);
  const ghost = S.ease('small', 14), pt = S.ease('point', 14);
  const pad = S.ease('makes', 18), px = lerp(966, 1052, hold), py = lerp(330, 300, hold);
  const pw = 330, ph = 270, nib = 4 * wr;
  const tx = lerp(330, px + 26, tag), ty = lerp(222, py - 58, tag) - Math.sin(tag * Math.PI) * 70;
  return (<>
    <H at="borrowed" color={C.gold}>A new string</H>
    <div style={{position: 'absolute', inset: 0, transform: `translateY(${86 * (1 - smooth(S.lin('forget', 22, -6)))}px)`}}>
    <Svg>
      <rect x={-60} y={FY} width={2040} height={400} fill="#1b1e26" /><rect x={-60} y={FY} width={2040} height={5} fill="#3a4050" />
      <Fig x={190} y={FY} s={1.05} color="#6b5a3a" hat="flat" />
      {/* what the witness said */}
      <g opacity={S.ease('borrowed', 14, 6)}><path d="M290,290 h470 a26,26 0 0 1 26,26 v150 a26,26 0 0 1 -26,26 h-440 l-54,40 l14,-40 a26,26 0 0 1 -16,-26 v-150 a26,26 0 0 1 26,-26 Z" fill="#f3efe6" />
        {'rUsT'.split('').map((ch, i) => <g key={i}>{/[A-Z]/.test(ch) && pt > 0 ? <rect x={372 + i * 84} y={318} width={76} height={120} rx={10} fill={C.red} opacity={0.18 * pt} stroke={C.red} strokeWidth={4} /> : null}<Tx x={410 + i * 84} y={420} s={128} c={INK} m>{ch}</Tx></g>)}
        {ghost > 0 ? [[1, 'u'], [3, 't']].map(([i, ch]) => <g key={i} opacity={ghost}><rect x={380 + +i * 84} y={512} width={60} height={74} rx={10} fill="none" stroke={C.red} strokeWidth={4} strokeDasharray="9 8" /><Tx x={410 + +i * 84} y={568} s={58} c={C.red} m o={0.75}>{ch}</Tx></g>) : null}
        {ghost > 0 ? <Tx x={478} y={628} s={27} c={C.red} o={ghost}>not there to point at</Tx> : null}</g>
      {/* the stenographer at a small desk */}
      <Fig x={936} y={FY} s={1.05} color="#4d6a6e" hat="bun" hatColor="#4a2f26" o={S.ease('borrowed', 14, 12)} hl={[-44, -196]} hr={[lerp(58, 116, hold), lerp(-196, -262, hold)]} />
      <g opacity={S.ease('borrowed', 14, 12)}><rect x={820} y={598} width={250} height={18} fill="#7a5c40" /><rect x={836} y={616} width={14} height={154} fill="#5b4430" /><rect x={1040} y={616} width={14} height={154} fill="#5b4430" />{hold < 0.05 && pad > 0 ? null : <rect x={906} y={586} width={90} height={12} fill={PAPER} />}</g>
      {/* the pad, close up */}
      {pad > 0 ? <g opacity={pad} transform={`translate(${px},${py}) scale(${0.6 + 0.4 * pad})`}>
        <rect x={10} y={14} width={pw} height={ph} rx={8} fill="#000" opacity={0.4} /><rect x={0} y={0} width={pw} height={ph} rx={8} fill={PAPER} /><rect x={0} y={0} width={pw} height={34} rx={8} fill="#5a4a38" />
        {Array.from({length: 9}, (_, i) => <circle key={i} cx={24 + i * 35} cy={17} r={7} fill="#c9ced9" />)}{[100, 160, 220].map(y => <path key={y} d={`M18,${y + 10} H${pw - 18}`} stroke="#a9b6c6" strokeWidth={2.5} opacity={0.7} />)}
        {'rust'.split('').map((ch, i) => <Tx key={i} x={58 + i * 70} y={176} s={112} c={INK} m o={Math.max(0, Math.min(1, nib - i))}>{ch}</Tx>)}
        {wr > 0 && wr < 1 ? <g transform={`translate(${30 + nib * 70},${170 + Math.sin(S.f * 0.9) * 10}) rotate(28)`}><rect x={-8} y={-150} width={16} height={132} fill="#d8a23c" /><path d="M-8,-18 L8,-18 L0,4 Z" fill={INK} /></g> : null}
      </g> : null}
      {hold > 0.5 ? <ellipse cx={px + 12} cy={FY - 262 * 1.05} rx={16} ry={11} fill={SKIN} opacity={(hold - 0.5) * 2} /> : null}
      {/* the name moves from the old text to the new one */}
      {S.on('borrowed', 14) ? <g transform={`translate(${tx},${ty}) rotate(${Math.sin(tag * Math.PI) * 10})`} opacity={S.ease('borrowed', 12, 14)}><path d="M0,24 L22,0 H150 V48 H22 Z" fill={C.gold} /><circle cx={22} cy={24} r={6} fill={C.bg} /><Tx x={86} y={34} s={30} c={C.bg} m>query</Tx></g> : null}
      {/* contains reads the pad; it isn't handed over */}
      {ct > 0 ? <Fig x={lerp(2020, 1690, ct)} y={FY} s={1.05} color="#3f5c86" hat="fedora" walk={ct < 0.99 ? S.f * 0.34 : undefined} flip><g transform="scale(-1,1)"><Plate t="contains" c={C.blue} w={184} /></g></Fig> : null}
      {S.on('amp') ? <path d={`M1640,${FY - 356} L${px + pw + 16},${py + 60} L${px + pw + 16},${py + 210} Z`} fill={C.blue} opacity={0.16 * S.ease('amp', 14, 14)} /> : null}
    </Svg>
    <div style={{position: 'absolute', left: 510, top: 222, opacity: S.ease('borrowed', 14, 16)}}><Badge t={'&str'} s={28} /></div>
    {pad > 0 ? <div style={{position: 'absolute', left: px + 190, top: py - 62, opacity: S.ease('makes', 14, 10)}}><Badge t="String" s={28} /></div> : null}
    {S.on('amp') ? <div style={{position: 'absolute', left: 1478, top: 232, opacity: S.ease('amp', 12)}}><Val t={'&query'} s={36} color={C.blue} /></div> : null}
    </div>
    {S.on('forget') ? <CompilerMessage text={E0277_HELP} x={420} y={806} s={22} at="forget" w={900} /> : null}
    {S.on('forget') ? <Lab x={1152} y={820} s={20} o={S.ease('forget', 12, 14)}>output trimmed</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0405 Green, with a footnote
export const S0405: React.FC = () => {
  const S = useS();
  const up = smooth(S.lin('foot', 26)), fs = 116, cw = fs * 0.6;
  const ph = (k: string) => S.on(k) ? S.sp(k, 0, {damping: 14}) : 0;
  const p1 = ph('perfect'), p2 = S.on('perfect', 14) ? S.sp('perfect', 14, {damping: 14}) : 0;
  const ul = (k: string, x: number, w: number, c: string) => S.on(k) ? <div style={{position: 'absolute', left: x, top: 214, width: w * S.ease(k, 14), height: 9, borderRadius: 5, background: c}} /> : null;
  const blur = S.lin('search', 30, 8), bs = Math.round(lerp(1, 12, smooth(blur)));
  const found = S.ease('second', 14), PXs = [150, 1000], PY = 440, W = 770, HH = 400;
  const photo = (x: number, p: number, rot: number, children: React.ReactNode, cap: string) => p > 0 ? (
    <div style={{position: 'absolute', left: x, top: PY, width: W, height: HH, transform: `translateY(${(1 - p) * -80}px) rotate(${rot * p}deg)`, opacity: Math.min(1, p * 1.5), background: '#f2ede0', boxShadow: '0 18px 44px rgba(0,0,0,.55)', borderRadius: 4}}>
      <div style={{position: 'absolute', left: 24, top: 24, right: 24, height: 280, background: 'linear-gradient(150deg,#8f9288,#6f736c)', overflow: 'hidden'}}>{children}</div>
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 22, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 600, color: INK2}}>{cap}</div>
    </div>) : null;
  const word = (t: string, dx = 0) => <div style={{position: 'absolute', left: dx, top: 62, fontFamily: mono, fontSize: fs, fontWeight: 700, lineHeight: '156px', color: '#1d201c', whiteSpace: 'pre'}}>{t}</div>;
  const X1 = (W - 48 - 6 * cw) / 2, X2 = (W - 48 - 7 * cw) / 2;
  // the window the pixels act in: the sharp s and the edges of its neighbours
  const fx0 = Math.round(X1 + 3.72 * cw), fw = Math.round(cw * 1.56);
  return (<>
    <H at="run" color={C.green}>{S.on('foot', 8) ? 'Green, with a footnote' : 'Green'}</H>
    <div style={{position: 'absolute', inset: 0, opacity: 1 - up}}>
      <TerminalCard x={390} y={360} s={34} w={1140} at="run" cmd="cargo test" rows={5} lines={[...CI_OK.split('\n').map((t, i) => ({t, at: 'both', d: i * 12, c: C.green})), {t: '', at: 'both'}, {t: CI_OK_RESULT, at: 'both', d: 34}]} />
      <Lab x={1350} y={373} s={21} o={S.ease('both', 12)}>output trimmed</Lab>
    </div>
    {S.on('foot') ? <div style={{position: 'absolute', left: 100, top: 236, width: 1500, opacity: up * (1 - 0.0), fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.text}}>lowercasing handles ordinary Unicode{S.on('perfect') ? <span style={{color: C.gold, opacity: S.ease('perfect', 12)}}>, but not every letter</span> : null}</div> : null}
    <Illus x={1600} y={240} t="for example" o={S.on('foot', 20) ? S.ease('foot', 12, 20) : 0} />
    {S.on('foot', 24) && !S.on('perfect') ? <In at="foot" d={24} x={560} y={500} from="pop"><div style={{display: 'flex', gap: 34, alignItems: 'center', fontFamily: FONT, fontSize: 40, fontWeight: 600, color: C.dim}}><Val t="école" s={64} />finds<Val t={UNI_OUT_E} s={64} color={C.green} /></div></In> : null}
    {S.on('search') ? <In at="search" x={100} y={314} from="left"><div style={{display: 'flex', gap: 20, alignItems: 'center', fontFamily: FONT, fontSize: 32, fontWeight: 600, color: C.dim}}>search for<Val t="strasse" s={36} />{found > 0 ? <span style={{opacity: found, display: 'flex', gap: 20, alignItems: 'center'}}>and you get<Val t={UNI_OUT} s={36} color={C.green} /></span> : null}</div></In> : null}
    {photo(PXs[0], p1, -2, <>
      {word('Straße', X1)}{ul('word', X1 + 4 * cw + 4, cw - 8, '#b5312b')}
      {bs > 1 ? <Fx x={fx0} y={62} w={fw} h={150} effects={[pixelate({blockSize: bs})]}>
        <div style={{position: 'absolute', left: -fx0, top: -62, width: W - 48, height: 280, background: 'linear-gradient(150deg,#8f9288,#6f736c)'}}>{word('Straße', X1)}</div></Fx> : null}
    </>, 'street')}
    {photo(PXs[1], p2, 1.6, <>{word('STRASSE', X2)}{ul('caps', X2 + 4 * cw + 4, 2 * cw - 8, '#b5312b')}</>, 'street, in capitals')}
    {found > 0 ? <>
      <div style={{position: 'absolute', left: PXs[1] - 10, top: PY - 10, width: W + 20, height: HH + 20, boxSizing: 'border-box', border: `8px solid ${C.green}`, borderRadius: 12, transform: 'rotate(1.6deg)', opacity: found}} />
      <div style={{position: 'absolute', left: PXs[1] + 290, top: 890, opacity: found}}><Chip color={C.green} size={32}>found</Chip></div>
      <div style={{position: 'absolute', left: PXs[0] + 290, top: 890, opacity: found}}><Chip color={C.red} size={32}>missed</Chip></div>
    </> : null}
  </>);
};
void Tick; void Illus;
