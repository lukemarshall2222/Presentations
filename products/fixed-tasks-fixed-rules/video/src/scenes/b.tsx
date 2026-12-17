// Chapter 1, what Ravenscar allows: 2-1 (a fixed frame) and 2-2 (the p. 8 model, mapped onto the tower).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Title} from '../pat';
import {Tower, LeverBox, Counter, FlagHook, Cupboard, BellPull, Ringer, R, FLOOR_Y, Chip, Small, swingAt, mix, clamp01} from '../tower';

const BX = [150, 280, 410];

// ---------------------------------------------------------------- 2-1 · a fixed frame
export const S0101: React.FC = () => {
  const S = useS();
  const TX = 250, TY = 130, TS = 0.95;
  const g = (lx: number, ly: number) => [TX + lx * TS, TY + ly * TS];
  const drop = (k: string, d = 0) => S.ease(k, 22, d);
  const bellsIn = drop('tasks');
  const lockP = S.sp('lock', 0, {damping: 11, stiffness: 150});
  const rows: {cue: string; c: string; head: string; sub: string; el: [number, number]; y: number}[] = [
    {cue: 'tasks', c: R.task, head: 'tasks', sub: 'a fixed set, at library level, never ending', el: g(410, 250), y: 230},
    {cue: 'po', c: R.po, head: 'protected object', sub: 'locks: one task inside at a time', el: g(252, 532), y: 380},
    {cue: 'atomic', c: '#c9a35a', head: 'Atomic', sub: 'read and written in one indivisible step', el: g(494, 488), y: 530},
    {cue: 'so', c: R.po, head: 'suspension object', sub: 'a flag a task can wait on', el: g(154, 760), y: 680},
  ];
  return (
    <>
      <Title at="frame">What Ravenscar allows</Title>
      <In at="frame" x={0} y={0} from="fade">
        <Tower x={TX} y={TY} s={TS} tick={S.f * 3} walls={0.35}
          bells={BX.map((x, i) => ({x, floor: i, bellO: bellsIn, ropeO: bellsIn, swing: S.on('tasks') ? swingAt(S.f, i * 2, 10 * bellsIn) : 0}))}>
          {/* the gold baseline: everything below is fixed before the program starts */}
          <line x1={-100} y1={856} x2={660} y2={856} stroke={R.prio} strokeWidth={5} />
          {S.on('po') ? <g transform={`translate(0 ${-60 * (1 - drop('po'))})`} opacity={drop('po')}><LeverBox x={180} y={504} /></g> : null}
          {S.on('atomic') ? <g opacity={drop('atomic')}><Counter x={468} y={488} r={26} val="7" /></g> : null}
          {S.on('so') ? <g transform={`translate(0 ${-50 * (1 - drop('so'))})`} opacity={drop('so')}><FlagHook x={120} y={732} /></g> : null}
          {S.on('lock') ? (
            <g transform={`translate(190 146) scale(${0.6 + 0.4 * lockP})`} opacity={Math.min(1, lockP * 1.5)}>
              <rect x={-26} y={-18} width={52} height={40} rx={7} fill={rgba(R.prio, 0.3)} stroke={R.prio} strokeWidth={4} />
              <path d="M -15 -18 v -12 a 15 15 0 0 1 30 0 v 12" fill="none" stroke={R.prio} strokeWidth={5} />
            </g>
          ) : null}
        </Tower>
      </In>
      <In at="frame" d={10} x={TX - 60} y={TY + 868 * TS} from="fade"><T s={22} w={700} c={R.prio}>before the program starts</T></In>
      {/* leader lines from each part to its tag */}
      <Svg>
        {rows.map((r, i) => S.on(r.cue, 10) ? (
          <line key={i} x1={r.el[0]} y1={r.el[1]} x2={mix(r.el[0], 930, S.ease(r.cue, 16, 10))} y2={mix(r.el[1], r.y + 22, S.ease(r.cue, 16, 10))} stroke={rgba(r.c, 0.6)} strokeWidth={2.5} strokeDasharray="6 6" />
        ) : null)}
      </Svg>
      {rows.map((r, i) => (
        <In key={i} at={r.cue} d={12} x={950} y={r.y} from="left">
          <div style={{borderLeft: `6px solid ${r.c}`, paddingLeft: 18, color: C.text}}>
            <T s={36} w={800} c={r.c}>{r.head}</T>
            <T s={26} w={500} c={C.dim}>{r.sub}</T>
          </div>
        </In>
      ))}
      <In at="so" d={30} x={968} y={768} from="fade"><T s={22} w={600} c={C.dim}>also waited on: a protected object with a single <span style={{fontFamily: MONO, color: R.po}}>entry</span></T></In>
      <In at="lock" d={10} x={950} y={840} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 18, color: C.text}}>
          <T s={30} w={800} c={R.prio}>every one known in advance</T>
          <Chip c={R.prio} mono s={20}>pragma Restrictions (…)</Chip>
        </div>
      </In>
    </>
  );
};

// ---------------------------------------------------------------- 2-2 · the real-time model, mapped
export const S0102: React.FC = () => {
  const S = useS();
  const TX = 800, TY = 110, TS = 0.95;
  const gx = (lx: number) => TX + lx * TS, gy = (ly: number) => TY + ly * TS;
  const lit = (k: string, d = 0) => S.lin(k, 12, d);
  const ceil = S.on('ceiling');
  const climb = S.ease('ceiling', 40, 30);
  const held = S.on('ceiling', 70) ? 1 : 0;
  const fifo = S.on('fifo');
  // a small label in the style of the p. 8 diagram boxes
  const DLab: React.FC<{x: number; y: number; at: string; c?: string; children: React.ReactNode; right?: boolean}> = ({x, y, at, c = C.dim, children, right}) => (
    <In at={at} d={6} x={x} y={y} from="fade">
      <div style={{fontFamily: MONO, fontSize: 21, fontWeight: 700, color: c, padding: '3px 10px', border: `1.5px solid ${rgba(c, 0.6)}`, borderRadius: 6, background: rgba(C.bg, 0.8), whiteSpace: 'nowrap', transform: right ? 'translateX(-100%)' : undefined}}>{children}</div>
    </In>
  );
  return (
    <>
      <Title at="map">The real-time model</Title>
      <In at="map" x={0} y={0} from="fade">
        <Tower x={TX} y={TY} s={TS} tick={S.f * 3} floors={ceil ? ['20', '15', '10'] : []}
          bells={BX.map((x, i) => ({x, floor: i, bellO: 0.35 + 0.65 * lit('clock'), ropeO: 0.35 + 0.65 * lit('clock'), swing: S.on('clock') ? swingAt(S.f, i * 2, 8) : 0}))}>
          {/* other inputs (left wall) and outputs (right wall) */}
          <g opacity={lit('clock', 10)}>
            <rect x={44} y={600} width={14} height={50} fill="#0d0f13" stroke={C.slate} strokeWidth={2} />
            <path d="M -40 625 L 36 625" stroke={C.slate} strokeWidth={3} markerEnd="" />
            <path d="M 26 615 L 40 625 L 26 635" fill="none" stroke={C.slate} strokeWidth={3} />
            <rect x={502} y={330} width={14} height={50} fill="#0d0f13" stroke={C.slate} strokeWidth={2} />
            <path d="M 520 355 L 600 355" stroke={C.slate} strokeWidth={3} />
            <path d="M 588 345 L 602 355 L 588 365" fill="none" stroke={C.slate} strokeWidth={3} />
          </g>
          {S.on('shared') ? <g opacity={lit('shared')}><LeverBox x={200} y={504} ceilingY={ceil ? FLOOR_Y[0] + 2 : undefined} ceilingLabel={ceil ? 'ceiling 20' : undefined} held={held} lockNum={held ? '20' : undefined} /></g> : null}
          {S.on('private') ? (
            <g opacity={lit('private')}>
              <Cupboard x={62} floorY={850} />
              <Cupboard x={446} floorY={850} />
            </g>
          ) : null}
          {S.on('interrupts') ? <g opacity={lit('interrupts')}><BellPull pull={0.5 + 0.5 * Math.sin(S.f / 8)} /></g> : null}
          {/* a ringer from floor 10 climbs to the lever box on floor 15 */}
          {ceil ? <Ringer x={mix(330, 290, climb)} floorY={mix(FLOOR_Y[2], FLOOR_Y[1], climb)} c={R.task} reach={held ? -18 : -10} reachY={held ? -70 : -44} o={S.lin('ceiling', 12, 20)} /> : null}
          {/* two ringers on the same floor queue at one rope, in arrival order */}
          {fifo ? (
            <g opacity={S.lin('fifo', 12)}>
              <Ringer x={mix(520, 470, S.ease('fifo', 26, 6))} floorY={FLOOR_Y[2]} c={R.task} reach={-12} />
              <text x={424} y={FLOOR_Y[2] - 84} textAnchor="middle" fill={R.prio} fontFamily={MONO} fontSize={22} fontWeight={800}>1</text>
              <text x={mix(520, 470, S.ease('fifo', 26, 6))} y={FLOOR_Y[2] - 84} textAnchor="middle" fill={R.prio} fontFamily={MONO} fontSize={22} fontWeight={800}>2</text>
            </g>
          ) : null}
        </Tower>
      </In>
      {/* the p. 8 diagram's own labels, beside each part */}
      <DLab x={gx(222)} y={gy(28)} at="clock" right c={R.time}>Clock</DLab>
      <DLab x={gx(84)} y={gy(296)} at="clock" c={R.task} right>Task 1, 2, 3</DLab>
      <DLab x={gx(-44)} y={gy(560)} at="clock" right>Other Inputs</DLab>
      <DLab x={gx(612)} y={gy(338)} at="clock">Outputs</DLab>
      <DLab x={gx(60)} y={gy(574)} at="shared" c={R.po}>PO, SO, Atomic</DLab>
      <DLab x={gx(60)} y={gy(614)} at="shared" c={R.po}>Shared Data</DLab>
      <DLab x={gx(40)} y={gy(870)} at="private" right>Private Data</DLab>
      <DLab x={gx(590)} y={gy(780)} at="interrupts" c={R.irq}>Interrupts</DLab>
      <Small x={100} y={960} at="map" d={20}>a Ravenscar program</Small>
      {/* the rules, at the left */}
      <In at="private" d={14} x={100} y={300} w={440} from="left"><T s={26} w={600} c={C.dim}>private data: fine, as long as no other task uses it at the same time</T></In>
      <In at="ceiling" d={40} x={100} y={440} w={440} from="left">
        <T s={30} w={800} c={R.prio}>ceiling locking</T>
        <T s={24} w={500} c={C.dim}>inside, a task runs at the object's ceiling, so no other user can cut in</T>
      </In>
      <In at="fifo" d={10} x={100} y={610} w={440} from="left">
        <T s={30} w={800} c={R.task}>FIFO within priorities</T>
        <T s={24} w={500} c={C.dim}>same priority: first come, first served</T>
      </In>
      <In at="absolute" x={100} y={750} w={520} from="left">
        <T s={30} w={800} c={R.time}>absolute delays</T>
        <div style={{display: 'flex', gap: 14, marginTop: 8, alignItems: 'center', color: C.text}}>
          <Chip c={C.green} mono s={20}>delay until NextPeriod;</Chip>
          <span style={{fontFamily: MONO, fontSize: 20, color: C.red, textDecoration: 'line-through'}}>delay 0.5;</span>
        </div>
      </In>
    </>
  );
};
void FONT; void clamp01;
