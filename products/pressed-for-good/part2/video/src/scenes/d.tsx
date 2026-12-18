// "Outside code".
import React from 'react';
import {speckle} from '@remotion/effects/speckle';
import {burlap} from '@remotion/effects/burlap';
import {hue} from '@remotion/effects/hue';
import {C, H, Svg, Ring, useS, rgba, interpolate, CL} from '../kit';
import {RustCard, TerminalCard, CompilerMessage} from '../rustkit';
import {Fx, Illus, Lab, Question, useGapDim, useAfterGap} from '../motifs';
import {TomlCard} from '../tomlcard';
import {Bench, Cup, OrderBook, Sack, Scoop, Shelf, Spike, Tag, lerp, smooth, clamp01, mono, mix, FLOUR, PAPER, INK, WOOD2, WOOD3, BRASS, SACK, SKIN} from '../world';
import {WallBg} from './b';
import {ADD_ONE_RAND, COMPILING_RAND, LOCK_RAND, LOCK_RAND9, USE_RAND, E0432, ADDER_DEP, ADDER_RAND, ADDER_RAND9} from '../code';

/** The back door, open by `open` (0..1). */
const BackDoor: React.FC<{x: number; y: number; open: number}> = ({x, y, open}) => (
  <g>
    <rect x={x} y={y} width={180} height={440} fill="#120e0c" />
    <rect x={x} y={y} width={180} height={440} fill="#9fb7cc" opacity={0.18 * open} />
    <g transform={`translate(${x},0) scale(${Math.cos(smooth(open) * Math.PI * 0.55)},1) translate(${-x},0)`}>
      <rect x={x} y={y} width={180} height={440} fill="#5c3a22" stroke={WOOD3} strokeWidth={8} />
      {[0, 1, 2, 3].map(i => <line key={i} x1={x + 36 * (i + 1)} x2={x + 36 * (i + 1)} y1={y + 8} y2={y + 432} stroke={WOOD3} strokeWidth={3} />)}
      <circle cx={x + 156} cy={y + 230} r={8} fill={BRASS} />
    </g>
  </g>
);

// ------------------------------------------------------------------ S0401 One lock file
export const S0401: React.FC = () => {
  const S = useS();
  const door = interpolate(S.f, [S.at('down'), S.at('down', 14), S.at('down', 60), S.at('down', 74)], [0, 1, 1, 0], CL);
  const carry = smooth(S.lin('down', 40, 10));
  const sx = lerp(1830, 1380, carry), sy = 420 - Math.sin(carry * Math.PI) * 50;
  const book = S.ease('book', 20);
  const BX = 760, BY = 600, BW = 900, bs = 30;
  const rowY = (i: number) => BY + 90 + (i + 1) * bs * 1.55 - 9;
  const VX = BX + BW / 2 + 60 + 5 * bs * 0.6, VY = rowY(2);
  const sten = interpolate(S.f, [S.at('got'), S.at('got', 10), S.at('got', 40), S.at('got', 52)], [0, 1, 1, 0], CL);
  const dust = clamp01((S.f - S.at('got', 12)) / 26);
  const flour = S.on('got', 38) ? 1 : 0;
  const ink = S.lin('says', 20);
  return (<>
    <Svg>
      <WallBg floor={1000} light={0.7} />
      <BackDoor x={1690} y={240} open={door} />
      <Shelf x={1120} y={420} w={500} />
      {S.on('down', 10) ? <Sack x={sx} y={sy} s={0.78} label="rand" ls={46} /> : null}
      {/* the order book, open on the table */}
      <g opacity={book} transform={`translate(0,${(1 - book) * 40})`}>
        <OrderBook x={BX} y={BY} w={BW} h={370} s={bs} rowX={60} rows={[{t: 'add_one 0.1.0'}, {t: 'adder   0.1.0'}, {t: 'rand', ink: S.ease('book', 14, 10)}]} />
        {/* the slip that asked for 0.8.5, on the left page */}
        <g transform={`translate(${BX + 90},${BY + 250}) rotate(-4)`}>
          <rect x={0} y={0} width={290} height={64} fill={PAPER} stroke="#b9ab88" strokeWidth={2} />
          <text x={20} y={42} fontFamily={mono} fontSize={28} fontWeight={700} fill={INK}>rand = "0.8.5"</text>
        </g>
      </g>
    </Svg>
    {/* flour through the stencil, speckled; then the ink */}
    {flour ? <Fx x={VX - 10} y={VY - 34} w={130} h={48} effects={[speckle({density: 0.22 * (1 - ink), size: 5, randomness: 1})]}>
      <div style={{position: 'absolute', left: 10, top: 0, fontFamily: mono, fontSize: bs, fontWeight: 700, lineHeight: '44px', color: '#d8cdb2', opacity: 1 - ink}}>0.8.8</div>
    </Fx> : null}
    {ink > 0 ? <div style={{position: 'absolute', left: VX, top: VY - 34, fontFamily: mono, fontSize: bs, fontWeight: 700, lineHeight: '44px', color: '#1f2a44', clipPath: `inset(0 ${100 - 100 * ink}% 0 0)`}}>0.8.8</div> : null}
    <Svg>
      {sten > 0 ? <g opacity={sten} transform={`translate(0,${(1 - clamp01((S.f - S.at('got')) / 10)) * -60 - 16 * clamp01((S.f - S.at('got', 40)) / 12)})`}>
        <rect x={VX - 8} y={VY - 36} width={124} height={48} rx={4} fill="#b78a4a" opacity={0.92} />
        <text x={VX} y={VY} fontFamily={mono} fontSize={bs} fontWeight={700} fill="#2a1d10">0.8.8</text>
      </g> : null}
      {dust > 0 && dust < 1 ? Array.from({length: 26}, (_, i) => {
        const x0 = VX - 20 + 140 * ((i * 37) % 26) / 26, y0 = VY - 140 + ((i * 13) % 7) * 6;
        return <circle key={i} cx={x0 + Math.sin(i + dust * 4) * 6} cy={y0 + dust * 120} r={2.5} fill={FLOUR} opacity={0.85 * (1 - dust)} />;
      }) : null}
    </Svg>
    <TomlCard x={100} y={200} s={28} at="add" title="add_one/Cargo.toml" code={ADD_ONE_RAND} hl={[{line: 1, at: 'asked'}]} />
    <TerminalCard x={100} y={410} s={24} at="add" d={16} cmd="cargo build" cmdAt="add" title="/projects  (the top folder)" lines={[{t: COMPILING_RAND, at: 'down'}]} />
    {S.on('down') ? <Illus x={100} y={590} t="output trimmed; versions: yours will differ" o={S.ease('down', 12)} /> : null}
    <TomlCard x={100} y={660} s={26} at="says" d={6} title="Cargo.lock" code={LOCK_RAND} hl={[{line: 2, at: 'says', d: 14}]} />
    {S.on('or') ? <Lab x={BX + 300} y={BY - 52} s={28} c={C.text} o={S.ease('or', 12)}>"0.8.5" means 0.8.5 or newer, if compatible</Lab> : null}
    {S.on('book') ? <Lab x={1200} y={BY - 112} s={26} c={C.dim} o={S.ease('book', 12, 10) * (1 - S.lin('or', 10))}>one lock file, at the top</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0402 It's right there (pause)
/** The common shelf, close up, from one side; covered draws the cloth over the sack. */
const ShelfView: React.FC<{side: 'add_one' | 'adder'; f: number; reach?: number}> = ({side, reach = 0}) => (
  <g>
    <WallBg floor={1000} light={0.8} />
    <Shelf x={980} y={560} w={640} />
    <Sack x={1300} y={560} s={1.05} label="rand" ls={50} />
    <Bench x={1300} y={1000} w={760} name={side} ns={40} />
    {side === 'adder' ? <g>
      {/* an arm reaching up from the bench, stopping short */}
      <path d={`M${1760},${1000} Q${1700 - 120 * reach},${820 - 160 * reach} ${lerp(1700, 1500, reach)},${lerp(800, 600, reach)}`} stroke="#4a5a6e" strokeWidth={46} fill="none" strokeLinecap="round" />
      <circle cx={lerp(1700, 1500, reach)} cy={lerp(800, 600, reach)} r={26} fill={SKIN} />
    </g> : null}
  </g>
);
export const S0402: React.FC = () => {
  const S = useS();
  const dim = useGapDim(0.12);
  const after = S.ease('no', 14, 14);
  const sw = S.lin('no', 26);
  const a = sw < 0.5 ? Math.cos(sw * Math.PI) : -Math.cos(sw * Math.PI); // 1 -> 0 -> 1
  const side = sw < 0.5 ? 'add_one' : 'adder';
  const cloth = smooth(S.lin('no', 20, 24));
  const reach = smooth(S.lin('no', 26, 34));
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: dim}}>
      <div style={{position: 'absolute', inset: 0, transformOrigin: '1300px 600px', transform: `scaleX(${Math.max(0.02, a)}) translateX(${(1 - a) * (side === 'add_one' ? -80 : 80)}px)`}}>
        <Svg><ShelfView side={side as any} f={S.f} reach={reach} /></Svg>
        {side === 'adder' && cloth > 0 ? <>
          <Fx x={1150} y={300 - 30 * (1 - cloth)} w={300} h={290} effects={[burlap({amount: 0.75, size: 6, roughness: 0.7, seed: 3, color: '#3b2a16'})]}>
            <svg width={300} height={290}><path d="M150,8 C200,8 250,40 268,120 C282,190 296,250 290,282 L10,282 C4,250 18,190 32,120 C50,40 100,8 150,8 Z" fill="#a98f62" /></svg>
          </Fx>
          <Svg><Tag x={1300} y={520 - 30 * (1 - cloth)} t="for add_one" s={26} rot={-3} o={cloth} /></Svg>
        </> : null}
      </div>
      {S.on('so') ? <Lab x={1000} y={196} w={600} center s={28} c={C.dim} o={S.ease('so', 12) * (1 - S.lin('no', 10))}>seen from add_one's bench</Lab> : null}
      {S.on('no', 26) ? <Lab x={1000} y={196} w={600} center s={28} c={C.gold} o={S.ease('no', 12, 26)}>the same shelf, from adder's side</Lab> : null}
    </div>
    <RustCard x={100} y={220} w={360} s={32} at="over" title="adder/src/main.rs" code={USE_RAND} hl={[{line: 0, at: 'no', d: 30, color: C.red}]} />
    {after > 0 ? <>
      <div style={{opacity: after}}>
        <TomlCard x={100} y={420} s={26} at={0} title="adder/Cargo.toml" code={ADDER_DEP} />
        <CompilerMessage text={E0432} x={100} y={720} s={24} at={0} stagger={0} />
      </div>
      <Lab x={100} y={624} s={26} c={C.red} o={after}>no rand in adder's list</Lab>
      <Illus x={560} y={952} t="output trimmed" o={after} />
    </> : null}
    {S.on('shared') ? <Lab x={100} y={160 + 0} s={30} c={C.text} o={S.ease('shared', 12)} style={{top: 168}}>A shared folder isn't a shared list.</Lab> : null}
    <Question at="q" x={100} y={740} w={800}>It's downloaded, compiled, and in the lock file. Does <span style={{fontFamily: mono, color: C.violet}}>use rand;</span> in <span style={{fontFamily: mono, color: C.blue}}>adder</span> compile?</Question>
    <Ring x={1760} y={330} />
  </>);
};

// ------------------------------------------------------------------ S0403 Declared twice, there once
export const S0403: React.FC = () => {
  const S = useS();
  const FL = 1000, AX = 560, OX = 1360;
  const slip2 = S.lin('fix', 26, 30);
  const clothOff = smooth(S.lin('fix', 24, 50));
  const finger = smooth(S.lin('still', 40, 6));
  const tick = S.lin('still', 14, 48);
  const sc = smooth(S.lin('use', 50, 4));
  const BX = 760, BY = 200, bs = 30;
  const rowY = (i: number) => BY + 90 + (i + 1) * bs * 1.55 - 9;
  const fy = lerp(rowY(0), rowY(2), finger);
  const cupFill = smooth(S.lin('use', 14, 50));
  const scx = lerp(OX - 80, AX + 130, sc), scy = FL - 280 - Math.sin(sc * Math.PI) * 30;
  return (<>
    <TomlCard x={100} y={200} s={26} at="fix" title="adder/Cargo.toml" code={ADDER_RAND} lineAt={[undefined, undefined, 'fix']} hl={[{line: 2, at: 'fix', d: 10}]} />
    <TomlCard x={100} y={428} s={26} at="two" title="add_one/Cargo.toml" code={ADD_ONE_RAND} hl={[{line: 1, at: 'two', d: 6}]} />
    <Svg>
      <OrderBook x={BX} y={BY} w={1000} h={350} s={bs} rowX={60} rows={[{t: 'add_one 0.1.0'}, {t: 'adder   0.1.0'}, {t: 'rand    0.8.8', tick}]} />
      {S.on('still') && finger < 1 || (S.on('still') && tick < 1) ? <g transform={`translate(${BX + 500 + 330},${fy - 14})`}>
        <rect x={0} y={-12} width={70} height={24} rx={12} fill={SKIN} />
        <rect x={60} y={-18} width={120} height={36} rx={14} fill="#4a5a6e" />
      </g> : null}
      <Bench x={AX} y={FL} w={460} name="adder" />
      <Bench x={OX} y={FL} w={460} name="add_one" />
      <Spike x={AX - 60} y={FL - 240} ss={22} slips={[{t: 'rand = "0.8.5"', p: slip2}]} />
      <Spike x={OX - 60} y={FL - 240} ss={22} slips={[{t: 'rand = "0.8.5"', p: 1}]} />
      <Sack x={960} y={FL} s={0.8} label="rand" />
      {clothOff < 1 ? <path d={`M${960 + 300 * clothOff},${FL - 236} C${1010 + 300 * clothOff},${FL - 236} ${1050 + 300 * clothOff},${FL - 200} ${1066 + 300 * clothOff},${FL - 130} L${1076 + 300 * clothOff},${FL - 4} L${844 + 300 * clothOff},${FL - 4} L${854 + 300 * clothOff},${FL - 130} C${870 + 300 * clothOff},${FL - 200} ${910 + 300 * clothOff},${FL - 236} ${960 + 300 * clothOff},${FL - 236} Z`} fill="#a98f62" opacity={1 - clothOff} /> : null}
      <Cup x={AX + 130} y={FL - 240} n={1} s={0.75} />
      {cupFill > 0 ? <ellipse cx={AX + 130} cy={FL - 240 - 90 * 0.75} rx={52 * 0.75 * (0.6 + 0.4 * cupFill)} ry={9} fill={FLOUR} /> : null}
      {S.on('use') && sc < 1 ? <Scoop x={scx} y={scy} s={0.8} rot={lerp(0, 40, smooth((sc - 0.8) / 0.2))} fill={1 - smooth((sc - 0.85) / 0.15)} /> : null}
    </Svg>
    {S.on('still') ? <Lab x={100} y={608} s={28} c={C.gold} o={S.ease('still', 12)}>1 Cargo.lock, 1 rand</Lab> : null}
    {S.on('still') ? <Lab x={100} y={648} s={22} c={C.dim} o={S.ease('still', 12, 10)}>one download, one copy compiled</Lab> : null}
    {S.on('same') ? <Lab x={BX} y={BY + 370} w={1000} center s={26} c={C.text} o={S.ease('same', 12)}>found the line already there: only a tick</Lab> : null}
    {S.on('use', 50) ? <Lab x={AX - 120} y={FL - 400} w={500} center s={26} c={C.green} o={S.ease('use', 12, 50)}>same version: it fits exactly</Lab> : null}
  </>);
};

// ------------------------------------------------------------------ S0404 When they can't agree
export const S0404: React.FC = () => {
  const S = useS();
  const deg = 190 * smooth(S.lin('arent', 60));
  const second = S.ease('both', 16);
  const tie = smooth(S.lin('lock', 24, 10));
  return (<>
    <TomlCard x={100} y={200} s={26} at="what" title="add_one/Cargo.toml" code={ADD_ONE_RAND} hl={[{line: 1, at: 'what', d: 10}]} />
    <TomlCard x={100} y={420} s={26} at="what" d={20} title="adder/Cargo.toml" code={ADDER_RAND9} hl={[{line: 2, at: 'what', d: 30, color: '#9fb7d8'}]} />
    <Svg>
      <Shelf x={900} y={560} w={900} />
      <Sack x={1130} y={560} s={0.9} label="rand" ls={46} />
      {tie > 0 ? <>
        <Tag x={1130} y={lerp(300, 420, tie)} t='"0.8.5"' s={24} rot={-4} o={tie} />
      </> : null}
    </Svg>
    <Fx x={1400} y={300} w={260} h={276} effects={[hue({degrees: deg})]}>
      <svg width={260} height={276} viewBox="1400 300 260 276"><Sack x={1530} y={560} s={0.9} label="rand" ls={46} /></svg>
    </Fx>
    <Svg>{tie > 0 ? <Tag x={1530} y={lerp(300, 420, tie)} t='"0.9"' s={24} rot={4} o={tie} /> : null}</Svg>
    {S.on('arent') ? <Lab x={1300} y={600} w={460} center s={26} c={C.dim} o={S.ease('arent', 12, 30)}>same name, different stuff</Lab> : null}
    <Svg>
      <g opacity={S.ease('both', 16)}>
        <OrderBook x={860} y={660} w={1000} h={300} s={28} rowX={60} rows={[{t: 'rand    0.8.8'}, {t: 'rand    0.9.5', o: second, c: '#2f4f8a'}]} />
      </g>
    </Svg>
    {S.on('both') ? <Illus x={100} y={660} t="for example; yours will differ" o={S.ease('both', 12)} /> : null}
    {S.on('builds') ? <Lab x={100} y={720} s={30} c={C.green} o={S.ease('builds', 12)}>✓ it still builds</Lab> : null}
    {S.on('few') ? <Lab x={100} y={780} w={700} s={26} c={C.text} o={S.ease('few', 12)}>as few versions as it can; never two different ones pretending to be one</Lab> : null}
  </>);
};
