// Scenes for section 6: The command pattern (S6-1 … S6-3)
import React from 'react';
import {C, MONO, rgba, useS, H, Ring} from '../kit';
import {Lb, Tx, Layer, Terminal, CodeCard, Tab, TABS, TabRow, Draw, Tick, lerp, clamp01, mix, bump, txt, PANEL, CAPOFF} from '../motifs';
import {BinderPage} from './s5';

// ---------------------------------------------------------------- S6-1: four roles
const ROLES = [
  {n: 'client', code: 'commands[]', c: C.teal, at: '8.60s'},
  {n: 'invoker', code: 'the parser', c: C.blue, at: '15.24s'},
  {n: 'command', code: 'struct commandStruct', c: C.teal, at: '22.48s'},
  {n: 'receiver', code: 'CmdFlashTest', c: C.blue, at: '31.68s'},
];
const cx = (i: number) => 300 + i * 440;

/** One lever of the gear-lever row: a slot plate and a knob that drops (down 0..1). */
const Lever: React.FC<{x: number; y: number; down?: number; hl?: number}> = ({x, y, down = 0, hl = 0}) => {
  const ky = lerp(y + 26, y + 144, down);
  return (
    <g>
      {hl > 0 ? <rect x={x - 38} y={y - 12} width={76} height={194} rx={14} fill="none" stroke={C.teal} strokeWidth={4} opacity={hl} /> : null}
      <rect x={x - 26} y={y} width={52} height={170} rx={10} fill={CAPOFF} stroke={C.slate} strokeWidth={3} />
      <rect x={x - 6} y={y + 18} width={12} height={134} rx={6} fill="#0b0d12" />
      <line x1={x} y1={y + 85} x2={x} y2={ky} stroke={C.slate} strokeWidth={8} strokeLinecap="round" />
      <circle cx={x} cy={ky} r={20} fill={rgba(C.text, 0.15)} stroke={C.text} strokeWidth={4} />
      <circle cx={x} cy={ky} r={8} fill={C.text} />
    </g>
  );
};

export const F21: React.FC = () => {
  const S = useS();
  const gap = S.ease('5.68s', 16);
  const twoO = 1 - S.ease('6.88s', 10);
  const sheet = S.lin('8.60s', Math.round((13.44 - 8.6) * 30));
  const called = S.ease('17.52s', 8);
  const grey = S.ease('20.32s', 20) * (1 - S.ease('s3', 12));
  const levers = S.ease('24.64s', 12);
  const drop = S.ease('32.96s', 12);
  const jack = S.ease('32.96s', 22, 8);
  const tok = S.ease('36.00s', 100);
  const tokX = lerp(cx(1), cx(3), tok);
  const opened = S.ease('40.48s', 8);
  return (
    <>
      <H at="1.92s" color={C.teal}>The command pattern</H>
      {/* deciding to run | the work */}
      {S.on('3.44s') && twoO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: twoO}}>
          <div style={{position: 'absolute', left: lerp(420, 260, gap), top: 300, width: 480, height: 130, borderRadius: 18, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 700, C.text), opacity: S.ease('3.44s', 8)}}>deciding to run</div>
          {S.on('5.28s') ? <div style={{position: 'absolute', left: lerp(1020, 1180, gap), top: 300, width: 480, height: 130, borderRadius: 18, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 700, C.text), opacity: S.ease('5.28s', 8)}}>the work</div> : null}
        </div>
      ) : null}
      {/* the cockpit strip */}
      {S.on('6.88s') ? (
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0, opacity: S.ease('6.88s', 14, 4)}}>
          <rect x={80} y={470} width={1760} height={520} rx={22} fill={PANEL} stroke={C.line} strokeWidth={3} />
          {[1, 2, 3].map(i => <line key={i} x1={80 + i * 440} y1={490} x2={80 + i * 440} y2={970} stroke={C.line} strokeWidth={2} strokeDasharray="6 8" />)}
        </svg>
      ) : null}
      {/* four frames */}
      {ROLES.map((r, i) => {
        if (!S.on('6.88s', 4)) return null;
        const fill = S.ease(r.at, 10);
        return (
          <div key={r.n} style={{position: 'absolute', left: cx(i) - 200, top: 250, width: 400, height: 140, boxSizing: 'border-box', borderRadius: 18, border: `3px ${fill > 0 ? 'solid' : 'dashed'} ${fill > 0 ? r.c : C.line}`, background: rgba(r.c, 0.12 * fill), opacity: S.ease('6.88s', 10, 4 + i * 3), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
            {fill > 0 ? <div style={{...txt(36, 800, r.c), opacity: fill}}>{r.n}</div> : null}
            {fill > 0 ? <div style={{...txt(r.code.length > 14 ? 24 : 28, 600, C.text, true), opacity: fill}}>{r.code}</div> : null}
          </div>
        );
      })}
      <Layer>
        {/* 1: the wiring sheet */}
        {S.on('8.60s') ? (
          <g opacity={S.ease('8.60s', 8)}>
            <rect x={cx(0) - 160} y={520} width={320} height={290} rx={10} fill={rgba(C.text, 0.05)} stroke={C.slate} strokeWidth={3} />
            <Tx x={cx(0)} y={552} s={22} c={C.dim} w={800} mono>WIRING</Tx>
            <Draw d={`M${cx(0) - 120},600 L${cx(0) - 40},600 L${cx(0) - 40},680 L${cx(0) + 60},680 L${cx(0) + 60},610 L${cx(0) + 120},610 M${cx(0) - 120},640 L${cx(0) - 80},640 L${cx(0) - 80},760 L${cx(0) + 120},760 M${cx(0) - 40},680 L${cx(0) - 40},720 L${cx(0) + 20},720 L${cx(0) + 20},760`} p={sheet} c={C.teal} w={4} len={1400} />
            {[[-120, 600], [120, 610], [-120, 640], [120, 760], [20, 760]].map(([a, b], k) => sheet > 0.15 + k * 0.17 ? <circle key={k} cx={cx(0) + a} cy={b} r={7} fill={C.teal} /> : null)}
          </g>
        ) : null}
        {/* 2: the checklist line */}
        {S.on('15.24s') ? (
          <g opacity={S.ease('15.24s', 8)}>
            <rect x={cx(1) - 170} y={540} width={340} height={230} rx={12} fill={rgba(C.text, 0.05)} stroke={C.slate} strokeWidth={3} />
            <Tx x={cx(1)} y={576} s={22} c={C.dim} w={800} mono>CHECKLIST</Tx>
            {called > 0 ? <rect x={cx(1) - 150} y={604} width={300} height={44} rx={8} fill={rgba(C.gold, 0.22 * called)} stroke={C.gold} strokeWidth={2} opacity={called} /> : null}
            <Tx x={cx(1)} y={635} s={26} c={called > 0.5 ? C.gold : C.text} w={700} mono>GEAR ..... DOWN</Tx>
            {[680, 720].map(y => <rect key={y} x={cx(1) - 130} y={y} width={260} height={10} rx={5} fill={rgba(C.slate, 0.3)} />)}
            {called > 0 ? <path d={`M${cx(1) - 186},626 l-22,-16 l0,32 Z`} fill={C.gold} opacity={called} /> : null}
          </g>
        ) : null}
        {/* 3: the row of levers, all alike */}
        {levers > 0 ? (
          <g opacity={levers}>
            {[0, 1, 2, 3].map(k => <Lever key={k} x={cx(2) - 120 + k * 80} y={510} down={k === 1 ? drop : 0} hl={k === 1 ? 1 : 0} />)}
          </g>
        ) : null}
        {/* 4: the jack and the wheels */}
        {S.on('31.68s') ? (
          <g opacity={S.ease('31.68s', 8)}>
            <rect x={cx(3) - 26} y={510} width={52} height={130} rx={8} fill={rgba(C.blue, 0.18)} stroke={C.blue} strokeWidth={3} />
            <rect x={cx(3) - 9} y={640} width={18} height={20 + 180 * jack} fill={C.slate} />
            <rect x={cx(3) - 70} y={652 + 180 * jack} width={140} height={14} rx={7} fill={C.slate} />
            {[-46, 46].map(dx => (
              <g key={dx}>
                <circle cx={cx(3) + dx} cy={700 + 180 * jack} r={40} fill={rgba(C.text, 0.08)} stroke={C.text} strokeWidth={6} />
                <circle cx={cx(3) + dx} cy={700 + 180 * jack} r={12} fill={C.slate} />
              </g>
            ))}
            {jack > 0.95 ? <Tick x={cx(3) + 120} y={600} c={C.green} p={S.ease('32.96s', 10, 30)} /> : null}
          </g>
        ) : null}
        {/* the call goes through, lever to jack */}
        {S.on('32.96s') ? <Draw d={`M${cx(2) - 40},510 L${cx(2) - 40},488 L${cx(3)},488 L${cx(3)},510`} p={S.ease('32.96s', 10)} c={C.gold} w={5} len={800} o={1 - S.ease('32.96s', 14, 26)} /> : null}
        {/* the request token */}
        {S.on('36.00s') ? (() => {
          const w = lerp(120, 200, opened);
          return (
            <g opacity={S.ease('36.00s', 8)}>
              <rect x={tokX - w / 2} y={405} width={w} height={44} rx={10} fill={mix(rgba(C.slate, 0.3), rgba(C.gold, 0.3), opened)} stroke={mix(C.slate, C.gold, opened)} strokeWidth={3} />
              {S.on('37.92s') ? <Tx x={tokX} y={436} s={24} c={opened > 0.5 ? C.gold : C.text} w={700} mono>{opened > 0.5 ? 'FlashTest()' : 'Exec()'}</Tx> : null}
            </g>
          );
        })() : null}
      </Layer>
      {/* 3: the struct, its execute field */}
      <CodeCard x={cx(2) - 190} y={730} w={380} s={24} at="24.64s" lines={[{t: 'struct commandStruct {', g: 't'}, {t: '    name;', g: 't'}, {t: '    execute;', g: 't'}, {t: '    help;', g: 't'}, {t: '};', g: 't'}]}
        hl={i => (i === 2 ? S.ease('29.12s', 8) : 0)} hc={() => C.gold} />
      <Lb at="13.44s" x={cx(0) - 190} y={850} w={380} s={28} c={C.dim} wt={600} it center wrap>drawn before the first flight</Lb>
      {/* everything to the right of the invoker greys out */}
      {grey > 0 ? <div style={{position: 'absolute', left: 960, top: 240, width: 920 * grey, height: 760, background: rgba(C.bg, 0.78), color: C.text}} /> : null}
    </>
  );
};

// ---------------------------------------------------------------- S6-2: the knowledge barrier
const CMDS = ['Ver', 'FlashTest', 'BlinkLED'];
const FACE = 900;
const TY = [400, 560, 720, 880];

/** A toggle sticking out to the left of a face at (x, y): a lever and a knob. */
const Toggle: React.FC<{x: number; y: number; o?: number; dashed?: boolean; c?: string}> = ({x, y, o = 1, dashed, c = C.teal}) => (
  <g opacity={o}>
    <rect x={x - 14} y={y - 24} width={14} height={48} rx={4} fill={dashed ? 'none' : rgba(c, 0.25)} stroke={c} strokeWidth={3} strokeDasharray={dashed ? '6 5' : undefined} />
    <rect x={x - 76} y={y - 9} width={62} height={18} rx={9} fill={dashed ? 'none' : rgba(c, 0.35)} stroke={c} strokeWidth={3} strokeDasharray={dashed ? '6 5' : undefined} />
    <circle cx={x - 84} cy={y} r={15} fill={dashed ? 'none' : c} stroke={c} strokeWidth={3} strokeDasharray={dashed ? '5 5' : undefined} />
  </g>
);

export const F22: React.FC = () => {
  const S = useS();
  const pan = S.ease('10.16s', 22);
  const cardsO = 1 - pan;
  const wireDim = 1 - 0.7 * S.ease('33.92s', 14);
  const shuffle = S.ease('28.24s', 24);
  const pulse = bump(S.lin('37.76s', 20));
  const inv = {x: 120, y: 520, w: 280, h: 140};
  const cardY = [300, 510, 720];
  return (
    <>
      {/* input onto the invoker */}
      <Layer>
        {S.on('1.76s') ? <Draw d={`M260,250 L260,${inv.y - 8}`} p={S.ease('1.76s', 14)} c={C.rose} w={6} len={300} /> : null}
        {S.on('1.76s') ? <path d={`M260,${inv.y - 2} l-14,-24 l28,0 Z`} fill={C.rose} opacity={S.ease('1.76s', 8, 10)} /> : null}
      </Layer>
      <Lb at="1.76s" x={290} y={330} s={30} c={C.rose}>input</Lb>
      <div style={{position: 'absolute', left: inv.x, top: inv.y, width: inv.w, height: inv.h, borderRadius: 18, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(36, 700, C.text), opacity: S.ease('1.20s', 10)}}>invoker</div>
      {/* three command cards, before they become one panel */}
      {S.on('4.24s') && cardsO > 0 ? (
        <div style={{position: 'absolute', inset: 0, opacity: cardsO}}>
          <Layer>
            {cardY.map((y, i) => <line key={i} x1={inv.x + inv.w} y1={inv.y + 70} x2={540} y2={y + 75} stroke={C.line} strokeWidth={3} opacity={S.ease('4.24s', 10, i * 4)} />)}
          </Layer>
          {cardY.map((y, i) => (
            <div key={i} style={{position: 'absolute', left: 620 + 280 * pan, top: y, width: 440, height: 150, borderRadius: 16, border: `2.5px solid ${C.line}`, background: PANEL, opacity: S.ease('4.24s', 10, i * 4), transform: `translateX(${(1 - S.ease('4.24s', 12, i * 4)) * -60}px)`}}>
              <div style={{position: 'absolute', left: 40, top: 22, ...txt(32, 700, C.text, true)}}>{CMDS[i]}</div>
              {S.on('8.40s') ? <div style={{position: 'absolute', left: 40, top: 86, ...txt(26, 700, C.teal, true), opacity: S.ease('8.40s', 8)}}>Exec()</div> : null}
            </div>
          ))}
          <Layer>
            {cardY.map((y, i) => S.on('6.56s') ? <Toggle key={i} x={620 + 280 * pan} y={y + 75} o={S.ease('6.56s', 10, i * 3)} /> : null)}
          </Layer>
        </div>
      ) : null}
      {/* the panel in cross-section */}
      {pan > 0 ? (
        <Layer o={pan}>
          {/* the face and its body */}
          <rect x={FACE} y={330} width={36} height={640} fill={rgba(C.slate, 0.12)} />
          <line x1={FACE} y1={330} x2={FACE} y2={970} stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" />
          {[0, 1, 2].map(i => <Toggle key={i} x={FACE} y={TY[i]} />)}
          {[0, 1, 2].map(i => <Tx key={i} x={FACE - 60} y={TY[i] - 34} s={26} c={C.teal} w={700} mono>Exec()</Tx>)}
          {/* the wiring behind the face, each a different way */}
          <g opacity={wireDim}>
            {[0, 1, 2].map(i => <Tx key={i} x={FACE + 50} y={TY[i] - 18} s={24} c={C.dim} w={700} mono a="start">{CMDS[i]}</Tx>)}
            <Draw d={`M${FACE + 36},${TY[0]} L1120,${TY[0]} L1120,370 L1300,370`} p={S.ease('13.04s', 14)} c={C.copper} w={4} len={600} />
            {S.on('13.04s') ? <g opacity={S.ease('13.04s', 8, 10)}><rect x={1300} y={340} width={360} height={60} rx={12} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={3} /><Tx x={1480} y={379} s={26} c={C.text} w={700} mono>Print("v.1.2.3")</Tx></g> : null}
            <Draw d={`M${FACE + 36},${TY[1]} L1060,${TY[1]} C1140,${TY[1]} 1140,600 1220,600 L1300,600`} p={S.ease('15.28s', 14)} c={C.copper} w={4} len={600} />
            {S.on('15.28s') ? <g opacity={S.ease('15.28s', 8, 10)}><rect x={1300} y={570} width={260} height={60} rx={12} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={3} /><Tx x={1430} y={609} s={26} c={C.text} w={700} mono>FlashTest()</Tx></g> : null}
            <Draw d={`M${FACE + 36},${TY[2]} L1040,${TY[2]} L1040,790 L1100,790`} p={S.ease('17.68s', 12)} c={C.copper} w={4} len={400} />
            {S.on('19.28s') ? <g opacity={S.ease('19.28s', 8)}><rect x={1100} y={760} width={370} height={60} rx={12} fill={rgba(C.lilac, 0.14)} stroke={C.lilac} strokeWidth={3} /><Tx x={1285} y={799} s={24} c={C.lilac} w={700}>read parameter "frequency"</Tx></g> : null}
            <Draw d={`M1470,790 L1510,790 L1510,${TY[2]} L1550,${TY[2]}`} p={S.ease('20.64s', 10)} c={C.copper} w={4} len={300} />
            {S.on('20.64s') ? <g opacity={S.ease('20.64s', 8, 6)}><rect x={1550} y={TY[2] - 30} width={270} height={60} rx={12} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={3} /><Tx x={1685} y={TY[2] + 9} s={26} c={C.text} w={700} mono>BlinkLED(freq)</Tx></g> : null}
          </g>
          {/* room to grow */}
          {S.on('35.92s') ? <g opacity={S.ease('35.92s', 10)}><Toggle x={FACE} y={TY[3]} dashed c={mix(C.slate, C.gold, pulse)} />{pulse > 0 ? <circle cx={FACE - 84} cy={TY[3]} r={15 + 26 * pulse} fill="none" stroke={C.gold} strokeWidth={3} opacity={pulse} /> : null}</g> : null}
          {/* sight lines that stop at the face */}
          {S.on('24.56s') ? [0, 1, 2].map(i => (
            <g key={i}>
              <Draw d={`M${inv.x + inv.w},${inv.y + 70} L${FACE - 100},${TY[i]}`} p={S.ease('24.56s', 12, i * 3)} c={C.blue} w={2.5} len={700} />
              {S.ease('24.56s', 12, i * 3) > 0.98 ? <line x1={FACE - 100} y1={TY[i] - 16} x2={FACE - 100} y2={TY[i] + 16} stroke={C.blue} strokeWidth={4} /> : null}
            </g>
          )) : null}
        </Layer>
      ) : null}
      <Lb at="22.64s" x={FACE - 200} y={284} w={400} s={30} c={C.gold} center>knowledge barrier</Lb>
      {/* the invoker's view: three identical handles */}
      {S.on('25.60s') ? (
        <div style={{position: 'absolute', left: 700, top: 100, width: 640, height: 160, borderRadius: 16, border: `2.5px solid ${C.blue}`, background: '#0f1218', opacity: S.ease('25.60s', 10)}}>
          <div style={{position: 'absolute', left: 20, top: 10, ...txt(24, 700, C.blue)}}>the invoker's view</div>
          {[0, 1, 2].map(i => {
            const slot = shuffle > 0 ? [2, 1, 0][i] : i;
            const x = lerp(60 + i * 190, 60 + slot * 190, shuffle);
            const lift = Math.sin(Math.PI * shuffle) * (i === 1 ? 0 : i === 0 ? -14 : 14);
            return (
              <div key={i} style={{position: 'absolute', left: x, top: 58 + lift, width: 150, height: 70, borderRadius: 12, border: `3px solid ${C.teal}`, background: rgba(C.teal, 0.12), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(26, 700, C.teal, true)}}>Exec()</div>
            );
          })}
        </div>
      ) : null}
      <Lb at="33.92s" x={1100} y={900} w={720} s={28} c={C.dim} wt={600} center>details kept private, easy to grow</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S6-3: pause, a new command
const SHORT: TabRow[] = [
  {...TABS[0], help: 'Display firmware…'},
  {...TABS[1], help: 'Runs the flash…'},
  {...TABS[2], help: 'Sets the LED…'},
  {...TABS[3], help: 'Prints out help…'},
];
const RESET: TabRow = {name: 'reset', cmd: 'CmdReset', help: '…'};
const RCV = ['CmdVersion', 'CmdFlashTest', 'CmdBlinkLed', 'CmdHelp'];

export const F23: React.FC = () => {
  const S = useS();
  const BX = 80, BY = 200, TW = 770;
  const tabY = (i: number) => BY + 56 + i * 78;
  const endDown = S.ease('12.92s', 14);
  const newTab = S.ease('14.04s', 14);
  const rcv = S.ease('16.44s', 12);
  const ghost = S.ease('19.92s', 24);
  const same = S.ease('20.88s', 10);
  const walkF = S.on('26.24s') ? Math.floor((S.f - S.at('26.24s')) / 8) : -1;
  const walk = walkF >= 0 && walkF <= 6 ? Math.min(5, walkF) : -1;
  const glow = bump(S.lin('29.88s', 30));
  const FX = 1380, TYs = [420, 520, 620, 720, 820];
  const inv = {x: 980, y: 560, w: 220, h: 110};
  return (
    <>
      {/* the name chip */}
      {S.on('2.88s') ? (
        <div style={{position: 'absolute', left: 860, top: 110, width: 200, display: 'flex', justifyContent: 'center', opacity: S.ease('2.88s', 8)}}>
          <span style={{padding: '6px 22px', borderRadius: 12, border: `3px solid ${C.gold}`, background: rgba(C.gold, 0.15), ...txt(36, 800, C.text, true)}}>reset</span>
        </div>
      ) : null}
      {/* the binder (callback) */}
      {S.on('4.40s') ? <BinderPage x={BX} y={BY} w={830} h={540} o={S.ease('4.40s', 10)} /> : null}
      {S.on('4.40s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.ease('4.40s', 10)}}>
          {SHORT.map((r, i) => <Tab key={r.name} x={BX + 40} y={tabY(i)} w={TW} h={70} row={r} glow={walk === i ? 0.7 : 0} />)}
          {newTab > 0 ? (
            <div style={{position: 'absolute', left: 0, top: 0, opacity: newTab, transform: `translateX(${(1 - newTab) * -60}px)`}}>
              <Tab x={BX + 40} y={tabY(4)} w={TW} h={70} row={RESET} glow={(walk === 4 ? 0.7 : 0) + glow} />
            </div>
          ) : null}
          <Tab x={BX + 40} y={lerp(tabY(4), tabY(5), endDown)} w={TW} h={70} end glow={walk === 5 ? 0.4 : 0} />
        </div>
      ) : null}
      <Layer>
        {walk >= 0 ? <path d={`M${BX + 30},${tabY(walk) + 35} l-22,-16 l0,32 Z`} fill={C.gold} /> : null}
      </Layer>
      {/* the invoker and its panel (callback) */}
      {S.on('5.48s') ? (
        <Layer o={S.ease('5.48s', 10)}>
          {TYs.slice(0, 4).map((y, i) => <line key={i} x1={inv.x + inv.w} y1={inv.y + 55} x2={FX - 100} y2={y} stroke={C.line} strokeWidth={2.5} />)}
          <rect x={FX} y={370} width={30} height={500} fill={rgba(C.slate, 0.12)} />
          <line x1={FX} y1={370} x2={FX} y2={870} stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" />
          {TYs.slice(0, 4).map((y, i) => <Toggle key={i} x={FX} y={y} />)}
          {RCV.map((t, i) => (
            <g key={t}>
              <line x1={FX + 30} y1={TYs[i]} x2={1450} y2={TYs[i]} stroke={C.copper} strokeWidth={4} />
              <rect x={1450} y={TYs[i] - 32} width={360} height={64} rx={12} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={3} />
              <Tx x={1630} y={TYs[i] + 9} s={26} c={C.text} w={700} mono>{t}</Tx>
            </g>
          ))}
          {/* the new position and its receiver */}
          {rcv > 0 ? <Toggle x={FX} y={TYs[4]} o={rcv} c={mix(C.teal, C.gold, glow)} /> : <Toggle x={FX} y={TYs[4]} dashed c={C.slate} />}
          {rcv > 0 ? (
            <g opacity={rcv}>
              <Draw d={`M${FX + 30},${TYs[4]} L1450,${TYs[4]}`} p={rcv} c={C.copper} w={4} len={100} />
              {glow > 0 ? <rect x={1442} y={TYs[4] - 40} width={376} height={80} rx={16} fill={rgba(C.gold, 0.2 * glow)} /> : null}
              <rect x={1450} y={TYs[4] - 32} width={360} height={64} rx={12} fill={rgba(C.blue, 0.22)} stroke={mix(C.blue, C.gold, glow)} strokeWidth={4} />
              <Tx x={1630} y={TYs[4] + 9} s={26} c={C.text} w={700} mono>CmdReset</Tx>
            </g>
          ) : null}
          <Tx x={FX} y={352} s={24} c={C.gold} w={700}>knowledge barrier</Tx>
        </Layer>
      ) : null}
      {S.on('5.48s') ? <div style={{position: 'absolute', left: inv.x, top: inv.y, width: inv.w, height: inv.h, borderRadius: 16, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.text), opacity: S.ease('5.48s', 10)}}>invoker</div> : null}
      {/* the ghost of the invoker, taken before the change */}
      {S.on('19.92s') ? <div style={{position: 'absolute', left: inv.x + 70 * (1 - ghost), top: inv.y - 80 * (1 - ghost), width: inv.w, height: inv.h, boxSizing: 'border-box', borderRadius: 16, border: `3px dashed ${mix(C.slate, C.green, same)}`, color: C.text, opacity: S.ease('19.92s', 8)}} /> : null}
      {S.on('20.88s') ? (
        <div style={{position: 'absolute', left: inv.x, top: inv.y + inv.h + 16, width: inv.w, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: same}}>
          <span style={{...txt(32, 800, C.green)}}>✓</span><span style={{...txt(28, 700, C.green)}}>unchanged</span>
        </div>
      ) : null}
      {/* the question */}
      <Lb at="7.60s" out="s2" x={360} y={900} w={1200} s={34} c={C.text} center>You need a new command, <span style={{color: C.gold, fontFamily: MONO}}>reset</span>. Which code has to change?</Lb>
      <Terminal x={BX} y={758} w={830} h={242} s={24} at="22.36s" maxLines={5} lines={[
        {t: 'help', at: '22.36s', cmd: true},
        {t: 'ver        Display firmware version', at: '22.36s', d: 12},
        {t: 'flashTest  Runs the flash unit test…', at: '22.36s', d: 14},
        {t: 'blinkLed   Sets the LED to blink…', at: '22.36s', d: 16},
        {t: 'help       Prints out help messages', at: '22.36s', d: 18},
        {t: 'reset      …', at: '23.16s', c: C.gold},
      ]} />
      <Ring x={1760} y={190} />
    </>
  );
};
void clamp01; void Tick;
