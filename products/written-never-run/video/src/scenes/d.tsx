// Chapter 3, numbers and equality: slides 5-1 (track and road), 5-2 (the ramp), 6-1 (pause, then one lap),
// 7-1 (the rulebook set aside) and 7-2 (who has an order).
import React from 'react';
import {uvTranslate} from '@remotion/effects/translate';
import {tint} from '@remotion/effects/tint';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring} from '../kit';
import {Fx} from '../fx';
import {Title, Cap, Note, Strand, paint, clamp01, mix} from '../pl';

// ---------------------------------------------------------------- the running track (u32) and the road (Int)
/** A circular running track: start line at the top, marked 0; the last stretch, marked u32::MAX. ang is the
    runner's angle in degrees clockwise from the start line (360 = back at 0). */
const Track: React.FC<{cx: number; cy: number; r: number; ang?: number; label?: React.ReactNode; o?: number; runner?: boolean; hot?: number}> = ({cx, cy, r, ang = 30, label, o = 1, runner = true, hot = 0}) => {
  const a = (ang - 90) * Math.PI / 180;
  const rx = cx + r * Math.cos(a), ry = cy + r * Math.sin(a);
  const la = (-14 - 90) * Math.PI / 180;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: o}}>
      <Svg>
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#9a5b45" strokeWidth={46} />
        <circle cx={cx} cy={cy} r={r - 12} fill="none" stroke={rgba('#ffffff', 0.35)} strokeWidth={2} />
        <circle cx={cx} cy={cy} r={r + 12} fill="none" stroke={rgba('#ffffff', 0.35)} strokeWidth={2} />
        <line x1={cx} y1={cy - r - 26} x2={cx} y2={cy - r + 26} stroke={C.text} strokeWidth={6} />
        <text x={cx} y={cy - r - 40} fill={C.text} fontFamily={MONO} fontSize={30} fontWeight={700} textAnchor="middle">0</text>
        <line x1={cx + (r - 30) * Math.cos(la)} y1={cy + (r - 30) * Math.sin(la)} x2={cx + (r + 30) * Math.cos(la)} y2={cy + (r + 30) * Math.sin(la)} stroke={rgba(C.amber, 0.9)} strokeWidth={4} strokeDasharray="6 6" />
        <text x={cx + (r + 44) * Math.cos(la) - 12} y={cy + (r + 44) * Math.sin(la) - 8} fill={C.amber} fontFamily={MONO} fontSize={24} fontWeight={700} textAnchor="end">4,294,967,295</text>
        {runner ? <circle cx={rx} cy={ry} r={17} fill={hot ? C.red : C.blue} stroke={C.text} strokeWidth={3} /> : null}
      </Svg>
      {label ? <div style={{position: 'absolute', left: cx - 260, top: cy - 40, width: 520, textAlign: 'center', color: C.text}}>{label}</div> : null}
    </div>
  );
};

/** The straight road to the horizon. The centre line's dashes are a flat strip; scroll > 0 moves them with
    uvTranslate (which doesn't wrap: the strip is offset by less than one dash period, and the far end is
    under the horizon haze). */
const ROAD_W = 560, ROAD_H = 900, PERIOD = 120;
const Road: React.FC<{x: number; y: number; scroll?: number; o?: number; s?: number}> = ({x, y, scroll, o = 1, s = 1}) => {
  const strip = (
    <div style={{position: 'relative', width: ROAD_W, height: ROAD_H, background: 'linear-gradient(180deg, #2b2f38, #3a3f4a)'}}>
      <div style={{position: 'absolute', left: 10, top: 0, width: 8, height: ROAD_H, background: rgba(C.text, 0.7)}} />
      <div style={{position: 'absolute', right: 10, top: 0, width: 8, height: ROAD_H, background: rgba(C.text, 0.7)}} />
      {Array.from({length: Math.ceil(ROAD_H / PERIOD) + 1}, (_, i) => <div key={i} style={{position: 'absolute', left: ROAD_W / 2 - 7, top: i * PERIOD - PERIOD / 2, width: 14, height: 62, borderRadius: 3, background: C.amber}} />)}
    </div>
  );
  return (
    <div style={{position: 'absolute', left: x, top: y, width: ROAD_W * s, height: 540 * s, perspective: 700 * s, opacity: o}}>
      <div style={{position: 'absolute', left: 0, bottom: 0, width: ROAD_W, height: ROAD_H, transform: `scale(${s}) rotateX(66deg)`, transformOrigin: '50% 100%'}}>
        {scroll !== undefined ? <Fx w={ROAD_W} h={ROAD_H} effects={[uvTranslate({v: scroll})]}>{strip}</Fx> : strip}
      </div>
      <div style={{position: 'absolute', left: -40, top: 0, width: ROAD_W * s + 80, height: 150 * s, background: `linear-gradient(180deg, ${C.bg} 30%, ${rgba(C.bg, 0)})`}} />
    </div>
  );
};

const typeTag = (t: string, c: string, shape: 'pill' | 'hex') => (
  <span style={{display: 'inline-block', padding: '4px 16px', borderRadius: shape === 'pill' ? 999 : 4, clipPath: shape === 'hex' ? 'polygon(12% 0, 88% 0, 100% 50%, 88% 100%, 12% 100%, 0 50%)' : undefined, background: rgba(c, 0.2), border: shape === 'pill' ? `2.5px solid ${c}` : undefined, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: c}}>{t}</span>
);

// ---------------------------------------------------------------- 5-1 · track and road
export const S0301: React.FC = () => {
  const S = useS();
  const scroll = S.on('road') ? ((S.f - S.at('road')) * 7 % PERIOD) / ROAD_H : undefined;
  return (
    <>
      <Title at="road">Two kinds of number</Title>
      {S.on('road') ? <Road x={1140} y={250} scroll={scroll} o={S.lin('road', 12)} /> : null}
      <In at="road" d={6} x={1120} y={820} w={600} from="up"><T s={34} w={700} center><span style={{fontFamily: MONO, color: '#f2c38b'}}>5</span> · an <span style={{color: C.violet}}>Int</span> · no maximum</T></In>
      {S.on('track') ? <Track cx={540} cy={530} r={230} ang={18} o={S.lin('track', 12)} label={<T s={30} w={700}><span style={{fontFamily: MONO, color: '#f2c38b'}}>5u32</span><div style={{fontSize: 26, color: C.dim, fontWeight: 600}}>a <span style={{color: '#e6c07b'}}>u32</span></div></T>} /> : null}
      <In at="track" d={30} x={150} y={820} w={780} from="up"><T s={30} w={700} center><span style={{fontFamily: MONO}}>{paint('x + 1u32', 'a')}</span> wraps past the top, back to 0</T></In>
      <Strand n={0} adds={['road']} />
    </>
  );
};

// ---------------------------------------------------------------- 5-2 · the ramp
export const S0302: React.FC = () => {
  const S = useS();
  const climb = S.ease('ramp', 40, 10);
  // the runner leaves the track at the right and climbs the ramp onto the road
  const cx = 420, cy = 720, r = 140;
  const p0 = {x: cx + r, y: cy}, p1 = {x: 1060, y: 600}, p2 = {x: 1290, y: 760};
  const bx = (t: number) => (1 - t) * (1 - t) * p0.x + 2 * (1 - t) * t * p1.x + t * t * p2.x;
  const by = (t: number) => (1 - t) * (1 - t) * p0.y + 2 * (1 - t) * t * p1.y + t * t * p2.y;
  return (
    <>
      <Title at="mix">Lift first</Title>
      <In at="mix" x={100} y={200} w={900} from="up">
        <div style={{display: 'flex', alignItems: 'flex-start', gap: 18, fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.text}}>
          <div style={{textAlign: 'center'}}>x<div style={{marginTop: 6}}>{typeTag('u32', '#e6c07b', 'pill')}</div></div>
          <div>+</div>
          <div style={{textAlign: 'center'}}><span style={{color: '#f2c38b'}}>1</span><div style={{marginTop: 6}}>{typeTag('Int', C.violet, 'hex')}</div></div>
          <div style={{color: C.red, marginLeft: 20, opacity: S.lin('mix', 10, 16)}}>✗</div>
        </div>
      </In>
      <In at="mix" d={22} x={100} y={370} w={760} from="fade"><T s={28} w={700} c={C.red}>a u32 plus an Int: two different types</T></In>
      <In at="ramp" d={50} x={1040} y={200} w={800} from="up">
        <div style={{display: 'flex', alignItems: 'flex-start', gap: 18, fontFamily: MONO, fontSize: 52, fontWeight: 700, color: C.text}}>
          <div style={{textAlign: 'center'}}>x<span style={{color: C.violet}}>@</span><div style={{marginTop: 6}}>{typeTag('Int', C.violet, 'hex')}</div></div>
          <div>+</div>
          <div style={{textAlign: 'center'}}><span style={{color: '#f2c38b'}}>1</span><div style={{marginTop: 6}}>{typeTag('Int', C.violet, 'hex')}</div></div>
          <div style={{color: C.green, marginLeft: 20}}>✓</div>
        </div>
      </In>
      {S.on('ramp') ? <>
        <Track cx={cx} cy={cy} r={r} ang={90} runner={false} o={S.lin('ramp', 12)} />
        <Road x={1080} y={520} s={0.75} o={S.lin('ramp', 12)} />
        <Svg>
          <path d={`M${p0.x},${p0.y} Q${p1.x},${p1.y} ${p2.x},${p2.y}`} fill="none" stroke={rgba(C.violet, 0.8)} strokeWidth={10} strokeLinecap="round" strokeDasharray="1400" strokeDashoffset={1400 * (1 - S.ease('ramp', 16))} />
          <circle cx={bx(climb)} cy={by(climb)} r={17} fill={C.blue} stroke={C.text} strokeWidth={3} />
          {climb > 0.05 ? <text x={bx(climb)} y={by(climb) - 30} fill={C.violet} fontFamily={MONO} fontSize={30} fontWeight={700} textAnchor="middle">x@</text> : null}
        </Svg>
      </> : null}
      <Strand n={1} />
    </>
  );
};

// ---------------------------------------------------------------- 6-1 · pause, then one lap
export const S0303: React.FC = () => {
  const S = useS();
  const step = S.ease('ans', 30, 6);
  const ang = mix(-14, 10, step); // from the last stretch, one step past the start line
  const crossed = ang >= 0;
  return (
    <>
      <In at="q" x={100} y={130} w={1500} from="up">
        <div style={{fontFamily: MONO, fontSize: 46, fontWeight: 700, whiteSpace: 'pre', color: C.text}}>
          {paint('forall<x: u32> x + 1u32 ', 'q')}<span style={{color: S.on('ans') && crossed ? C.red : C.text}}>{'>'}</span>{paint(' x', 'q2')}
        </div>
      </In>
      <Ring x={1720} y={270} />
      {S.on('ans') ? <Track cx={480} cy={560} r={200} ang={ang} hot={crossed ? 1 : 0} o={S.lin('ans', 8)} label={crossed ? <T s={34} w={800} c={C.red}>x + 1u32 = 0</T> : undefined} /> : null}
      <In at="fix" x={900} y={330} w={940} from="right">
        <div style={{padding: '14px 22px', borderRadius: 14, border: `2.5px solid ${C.green}`, background: rgba(C.green, 0.08), fontFamily: MONO, fontSize: 36, fontWeight: 700, whiteSpace: 'pre', width: 'fit-content'}}>{paint('forall<x: u32> x@ + 1 > x@', 'f')}</div>
        <T s={26} w={700} c={C.green} style={{marginTop: 10}}>true: lifted to Int first</T>
      </In>
      <In at="back" x={900} y={540} w={940} from="up">
        <div style={{display: 'flex', gap: 22, alignItems: 'flex-start', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>
          <div style={{textAlign: 'center'}}>list@[i]<div style={{marginTop: 4}}>{typeTag('i32', '#e6c07b', 'pill')}</div></div>
          <div>==</div>
          <div style={{textAlign: 'center'}}><span style={{color: '#f2c38b'}}>0</span><div style={{marginTop: 4}}>{typeTag('Int', C.violet, 'hex')}</div></div>
          <div style={{color: C.red}}>✗</div>
        </div>
      </In>
      <In at="back" d={20} x={900} y={680} w={940} from="up">
        <div style={{display: 'flex', gap: 22, alignItems: 'flex-start', fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>
          <div style={{textAlign: 'center'}}>list@[i]<span style={{color: C.violet}}>@</span><div style={{marginTop: 4}}>{typeTag('Int', C.violet, 'hex')}</div></div>
          <div>==</div>
          <div style={{textAlign: 'center'}}><span style={{color: '#f2c38b'}}>0</span><div style={{marginTop: 4}}>{typeTag('Int', C.violet, 'hex')}</div></div>
          <div style={{color: C.green}}>✓</div>
        </div>
      </In>
      <Strand n={1} />
    </>
  );
};

// ---------------------------------------------------------------- 7-1 · the rulebook set aside
const Val: React.FC<{x: number; y: number; name: string; o?: number}> = ({x, y, name, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 380, opacity: o}}>
    <div style={{padding: '18px 22px', borderRadius: 16, background: C.panel2, border: `3px solid ${C.blue}`, fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.text, textAlign: 'center', whiteSpace: 'nowrap', boxShadow: '0 16px 40px rgba(0,0,0,0.45)'}}>{paint('Point { x: 3, y: 4 }', name)}</div>
    <div style={{textAlign: 'center', marginTop: 8, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.dim}}>{name}</div>
  </div>
);
export const S0304: React.FC = () => {
  const S = useS();
  const aside = S.ease('aside', 26);
  const merge = S.ease('merge', 28);
  const bookX = mix(770, 1430, aside), bookY = mix(400, 640, aside);
  const book = (
    <div style={{position: 'relative', width: 380, height: 230, borderRadius: 10, background: 'linear-gradient(90deg, #7a4a2e 0 8%, #b07a4c 8% 100%)', boxShadow: '0 16px 40px rgba(0,0,0,0.5)', border: '3px solid #5a3420'}}>
      <div style={{position: 'absolute', left: 48, top: 30, width: 300, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#fff3df', lineHeight: 1.35}}>impl PartialEq<br />for Point</div>
      <div style={{position: 'absolute', left: 48, top: 130, width: 300, fontFamily: FONT, fontSize: 22, fontWeight: 600, color: rgba('#fff3df', 0.85)}}>the author's own rule for ==</div>
    </div>
  );
  return (
    <>
      <Title at="two">What == means</Title>
      <Val x={mix(260, 590, merge)} y={430} name="a" o={1} />
      <Val x={mix(1280, 590, merge)} y={430} name="b" o={1 - 0.999 * (merge > 0.98 ? 1 : 0)} />
      <In at="two" d={6} x={0} y={0} from="fade">
        <div style={{position: 'absolute', left: bookX, top: bookY, transform: `rotate(${aside * 8}deg)`}}>
          {aside > 0 ? <Fx w={380} h={230} effects={[tint({color: '#8d939e', amount: 0.85 * aside})]}>{book}</Fx> : book}
        </div>
      </In>
      <In at="two" d={14} x={100} y={260} w={1720} from="fade" out="aside"><T s={32} w={700} c={C.dim} center>in code: <span style={{fontFamily: MONO, color: C.text}}>a == b</span> calls the rulebook</T></In>
      <In at="aside" d={14} x={100} y={260} w={1720} from="fade"><T s={32} w={700} c={C.violet} center>in Pearlite: <span style={{fontFamily: MONO}}>a == b</span> means the same value</T></In>
      <In at="merge" d={26} x={540} y={680} w={480} from="pop"><T s={30} w={800} c={C.green} center>one value: equal</T></In>
      <Cap at="merge" d={36} y={800} s={28} c={C.dim}>for any type, with or without PartialEq</Cap>
      <Strand n={1} adds={['aside']} />
    </>
  );
};

// ---------------------------------------------------------------- 7-2 · who has an order
const ORDERED = ['u32', 'Int', 'Seq<T>', 'bool', '(A, B)'];
export const S0305: React.FC = () => {
  const S = useS();
  const items = [...ORDERED, 'your type'];
  return (
    <>
      <Title at="row">Comparison needs an order</Title>
      <In at="row" x={100} y={210} w={1720} from="up"><div style={{fontFamily: MONO, fontSize: 64, fontWeight: 700, textAlign: 'center', color: C.text}}>a <span style={{color: C.amber}}>{'<'}</span> b</div></In>
      {items.map((t, i) => {
        const x = 130 + i * 280;
        const mine = i === items.length - 1;
        const o = S.ease('order', 14, i * 5);
        return (
          <React.Fragment key={t}>
            <In at="row" d={6 + i * 4} x={x} y={380} w={240} from="up">
              <div style={{textAlign: 'center', padding: '14px 0', borderRadius: 14, background: C.panel2, border: `2.5px solid ${mine ? C.dim : '#e6c07b'}`, fontFamily: mine ? FONT : MONO, fontSize: 30, fontWeight: 700, color: mine ? C.dim : C.text}}>{t}</div>
            </In>
            {!mine && o > 0 ? (
              <Svg>
                <g opacity={o}>
                  <line x1={x + 30} y1={520} x2={x + 210} y2={520} stroke={C.green} strokeWidth={4} />
                  {[0, 1, 2, 3, 4].map(k => <line key={k} x1={x + 30 + k * 45} y1={520} x2={x + 30 + k * 45} y2={k % 2 ? 506 : 498} stroke={C.green} strokeWidth={4} />)}
                </g>
              </Svg>
            ) : null}
          </React.Fragment>
        );
      })}
      <In at="order" d={34} x={130 + 5 * 280 - 160} y={500} w={560} from="up">
        <div style={{textAlign: 'center'}}>
          <div style={{fontFamily: MONO, fontSize: 21, fontWeight: 700, color: C.teal}}>#[derive(PartialOrdLogic)]</div>
          <div style={{fontFamily: FONT, fontSize: 21, fontWeight: 600, color: C.dim}}>or impl PartialOrdLogic</div>
        </div>
      </In>
      <Cap at="order" d={10} y={680} s={30}>a logical order: the logical counterpart of PartialOrd</Cap>
      <Strand n={2} />
    </>
  );
};
