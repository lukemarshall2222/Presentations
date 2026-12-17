// Scenes for section 4: A datasheet is an API manual (S4-1 a chip is a library, S4-2 the description first, S4-3 read it aloud)
import React from 'react';
import {contrast} from '@remotion/effects/contrast';
import {C, rgba, useS, In, H, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Lb, Pill, Chip, Trike, FrontPage, Paper, Lines, Sticker, Role, Draw, Tx, DESCRIPTION, txt, lerp, clamp01, bump, mix, PAPER, INK, INK2} from '../motifs';

// ================================================================ S4-1 A chip is a library
const PageFace: React.FC<{seed: number; w: number; h: number}> = ({seed, w, h}) => (
  <div style={{position: 'absolute', inset: 0, background: PAPER, borderRadius: 8, padding: '34px 40px', boxSizing: 'border-box'}}>
    <div style={{height: 20, width: `${40 + (seed * 17) % 40}%`, borderRadius: 4, background: INK, marginBottom: 26}} />
    {seed % 3 === 1 ? (
      <div style={{display: 'flex', gap: 24}}>
        <Lines n={14} w={(w - 104) / 2} gap={24} h={9} seed={seed} c="rgba(43,39,33,0.55)" />
        <Lines n={14} w={(w - 104) / 2} gap={24} h={9} seed={seed + 2} c="rgba(43,39,33,0.55)" />
      </div>
    ) : (
      <>
        <Lines n={6} w={w - 80} gap={24} h={9} seed={seed} c="rgba(43,39,33,0.55)" />
        <div style={{height: 150, margin: '14px 0 22px', borderRadius: 6, border: `3px solid ${INK2}`, background: `repeating-linear-gradient(90deg, transparent 0 ${30 + seed % 4 * 8}px, rgba(43,39,33,0.35) ${30 + seed % 4 * 8}px ${34 + seed % 4 * 8}px)`}} />
        <Lines n={6} w={w - 80} gap={24} h={9} seed={seed + 1} c="rgba(43,39,33,0.55)" />
      </>
    )}
    <div style={{position: 'absolute', bottom: 18, right: 26, ...txt(22, 700, INK2, true)}}>{seed}</div>
  </div>
);
export const F14: React.FC = () => {
  const S = useS();
  const PX = 700, PY = 250, PW = 520, PH = 640;
  const riffle = S.on('2.88s') && !S.on('6.16s');
  const amt = S.on('6.16s') ? lerp(0.15, 1, S.ease('6.16s', 15)) : S.on('2.88s') ? lerp(1, 0.15, S.lin('2.88s', S.at('4.80s') - S.at('2.88s'))) : 1;
  const fxOn = amt < 0.999 && S.on('2.88s') && !S.on('6.16s', 16);
  const page = riffle ? 2 + Math.floor((S.f - S.at('2.88s')) / 4) : S.on('6.16s') ? 2 + Math.floor((S.at('6.16s') - S.at('2.88s')) / 4) : 1;
  const flip = riffle ? ((S.f - S.at('2.88s')) % 4) / 4 : 0;
  const away = S.ease('s1', 14);
  const chip = S.ease('9.20s', 14), box = S.ease('9.92s', 14);
  const tabs = S.ease('19.16s', 14);
  const part = S.ease('21.28s', 12), which = S.ease('22.56s', 12);
  const dense = S.ease('26.24s', 18);
  const boxOut = S.ease('s2', 12);
  const cousin = S.ease('29.36s', 14);
  const strip = S.ease('30.64s', 14);
  const run = S.on('30.64s') ? (S.f - S.at('30.64s')) * 9 : 0;
  const frame = S.ease('32.48s', 10);
  const CX = 520, BX = 1380, CY = 470, SZ = 240;
  const lit = [1, 3, 4];
  return (
    <>
      <H color={C.teal} at="0.30s">A chip is a library</H>
      {/* the thick datasheet, pages riffling and washing out */}
      {away < 1 ? (
        <div style={{position: 'absolute', left: PX, top: PY, width: PW + 24, height: PH + 24, opacity: 1 - away, transform: `scale(${1 - 0.3 * away})`}}>
          {[3, 2, 1].map(k => <div key={k} style={{position: 'absolute', left: k * 7, top: k * 7, width: PW, height: PH, borderRadius: 8, background: mix(PAPER, '#9a958b', 0.2 * k), boxShadow: '0 10px 30px rgba(0,0,0,0.4)'}} />)}
          <Fx w={PW} h={PH} effects={fxOn ? [contrast({amount: Math.max(0, amt)})] : []}>
            <PageFace seed={page} w={PW} h={PH} />
            {riffle ? <div style={{position: 'absolute', left: 0, top: 0, width: PW * (1 - flip), height: PH, background: `linear-gradient(90deg, ${PAPER}, #d9d2c3)`, borderRadius: 8, boxShadow: '6px 0 14px rgba(0,0,0,0.25)'}} /> : null}
          </Fx>
          <div style={{position: 'absolute', left: 0, top: -48, width: PW, display: 'flex', justifyContent: 'center'}}>
            <span style={txt(30, 800, C.dim)}>datasheet</span>
          </div>
        </div>
      ) : null}
      <Lb at="4.80s" x={PX + PW + 60} y={PY + 260} s={32} c={C.dim} out="6.16s">nothing sticks</Lb>
      <Svg>
        {/* the cousin, faint behind the chip */}
        {cousin > 0 ? <g opacity={0.35 * cousin}><Chip x={CX + 40} y={CY - 40} w={SZ} h={SZ} pins={5} dash /></g> : null}
        {chip > 0 ? <Chip x={CX} y={CY} w={SZ} h={SZ} pins={5} o={chip} fill={0.2} /> : null}
        {box > 0 ? (
          <g opacity={box * (1 - boxOut)}>
            <rect x={BX - SZ / 2} y={CY - SZ / 2} width={SZ} height={SZ} rx={14} fill={rgba(C.blue, 0.16)} stroke={C.blue} strokeWidth={4} />
            {[0, 1, 2, 3, 4].map(i => <rect key={i} x={BX - 90 + i * 38} y={CY - 70} width={26} height={140} rx={4} fill={rgba(C.blue, 0.35 + 0.1 * (i % 2))} stroke={C.blue} strokeWidth={2} />)}
          </g>
        ) : null}
      </Svg>
      <Lb at="9.20s" x={CX - 150} y={CY + SZ / 2 + 24} w={300} s={30} c={C.slate} center out="s2">chip</Lb>
      <Lb at="9.92s" x={BX - 150} y={CY + SZ / 2 + 24} w={300} s={30} c={C.blue} center out="s2">library</Lb>
      {/* package names behind the box */}
      <In at="16.00s" x={BX + 60} y={CY - SZ / 2 - 70} out="s2"><Pill c={C.blue} s={30}>Qt</Pill></In>
      <In at="16.64s" x={BX + 150} y={CY - SZ / 2 - 70} out="s2"><Pill c={C.blue} s={30}>TensorFlow</Pill></In>
      {/* the teal tabs */}
      {tabs > 0 ? (
        <>
          <div style={{position: 'absolute', left: CX - 130, top: CY + SZ / 2 + 80, opacity: tabs * (1 - boxOut)}}><Pill c={C.teal} s={32}>datasheet</Pill></div>
          <div style={{position: 'absolute', left: BX - 110, top: CY + SZ / 2 + 80, opacity: tabs * (1 - boxOut)}}><Pill c={C.teal} s={32}>API docs</Pill></div>
          <div style={{position: 'absolute', left: 760, top: CY - 30, width: 400, textAlign: 'center', opacity: tabs * (1 - boxOut), ...txt(56, 800, C.teal)}}>=</div>
        </>
      ) : null}
      {/* a few pages lit */}
      {part > 0 ? (
        <div style={{position: 'absolute', left: CX - 270, top: CY + SZ / 2 + 170, display: 'flex', gap: 14, opacity: part * (1 - boxOut)}}>
          {Array.from({length: 8}, (_, i) => {
            const on = lit.includes(i);
            return (
              <div key={i} style={{position: 'relative', width: 54, height: 72, borderRadius: 5, background: on ? PAPER : rgba(PAPER, 0.25), boxShadow: on ? `0 0 18px ${rgba(C.teal, 0.5)}` : undefined}}>
                {on && which > 0 ? <div style={{position: 'absolute', right: -8, top: 8, width: 16, height: 24, borderRadius: 3, background: C.teal, opacity: which}} /> : null}
              </div>
            );
          })}
        </div>
      ) : null}
      <Lb at="22.56s" x={CX + 320} y={CY + SZ / 2 + 190} s={28} c={C.teal} out="s2">only the part you need</Lb>
      {/* the dense page for the expert */}
      {dense > 0 && strip < 1 ? (
        <div style={{position: 'absolute', left: 1000, top: 240, width: 760, height: 620, opacity: 1 - strip}}>
          <Paper w={760} h={620} pad="30px 36px">
            <div style={{...txt(34, 900, INK), borderBottom: `3px solid ${INK}`, paddingBottom: 8, marginBottom: 18}}>for the expert</div>
            <div style={{display: 'flex', gap: 30}}>
              <Lines n={17} w={330} gap={27} h={8} seed={8} c="rgba(43,39,33,0.5)" />
              <Lines n={17} w={330} gap={27} h={8} seed={11} c="rgba(43,39,33,0.5)" />
            </div>
          </Paper>
          {/* the top page sliding away */}
          <Paper x={lerp(0, 900, dense)} y={-lerp(0, 40, dense)} w={760} h={620} pad="30px 36px" style={{opacity: 1 - dense}}>
            <div style={txt(34, 900, INK)}>datasheet</div>
          </Paper>
        </div>
      ) : null}
      {strip <= 0 ? <Illus x={1000} y={876} t="illustration" at="26.24s" d={10} /> : null}
      <Lb at="29.36s" x={CX - 150} y={CY + SZ / 2 + 24} w={300} s={28} c={C.dim} center>its cousin</Lb>
      {/* the strip of jargon, entered mid-sentence */}
      {strip > 0 ? (() => {
        const ws = Array.from({length: 40}, (_, i) => 40 + (i * 37) % 90);
        const leftW = ws.slice(0, 20).reduce((a, b) => a + b + 14, 0);
        const PWd = 640;
        const pl = 960 - PWd / 2 + (S.at('32.48s') - S.f) * 6;
        return (
          <div style={{position: 'absolute', left: 0, top: 840, width: 1920, height: 110, overflow: 'hidden', opacity: strip}}>
            <div style={{position: 'absolute', left: pl - leftW, top: 30, display: 'flex', gap: 14, alignItems: 'center'}}>
              {ws.slice(0, 20).map((w, i) => <span key={i} style={{display: 'inline-block', width: w, height: 14, borderRadius: 7, background: rgba(C.dim, 0.45)}} />)}
              <span style={{...txt(36, 600, C.text), width: PWd, textAlign: 'center'}}>…as you’d expect from the last part…</span>
              {ws.slice(20).map((w, i) => <span key={i} style={{display: 'inline-block', width: w, height: 14, borderRadius: 7, background: rgba(C.dim, 0.45)}} />)}
            </div>
          </div>
        );
      })() : null}
      {strip > 0 ? <Illus x={1600} y={972} t="illustration" /> : null}
      {frame > 0 ? <div style={{position: 'absolute', left: 560, top: 830, width: 800, height: 130, border: `5px solid ${C.gold}`, borderRadius: 16, opacity: frame, boxSizing: 'border-box'}} /> : null}
    </>
  );
};

// ================================================================ S4-2 Start with the description
export const F15: React.FC = () => {
  const S = useS();
  const TX = 400, TY = 560;
  const gait = S.on('5.36s') ? bump(S.lin('5.36s', 16)) : 0;
  const leads = S.ease('6.64s', 14);
  const FX = 840, FY = 230, FW = 920, FH = 700;
  const colW = (FW - 84) / 2;
  const grey = S.ease('17.76s', 16);
  const desc = S.ease('28.96s', 14);
  const half = S.ease('30.88s', 14);
  const dense = S.ease('32.16s', 12);
  const arrow = S.ease('27.04s', 12);
  const DX0 = FX + 54 + colW;
  return (
    <>
      <H color={C.teal} at="0.30s">Start with the description</H>
      <Svg>
        <Trike x={TX} y={TY} s={1.3} o={S.ease('2.48s', 14)} legs={[gait, 0, 0, gait]} leads={leads} />
        {half > 0 ? (
          <g opacity={half}>
            <path d={`M${FX + FW + 14},${FY + 194} l14,0 l0,${150} l-14,0`} fill="none" stroke={C.gold} strokeWidth={4} />
            <line x1={FX + FW + 28} y1={FY + 344} x2={FX + FW + 28} y2={FY + FH + 26} stroke={rgba(C.gold, 0.6)} strokeWidth={2} />
          </g>
        ) : null}
      </Svg>
      <Lb at="2.48s" d={8} x={TX - 220} y={TY + 200} w={440} s={30} c={C.slate} center>Analog Triceratops</Lb>
      <Lb at="5.36s" x={TX - 260} y={TY + 250} w={520} s={26} c={C.dim} center wt={600}>a prehistoric gait controller for leg actuators</Lb>
      {S.on('s1') ? (
        <In at="s1" x={0} y={0} from="fade">
          <FrontPage x={FX} y={FY} w={FW} h={FH} maker={S.ease('10.80s', 10)} nums={S.ease('12.00s', 10)} title={S.ease('12.56s', 10)} feat={S.ease('15.48s', 12)} desc={S.ease('16.32s', 12)} diag={S.ease('16.32s', 12, 8)} grey={grey} descLit={desc} dense={dense} />
        </In>
      ) : null}
      <Sticker x={FX + 30 + colW / 2} y={FY + 540} at="17.76s" c={C.gold} t="READ LAST" arrow={arrow} />
      <Sticker x={DX0 + colW - 80} y={FY + 560} at="24.12s" c={C.gold} t="READ LAST" arrow={arrow} rot={8} />
      <Sticker x={DX0 + colW - 30} y={FY + 180} at="28.96s" c={C.green} t="START HERE" r={70} rot={-6} />
      <Lb at="30.88s" x={FX + FW - 300} y={FY + FH + 12} w={330} s={28} c={C.gold} right>about half a page</Lb>
    </>
  );
};

// ================================================================ S4-3 Read it aloud
const PHR = ['Triceratops is a genus', 'of herbivorous ceratopsid dinosaur', 'that lived during the late Maastrichtian stage', 'of the Late Cretaceous Period,', 'around 68 to 65 million years ago', 'in what is now North America.'];
export const F16: React.FC = () => {
  const S = useS();
  const big = S.ease('0.36s', 18);
  const shrink = S.ease('10.24s', 20);
  const und = S.on('4.40s') ? clamp01((S.f - S.at('4.40s')) / (S.at('7.20s') - S.at('4.40s'))) : 0;
  const read = S.on('8.36s') ? clamp01((S.f - S.at('8.36s')) / (S.at('9.40s') - S.at('8.36s'))) : -1;
  const skim = S.on('2.40s') && !S.on('4.40s') ? (S.f - S.at('2.40s')) : -1;
  const words = DESCRIPTION.split(' ');
  let wi = 0;
  // the mobile
  const TOPY = 270, BARX = 960;
  const tags: [string, string, number][] = [['measures', '14.24s', 540], ['drives', '14.96s', 820], ['stores', '15.68s', 1100], ['conditions', '17.12s', 1380]];
  const secs: [string, number][] = [['pinout', 540], ['timing', 820], ['ratings', 1100], ['registers', 1380]];
  const every = S.ease('18.32s', 18);
  const sway = S.on('18.32s') ? Math.sin((S.f - S.at('18.32s')) / 14) * 4 * Math.exp(-(S.f - S.at('18.32s')) / 40) : 0;
  return (
    <>
      <H color={C.teal} at="0.30s">Read it aloud</H>
      {/* the paragraph, then the bar at the top of the mobile */}
      <div style={{position: 'absolute', left: lerp(120, BARX - 300, shrink), top: lerp(250, TOPY - 40, shrink), width: lerp(900, 600, shrink), height: lerp(620, 80, shrink), opacity: S.ease('0.36s', 12),
        transform: `scale(${lerp(0.9, 1, big)})`, transformOrigin: 'left top'}}>
        <Paper w={lerp(900, 600, shrink)} h={lerp(620, 80, shrink)} pad={shrink > 0.5 ? '18px 24px' : '34px 40px'} style={{position: 'relative', overflow: 'hidden'}}>
          {shrink > 0.5 ? <div style={{...txt(32, 800, INK), textAlign: 'center', opacity: (shrink - 0.5) * 2}}>Description</div> : (
            <div style={{opacity: 1 - shrink * 2}}>
              <div style={{...txt(30, 800, INK), marginBottom: 14}}>Description</div>
              <div style={{...txt(40, 500, INK), whiteSpace: 'normal', lineHeight: 1.6}}>
                {PHR.map((ph, pi) => {
                  const u = clamp01(und * PHR.length - pi);
                  return (
                    <span key={pi} style={{backgroundImage: `linear-gradient(${C.gold}, ${C.gold})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 92%', backgroundSize: `${u * 100}% 5px`}}>
                      {ph.split(' ').map((w, k) => {
                        const idx = wi++;
                        const lit = read >= 0 && Math.abs(read * words.length - idx) < 1.5;
                        const sk = skim >= 0 && idx === Math.floor(skim / 5) * 4 % words.length;
                        return <span key={k} style={{background: lit ? rgba(C.gold, 0.45) : sk ? rgba(C.blue, 0.3) : undefined, borderRadius: 4}}>{w} </span>;
                      })}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </Paper>
      </div>
      <Svg>
        {tags.map(([t, k, x]) => {
          const p = S.ease(k, 16);
          if (p <= 0) return null;
          return (
            <g key={t} transform={`rotate(${sway} ${BARX} ${TOPY + 40})`}>
              <line x1={x} y1={TOPY + 40} x2={x} y2={TOPY + 40 + 150 * p} stroke={rgba(C.text, 0.5)} strokeWidth={2} />
              {every > 0 ? secs.filter(([, sx]) => sx === x).map(([s2, sx]) => <line key={s2} x1={sx} y1={TOPY + 250} x2={sx} y2={TOPY + 250 + 170 * every} stroke={rgba(C.text, 0.4)} strokeWidth={2} />) : null}
            </g>
          );
        })}
        {S.on('14.24s') ? <line x1={540} y1={TOPY + 40} x2={1380} y2={TOPY + 40} stroke={rgba(C.text, 0.5)} strokeWidth={3} opacity={S.ease('14.24s', 10)} /> : null}
      </Svg>
      {tags.map(([t, k, x]) => {
        const p = S.ease(k, 16);
        if (p <= 0) return null;
        return (
          <div key={t} style={{position: 'absolute', left: x - 120, top: TOPY + 190 - 150 * (1 - p), width: 240, textAlign: 'center', opacity: p, transform: `rotate(${sway}deg)`, transformOrigin: `${BARX - x + 120}px ${-150}px`}}>
            <Pill c={C.teal} s={32}>{t}</Pill>
          </div>
        );
      })}
      {every > 0 ? secs.map(([t, x]) => (
        <div key={t} style={{position: 'absolute', left: x - 110, top: TOPY + 420, width: 220, textAlign: 'center', opacity: every, transform: `rotate(${sway}deg)`, transformOrigin: `${BARX - x + 110}px ${-380}px`}}>
          <span style={{display: 'inline-block', padding: '8px 20px', borderRadius: 8, background: PAPER, ...txt(28, 700, INK)}}>{t}</span>
        </div>
      )) : null}
      <Svg>
        {S.on('21.84s') ? (
          <g transform="translate(840,880)" opacity={S.ease('21.84s', 12)}>
            <circle cx={0} cy={-6} r={44} fill={rgba(PAPER, 0.18)} stroke={PAPER} strokeWidth={4} />
            <circle cx={-34} cy={-44} r={16} fill={rgba(PAPER, 0.18)} stroke={PAPER} strokeWidth={4} />
            <circle cx={34} cy={-44} r={16} fill={rgba(PAPER, 0.18)} stroke={PAPER} strokeWidth={4} />
            <ellipse cx={0} cy={62} rx={52} ry={40} fill={rgba(PAPER, 0.18)} stroke={PAPER} strokeWidth={4} />
          </g>
        ) : null}
        {S.on('23.80s') ? <Role x={1080} y={890} s={1.1} c={C.slate} o={S.ease('23.80s', 12)} /> : null}
      </Svg>
      <Lb at="21.84s" d={6} x={600} y={850} w={160} s={26} c={C.dim} right>teddy bear</Lb>
      <Lb at="23.80s" d={6} x={1150} y={850} s={26} c={C.dim}>your electrical engineer</Lb>
    </>
  );
};
