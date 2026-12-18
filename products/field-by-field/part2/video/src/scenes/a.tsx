// "Cold open": the program that names a function async, and the title.
import React from 'react';
import {C, FONT, Svg, useS, rgba} from '../kit';
import {TerminalCard} from '../rustkit';
import {Illus, Lab} from '../motifs';
import {Code, Toml, tomlY, OpenBook, Entry, Greek, Volume, Plank, ED, GILT, GILT_D, INK, YEARS, useUid, lerp, cl01, smooth, mix, codeX, codeY} from '../world';
import {ASYNC_SRC, ED_2015, OUT_42} from '../code';

// ------------------------------------------------------------------ S0001 A word that changed
const BX = 990, BW = 840, BH = 330;
/** The A page as each edition prints it. */
const Page15: React.FC<{mark: number}> = ({mark}) => (
  <Entry s={25}>Any word that isn't a keyword can be a name: a function called <span style={{fontFamily: 'inherit', fontWeight: 600, background: rgba(C.slate, 0.55 * mark), borderBottom: `3px solid ${rgba('#5a6476', mark)}`, padding: '0 3px', borderRadius: 3}}>async</span>, say, or a variable.</Entry>
);
export const S0001: React.FC = () => {
  const S = useS();
  const s = 28, cx = 110, cy = 236;
  const in0 = S.sp(0, 0, {damping: 18});
  const open18 = S.on('kw') ? S.sp('kw', 0, {damping: 14, stiffness: 110}) : 0;
  const hw = S.on('kw') ? S.ease('kw', 16, 14) : 0;
  const thread = S.ease('build', 22);
  const half = S.ease('half', 16);
  const chip = (k: string) => S.on(k) ? S.sp(k) : 0;
  // highlight the asyncs in the code as they are named
  const lit = (line: number, col: number) => (line === 0 && col === 3 && S.on('fn')) || (line === 5 && S.on('var') && (col === 8 || col === 16)) || (line === 6 && S.on('var') && col === 19);
  const tok = (i: number, t: {t: string; col: number}) => t.t === 'async' && lit(i, t.col) ? {background: rgba(C.slate, 0.3), borderRadius: 4, boxShadow: `0 0 0 2px ${rgba(C.slate, 0.6)}`} : undefined;
  const tomlX = cx, tomlTop = 690;
  const [tx, ty] = [tomlX + 340, tomlY(tomlTop, s, 0) + s * 0.75];
  return (<>
    <div style={{position: 'absolute', inset: 0, opacity: cl01(in0 * 1.5), transform: `translateY(${(1 - in0) * 40}px)`}}>
      <Code code={ASYNC_SRC} x={cx} y={cy} s={s} ed={2015} w={600} title="src/main.rs" border={C.slate} tok={tok} />
      <Toml lines={[ED_2015]} x={tomlX} y={tomlTop} s={s} w={340} />
      <Illus x={cx + 420} y={cy - 40} t="for example" />
      {/* the 2015 volume, open on the desk */}
      <OpenBook x={BX} y={196} w={BW} h={BH} year={2015}
        left={<><Entry hw="abstract" s={24}>reserved for future use.</Entry><Entry hw="as" s={24}>casts a value, or renames an import.</Entry><Greek n={4} seed="l15" /></>}
        right={<><Greek n={2} seed="r15" /><Page15 mark={S.ease('ord', 14)} /><Greek n={2} seed="r15b" /></>} />
    </div>
    {/* the 2018 volume, opened at the same place */}
    {S.on('kw') ? <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: cl01(open18 * 1.6), transform: `translateY(${(1 - open18) * 70}px)`, transformOrigin: `${BX + BW / 2}px 740px`}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `perspective(1600px) rotateX(${(1 - open18) * 50}deg)`, transformOrigin: `${BX + BW / 2}px 900px`}}>
        <OpenBook x={BX} y={572} w={BW} h={BH} year={2018}
          left={<><Entry hw="abstract" s={24}>reserved for future use.</Entry><Entry hw="as" s={24}>casts a value, or renames an import.</Entry><Greek n={4} seed="l18" /></>}
          right={<><Entry hw={<span style={{color: mix(INK, ED[2018], 0.0), textShadow: `0 0 ${14 * hw}px ${rgba(ED[2018], 0.9)}`, background: rgba(ED[2018], 0.28 * hw), padding: '0 4px', borderRadius: 4}}>async</span>} s={25}>makes a function return a future, instead of blocking.</Entry>
            <Entry hw="await" s={24}>waits for a future's result.</Entry><Greek n={2} seed="r18" /></>} />
      </div>
    </div> : null}
    {/* this crate is read with the 2015 volume */}
    <Svg>
      {thread > 0 ? <path d={`M${tx},${ty} C${tx + 220},${ty} ${BX - 140},${360} ${BX + 10},${360}`} fill="none" stroke={ED[2015]} strokeWidth={4} strokeDasharray="1400" strokeDashoffset={1400 * (1 - thread)} opacity={0.85} /> : null}
      {thread > 0.95 ? <circle cx={BX + 10} cy={360} r={8} fill={ED[2015]} /> : null}
    </Svg>
    <TerminalCard x={480} y={690} w={420} s={s} at="build" d={4} cmd="cargo run -q" lines={[{t: OUT_42, at: 'does'}]} />
    {half > 0 ? <div style={{position: 'absolute', left: BX - 8, top: 186, width: BW + 16, height: 2 * BH + 76 + 30, borderRadius: 18, border: `3px solid ${rgba(C.gold, 0.6 * half)}`, boxShadow: `0 0 ${30 * half}px ${rgba(C.gold, 0.18)}`}} /> : null}
    <Lab x={BX} y={138} s={28} c={C.gold} o={half}>editions</Lab>
    <div style={{position: 'absolute', left: cx, top: 900, display: 'flex', gap: 12, alignItems: 'center'}}>
      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.gold, opacity: S.ease('tools', 12), marginRight: 4}}>tools</div>
      {[['tidy', 'tidy the layout'], ['fix', 'apply the obvious fixes'], ['catch', 'catch common mistakes']].map(([k, t]) => {
        const p = chip(k);
        return <div key={k} style={{opacity: cl01(p * 1.5), transform: `translateY(${(1 - p) * 20}px)`, fontFamily: FONT, fontSize: 23, fontWeight: 700, color: C.text, background: rgba(C.gold, 0.12), border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 999, padding: '6px 14px', whiteSpace: 'nowrap'}}>{t}</div>;
      })}
    </div>
  </>);
};

// ------------------------------------------------------------------ S0002 Title
const TW = 300, TH = 580, TGAP = 8, TX0 = (1920 - (4 * TW + 3 * TGAP)) / 2, TY = 830;
// the title plate: inside the outer edges of the four volumes, above the year labels
const PX = TX0 + 10, PW = 4 * TW + 3 * TGAP - 20, PY = 386, PH = 134;
export const S0002: React.FC = () => {
  const S = useS();
  const id = useUid();
  const up = S.sp(0, 0, {damping: 18});
  const stamp = S.on('title') ? S.lin('title', 10) : 0;
  const glint = S.on('title') ? S.lin('title', 40, 8) : 0;
  const sub = S.ease('sub', 22);
  const rects = YEARS.map((_, i) => ({x: TX0 + i * (TW + TGAP), y: TY - TH}));
  return (<>
    <Svg>
      <defs>
        <linearGradient id={id + 'g'} x1="0" x2="1"><stop offset={lerp(-0.3, 1.1, glint)} stopColor={GILT} /><stop offset={lerp(-0.2, 1.2, glint)} stopColor="#fff8e0" /><stop offset={lerp(-0.1, 1.3, glint)} stopColor={GILT} /></linearGradient>
      </defs>
      <g opacity={cl01(up * 1.5)} transform={`translate(0,${(1 - up) * 50})`}>
        {YEARS.map((y, i) => <Volume key={y} x={rects[i].x} y={TY} w={TW} h={TH} year={y} title={false} />)}
        {/* the press: one leather title plate laid across all four spines, the title stamped on it in gilt (every letter whole) */}
        {stamp > 0 ? <g>
          <rect x={PX + 4} y={PY + 8} width={PW} height={PH} rx={14} fill="#000" opacity={0.35 * cl01(stamp * 2)} />
          <rect x={PX} y={PY} width={PW} height={PH} rx={14} fill="#2a1f15" stroke={GILT_D} strokeWidth={3} opacity={cl01(stamp * 2)} />
          <rect x={PX + 10} y={PY + 10} width={PW - 20} height={PH - 20} rx={8} fill="none" stroke={GILT} strokeWidth={1.5} opacity={0.7 * cl01(stamp * 2)} />
          <text x={960} y={PY + 94} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={lerp(100, 94, smooth(stamp))} fill={`url(#${id}g)`} stroke={GILT_D} strokeWidth={1.5} opacity={stamp} letterSpacing={-1}>Old Code, New Compiler</text>
        </g> : null}
        <Plank x={TX0 - 60} y={TY} w={4 * TW + 3 * TGAP + 120} s={1.6} />
      </g>
    </Svg>
    {stamp > 0 && stamp < 1 ? <div style={{position: 'absolute', left: PX, top: PY, width: PW, height: PH, background: `radial-gradient(closest-side, ${rgba('#fff4d0', 0.5 * (1 - stamp))}, transparent)`}} /> : null}
    <Lab x={TX0 - 40} y={TY + 12} w={4 * TW + 3 * TGAP + 80} center s={34} wt={600} c="#f6e3c2" o={sub} style={{textShadow: '0 2px 6px rgba(0,0,0,.6)'}}>the tools that keep Rust code tidy, and the editions that keep it building</Lab>
  </>);
};
void ED; void INK; void codeX; void codeY;
