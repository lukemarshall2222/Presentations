// Scenes for section 6: Walls in time and in space (S6-1 … S6-4)
import React from 'react';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {C, rgba, useS, In, Svg, Arrow} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Tx, Draw, Mark, Strike, axis, Lane, Ticks, Up, Dl, Blk, Span, Hull, Hatch, Porthole, Plan, roomC, PLAN_ROOMS, PLAN_ROW_Y, PLAN_ROOM_H, range, lerp, clamp01, mix, txt, bump} from '../motifs';

// ---------------------------------------------------------------- S6-1: an EVA clock counting down on the Job; the module's own response rack
const RESP: [string, string][] = [['END_JOB', '16.40s'], ['RESTART_PARTITION', '17.52s'], ['STOP_PARTITION', '18.96s'], ['SAFE_STATE', '20.32s'], ['RECORD_ONLY', '21.92s'], ['RECORD_AND_CONTINUE', '21.92s']];
export const F20: React.FC = () => {
  const S = useS();
  const ta = axis(300, 1260, 0, 12);
  const AY = 380, CY = 600;
  // the sand Job: 2 → 5 by "out," (its allowance), on past it, clipped back at "cut"
  const g1 = S.ease('4.00s', Math.round((12.52 - 4.0) * 30), 0);
  const over = S.on('12.52s') ? S.ease('12.52s', 300) : 0;
  const clip = S.ease('29.84s', 10);
  const sEnd = lerp(lerp(2, 5, g1) + 3.5 * over, 5, clip);
  const clock = 1 - clamp01((S.f - S.at('7.84s')) / (S.at('12.52s') - S.at('7.84s')));
  const blink = S.on('12.52s') && !S.on('14.36s') ? (Math.floor((S.f - S.at('12.52s')) / 5) % 2) : 0;
  const skyRun = S.ease('23.80s', 50);
  const rack = S.ease('14.36s', 14), open = S.ease('16.40s', 14);
  const dimC = S.ease('36.16s', 14);
  const MX = 1380, MY = 470, MW = 440, MH = 500;
  return (
    <>
      <Svg>
        <Lane x0={300} x1={1260} y={AY} label="level A" c={C.sky} p={S.ease('0.72s', 14)} />
        <Lane x0={300} x1={1260} y={CY} label="level C" c={C.sand} p={S.ease('0.72s', 14)} o={1 - 0.55 * dimC} />
        {S.on('0.72s') ? <Ticks px={ta} y={CY + 60} ts={[0, 2, 4, 6, 8, 10, 12]} o={S.lin('0.72s', 10) * (1 - 0.5 * dimC)} /> : null}
        {/* sky Jobs with their allowance strips */}
        {[0, 6].map((t, i) => {
          const end = i === 1 ? lerp(t + 1.5, t + 3.6, skyRun) : t + 1.5;
          return <g key={t} opacity={S.lin('0.72s', 10, 6)}>
            <rect x={ta(t)} y={AY + 8} width={ta(t + 2) - ta(t)} height={10} rx={4} fill={C.amber} />
            <Blk x1={ta(t)} x2={ta(end)} y={AY} c={C.sky} />
          </g>;
        })}
        {S.on('23.80s') ? <g opacity={S.lin('23.80s', 10, 30)}><path d={`M${ta(9.7)},${AY - 70} l26,-26 l8,8 l-26,26 Z`} fill={C.text} /></g> : null}
        {/* the sand Job and its allowance */}
        <g opacity={1 - 0.55 * dimC}>
          <rect x={ta(2)} y={CY + 8} width={ta(5) - ta(2)} height={10} rx={4} fill={C.amber} opacity={S.lin('0.72s', 10, 6)} />
          {S.on('4.00s') ? <Blk x1={ta(2)} x2={ta(sEnd)} y={CY} c={C.sand} /> : null}
          {clip > 0 ? <line x1={ta(5)} y1={CY - 60} x2={ta(5)} y2={CY + 10} stroke={C.red} strokeWidth={6} opacity={clip} /> : null}
          {/* the EVA clock clipped to the Job */}
          {S.on('7.84s') ? <g opacity={S.lin('7.84s', 8) * (blink ? 0.3 : 1)} transform={`translate(${ta(2) + 30},${CY - 120})`}>
            <rect x={-34} y={-34} width={68} height={68} rx={12} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
            <circle r={22} fill="none" stroke={C.line} strokeWidth={8} />
            <circle r={22} fill="none" stroke={C.amber} strokeWidth={8} strokeDasharray={`${2 * Math.PI * 22} ${2 * Math.PI * 22}`} strokeDashoffset={2 * Math.PI * 22 * (1 - clock)} transform="rotate(-90)" />
          </g> : null}
        </g>
        {/* the analysis bracket */}
        {dimC > 0 ? <Span xa={ta(0)} xb={ta(12)} y={AY - 110} c={C.green} o={dimC} label="the analysis" s={28} /> : null}
        {/* the sand module, with its response rack */}
        {S.on('14.36s') ? <Hull x={MX} y={MY} w={MW} h={MH} c={C.sand} o={rack} fill={0.08} /> : null}
      </Svg>
      <Illus x={ta(2) - 10} y={CY - 200} at="7.84s" />
      <Lb at="7.84s" x={ta(2) + 80} y={CY - 140} s={26} c={C.slate}>hardware timer</Lb>
      <Lb at="12.52s" x={ta(5) + 10} y={CY + 22} s={26} c={C.red} out="29.84s">0: budget gone</Lb>
      <Lb at="4.00s" x={ta(6)} y={CY - 110} s={26} c={C.sand} out="7.84s">keeps on running</Lb>
      <Lb at="23.80s" x={ta(9.9)} y={AY - 112} s={24} c={C.text} mono out="36.16s">RECORD_AND_CONTINUE</Lb>
      <Lb at="29.84s" x={ta(5) + 14} y={CY - 100} s={26} c={C.red} mono>END_JOB</Lb>
      <Lb at="36.16s" x={ta(6)} y={CY + 110} s={30} c={C.dim}>ignored by the analysis</Lb>
      <Lb at="14.36s" x={MX + 24} y={MY + 20} s={28} c={C.sand}>overrun response</Lb>
      {RESP.map(([t, k], i) => {
        const p = i === 0 ? rack : open;
        if (p <= 0) return null;
        const lit = S.on(k) ? 1 : 0;
        return <div key={t} style={{position: 'absolute', left: MX + 24, top: MY + 76 + lerp(0, i * 66, i === 0 ? 1 : open), width: MW - 48, height: 54, opacity: p, boxSizing: 'border-box', borderRadius: 10, border: `2.5px solid ${lit ? C.sand : C.line}`, background: lit ? rgba(C.sand, 0.16) : C.panel2, display: 'flex', alignItems: 'center', paddingLeft: 16, ...txt(26, 700, lit ? C.text : C.dim, true)}}>{t}</div>;
      })}
      <Lb at="23.80s" x={MX + 24} y={MY + MH + 10} s={24} c={C.dim} wrap w={MW}>RECORD_AND_CONTINUE: the most trusted partition only</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S6-2: the airlock cycle; a budget refused below the record
export const F21: React.FC = () => {
  const S = useS();
  const rigOut = S.ease('13.60s', 12);
  const dots = [3.1, 3.6, 3.3, 4.0, 3.8, 3.4, 4.2, 3.7, 3.9, 3.5];
  const ra = axis(640, 1240, 2.5, 5);
  const longest = 4.2, record = 4.6;
  const slider = S.on('9.32s') ? lerp(3.8, record, S.ease('9.32s', 40, 6)) : 3.8;
  const sliderRed = S.on('9.32s') ? 1 - S.ease('10.60s', 10) : 0;
  // airlock
  const LY = 800, AX0 = 900, AX1 = 1180;
  const outerShut = S.on('31.36s') && !S.on('35.92s') ? 1 : 0;
  const cyc = S.on('31.36s') ? clamp01((S.f - S.at('31.36s')) / (S.at('35.92s') - S.at('31.36s'))) : 0;
  const waits = S.on('37.56s') ? Math.min(4, Math.floor(1 + (S.f - S.at('37.56s')) / 12)) : 0;
  const flash = S.on('39.36s') ? bump(S.lin('39.36s', 16)) : 0;
  // events: a burst, each moving right; after the first passes, the rest queue at the outer hatch
  const ev = range(0, 6).map(i => {
    const t0 = S.at('24.24s') + i * 8;
    const x = 140 + (S.f - t0) * 22;
    const q = AX0 - 24 - (i - 1) * 34;
    if (i === 0) {
      const pass = S.ease('30.08s', 20);
      return S.f < t0 ? null : [Math.min(x, AX0 - 24) + pass * (AX1 + 120 - AX0 + 24), LY];
    }
    return S.f < t0 ? null : [Math.min(x, q), LY];
  });
  return (
    <>
      {/* the rig, then the emulator */}
      <Svg>
        {S.on('2.88s') ? <g opacity={S.lin('2.88s', 10) * (1 - rigOut)}>
          <rect x={120} y={210} width={220} height={150} rx={12} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} />
          <rect x={160} y={250} width={60} height={60} rx={6} fill="none" stroke={C.slate} strokeWidth={3} />
          <rect x={370} y={230} width={170} height={110} rx={12} fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={3} />
          <path d="M385,300 l20,0 l0,-30 l20,0 l0,30 l20,0 l0,-30 l20,0 l0,30 l20,0" fill="none" stroke={C.green} strokeWidth={3} />
          <line x1={340} y1={285} x2={370} y2={285} stroke={C.slate} strokeWidth={3} />
        </g> : null}
        {rigOut > 0 ? <g opacity={rigOut}>
          <rect x={120} y={210} width={420} height={150} rx={12} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
          <Tx x={330} y={262} s={34} c={C.slate}>QEMU</Tx>
          <Tx x={330} y={316} s={26} c={C.dim} w={600}>cycle counter</Tx>
          <Strike x1={240} x2={420} y={308} p={S.ease('13.60s', 10, 8)} />
        </g> : null}
        {/* run lengths */}
        {S.on('3.60s') ? <g opacity={1 - rigOut}>
          <line x1={640} y1={330} x2={1240} y2={330} stroke={C.dim} strokeWidth={3} />
          {dots.map((d, i) => S.on('3.60s', i * 3) ? <circle key={i} cx={ra(d)} cy={lerp(200, 310 - (i % 3) * 22, S.ease('3.60s', 8, i * 3))} r={10} fill={C.text} /> : null)}
          {S.on('6.24s') ? <line x1={ra(longest)} y1={200} x2={ra(longest)} y2={350} stroke={C.text} strokeWidth={3} /> : null}
          {S.on('7.52s') ? <line x1={ra(record)} y1={180} x2={ra(record)} y2={370} stroke={C.green} strokeWidth={4} /> : null}
          {S.on('9.32s') ? <g><line x1={ra(slider)} y1={380} x2={ra(slider)} y2={420} stroke={mix(C.amber, C.red, sliderRed)} strokeWidth={6} /><rect x={ra(slider) - 16} y={410} width={32} height={24} rx={6} fill={mix(C.amber, C.red, sliderRed)} /></g> : null}
        </g> : null}
        {/* on QEMU: a long Job runs through the dashed budget; only its deadline turns red */}
        {S.on('13.60s') ? <g opacity={rigOut}>
          <Lane x0={640} x1={1240} y={330} />
          <line x1={840} y1={230} x2={840} y2={340} stroke={C.amber} strokeWidth={4} strokeDasharray={S.on('17.60s') ? '10 8' : undefined} />
          <Blk x1={660} x2={lerp(700, 1180, S.ease('20.56s', 30))} y={330} c={C.sky} />
          <Dl x={1100} y={330} h={110} miss={S.ease('20.56s', 10, 22)} />
        </g> : null}
        {/* the airlock */}
        {S.on('24.24s') ? <g opacity={S.lin('24.24s', 10)}>
          <line x1={120} y1={LY} x2={AX0} y2={LY} stroke={C.slate} strokeWidth={5} />
        </g> : null}
        {S.on('28.16s') ? <g opacity={S.lin('28.16s', 10)}>
          <rect x={AX0} y={LY - 80} width={AX1 - AX0} height={160} rx={24} fill={rgba(C.copper, 0.1)} stroke={C.copper} strokeWidth={5} />
          <Hatch x={AX0} y={LY} h={90} open={1 - outerShut} c={C.copper} />
          <Hatch x={AX1} y={LY} h={90} open={1} c={C.copper} />
          <rect x={AX0} y={LY + 100} width={AX1 - AX0} height={18} rx={9} fill={C.line} />
          <rect x={AX0} y={LY + 100} width={(AX1 - AX0) * cyc} height={18} rx={9} fill={C.amber} />
        </g> : null}
        {/* the owning module */}
        {S.on('28.16s') ? <g opacity={S.lin('28.16s', 10)}>
          <Hull x={AX1 + 60} y={LY - 120} w={420} h={240} c={C.sky} rim={mix(C.hull, C.red, flash)} fill={0.08 + 0.3 * flash} />
        </g> : null}
        {ev.map((p, i) => p ? <g key={i} opacity={i === 0 ? 1 - S.lin('37.56s', 8) : 1}>
          <circle cx={p[0]} cy={p[1]} r={13} fill={C.amber} />
          {i === 0 && S.on('30.08s') ? <g transform={`translate(${p[0]},${p[1] - 34})`} opacity={S.lin('30.08s', 8)}><rect x={-34} y={-20} width={68} height={34} rx={6} fill={C.copper} /><text x={0} y={6} textAnchor="middle" fill={C.bg} fontFamily="JetBrains Mono" fontWeight={800} fontSize={24}>t₀</text></g> : null}
        </g> : null)}
      </Svg>
      <Illus x={120} y={380} at="2.88s" />
      <Lb at="2.88s" x={120} y={160} s={28} c={C.slate} out="13.60s">a rig: the real board</Lb>
      {S.on('3.60s') && rigOut < 1 ? <div style={{position: 'absolute', left: 1260, top: 230, opacity: 1 - rigOut}}><Illus x={0} y={0} t="for example" /></div> : null}
      <Lb at="6.24s" x={ra(longest) - 120} y={150} s={26} c={C.text} out="13.60s">longest</Lb>
      <Lb at="7.52s" x={ra(record) + 14} y={150} s={26} c={C.green} out="13.60s">record</Lb>
      <Lb at="9.32s" x={1290} y={400} s={28} c={sliderRed > 0.5 ? C.red : C.amber} out="13.60s">{sliderRed > 0.5 ? 'budget below the record: refused' : 'budget ≥ record'}</Lb>
      <Lb at="17.60s" x={850} y={190} s={26} c={C.amber}>budget: not enforced</Lb>
      <Lb at="20.56s" x={1120} y={180} s={26} c={C.red}>deadline missed</Lb>
      <Lb at="24.24s" x={120} y={LY + 30} s={28} c={C.slate}>a chattering sensor line</Lb>
      <Lb at="28.16s" x={AX0 + 30} y={LY - 136} s={28} c={C.copper}>intake handler</Lb>
      <Illus x={AX0 - 200} y={LY - 136} at="28.16s" />
      <Lb at="31.36s" x={AX0 + 160} y={LY + 136} s={26} c={C.amber}>one MIT</Lb>
      <Lb at="35.92s" x={120} y={590} s={32} c={C.amber}>at most one intake per window</Lb>
      {S.on('37.56s') ? <div style={{position: 'absolute', left: AX1 + 80, top: LY - 100, opacity: S.lin('37.56s', 8)}}>
        <div style={{...txt(28, 700, C.text)}}>deferrals in a row</div>
        <div style={{position: 'relative', marginTop: 12, height: 46, width: 340}}>
          {range(0, 6).map(k => <div key={k} style={{position: 'absolute', left: k * 46, top: 0, width: 34, height: 40, borderRadius: 6, background: k < waits ? (k >= 3 ? C.red : C.amber) : C.panel2, border: `2px solid ${C.line}`}} />)}
          <div style={{position: 'absolute', left: 3 * 46 - 8, top: -10, width: 4, height: 62, background: C.text}} />
        </div>
        <div style={{...txt(24, 600, C.dim, true), marginTop: 6, marginLeft: 3 * 46 - 60}}>mit_threshold</div>
      </div> : null}
      <Lb at="39.36s" x={AX1 + 80} y={LY + 30} s={30} c={C.red}>a fault of the partition</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S6-3: the Job's view opened by an iris hatch
export const F22: React.FC = () => {
  const S = useS();
  const PX = 660, PY = 230, PS = 1.1;
  const [sx, sy] = roomC('rp0', PX, PY, PS);
  const irisOn = S.on('17.84s') && !S.on('19.60s');
  const R = S.ease('17.84s', 46) * 1900;
  const coverIn = S.lin('17.84s', 4);
  const lit = {
    fshared: S.on('20.24s') ? 1 : 0.25, fp0: S.on('21.84s') ? 1 : 0.25, rp0: S.on('23.12s') ? 1 : 0.25,
    fkern: 0.2, rkern: 0.2, fp2: 0.18, rp2: 0.18, fp1: 0.18, rp1: 0.18,
  } as any;
  const viewOn = S.on('17.84s');
  const hollow = S.ease('27.92s', 10);
  const tokIn = S.ease('15.28s', 16);
  const [tx, ty] = [lerp(sx - 300, sx - 40, tokIn), sy + 30];
  const stray = S.ease('34.64s', 16);
  const [rx, ry] = roomC('rp2', PX, PY, PS);
  const hx = PX + ((276 + 290 + 582) / 2) * PS; // hatch between part0 and part2 RAM rooms
  const CARD: [string, string][] = [['criticality level', '4.16s'], ['its own crate', '5.20s'], ['its own code', '6.24s'], ['its own RAM', '6.72s'], ['peripheral windows (up to five)', '8.72s'], ['its own fault responses', '10.40s']];
  return (
    <>
      <Svg>
        <Plan x={PX} y={PY} s={PS} p={S.ease('0.16s', 30)} lit={viewOn ? lit : {}} base={0.75} ts={28} />
        {/* the windows of part0: portholes in its RAM room's wall */}
        {S.on('24.08s') ? [0, 1].map(k => <Porthole key={k} x={PX + (276 + 80 + k * 110) * PS} y={PY + (PLAN_ROW_Y[1] + PLAN_ROOM_H) * PS - 4} r={22} o={S.lin('24.08s', 8, k * 4)} />) : null}
        {/* a Resource token that stays on its side of a hatch */}
        {S.on('12.96s') ? <g opacity={S.lin('12.96s', 8) * (1 - S.ease('15.28s', 8))}><rect x={hx - 52} y={PY + (PLAN_ROW_Y[1] + 30) * PS} width={34} height={34} rx={6} fill={C.sky} /><path d={`M${hx - 10},${PY + (PLAN_ROW_Y[1] + 47) * PS} l20,0`} stroke={C.red} strokeWidth={4} /></g> : null}
        {/* the Job token */}
        {tokIn > 0 ? <circle cx={tx} cy={ty} r={20} fill={hollow > 0.5 ? 'none' : C.sky} stroke={C.sky} strokeWidth={5} /> : null}
        {stray > 0 ? <g>
          <line x1={tx + 20} y1={ty} x2={lerp(tx + 20, hx - 12, stray)} y2={ty} stroke={stray >= 1 ? C.red : C.sky} strokeWidth={4} strokeDasharray="10 7" />
          {stray >= 1 ? <circle cx={hx - 12} cy={ty} r={14} fill="none" stroke={C.red} strokeWidth={4} /> : null}
        </g> : null}
        {/* things it can't reach */}
        {S.on('29.68s') ? <g opacity={S.lin('29.68s', 8)}>
          <rect x={700} y={820} width={190} height={90} rx={12} fill={rgba(C.slate, 0.08)} stroke={mix(C.slate, '#555b66', S.ease('29.68s', 12, 8))} strokeWidth={3} />
          <Tx x={795} y={875} s={30} c={mix(C.slate, '#555b66', S.ease('29.68s', 12, 8))} mono>MPU</Tx>
        </g> : null}
        {S.on('30.72s') ? <g opacity={S.lin('30.72s', 8)} stroke={mix(C.slate, '#555b66', S.ease('30.72s', 12, 8))} strokeWidth={6} strokeLinecap="round">
          <line x1={1010} y1={900} x2={1060} y2={830} /><line x1={980} y1={905} x2={1080} y2={905} /><circle cx={1060} cy={830} r={10} fill="none" />
        </g> : null}
        {S.on('32.40s') ? <g opacity={S.lin('32.40s', 8)}><rect x={PX + 186 * PS} y={PY + 40 * PS} width={180 * PS} height={150 * PS} rx={18} fill="none" stroke={C.copper} strokeWidth={5} /><Hatch x={PX + 374 * PS} y={PY + 115 * PS} h={60} open={0} lock={1} c={C.copper} /></g> : null}
      </Svg>
      {/* the view loading: a dark cover cut open by an iris hatch centred on part0 */}
      {irisOn ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={R > 0.5 ? [irisWipe({center: [sx / 1920, sy / 1080], points: 48, outerRadius: Math.min(2000, R), feather: 30})] : []}>
          <div style={{position: 'absolute', inset: 0, background: rgba(C.bg, 0.92 * coverIn)}} />
        </Fx>
      ) : null}
      <Illus x={PX + 900} y={PY + 470} t="illustration" at="0.16s" />
      <Lb at="0.16s" x={PX} y={PY - 70} s={28} c={C.dim}>room sizes illustrative</Lb>
      <In at="1.76s" x={100} y={230} w={500} h={430} from="left">
        <div style={{height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.sky}`, background: rgba(C.sky, 0.08), padding: '16px 24px'}}>
          <div style={{...txt(30, 800, C.sky)}}>a partition</div>
          {CARD.map(([t, k]) => <div key={t} style={{...txt(28, 600, S.on(k) ? C.text : '#4a505c'), marginTop: 18, whiteSpace: 'normal'}}>{t}</div>)}
        </div>
      </In>
      <Lb at="12.96s" x={100} y={690} s={30} c={C.text} out="15.28s">Resources never cross partitions</Lb>
      <Lb at="20.24s" x={PX} y={PY + 510} s={28} c={C.text}>its view: shared read-only code (core + rsk), its code, its RAM, its windows</Lb>
      <Lb at="25.60s" x={PX} y={PY + 560} s={34} c={C.sky}>≤ 8 MPU regions</Lb>
      <Lb at="27.92s" x={100} y={760} s={30} c={C.text}>unprivileged: can't…</Lb>
      <Lb at="29.68s" x={700} y={925} s={24} c={C.dim}>change the view</Lb>
      <Lb at="30.72s" x={960} y={925} s={24} c={C.dim}>mask interrupts</Lb>
      <Lb at="32.40s" x={1160} y={850} s={26} c={C.copper}>reach the kernel</Lb>
      <Lb at="33.04s" x={1160} y={900} s={26} c={C.dim}>or another partition</Lb>
      <Lb at="37.12s" x={sx - 120} y={PY - 70} s={30} c={C.red} mono>fault: part0</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S6-4: rooms in doubling lengths berthing largest first; a DMA arm's reach clipped
export const F23: React.FC = () => {
  const S = useS();
  const RX = 100, RYt = 200, RW = 620, RH = 380, FLOOR = RYt + RH;
  const grow = S.ease('6.24s', 40);
  const spark = S.on('6.24s') ? bump(S.lin('6.24s', 18, 30)) : 0;
  const ROOMS: [number, number][] = [[4, 60], [8, 120], [16, 240], [32, 480]];
  const SPX = 840, SPY = 480;
  const berth = S.ease('12.08s', 30);
  const rowX = (i: number) => SPX + ROOMS.slice(0, i).reduce((a, r) => a + r[1] + 16, 0);
  const berthX: Record<number, number> = {32: SPX, 16: SPX + 480, 8: SPX + 720, 4: SPX + 840};
  const over = S.ease('14.56s', 14);
  const red = S.ease('15.32s', 10);
  const env = S.ease('22.12s', 20);
  const trim = S.ease('23.92s', 18);
  const msg = S.ease('29.52s', 30);
  const back = S.ease('36.08s', 14);
  return (
    <>
      <Svg>
        {/* the sky RAM room, in section */}
        {S.on('3.80s') ? <g opacity={S.lin('3.80s', 12)}>
          <rect x={RX} y={RYt} width={RW} height={RH} rx={16} fill={rgba(C.sky, 0.08)} stroke={C.hull} strokeWidth={4} />
          <rect x={RX - 10} y={FLOOR - 4} width={RW + 20} height={18} rx={6} fill={C.hull} />
          <rect x={RX + 30} y={RYt + 30} width={RW - 60} height={90} rx={10} fill={rgba(C.sky, 0.3)} stroke={C.sky} strokeWidth={2} />
          <rect x={RX + 30} y={lerp(FLOOR - 150, FLOOR - 150, grow)} width={220} height={lerp(110, 146, grow)} rx={10} fill={rgba(C.amber, 0.25)} stroke={C.amber} strokeWidth={3} />
          {spark > 0 ? <g transform={`translate(${RX + 140},${FLOOR})`} opacity={spark}>{range(0, 8).map(k => <line key={k} x1={0} y1={0} x2={Math.cos(k * 0.78) * 34} y2={Math.sin(k * 0.78) * 34} stroke={C.red} strokeWidth={4} />)}</g> : null}
        </g> : null}
        {/* the DMA arm and its reach */}
        {S.on('20.16s') ? <g opacity={S.lin('20.16s', 10)}>
          <rect x={RX + 380} y={RYt + 190} width={120} height={60} rx={10} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} />
          <path d={`M${RX + 440},${RYt + 250} l0,40 l60,40`} fill="none" stroke={C.slate} strokeWidth={6} strokeLinecap="round" />
          {env > 0 ? (() => {
            const r = lerp(60, 330, env);
            const cx = RX + 440, cy = RYt + 260;
            const clipR = trim > 0 ? {x: lerp(cx - r, RX + 4, trim), y: lerp(cy - r, RYt + 4, trim), x2: lerp(cx + r, RX + RW - 4, trim), y2: lerp(cy + r, FLOOR - 6, trim)} : null;
            return <g>
              {clipR ? <rect x={clipR.x} y={clipR.y} width={clipR.x2 - clipR.x} height={clipR.y2 - clipR.y} rx={14} fill="none" stroke={C.copper} strokeWidth={4} /> : null}
              <circle cx={cx} cy={cy} r={lerp(r, 0.01, trim)} fill="none" stroke={C.slate} strokeWidth={3} strokeDasharray="10 8" opacity={1 - trim} />
            </g>;
          })() : null}
        </g> : null}
        {/* the RAM spine and doubling rooms */}
        {S.on('10.64s') ? <g>
          <line x1={SPX} y1={SPY} x2={SPX + 900} y2={SPY} stroke={rgba(C.hull, 0.5)} strokeWidth={12} opacity={S.lin('12.08s', 10)} />
          <line x1={SPX + 900} y1={SPY - 40} x2={SPX + 900} y2={SPY + 40} stroke={C.hull} strokeWidth={4} opacity={S.lin('12.08s', 10)} />
          {ROOMS.map(([kb, w], i) => {
            const x = lerp(rowX(i), berthX[kb], berth), y = lerp(250, SPY - 45, berth);
            return <g key={kb} opacity={S.lin('10.64s', 8, i * 3)}>
              <rect x={x} y={y} width={w} height={90} rx={12} fill={rgba(C.sky, 0.14)} stroke={C.hull} strokeWidth={3} />
              <Tx x={x + w / 2} y={y + 56} s={kb === 4 ? 22 : 26} c={C.text} mono>{kb}</Tx>
            </g>;
          })}
          {over > 0 ? <g opacity={over}>
            <rect x={SPX + 900} y={SPY - 45 - 30 * (1 - over)} width={120} height={90} rx={12} fill={rgba(mix(C.sand, C.red, red), 0.18)} stroke={mix(C.hull, C.red, red)} strokeWidth={3} />
            <Tx x={SPX + 960} y={SPY + 11 - 30 * (1 - over)} s={26} c={C.text} mono>8</Tx>
          </g> : null}
        </g> : null}
        {/* validation at the hatch */}
        {S.on('29.52s') ? <g opacity={S.lin('29.52s', 10)}>
          <Hull x={200} y={740} w={560} h={220} c={C.sand} fill={0.1} />
          <Hull x={960} y={740} w={760} h={220} c={C.sky} fill={0.1} />
          <Hatch x={860} y={850} h={90} open={1} />
          {(() => {
            const x = back > 0 ? lerp(980, 640, back) : lerp(560, 980, msg);
            return <rect x={x - 30} y={826} width={60} height={48} rx={8} fill={back > 0 ? C.red : C.sand} />;
          })()}
          {S.on('33.44s') ? <g opacity={S.lin('33.44s', 8)}><line x1={1080} y1={760} x2={1010} y2={820} stroke={C.slate} strokeWidth={5} /><circle cx={1010} cy={820} r={9} fill={C.slate} /></g> : null}
        </g> : null}
      </Svg>
      <Lb at="3.80s" x={RX + 40} y={RYt + 52} s={28} c={C.sky}>data</Lb>
      <Lb at="3.80s" x={RX + 50} y={FLOOR - 128} s={28} c={C.amber}>stack ↓</Lb>
      <Lb at="3.80s" x={RX} y={RYt - 54} s={28} c={C.text}>part0 RAM, in section</Lb>
      <Lb at="6.24s" x={RX + 270} y={FLOOR - 90} s={26} c={C.red} out="19.28s">hits the floor wall</Lb>
      <Lb at="8.56s" x={RX + 260} y={RYt + 60} s={26} c={C.green} out="19.28s">untouched</Lb>
      <Lb at="10.64s" x={SPX} y={190} s={28} c={C.text}>KiB: powers of two</Lb>
      <Lb at="12.08s" x={SPX} y={SPY + 60} s={26} c={C.dim} out="14.56s">largest first</Lb>
      <Lb at="15.32s" x={SPX + 380} y={SPY + 90} s={28} c={C.red}>rejected at generation</Lb>
      <In at="18.32s" x={SPX + 380} y={SPY + 140} from="up"><span style={{...txt(26, 700, C.dim), textDecoration: 'line-through', textDecorationColor: C.red, textDecorationThickness: 3}}>at link time</span></In>
      <Lb at="20.16s" x={RX + 380} y={RYt + 146} s={26} c={C.slate}>DMA</Lb>
      <Lb at="27.16s" x={RX} y={FLOOR + 30} s={28} c={C.copper}>buffer inside its own RAM</Lb>
      <Lb at="29.52s" x={220} y={690} s={28} c={C.sand}>less trusted</Lb>
      <Lb at="29.52s" x={980} y={690} s={28} c={C.sky}>more trusted</Lb>
      <Lb at="33.44s" x={1100} y={790} s={28} c={C.slate}>the receiver validates</Lb>
      <Lb at="36.08s" x={260} y={880} s={28} c={C.red}>rejected: the sender's fault</Lb>
    </>
  );
};
