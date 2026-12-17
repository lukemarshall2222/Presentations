// Scenes for section 2: Three kinds of tests (S2-1, S2-2)
import React from 'react';
import {C, MONO, rgba, useS} from '../kit';
import {Illus} from '../fx';
import {Lb, Tx, Board, Layer, CapLamp, PanelFace, GuardedSwitch, Placard, Draw, Tick, lerp, clamp01, mix, bump, txt, CAUTION, CAPOFF, PANEL} from '../motifs';

const SLOTS = ['power-on self-test', 'unit tests', 'bring-up tests'];
/** The three slots along the top; lit[i] 0..1. */
const Slots: React.FC<{show: number; lit: number[]; dim?: number}> = ({show, lit, dim = 0}) => (
  <g opacity={show * (1 - 0.5 * dim)}>
    {SLOTS.map((t, i) => {
      const x = 130 + i * 570, L = clamp01(lit[i]);
      return (
        <g key={t}>
          <rect x={x} y={130} width={520} height={76} rx={16} fill={mix('#1d2129', rgba(C.blue, 0.22), L)} stroke={mix(C.line, C.blue, L)} strokeWidth={3} />
          <Tx x={x + 260} y={180} s={32} c={mix(C.dim, C.text, L)} w={800}>{t}</Tx>
        </g>
      );
    })}
  </g>
);
const Hourglass: React.FC<{x: number; y: number; p: number}> = ({x, y, p}) => (
  <g transform={`translate(${x},${y})`}>
    <path d="M-26,-40 L26,-40 L4,0 L26,40 L-26,40 L-4,0 Z" fill="none" stroke={C.gold} strokeWidth={4} strokeLinejoin="round" />
    <path d={`M${-22 + 18 * p},${-36 + 32 * p} L${22 - 18 * p},${-36 + 32 * p} L2,-2 L-2,-2 Z`} fill={rgba(C.gold, 0.7)} />
    <path d={`M-22,36 L22,36 L${10 - 10 * (1 - p)},${36 - 30 * p} L${-10 + 10 * (1 - p)},${36 - 30 * p} Z`} fill={rgba(C.gold, 0.7)} opacity={p > 0.02 ? 1 : 0} />
  </g>
);

// S2-1: the press-to-test lamp panel at every boot; the boot bar; the printer's slip
export const F04: React.FC = () => {
  const S = useS();
  const BX = 656, BY = 520, BS = 0.8;
  const boot = S.on('12.40s');
  const lampTest = S.on('12.40s') && !S.on('12.40s', 16) ? 1 : 0;
  const greens = [S.on('14.56s'), S.on('14.56s', 10), S.on('14.56s', 20)];
  const extra = [S.ease('17.28s', 10), S.ease('17.28s', 10, 14)];
  const quick = S.ease('22.88s', 14);
  const readyX = 860 + 200 * (S.ease('18.40s', 12) + S.ease('18.40s', 12, 14)) * (1 - quick);
  const bar = S.ease('s2', 16);
  const slip = S.ease('26.80s', 30);
  const keep = S.ease('31.12s', 18);
  const flipP = S.ease('12.40s', 6);
  const swX = BX + 600 * BS, swY = BY + 56 * BS;
  return (
    <>
      <Layer>
        <Slots show={S.ease('6.52s', 14)} lit={[S.ease('8.64s', 10), 0, 0]} />
        {/* fault panel above the board */}
        <g opacity={S.ease('8.64s', 14)}>
          <PanelFace x={626} y={240} w={668} h={236} />
          {['flash answers', 'sensor present', 'version'].map((t, i) => (
            <CapLamp key={t} x={646 + i * 216} y={262} w={196} h={86} c={greens[i] ? C.green : lampTest ? CAUTION : null} lit={greens[i] ? S.ease('14.56s', 8, i * 10) : lampTest} label={greens[i] ? t : undefined} s={24} />
          ))}
          {[0, 1].map(i => extra[i] > 0 ? (
            <g key={i} opacity={extra[i]}>
              <CapLamp x={646 + i * 216} y={368} w={196} h={86} c={C.green} lit={1 - quick} label="…" s={28} />
            </g>
          ) : null)}
        </g>
        {/* the board, with a power switch */}
        <g opacity={S.ease('2.88s', 14)}>
          <Board x={BX} y={BY} s={BS} labels={false} code={1} power={boot ? C.green : null} />
          <rect x={swX - 22} y={swY - 16} width={44} height={32} rx={8} fill={CAPOFF} stroke={C.slate} strokeWidth={3} />
          <line x1={swX} y1={swY} x2={swX + lerp(-16, 16, flipP)} y2={swY - 22} stroke={C.text} strokeWidth={6} strokeLinecap="round" />
          {S.on('31.84s') ? <circle cx={swX} cy={swY} r={34 + 8 * bump(S.lin('31.84s', 20))} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="6 6" opacity={S.ease('31.84s', 8)} /> : null}
        </g>
        {/* boot bar */}
        <g opacity={bar}>
          <rect x={300} y={912} width={Math.max(0, (readyX - 300) * bar)} height={28} rx={14} fill={rgba(C.gold, 0.8)} />
          <Tx x={300} y={980} s={26} c={C.dim} a="start" w={700}>power on</Tx>
          <Tx x={readyX} y={980} s={26} c={C.gold} a="end" w={700}>ready</Tx>
          {S.on('19.84s') ? <g opacity={S.ease('19.84s', 10)}><Hourglass x={readyX + 70} y={926} p={S.lin('20.32s', 70)} /></g> : null}
        </g>
        {/* the printer and its slip */}
        {S.on('26.80s') ? (
          <g opacity={S.ease('26.80s', 10)}>
            <rect x={1400} y={250} width={300} height={110} rx={14} fill={rgba(C.slate, 0.16)} stroke={C.slate} strokeWidth={3} />
            <rect x={1430} y={330} width={240} height={10} rx={5} fill="#0b0d12" />
            <Tx x={1550} y={300} s={24} c={C.slate} w={800}>printer</Tx>
            <g transform={`translate(0,${keep * 300})`}>
              <rect x={1440} y={340} width={220} height={190 * slip} fill="#efe6cf" />
              {S.on('28.16s') ? <text x={1458} y={392} fill="#2a2a2a" fontFamily={MONO} fontWeight={700} fontSize={26} opacity={S.ease('28.16s', 6)}>sw 1.2.3</text> : null}
              {S.on('29.76s') ? <text x={1458} y={436} fill="#2a2a2a" fontFamily={MONO} fontWeight={700} fontSize={22} opacity={S.ease('29.76s', 6)}>sensor: type B</text> : null}
            </g>
            {keep > 0 ? (
              <g opacity={keep}>
                <rect x={1420} y={624} width={260} height={22} rx={6} fill={C.slate} />
                <Tx x={1550} y={880} s={30} c={C.text} w={800}>kept</Tx>
              </g>
            ) : null}
          </g>
        ) : null}
      </Layer>
      <Illus x={1300} y={490} at="14.56s" t="for example" />
      <Illus x={1712} y={256} at="28.16s" t="for example" />
      <Lb at="12.40s" x={100} y={290} s={30} c={C.text}>every boot:</Lb>
      <Lb at="12.40s" x={100} y={332} s={30} c={CAUTION}>a lamp test</Lb>
      {S.on('13.36s') ? <div style={{position: 'absolute', left: BX + 92 * BS + 4, top: BY + 236 * BS, padding: '2px 12px', borderRadius: 8, background: C.blue, ...txt(26, 800, C.bg), opacity: S.ease('13.36s', 8)}}>shipped</div> : null}
      <Lb at="14.56s" x={100} y={412} s={30} c={C.text} wrap w={460}>checks the hardware is in working order</Lb>
      <Lb at="22.88s" x={100} y={540} s={34} c={C.green}>quick</Lb>
      <Lb at="24.00s" x={100} y={590} s={34} c={C.green}>changes nothing</Lb>
      {S.on('24.00s') ? <div style={{position: 'absolute', left: BX + 528 * BS, top: BY + 262 * BS, padding: '2px 10px', borderRadius: 8, background: C.green, ...txt(24, 800, C.bg), opacity: S.ease('24.00s', 8)}}>read only</div> : null}
    </>
  );
};

/** A flat button icon. */
const Btn: React.FC<{x: number; y: number; press: number}> = ({x, y, press}) => (
  <g transform={`translate(${x},${y})`}>
    <rect x={-34} y={-10} width={68} height={30} rx={8} fill={PANEL} stroke={C.slate} strokeWidth={3} />
    <rect x={-24} y={-26 + 12 * press} width={48} height={22} rx={8} fill={mix(C.slate, C.text, press)} />
  </g>
);

// S2-2: a guarded switch that only a secret gesture opens; a temporary placard peeled off
export const F05: React.FC = () => {
  const S = useS();
  const top = 1 - S.ease('s4', 16);
  const shake = S.on('14.96s') && !S.on('14.96s', 16) ? Math.sin((S.f - S.at('14.96s')) * 1.8) * 6 : 0;
  const guard = S.ease('19.44s', 12);
  const flip = S.ease('24.24s', 8);
  const press = S.ease('17.36s', 8);
  const cross = S.ease('18.40s', 10);
  const ret = S.ease('21.84s', 28);
  const unitO = 1 - S.ease('s3', 12);
  const gestO = 1 - S.ease('s3', 12);
  const SWX = 830, SWY = 760;
  const ux = lerp(1640, 1320, ret), uy = lerp(620, 760, ret);
  const peel = S.ease('33.60s', 18);
  const copy = S.ease('32.32s', 22);
  const pBottom = S.ease('s4', 14);
  return (
    <>
      <Layer>
        <Slots show={1} lit={[0.25, S.ease('0.00s', 10), S.ease('25.76s', 10)]} />
        <g opacity={top}>
          {/* release tag and the dashed "every boot?" */}
          <g opacity={S.ease('1.84s', 10)}>
            <rect x={760} y={226} width={400} height={50} rx={12} fill={rgba(C.blue, 0.14)} stroke={C.blue} strokeWidth={2.5} />
            <Tx x={960} y={261} s={28} c={C.text} w={700}>before every release</Tx>
          </g>
          {S.on('4.16s') ? <g opacity={S.ease('4.16s', 10)}><line x1={790} y1={300} x2={1130} y2={300} stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" /><Tx x={960} y={338} s={28} c={C.dim} w={600}>at every boot?</Tx></g> : null}
          {/* three reasons */}
          <g opacity={1 - 0.6 * S.ease('s2', 12)}>
            {S.on('5.52s') ? <g opacity={S.ease('5.52s', 10)}><rect x={130} y={392} width={430 * S.ease('5.52s', 30)} height={26} rx={13} fill={rgba(C.gold, 0.85)} /><Tx x={130} y={460} s={28} c={C.text} a="start" w={700}>slow</Tx></g> : null}
            {S.on('6.72s') ? (() => {
              const a = lerp(60, -120, S.ease('7.88s', 6));
              return (
                <g opacity={S.ease('6.72s', 10)}>
                  <circle cx={1290} cy={410} r={44} fill={PANEL} stroke={C.slate} strokeWidth={4} />
                  <line x1={1290} y1={410} x2={1290 + Math.cos(a * Math.PI / 180) * 34} y2={410 + Math.sin(a * Math.PI / 180) * 34} stroke={C.text} strokeWidth={5} strokeLinecap="round" />
                  <Tx x={1352} y={402} s={26} c={C.dim} a="start" w={700}>factory</Tx>
                  <Tx x={1352} y={440} s={28} c={C.text} a="start" w={700}>reset</Tx>
                </g>
              );
            })() : null}
            {S.on('10.16s') ? (
              <g opacity={S.ease('10.16s', 10)}>
                <rect x={1580} y={366} width={180} height={100} rx={8} fill="#0b0d12" stroke={C.slate} strokeWidth={3} />
                {[0, 1, 2, 3, 4].map(i => <line key={'v' + i} x1={1600 + i * 35} y1={376} x2={1600 + i * 35} y2={456} stroke={C.text} strokeWidth={2} opacity={0.7} />)}
                {[0, 1, 2].map(i => <line key={'h' + i} x1={1590} y1={390 + i * 28} x2={1750} y2={390 + i * 28} stroke={C.text} strokeWidth={2} opacity={0.7} />)}
                <Tx x={1670} y={502} s={28} c={C.text} w={700}>test patterns</Tx>
              </g>
            ) : null}
          </g>
          {/* the board, the guarded switch */}
          <g opacity={S.ease('s2', 14)}>
            <Board x={100} y={560} s={0.75} labels={false} code={1} power={S.on('35.48s') ? C.green : C.slate} />
            <line x1={670} y1={SWY} x2={SWX - 70} y2={SWY} stroke={C.copper} strokeWidth={4} />
          </g>
          {S.on('13.60s') ? <g opacity={S.ease('13.60s', 12)}><GuardedSwitch x={SWX} y={SWY} guard={guard} flip={flip} shake={shake} label="run unit tests" /></g> : null}
          {/* the secret gesture */}
          <g opacity={gestO}>
            {S.on('17.36s') ? <g opacity={S.ease('17.36s', 6)}><Btn x={lerp(990, 1020, press)} y={700} press={press} /><Btn x={lerp(1150, 1120, press)} y={700} press={press} /></g> : null}
            {S.on('18.40s') ? (
              <g opacity={S.ease('18.40s', 6)}>
                {[1030, 1110].map((ex, i) => (
                  <g key={ex}>
                    <ellipse cx={ex} cy={800} rx={30} ry={20} fill={C.text} />
                    <circle cx={ex + (i === 0 ? 1 : -1) * 14 * cross} cy={800} r={10} fill={C.bg} />
                  </g>
                ))}
              </g>
            ) : null}
          </g>
          {/* a unit back from the field */}
          {S.on('21.84s') ? (
            <g opacity={S.ease('21.84s', 8) * unitO}>
              <rect x={1600} y={560} width={150} height={50} rx={12} fill={rgba(C.slate, 0.14)} stroke={C.dim} strokeWidth={2.5} />
              <Tx x={1675} y={594} s={28} c={C.dim} w={700}>field</Tx>
              <Draw d="M1640,640 C1560,760 1460,790 1400,770" p={ret} c={C.dim} w={3} dash="8 8" />
              <rect x={ux - 50} y={uy - 40} width={100} height={130} rx={14} fill={rgba(C.slate, 0.14)} stroke={C.slate} strokeWidth={3} />
              <g opacity={1 - flip}><Tx x={ux} y={uy + 40} s={48} c={C.red} w={800}>?</Tx></g>
              {[0, 1, 2].map(i => <Tick key={i} x={ux} y={uy - 10 + i * 38} s={0.8} p={S.ease('24.24s', 6, 4 + i * 5)} w={5} />)}
            </g>
          ) : null}
          {/* the placard, the drawer */}
          {S.on('28.24s') ? <Placard x={1110} y={660} peel={peel} o={S.ease('28.24s', 8)} /> : null}
          {S.on('32.32s') ? (
            <g opacity={S.ease('32.32s', 8)}>
              <rect x={1500} y={820} width={300} height={110} rx={10} fill={PANEL} stroke={C.slate} strokeWidth={3} />
              <rect x={1600} y={866} width={100} height={12} rx={6} fill={C.slate} />
              <Tx x={1650} y={970} s={28} c={C.text} w={700}>version control</Tx>
              <g transform={`translate(${lerp(1110, 1650, copy)},${lerp(660, 840, copy)}) scale(${lerp(1, 0.5, copy)})`} opacity={1 - S.ease('32.32s', 6, 20)}>
                <rect x={-120} y={-38} width={240} height={76} rx={4} fill="#efe6cf" opacity={0.85} />
              </g>
            </g>
          ) : null}
          {S.on('35.48s') ? <g opacity={S.ease('35.48s', 10)}><circle cx={100 + 700 * 0.75} cy={560 + 56 * 0.75} r={30} fill={rgba(C.green, 0.3)} /></g> : null}
        </g>
        {/* s4: what "unit test" means here */}
        {S.on('40.00s') ? (
          <g opacity={S.ease('40.00s', 12)}>
            <rect x={710} y={360} width={500} height={80} rx={14} fill={rgba(C.blue, 0.16)} stroke={C.blue} strokeWidth={3} />
            <Tx x={960} y={414} s={40} c={C.text} w={800}>unit test</Tx>
          </g>
        ) : null}
        {S.on('41.12s') ? [0, 1, 2].map(i => {
          const p = S.ease('41.12s', 16, i * 4);
          const x = lerp(960, [420, 960, 1500][i], p);
          const solid = i === 1 ? S.ease('44.32s', 10) : 0;
          return (
            <g key={i} opacity={p}>
              <line x1={960} y1={440} x2={x} y2={540} stroke={C.line} strokeWidth={3} />
              <rect x={x - 250} y={540} width={500} height={200} rx={16} fill={mix(rgba(C.slate, 0.08), rgba(C.blue, 0.2), solid)} stroke={mix(C.line, C.blue, solid)} strokeWidth={3} />
            </g>
          );
        }) : null}
      </Layer>
      {/* reading text */}
      {S.on('41.12s') ? (
        <>
          <div style={{position: 'absolute', left: 190, top: 610, width: 460, textAlign: 'center', ...txt(34, 700, C.dim), opacity: S.ease('41.12s', 12)}}>
            <span style={{position: 'relative'}}>every path{S.on('49.20s') ? <span style={{position: 'absolute', left: -6, top: '52%', height: 5, width: `${(100 + 6) * S.ease('49.20s', 10)}%`, background: C.red, borderRadius: 3}} /> : null}</span>
          </div>
          <div style={{position: 'absolute', left: 730, top: 566, width: 460, textAlign: 'center', ...txt(32, 700, mix(C.dim, C.text, S.ease('44.32s', 10))), whiteSpace: 'normal', opacity: S.ease('41.12s', 12, 4)}}>automated · basic functions · likely corner cases</div>
          <div style={{position: 'absolute', left: 1270, top: 610, width: 460, textAlign: 'center', ...txt(34, 700, C.dim), opacity: S.ease('41.12s', 12, 8)}}>…</div>
        </>
      ) : null}
      <Lb at="44.32s" d={6} x={730} y={760} w={460} s={30} c={C.blue} center>here</Lb>
      <Lb at="50.24s" x={0} y={850} w={1920} s={32} wt={600} c={C.dim} center it>ask what your team means</Lb>
      <div style={{opacity: top}}>
        <Lb at="35.48s" x={100} y={920} s={32} c={C.green}>a working system</Lb>
        {!S.on('33.60s', 10) ? <Illus x={1000} y={590} at="28.24s" t="for example" /> : null}
      </div>
      {void pBottom}
    </>
  );
};
void CAPOFF;
