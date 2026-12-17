// Scenes for section 4: Who needs it (S4-1, S4-2, S4-3)
import React from 'react';
import {C, MONO, rgba, useS, In, H, Svg} from '../kit';
import {Illus} from '../fx';
import {Lb, Pill, Arm, lerp, clamp01, mix, txt} from '../motifs';

// S4-1: a float held down by risk ballast, released by V&V
export const F10: React.FC = () => {
  const S = useS();
  const up1 = S.ease('12.88s', 22);
  const box = S.ease('7.28s', 26);
  const drop = S.ease('10.48s', 22);
  const count = S.ease('15.84s', S.at('19.08s') - S.at('15.84s'));
  const dimStats = S.ease('s3', 16);
  const rel = S.ease('31.92s', 12);
  const fall = S.ease('31.92s', 30, 4);
  const rise = S.ease('31.92s', S.at('33.04s') - S.at('31.92s') + 6, 2);
  const FX = 960, SURF = 620, FY = lerp(860, SURF + 46, rise);
  const ballastY = lerp(FY + 110, 1150, fall);
  return (
    <>
      <H color={C.blue} at="2.00s">Who needs it?</H>
      {/* industry: the product goes out to the customer */}
      <div style={{position: 'absolute', inset: 0, transform: `translateY(${-760 * up1}px)`, opacity: 1 - up1}}>
        <Svg>
          <g opacity={S.ease('3.84s', 14)}>
            <path d="M160,780 L160,560 L260,500 L260,560 L360,500 L360,560 L460,500 L460,780 Z" fill={rgba(C.blue, 0.1)} stroke={C.blue} strokeWidth={4} strokeLinejoin="round" />
            <rect x={400} y={420} width={36} height={90} fill={rgba(C.blue, 0.1)} stroke={C.blue} strokeWidth={4} />
            <rect x={270} y={680} width={80} height={100} fill="none" stroke={C.blue} strokeWidth={3} />
          </g>
          {S.on('7.28s') ? (
            <g transform={`translate(${lerp(500, 1150, box)},680)`}>
              <rect x={-60} y={-60} width={120} height={100} rx={8} fill={rgba(C.blue, 0.2)} stroke={C.blue} strokeWidth={4} />
              <path d="M-60,-30 L60,-30 M0,-60 L0,-30" stroke={C.blue} strokeWidth={3} />
            </g>
          ) : null}
        </Svg>
        <Lb at="3.84s" x={160} y={800} s={34} c={C.blue}>industry</Lb>
        {S.on('7.28s') ? <div style={{position: 'absolute', left: lerp(500, 1150, box) - 60, top: 740, ...txt(28, 600, C.dim), opacity: S.ease('7.28s', 10)}}>product</div> : null}
        <In at="5.04s" x={1360} y={630} from="right"><Pill c={C.slate} s={34}>customer</Pill></In>
        <In at="8.56s" x={1060} y={510} from="pop"><Pill c={C.gold} s={30}>meets expectations</Pill></In>
        {(
          <In at="7.28s" d={10} x={1090} y={430 + 420 * drop} style={{opacity: 1 - drop}} from="fade"><Pill c={C.red} s={30}>lawsuit</Pill></In>
        )}
      </div>
      {/* autonomy already pays */}
      <div style={{position: 'absolute', inset: 0, opacity: 1 - 0.65 * dimStats}}>
        {S.on('15.84s') ? (
          <>
            <div style={{position: 'absolute', left: 160, top: 300, width: 900 * count, height: 64, borderRadius: 12, background: rgba(C.teal, 0.75)}} />
            <div style={{position: 'absolute', left: 160, top: 384, ...txt(52, 800, C.teal)}}>
              {(3.9 * count).toFixed(1)} million robot vacuums
            </div>
            <div style={{position: 'absolute', left: 160, top: 454, ...txt(30, 600, C.dim), opacity: S.ease('16.88s', 12)}}>one brand · first nine months of <span style={{fontFamily: MONO}}>2021</span></div>
          </>
        ) : null}
        <Svg>
          <g opacity={S.ease('20.88s', 12)}>
            <rect x={1250} y={410} width={170} height={12} rx={6} fill={C.blue} />
            <Arm x={1335} y={400} s={1.3} a1={-140} a2={-60} c={C.blue} />
          </g>
          <g opacity={S.ease('22.00s', 12)}><Arm x={1620} y={420} s={1.5} a1={-70} a2={80} c={C.blue} /></g>
        </Svg>
        <Lb at="20.88s" x={1235} y={450} w={200} s={28} c={C.text} center wt={600}>milking robots</Lb>
        <Lb at="22.00s" x={1510} y={450} w={220} s={28} c={C.text} center wt={600}>industrial arms</Lb>
      </div>
      {/* the ballast of risk */}
      <Svg>
        {S.on('23.92s') ? (
          <g opacity={S.ease('23.92s', 14)}>
            <rect x={560} y={SURF} width={800} height={1000 - SURF} rx={10} fill={rgba(C.panel2, 0.55)} />
          </g>
        ) : null}
        {S.on('26.60s') ? <line x1={560} y1={SURF} x2={1360} y2={SURF} stroke={C.gold} strokeWidth={4} strokeDasharray="14 10" opacity={S.ease('26.60s', 12)} /> : null}
        {S.on('29.28s') ? (
          <g opacity={S.ease('29.28s', 12)}>
            <line x1={FX} y1={FY + 40} x2={FX} y2={rel > 0.5 ? FY + 70 : ballastY - 30} stroke={C.slate} strokeWidth={3} />
            <g opacity={1 - fall * 0.8}>
              <path d={`M${FX - 50},${ballastY - 30} L${FX + 50},${ballastY - 30} L${FX + 64},${ballastY + 30} L${FX - 64},${ballastY + 30} Z`} fill={rgba(C.red, 0.3)} stroke={C.red} strokeWidth={4} />
              <text x={FX} y={ballastY + 10} textAnchor="middle" fill={C.text} fontSize={26} fontWeight={800} fontFamily="Figtree, sans-serif">risk</text>
            </g>
          </g>
        ) : null}
        {S.on('31.92s') ? (
          <g opacity={S.ease('31.92s', 8) * (1 - S.ease('33.04s', 14, 10))}>
            <rect x={FX - 40} y={FY + 58} width={80} height={24} rx={12} fill={rgba(C.teal, 0.3)} stroke={C.teal} strokeWidth={3} transform={`rotate(${-30 * rel} ${FX - 40} ${FY + 70})`} />
          </g>
        ) : null}
        {S.on('23.92s') ? (
          <g opacity={S.ease('23.92s', 12)}>
            <rect x={FX - 110} y={FY - 40} width={220} height={80} rx={40} fill={rgba(C.gold, 0.22)} stroke={C.gold} strokeWidth={4} />
            <text x={FX} y={FY + 10} textAnchor="middle" fill={C.gold} fontSize={32} fontWeight={800} fontFamily="Figtree, sans-serif">investment</text>
          </g>
        ) : null}
      </Svg>
      <Lb at="23.92s" x={580} y={SURF + 14} s={26} c={C.dim} wt={600}>venture capital</Lb>
      <Lb at="26.60s" x={1370} y={SURF - 22} s={32} c={C.gold}>return</Lb>
      <Lb at="31.92s" x={1060} y={SURF + 150} s={34} c={C.teal}>V&V</Lb>
      <Lb at="23.92s" x={1370} y={960} s={22} c={C.dim} wt={700} style={{letterSpacing: 2, textTransform: 'uppercase'}}>illustration</Lb>
    </>
  );
};

// S4-2: the same echo pinged in five different waters
const WATERS: {t: string; f: string}[] = [
  {t: 'shallow', f: rgba(C.blue, 0.16)}, {t: 'deep', f: rgba(C.blue, 0.04)}, {t: 'murky', f: rgba(C.amber, 0.08)},
  {t: 'cold', f: rgba(C.slate, 0.12)}, {t: 'strong current', f: rgba(C.teal, 0.05)},
];
const Water: React.FC<{x: number; y: number; w: number; h: number; ping: number[]; fill: string; id: string; current?: boolean; ring?: number; o?: number}> = ({x, y, w, h, ping, fill, id, current, ring = 0, o = 1}) => {
  const ex = x + 0.13 * w, tx = x + 0.86 * w, cy = y + 0.4 * h, D = tx - ex;
  const trY = y + 0.82 * h, mk = x + 0.5 * w;
  const blips = ping.filter(p => p >= 1).length;
  return (
    <g opacity={o}>
      <clipPath id={id}><rect x={x} y={y} width={w} height={h} rx={14} /></clipPath>
      <rect x={x} y={y} width={w} height={h} rx={14} fill={fill} stroke={C.line} strokeWidth={3} />
      <g clipPath={`url(#${id})`}>
        {current ? [0, 1, 2].map(i => <path key={i} d={`M${x + 0.2 * w},${y + 0.18 * h + i * 0.18 * h} l${0.5 * w},0 l-12,-8 m12,8 l-12,8`} stroke={rgba(C.amber, 0.6)} strokeWidth={3} fill="none" />) : null}
        {ping.map((p, i) => p > 0 && p < 1 ? (
          p < 0.5 ? <circle key={i} cx={ex} cy={cy} r={D * p * 2} fill="none" stroke={rgba(C.blue, 0.8)} strokeWidth={3} />
            : <circle key={i} cx={tx} cy={cy} r={D * (p - 0.5) * 2} fill="none" stroke={C.teal} strokeWidth={4} />
        ) : null)}
      </g>
      <rect x={ex - 16} y={cy - 16} width={32} height={32} rx={8} fill={rgba(C.blue, 0.3)} stroke={C.blue} strokeWidth={3} />
      <path d={`M${tx},${cy - 22} L${tx + 18},${cy} L${tx},${cy + 22} L${tx - 18},${cy} Z`} fill={rgba(C.slate, 0.25)} stroke={C.slate} strokeWidth={3} />
      <line x1={x + 0.1 * w} y1={trY} x2={x + 0.9 * w} y2={trY} stroke={C.line} strokeWidth={3} />
      <line x1={mk} y1={trY - 18} x2={mk} y2={trY + 18} stroke={C.gold} strokeWidth={4} />
      {blips > 0 ? <circle cx={mk} cy={trY} r={11} fill={C.teal} stroke="#eafffb" strokeWidth={2} /> : null}
      {ring > 0 ? <circle cx={mk} cy={trY} r={30} fill="none" stroke={C.teal} strokeWidth={4} opacity={ring} /> : null}
    </g>
  );
};
export const F11: React.FC = () => {
  const S = useS();
  const split = S.ease('10.72s', 20) * (1 - S.ease('17.76s', 22));
  const p = (k: string, d = 0, dur = 24) => S.lin(k, dur, d);
  const first = [p('3.12s'), p('8.96s', 0, 14), p('8.96s', 14, 14), p('8.96s', 28, 14)];
  const PX = 160, PW = 1600, PY = 300, PH = 470;
  const sw = 300, sg = 25;
  return (
    <>
      <H color={C.teal} at="0.00s">Science</H>
      <Svg>
        {WATERS.map((wt, i) => {
          const x = lerp(PX, PX + i * (sw + sg), split), w = lerp(PW, sw, split);
          if (i === 0) return <Water key={i} x={x} y={PY} w={w} h={PH} ping={first.concat([p('11.20s', 0, 18)])} fill={lerp(0, 1, split) > 0.5 ? wt.f : rgba(C.blue, 0.08)} id="w0" ring={S.ease('20.00s', 10)} />;
          if (split <= 0) return null;
          return <Water key={i} x={x} y={PY} w={w} h={PH} ping={[p('11.20s', i * 3, 18)]} fill={wt.f} id={`w${i}`} current={i === 4} o={clamp01(split * 1.5)} />;
        })}
      </Svg>
      {split > 0 ? WATERS.map((wt, i) => (
        <div key={i} style={{position: 'absolute', left: PX + i * (sw + sg), top: PY + PH + 14, width: sw, textAlign: 'center', opacity: split, ...txt(28, 700, C.text)}}>{wt.t}</div>
      )) : null}
      {split > 0 ? <div style={{position: 'absolute', left: PX, top: PY - 50, opacity: split}}><Illus x={0} y={0} t="for example" /></div> : null}
      <Lb at="4.08s" x={PX} y={PY + PH + 70} s={36} c={C.text} out="10.72s">one demo: an anecdote</Lb>
      <In at="14.32s" x={PX} y={PY + PH + 80} from="up"><Pill c={C.teal} s={34}>reproducible · general</Pill></In>
      <Lb at="20.00s" x={960} y={PY + PH + 86} s={34} c={C.teal}>checked again</Lb>
    </>
  );
};

// S4-3: a depth dial: the deployment needle never passes the verification needle
const VERBS: [string, string][] = [['design', '4.56s'], ['test', '7.92s'], ['verify', '8.76s'], ['certify', '9.44s'], ['deploy', '11.08s'], ['regulate', '11.96s'], ['set policy', '15.36s']];
export const F12: React.FC = () => {
  const S = useS();
  const gather = S.ease('s4', 22);
  const DX = 1380, DY = 640, R = 290;
  const A0 = -200, A1 = 20; // dial sweep in degrees (0 = right), shallow → deep clockwise
  const ang = (t: number) => (A0 + (A1 - A0) * t) * Math.PI / 180;
  const tv = 0.25 + 0.5 * S.ease('20.64s', 24) - 0.14 * S.ease('23.76s', 20);
  const dv = 0.25 + 0.5 * S.ease('22.28s', 30) - 0.14 * S.ease('23.76s', 20, 4);
  const needle = (t: number, c: string, len: number, wd: number) => (
    <line x1={DX} y1={DY} x2={DX + len * Math.cos(ang(t))} y2={DY + len * Math.sin(ang(t))} stroke={c} strokeWidth={wd} strokeLinecap="round" />
  );
  const dial = S.ease('s4', 18, 6);
  return (
    <>
      <H color={C.violet} at="0.30s">The public interest</H>
      <In at="1.12s" x={100} y={290} w={420} h={140} from="left">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, background: rgba(C.violet, 0.16), border: `4px solid ${C.violet}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', ...txt(34, 800, C.violet), whiteSpace: 'normal'}}>governments and public bodies</div>
      </In>
      {VERBS.map(([t, k], i) => {
        const p = S.ease(k, 18);
        if (p <= 0) return null;
        const gx = 640 + (i % 4) * 270, gy = 300 + Math.floor(i / 4) * 130 + (i === 6 ? 0 : 0);
        const fx = 100 + (i % 2) * 210, fy = 470 + Math.floor(i / 2) * 76;
        const x = lerp(lerp(520, gx, p), fx, gather), y = lerp(lerp(340, gy, p), fy, gather);
        return <div key={t} style={{position: 'absolute', left: x, top: y, opacity: clamp01(p * 2), transform: `scale(${lerp(1, 0.82, gather)})`, transformOrigin: '0 0'}}><Pill c={C.violet} s={34}>{t}</Pill></div>;
      })}
      <Lb at="17.24s" x={640} y={530} s={30} c={C.dim} wt={600} out="s4">which uses are acceptable</Lb>
      {dial > 0 ? (
        <>
          <Svg>
            <g opacity={dial}>
              <circle cx={DX} cy={DY} r={R} fill={rgba(C.panel2, 0.7)} stroke={C.line} strokeWidth={5} />
              {Array.from({length: 23}, (_, i) => {
                const t = i / 22, a = ang(t), r0 = R - (i % 5 === 0 ? 46 : 26);
                return <line key={i} x1={DX + r0 * Math.cos(a)} y1={DY + r0 * Math.sin(a)} x2={DX + (R - 10) * Math.cos(a)} y2={DY + (R - 10) * Math.sin(a)} stroke={C.dim} strokeWidth={i % 5 === 0 ? 4 : 2} />;
              })}
              <text x={DX + (R - 90) * Math.cos(ang(0))} y={DY + (R - 90) * Math.sin(ang(0)) + 10} textAnchor="middle" fill={C.dim} fontSize={28} fontWeight={600} fontFamily="Figtree, sans-serif">shallow</text>
              <text x={DX + (R - 90) * Math.cos(ang(1))} y={DY + (R - 90) * Math.sin(ang(1)) + 30} textAnchor="middle" fill={C.dim} fontSize={28} fontWeight={600} fontFamily="Figtree, sans-serif">deep</text>
              {needle(dv, C.violet, R - 80, 18)}
              {needle(tv, C.teal, R - 40, 6)}
              <circle cx={DX} cy={DY} r={16} fill={C.bg} stroke={C.text} strokeWidth={4} />
            </g>
          </Svg>
          <div style={{position: 'absolute', left: 620, top: 680, opacity: dial}}>
            <div style={{...txt(32, 700, C.teal)}}>━ verified to</div>
            <div style={{...txt(32, 700, C.violet), marginTop: 14}}>━ deployed and regulated to</div>
          </div>
          <div style={{position: 'absolute', left: DX + R - 160, top: DY + R + 10, opacity: dial}}><Illus x={0} y={0} /></div>
        </>
      ) : null}
    </>
  );
};
