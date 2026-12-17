// Cold open and simple types: slides 1-1, 1-2, 2-1, 3-1, 3-2, 4-1, 4-2.
import React from 'react';
import {lightTrail} from '@remotion/effects/light-trail';
import {scale} from '@remotion/effects/scale';
import {C, FONT, MONO, rgba, useS, In, T, Svg} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, geo, ly, Mark, Head, Cap, mix, clamp01, bell} from '../base';
import {Ledger, INCR, CALLER} from '../motifs';

// ---------------------------------------------------------------- 1-1 · the write that travels (lightTrail)
const IX = 120, IY = 210, IW = 820, IS = 30, CY = 600;
const Opening: React.FC<{dimAll?: number; at?: string | number}> = ({dimAll = 0, at = 'code'}) => (
  <>
    <Src x={IX} y={IY} w={IW} s={IS} title="incr.rs · for example" lines={INCR} at={at} dimAll={dimAll} />
    <Src x={IX} y={CY} w={IW} s={IS} title="caller · for example" lines={CALLER} at={at} d={at === 0 ? 0 : 30} dimAll={dimAll} />
  </>
);
export const S0001: React.FC = () => {
  const S = useS();
  const g = geo(IS, true);
  // the 6 leaves `*x += 1` (incr line 3) and lands on the `a` in `incr(&mut a)` (caller line 1)
  const x0 = IX + g.padL + 11 * g.cw, y0 = IY + ly(IS, 3) + g.lh / 2;
  const x1 = IX + g.padL + 10.5 * g.cw, y1 = CY + ly(IS, 1) + g.lh / 2;
  const p = S.ease('how', 40, 10);
  const go = S.on('how', 10);
  const bx = mix(x0, x1, p) + Math.sin(p * Math.PI) * 280, by = mix(y0, y1, p);
  const land = S.lin('how', 10, 52);
  return (
    <>
      <Opening />
      <Mark x={IX + IW + 24} y={CY + ly(IS, 2) - 2} at="tick" s={58} label="proved" />
      {go ? (
        <Fx x={0} y={0} w={1920} h={1080} effects={[lightTrail({direction: Math.atan2(y0 - y1, x0 - x1) * 180 / Math.PI + (p < 0.5 ? -40 : 30), distance: 230, intensity: 2 * (1 - land), decay: 0.9, color: C.gold, threshold: 0.2})]}>
          <div style={{position: 'absolute', left: bx - 26, top: by - 34, fontFamily: MONO, fontSize: 56, fontWeight: 800, color: C.gold, opacity: 1 - land}}>6</div>
        </Fx>
      ) : null}
      <In at="how" d={4} x={1060} y={300} w={760} from="right">
        <div style={{borderRadius: 18, border: `2px dashed ${rgba(C.violet, 0.6)}`, background: rgba(C.violet, 0.06), padding: '26px 30px', color: C.text}}>
          <T s={26} w={800} c={C.violet} style={{letterSpacing: 2, textTransform: 'uppercase'}}>in logic</T>
          <T s={34} w={600} style={{marginTop: 12}}>no memory · no addresses</T>
          <T s={34} w={600} style={{marginTop: 4}}>nothing to point at</T>
        </div>
      </In>
      <In at="how" d={60} x={1060} y={560} w={760} from="up"><T s={40} w={800} c={C.gold}>So how did the write reach <span style={{fontFamily: MONO}}>a</span>?</T></In>
    </>
  );
};

// ---------------------------------------------------------------- 1-2 · title
export const S0002: React.FC = () => {
  const S = useS();
  const dm = 0.8 * S.lin('dim', 20);
  const ttl = S.sp('title');
  const badges = ['u32', '&T', 'struct', '&mut T'];
  return (
    <>
      <div style={{opacity: 1 - 0.6 * S.lin('title', 14)}}><Opening dimAll={dm} at={0} /></div>
      {S.on('title') ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', opacity: Math.min(1, ttl * 1.6), transform: `translateY(${(1 - ttl) * 30}px)`}}>
          <T s={124} w={800} center lh={1}>The Last Value Written</T>
          <T s={42} w={600} c={C.dim} center style={{marginTop: 22}}>How Creusot sees your types</T>
        </div>
      ) : null}
      {badges.map((b, i) => {
        if (!S.on('stops', i * 9)) return null;
        const sp = S.sp('stops', i * 9);
        const last = i === 3;
        const dimmed = !last && S.on('stops', 70) ? 1 - 0.55 * S.lin('stops', 14, 70) : 1;
        return (
          <div key={b} style={{position: 'absolute', left: 520 + i * 230, top: 640, width: 200, textAlign: 'center', opacity: Math.min(1, sp * 1.5) * dimmed, transform: `scale(${(0.7 + 0.3 * sp) * (last ? 1.18 : 1)})`}}>
            <span style={{display: 'inline-block', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: last ? C.violet : '#e6c07b', border: `2.5px solid ${last ? C.violet : rgba('#e6c07b', 0.7)}`, borderRadius: 12, padding: '8px 18px', background: rgba(last ? C.violet : '#e6c07b', 0.1)}}>{b}</span>
          </div>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- 2-1 · chalk outlines
const LINE_Y = 560;
const BLOCKS = ['u32', '[T]', '&T', '&mut T'];
export const S0101: React.FC = () => {
  const S = useS();
  const lineP = S.ease('line', 20);
  return (
    <>
      <div style={{position: 'absolute', left: 0, top: LINE_Y, width: 1460 * lineP, height: 1080 - LINE_Y - 50, background: 'linear-gradient(180deg, #2a3038, #23282f)', opacity: 0.9}} />
      <div style={{position: 'absolute', left: 0, top: LINE_Y - 2, width: 1460 * lineP, height: 4, background: C.dim}} />
      <In at="line" x={100} y={LINE_Y - 64} from="fade"><T s={30} w={800} c={C.dim} style={{letterSpacing: 3, textTransform: 'uppercase'}}>Rust</T></In>
      <In at="line" x={100} y={LINE_Y + 22} from="fade"><T s={30} w={800} c={C.violet} style={{letterSpacing: 3, textTransform: 'uppercase'}}>logic</T></In>
      {BLOCKS.map((b, i) => {
        const mut = i === 3;
        const drop = mut ? S.ease('drop', 26, 3 * 16) : S.ease('drop', 26, i * 16);
        const y = mut ? mix(270, LINE_Y - 65, drop) : mix(270, 720, drop);
        const outl = mut ? 0 : clamp01((drop - 0.42) / 0.2);
        const stuck = mut ? S.lin('stuck', 10) : 0;
        const x = 300 + i * 280;
        return (
          <div key={b} style={{position: 'absolute', left: x, top: y, width: 220, height: 130, opacity: S.lin('line', 12, 10)}}>
            <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: 'linear-gradient(180deg, #4a5160, #323844)', boxShadow: '0 10px 0 #20242c, 0 22px 34px rgba(0,0,0,0.5)', border: `3px solid ${mut ? rgba(C.red, stuck) : 'transparent'}`, opacity: 1 - outl}} />
            <svg width={220} height={130} style={{position: 'absolute', left: 0, top: 0, opacity: outl}}>
              <rect x={3} y={3} width={214} height={124} rx={14} fill="none" stroke="#ecebe4" strokeWidth={3.5} strokeDasharray="14 5 3 5" strokeLinecap="round" />
            </svg>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: outl > 0.5 ? '#ecebe4' : '#e6c07b'}}>{b}</div>
          </div>
        );
      })}
      <In at="stuck" d={8} x={1140} y={420} w={300} from="fade"><T s={26} w={700} c={C.red}>not so easily</T></In>
      <Ledger stage={0} enter="ledger" />
    </>
  );
};

// ---------------------------------------------------------------- 3-1 · buffer stops (scale)
const RAIL_Y = 470, RL = 300, RR = 1140, MID = 720;
const BufferStop: React.FC<{x: number; flip?: boolean; fall: number}> = ({x, flip, fall}) => (
  <div style={{position: 'absolute', left: x - 40, top: RAIL_Y - 96 + fall * 260, width: 80, height: 120, opacity: 1 - fall, transform: `rotate(${(flip ? -1 : 1) * fall * 50}deg)`}}>
    <svg width={80} height={120}>
      <rect x={30} y={10} width={20} height={100} fill="#8a3b3b" />
      <rect x={10} y={30} width={60} height={22} rx={6} fill="#d9d4c7" stroke="#8a3b3b" strokeWidth={3} />
      <circle cx={flip ? 72 : 8} cy={41} r={10} fill="#e0b25a" />
      <rect x={18} y={60} width={44} height={10} fill="#e9e3d4" />
    </svg>
  </div>
);
export const S0102: React.FC = () => {
  const S = useS();
  const fall = S.ease('unbolt', 18);
  const st = S.ease('unbolt', 40, 20);
  const k = 1 + 2.4 * st;
  return (
    <>
      <Head at="rail">Numbers</Head>
      <In at="rail" x={0} y={0} w={1440} h={1080} from="fade">
        <Fx x={0} y={RAIL_Y - 30} w={1440} h={60} effects={st > 0 ? [scale({scale: k, vertical: false})] : []}>
          <div style={{position: 'absolute', left: RL, top: 22, width: RR - RL, height: 8, background: '#9aa3b5', borderRadius: 4}} />
          <div style={{position: 'absolute', left: RL, top: 38, width: RR - RL, height: 4, background: rgba('#9aa3b5', 0.6)}} />
          {Array.from({length: 22}, (_, i) => <div key={i} style={{position: 'absolute', left: RL + 10 + i * 38, top: 14, width: 10, height: 34, background: '#5b4636', borderRadius: 2}} />)}
        </Fx>
        <BufferStop x={RL - 30} fall={fall} />
        <BufferStop x={RR + 30} flip fall={fall} />
        <div style={{position: 'absolute', left: 540, top: RAIL_Y - 66, width: 70, height: 44, borderRadius: 10, background: C.blue, boxShadow: '0 8px 16px rgba(0,0,0,0.4)'}} />
        <div style={{position: 'absolute', left: RL - 80, top: RAIL_Y + 70, width: 160, textAlign: 'center', fontFamily: MONO, fontSize: 30, color: C.text, opacity: 1 - fall}}>0</div>
        <div style={{position: 'absolute', left: RR - 300, top: RAIL_Y + 70, width: 600, textAlign: 'center', fontFamily: MONO, fontSize: 30, color: C.text, opacity: 1 - fall, whiteSpace: 'nowrap'}}>2³² − 1 = 4,294,967,295</div>
        <div style={{position: 'absolute', left: MID - 200, top: RAIL_Y - 170, width: 400, textAlign: 'center', fontFamily: MONO, fontSize: 52, fontWeight: 700, color: '#e6c07b', opacity: 1 - st}}>u32</div>
        <div style={{position: 'absolute', left: MID - 200, top: RAIL_Y - 170, width: 400, textAlign: 'center', fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.violet, opacity: st}}>Int</div>
        <div style={{position: 'absolute', left: MID - 400, top: RAIL_Y + 150, width: 800, textAlign: 'center', opacity: S.lin('unbolt', 12, 50)}}>
          <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.violet}}>x@</span>
          <span style={{fontFamily: FONT, fontSize: 34, fontWeight: 600, color: C.dim}}>  :  the unbounded integer</span>
        </div>
      </In>
      <Ledger stage={1} at="ledger" />
    </>
  );
};

// ---------------------------------------------------------------- 3-2 · the other scalars: hanging tags
const TagCard: React.FC<{k: string; x: number; title: string; children: React.ReactNode}> = ({k, x, title, children}) => {
  const S = useS();
  if (!S.on(k)) return null;
  const sw = S.sp(k, 0, {damping: 7, stiffness: 70});
  const ang = (1 - sw) * -28;
  return (
    <div style={{position: 'absolute', left: x, top: 230, width: 380, height: 520, transformOrigin: '190px 0px', transform: `rotate(${ang}deg)`, opacity: Math.min(1, S.lin(k, 8) * 1.4)}}>
      <div style={{position: 'absolute', left: 188, top: 0, width: 3, height: 60, background: C.dim}} />
      <div style={{position: 'absolute', left: 0, top: 60, width: 380, height: 440, boxSizing: 'border-box', borderRadius: 22, background: '#ece6d6', border: '3px solid #c9bfa6', boxShadow: '0 18px 40px rgba(0,0,0,0.5)', padding: '48px 28px 24px', color: '#2b2d33'}}>
        <div style={{position: 'absolute', left: 175, top: 16, width: 30, height: 30, borderRadius: 99, background: C.bg, border: '3px solid #c9bfa6'}} />
        <div style={{fontFamily: MONO, fontSize: 46, fontWeight: 700, textAlign: 'center', color: '#7a5a1a'}}>{title}</div>
        <div style={{marginTop: 30}}>{children}</div>
      </div>
    </div>
  );
};
export const S0103: React.FC = () => {
  const bits = Array.from({length: 64}, (_, i) => (i === 0 ? '#c0504d' : i < 12 ? '#c99a2e' : '#4f7fc0'));
  return (
    <>
      <Head at="bool">The other scalars</Head>
      <TagCard k="bool" x={110} title="bool">
        <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, textAlign: 'center', lineHeight: 1.6}}>true<br /><span style={{color: '#8a8f99', fontSize: 30}}>or</span><br />false</div>
      </TagCard>
      <TagCard k="char" x={540} title="char">
        <div style={{fontFamily: MONO, fontSize: 90, fontWeight: 700, textAlign: 'center'}}>'A'</div>
        <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 600, textAlign: 'center', marginTop: 16}}>code point <span style={{fontFamily: MONO}}>65</span></div>
      </TagCard>
      <TagCard k="float" x={970} title="f32, f64">
        <div style={{display: 'grid', gridTemplateColumns: 'repeat(16, 1fr)', gap: 3}}>
          {bits.map((c, i) => <div key={i} style={{height: 20, background: c, borderRadius: 2}} />)}
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: FONT, fontSize: 21, fontWeight: 700, marginTop: 14}}>
          <span style={{color: '#c0504d'}}>sign</span><span style={{color: '#c99a2e'}}>exponent</span><span style={{color: '#4f7fc0'}}>fraction</span>
        </div>
        <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 800, textAlign: 'center', marginTop: 26}}>IEEE float</div>
      </TagCard>
      <Cap at="same" y={850} w={1340} c={C.dim} s={32}>same name · same range · same behaviour</Cap>
      <Ledger stage={2} at="same" />
    </>
  );
};

// ---------------------------------------------------------------- 4-1 · the clearance bar
const TX = 300, TY = 440, TS = 110, TG = 18, VALS = ['3', '1', '4', '1', '5'];
export const S0104: React.FC = () => {
  const S = useS();
  const br = S.ease('braces', 16) * (1 - S.ease('seq', 18));
  const lift = S.ease('seq', 18);
  return (
    <>
      <Head at="tiles">Slices and arrays</Head>
      {VALS.map((v, i) => S.on('tiles', i * 6) ? (
        <div key={i} style={{position: 'absolute', left: TX + i * (TS + TG) + (1 - S.sp('tiles', i * 6)) * -60, top: TY, width: TS, height: TS, opacity: Math.min(1, S.sp('tiles', i * 6) * 1.5), boxSizing: 'border-box', borderRadius: 14, background: C.panel2, border: `3px solid ${rgba('#e6c07b', 0.8)}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 48, fontWeight: 700, color: C.text}}>{v}</div>
      ) : null)}
      <In at="bar" x={1180} y={300} from="down">
        <div style={{position: 'relative', width: 60, height: 400}}>
          <div style={{position: 'absolute', left: 10, top: 0, width: 36, height: 400, borderRadius: 8, background: 'repeating-linear-gradient(180deg, #e0b25a 0 40px, #2a2d35 40px 80px)', boxShadow: '0 10px 24px rgba(0,0,0,0.5)'}} />
        </div>
      </In>
      <In at="bar" d={8} x={1000} y={230} w={420} from="fade"><T s={28} w={700} c={C.gold} center>length fits a <span style={{fontFamily: MONO}}>usize</span></T></In>
      {br > 0 ? (
        <div style={{opacity: br}}>
          <div style={{position: 'absolute', left: TX - 190, top: TY - 70, fontFamily: MONO, fontSize: 200, fontWeight: 300, color: C.violet, lineHeight: 1}}>{'{'}</div>
          <div style={{position: 'absolute', left: TX + 5 * (TS + TG) + 4, top: TY - 70, fontFamily: MONO, fontSize: 200, fontWeight: 300, color: C.violet, lineHeight: 1}}>{'}'}</div>
          <div style={{position: 'absolute', left: TX, top: TY - 60, fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.violet}}>elts: seq</div>
          <div style={{position: 'absolute', left: TX - 80, top: TY + 170, width: 820, fontFamily: MONO, fontSize: 26, color: C.dim}}>slice: a record · invariant: length in bounds</div>
        </div>
      ) : null}
      {lift > 0 ? (
        <>
          <div style={{position: 'absolute', left: TX, top: TY - 90, fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.violet, opacity: lift}}>v@ : Seq&lt;T&gt;</div>
          <div style={{position: 'absolute', left: TX, top: TY + 160, width: 900, fontFamily: MONO, fontSize: 30, color: C.text, opacity: S.lin('seq', 12, 30)}}>v@[i] · v@.len()</div>
          <div style={{position: 'absolute', left: TX, top: TY + 215, width: 900, fontFamily: FONT, fontSize: 28, fontWeight: 600, color: C.dim, opacity: S.lin('seq', 12, 40)}}>an array <span style={{fontFamily: MONO}}>[T; N]</span> is the same type</div>
        </>
      ) : null}
      <Ledger stage={3} at="seq" />
    </>
  );
};

// ---------------------------------------------------------------- 4-2 · the tin
export const S0105: React.FC = () => {
  const S = useS();
  const peel = S.ease('label', 34);
  const CX = 430, CYY = 280, CW = 340, CH = 440;
  return (
    <>
      <Head at="tin">Vectors</Head>
      <In at="tin" x={CX} y={CYY} from="up">
        <svg width={CW} height={CH + 40} style={{overflow: 'visible'}}>
          <defs>
            <linearGradient id="tin" x1="0" x2="1"><stop offset="0" stopColor="#6d7480" /><stop offset="0.35" stopColor="#c9cdd4" /><stop offset="0.6" stopColor="#8e949e" /><stop offset="1" stopColor="#5a606a" /></linearGradient>
          </defs>
          <rect x={0} y={30} width={CW} height={CH - 30} fill="url(#tin)" />
          <ellipse cx={CW / 2} cy={CH} rx={CW / 2} ry={28} fill="#5a606a" />
          <ellipse cx={CW / 2} cy={30} rx={CW / 2} ry={28} fill="#b4b9c1" stroke="#7a808a" strokeWidth={3} />
          <ellipse cx={CW / 2} cy={30} rx={CW / 2 - 18} ry={20} fill="none" stroke="#8e949e" strokeWidth={2} />
          {[0, 1, 2].map(i => <line key={i} x1={0} x2={CW} y1={70 + i * 10} y2={70 + i * 10} stroke={rgba('#000', 0.15)} strokeWidth={2} />)}
        </svg>
      </In>
      {S.on('tin') ? (
        <div style={{position: 'absolute', left: CX - 4 + peel * 560, top: CYY + 140 - peel * 30, width: CW + 8 + peel * 180, height: 220 + peel * 60, transform: `rotate(${-3 * bell(peel) + peel * -2}deg)`, transformOrigin: '0 50%', boxSizing: 'border-box', borderRadius: 10, background: '#e9dfc4', border: '3px solid #b59b62', boxShadow: `0 ${10 + 20 * peel}px ${24 + 20 * peel}px rgba(0,0,0,${0.35 + 0.2 * peel})`, padding: '22px 26px', color: '#2b2d33', opacity: S.lin('tin', 10)}}>
          <div style={{fontFamily: MONO, fontSize: 40, fontWeight: 800, color: '#7a2f2f'}}>Vec&lt;T&gt;</div>
          {peel < 0.4 ? <div style={{fontFamily: FONT, fontSize: 26, fontWeight: 600, marginTop: 14, opacity: 1 - peel * 2.5}}>a library struct · fields out of sight</div> : null}
          {peel > 0.4 ? (
            <div style={{opacity: (peel - 0.4) / 0.6}}>
              <div style={{display: 'flex', gap: 12, marginTop: 16}}>
                {VALS.map((v, i) => <div key={i} style={{width: 70, height: 70, borderRadius: 10, border: '3px solid #b59b62', background: '#f6f0e0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700}}>{v}</div>)}
              </div>
              <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, marginTop: 16, color: '#4b3a8c'}}>@ : Seq&lt;T&gt;</div>
            </div>
          ) : null}
        </div>
      ) : null}
      <Cap at="cap" y={850} w={1340} c={C.dim} s={34}>specs see the label, not the tin</Cap>
      <Ledger stage={3} />
    </>
  );
};
