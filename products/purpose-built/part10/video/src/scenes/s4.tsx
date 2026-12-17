// Scenes for section 4: Save the context (S4-1 … S4-5)
import React from 'react';
import {pixelate} from '@remotion/effects/pixelate';
import {snowFall} from '@remotion/effects/snow-fall';
import {C, rgba, useS, In, H, Svg, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, StackCol, SP, Frame, Mcu, LoopRing, Isr, Bx, Lamp, Jack, Cord, PillAt, Pill, lapAng, lerp, clamp01, txt, Tx, Draw, mix} from '../motifs';

const SCX = 560, SCY = 260, SCW = 420, SCH = 700;

// S4-1: frames dropping into the RAM column under a next-free-slot cursor
export const F09: React.FC = () => {
  const S = useS();
  const FH = 150, Y0 = SCY + 10;
  const mainIn = S.sp('13.52s', 0, {damping: 14});
  const flIn = S.sp('21.60s', 0, {damping: 14});
  const flOut = S.ease('24.56s', 14);
  const spY = S.on('27.60s') ? lerp(Y0 + 2 * FH + 20, Y0 + FH + 10, S.ease('27.60s', 12))
    : S.on('22.96s') ? lerp(Y0 + FH + 10, Y0 + 2 * FH + 20, S.ease('22.96s', 12))
    : S.on('19.84s') ? lerp(Y0, Y0 + FH + 10, S.ease('19.84s', 12)) : Y0;
  const push = S.on('30.64s') ? S.ease('30.64s', 10) * (1 - S.ease('31.92s', 10)) : 0;
  const rowsO = ['15.92s', '16.88s', '17.60s'].map(k => S.ease(k, 8));
  return (
    <>
      <H color={C.gold} at="0.10s">The stack</H>
      <Svg>
        {S.on('3.12s') ? <StackCol x={SCX} y={SCY} w={SCW} h={SCH} lab={S.ease('5.36s', 10)} hl={S.ease('8.48s', 10)} o={S.ease('3.12s', 12)} /> : null}
        {S.on('10.72s') ? <SP x={SCX + SCW} y={spY + 20} o={S.ease('10.72s', 10)} /> : null}
        {S.on('12.04s') ? <rect x={SCX + 10} y={spY} width={SCW - 20} height={FH} rx={10} fill="none" stroke={C.gold} strokeWidth={3} strokeDasharray="10 8" opacity={S.ease('12.04s', 8) * 0.8} /> : null}
        {S.on('12.04s') ? <Tx x={SCX + SCW + 122} y={spY + 66} s={26} c={C.dim} w={600} a="start" o={S.ease('12.04s', 8)}>next free slot</Tx> : null}
        {S.on('33.16s') ? <g opacity={S.ease('33.16s', 10)}><Draw d={`M${SCX - 50},${SCY + 120} L${SCX - 50},${SCY + 560}`} p={S.ease('33.16s', 16)} c={C.gold} w={6} len={500} /><polygon points={`${SCX - 50},${SCY + 590} ${SCX - 64},${SCY + 560} ${SCX - 36},${SCY + 560}`} fill={C.gold} opacity={S.ease('33.16s', 8, 10)} /></g> : null}
      </Svg>
      {S.on('13.52s') ? <Frame x={SCX + 10} y={Y0} dy={(1 - mainIn) * -120} o={Math.min(1, mainIn * 1.5)} w={SCW - 20} h={FH} title="main()" rows={['locals', 'parameters', 'return address']} rowsO={rowsO} /> : null}
      {S.on('21.60s') ? <Frame x={SCX + 10} y={Y0 + FH + 10} dy={(1 - flIn) * -120 - 80 * flOut} o={Math.min(1, flIn * 1.5) * (1 - flOut)} w={SCW - 20} h={FH} title="FeedLoop()" rows={['locals', 'parameters', 'return address']} /> : null}
      {push > 0 ? <Frame x={SCX + 10} y={Y0 + FH + 10} dy={(1 - push) * -60} o={push} w={SCW - 20} h={FH} title="a call" c={C.blue} /> : null}
      <Lb at="33.16s" x={SCX - 330} y={SCY + 320} w={260} s={30} c={C.gold} right>grows down</Lb>
      <Lb at="28.32s" x={1260} y={560} s={48} c={C.text} wt={800}>last in, first out</Lb>
      <Lb at="30.64s" x={1260} y={650} s={36} c={C.blue}>calls push</Lb>
      <Lb at="31.92s" x={1260} y={710} s={36} c={C.blue}>returns pop</Lb>
    </>
  );
};

// the chicken bitmap (for example: the array's data)
const BMP = ['...XX...', '..XXXX..', '...XXXXX', 'X..XX...', 'XXXXXX..', '.XXXXX..', '..X..X..', '.XX.XX..'];
const Bitmap: React.FC<{cell: number; c?: string}> = ({cell, c = C.lilac}) => (
  <div style={{position: 'relative', width: cell * 8, height: cell * 8}}>
    {BMP.map((r, y) => r.split('').map((ch, x) => <div key={x + '_' + y} style={{position: 'absolute', left: x * cell, top: y * cell, width: cell, height: cell, background: ch === 'X' ? c : '#1a1d24'}} />))}
  </div>
);

// S4-2: the global array's picture breaking into blocks; a return arrow following a corrupted address off the column
export const F10: React.FC = () => {
  const S = useS();
  const AY = 760, AH = 190, FH = 110;
  const reset = S.on('s3');
  const tops = [270, 385, 500, 615, 730, 845];
  const shown = (i: number) => i < 3 ? '0.00s' : i === 3 ? '6.08s' : i === 4 ? '6.90s' : '8.96s';
  const spY = reset ? 730 : S.on('8.96s') ? 960 : S.on('6.90s') ? 845 : S.on('6.08s') ? 730 : 615;
  const pxOn = S.f >= S.at('8.96s') && S.f < S.at('s3');
  const blk = 1 + 39 * S.ease('8.96s', Math.round((10.5 - 8.96) * 30));
  const dOn = S.f >= S.at('13.24s') && S.f < S.at('s3');
  const dblk = 1 + 35 * S.ease('13.24s', 20);
  const creep = S.ease('17.20s', S.at('19.36s') - S.at('17.20s'));
  const bad = S.ease('19.36s', 8);
  const crash = S.on('24.32s');
  const dispO = 1 - S.lin('s3', 10);
  return (
    <>
      <H color={C.gold} at="0.10s">Stack overflow</H>
      <Svg>
        <StackCol x={SCX} y={SCY} w={SCW} h={SCH} />
        <SP x={SCX + SCW} y={spY + 20} label={reset ? '' : 'stack pointer'} />
        {S.on('15.76s') ? <g opacity={S.ease('15.76s', 8)}><path d={`M${SCX - 50},${AY + 150} L${SCX - 50},${AY + 20}`} stroke={C.lilac} strokeWidth={6} /><polygon points={`${SCX - 50},${AY - 4} ${SCX - 64},${AY + 26} ${SCX - 36},${AY + 26}`} fill={C.lilac} /></g> : null}
      </Svg>
      {/* the global array */}
      {S.on('2.80s') ? (
        <div style={{position: 'absolute', left: SCX + 10, top: AY, width: SCW - 20, height: AH, boxSizing: 'border-box', borderRadius: 10, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.1), opacity: S.ease('2.80s', 10)}}>
          <div style={{position: 'absolute', left: 14, top: 10, ...txt(26, 800, C.lilac)}}>global array</div>
        </div>
      ) : null}
      {S.on('3.44s') ? (
        <Fx x={SCX + 230} y={AY + 15} w={160} h={160} effects={pxOn ? [pixelate({blockSize: Math.max(1, blk)})] : []}>
          <div style={{opacity: S.ease('3.44s', 10)}}><Bitmap cell={20} /></div>
        </Fx>
      ) : null}
      {/* creeping writes, past the array's end */}
      {creep > 0 ? <div style={{position: 'absolute', left: SCX + 10, top: lerp(AY, 700, creep), width: SCW - 20, height: AY - lerp(AY, 700, creep), background: rgba(C.lilac, 0.55)}} /> : null}
      {/* the frames */}
      {tops.map((t, i) => {
        const k = shown(i);
        if (reset && i > 3) return null;
        if (!S.on(k)) return null;
        const sp = S.sp(k, 0, {damping: 14});
        const isRet = reset && i === 3;
        return (
          <Frame key={i} x={SCX + 10} y={t} dy={(1 - sp) * -80} o={Math.min(1, sp * 1.5)} w={SCW - 20} h={FH - 6} title={i === 0 ? 'main()' : 'frame'} c={C.blue}>
            {isRet ? <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 40, background: rgba(C.red, 0.6 * bad), borderTop: `2px solid ${rgba(C.red, bad)}`, padding: '4px 14px', ...txt(24, 700, C.text)}}>return address</div> : null}
          </Frame>
        );
      })}
      {/* the display drawn from the array */}
      <div style={{position: 'absolute', left: 1300, top: 330, opacity: dispO}}>
        {S.on('3.44s') ? (
          <div style={{opacity: S.ease('3.44s', 12)}}>
            <div style={{width: 340, height: 340, boxSizing: 'border-box', borderRadius: 18, border: `6px solid ${C.slate}`, background: '#0f1116', padding: 22}}>
              <Fx x={22} y={22} w={288} h={288} effects={dOn ? [pixelate({blockSize: Math.max(1, dblk)})] : []}><Bitmap cell={36} /></Fx>
            </div>
            <div style={{...txt(26, 700, C.slate), marginTop: 10}}>a display, drawn from the array</div>
          </div>
        ) : null}
      </div>
      {dispO > 0 ? <div style={{opacity: dispO}}><Illus x={1300} y={740} t="for example: the array's data" at="3.44s" /></div> : null}
      <Lb at="11.36s" x={SCX - 380} y={AY + 40} w={340} s={36} c={C.red} wt={800} right out="s3">stack overflow</Lb>
      <Lb at="13.24s" x={1300} y={240} s={32} c={C.red} out="s3">bad data somewhere else</Lb>
      {/* a bogus return */}
      <Svg>
        {S.on('22.56s') ? <path d={`M${SCX + SCW},${700} C${SCX + SCW + 200},700 1150,780 1260,900`} fill="none" stroke={C.red} strokeWidth={5} strokeDasharray="8 8" opacity={S.ease('22.56s', 12)} /> : null}
        {S.on('22.56s') ? <polygon points="1280,926 1246,906 1270,886" fill={C.red} opacity={S.ease('22.56s', 8, 8)} /> : null}
        {S.on('24.32s') ? <LoopRing cx={1560} cy={560} r={110} s={0.7} ang={-30} red={1} o={S.ease('24.32s', 8)} /> : null}
      </Svg>
      <Lb at="22.56s" x={1300} y={900} s={30} c={C.red}>a bogus address</Lb>
      <Lb at="24.32s" x={1480} y={700} s={40} c={C.red} wt={800}>✗ crash</Lb>
      {crash ? null : null}
    </>
  );
};

// S4-3: the main code put on hold
const LIST = ['load', 'add', 'compare', 'branch', 'store'];
export const F11: React.FC = () => {
  const S = useS();
  const BX = 120, BY = 300, BW = 420, BH = 440;
  const LX = 620, LY = 300, LH = 62;
  const needle = S.on('4.56s') ? 2 : 1;
  const nY = LY + 30 + needle * LH + 6;
  const lift = S.ease('10.08s', 20);
  const drop = S.ease('16.0s', 20);
  const FW = 340, FHh = 210;
  // the hold frame travels: board → mid air → top of the stack
  const fx = lerp(lerp(BX + 40, 1000, lift), 1410, drop), fy = lerp(lerp(BY + 120, 300, lift), 580, drop);
  const pc = S.ease('12.80s', 12);
  const tiles = S.ease('14.16s', S.at('15.12s') - S.at('14.16s'));
  const holdL = S.ease('18.16s', 8);
  const hTiles = S.ease('19.68s', 14);
  const untouched = S.on('21.80s') ? Math.sin(Math.PI * S.lin('21.80s', 20)) : 0;
  return (
    <>
      <H color={C.gold} at="0.10s">The bookmark</H>
      <Svg>
        <g opacity={S.ease('0.88s', 12)}><Mcu x={BX} y={BY} w={BW} h={BH} flash={S.on('7.16s') ? 1 - S.lin('7.16s', 14) : 0} /></g>
        <StackCol x={1400} y={260} w={360} h={700} o={S.ease('0.88s', 12)} />
        {S.on('7.16s') ? <circle cx={lerp(20, BX - 26, S.ease('6.4s', 18))} cy={BY + 130} r={14} fill={C.rose} stroke={C.text} strokeWidth={3} opacity={1 - S.lin('7.16s', 8, 6)} /> : null}
        {S.on('2.48s') ? <g opacity={S.ease('2.48s', 10)}><line x1={LX - 120} y1={nY} x2={LX - 18} y2={nY} stroke={C.gold} strokeWidth={6} strokeLinecap="round" /><polygon points={`${LX - 6},${nY} ${LX - 28},${nY - 12} ${LX - 28},${nY + 12}`} fill={C.gold} /></g> : null}
      </Svg>
      <div style={{position: 'absolute', left: 1410, top: 270, opacity: S.ease('0.88s', 12)}}>
        <Frame x={0} y={0} w={340} h={140} title="main()" c={C.blue} rows={['…']} />
        <Frame x={0} y={150} w={340} h={140} title="FeedLoop()" c={C.blue} rows={['…']} />
      </div>
      <Lb at="2.48s" x={200} y={nY - 52} w={330} s={26} c={C.gold} right>program counter</Lb>
      {/* the listing (sketch) */}
      <In at="0.88s" x={LX} y={LY} w={360} h={LH * 5 + 60} from="fade">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, background: rgba(C.slate, 0.12), border: `2px solid ${rgba(C.slate, 0.5)}`, padding: '30px 30px'}}>
          {LIST.map((l, i) => <div key={l} style={{height: LH, ...txt(32, 600, i === needle ? C.text : C.dim)}}>{l}</div>)}
        </div>
      </In>
      <Illus x={LX} y={LY + LH * 5 + 76} t="sketch" at="0.88s" />
      {/* the register tray */}
      <div style={{position: 'absolute', left: BX + 50, top: BY + 300, opacity: S.ease('0.88s', 12)}}>
        <div style={{display: 'flex', gap: 10}}>
          {[0, 1, 2, 3].map(i => <div key={i} style={{width: 64, height: 64, borderRadius: 8, border: `3px solid ${hTiles > 0.5 ? C.rose : C.lilac}`, background: rgba(hTiles > 0.5 ? C.rose : C.lilac, tiles > 0 && hTiles < 0.5 ? 0.05 : 0.4)}} />)}
        </div>
        <div style={{...txt(26, 700, C.lilac), marginTop: 8}}>working storage</div>
      </div>
      {/* the hold frame */}
      {lift > 0 ? (
        <div style={{position: 'absolute', left: fx, top: fy, width: FW, height: FHh, boxSizing: 'border-box', borderRadius: 12, border: `4px solid ${C.rose}`, background: rgba(C.rose, 0.08), padding: 14, boxShadow: untouched ? `0 0 ${30 * untouched}px ${rgba(C.gold, 0.6 * untouched)}` : undefined}}>
          {pc > 0 ? <div style={{width: 120, height: 56, borderRadius: 8, background: rgba(C.gold, 0.85 * pc), ...txt(30, 800, C.bg, true), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>PC</div> : null}
          <div style={{display: 'flex', gap: 10, marginTop: 14}}>
            {[0, 1, 2, 3].map(i => {
              const t = clamp01(tiles * 1.6 - i * 0.2);
              return <div key={i} style={{width: 62, height: 62, borderRadius: 8, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.4), opacity: t, transform: `translate(${(1 - t) * -200}px, ${(1 - t) * 160}px)`}} />;
            })}
          </div>
          <svg width={60} height={60} style={{position: 'absolute', right: 8, top: 8, overflow: 'visible'}}><Lamp x={30} y={30} r={16} c={C.gold} lit={holdL} /></svg>
        </div>
      ) : null}
      <Lb at="18.16s" x={1560} y={810} s={30} c={C.gold}>on hold</Lb>
      <In at="19.68s" x={LX} y={760} w={360} h={90} from="pop"><Isr x={0} y={0} w={360} h={90} t="handler" s={30} style={{alignItems: 'center'}} /></In>
      <Lb at="19.68s" x={BX + 50} y={BY + 460} s={26} c={C.rose}>the handler's own values</Lb>
      <Lb at="24.08s" x={1060} y={575} w={320} s={28} c={C.gold} right>where it was →</Lb>
      <Lb at="25.92s" x={1000} y={660} w={380} s={28} c={C.lilac} right>what it was holding →</Lb>
      <Lb at="27.12s" x={1080} y={735} w={300} s={34} c={C.rose} wt={800} right>context →</Lb>
    </>
  );
};

// S4-4: a call lamp counting its blinks until it's answered
export const F12: React.FC = () => {
  const S = useS();
  const P = 8; // frames per blink
  const TX0 = 540, TS = 46;
  const rowA = 380, rowB = 720;
  // row A: blinks from "request" until "first" (the cord plugs in), +3 more on "adds"
  const a0 = S.at('2.52s'), a1 = S.at('3.68s');
  const nA0 = Math.floor((a1 - a0) / P) + 1;
  const nA = S.on('2.52s') ? Math.min(nA0, Math.floor((S.f - a0) / P) + 1) + (S.on('33.84s') ? Math.min(3, Math.floor((S.f - S.at('33.84s')) / 4) + 1) : 0) : 0;
  const blinkA = S.on('2.52s') && S.f < a1 ? ((S.f - a0) % P < P / 2 ? 1 : 0.25) : S.f >= a1 ? 0.9 : 0;
  // row B: from "another" until "waits." and beyond, then shortened on "short."
  const b0 = S.at('12.80s'), bEnd = S.at('16.6s');
  const nBfull = Math.floor((bEnd - b0) / P) + 1;
  const shortP = S.ease('25.20s', 16);
  const nBmax = Math.round(lerp(nBfull, nA0 + 4, shortP));
  const nB = S.on('12.80s') ? Math.min(nBmax, Math.floor((S.f - b0) / P) + 1) : 0;
  const blinkB = S.on('12.80s') ? (S.f < bEnd ? ((S.f - b0) % P < P / 2 ? 1 : 0.25) : 0.9) : 0;
  const greyW = lerp(560, 200, shortP);
  const ticks = (y: number, n: number, grey0 = 999) => Array.from({length: n}, (_, i) => <rect key={i} x={TX0 + i * TS} y={y - 22} width={12} height={44} rx={4} fill={i >= grey0 ? C.dim : C.gold} />);
  const brA = S.ease('5.76s', 12);
  const sysBr = S.ease('17.04s', 12);
  return (
    <>
      <H color={C.gold} at="0.10s">Two latencies</H>
      <Svg>
        {S.on('0.96s') ? (
          <g opacity={S.ease('0.96s', 10)}>
            <rect x={120} y={rowA - 110} width={300} height={220} rx={18} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
            <Lamp x={200} y={rowA} r={40} lit={blinkA} />
            <Jack x={340} y={rowA} r={20} />
            {S.on('3.68s') ? <Cord x1={340} y1={rowA - 100} x2={340} y2={rowA} p={S.ease('3.68s', 6)} sag={0} plugs /> : null}
            {ticks(rowA, nA, nA0)}
          </g>
        ) : null}
        {brA > 0 ? <path d={`M${TX0 - 8},${rowA + 40} L${TX0 - 8},${rowA + 56} L${TX0 + (nA0 - 1) * TS + 20},${rowA + 56} L${TX0 + (nA0 - 1) * TS + 20},${rowA + 40}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={brA} /> : null}
        {S.on('33.84s') ? <path d={`M${TX0 - 8},${rowA - 40} L${TX0 - 8},${rowA - 56} L${TX0 + (nA - 1) * TS + 20},${rowA - 56} L${TX0 + (nA - 1) * TS + 20},${rowA - 40}`} fill="none" stroke={C.blue} strokeWidth={4} opacity={S.ease('33.84s', 8)} /> : null}
        {S.on('12.80s') ? (
          <g opacity={S.ease('12.80s', 10)}>
            <rect x={120} y={rowB - 110} width={300} height={220} rx={18} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={3} />
            <Lamp x={200} y={rowB} r={40} lit={blinkB} />
            <Jack x={340} y={rowB} r={20} />
            <rect x={300} y={rowB - 16} width={80} height={32} rx={6} fill={rgba(C.dim, 0.85)} />
            {S.f >= bEnd ? <Cord x1={340} y1={rowB - 100} x2={340} y2={rowB} p={S.ease(bEnd, 6)} sag={0} o={0.9} /> : null}
            {ticks(rowB, nB, nA0)}
          </g>
        ) : null}
        {sysBr > 0 ? <path d={`M${TX0 - 8},${rowB + 40} L${TX0 - 8},${rowB + 56} L${TX0 + (nBmax - 1) * TS + 20},${rowB + 56} L${TX0 + (nBmax - 1) * TS + 20},${rowB + 40}`} fill="none" stroke={C.gold} strokeWidth={4} opacity={sysBr} /> : null}
        {S.on('21.36s') ? <rect x={TX0 + nA0 * TS - 10} y={rowB - 34} width={Math.max(10, (nBmax - nA0) * TS)} height={68} rx={8} fill={rgba(C.dim, 0.12)} stroke={C.dim} strokeWidth={2} strokeDasharray="6 6" opacity={S.ease('21.36s', 8)} /> : null}
      </Svg>
      <Lb at="0.96s" x={120} y={rowA - 160} s={28} c={C.rose}>one line, close up</Lb>
      <div style={{position: 'absolute', left: 1300, top: rowA - 30, ...txt(34, 800, C.gold, true), opacity: S.on('2.52s') ? 1 : 0}}>{nA} {nA === 1 ? 'cycle' : 'cycles'}</div>
      {S.on('12.80s') ? <div style={{position: 'absolute', left: 1300, top: rowB - 30, ...txt(34, 800, C.gold, true)}}>{nB} cycles</div> : null}
      <Lb at="5.76s" x={TX0 - 8} y={rowA + 70} s={30} c={C.gold}>interrupt latency</Lb>
      <Lb at="7.04s" x={TX0 + 280} y={rowA + 70} s={26} c={C.text}>fixed: a number of cycles, in the user manual</Lb>
      <PillAt at="11.44s" x={TX0 - 8} y={rowA + 116} c={C.green} s={26}>best case</PillAt>
      <Lb at="12.80s" x={120} y={rowB - 160} s={28} c={C.dim}>another handler, interrupts off</Lb>
      <Lb at="17.04s" x={TX0 - 8} y={rowB + 70} s={30} c={C.gold}>system latency: the worst case</Lb>
      <Lb at="21.36s" x={TX0 + 520} y={rowB + 70} s={26} c={C.dim} out="25.20s">the longest time interrupts are off</Lb>
      <Lb at="25.20s" x={TX0 + 520} y={rowB + 70} s={30} c={C.green}>keep interrupts short</Lb>
      {/* the hold frame, small (callback), and what the compiler adds */}
      {S.on('29.20s') ? (
        <div style={{position: 'absolute', left: 1540, top: 250, opacity: S.ease('29.20s', 10), width: 330, boxSizing: 'border-box', borderRadius: 12, border: `4px solid ${C.rose}`, background: rgba(C.rose, 0.08), padding: 12, display: 'flex', flexWrap: 'wrap', gap: 8}}>
          <div style={{width: 80, height: 40, borderRadius: 6, background: C.gold, ...txt(24, 800, C.bg, true), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>PC</div>
          {[0, 1, 2].map(i => <div key={i} style={{width: 40, height: 40, borderRadius: 6, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.4)}} />)}
          {[0, 1, 2, 3].map(i => S.on('30.72s', i * 4) ? <div key={'c' + i} style={{width: 40, height: 40, borderRadius: 6, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.4), opacity: S.ease('30.72s', 8, i * 4)}} /> : null)}
        </div>
      ) : null}
      <Lb at="29.20s" x={1540} y={200} s={26} c={C.dim}>the processor saves little</Lb>
      <Lb at="30.72s" x={1540} y={400} s={26} c={C.blue}>the compiler saves the rest</Lb>
    </>
  );
};

// S4-5: interrupts snowing onto one second's cycle bar
export const F13: React.FC = () => {
  const S = useS();
  const BX = 160, BW = 1600, BY = 760, BH = 60;
  const snowOn = S.f >= S.at('7.60s') && S.f < S.at('12.08s');
  const sT = (S.f - S.at('7.60s')) / 30;
  const sOp = clamp01(Math.min(S.lin('7.60s', 20), 1 - S.lin('11.2s', S.at('12.08s') - S.at('11.2s'))));
  const sliver = S.ease('12.08s', 10);
  const fill49 = S.ease('51.34s', 24);
  const k = 2.4; // px per cycle in the 335-cycle block
  const seg = [[10, C.rose, '10 to get in', '18.88s'], [50, C.blue, '5 calls × 10', '20.48s'], [275, C.blue, '275 work', '21.96s']] as const;
  let sx = BX;
  const choice = (t: string, kk: string, i: number) => {
    const ok = i === 2 && S.on('s5');
    return (
      <In key={t} at={kk} x={130 + i * 190} y={400} from="pop">
        <Pill c={ok ? C.green : C.text} s={34} solid={ok}>{t}{ok ? ' ✓' : ''}</Pill>
      </In>
    );
  };
  return (
    <>
      <H color={C.gold} at="0.10s">What it costs</H>
      <Svg>
        {S.on('0.32s') ? <g opacity={S.ease('0.32s', 10)}><rect x={BX} y={BY} width={BW} height={BH} rx={10} fill={rgba(C.gold, 0.25)} stroke={C.gold} strokeWidth={4} /></g> : null}
        {sliver > 0 ? <rect x={BX} y={BY} width={BW * 0.0147 * sliver + 2} height={BH} rx={4} fill={C.rose} /> : null}
        {fill49 > 0 ? <rect x={BX} y={BY} width={BW * 0.4925 * fill49} height={BH} rx={8} fill={rgba(C.rose, 0.8)} /> : null}
        {/* one flake, grown into its cost */}
        {S.on('s2') ? seg.map(([n, c, , kk], i) => {
          const x = sx; sx += n * k;
          if (!S.on(kk)) return null;
          return <rect key={i} x={x} y={530} width={n * k} height={60} rx={6} fill={rgba(c, 0.55)} stroke={c} strokeWidth={3} opacity={S.ease(kk, 10)} />;
        }) : null}
        {S.on('s2') && !S.on('18.88s') ? <circle cx={lerp(BX + 10, BX + 12, 1)} cy={lerp(BY - 10, 560, S.ease('s2', 16))} r={10} fill={C.rose} /> : null}
        {S.on('24.64s') ? <path d={`M${BX},520 L${BX},500 L${BX + 335 * k},500 L${BX + 335 * k},520`} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.ease('24.64s', 8)} /> : null}
        {S.on('53.22s') ? <g opacity={S.ease('53.22s', 10)}><rect x={BX - 6} y={516} width={335 * k + 12} height={88} rx={8} fill="none" stroke={C.gold} strokeWidth={6} /><line x1={BX - 6} y1={560} x2={BX + 335 * k + 6} y2={560} stroke={C.gold} strokeWidth={4} strokeDasharray="12 8" /></g> : null}
      </Svg>
      {/* the snowfall: a transparent layer above the bar */}
      {snowOn ? (
        <Fx x={BX} y={300} w={BW} h={BY - 300 + BH} effects={[snowFall({time: Math.max(0, Math.min(10, sT)), flakes: 2600, size: 14, speed: 160, wind: 10, color: C.rose, opacity: sOp, seed: 3})]}>
          <div style={{width: BW, height: BY - 300 + BH}} />
        </Fx>
      ) : null}
      {snowOn ? <Illus x={BX + BW - 340} y={300} t="illustration, not to scale" /> : null}
      <Lb at="1.68s" x={BX + BW - 200} y={BY - 50} w={200} s={32} c={C.gold} right>30 MHz</Lb>
      <Lb at="3.60s" x={BX} y={BY + BH + 16} s={30} c={C.gold}>30,000,000 cycles = one second</Lb>
      <Lb at="10.92s" x={BX + 40} y={BY - 52} s={30} c={C.rose} out="13.20s">10 cycles each, just to get in</Lb>
      <Lb at="13.20s" x={BX + 40} y={BY - 52} s={30} c={C.rose} mono>44,100 × 10 = 441,000 · 1.47%</Lb>
      {seg.map(([n, c, t, kk], i) => <Lb key={t} at={kk} x={[BX, BX + 140, BX + 420][i]} y={600} s={26} c={c}>{t}</Lb>)}
      <Lb at="24.64s" x={BX} y={452} s={30} c={C.gold} mono out="30.80s">10 + 5 × 10 + 275 = 335 cycles</Lb>
      <Lb at="27.44s" x={BX + 335 * k + 30} y={540} s={32} c={C.text} out="53.22s">× 44,100 a second</Lb>
      {/* the question */}
      <In at="30.80s" x={100} y={230} w={1180} from="fade">
        <div style={{...txt(32, 700, C.text), whiteSpace: 'normal', lineHeight: 1.3}}>30 MHz processor. 44,100 interrupts a second. 335 cycles each. What share of the processor goes to the interrupt?</div>
      </In>
      {choice('5%', '33.60s', 0)}{choice('25%', '34.20s', 1)}{choice('50%', '35.00s', 2)}{choice('75%', '35.96s', 3)}
      <Ring x={1760} y={190} />
      {/* the answer, written under the bar */}
      <div style={{position: 'absolute', left: BX, top: 900, display: 'flex', gap: 14, ...txt(34, 700, C.text, true)}}>
        {S.on('43.06s') ? <span style={{opacity: S.ease('43.06s', 8)}}>44,100 × 335</span> : null}
        {S.on('47.18s') ? <span style={{opacity: S.ease('47.18s', 8)}}>= 14,773,500 cycles</span> : null}
        {S.on('49.94s') ? <span style={{opacity: S.ease('49.94s', 8)}}>÷ 30,000,000</span> : null}
        {S.on('51.34s') ? <span style={{opacity: S.ease('51.34s', 8), color: C.rose}}>= 49.2%</span> : null}
      </div>
      <Lb at="53.22s" x={BX + 335 * k + 30} y={524} w={760} s={28} c={C.gold} wrap>for 335 cycles (11.17 μs) no other interrupt can start</Lb>
      <Lb at="60.38s" x={BX} y={960} s={32} c={C.text}>short handlers, few function calls</Lb>
    </>
  );
};
