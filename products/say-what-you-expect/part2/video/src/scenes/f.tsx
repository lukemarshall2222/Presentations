// Programs, not libraries; Close.
import React from 'react';
import {C, FONT, H, Svg, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage, paintRust} from '../rustkit';
import {Lab, Illus, Fx} from '../motifs';
import {Defs, StageFloor, Sheet, Person, Plug, Socket, Cable, AmpHead, Tx, MONOF, mix} from '../world';
import {Street, SandwichBoard, paint} from '../venue';
import {Verdict} from '../verdict';
import {E0432, THIN_LIB, THIN_MAIN, THIN_PRINT, THIN_OUT} from '../code';
import {Cmd, Write} from './a';
import {shine} from '@remotion/effects/shine';

const FloorLine: React.FC<{y: number}> = ({y}) => <g><rect x={60} y={y} width={1800} height={6} rx={3} fill="#3a404d" /><rect x={60} y={y + 6} width={1800} height={26} fill="url(#w-wood)" opacity={0.7} /></g>;

// ------------------------------------------------------------------ S0801 Nothing to import
export const S0801: React.FC = () => {
  const S = useS();
  const t = S.on('none') ? interpolate(S.f, [S.at('none', -4), S.at('none', 24)], [0, 180], {...CL, easing: (x: number) => x * x * (3 - 2 * x)}) : 0;
  const cos = Math.cos((t * Math.PI) / 180), back = t > 90;
  const come = S.on('lead') ? S.sp('lead', 0, {damping: 19, stiffness: 60}) : 0;
  const droop = S.ease('none', 24, 30);
  const px = mix(2050, 1500, come), py = 724;
  // the plug, held out to the panel, then left hanging
  const gx = mix(px - 270, 1250, droop), gy = mix(470, 640, droop), hx = px - 104, hy = py - 262;
  return (<>
    <H at="prog">Nothing to import</H>
    <Svg>
      <Defs />
      <g opacity={S.ease('prog', 12)}>
        <FloorLine y={724} />
        <g transform={`translate(0,${(1 - S.sp('prog', 2, {damping: 18, stiffness: 80})) * -50})`}>
          <AmpHead x={640} y={498} sx={Math.max(0.04, Math.abs(cos))} back={back} label="src/main.rs" on={1}
            inside={<g><ellipse cx={120} cy={40} rx={230} ry={96} fill="#ffc873" opacity={0.34} /><Tx x={120} y={62} s={58} mono c="#ffe3ab" w={700}>add_two</Tx><rect x={-420} y={-82} width={840} height={264} rx={8} fill="url(#w-mesh)" opacity={0.5} /></g>} />
        </g>
      </g>
      {come > 0.001 ? <g>
        <Person x={px} y={py} s={0.94} c={C.green} hair="#4a3020" flip rh={[mix(116, 74, droop), mix(-280, -190, droop)]} rb={mix(1, -1, droop)} walk={come < 0.97 ? come * 9 : 0} />
        <Cable d={`M${gx + 60},${gy} C${gx + 110},${gy + 60 - 20 * droop} ${hx - 30},${hy + 130} ${mix(hx, px - 66, droop)},${mix(hy, py - 180, droop)} S${px + 170},${py - 60} ${px + 210},${py - 8} S${px + 320},${py - 2} ${px + 420},${py - 4}`} len={1100} c="#3f4653" w={11} />
        <Plug x={gx - 40} y={gy} r={mix(90, 62, droop)} c={C.green} s={0.9} />
      </g> : null}
    </Svg>
    <Lab x={1600} y={300} s={30} c={C.green} o={come > 0.8 ? (come - 0.8) * 5 : 0}>an integration test</Lab>
    {t >= 180 ? <Lab x={440} y={480} w={400} center s={44} c={'#d9c79a'} o={S.ease('none', 12, 26)}>no sockets</Lab> : null}
    <CompilerMessage x={100} y={776} w={1020} s={24} at="none" d={30} text={E0432} stagger={2}><Illus x={766} y={60} t="output trimmed" /></CompilerMessage>
    {S.on('lib') ? <div style={{position: 'absolute', left: 1180, top: 800, fontFamily: FONT, fontSize: 36, fontWeight: 700, lineHeight: 1.7, whiteSpace: 'nowrap'}}>
      <div style={{opacity: S.ease('lib', 12)}}><span style={{color: C.teal}}>a library</span> offers functions to others</div>
      <div style={{opacity: S.ease('run', 12)}}><span style={{color: C.gold}}>a program</span> is only run</div>
    </div> : null}
  </>);
};

// ------------------------------------------------------------------ S0802 Keep main thin
export const S0802: React.FC = () => {
  const S = useS();
  const RX = 1040, RY = 226, RW = 800, RH = 440;
  const out = S.on('put') ? interpolate(S.f, [S.at('put', 24), S.at('put', 76)], [0, 1], {...CL, easing: (x: number) => x * x * (3 - 2 * x)}) : 0;
  const thin = S.on('few') ? S.sp('few', 4, {damping: 18, stiffness: 70}) : 0;
  const plug = S.on('reach') ? S.sp('reach', 6, {damping: 16, stiffness: 80}) : 0;
  const unitX = mix(160, RX + 60, out), unitY = mix(400, RY + 104, out);
  const PX = 90, PY = 236, PW = 860, PH = 128;
  const sh = S.lin('few', 34, 40);
  const sock = RX + 168;
  return (<>
    <H at="put">Keep <span style={{fontFamily: MONOF}}>main</span> thin</H>
    <Svg>
      <Defs />
      {/* the equipment rack, seen from behind */}
      <g opacity={S.ease('put', 12)}>
        <rect x={RX + 12} y={RY + 18} width={RW} height={RH} rx={14} fill="#000" opacity={0.45} />
        <rect x={RX} y={RY} width={RW} height={RH} rx={14} fill="url(#w-case)" stroke="#4c5361" strokeWidth={3} /><rect x={RX + 48} y={RY + 76} width={RW - 96} height={RH - 100} fill="#0b0d11" />
        {[RX + 14, RX + RW - 42].map(x => <g key={x}><rect x={x} y={RY + 70} width={28} height={RH - 88} fill="url(#w-pole)" />{Array.from({length: 11}, (_, i) => <rect key={i} x={x + 8} y={RY + 84 + i * 31} width={12} height={12} rx={2} fill="#14161b" />)}</g>)}
        <rect x={RX + RW / 2 - 150} y={RY + 14} width={300} height={46} rx={6} fill="#101216" stroke={C.teal} strokeWidth={2} /><Tx x={RX + RW / 2} y={RY + 47} s={30} mono c={C.teal}>src/lib.rs</Tx>
        {/* the row of sockets */}
        <rect x={RX + 52} y={RY + 262} width={RW - 104} height={142} rx={6} fill="url(#w-plate)" stroke="#4c5361" strokeWidth={2} />
        {[0, 1, 2, 3, 4].map(i => <Socket key={i} x={sock + i * 116} y={RY + 350} r={33} lit={i === 0 ? Math.max(0, out - 0.9) * 10 : 0} c={C.green} />)}
        <g opacity={interpolate(out, [0.9, 1], [0, 1], CL)}><Tx x={sock} y={RY + 296} s={24} mono c={C.green}>add_two</Tx></g>
      </g>
    </Svg>
    {/* the head, then what is left of it */}
    <Svg>
      {thin < 0.6 ? <g opacity={S.ease('put', 12) * (1 - thin / 0.6)}>
        <g transform={`translate(520,${mix(470, 300, thin)}) scale(1,${mix(1, 0.3, thin)})`}><AmpHead x={0} y={0} s={0.86} label="src/main.rs" inside={<g><ellipse cx={120} cy={40} rx={230} ry={96} fill="#ffc873" opacity={0.34 * (1 - out)} /><rect x={-420} y={-82} width={840} height={264} rx={8} fill="#0b0d11" opacity={0.85 * Math.min(1, out * 4)} /></g>} /></g>
      </g> : null}
      {/* the drawer with the logic in it */}
      <g opacity={S.ease('put', 10, 8)} transform={`translate(${unitX},${unitY - 60 * Math.sin(out * Math.PI)})`}>
        <rect x={0} y={0} width={RW - 120} height={130} rx={6} fill="url(#w-steel)" /><rect x={12} y={12} width={RW - 144} height={106} rx={5} fill="url(#w-plate)" />
        <rect x={36} y={34} width={240} height={62} rx={6} fill="#101216" stroke="#ffc873" strokeWidth={3} /><Tx x={156} y={76} s={36} mono c="#ffe3ab">add_two</Tx>
        {Array.from({length: 9}, (_, i) => <rect key={i} x={330 + i * 34} y={34} width={18} height={62} rx={9} fill="#14161b" />)}
      </g>
    </Svg>
    {thin > 0.35 ? <div style={{opacity: Math.min(1, (thin - 0.35) * 2.5)}}>
      <Fx x={PX - 10} y={PY - 10} w={PW + 20} h={PH + 20} effects={sh > 0 && sh < 1 ? [shine({progress: sh, angle: 24, haloSigma: 110, coreSigma: 34, haloIntensity: 0.22, coreIntensity: 0.34})] : []}>
        <div style={{position: 'absolute', left: 10, top: 10, width: PW, height: PH, borderRadius: 12, background: 'linear-gradient(180deg,#8b93a3,#5c6372 50%,#434956)', boxShadow: 'inset 0 2px 0 rgba(255,255,255,0.35), inset 0 -3px 0 rgba(0,0,0,0.3)'}}>
          {[[16, 16], [PW - 30, 16], [16, PH - 30], [PW - 30, PH - 30]].map(([a, b]) => <div key={`${a}${b}`} style={{position: 'absolute', left: a, top: b, width: 14, height: 14, borderRadius: 7, background: '#20242c'}} />)}
          <div style={{position: 'absolute', left: 48, top: 24, height: 80, width: 620, borderRadius: 8, background: '#14161b', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONOF, fontSize: 34, fontWeight: 700, whiteSpace: 'pre'}}><span>{paintRust(THIN_PRINT.trim())}</span></div>
          <div style={{position: 'absolute', left: 712, top: 26, width: 76, height: 76, borderRadius: 10, background: '#14161b'}}><div style={{position: 'absolute', left: 10, top: 10, width: 56, height: 28, borderRadius: 5, background: 'linear-gradient(180deg,#e0574f,#a5342f)'}} /><div style={{position: 'absolute', left: 10, top: 38, width: 56, height: 28, borderRadius: 5, background: '#3a404d'}} /></div>
        </div>
      </Fx>
    </div> : null}
    <RustCard x={90} y={420} w={860} s={28} at="few" d={18} title="src/main.rs" code={THIN_MAIN} />
    <TerminalCard x={90} y={756} w={860} s={30} at="works" cmd="cargo run -q" lines={[{t: THIN_OUT, c: C.gold}]} />
    <Lab x={94} y={956} s={32} c={C.text} o={S.ease('own', 12)}>no tests of its own needed</Lab>
    <RustCard x={1040} y={766} w={800} s={28} at="put" d={50} title="src/lib.rs" code={THIN_LIB} />
    {/* the test plugs in from below */}
    <Svg>
      {plug > 0 ? <g>
        <Plug x={sock} y={RY + 350 + (1 - plug) * 150} r={180} c={C.green} s={0.86} />
        <path d={`M${sock},${RY + 444 + (1 - plug) * 150} C${sock},${RY + 500} ${sock + 60},${RY + 496} ${sock + 130},${RY + 496}`} fill="none" stroke="#3f4653" strokeWidth={12} strokeLinecap="round" />
      </g> : null}
    </Svg>
    {S.on('reach') ? <div style={{position: 'absolute', left: sock + 130, top: RY + 464, width: 400, height: 60, boxSizing: 'border-box', borderRadius: 10, background: '#1b1e25', border: `2px solid ${rgba(C.green, 0.7)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONOF, fontSize: 25, fontWeight: 700, opacity: S.ease('reach', 12)}}>tests/integration_test.rs</div> : null}
    <Verdict x={sock + 530} y={RY + 494} v="ok" at="reach" d={30} s={0.95} />
  </>);
};

// ------------------------------------------------------------------ S0901 Inside and outside
export const S0901: React.FC = () => {
  const S = useS();
  const go = S.lin('quick', 14, -12);
  const turn = S.on('quick') ? interpolate(S.f, [S.at('quick', 10), S.at('quick', 58)], [0, 180], {...CL, easing: (x: number) => x * x * (3 - 2 * x)}) : 0;
  const items: [string, string, React.ReactNode][] = [
    ['names', 'names pick', <Cmd key={0} x={0} y={0} s={32} t="cargo test add" />],
    ['dash', '-- changes how', <Cmd key={1} x={0} y={0} s={32} t={<>cargo test <b style={{color: C.gold}}>--</b> --test-threads=1</>} />],
    ['unit', 'unit tests inside', <div key={2} style={{position: 'absolute', top: 8, fontFamily: FONT, fontSize: 38, fontWeight: 700, whiteSpace: 'nowrap'}}><span style={{fontFamily: MONOF, color: C.teal}}>src/lib.rs</span>: each piece</div>],
    ['integ', 'integration tests outside', <div key={3} style={{position: 'absolute', top: 8, fontFamily: FONT, fontSize: 38, fontWeight: 700, whiteSpace: 'nowrap'}}><span style={{fontFamily: MONOF, color: C.gold}}>tests/</span>: the whole</div>],
  ];
  return (<>
    {go < 1 ? <>
      <StageFloor lx={34} ly={48} />
      <Svg>
        <Defs />
        <Sheet x={120} y={216} w={780} h={740} r={-1.6} head="SET LIST">
          {items.map(([k, t], i) => {
            const y = 200 + i * 106, p = S.lin(k, 10, 10);
            return <g key={k}>
              <Write id={`cl${i}`} x={130} y={y} w={610} s={62} p={S.lin(0, 12, 4 + i * 5)}>{t}</Write>
              {p > 0 ? <path d={`M62,${y - 22} L80,${y - 2} L112,${y - 48}`} fill="none" stroke="#1f9e63" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="90 90" strokeDashoffset={90 * (1 - p)} /> : null}
            </g>;
          })}
          <path d="M60,560 C260,552 520,568 720,556" stroke="#8b8272" strokeWidth={4} fill="none" opacity={S.ease('types', 10)} />
          <Write id="cl5" x={70} y={622} w={660} s={46} p={S.lin('types', 20)} c="#6a6353">types: rule out a lot of mistakes</Write>
          <Write id="cl6" x={70} y={682} w={660} s={46} p={S.lin('only', 20, 10)} c="#b0413e">tests: check what you meant</Write>
        </Sheet>
      </Svg>
      {items.map(([k, , el], i) => S.on(k) ? <div key={k} style={{position: 'absolute', left: 990, top: 336 + i * 106, opacity: S.ease(k, 12, 4), transform: `translateX(${(1 - S.sp(k, 4)) * 60}px)`}}>{el}</div> : null)}
    </> : null}
    {go > 0 ? <div style={{position: 'absolute', inset: 0, opacity: go}}>
      <Street />
      <SandwichBoard x={980} y={965} w={940} h={720} open={1} turn={turn}
        front={<div style={{...paint, position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: 138, lineHeight: 1.04, letterSpacing: -2}}><div>Which Tests,</div><div style={{color: C.gold}}>and Where</div></div>}
        sub={<span style={{...paint, fontSize: 44, fontWeight: 700}}>running and organising tests in Rust</span>}
        back={<div style={{...paint, position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontSize: 98, lineHeight: 1.18, letterSpacing: -1, textAlign: 'center'}}><div>Check each piece.</div><div style={{color: C.gold}}>Then check<br />the whole.</div></div>}
        backSub={<span style={{...paint, fontSize: 40, fontWeight: 700}}>inside, then outside</span>} />
    </div> : null}
  </>);
};
