// Scenes for section 3: Debugging across a wire (S3-1 … S3-5)
import React from 'react';
import {scanlines} from '@remotion/effects/scanlines';
import {magnify} from '@remotion/effects/magnify';
import {C, rgba, useS, In, H, Svg, Arrow, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Tx, Panels, PL, PR, Hex, LongCell, Bee, HiveBody, Scope, Mark, Monitor, Draw, lerp, clamp01, mix, bump, txt, WAX, HONEY, INK} from '../motifs';
import {MONO} from '../kit';

// ---------------------------------------------------------------- S3-1: the cross-debugger's view, fed down the wire
const ABIL: [string, string][] = [['stop', '4.88s'], ['step through code', '5.92s'], ['look at variables', '7.20s'], ['reset processor', '8.16s']];
const PANE = {x: 120, y: 470, w: 380, h: 250};
export const F08: React.FC = () => {
  const S = useS();
  const scanOn = S.on('4.88s') && !S.on('9.40s');
  const scanAmt = 0.4 * (1 - clamp01((S.f - S.at('8.90s')) / 15));
  const stepped = S.on('5.92s');
  const vars = S.on('7.20s');
  const reset = S.ease('8.16s', 8);
  const halted = S.on('4.88s');
  const support = S.ease('11.92s', 14);
  const part = S.ease('24.00s', 12);
  const probe = S.ease('27.20s', 14);
  const famB = S.ease('35.84s', 14) * (1 - S.ease('38.88s', 14));
  const paths = (k: string) => bump(clamp01((S.f - S.at(k)) / 30));
  const lit = (k: string) => S.on(k) ? 1 : 0;
  const inset = S.ease('45.44s', 14) * (1 - S.ease('47.56s', 14));
  const MX = 1010; // the gap's centre
  const AY = 610;  // the debug interface's height
  return (
    <>
      <H color={C.teal} at="0.30s">Debugged across a wire</H>
      <Svg>
        {S.on('0.80s') ? <g opacity={S.lin('0.80s', 12)}><Panels /></g> : null}
        {/* the build path of S2-1, dimmed */}
        {S.on('0.80s') ? (
          <g opacity={0.35 * S.lin('0.80s', 12, 6) + 0.65 * paths('49.40s')}>
            <rect x={110} y={300} width={140} height={48} rx={10} fill="none" stroke={C.blue} strokeWidth={3} />
            <Tx x={180} y={333} s={24} c={C.blue} mono>source.c</Tx>
            <line x1={256} y1={324} x2={290} y2={324} stroke={C.text} strokeWidth={3} />
            <rect x={296} y={300} width={300} height={48} rx={10} fill="none" stroke={C.text} strokeWidth={3} />
            <Tx x={446} y={333} s={24} c={C.text} w={600}>compiler and linker</Tx>
            <line x1={602} y1={324} x2={636} y2={324} stroke={C.text} strokeWidth={3} />
            <rect x={642} y={300} width={110} height={48} rx={10} fill="none" stroke={C.text} strokeWidth={3} />
            <Tx x={697} y={333} s={24} c={C.text} w={600}>image</Tx>
            <path d={`M752,324 C900,300 1100,300 ${PR.x - 6},330`} fill="none" stroke={C.copper} strokeWidth={6} />
            <rect x={PR.x + 30} y={300} width={240} height={56} rx={10} fill="none" stroke={C.slate} strokeWidth={3} />
            <Tx x={PR.x + 150} y={337} s={24} c={C.slate} w={600}>code space</Tx>
          </g>
        ) : null}
        {/* the debug interface: a two-way teal arrow */}
        {support > 0 ? (
          <g>
            <Arrow x1={MX - 60} y1={AY} x2={PR.x - 4} y2={AY} at="11.92s" color={C.teal} w={9} />
            <Arrow x1={MX + 60} y1={AY} x2={PL.x + PL.w + 4} y2={AY} at="11.92s" color={C.teal} w={9} />
            {/* the wire stays lit at the end */}
            {S.on('53.12s') ? <line x1={PL.x + PL.w + 10} y1={AY} x2={PR.x - 10} y2={AY} stroke={C.teal} strokeWidth={16} opacity={0.35 * S.lin('53.12s', 10)} strokeLinecap="round" /> : null}
          </g>
        ) : null}
        {/* the probe, mid-arrow */}
        {probe > 0 ? (
          <g opacity={probe}>
            <rect x={MX - 80} y={AY - 34} width={160} height={68} rx={12} fill={mix(C.panel, rgba(C.teal, 0.2), paths('52.16s'))} stroke={C.slate} strokeWidth={4} />
            <Tx x={MX} y={AY + 9} s={24} c={S.on('34.88s') ? C.text : C.dim} w={700}>{S.on('34.88s') ? 'family A' : 'probe'}</Tx>
          </g>
        ) : null}
        {famB > 0 ? (
          <g opacity={famB * 0.75}>
            <rect x={MX - 80} y={404} width={160} height={68} rx={12} fill={rgba(C.slate, 0.06)} stroke={rgba(C.slate, 0.6)} strokeWidth={3} strokeDasharray="8 6" />
            <Tx x={MX} y={446} s={24} c={C.dim} w={700}>family B</Tx>
            {S.on('37.44s') ? <Mark x={MX + 104} y={438} c={C.dim} s={0.9} o={S.lin('37.44s', 8)} /> : null}
          </g>
        ) : null}
        {/* serial: one-way, target to terminal */}
        <Arrow x1={PR.x + 20} y1={880} x2={PL.x + PL.w - 10} y2={880} at="42.08s" color={C.gold} w={7} />
        {/* the desktop inset */}
        {inset > 0 ? (
          <g opacity={inset}>
            <rect x={820} y={232} width={380} height={190} rx={16} fill={C.panel} stroke={C.dim} strokeWidth={3} />
            <Monitor x={1010} y={300} w={300} h={110} c={C.text} />
            {['compiler', 'program', 'debugger'].map((t, i) => <Tx key={t} x={1010} y={290 + i * 30} s={24} c={C.text} w={700}>{t}</Tx>)}
          </g>
        ) : null}
      </Svg>
      {/* the cross-debugger box and its view pane */}
      <In at="2.96s" x={PL.x + 20} y={400} w={PL.w - 40} h={360}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${mix(C.text, C.teal, paths('52.16s'))}`, background: rgba(C.panel2, 0.8)}}>
          <div style={{...txt(28, 800, C.text), padding: '12px 20px'}}>cross-debugger</div>
        </div>
      </In>
      {S.on('2.96s') ? (
        <Fx x={PANE.x} y={PANE.y} w={PANE.w} h={PANE.h} effects={scanOn ? [scanlines({amount: clamp01(scanAmt), spacing: 4, thickness: 1.5, offset: (S.f * 0.8) % 400})] : []}>
          <div style={{position: 'absolute', inset: 0, background: '#0a0d12', borderRadius: 12, border: `2px solid ${rgba(C.teal, 0.6)}`, opacity: S.lin('2.96s', 10)}}>
            <div style={{position: 'absolute', left: 16, top: 16, ...txt(22, 600, C.dim, true)}}>view of the chip</div>
            {['value = read_sensor();', 'update_display(value);'].map((ln, i) => {
              const cur = reset > 0.5 ? -1 : stepped ? 1 : 0;
              return <div key={i} style={{position: 'absolute', left: 16, top: 56 + i * 40, ...txt(23, 500, cur === i ? C.text : C.dim, true), borderLeft: `5px solid ${cur === i && halted ? C.gold : 'transparent'}`, paddingLeft: 8}}>{ln}</div>;
            })}
            <div style={{position: 'absolute', left: 16, top: 150, ...txt(23, 600, C.violet, true)}}>value = {vars ? '23' : '?'}</div>
            <div style={{position: 'absolute', left: 200, top: 150, ...txt(23, 600, C.violet, true)}}>count = {vars ? '7' : '?'}</div>
            <div style={{position: 'absolute', left: 16, top: 200, ...txt(23, 600, C.gold, true)}}>PC</div>
            <div style={{position: 'absolute', left: 70, top: 212, width: 280, height: 8, borderRadius: 4, background: rgba(C.gold, 0.25)}} />
            <div style={{position: 'absolute', left: 70 + lerp(stepped ? 120 : 80, 0, reset), top: 204, width: 10, height: 24, borderRadius: 3, background: C.gold}} />
          </div>
        </Fx>
      ) : null}
      {ABIL.map(([t, k], i) => (
        <Lb key={t} at={k} x={520} y={490 + i * 58} s={26} c={S.on(k) && !S.on(ABIL[i + 1]?.[1] ?? '11.92s') ? C.teal : C.text} wt={600}>{t}</Lb>
      ))}
      <Illus x={520} y={716} t="illustration" at="2.96s" />
      {/* the chip side */}
      <In at="11.92s" x={PR.x + 30} y={400} w={PR.w - 60} h={360}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.1), padding: '12px 20px'}}>
          <div style={{...txt(26, 800, C.text), whiteSpace: 'normal'}}>hardware support for debugging</div>
          {['stop', 'step', 'read variables', 'reset'].map((t, i) => (
            <div key={t} style={{...txt(26, 600, i >= 2 ? mix(C.text, '#555b66', part) : C.text), marginTop: 8, display: 'flex', alignItems: 'center', gap: 12, textDecoration: i >= 2 && part > 0.5 ? 'line-through' : 'none'}}>
              <span style={{width: 12, height: 12, borderRadius: 6, background: i >= 2 ? mix(C.teal, '#555b66', part) : C.teal, display: 'inline-block'}} />{t}
            </div>
          ))}
        </div>
      </In>
      <In at="20.72s" x={PR.x + 300} y={680} from="pop"><Pill c={C.slate} s={24}>limited resources</Pill></In>
      <In at="34.88s" x={PR.x + 400} y={350} from="pop"><Pill c={C.text} s={22}>family A</Pill></In>
      <Lb at="13.44s" x={MX - 230} y={AY - 96} w={460} center s={25} c={C.teal}>
        debug interface (JTAG or <span style={{color: S.on('16.64s') ? C.gold : C.teal}}>SWD</span>)
      </Lb>
      <Lb at="27.20s" x={MX - 230} y={AY + 46} w={460} center s={28} c={C.text}>debug probe</Lb>
      <Lb at="28.72s" x={MX - 230} y={AY + 86} w={460} center s={24} c={C.dim} wt={600}>programmer</Lb>
      <Lb at="29.76s" x={MX - 230} y={AY + 118} w={460} center s={24} c={C.dim} wt={600}>in-circuit emulator (ICE)</Lb>
      <Lb at="31.76s" x={MX - 230} y={AY + 150} w={460} center s={24} c={C.dim} wt={600}>JTAG adapter</Lb>
      <Lb at="35.84s" x={MX - 230} y={366} w={460} center s={24} c={C.dim} wt={600} out="38.88s">last project's</Lb>
      <In at="40.80s" x={PR.x + 30} y={800} w={PR.w - 60} h={150}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.slate}`, background: rgba(C.slate, 0.1), padding: '16px 20px', ...txt(26, 700, C.text), whiteSpace: 'normal'}}>running software outputs debug messages</div>
      </In>
      <In at="42.08s" x={PL.x + 20} y={800} w={PL.w - 40} h={150}>
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `3px solid ${C.text}`, background: rgba(C.panel2, 0.8), padding: '14px 20px'}}>
          <div style={txt(26, 800, C.text)}>serial port terminal</div>
          {S.on('43.48s') ? <div style={{...txt(24, 500, C.gold, true), marginTop: 14, opacity: S.lin('43.48s', 8), transform: `translateX(${(1 - S.ease('43.48s', 12)) * 60}px)`}}>sensor ok, value=23</div> : null}
        </div>
      </In>
      <Lb at="42.08s" x={MX - 40} y={834} s={26} c={C.gold}>serial</Lb>
      <Lb at="45.44s" x={820} y={430} w={380} center s={24} c={C.dim} wt={600} out="47.56s">on a desktop: one machine</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S3-2 / S3-3 shared geometry: the loop, one line per cell
export const LOOP = ['for (;;) {', '    value = read_sensor();', '    update_display(value);', '}'];
const BK = {x: 340, y: 260, w: 780, h: 540};
const CW = 600, CH = 92, CX0 = 420;
const cellY = (i: number) => 320 + i * 112;
const PORT = {x: BK.x + BK.w, y: cellY(1) - 30};
/** The teal arm from the debug interface: reach 0..1 to the target over cell 2, hold a tile. */
const ArmG: React.FC<{reach: number; tile?: number; press?: number}> = ({reach, tile = 0, press = 0}) => {
  if (reach <= 0) return null;
  const tx = lerp(PORT.x + 10, CX0 + 250, reach);
  const ty = cellY(1) + CH / 2 + press * 6;
  return (
    <g>
      <path d={`M${PORT.x},${PORT.y + 30} L${PORT.x + 40},${PORT.y + 30} L${PORT.x + 40},${ty} L${tx},${ty}`} fill="none" stroke={C.teal} strokeWidth={10} strokeLinejoin="round" opacity={0.9} />
      <path d={`M${tx},${ty - 22} L${tx - 18},${ty - 22} L${tx - 18},${ty + 22} L${tx},${ty + 22}`} fill="none" stroke={C.teal} strokeWidth={8} strokeLinejoin="round" />
      {tile > 0 ? <g opacity={tile}><rect x={tx - 150} y={ty - 24} width={120} height={48} rx={8} fill={C.rose} stroke={C.bg} strokeWidth={2} /><Tx x={tx - 90} y={ty + 10} s={26} c={C.bg} w={800}>STOP</Tx></g> : null}
    </g>
  );
};

// S3-2: the processor bee walks open code cells; the debugger's arm rewrites one
export const F09: React.FC = () => {
  const S = useS();
  const open = S.ease('3.28s', 14);
  const reach = S.ease('7.16s', 22) * (1 - S.ease('13.12s', 18));
  const lift = S.ease('9.52s', 14);
  const stop = S.ease('10.00s', 10);
  const walk = S.ease('14.40s', 24);
  const halt = S.on('15.92s');
  const beeY = lerp(cellY(0), cellY(1), walk) + CH / 2;
  return (
    <>
      <H color={C.teal} at="0.30s">A breakpoint in RAM</H>
      <Svg>
        {S.on('2.48s') ? (
          <g opacity={S.lin('2.48s', 12)}>
            <rect x={BK.x} y={BK.y} width={BK.w} height={BK.h} rx={22} fill={rgba(C.violet, 0.05)} stroke={C.violet} strokeWidth={3} />
            <Tx x={BK.x + 26} y={BK.y + 42} s={30} c={C.violet} a="start" w={800}>RAM</Tx>
            {LOOP.map((_, i) => <LongCell key={i} x={CX0} y={cellY(i)} w={CW} h={CH} open={open} />)}
            {/* the debug interface port */}
            <rect x={PORT.x - 14} y={PORT.y} width={28} height={60} rx={6} fill={C.teal} />
          </g>
        ) : null}
        {S.on('4.64s') ? <circle cx={BK.x - 30} cy={cellY(1) + CH / 2} r={13} fill={C.red} opacity={S.lin('4.64s', 8)} /> : null}
        {S.on('2.48s') ? <Bee x={CX0 - 40} y={beeY} s={1.2} r={90} fold={0.5} o={S.lin('2.48s', 12)} /> : null}
        {S.on('2.48s') ? <line x1={1540} y1={PORT.y + 30} x2={PORT.x + 14} y2={PORT.y + 30} stroke={C.teal} strokeWidth={6} opacity={S.lin('2.48s', 12) * 0.8} /> : null}
        <ArmG reach={reach} tile={S.on('9.52s') && !S.on('10.00s') ? 0 : 0} />
      </Svg>
      {/* code, one line per cell */}
      {LOOP.map((ln, i) => {
        if (!S.on('2.48s')) return null;
        const isB = i === 1;
        const dy = isB ? -70 * lift : 0;
        const o = isB ? 1 - lift : 1;
        return <div key={i} style={{position: 'absolute', left: CX0 + 70 + (isB ? 200 * lift : 0), top: cellY(i) + 26 + dy, ...txt(30, 500, C.text, true), whiteSpace: 'pre', opacity: o * S.lin('2.48s', 12)}}>{ln.trim() === ln ? ln : ln.trimStart()}</div>;
      })}
      {stop > 0 ? (
        <div style={{position: 'absolute', left: CX0 + 70, top: cellY(1) + 18 - 40 * (1 - stop), opacity: stop, padding: '6px 22px', borderRadius: 10, background: C.rose, ...txt(32, 800, C.bg, true)}}>STOP</div>
      ) : null}
      <Lb at="3.28s" x={BK.x} y={BK.y + BK.h + 16} s={30} c={C.dim} wt={600}>open: can be written</Lb>
      <Lb at="2.48s" x={1200} y={PORT.y - 100} s={28} c={C.teal}>debug interface</Lb>
      <Lb at="2.48s" x={1560} y={PORT.y + 8} s={26} c={C.dim} wt={600}>debugger</Lb>
      <Lb at="4.64s" x={100} y={cellY(1) + 26} w={186} right s={28} c={C.red}>breakpoint</Lb>
      {halt ? <In at="15.92s" x={150} y={cellY(1) + 80} from="pop"><Pill c={C.rose} s={28} solid>halted</Pill></In> : null}
      <In at="17.04s" x={1200} y={cellY(2) + 10} from="left">
        <div style={{padding: '14px 22px', borderRadius: 14, border: `2.5px solid ${rgba(C.violet, 0.7)}`, background: rgba(C.violet, 0.1)}}>
          <div style={txt(24, 700, C.dim)}>look around</div>
          <div style={txt(30, 600, C.violet, true)}>value = 23</div>
        </div>
      </In>
      <Lb at="20.40s" x={0} y={910} w={1920} center s={36} c={C.text}>in RAM, the debugger simply edits the code</Lb>
      <Illus x={BK.x + BK.w - 190} y={BK.y + 16} t="illustration" at="2.48s" />
    </>
  );
};

// S3-3: wax-capped flash cells; a write that reads back unchanged (pause beat 1)
export const F10: React.FC = () => {
  const S = useS();
  const slate = S.ease('0.32s', 16);
  const hover = S.ease('9.20s', 18);
  const press = S.ease('14.60s', 8) * (1 - S.ease('16.28s', 14));
  const withdraw = S.ease('16.28s', 20);
  const reach = hover * (1 - withdraw);
  const rb = S.ease('14.60s', 12, 8);
  const qDim = S.ease('14.60s', 14);
  return (
    <>
      <H color={C.teal} at="0.30s">A breakpoint in flash</H>
      <Ring x={1760} y={190} />
      <Svg>
        <rect x={BK.x} y={BK.y} width={BK.w} height={BK.h} rx={22} fill={mix(rgba(C.violet, 0.05), rgba(C.slate, 0.12), slate)} stroke={mix(C.violet, C.slate, slate)} strokeWidth={3} />
        {LOOP.map((_, i) => <LongCell key={i} x={CX0} y={cellY(i)} w={CW} h={CH} open={1 - S.ease('3.52s', 8, i * 5)} cap={S.ease('3.52s', 12, i * 5)} />)}
        <rect x={PORT.x - 14} y={PORT.y} width={28} height={60} rx={6} fill={C.teal} />
        <Bee x={CX0 - 40} y={cellY(0) + CH / 2} s={1.2} r={90} fold={0.5} />
        <ArmG reach={reach} tile={1} press={press} />
        {/* the small open RAM cells of S3-2 */}
        {S.on('19.16s') ? (
          <g opacity={S.lin('19.16s', 10)}>
            {[0, 1, 2, 3].map(i => <LongCell key={i} x={1460} y={770 + i * 38} w={260} h={30} open={1} sw={2.5} stroke={C.violet} />)}
          </g>
        ) : null}
      </Svg>
      {LOOP.map((ln, i) => <div key={i} style={{position: 'absolute', left: CX0 + 70, top: cellY(i) + 26, ...txt(30, 600, mix(C.text, '#3a2f1a', clamp01((S.ease('3.52s', 12, i * 5) - 0.3) / 0.4)), true), whiteSpace: 'pre'}}>{ln.trimStart()}</div>)}
      <div style={{position: 'absolute', left: BK.x + 26, top: BK.y + 14, ...txt(30, 800, mix(C.violet, C.slate, slate))}}>{slate > 0.5 ? 'flash (read-only)' : 'RAM'}</div>
      <Lb at="5.36s" x={1180} y={290} s={30} c={WAX}>capped: can't simply be rewritten</Lb>
      <In at="6.56s" x={100} y={836} w={1240}>
        <div style={{...txt(36, 700, C.text), whiteSpace: 'normal', opacity: 1 - 0.55 * qDim}}>Your code runs from flash. Can the debugger set a breakpoint by writing stop-here into it?</div>
      </In>
      {/* the readback: still the same line */}
      {rb > 0 ? (
        <div style={{position: 'absolute', left: 1180, top: cellY(1) + 110, opacity: rb, padding: '12px 20px', borderRadius: 14, border: `2.5px solid ${rgba(C.red, 0.7)}`, background: rgba(C.red, 0.08)}}>
          <div style={txt(24, 700, C.dim)}>reads back</div>
          <div style={txt(28, 600, C.text, true)}>value = read_sensor();</div>
          <div style={{...txt(28, 800, C.red), marginTop: 4}}>✗ unchanged</div>
        </div>
      ) : null}
      <Lb at="16.28s" x={1180} y={690} s={30} c={C.text}>flash can't be patched the way RAM can</Lb>
      <Lb at="19.16s" x={1460} y={926} s={26} c={C.violet}>stop-here works only here</Lb>
      <Illus x={BK.x + BK.w - 190} y={BK.y + 16} t="illustration" />
    </>
  );
};

// S3-4: two guard bees on the breakpoint registers; a loupe on the matching address
const ADDR = ['0x01A0', '0x01A4', '0x01AC', '0x01B4'];
const C4 = {x: 330, w: 520, h: 78};
const cy4 = (i: number) => 270 + i * 94;
const RO = {x: 100, y: 690, w: 900, h: 190};
export const F11: React.FC = () => {
  const S = useS();
  const fly = S.ease('5.04s', 18);
  const bp2 = S.ease('23.28s', 18);
  const walk1 = S.ease('9.84s', 16);
  const walk2 = S.ease('15.20s', 18);
  const beeY = lerp(lerp(cy4(0) - 40, cy4(0), walk1), cy4(1), walk2) + C4.h / 2;
  const third = S.on('26.48s');
  const thirdGrey = S.ease('28.44s', 10);
  // magnify window
  const m0 = S.at('16.56s'), m1 = S.at('18.60s');
  const magOn = S.f >= m0 && S.f <= m1;
  const magO = clamp01(Math.min((S.f - m0) / 8, (m1 - S.f) / 8));
  const regRow = (i: number) => 350 + i * 128;
  return (
    <>
      <H color={C.violet} at="0.30s">The hardware breakpoint</H>
      <Svg>
        {S.on('1.36s') ? (
          <g opacity={S.lin('1.36s', 12)}>
            <rect x={C4.x - 40} y={240} width={C4.w + 80} height={4 * 94 + 40} rx={20} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
            {ADDR.map((_, i) => <LongCell key={i} x={C4.x} y={cy4(i)} w={C4.w} h={C4.h} cap={1} />)}
            {/* debug support */}
            <rect x={1180} y={250} width={620} height={560} rx={22} fill={rgba(C.slate, 0.1)} stroke={C.slate} strokeWidth={3} />
            {[0, 1].map(i => <rect key={i} x={1300} y={regRow(i)} width={460} height={76} rx={12} fill={rgba(C.violet, i === 0 ? 0.08 + 0.2 * fly : 0.08 + 0.2 * bp2)} stroke={C.violet} strokeWidth={3} />)}
            {[0, 1].map(i => <Bee key={i} x={1250} y={regRow(i) + 40} s={1.0} fold={0.8} />)}
          </g>
        ) : null}
        {/* breakpoint dots */}
        {S.on('4.32s') ? <circle cx={C4.x - 20} cy={cy4(1) + C4.h / 2} r={11} fill={C.red} opacity={S.lin('4.32s', 8)} /> : null}
        {S.on('23.28s') ? <circle cx={C4.x - 20} cy={cy4(2) + C4.h / 2} r={11} fill={C.red} opacity={S.lin('23.28s', 8)} /> : null}
        {third ? <circle cx={C4.x - 20} cy={cy4(0) + C4.h / 2} r={11} fill={mix(C.red, '#666b75', thirdGrey)} opacity={S.lin('26.48s', 8)} /> : null}
        {/* the third has no register */}
        {S.on('28.44s') ? <rect x={1300} y={regRow(2) - 20} width={460} height={76} rx={12} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" opacity={S.lin('28.44s', 10)} /> : null}
        {/* the comparator */}
        {S.on('18.80s') ? (
          <g opacity={S.lin('18.80s', 12)}>
            <path d={`M1300,${regRow(0) + 38} L1110,${regRow(0) + 38} L1110,${RO.y + 116}`} fill="none" stroke={C.slate} strokeWidth={4} />
            <path d={`M${RO.x + RO.w},${RO.y + 136} L1080,${RO.y + 136}`} fill="none" stroke={C.slate} strokeWidth={4} />
            <circle cx={1110} cy={RO.y + 136} r={30} fill={C.panel} stroke={C.slate} strokeWidth={4} />
            <Tx x={1110} y={RO.y + 146} s={26} c={C.text} w={800} mono>=?</Tx>
          </g>
        ) : null}
        {S.on('1.36s') ? <Bee x={C4.x + 40} y={beeY} s={1.1} fold={0.5} o={S.lin('1.36s', 12)} /> : null}
      </Svg>
      {ADDR.map((a, i) => <Lb key={a} at="1.36s" x={110} y={cy4(i) + 20} s={30} c={C.violet} mono>{a}</Lb>)}
      {LOOP.map((ln, i) => <Lb key={i} at="1.36s" x={C4.x + 90} y={cy4(i) + 22} s={26} c="#3a2f1a" wt={600} mono>{ln.trimStart()}</Lb>)}
      <Lb at="1.36s" x={110} y={cy4(3) + 100} s={24} c={C.dim} wt={600} it>example addresses</Lb>
      <Lb at="1.36s" x={1210} y={268} s={30} c={C.text} wt={800}>debug support</Lb>
      {/* register values */}
      {fly > 0 ? (() => {
        const x = lerp(140, 1330, fly), y = lerp(cy4(1) + 20, regRow(0) + 18, fly);
        return <div style={{position: 'absolute', left: x, top: y, ...txt(32, 700, C.violet, true)}}>{fly > 0.9 ? 'bp1 = ' : ''}0x01A4</div>;
      })() : null}
      {bp2 > 0 ? <div style={{position: 'absolute', left: lerp(140, 1330, bp2), top: lerp(cy4(2) + 20, regRow(1) + 18, bp2), ...txt(32, 700, C.violet, true)}}>{bp2 > 0.9 ? 'bp2 = ' : ''}0x01AC</div> : null}
      <Lb at="7.60s" x={1300} y={regRow(0) + 84} s={24} c={C.violet}>hardware breakpoint</Lb>
      <Lb at="25.28s" x={1300} y={regRow(2) + 72} s={26} c={C.text}>only a few, often just two</Lb>
      <Lb at="28.44s" x={1330} y={regRow(2) - 2} s={26} c={C.dim} wt={600}>no register left</Lb>
      {/* the readout, under the loupe at the match */}
      {S.on('10.76s') ? (
        <Fx x={RO.x} y={RO.y} w={RO.w} h={RO.h} effects={magOn && magO > 0.001 ? [magnify({shape: 'circle', center: [clamp01(250 / RO.w), clamp01(134 / RO.h)], magnification: 170, size: 120, feather: 8, opacity: clamp01(magO), scaling: 'soft'})] : []}>
          <div style={{position: 'absolute', inset: 0, borderRadius: 16, background: '#0d1016', border: `2px solid ${C.line}`, opacity: S.lin('10.76s', 10)}}>
            <div style={{position: 'absolute', left: 24, top: 14, ...txt(24, 700, C.dim)}}>about to execute vs bp1</div>
            {S.on('14.64s') ? <div style={{position: 'absolute', left: 24, top: 62, ...txt(30, 600, S.on('16.56s') ? C.dim : C.text, true)}}>PC 0x01A0 ≠ 0x01A4 → keep going</div> : null}
            {S.on('16.56s') ? <div style={{position: 'absolute', left: 24, top: 116, ...txt(30, 700, C.gold, true)}}>PC 0x01A4 = 0x01A4 → halt</div> : null}
          </div>
        </Fx>
      ) : null}
      {S.on('17.36s') ? <In at="17.36s" x={C4.x + C4.w + 56} y={cy4(1) + 18} from="pop"><Pill c={C.rose} s={28} solid>halted</Pill></In> : null}
      <Illus x={1600} y={830} t="illustration" at="1.36s" />
    </>
  );
};

// S3-5: a hive that behaves differently when it is opened
export const F12: React.FC = () => {
  const S = useS();
  const HX = 160, HY = 600, HW = 260, HH = 300;
  const lid = S.ease('2.00s', 16) * (1 - S.ease('11.76s', 14));
  const smoke = S.ease('2.00s', 20) * (1 - S.ease('11.76s', 20));
  const tally = S.ease('5.36s', 14) * (1 - S.ease('9.84s', 16));
  // tick spacing: steady, slower when opened, slower again with the tally, back when closed
  const sp = lerp(lerp(lerp(64, 92, S.ease('3.44s', 24)), 124, S.ease('8.56s', 24)), 64, S.ease('11.76s', 18));
  const bugOn = S.on('12.96s');
  const ghost = S.ease('4.08s', 12);
  const SC = {x: 100, y: 690, w: 1120, h: 290};
  const nT = 15;
  // foragers leaving at the current beat
  const period = sp * 0.5; // frames between departures
  const t = S.f;
  const bees: React.ReactNode[] = [];
  if (S.on('0.40s') && !S.on('20.08s')) {
    for (let k = 0; k < 6; k++) {
      const age = ((t + k * period) % (period * 6));
      const x = HX + HW + 10 + age * 3.2;
      if (x > 980) continue;
      bees.push(<Bee key={k} x={x} y={HY - 46 - Math.sin(age / 9) * 10} s={0.7} buzz={1} flap={age} />);
    }
  }
  return (
    <>
      <H color={C.gold} at="0.30s">Watching changes the timing</H>
      <Svg>
        {S.on('0.40s') ? <g opacity={S.lin('0.40s', 12)}>
          <HiveBody x={HX} y={HY} w={HW} h={HH} lid={lid} window={S.ease('26.16s', 18)} />
          <Scope x={SC.x} y={SC.y} w={SC.w} h={SC.h} />
        </g> : null}
        {bees}
        {/* the smoker */}
        {smoke > 0 ? (
          <g opacity={smoke}>
            <rect x={460} y={260} width={50} height={70} rx={8} fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={3} transform="rotate(-25 485 295)" />
            <path d="M470,262 L440,236" stroke={C.slate} strokeWidth={6} />
            {[0, 1, 2].map(i => { const ph = ((S.f / 30) * 0.8 + i / 3) % 1; return <circle key={i} cx={lerp(436, 300, ph)} cy={lerp(230, 260, ph)} r={lerp(10, 34, ph)} fill={rgba('#c8ccd4', 0.35 * (1 - ph))} />; })}
          </g>
        ) : null}
        {/* the tally board and its serial line */}
        {tally > 0 ? (
          <g opacity={tally}>
            <rect x={460} y={420} width={120} height={84} rx={8} fill={rgba(C.text, 0.06)} stroke={C.text} strokeWidth={3} />
            {Array.from({length: Math.min(8, Math.floor((S.f - S.at('5.36s')) / (period)) + 1)}, (_, i) => <line key={i} x1={476 + i * 12} y1={438} x2={476 + i * 12} y2={486} stroke={C.text} strokeWidth={3} />)}
            <Arrow x1={590} y1={462} x2={1040} y2={462} at="5.36s" d={6} color={C.gold} w={5} />
          </g>
        ) : null}
        {/* ghost of the first spacing */}
        {ghost > 0 ? Array.from({length: nT}, (_, i) => <line key={'g' + i} x1={SC.x + 50 + i * 64} y1={SC.y + 50} x2={SC.x + 50 + i * 64} y2={SC.y + 110} stroke={rgba(C.gold, 0.45)} strokeWidth={3} strokeDasharray="6 5" opacity={ghost} />) : null}
        {/* the ticks */}
        {S.on('0.40s') ? Array.from({length: nT}, (_, i) => {
          let x = SC.x + 50 + i * sp;
          if (x > SC.x + SC.w - 30) return null;
          const over = bugOn && (i === 6 || i === 7);
          if (bugOn && i === 7) x = SC.x + 50 + 6 * sp + 6;
          const appear = S.lin('0.40s', 6, i * 4);
          return <line key={i} x1={x} y1={SC.y + 150} x2={x} y2={SC.y + 250} stroke={over ? C.red : C.gold} strokeWidth={6} strokeLinecap="round" opacity={appear} />;
        }) : null}
        {bugOn ? <g opacity={S.lin('12.96s', 8)}><Mark x={HX + HW + 50} y={HY - 110} s={1.2} /><Mark x={SC.x + 50 + 6 * sp + 3} y={SC.y + 128} s={0.8} /></g> : null}
      </Svg>
      <Lb at="0.40s" x={SC.x + 24} y={SC.y + 14} s={24} c={C.dim} wt={600}>departures: the task's timing</Lb>
      <Lb at="4.08s" x={SC.x + SC.w - 300} y={SC.y + 14} s={24} c={rgba(C.gold, 0.8)} wt={600}>first spacing</Lb>
      <Lb at="2.00s" x={560} y={240} s={28} c={C.dim} out="11.76s">debugger attached</Lb>
      <Lb at="5.36s" x={600} y={400} s={28} c={C.gold} out="9.84s">printf → serial</Lb>
      <Lb at="12.96s" x={HX + HW + 90} y={HY - 140} s={28} c={C.red}>a new bug</Lb>
      <Lb at="17.32s" x={1300} y={680} s={30} c={C.text}>some bugs only while you watch</Lb>
      <Lb at="19.40s" x={1300} y={740} s={30} c={C.text}>some only once you stop</Lb>
      <In at="20.80s" x={1300} y={260} w={520}>
        <div style={{padding: '18px 24px', borderRadius: 18, border: `3px solid ${C.text}`, background: rgba(C.panel2, 0.8), minHeight: 180}}>
          <div style={txt(28, 800, C.dim)}>add to the list</div>
          {S.on('22.48s') ? <div style={{...txt(36, 700, C.text), marginTop: 18, opacity: S.lin('22.48s', 10)}}>☐ make it debuggable</div> : null}
        </div>
      </In>
      <Lb at="26.16s" x={HX + 10} y={HY + 20} s={30} c={C.blue}>designed in</Lb>
      <Illus x={1600} y={950} t="illustration" at="0.40s" />
    </>
  );
};
