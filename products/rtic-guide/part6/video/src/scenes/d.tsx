// Chapter 5: RTIC and the rest (S0501, S0502, S0503, S0504, S0505).
import React from 'react';
import {snowFall} from '@remotion/effects/snow-fall';
import {C, FONT, MONO, In, H, rgba, useS, interpolate, CL} from '../kit';
import {P, PRIO, Fx, Src, Type, TaskChip, Badge, lerp, clamp01} from '../terminal';
import {V} from '../values';
import {CASE_CHIPS} from './a';

// ================================================================ S0501 Lowest level, no promises from above
export const S0501: React.FC = () => {
  const S = useS();
  const q = V.quotes.sel4;
  const flash = S.on('sel4', 100) ? Math.max(0, 1 - Math.abs(S.f - S.at('sel4', 110)) / 8) : 0;
  const band = S.ease('low', 20, 10);
  return (
    <>
      <H at={0} color={P.glass}>Lowest level, no promises from above</H>
      {/* the information stand with the advisory in a clear sleeve */}
      <In at="stand" x={160} y={240} w={820} from="up">
        <div style={{position: 'relative', width: 820, height: 700}}>
          <div style={{position: 'absolute', left: 395, top: 560, width: 30, height: 130, background: '#59636d'}} />
          <div style={{position: 'absolute', left: 300, top: 680, width: 220, height: 18, borderRadius: 9, background: '#3b434c'}} />
          <div style={{position: 'absolute', left: 0, top: 0, width: 820, height: 570, borderRadius: 12, background: '#2b333c', padding: 18, boxSizing: 'border-box'}}>
            <div style={{position: 'relative', width: '100%', height: '100%', background: P.paper, borderRadius: 4, overflow: 'hidden'}}>
              <div style={{height: 76, background: flash > 0 ? `rgb(${lerp(178, 255, flash)},${lerp(40, 210, flash)},${lerp(40, 120, flash)})` : '#b22828', display: 'flex', alignItems: 'center', padding: '0 30px', fontFamily: FONT, fontSize: 40, fontWeight: 900, letterSpacing: 8, color: '#fff'}}>ADVISORY</div>
              <div style={{padding: '30px 36px', fontFamily: 'Georgia, serif', fontSize: 33, lineHeight: 1.42, color: P.ink}}>
                {S.on('sel4') ? <>
                  <div>“<Type text={q[0]} at="sel4" d={40} cps={34} /></div>
                  <div style={{marginTop: 14}}><Type text={q[1] + '”'} at="sel4" d={40 + Math.ceil((q[0].length / 34) * 30)} cps={34} /></div>
                  {S.on('sel4', 40 + Math.ceil(((q[0].length + q[1].length) / 34) * 30)) ? <div style={{marginTop: 22, textAlign: 'right', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: '#5a5248'}}>— {V.quotes.sel4_by}</div> : null}
                </> : null}
              </div>
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(255,255,255,0.22), transparent 30%, transparent 70%, rgba(255,255,255,0.12))'}} />
            </div>
          </div>
        </div>
      </In>
      {/* the stack beside it */}
      <In at="low" x={1120} y={300} w={640} from="left">
        <div style={{position: 'relative', width: 640, height: 470, fontFamily: FONT, fontWeight: 800}}>
          {[['application', '#2d3a4a', 0], ['RTOS', '#3a3550', 130], ['hardware', '#3c3226', 330]].map(([t, c, y]) => (
            <div key={t as string} style={{position: 'absolute', left: 0, top: y as number, width: 640, height: 110, borderRadius: 12, background: c as string, border: `2px solid ${rgba('#ffffff', 0.15)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 34, color: C.text}}>{t}</div>
          ))}
          <div style={{position: 'absolute', left: 0, top: 330 - 34 * band, width: 640, height: 30 * band, borderRadius: 8, background: P.rv, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, color: '#0d2a23'}}>{band > 0.8 ? 'RTIC' : ''}</div>
          {band > 0.8 ? <div style={{position: 'absolute', left: 440, top: 252, fontSize: 24, color: P.rv, whiteSpace: 'nowrap'}}>zero-cost ↓</div> : null}
          {S.on('sel4', 10) ? <div style={{position: 'absolute', left: 470, top: 162, fontSize: 20, color: '#0d1117', background: '#7ee787', borderRadius: 999, padding: '3px 12px', opacity: S.lin('sel4', 10, 10)}}>verified</div> : null}
        </div>
      </In>
      <In at="low" d={30} x={1120} y={810} w={700} from="fade">
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>lowest level of abstraction · <span style={{color: P.rv}}>zero-cost</span></div>
      </In>
      <Src at="sel4" d={30}>RTIC vs. the world; quote from the seL4 FAQ</Src>
    </>
  );
};

// ================================================================ S0502 Three things to protect
const WIN = [{t: 'confidentiality', cue: 'c', x: 140}, {t: 'integrity', cue: 'i', x: 720}, {t: 'availability', cue: 'a', x: 1300}];
const WW = 480, WH = 470, WY = 250;
const SNOW_FLAKES = 3000; // the outline's 300 is too sparse in a 460 px window to hide the aircraft (see STORYBOARD_NOTES)
const Apron: React.FC<{k: number}> = ({k}) => (
  <svg width={WW} height={WH} style={{position: 'absolute', left: 0, top: 0}}>
    <defs><linearGradient id={`night${k}`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#050b16" /><stop offset="0.62" stopColor="#13233a" /><stop offset="0.63" stopColor="#1a2129" /><stop offset="1" stopColor="#10151a" /></linearGradient></defs>
    <rect width={WW} height={WH} fill={`url(#night${k})`} />
    {Array.from({length: 9}, (_, i) => <circle key={i} cx={20 + i * 55} cy={292 + (i % 2) * 4} r={3} fill={i % 3 ? '#cfe6ff' : '#ffd28a'} />)}
    {/* an aircraft on the stand, nose toward the window */}
    <g transform={`translate(${WW / 2},${360})`}>
      <ellipse cx={0} cy={0} rx={150} ry={30} fill="#c8ced6" />
      <rect x={-230} y={-8} width={460} height={16} rx={8} fill="#aeb6c0" />
      <polygon points="-20,-28 20,-28 10,-110 -10,-110" fill="#aeb6c0" />
      <circle cx={0} cy={-4} r={12} fill="#1d2733" />
      {[-100, 100].map(x => <circle key={x} cx={x} cy={20} r={16} fill="#6b737c" />)}
    </g>
  </svg>
);
export const S0502: React.FC = () => {
  const S = useS();
  const snowT = S.on('snow') ? (S.f - S.at('snow', 10)) / 30 : 0;
  const sOp = clamp01(snowT / 3);
  const fx = S.on('snow', 10) ? [snowFall({time: Math.min(10, Math.max(0, snowT)), flakes: SNOW_FLAKES, size: 5, wind: 0.2, opacity: sOp, seed: 7})] : [];
  const trust = S.ease('trust', 20, 10);
  return (
    <>
      <H at={0} color={P.glass}>Three things to protect</H>
      {WIN.map((w, i) => (
        <In key={i} at="win" d={i * 6} x={w.x} y={WY} w={WW} from="up">
          <div style={{position: 'relative', width: WW, height: WH + 20, borderRadius: 14, background: '#2a3138', padding: 10, boxSizing: 'border-box', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
            <Fx x={10} y={10} w={WW - 20} h={WH} effects={i === 2 ? fx : []}>
              <Apron k={i} />
              {i === 2 ? <div style={{position: 'absolute', inset: 0, background: `rgba(220,228,238,${0.72 * sOp})`}} /> : null}
              <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(115deg, rgba(159,195,214,0.16), transparent 40%)'}} />
            </Fx>
            <div style={{position: 'absolute', left: 0, top: WH - 70, width: WW, textAlign: 'center', fontFamily: FONT, fontSize: 36, fontWeight: 900, letterSpacing: 2, color: rgba('#e6f2fa', S.on(w.cue) ? 0.95 : 0.35), textTransform: 'uppercase'}}>
              <span style={{borderBottom: i < 2 && trust > 0 ? `5px solid ${rgba(P.amber, trust)}` : '5px solid transparent'}}>{w.t}</span>
            </div>
          </div>
        </In>
      ))}
      {S.on('trust', 20) ? <div style={{position: 'absolute', left: 140, top: 760, width: 1060, textAlign: 'center', opacity: trust}}>
        <div style={{display: 'inline-block', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: '#2a1c04', background: P.amber, borderRadius: 10, padding: '6px 20px'}}>needs trusted code</div>
      </div> : null}
      {/* the boarding light beside the third window */}
      <In at="win" d={14} x={1300 + WW + 10} y={WY + 40} w={110} from="fade">
        <div style={{width: 60, height: 60, borderRadius: 30, background: S.on('snow', 50) ? P.amber : '#3fb950', boxShadow: `0 0 26px ${S.on('snow', 50) ? P.amber : '#3fb950'}`}} />
        {S.on('snow', 50) ? <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 800, color: P.amber, marginTop: 8, marginLeft: -6}}>delayed</div> : null}
      </In>
      {S.on('snow', 30) ? <div style={{position: 'absolute', left: 1240, top: 760, width: 600, fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.text, opacity: S.lin('snow', 12, 30), lineHeight: 1.35}}>
        dynamic allocation → availability is <span style={{color: P.amber}}>the application's problem</span>
      </div> : null}
      <Src at="win" d={20}>RTIC vs. the world: confidentiality, integrity, availability</Src>
    </>
  );
};

// ================================================================ S0503 Every seat assigned
export const S0503: React.FC = () => {
  const S = useS();
  const X = 160, Y = 300, ROWS = 12, RW = 120;
  const sweep = S.ease('fill', 50, 6);
  // seats: row r (front at the left), seat s 0..3 (0,1 one side of the aisle, 2,3 the other)
  const special: Record<string, string> = {'2,0': 'C', '4,1': 'A', '4,2': 'D', '7,0': 'B'};
  const seatXY = (r: number, s: number): [number, number] => [X + 150 + r * RW, Y + 30 + (s < 2 ? s * 80 : 260 + (s - 2) * 80)];
  const icons = ['aliasing', 'mutability', 'lifetimes', 'data validity'];
  const grey = S.lin('alloc', 16, 10);
  const pr = Object.fromEntries(CASE_CHIPS.map(c => [c.t, c.p]));
  const [ax, ay] = seatXY(4, 1), [bx, by] = seatXY(7, 0), [rx, ry] = seatXY(5, 1);
  return (
    <>
      <H at={0} color={P.glass}>Every seat assigned</H>
      <In at="map" x={0} y={0} w={1920} h={1080} from="fade">
        <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
          <path d={`M${X + 60},${Y} L${X + 1560},${Y} Q${X + 1640},${Y + 230} ${X + 1560},${Y + 460} L${X + 60},${Y + 460} Q${X - 40},${Y + 230} ${X + 60},${Y} Z`} fill="#18212b" stroke="#3a4756" strokeWidth={4} />
          <rect x={X + 100} y={Y + 194} width={ROWS * RW + 20} height={84} fill="#121a22" />
          {Array.from({length: ROWS}, (_, r) => [0, 1, 2, 3].map(s => {
            const [x, y] = seatXY(r, s);
            const filled = sweep > (r + 0.5) / ROWS;
            return <rect key={`${r},${s}`} x={x - 40} y={y} width={80} height={66} rx={12} fill={filled ? (special[`${r},${s}`] ? '#24303c' : '#3a4b5e') : '#262d35'} stroke={filled ? '#6c8198' : '#3a424b'} strokeWidth={2} />;
          }))}
          {sweep > 0.55 ? <g opacity={clamp01((sweep - 0.55) * 4)}>
            <line x1={ax} y1={ay + 33} x2={rx} y2={ry + 33} stroke={P.badge} strokeWidth={4} />
            <line x1={bx} y1={by + 33} x2={rx} y2={ry + 33} stroke={P.badge} strokeWidth={4} />
          </g> : null}
          {/* the add-seat button at the back */}
          <rect x={X + 1440} y={Y + 486} width={200} height={60} rx={12} fill="none" stroke={grey ? '#4a5058' : C.dim} strokeWidth={3} strokeDasharray="10 8" />
          <text x={X + 1540} y={Y + 526} textAnchor="middle" fill={grey ? '#4a5058' : C.dim} fontFamily={FONT} fontWeight={800} fontSize={24}>+ add seat</text>
        </svg>
        {Object.entries(special).map(([k, t]) => {
          const [r, s] = k.split(',').map(Number);
          const [x, y] = seatXY(r, s);
          return sweep > (r + 0.5) / ROWS ? <div key={k} style={{position: 'absolute', left: x - 44, top: y + 8}}><TaskChip t={t} p={pr[t]} s={0.95} /></div> : null;
        })}
        {sweep > 0.55 ? <div style={{position: 'absolute', left: rx - 32, top: ry - 4, opacity: clamp01((sweep - 0.55) * 4)}}><Badge ceil={V.figure.ceiling_R} s={1} /></div> : null}
        {icons.map((t, i) => S.on('rust', 8 + i * 10) ? <div key={t} style={{position: 'absolute', left: X + 200 + i * 330, top: Y + 218, opacity: S.lin('rust', 10, 8 + i * 10), display: 'flex', alignItems: 'center', gap: 10, fontFamily: FONT, fontSize: 25, fontWeight: 800, color: '#e8a87c'}}>
          <svg width={34} height={34}><circle cx={17} cy={17} r={15} fill="none" stroke="#e8a87c" strokeWidth={4} /><circle cx={17} cy={17} r={5} fill="#e8a87c" /></svg>{t}
        </div> : null)}
        {S.on('fill', 50) ? <div style={{position: 'absolute', left: X + 1260, top: Y - 70, transform: `rotate(-6deg) scale(${1.6 - 0.6 * S.sp('fill', 56)})`, fontFamily: FONT, fontSize: 34, fontWeight: 900, letterSpacing: 4, color: '#e5534b', border: '4px solid #e5534b', borderRadius: 8, padding: '2px 16px'}}>CLOSED</div> : null}
      </In>
      <div style={{position: 'absolute', left: 160, top: 880, width: 1600, display: 'flex', gap: 22}}>
        {[['fill', 'static, declarative model'], ['rust', 'Rust: aliasing · mutability · lifetimes · data validity'], ['alloc', 'infallible kernel, no dynamic allocation']].map(([k, t]) => S.on(k) ? (
          <div key={k} style={{opacity: S.lin(k, 10), fontFamily: FONT, fontSize: 25, fontWeight: 700, color: C.text, background: rgba(C.panel, 0.95), border: `2px solid ${rgba(P.glass, 0.5)}`, borderRadius: 999, padding: '7px 20px', whiteSpace: 'nowrap'}}>{t}</div>
        ) : null)}
      </div>
      <Src at="map" d={20} y={1000}>RTIC vs. the world: static model, Rust, infallible kernel</Src>
    </>
  );
};

// ================================================================ S0504 Package or independent
const CardR: React.FC<{t: React.ReactNode; sub?: string; c: string; stamp?: string}> = ({t, sub, c, stamp}) => (
  <div style={{position: 'relative', width: 230, height: 300, borderRadius: 14, background: '#f1ece0', border: `5px solid ${c}`, boxShadow: '0 14px 30px rgba(0,0,0,0.5)', fontFamily: FONT, color: P.ink, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: 14, boxSizing: 'border-box'}}>
    <div style={{fontSize: 40, fontWeight: 900}}>{t}</div>
    {sub ? <div style={{fontSize: 22, fontWeight: 700, color: '#5a5248', marginTop: 6}}>{sub}</div> : null}
    {stamp ? <div style={{position: 'absolute', bottom: 20, transform: 'rotate(-8deg)', fontFamily: MONO, fontSize: 22, fontWeight: 800, color: '#a3361c', border: '3px solid #a3361c', borderRadius: 6, padding: '2px 10px'}}>{stamp}</div> : null}
  </div>
);
export const S0504: React.FC = () => {
  const S = useS();
  const open = S.ease('emb', 30, 12);
  const drops = [S.sp('pick', 0), S.sp('pick', 14)];
  return (
    <>
      <H at={0} color={P.glass}>Package or independent</H>
      <In at="emb" x={120} y={250} w={820} from="up">
        <div style={{position: 'relative', width: 820, height: 560, perspective: 1800}}>
          {/* inside pages */}
          <div style={{position: 'absolute', left: 410, top: 0, width: 400, height: 540, borderRadius: '0 12px 12px 0', background: 'linear-gradient(160deg, #fff8ea, #f0e2c6)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', padding: 30, boxSizing: 'border-box', fontFamily: FONT, color: P.ink}}>
            <div style={{fontSize: 22, fontWeight: 800, letterSpacing: 3, color: '#b0612a'}}>ALL-IN-ONE PACKAGE</div>
            <div style={{marginTop: 24, display: 'flex', flexDirection: 'column', gap: 18}}>
              {[['HAL', 'embassy-stm32'], ['executor', 'embassy-executor']].map(([k, v]) => <div key={k} style={{background: '#fff', borderRadius: 10, padding: '12px 16px', boxShadow: '0 3px 8px rgba(0,0,0,0.15)'}}>
                <div style={{fontSize: 24, fontWeight: 800}}>{k}</div><div style={{fontFamily: MONO, fontSize: 22, color: '#5a5248'}}>{v}</div>
              </div>)}
            </div>
            <div style={{position: 'absolute', right: 26, bottom: 30, transform: 'rotate(6deg)', background: '#e5534b', color: '#fff', fontWeight: 900, fontSize: 28, borderRadius: 10, padding: '10px 18px'}}>one price</div>
          </div>
          <div style={{position: 'absolute', left: 10, top: 0, width: 400, height: 540, borderRadius: '12px 0 0 12px', background: 'linear-gradient(200deg, #f6ead2, #e5d3b0)'}} />
          {/* the cover swings open to the left */}
          <div style={{position: 'absolute', left: 410, top: 0, width: 400, height: 540, transformOrigin: '0 50%', transform: `rotateY(${-180 * open}deg)`, backfaceVisibility: 'hidden', borderRadius: '0 12px 12px 0', background: 'linear-gradient(160deg, #1f8a8a, #0f4e66)', boxShadow: '0 20px 50px rgba(0,0,0,0.5)', display: open > 0.5 ? 'none' : 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', fontFamily: FONT}}>
            <div style={{fontSize: 64, fontWeight: 900, color: '#fff'}}>Embassy</div>
            <div style={{fontSize: 24, fontWeight: 700, color: '#bfe6ea', marginTop: 8}}>holidays for async Rust</div>
          </div>
          {open > 0.5 ? <div style={{position: 'absolute', left: 20, top: 30, fontFamily: FONT, fontSize: 52, fontWeight: 900, color: '#0f4e66'}}>Embassy</div> : null}
        </div>
      </In>
      <In at="emb" d={30} x={120} y={830} w={820} from="fade">
        <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.text}}>Embassy: HAL <span style={{fontFamily: MONO, color: C.dim}}>(embassy-stm32)</span> + executor <span style={{fontFamily: MONO, color: C.dim}}>(embassy-executor)</span></div>
      </In>
      <In at="rtic" x={1020} y={260} w={800} from="up">
        <div style={{position: 'relative', width: 800, height: 540, borderRadius: 20, background: '#3a2c22', boxShadow: 'inset 0 0 0 8px #4a3a2e'}}>
          <div style={{position: 'absolute', left: 24, top: 110}}><CardR t="RTIC" sub="framework" c={P.rv} /></div>
          {[0, 1].map(i => <div key={i} style={{position: 'absolute', left: 284 + i * 260, top: 110, width: 230, height: 300, borderRadius: 14, border: `3px dashed ${rgba('#ffffff', 0.3)}`}} />)}
          {[['PAC', 'peripheral access crate'], ['HAL', 'hardware abstraction layer']].map(([t, sub], i) => S.on('pick', i * 14) ? <div key={t} style={{position: 'absolute', left: 284 + i * 260, top: 110 - (1 - drops[i]) * 300, opacity: Math.min(1, drops[i] * 2)}}><CardR t={t} sub={sub} c={P.badge} stamp="stm32-rs" /></div> : null)}
        </div>
      </In>
      <In at="rtic" d={20} x={1020} y={830} w={820} from="fade">
        <div style={{fontFamily: FONT, fontSize: 27, fontWeight: 700, color: C.text}}>RTIC: framework only {S.on('pick') ? <span style={{color: P.badge}}>+ PAC + HAL <span style={{fontFamily: MONO}}>(stm32-rs)</span></span> : null}</div>
      </In>
      <Src at="emb" d={20}>RTIC vs. Embassy</Src>
    </>
  );
};

// ================================================================ S0505 Swapping souvenirs
const Sack: React.FC<{name: string; c: string}> = ({name, c}) => (
  <svg width={520} height={520} style={{position: 'absolute', left: 0, top: 0}}>
    <path d="M90,140 Q90,60 260,60 Q430,60 430,140 L460,470 Q460,500 430,500 L90,500 Q60,500 60,470 Z" fill={c} stroke="rgba(0,0,0,0.4)" strokeWidth={4} />
    <path d="M110,150 L410,150 L420,260 L100,260 Z" fill="rgba(0,0,0,0.18)" />
    <path d="M100,150 Q260,230 420,150" fill={c} stroke="rgba(255,255,255,0.25)" strokeWidth={3} strokeDasharray="8 6" />
    <rect x={18} y={250} width={70} height={190} rx={20} fill={c} stroke="rgba(0,0,0,0.35)" strokeWidth={4} />
    <text x={260} y={210} textAnchor="middle" fill="rgba(255,255,255,0.9)" fontFamily={FONT} fontWeight={900} fontSize={36}>{name}</text>
  </svg>
);
export const S0505: React.FC = () => {
  const S = useS();
  const LX = 180, RX = 1100, SY = 330;
  const arc = (p: number, x0: number, x1: number, y: number): [number, number] => [lerp(x0, x1, p), y - Math.sin(p * Math.PI) * 220];
  const m = S.ease('mono', 40, 6), sy = S.ease('sync', 40, 6);
  const [mx, my] = arc(m, RX + 300, LX + 260, SY + 300);
  const [ex, ey] = arc(sy, LX + 300, RX + 240, SY + 300);
  const book = S.ease('ex', 24, 6);
  return (
    <>
      <H at={0} color={P.glass}>Swapping souvenirs</H>
      <In at="sacks" x={140} y={226} w={1640} from="fade">
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.dim}}>exclusive access: <span style={{color: C.text}}>as low as possible, ideally hardware-guarded</span></div>
      </In>
      <In at="sacks" x={LX} y={SY} w={520} h={520} from="up"><Sack name="Embassy" c="#1f6f7a" /></In>
      <In at="sacks" d={8} x={RX} y={SY} w={520} h={520} from="up">
        <Sack name="RTIC" c="#5a3d6e" />
        <div style={{position: 'absolute', left: 150, top: 300, width: 230, padding: '10px 12px', borderRadius: 14, background: '#2a2f36', border: '3px solid #8a93a0', fontFamily: FONT, fontSize: 19, fontWeight: 800, color: C.text, textAlign: 'center'}}>
          <svg width={30} height={34} style={{display: 'block', margin: '0 auto 4px'}}><rect x={3} y={14} width={24} height={18} rx={3} fill={P.amber} /><path d="M8,14 V9 Q15,0 22,9 V14" fill="none" stroke={P.amber} strokeWidth={4} /></svg>
          exclusive access, hardware-guarded
        </div>
      </In>
      {S.on('mono') ? <div style={{position: 'absolute', left: mx - 70, top: my - 40, display: 'flex', alignItems: 'center', gap: 8, background: '#f1ece0', borderRadius: 12, padding: '8px 12px', boxShadow: '0 10px 20px rgba(0,0,0,0.5)'}}>
        <svg width={40} height={40}><circle cx={20} cy={20} r={17} fill="#fff" stroke={P.ink} strokeWidth={3} /><line x1={20} y1={20} x2={20} y2={8} stroke={P.ink} strokeWidth={3} /><line x1={20} y1={20} x2={29} y2={24} stroke={P.ink} strokeWidth={3} /></svg>
        <span style={{fontFamily: MONO, fontSize: 21, fontWeight: 800, color: P.ink}}>rtic-monotonics</span>
      </div> : null}
      {S.on('sync') ? <div style={{position: 'absolute', left: ex - 70, top: ey - 40, display: 'flex', alignItems: 'center', gap: 8, background: '#f1ece0', borderRadius: 12, padding: '8px 12px', boxShadow: '0 10px 20px rgba(0,0,0,0.5)'}}>
        <svg width={40} height={40}><circle cx={14} cy={20} r={10} fill="none" stroke={P.ink} strokeWidth={4} /><circle cx={26} cy={20} r={10} fill="none" stroke={P.ink} strokeWidth={4} /></svg>
        <span style={{fontFamily: MONO, fontSize: 21, fontWeight: 800, color: P.ink}}>embassy-sync</span>
      </div> : null}
      {S.on('sync', 46) ? <div style={{position: 'absolute', left: RX + 330, top: SY + 430, transform: `rotate(5deg) scale(${1.3 - 0.3 * S.sp('sync', 46)})`, background: P.rv, color: '#0d2a23', fontFamily: FONT, fontWeight: 900, fontSize: 21, borderRadius: 8, padding: '6px 12px', whiteSpace: 'nowrap'}}>rtic-sync recommended</div> : null}
      {[LX, RX].map(x => S.on('ex') ? <div key={x} style={{position: 'absolute', left: x - 10, top: SY + 250 - (1 - book) * 120, width: 64, height: 120, borderRadius: 6, background: '#e2b93b', border: '3px solid #7a5c12', opacity: Math.min(1, book * 2), display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <span style={{transform: 'rotate(-90deg)', fontFamily: FONT, fontWeight: 900, fontSize: 20, color: '#3a2a04'}}>examples</span>
      </div> : null)}
      <div style={{position: 'absolute', left: 140, top: 870, display: 'flex', gap: 22}}>
        {[['mono', 'rtic-monotonics → embassy-executor'], ['sync', 'embassy-sync → RTIC (rtic-sync recommended)'], ['ex', 'examples repository']].map(([k, t]) => S.on(k, 30) ? (
          <div key={k} style={{opacity: S.lin(k, 10, 30), fontFamily: FONT, fontSize: 25, fontWeight: 700, color: C.text, background: rgba(C.panel, 0.95), border: `2px solid ${rgba(P.glass, 0.5)}`, borderRadius: 999, padding: '7px 20px', whiteSpace: 'nowrap'}}>{t}</div>
        ) : null)}
      </div>
      <Src at="sacks" d={20}>RTIC vs. Embassy: mixing the two; Awesome RTIC examples</Src>
    </>
  );
};
