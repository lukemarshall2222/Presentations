// Chapters 0 and 1: opening; handing a goal over.
import React from 'react';
import {C, FONT, MONO, In, T, H, Arrow, rgba, useS, interpolate, CL} from '../kit';
import {Illus, GoalChip, W, B, Lb, M, Term, TagBox, Script, FoldingScreen, MiniScreen, Dinghy, Svg, lerp, clamp01, useBump, MINE, INK, WOOD, WOOD2, BRASS, PAPER, type SL} from './_shared';

// ---------------------------------------------------------------- S0001 When the sail goes slack
export const Sea: React.FC<{y: number}> = ({y}) => (
  <>
    <B x={0} y={y} w={1920} h={1080 - y} style={{background: 'linear-gradient(180deg, #14305a, #0b1830 60%, rgba(10,15,31,0.2))'}} />
    <B x={0} y={y} w={1920} h={3} style={{background: rgba('#9cc4ff', 0.5)}} />
    <Svg>{[0, 1, 2, 3, 4, 5, 6].map(i => <line key={i} x1={120 + i * 270} y1={y + 46 + (i % 3) * 52} x2={230 + i * 270} y2={y + 46 + (i % 3) * 52} stroke={rgba('#9cc4ff', 0.2)} strokeWidth={4} strokeLinecap="round" />)}</Svg>
  </>
);
export const S0001: React.FC = () => {
  const S = useS(); const bump = useBump();
  const gust = (k: string) => interpolate(S.f, [S.at(k), S.at(k, 10), S.at(k, 34), S.at(k, 60)], [0, 1, 1, 0], CL);
  const g = Math.max(gust('ae'), gust('z3'), gust('cvc'));
  const fill = clamp01(Math.max(0.85 * g, 0.45 * S.lin('ae', 10) * (1 - S.ease('q', 26))));
  const oars = S.ease('oars', 30);
  const dip = bump('row', 34) + bump('row', 34, 38);
  const x = 420 + 45 * (S.ease('ae', 40) + S.ease('z3', 40) + S.ease('cvc', 40)) + 90 * (S.ease('row', 40, 6) + S.ease('row', 40, 44)) / 1.4;
  const puff = (k: string, y: number, t: string) => {
    if (!S.on(k)) return null;
    const p = S.ease(k, 16), dr = S.lin(k, 40, 34);
    return <B x={lerp(120, 560, p) + 10 * Math.sin(p * 9)} y={y + dr * dr * 330} style={{opacity: 1 - dr, transform: `rotate(${-dr * 40}deg)`, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.teal, border: `2px solid ${C.teal}`, borderRadius: 10, padding: '6px 16px', background: rgba(C.teal, 0.12), whiteSpace: 'nowrap'}}>{t}</B>;
  };
  return (
    <>
      <H color={W.unknown}>When the sail goes slack</H>
      <Sea y={836} />
      <Svg>
        {['ae', 'z3', 'cvc'].map((k, i) => {
          const o = gust(k), p = S.lin(k, 50);
          return o > 0 ? [0, 1, 2].map(j => {
            const y = 420 + i * 70 + j * 28, x0 = 120 + p * 420 + j * 50;
            return <path key={k + j} d={`M${x0},${y} q70,-26 140,0 t140,0`} fill="none" stroke="#cfe0ff" strokeWidth={6} strokeLinecap="round" opacity={o * (0.75 - j * 0.18)} />;
          }) : null;
        })}
        {/* the wake behind the boat */}
        {[0, 1, 2].map(i => <path key={i} d={`M${x + 80 - i * 90},${852 + i * 10} q-40,12 -80,0`} fill="none" stroke="#cfe0ff" strokeWidth={5} strokeLinecap="round" opacity={0.6 * Math.max(S.lin('ae', 10) * (1 - S.lin('q', 40)), bump('row', 80)) * (1 - i * 0.25)} />)}
      </Svg>
      <div style={{opacity: S.lin('boat', 12)}}>
        <Dinghy x={x} y={278} fill={fill} oars={oars} dip={dip} names={['ae', 'z3', 'cvc'].map(k => S.lin(k, 8))} marks={S.lin('q', 10)}
          chip={<GoalChip name="goal" status="unknown" size={34} />} />
      </div>
      {puff('split', 400, 'split')}{puff('time', 520, '10 s → 60 s')}
      <Term at="oars" x={1130} y={236} w={690} word="interactive prover, or proof assistant">a prover you guide by hand, step by step</Term>
    </>
  );
};

// ---------------------------------------------------------------- S0002 Title: the folding screen
export const S0002: React.FC = () => {
  const S = useS();
  const ks = ['p1', 'p2', 'p3', 'p4'];
  return (
    <>
      <In at={0} x={0} y={70} w={1920} from="fade"><T s={104} w={800} center lh={1}>When Automation Runs Out</T></In>
      <FoldingScreen x={300} y={236} k={0.97} open={ks.map(k => S.sp(k, 0, {damping: 17, stiffness: 80}))} lit={ks.map(k => S.lin(k, 16, 6))} fill={S.ease('p2', 50, 16)} />
      <B x={100} y={900} style={{display: 'flex', gap: 18, alignItems: 'center', opacity: S.lin('title', 14, 16)}}>
        <GoalChip name="proved" status="proved" size={25} /><GoalChip name="unknown" status="unknown" size={25} />
        <GoalChip name="invalid" status="invalid" size={25} /><GoalChip name="timeout" status="timeout" size={25} />
      </B>
    </>
  );
};

// ---------------------------------------------------------------- S0101 Two phases: a wax cylinder
export const PROOF = ['Proof.', 'intros x.', 'unfold double.', 'pose proof (f_pos x).', 'omega.', 'Qed.'];
export const S0101: React.FC = () => {
  const S = useS();
  const n = PROOF.length, e0 = S.at('edit', 14), step = 15;
  const typed = interpolate(S.f, [e0, e0 + n * step], [0, n], CL);
  const r0 = S.at('replay', 26), rs = 13;
  const played = interpolate(S.f, [r0, r0 + n * rs], [0, n], CL);
  const playing = S.on('replay') && played < n;
  const cyl = {x: 985, y: 560, w: 470, h: 190};
  const gx = (k: number) => cyl.x + 40 + k * (cyl.w - 80) / n;
  const stylus = S.on('replay') ? (S.f < r0 ? lerp(gx(n), gx(0), S.ease('replay', 22)) : gx(played)) : gx(typed);
  const spin = (typed + played) * 1.4;
  const green = r0 + n * rs;
  const chg = S.ease('chg', 14);
  const lines: SL[] = PROOF.map((t, i) => ({t, who: 'mine', o: i < typed ? 1 : 0, hl: playing && Math.floor(played) === i ? W.proved : undefined}));
  return (
    <>
      <H color={W.unknown}>Two phases: edit, then replay</H>
      <MiniScreen i={0} />
      <In at="edit" x={100} y={236} w={620} from="left">
        <Script title="double_f" tag="illustration" s={30} w={620} lines={lines} />
      </In>
      <In at="menu" x={100} y={660} w={720} from="up">
        <div style={{boxSizing: 'border-box', width: 720, borderRadius: 14, background: '#202a4c', border: `2px solid ${C.line}`, overflow: 'hidden', fontFamily: FONT, color: C.text}}>
          <div style={{padding: '12px 24px', fontSize: 32, fontWeight: 800, background: '#2b3763'}}>Tools ▸ Edit</div>
          {[['auto', 'automatic prover', 'shows the file it was sent'], ['inter', 'interactive prover', 'edit the proof script; changes are saved']].map(([k, a, b]) => (
            <div key={k} style={{padding: '13px 24px', borderTop: `1px solid ${C.line}`, fontSize: 28, opacity: 0.18 + 0.82 * S.lin(k, 10), background: S.on(k) && (k === 'inter' || !S.on('inter')) ? rgba(W.unknown, 0.14) : undefined}}>
              <span style={{fontWeight: 800, color: W.unknown}}>{a}</span><br />→ {b}
            </div>
          ))}
        </div>
      </In>
      {/* the phonograph */}
      <Svg>
        <g opacity={S.lin(0, 14)}>
          <rect x={930} y={800} width={620} height={112} rx={14} fill={WOOD} stroke={WOOD2} strokeWidth={6} /><rect x={900} y={902} width={680} height={34} rx={8} fill={WOOD2} />
          <rect x={958} y={620} width={26} height={190} fill={BRASS} /><rect x={1456} y={620} width={26} height={190} fill={BRASS} />
          {/* crank */}
          <g transform={`translate(1500,656) rotate(${S.on('replay') ? spin * 130 : 0})`}><rect x={-7} y={-7} width={14} height={92} rx={7} fill={BRASS} /><circle cx={0} cy={86} r={18} fill={WOOD2} stroke={BRASS} strokeWidth={5} /></g>
          <rect x={1476} y={648} width={34} height={16} fill={BRASS} />
          {/* horn */}
          <path d="M1250,470 C1390,470 1480,420 1560,268 L1800,430 C1660,486 1480,520 1290,500 Z" fill="#b98c35" stroke="#6f5217" strokeWidth={6} />
          <ellipse cx={1680} cy={349} rx={146} ry={58} transform="rotate(34 1680 349)" fill="#3a2a0c" stroke="#e3bf6b" strokeWidth={8} />
        </g>
        {/* the wax cylinder */}
        <g opacity={S.lin(0, 14)}>
          <rect x={cyl.x} y={cyl.y} width={cyl.w} height={cyl.h} rx={20} fill="#caa877" stroke="#6f5217" strokeWidth={5} />
          <rect x={cyl.x} y={cyl.y + cyl.h * 0.62} width={cyl.w} height={cyl.h * 0.38} rx={20} fill="rgba(60,36,10,0.35)" />
          {[0, 1, 2, 3].map(i => { const t = ((i / 4 + spin * 0.11) % 1); return <rect key={i} x={cyl.x + 8} y={cyl.y + 8 + t * (cyl.h - 22)} width={cyl.w - 16} height={4} fill="rgba(255,240,205,0.35)" />; })}
          {Array.from({length: n * 4}, (_, i) => { const u = i / 4; const on = u < typed; return on ? <path key={i} d={`M${gx(u) + 8},${cyl.y + 4} q12,${cyl.h / 2} 0,${cyl.h - 8}`} fill="none" stroke={S.on('replay') && u < played ? '#1f7f4c' : '#5b3a17'} strokeWidth={5} /> : null; })}
          {/* the stylus arm */}
          <path d={`M1270,486 L${stylus + 8},${cyl.y - 26}`} stroke={BRASS} strokeWidth={12} strokeLinecap="round" />
          <polygon points={`${stylus - 8},${cyl.y - 34} ${stylus + 24},${cyl.y - 34} ${stylus + 8},${cyl.y + 8}`} fill="#e9eefc" stroke="#6f5217" strokeWidth={3} />
        </g>
      </Svg>
      {/* label on the machine's base */}
      <B x={960} y={812} w={560} h={88} style={{background: PAPER, borderRadius: 8, color: INK, display: 'flex', alignItems: 'center', gap: 18, padding: '0 16px', opacity: S.lin(0, 14)}}>
        <GoalChip name="double_f" status={chg > 0.4 ? 'unknown' : 'proved'} from={chg > 0.4 ? 'proved' : 'unknown'} at={chg > 0.4 ? S.at('chg', 4) : green} size={28} style={{background: '#16203c'}} />
        <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, whiteSpace: 'pre'}}>0 <span style={{color: chg > 0.5 ? '#b5490f' : INK, background: chg > 0.5 ? 'rgba(224,168,74,0.45)' : undefined}}>{chg > 0.5 ? '<=' : '<'}</span> double(f x)</span>
      </B>
      <TagBox at="edit" x={960} y={236} s={32} c={MINE}>1 · edit</TagBox>
      <TagBox at="replay" x={1140} y={236} s={32} c={W.proved}>2 · replay</TagBox>
      <Lb at="edit" x={965} y={304} w={330} s={25} c={C.dim} out="replay">cut the <b style={{color: C.gold}}>proof script</b>: the saved steps</Lb>
      <Lb at="replay" d={8} x={965} y={304} w={330} s={25} c={C.dim}><b style={{color: C.gold}}>replay</b>: run the saved steps, no help needed</Lb>
      <Lb at="chg" d={8} x={900} y={950} w={680} center s={28} c={W.unknown}>the goal changed; the script is still here</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0102 Choosing the editor: a hat stand
const Hat: React.FC<{x: number; y: number; c: string; band: string; label: string; w?: number; o?: number; r?: number}> = ({x, y, c, band, label, w = 300, o = 1, r = 0}) => (
  <div style={{position: 'absolute', left: x - w / 2 - 34, top: y, width: w + 68, height: 150, opacity: o, transform: `rotate(${r}deg)`}}>
    <svg width={w + 68} height={150} style={{position: 'absolute', left: 0, top: 0, overflow: 'visible'}}>
      <path d={`M34,112 C34,20 90,4 ${(w + 68) / 2},4 C${w - 22},4 ${w + 34},20 ${w + 34},112 Z`} fill={c} stroke="rgba(0,0,0,0.45)" strokeWidth={5} />
      <path d={`M${34},74 H${w + 34} V114 H34 Z`} fill={band} />
      <ellipse cx={(w + 68) / 2} cy={118} rx={(w + 68) / 2} ry={17} fill={c} stroke="rgba(0,0,0,0.45)" strokeWidth={4} />
    </svg>
    <div style={{position: 'absolute', left: 34, top: 76, width: w, textAlign: 'center', fontFamily: FONT, fontSize: 27, fontWeight: 800, lineHeight: '36px', color: '#f6f2e6', whiteSpace: 'nowrap'}}>{label}</div>
  </div>
);
export const S0102: React.FC = () => {
  const S = useS();
  const hooks = [{n: 'Coq', x: 560, y: 560}, {n: 'Isabelle', x: 1350, y: 490}, {n: 'PVS', x: 1600, y: 730}];
  const cx = 960;
  const dI = S.sp('ide', 0, {damping: 12}), off = S.ease('switch', 18), dE = S.sp('switch', 14, {damping: 12});
  const plate = S.ease('prefs', 18);
  return (
    <>
      <H color={W.unknown}>Choosing the editor</H>
      <Svg>
        <g opacity={S.lin('stand', 12)} strokeLinecap="round">
          <line x1={cx} y1={420} x2={cx} y2={930} stroke={WOOD} strokeWidth={26} /><line x1={cx - 5} y1={420} x2={cx - 5} y2={930} stroke="#b58450" strokeWidth={5} />
          <path d={`M${cx - 190},960 Q${cx},880 ${cx + 190},960`} fill="none" stroke={WOOD2} strokeWidth={26} />
          <circle cx={cx} cy={404} r={20} fill="#b58450" stroke={WOOD2} strokeWidth={4} />
          {hooks.map(h => <path key={h.n} d={`M${cx},${h.y + 150} Q${(cx + h.x) / 2},${h.y + 150} ${h.x},${h.y + 112}`} fill="none" stroke={WOOD} strokeWidth={17} />)}
          {hooks.map(h => <circle key={h.n} cx={h.x} cy={h.y + 110} r={15} fill="#b58450" stroke={WOOD2} strokeWidth={4} />)}
        </g>
        {/* empty hooks use the default hat */}
        {hooks.map((h, i) => { const p = S.ease('over', 26, i * 5); return p > 0 ? <path key={h.n} d={`M${h.x},${h.y + 92} C${h.x},${330} ${cx + (h.x > cx ? 260 : -260)},330 ${cx + (h.x > cx ? 190 : -190)},330`} fill="none" stroke={C.slate} strokeWidth={4} strokeDasharray="900" strokeDashoffset={900 * (1 - p)} opacity={h.n === 'Coq' ? 0.35 : 0.95} /> : null; })}
      </Svg>
      <div style={{opacity: S.lin('def', 10) * 0.75 + 0.25 * S.lin('stand', 12)}}><Hat x={cx} y={262} c="#6b7690" band="#3c455e" label="default editor" /></div>
      {hooks.map(h => (
        <In key={h.n} at="stand" d={6} x={h.x - 110} y={h.y + 142} w={220} from="fade"><T s={32} w={800} center c={C.text}>{h.n}</T></In>
      ))}
      <Lb at="over" d={10} x={1220} y={678} s={25} c={C.slate} w={260} center>empty hook: uses the default</Lb>
      <Lb at="over" d={10} x={1470} y={918} s={25} c={C.slate} w={260} center>empty hook: uses the default</Lb>
      <Lb at="over" d={16} x={170} y={690} s={26} c={W.unknown} w={260} right>its own hat overrides the default</Lb>
      {S.on('ide') && off < 1 ? <Hat x={560 - off * 330} y={lerp(120, 545, dI) - off * 150} o={Math.min(1, dI * 2) * (1 - off)} r={-off * 24} c="#4d6fb5" band="#26406f" label="CoqIDE" /> : null}
      {S.on('switch', 14) ? <Hat x={560} y={lerp(420, 545, dE)} o={Math.min(1, dE * 2)} w={380} c="#7a5bb0" band="#432f6c" label="Emacs + Proof General" /> : null}
      <B x={cx - 350} y={934} w={700} h={64} style={{background: BRASS, borderRadius: 10, border: '3px solid #7d6021', opacity: plate, transform: `translateY(${(1 - plate) * 20}px)`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: INK, whiteSpace: 'nowrap'}}>File ▸ Preferences ▸ Editors</B>
      <Illus x={1620} y={140} />
    </>
  );
};

// ---------------------------------------------------------------- S0103 Upgrade or copy: a sourdough starter
const JAR = {w: 420, h: 420};
const Bub = ['intros x.', 'omega.', 'Qed.', 'unfold double.'];
const Jar: React.FC<{x: number; y: number; level: number; amber?: number; rot?: number; label: string; o?: number; bubbles?: number}> = ({x, y, level, amber = 0, rot = 0, label, o = 1, bubbles = 1}) => {
  const top = JAR.h - 12 - level * 330;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: JAR.w, height: JAR.h, opacity: o, transform: `rotate(${rot}deg)`, transformOrigin: '50% 50%', color: C.text}}>
      <div style={{position: 'absolute', left: 0, top: 40, width: JAR.w, height: JAR.h - 40, borderRadius: '30px 30px 46px 46px', border: `6px solid ${rgba('#cfe0ff', 0.75)}`, boxSizing: 'border-box', background: rgba('#cfe0ff', 0.07), overflow: 'hidden'}}>
        {level > 0.01 ? <div style={{position: 'absolute', left: 0, right: 0, top: top - 46, bottom: 0, background: 'linear-gradient(180deg, #ead9b4, #cdb483)', borderTop: '8px solid #f7ecd2'}} /> : null}
        {level > 0.5 ? Bub.map((b, i) => (
          <div key={b} style={{position: 'absolute', left: [26, 224, 60, 148][i], top: top - 46 + [34, 62, 128, 206][i], opacity: bubbles * clamp01((level - 0.5) * 3), fontFamily: MONO, fontSize: 24, fontWeight: 700, color: INK, background: 'rgba(255,250,235,0.78)', border: '2px solid #a98d56', borderRadius: 30, padding: '6px 14px', whiteSpace: 'nowrap'}}>
            {b}{amber > 0 ? <span style={{position: 'absolute', right: -7, top: -9, width: 24 * amber, height: 24 * amber, borderRadius: 12, background: W.unknown, border: '3px solid #5d3d05', boxSizing: 'border-box'}} /> : null}
          </div>
        )) : null}
      </div>
      <div style={{position: 'absolute', left: 30, right: 30, top: 14, height: 34, borderRadius: 10, border: `6px solid ${rgba('#cfe0ff', 0.75)}`, boxSizing: 'border-box'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: JAR.h + 12, textAlign: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 800, opacity: 1 - Math.min(1, Math.abs(rot) / 20)}}>{label}</div>
    </div>
  );
};
export const S0103: React.FC = () => {
  const S = useS();
  const copy = S.on('copy');
  const tip = interpolate(S.f, [S.at('up'), S.at('up', 22), S.at('up', 62), S.at('up', 84)], [0, 1, 1, 0], CL);
  const pour = S.lin('up', 40, 22);
  const reset = S.lin('copy', 12);
  const spoon = S.lin('copy', 44, 8), rise = S.ease('copy', 50, 48);
  const LX = 230, RX = 850, Y = 330, RY = 490;
  const lvlL = copy ? Math.max(reset, 1 - pour) : 1 - pour, lvlR = copy ? (1 - reset) * pour + (S.on('copy', 12) ? 0.12 * clamp01((spoon - 0.75) * 4) + 0.88 * rise : 0) : pour;
  const amberR = copy ? S.lin('dup', 10) * (rise > 0.9 ? 1 : 0) || (rise >= 1 ? 1 : 0) : S.lin('obs', 10);
  const tagFall = S.lin('disc', 26);
  const sx = lerp(LX + 230, RX + 200, interpolate(spoon, [0.2, 0.8], [0, 1], CL)), sy = lerp(Y - 10, RY - 30, spoon) - 90 * Math.sin(Math.PI * spoon);
  return (
    <>
      <H color={W.unknown}>When the assistant is upgraded</H>
      <Illus x={1620} y={140} />
      {S.on('up', 18) && !copy && pour < 1 ? <Svg><path d={`M${LX + 452},${Y + 168} C${LX + 560},${Y + 150} ${RX + 130},${Y + 130} ${RX + 160},${RY + 70} L${RX + 165},${RY + 390}`} fill="none" stroke="#ead9b4" strokeWidth={34 * Math.sin(Math.PI * clamp01(pour))} strokeLinecap="round" /></Svg> : null}
      <Jar x={LX} y={Y - (copy ? 0 : tip * 60)} level={lvlL} rot={copy ? 0 : tip * 55} label="Coq 8.11 attempts" o={S.lin('jar', 12)} />
      <Jar x={RX} y={RY} level={lvlR} amber={amberR} label="Coq 8.20" o={S.lin('jar', 12, 8)} bubbles={1} />
      {copy && spoon > 0 && spoon < 1 ? <Svg><g transform={`translate(${sx},${sy}) rotate(${-14})`}><ellipse cx={0} cy={0} rx={56} ry={26} fill="#aab4cc" /><ellipse cx={0} cy={-8} rx={44} ry={20} fill="#ead9b4" /><rect x={50} y={-9} width={190} height={16} rx={8} fill="#aab4cc" /></g></Svg> : null}
      {S.on('up') && !copy ? <TagBox at="up" x={790} y={246} s={34} c={C.teal}>Upgrade</TagBox> : null}
      {copy ? <TagBox at="copy" x={790} y={246} s={34} c={C.gold}>Copy</TagBox> : null}
      <Lb at="up" d={8} out="copy" x={985} y={254} s={30} c={C.dim}>move the attempts to the new version</Lb>
      <Lb at="copy" d={8} x={925} y={254} s={30} c={C.dim}>keep the old attempts, add copies for the new version</Lb>
      <Lb at="obs" out="copy" x={1330} y={610} w={480} s={30} c={W.unknown}>● obsolete: replay needed</Lb>
      <Lb at="dup" d={-14} x={1330} y={610} w={480} s={30} c={W.unknown}>● obsolete: replay needed</Lb>
      <Lb at="same" out="copy" x={1330} y={690} s={34} c={C.teal} wt={800}>same scripts</Lb>
      <Lb at="dup" x={1330} y={690} w={470} s={34} c={C.gold} wt={800}>edited scripts duplicated: one set in each jar</Lb>
      {S.on('rec') ? (
        <div style={{opacity: S.lin('rec', 10) * (1 - clamp01((tagFall - 0.15) * 2.4))}}>
          <Svg><path d={`M${RX + 380},${RY + 34} Q${RX + 430},${RY + 60} ${RX + 486},${RY - 10 + tagFall * 80}`} fill="none" stroke="#c9a066" strokeWidth={5} opacity={1 - tagFall} /></Svg>
          <B x={RX + 480} y={RY - 70 + tagFall * tagFall * 130} w={330} style={{transform: `rotate(${4 + tagFall * 30}deg)`, background: PAPER, color: INK, borderRadius: 8, padding: '10px 16px', fontSize: 27, fontWeight: 800, textAlign: 'center'}}>Coq → copy<br /><span style={{fontWeight: 600}}>(remembered)</span></B>
        </div>
      ) : null}
      <Lb at="disc" d={14} x={1330} y={830} w={480} s={28} c={C.dim}>discard the choice in Preferences</Lb>
    </>
  );
};
