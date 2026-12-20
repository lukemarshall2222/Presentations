// What a stream is (S0205); each branch gets a do (S0206); a call that's a jump, under cylinder (S0207).
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {C, FONT, MONO, H, Svg, useS, rgba, interpolate, CL, Num} from '../kit';
import {LeanCard, leanGeom, Nope, Info, paintLean} from '../lean';
import {Term} from '../term';
import {Fx, Illus, Lab} from '../motifs';
import {StreamPanel, streamRowY, lerp, smooth} from '../world';
import {DUMP, STREAM_PRINT, CHECK_STDERR, CHECK_STDERR_OUT, IF_SCOPE, IF_SCOPE_MSG, WC_OUT, INTO_STRING} from '../code';

// ------------------------------------------------------------------ S0205 What a stream is
const SP = {x: 960, y: 250, s: 26, w: 880};
const DM = {x: 80, y: 300, s: 22};
export const S0205: React.FC = () => {
  const S = useS();
  const g = leanGeom(DM.x, DM.y, DM.s, true);
  const rows = ['flush', 'read', 'write', 'getline', 'put', 'tty'];
  let lit = -1;
  rows.forEach((k, i) => { if (S.on(k)) lit = i; });
  if (S.on('base')) lit = 5;
  if (S.on('std')) lit = -1;
  const dumpOut = S.on('std') ? S.ease('std', 14) : 0;
  // replace: the copy appears at the left, then slides into the slot; the original drops away small and dim
  const copyIn = S.on('replace') ? S.sp('replace') : 0;
  const swap = S.on('capture') ? S.ease('capture', 30, 24) : 0;
  const relabel = S.on('capture') ? S.ease('capture', 12) : 0;
  const ox = lerp(SP.x, 80, swap), oy = lerp(SP.y, 640, swap), os = lerp(1, 0.78, swap);
  const cx = lerp(80, SP.x, swap), cy = SP.y;
  const panelTitle = <>structure IO.FS.Stream : Type <span style={{color: C.dim, fontWeight: 500}}>· fields</span></>;
  const rowY = (i: number) => streamRowY(SP.y, SP.s, i);
  return (<>
    <H color={C.teal}>What a stream is</H>
    {/* a small copy of dump, for the two fields it uses */}
    {dumpOut < 1 ? <div style={{opacity: 1 - dumpOut}}>
      <LeanCard x={DM.x} y={DM.y} w={800} s={DM.s} title="dump" lines={DUMP} at="what" hl={[{at: 'read', a: 2, b: 2, until: 'write'}, {at: 'write', a: 7, b: 7, c: C.blue, until: 'getline'}]} />
      <Svg>
        {S.on('read') ? <path d={`M${g.col(31) + 6},${g.mid(2)} C${g.col(31) + 120},${g.mid(2)} ${SP.x - 120},${rowY(1)} ${SP.x - 4},${rowY(1)}`} fill="none" stroke={C.gold} strokeWidth={3}
          strokeDasharray="900" strokeDashoffset={900 * (1 - S.ease('read', 16))} /> : null}
        {S.on('write') ? <path d={`M${g.col(20) + 6},${g.mid(7)} C${g.col(20) + 220},${g.mid(7)} ${SP.x - 140},${rowY(2)} ${SP.x - 4},${rowY(2)}`} fill="none" stroke={C.blue} strokeWidth={3}
          strokeDasharray="900" strokeDashoffset={900 * (1 - S.ease('write', 16))} /> : null}
      </Svg>
    </div> : null}
    {S.on('what', 10) ? <Lab x={SP.x} y={SP.y - 46} s={24} c={C.dim} o={S.ease('what', 10, 10) * (1 - swap)}><span style={{fontFamily: MONO, color: C.teal}}>IO.FS.Stream</span>: a POSIX stream</Lab> : null}
    {S.on('struct') ? <StreamPanel x={ox} y={oy} w={SP.w} s={SP.s} full title={panelTitle} lit={lit >= 0 ? [lit] : []} o={Math.min(1, S.sp('struct') * 1.5) * (1 - 0.5 * swap)}
      style={{transform: `scale(${os})`, transformOrigin: '0 0'}}
      typeOver={S.on('base') ? {5: <><span style={{color: C.teal, background: rgba(C.gold, 0.18), outline: `2.5px solid ${C.gold}`, borderRadius: 6, padding: '0 4px'}}>BaseIO</span> <span style={{color: C.teal}}>Bool</span></>} : {}} /> : null}
    {S.on('struct') ? <Illus x={SP.x + SP.w - 190} y={SP.y + 400} t="output trimmed" o={S.ease('struct', 12) * (1 - swap)} /> : null}
    {S.on('base') && !S.on('std') ? <Lab x={SP.x + 470} y={rowY(5) + 40} s={24} c={C.gold} o={S.ease('base', 12)}>an action that can't fail</Lab> : null}
    {/* the standard streams come from actions */}
    <Info x={80} y={300} w={760} s={26} lines={[CHECK_STDERR[0], CHECK_STDERR_OUT[0]]} at="std" d={6} />
    {S.on('actions') ? <Lab x={80} y={460} s={26} c={C.text} w={760} o={S.ease('actions', 12)} wt={600}>an action, not a fixed definition: a program can swap in a stream of its own</Lab> : null}
    {copyIn > 0 ? <StreamPanel x={cx} y={cy + (swap < 1 ? 330 * (1 - swap) : 0)} w={SP.w} s={SP.s} full title={<>a stream of your own</>} o={Math.min(1, copyIn * 1.5)}
      typeOver={relabel > 0 ? {2: <span style={{color: C.gold, opacity: relabel}}>{INTO_STRING[0]}</span>} : {}} /> : null}
    {relabel > 0 ? <Illus x={cx + SP.w - 330} y={cy + (swap < 1 ? 330 * (1 - swap) : 0) - 36} t="illustration" o={relabel} /> : null}
    {swap > 0 ? <Lab x={80} y={606} s={24} c={C.dim} o={swap}>the standard output stream, swapped out</Lab> : null}
    {swap > 0 ? <Lab x={SP.x} y={SP.y - 46} s={24} c={C.gold} o={swap}>where the program's output now goes</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0206 Each branch gets a do
const BC = {x: 100, y: 250, s: 30};
export const S0206: React.FC = () => {
  const S = useS();
  const g = leanGeom(BC.x, BC.y, BC.s);
  const ghost = S.on('own') ? S.ease('own', 16) : 0;
  const rule = S.on('seq') ? S.ease('seq', 16) : 0;
  const brk = S.on('alone') ? S.ease('alone', 14) : 0;
  const swap = S.on('after') ? S.ease('after', 14) : 0;        // dump → the scope example
  const typed = S.on('after', 12) ? Math.floor(14 * S.lin('after', 22, 12)) : 0;
  const thread = S.on('after', 40) ? S.ease('after', 26, 40) : 0;
  const elseEnd = lerp(8, 7, swap);                            // the else branch: lines 6..8 in dump, 6..7 in the example
  const L1 = DUMP.map((t: string, i: number) => i === 7 ? t : t);
  const scope = IF_SCOPE.map((t: string, i: number) => (i === 7 ? t.slice(0, 2 + typed) : t));
  const ruleX = g.col(4) - 14;
  // the thread from stdout.flush (line 8, col 2) up towards the ringed stdout (line 6, cols 8..14), stopped at the bracket
  const tx0 = g.col(14) + 8, ty0 = g.mid(8), boxR = g.col(31);
  return (<>
    <H color={C.violet}>Each branch gets a do</H>
    <div style={{opacity: 1 - swap}}><LeanCard x={BC.x} y={BC.y} w={1120} s={BC.s} lines={L1} at="look" hl={[{at: 'look', a: 3, b: 8, c: C.violet}]} /></div>
    {swap > 0 ? <div style={{opacity: swap}}><LeanCard x={BC.x} y={BC.y} w={1120} s={BC.s} lines={scope} at={0} marks={thread >= 1 ? [] : []} /></div> : null}
    {swap > 0 ? <Illus x={BC.x + 1140} y={BC.y + 8} t="for example" o={swap} /> : null}
    {/* ghost dos after then and else */}
    {ghost > 0 ? <>
      <div style={{position: 'absolute', left: g.col(19), top: g.line(3), lineHeight: `${g.lh}px`, fontFamily: MONO, fontSize: BC.s, fontWeight: 700, color: C.violet, opacity: 0.5 * ghost, whiteSpace: 'pre'}}>do</div>
      <div style={{position: 'absolute', left: g.col(7), top: g.line(5), lineHeight: `${g.lh}px`, fontFamily: MONO, fontSize: BC.s, fontWeight: 700, color: C.violet, opacity: 0.5 * ghost, whiteSpace: 'pre'}}>do</div>
      <Illus x={BC.x + 1140} y={g.line(4)} t="illustration: Lean doesn't print these" o={ghost} />
    </> : null}
    <Svg>
      {rule > 0 ? <>
        <line x1={ruleX} y1={g.line(4) + 4} x2={ruleX} y2={g.line(4) + 4 + (g.lh - 8) * rule} stroke={rgba(C.violet, 0.8)} strokeWidth={3} />
        <line x1={ruleX} y1={g.line(6) + 4} x2={ruleX} y2={g.line(6) + 4 + (g.line(elseEnd + 1) - g.line(6) - 8) * rule} stroke={rgba(C.violet, 0.8)} strokeWidth={3} />
      </> : null}
      {S.on('inorder') ? [6, 7, 8].map((n, k) => n <= elseEnd + 0.01 ? <circle key={n} cx={ruleX} cy={g.mid(n)} r={7} fill={C.violet} opacity={interpolate(S.f, [S.at('inorder', k * 8), S.at('inorder', k * 8 + 6)], [0, 1], CL)} /> : null) : null}
      {brk > 0 ? <path d={`M${lerp(ruleX + 22, boxR, brk)},${g.line(6) + 2} L${ruleX},${g.line(6) + 2} L${ruleX},${g.line(elseEnd + 1) - 3} L${lerp(ruleX + 22, boxR, brk)},${g.line(elseEnd + 1) - 3}${brk >= 1 ? ` L${boxR},${g.line(6) + 2}` : ''}`} fill="none" stroke={C.violet} strokeWidth={4} strokeLinejoin="round" /> : null}
      {brk > 0 ? <rect x={g.col(8) - 6} y={g.line(6) + 3} width={g.col(14) - g.col(8) + 12} height={g.lh - 6} rx={10} fill="none" stroke={C.gold} strokeWidth={3} opacity={brk} /> : null}
      {thread > 0 ? <>
        <path d={`M${tx0},${ty0} C${boxR + 90},${ty0} ${boxR + 90},${g.mid(6)} ${boxR + 4},${g.mid(6)}`} fill="none" stroke={C.red} strokeWidth={3.5} strokeDasharray="1400" strokeDashoffset={1400 * (1 - thread)} />
        <line x1={boxR} y1={g.mid(6) - 22} x2={boxR} y2={g.mid(6) + 22} stroke={C.red} strokeWidth={7} strokeLinecap="round" opacity={interpolate(thread, [0.85, 1], [0, 1], CL)} />
      </> : null}
    </Svg>
    {brk > 0 && !S.on('after') ? <Lab x={g.col(33)} y={g.mid(6) - 16} s={26} c={C.gold} o={brk}>← this name lives only in this branch</Lab> : null}
    <Nope x={BC.x} y={g.line(9) + 40} w={1200} s={22} msg={IF_SCOPE_MSG} at="err" plain={<>a name made in a branch isn't known after the <span style={{fontFamily: MONO, color: C.violet}}>if</span></>} />
  </>);
};

// ------------------------------------------------------------------ S0207 A call that's a jump
const JC = {x: 80, y: 240, s: 40};
const BODY = DUMP.slice(1).map((t: string) => t.slice(2));     // the body, without its two-space indent
const LH = JC.s * 1.45;
const DW = Math.round(BODY.length * LH);                         // the wrapped direction: 7 lines
const DL = Math.round(31 * JC.s * 0.6 + 2 * JC.s * 0.8);          // along the drum's axis: the widest body line
export const S0207: React.FC = () => {
  const S = useS();
  const g = leanGeom(JC.x, JC.y, JC.s);
  const drum = S.on('jump') ? S.ease('jump', 18) : 0;
  const turn = S.on('jump', 24) ? S.ease('jump', 120, 24) : 0;   // once round, slowly
  // the highlight passes from the last line to the first as the drum turns
  const hiLast = S.on('last');
  const hiFirst = turn > 0.9;
  const top = JC.y + 2 + JC.s * 0.5 + LH;                          // where the body starts (below the header)
  const cyY = top + (BODY.length * LH) / 2;                        // the drum's axis
  // the Fx box (unrotated layout): DW wide, DL tall, centred on the drum's centre; it's turned -90deg on screen
  const ccx = JC.x + 2 + DL / 2, ccy = cyY;
  const r = (DW / (2 * Math.PI)) * 1.15;
  const count = S.on('two') ? Math.round(97657 * S.ease('two', 150, 10)) : 0;
  return (<>
    <H color={C.blue}>A call that's a jump</H>
    {/* the flat panel, then just its header once the body has gone round the drum */}
    <div style={{opacity: 1}}>
      <LeanCard x={JC.x} y={JC.y} w={1400} s={JC.s} lines={drum > 0 ? [DUMP[0], ...BODY.map(() => '')] : DUMP} at="will" style={{opacity: 1}}
        hl={drum > 0 ? [] : [{at: 'last', a: 8, b: 8, c: C.violet}]} />
    </div>
    {S.on('nothing') && drum < 1 ? <>
      <Svg style={{opacity: S.ease('nothing', 12) * (1 - drum)}}><line x1={g.col(4)} y1={g.under(8) + 10} x2={g.col(24)} y2={g.under(8) + 10} stroke={C.dim} strokeWidth={2.5} strokeDasharray="8 7" /></Svg>
      <Lab x={g.col(17)} y={g.mid(8) - 18} s={28} c={C.dim} o={S.ease('nothing', 12) * (1 - drum)}>← the last thing it does</Lab>
    </> : null}
    {/* the drum */}
    {drum > 0 ? (
      <div style={{position: 'absolute', left: ccx - DW / 2, top: ccy - DL / 2, width: DW, height: DL, transform: 'rotate(-90deg)', transformOrigin: '50% 50%', opacity: drum}}>
        <Fx x={0} y={0} w={DW} h={DL} effects={[cylinder({radius: r, rotation: 180 - 360 * turn, render: 'front', shading: 0.5})]}>
          <div style={{position: 'absolute', left: 0, top: 0, width: DW, height: DL, background: '#111318'}}>
            {/* the body lines, laid along the content's width so they run round the drum */}
            <div style={{position: 'absolute', left: DW, top: 0, width: DL, height: DW, transform: 'rotate(90deg)', transformOrigin: '0 0'}}>
              {BODY.map((t: string, i: number) => {
                const lit = (i === BODY.length - 1 && hiLast && !hiFirst) || (i === 0 && hiFirst);
                return <div key={i} style={{position: 'absolute', left: 0, top: i * LH, width: DL, height: LH, lineHeight: `${LH}px`, paddingLeft: JC.s * 0.8, boxSizing: 'border-box', fontFamily: MONO, fontSize: JC.s, whiteSpace: 'pre', color: C.text,
                  background: lit ? rgba(i === 0 ? C.gold : C.violet, 0.22) : undefined, borderTop: i === 0 ? `2px solid ${rgba(C.violet, 0.5)}` : undefined}}>{paintLean(t, i)}</div>;
              })}
            </div>
          </div>
        </Fx>
      </div>
    ) : null}
    {drum > 0 ? <Svg style={{opacity: drum}}>
      {[ccx - DL / 2, ccx + DL / 2].map((xx, k) => <g key={k}>
        <ellipse cx={xx} cy={cyY} rx={12} ry={r + 3} fill={k ? '#2a2f3a' : '#1d2129'} stroke={rgba(C.violet, 0.6)} strokeWidth={2.5} />
        <circle cx={xx} cy={cyY} r={7} fill={C.slate} />
      </g>)}
    </Svg> : null}
    {drum > 0 ? <Lab x={JC.x + DL + 40} y={cyY - 20} s={28} c={C.violet} o={drum}>← <span style={{fontFamily: MONO}}>dump stream</span> meets the top</Lab> : null}
    {S.on('tail') ? <div style={{position: 'absolute', left: 1540, top: 250, opacity: S.ease('tail', 12)}}>
      <div style={{fontFamily: FONT, fontSize: 32, fontWeight: 800, color: C.violet, border: `2.5px solid ${rgba(C.violet, 0.7)}`, background: rgba(C.violet, 0.12), borderRadius: 14, padding: '8px 18px'}}>tail recursion</div>
    </div> : null}
    {S.on('two') ? <div style={{position: 'absolute', left: 1180, top: 790, opacity: S.ease('two', 12)}}>
      <div style={{fontFamily: MONO, fontSize: 60, fontWeight: 700, color: C.gold}}>{count.toLocaleString('en-US')}</div>
      <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, color: C.dim}}>calls, at 20,480 bytes each</div>
      <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: C.dim, marginTop: 4}}>the stack doesn't grow</div>
    </div> : null}
    <Term x={JC.x} y={780} s={24} w={1040} at="two" lines={[{t: 'head -c 2000000000 /dev/zero | feline | wc -c', k: 'cmd'}, {t: WC_OUT[0], at: 'two', d: 150, c: C.gold}]} />
    {S.on('two') ? <Illus x={JC.x + 830} y={950} t="command shortened" o={S.ease('two', 12)} /> : null}
  </>);
};
