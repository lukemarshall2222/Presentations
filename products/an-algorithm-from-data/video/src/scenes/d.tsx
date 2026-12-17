// Chapter 5: recognizing patterns.
import React from 'react';
import {interpolate} from 'remotion';
import {magnify} from '@remotion/effects/magnify';
import {evolvePath} from '@remotion/paths';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS, CL} from '../kit';
import {P, Illus, Lbl, lerp, rnd, Portrait, LOOKS, Fx, ck, xx} from './_shared';

// ---------------------------------------------------------------- S0501 Characters (the video's only magnifier)
const DIGITS: Record<string, string[]> = {
  '9': ['M48,30 Q48,6 28,8 Q8,12 10,30 Q14,48 46,36', 'M48,26 Q50,60 34,92'],
  '4': ['M36,8 L8,62 L56,62', 'M42,30 L40,94'],
  '3': ['M10,14 Q40,0 46,22 Q46,40 26,46 Q52,50 48,76 Q40,98 8,86'],
  '0': ['M30,8 Q6,10 8,50 Q10,92 32,92 Q54,90 54,50 Q52,8 30,8'],
  '1': ['M18,22 L34,8 L32,94'],
};
/** A printed A and a handwritten A as 12 x 14 bitmaps (sampled from strokes). */
const segDist = (px_: number, py_: number, x1: number, y1: number, x2: number, y2: number) => {
  const dx = x2 - x1, dy = y2 - y1, t = Math.max(0, Math.min(1, ((px_ - x1) * dx + (py_ - y1) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(px_ - x1 - t * dx, py_ - y1 - t * dy);
};
const bitmap = (segs: number[][], w = 12, h = 14) => Array.from({length: w * h}, (_, k) => {
  const x = (k % w) + 0.5, y = Math.floor(k / w) + 0.5;
  return segs.some(s => segDist(x, y, s[0], s[1], s[2], s[3]) < 0.85) ? 1 : 0;
});
const PRINTED = bitmap([[2, 13.5, 6, 0.5], [6, 0.5, 10, 13.5], [3.6, 9, 8.4, 9]]);
const HANDW = bitmap([[1.5, 13, 7.5, 1.5], [7.5, 1.5, 9.5, 13], [3, 8.5, 9.6, 7.6]]);
const Bits: React.FC<{x: number; y: number; bits: number[]; c: string; cmp?: number[]; cmpP?: number; cell?: number}> = ({x, y, bits, c, cmp, cmpP = 0, cell = 22}) => (
  <svg width={12 * cell} height={14 * cell} style={{position: 'absolute', left: x, top: y}}>
    {bits.map((b, k) => {
      const bad = cmp && cmp[k] !== b;
      return <rect key={k} x={(k % 12) * cell} y={Math.floor(k / 12) * cell} width={cell - 2} height={cell - 2} rx={3} fill={bad && cmpP > 0 ? rgba(P.bad, 0.85 * cmpP) : b ? c : rgba(C.slate, 0.1)} />;
    })}
  </svg>
);
export const S0501: React.FC = () => {
  const S = useS();
  const zip = '94301';
  const write = S.ease('env', 40, 10);
  const lensO = S.lin('lens', 10) * (1 - S.lin('tmpl', 10));
  const lensX = interpolate(S.f, [S.at('lens'), S.at('tmpl')], [80, 640], CL);
  const env = (
    <div style={{position: 'absolute', inset: 0, borderRadius: 14, background: '#eef1f8'}}>
      <svg width={760} height={300} style={{position: 'absolute', left: 0, top: 0}}>
        <path d="M0,0 L380,150 L760,0" fill="none" stroke="#c5cbe0" strokeWidth={4} />
        <rect x={640} y={24} width={90} height={110} rx={6} fill="none" stroke="#c5cbe0" strokeWidth={4} strokeDasharray="8 6" />
        {zip.split('').map((d, i) => (
          <g key={i} transform={`translate(${90 + i * 110} 170) rotate(${(rnd('zr' + i) - 0.5) * 12})`}>
            {DIGITS[d].map((p, k) => {
              const q = Math.max(0, Math.min(1, write * 5 - i - k * 0.4));
              const ev = evolvePath(q, p);
              return q > 0 ? <path key={k} d={p} fill="none" stroke="#1d2a6b" strokeWidth={7} strokeLinecap="round" strokeDasharray={ev.strokeDasharray} strokeDashoffset={ev.strokeDashoffset} /> : null;
            })}
          </g>
        ))}
      </svg>
    </div>
  );
  const reel = 'abcdefghijklmnopqrstuvwxyz';
  const spin = interpolate(S.f, [S.at('the', 10), S.at('the', 60)], [0, 1], CL);
  const letter = spin >= 1 ? 'h' : reel[Math.floor(S.f / 2) % 26];
  return (
    <>
      <H color={P.hum}>Reading characters</H>
      <In at="env" x={140} y={250} w={760} h={300} from="fade">
        {env}
        {/* the magnifier sits on a strip centred on the digits, so its vertical centre is 0.5 whichever edge the shader measures from */}
        {lensO > 0 ? <div style={{position: 'absolute', left: 0, top: 130, width: 760, height: 170, overflow: 'hidden'}}>
          <Fx w={760} h={170} effects={[magnify({center: [lensX / 760, 0.5], magnification: 180, size: 72, feather: 4, opacity: lensO})]}>
            <div style={{position: 'absolute', left: 0, top: -130, width: 760, height: 300}}>{env}</div>
          </Fx>
        </div> : null}
        {lensO > 0 ? <div style={{position: 'absolute', left: lensX - 74, top: 215 - 74, width: 148, height: 148, borderRadius: '50%', border: `4px solid ${rgba(P.hum, 0.9 * lensO)}`, boxShadow: `0 0 0 2px ${rgba('#000', 0.25 * lensO)}`}} /> : null}
      </In>
      <Lbl at="lens" d={10} x={140} y={566} c={P.hum} s={26}>strokes, not random dots</Lbl>
      <Illus x={760} y={566} o={S.lin('env', 10)} />
      {S.on('tmpl') ? <>
        <Bits x={1060} y={250} bits={PRINTED} c={C.text} />
        <Bits x={1400} y={250} bits={HANDW} c={C.text} cmp={PRINTED} cmpP={S.lin('tmpl', 14, 30)} />
        <Lbl at="tmpl" x={1060} y={570} c={C.dim} s={24}>stored template</Lbl>
        <Lbl at="tmpl" x={1400} y={570} c={C.dim} s={24}>this handwriting</Lbl>
        <Lbl at="tmpl" d={34} x={1060} y={610} c={P.bad} s={28}>one template per character: fails</Lbl>
      </> : null}
      {S.on('bar') ? (
        <div style={{position: 'absolute', left: 160, top: 690, width: 560, height: 180, opacity: S.lin('bar', 10)}}>
          <svg width={560} height={180}>
            {Array.from({length: 46}, (_, i) => <rect key={i} x={20 + i * 11} y={10} width={rnd('b' + i) > 0.5 ? 6 : 3} height={130} fill={C.text} />)}
            <line x1={10} y1={10 + 130 * ((S.f - S.at('bar')) % 30) / 30} x2={540} y2={10 + 130 * ((S.f - S.at('bar')) % 30) / 30} stroke={P.bad} strokeWidth={4} />
          </svg>
          <div style={{position: 'absolute', left: 580, top: 40}}>{ck(S.lin('bar', 10, 24), P.ok, 64)}</div>
          <T s={26} w={600} c={C.dim}>cheaper, more reliable</T>
        </div>
      ) : null}
      {S.on('the') ? (
        <div style={{position: 'absolute', left: 1200, top: 700, opacity: S.lin('the', 10)}}>
          <div style={{display: 'flex', gap: 8, fontFamily: MONO, fontSize: 110, fontWeight: 700}}>
            <span>t</span>
            <span style={{width: 80, textAlign: 'center', color: spin >= 1 ? P.ok : C.gold, borderBottom: `6px solid ${C.gold}`}}>{letter}</span>
            <span>e</span>
          </div>
          <T s={26} w={600} c={C.dim} style={{marginTop: 10}}>{spin >= 1 ? '"the": the word decides' : 'tie? toe? the?'}</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0502 Faces, patients, voices (the video's only CSS 3D)
export const S0502: React.FC = () => {
  const S = useS();
  const ang = S.on('face') ? -35 + 70 * (0.5 - 0.5 * Math.cos(((S.f - S.at('face')) / 70) * Math.PI)) : -35;
  const gl = S.lin('occl', 12), bd = S.lin('occl', 12, 24);
  const dimF = S.on('chart') ? 0.4 : 1, dimC = S.on('voice') ? 0.4 : 1;
  const needle = S.on('reject') ? 0 : Math.sin(S.f / 6) * 28;
  const rej = S.sp('reject');
  const waves = [[0.9, 300], [1.1, 380], [0.8, 260]];
  const lm = S.ease('lm', 20);
  return (
    <>
      <H color={P.hum}>Faces, patients, voices</H>
      <div style={{position: 'absolute', left: 100, top: 250, width: 520, opacity: S.lin('face', 10) * dimF}}>
        <div style={{perspective: 1200, height: 420}}>
          <div style={{width: 340, height: 400, margin: '0 auto', transformStyle: 'preserve-3d', transform: `rotateY(${ang}deg)`, borderRadius: 24, background: `linear-gradient(${90 + ang * 2}deg, ${rgba('#ffe6c4', 0.28)}, ${rgba(C.panel, 0.9)} 70%)`, border: `3px solid ${C.slate}`, position: 'relative'}}>
            <Portrait x={30} y={40} s={1.08} look={{light: ang / 35, hair: 0, glasses: gl, beard: bd}} />
          </div>
        </div>
        <svg width={520} height={30}>
          {Array.from({length: 40}, (_, i) => <rect key={i} x={i * 13} y={0} width={11} height={30} fill={rgba(P.raw, 0.15 + 0.8 * rnd('px' + i + '_' + Math.round(ang / 6)))} />)}
        </svg>
        <T s={22} w={600} c={C.dim} center>the pixels change; the person doesn't</T>
        <T s={30} w={800} c={P.ok} center style={{marginTop: 6}}>Ana</T>
      </div>
      <Illus x={100} y={210} t="stylized" o={S.lin('face', 10)} />
      {S.on('chart') ? (
        <div style={{position: 'absolute', left: 700, top: 260, width: 500, opacity: S.lin('chart', 10) * dimC}}>
          <div style={{borderRadius: 18, background: '#eef1f8', padding: '18px 24px'}}>
            <T s={24} w={800} c="#1a2140">PATIENT</T>
            {[['age', '58'], ['history', 'asthma'], ['symptoms', 'cough, fever'], ['blood test', ''], ['X-ray', '']].map(([k, v], i) => (
              <div key={i} style={{display: 'flex', justifyContent: 'space-between', marginTop: 12, fontFamily: FONT, fontSize: 24, color: '#1a2140'}}>
                <b>{k}</b>{v ? <span>{v}</span> : <span style={{border: '2px dashed #8b93b0', borderRadius: 6, padding: '0 10px', color: '#8b93b0'}}>test not done</span>}
              </div>
            ))}
          </div>
          <svg width={500} height={150} style={{marginTop: 14}}>
            <path d="M60,130 A190,190 0 0 1 440,130" fill="none" stroke={C.line} strokeWidth={8} />
            <text x={60} y={146} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={700} textAnchor="middle">illness A</text>
            <text x={440} y={146} fill={C.dim} fontFamily={FONT} fontSize={22} fontWeight={700} textAnchor="middle">illness B</text>
            <line x1={250} y1={130} x2={250 + 110 * Math.sin((needle * Math.PI) / 180)} y2={130 - 110 * Math.cos((needle * Math.PI) / 180)} stroke={C.text} strokeWidth={6} strokeLinecap="round" opacity={1 - rej} />
          </svg>
          {S.on('reject') ? <div style={{position: 'absolute', left: 90, top: 460 + (1 - rej) * 40, opacity: rej, padding: '12px 22px', borderRadius: 14, background: rgba(P.hum, 0.9), fontFamily: FONT, fontWeight: 800, fontSize: 30, color: C.bg}}>reject: refer to a doctor</div> : null}
        </div>
      ) : null}
      {S.on('voice') ? (
        <div style={{position: 'absolute', left: 1280, top: 260, width: 560, opacity: S.lin('voice', 10)}}>
          <svg width={560} height={330}>
            {waves.map(([amp, len], k) => {
              let d = '';
              for (let x = 0; x <= len; x += 4) { const y = 50 + k * 100 + Math.sin(x / 7 + k) * 30 * amp * Math.sin((x / len) * Math.PI) * (0.6 + 0.4 * rnd('w' + k + '_' + x)); d += (d ? ' L' : 'M') + `${x + (560 - len) / 2},${y}`; }
              return <path key={k} d={d} fill="none" stroke={rgba(P.raw, 0.85)} strokeWidth={3} />;
            })}
          </svg>
          <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 14, marginTop: 8}}>
            <span style={{opacity: lm, fontFamily: FONT, fontSize: 28, color: C.dim}}>she said</span>
            <Chip color={P.lrn} size={32}>hello</Chip>
            <span style={{opacity: lm, fontFamily: FONT, fontSize: 28, color: C.dim}}>to me</span>
          </div>
          <div style={{height: 6, borderRadius: 3, background: P.lrn, marginTop: 14, width: `${lm * 100}%`}} />
          <T s={22} w={600} c={C.dim} style={{marginTop: 8}}>{lm > 0 ? 'a learned model of the language' : 'three speakers, one word'}</T>
        </div>
      ) : null}
      <Illus x={1280} y={220} o={S.lin('voice', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0503 One pixel to the right (pause beat 2)
const N = 20;
const FACE = Array.from({length: N * N}, (_, k) => {
  const x = (k % N) + 0.5, y = Math.floor(k / N) + 0.5;
  const e = ((x - 10) / 7.4) ** 2 + ((y - 10.5) / 8.8) ** 2;
  let v = e < 1 ? 0.55 : 0.05;
  if (Math.abs(e - 1) < 0.16) v = 0.95;
  if (Math.hypot(x - 7, y - 8.5) < 1.3 || Math.hypot(x - 13, y - 8.5) < 1.3) v = 0.05;
  if (y > 14 && y < 15.2 && x > 7.5 && x < 12.5) v = 0.15;
  if (x > 9.5 && x < 10.5 && y > 10 && y < 13) v = 0.3;
  return v;
});
const shiftR = (a: number[]) => a.map((_, k) => ((k % N) === 0 ? 0.05 : a[k - 1]));
const SHIFTED = shiftR(FACE);
const DIFF = FACE.map((v, k) => Math.abs(v - SHIFTED[k]));
const Pix: React.FC<{x: number; y: number; a: number[]; cell?: number; o?: number; marks?: number}> = ({x, y, a, cell = 14, o = 1, marks = 0}) => (
  <svg width={N * cell} height={N * cell} style={{position: 'absolute', left: x, top: y, opacity: o}}>
    {a.map((v, k) => <rect key={k} x={(k % N) * cell} y={Math.floor(k / N) * cell} width={cell} height={cell} fill={rgba('#ffffff', v)} />)}
    {marks > 0 ? [7, 13].map(ex => <g key={ex} opacity={marks} stroke={C.gold} strokeWidth={3}><line x1={ex * cell - 18} y1={8.5 * cell} x2={ex * cell + 18} y2={8.5 * cell} /><line x1={ex * cell} y1={8.5 * cell - 18} x2={ex * cell} y2={8.5 * cell + 18} /></g>) : null}
  </svg>
);
const Strip: React.FC<{x: number; y: number; a: number[]; c?: string; label: string; o?: number}> = ({x, y, a, c = '#ffffff', label, o = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, opacity: o}}>
    <T s={22} w={700} c={C.dim} style={{marginBottom: 6}}>{label}</T>
    <svg width={800} height={34}>{a.map((v, k) => <rect key={k} x={k * 2} y={0} width={2} height={34} fill={rgba(c, Math.max(0.03, v))} />)}</svg>
  </div>
);
export const S0503: React.FC = () => {
  const S = useS();
  const back = S.ease('norm', 24, 20);
  const second = back >= 1 ? FACE : SHIFTED;
  const diffNow = back >= 1 ? FACE.map(() => 0) : DIFF;
  const ratio = S.on('ratio');
  const wob = ratio ? 1 + 0.12 * Math.sin((S.f - S.at('ratio')) / 12) : 1;
  return (
    <>
      <H color={C.amber}>Your turn</H>
      <Ring x={1740} y={190} />
      <In at="q" x={0} y={0} from="fade">
        <Pix x={200} y={250} a={FACE} marks={S.lin('norm', 12)} />
        <div style={{position: 'absolute', left: 560 + (1 - back) * 14, top: 250, transformOrigin: '140px 140px', transform: `scale(${ratio ? wob : 1})`}}><Pix x={0} y={0} a={second} marks={S.lin('norm', 12)} /></div>
        <Lbl x={200} y={540} c={C.dim} s={22}>a face, 100 × 100 (shown 20 × 20)</Lbl>
        <Lbl x={560} y={540} c={C.dim} s={22}>the same face, one pixel right</Lbl>
        <Strip x={200} y={600} a={FACE} label="first list of numbers" />
        <Strip x={200} y={680} a={second} label="second list" />
      </In>
      <In at="q" x={1000} y={260} w={800}><T s={34} w={700}>Are the two lists of numbers close to each other?</T></In>
      {S.on('diff') ? <Strip x={200} y={770} a={diffNow} c={P.bad} label={back >= 1 ? 'difference, after lining up the eyes' : 'difference'} /> : null}
      <In at="diff" x={1000} y={380} w={820}><T s={34} w={800} c={P.bad}>Not necessarily: very different lists, same face</T></In>
      <In at="norm" x={1000} y={460} w={820}><T s={30} w={600}>normalize first: find the eyes, then move and resize</T></In>
      {ratio ? (
        <div style={{position: 'absolute', left: 1000, top: 560, width: 760, opacity: S.lin('ratio', 10)}}>
          <svg width={760} height={120}>
            <line x1={30} y1={30} x2={270} y2={30} stroke={C.gold} strokeWidth={5} /><text x={150} y={20} textAnchor="middle" fill={C.gold} fontFamily={FONT} fontSize={22} fontWeight={700}>eye distance</text>
            <line x1={30} y1={90} x2={430} y2={90} stroke={P.lrn} strokeWidth={5} /><text x={230} y={80} textAnchor="middle" fill={P.lrn} fontFamily={FONT} fontSize={22} fontWeight={700}>face width</text>
          </svg>
          <T s={32} w={800}>eye distance ÷ face width: unchanged by the move</T>
        </div>
      ) : null}
      <Illus x={1000} y={900} t="synthetic face (illustration)" o={S.lin('q', 10)} />
    </>
  );
};

// ---------------------------------------------------------------- S0504 Language and identity
export const S0504: React.FC = () => {
  const S = useS();
  const steps = Math.min(6, Math.floor(Math.max(0, S.f - S.at('spam')) / 12));
  const dimA = S.on('trans') ? 0.35 : 1;
  const peel = S.ease('trans', 40);
  const pairs = [['Where is the station?', 'Où est la gare ?'], ['I am hungry.', "J'ai faim."], ['Thank you very much.', 'Merci beaucoup.']];
  const mods = ['face', 'fingerprint', 'iris', 'signature', 'voice', 'walk'];
  const wts = [8, 10, 9, 4, 5, 3];
  const bioO = S.lin('bio', 10);
  return (
    <>
      <H color={P.hum}>Language and identity</H>
      {/* spam: the staircase */}
      <div style={{position: 'absolute', left: 100, top: 250, width: 820, height: 330, opacity: S.lin('spam', 10) * dimA}}>
        <svg width={820} height={330}>
          {Array.from({length: 7}, (_, i) => <rect key={i} x={30 + i * 90} y={280 - i * 36} width={90} height={14} rx={4} fill={rgba(C.slate, 0.5)} />)}
          {[0, 1].map(w => { const st = Math.floor((steps + 1 - w) / 2) * 2 + w; const x = 75 + Math.min(6, st) * 90, y = 270 - Math.min(6, st) * 36; return <g key={w}><circle cx={x} cy={y - 50} r={14} fill={w ? P.lrn : P.bad} /><rect x={x - 12} y={y - 34} width={24} height={34} rx={8} fill={w ? P.lrn : P.bad} /></g>; })}
        </svg>
        <T s={24} w={700} c={P.bad} style={{position: 'absolute', left: 20, top: 0}}>spammers</T>
        <T s={24} w={700} c={P.lrn} style={{position: 'absolute', left: 150, top: 0}}>filters</T>
      </div>
      {S.on('aside') ? (
        <div style={{position: 'absolute', left: 940, top: 260, width: 880, opacity: S.lin('aside', 10) * dimA}}>
          <svg width={880} height={210}>
            <rect x={40} y={60} width={200} height={130} rx={14} fill={rgba(P.ok, 0.15)} stroke={P.ok} strokeWidth={4} />
            <text x={140} y={220 - 10} textAnchor="middle" fill={P.ok} fontFamily={FONT} fontSize={24} fontWeight={700}>set aside</text>
            <path d="M560,70 L640,70 L630,190 L570,190 Z" fill={rgba(C.slate, 0.15)} stroke={C.slate} strokeWidth={4} />
            <text x={600} y={210} textAnchor="middle" fill={C.slate} fontFamily={FONT} fontSize={24} fontWeight={700}>delete</text>
            <g transform={`translate(${lerp(380, 100, S.ease('aside', 30, 8))} ${lerp(20, 100, S.ease('aside', 30, 8))})`}><rect width={80} height={56} rx={6} fill={C.panel2} stroke={P.bad} strokeWidth={3} /><path d="M0,0 L40,30 L80,0" fill="none" stroke={P.bad} strokeWidth={3} /></g>
          </svg>
          <div style={{position: 'absolute', left: 580, top: 90}}>{xx(S.lin('aside', 10, 30), P.bad, 70)}</div>
          <T s={24} w={600} c={C.dim} style={{marginTop: 4}}>losing a good e-mail costs more</T>
        </div>
      ) : null}
      {S.on('tasks') ? <div style={{position: 'absolute', left: 940, top: 520, display: 'flex', gap: 14, opacity: dimA}}>
        {['summarize', 'trending', 'happy or not?'].map((t, i) => <span key={t} style={{opacity: S.lin('tasks', 8, i * 10)}}><Chip color={P.hum} size={26}>{t}</Chip></span>)}
      </div> : null}
      {/* translation */}
      {S.on('trans') ? (
        <div style={{position: 'absolute', left: 100, top: 620, width: 900, height: 280, opacity: (1 - S.lin('bio', 10) * 0.6)}}>
          {[0, 1, 2, 3].map(i => <div key={i} style={{position: 'absolute', left: 20 + peel * (300 + i * 80), top: 20 - peel * (60 + i * 30), width: 150, height: 200, borderRadius: 8, background: '#eef1f8', transform: `rotate(${peel * (20 + i * 14)}deg)`, opacity: 1 - peel, border: '2px solid #c5cbe0'}} />)}
          {pairs.map(([en, fr], i) => {
            const p = S.ease('trans', 16, 30 + i * 10);
            return (
              <div key={i} style={{position: 'absolute', left: 0, top: 30 + i * 80, width: 900, opacity: p}}>
                <span style={{position: 'absolute', left: 0, fontFamily: FONT, fontSize: 26, fontWeight: 600}}>{en}</span>
                <span style={{position: 'absolute', left: 560, fontFamily: FONT, fontSize: 26, fontWeight: 600, color: P.hum}}>{fr}</span>
                <div style={{position: 'absolute', left: 340, top: 18, width: 200 * p, height: 3, background: P.lrn}} />
              </div>
            );
          })}
          <Lbl at="trans" d={70} x={340} y={262} c={P.lrn} s={24}>a program finds the mapping</Lbl>
        </div>
      ) : null}
      {/* biometrics */}
      {S.on('bio') ? (
        <svg width={820} height={330} style={{position: 'absolute', left: 1040, top: 600, opacity: bioO}}>
          {mods.map((m, i) => {
            const x = 60 + (i % 3) * 120, y = 50 + Math.floor(i / 3) * 140;
            return (
              <g key={m}>
                <line x1={x} y1={y} x2={640} y2={170} stroke={P.lrn} strokeWidth={wts[i] * S.ease('bio', 20, 20)} opacity={0.55} />
                <circle cx={x} cy={y} r={40} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
                <line x1={x} y1={y} x2={x + 30 * Math.cos(-2.4 + rnd('m' + i) * 1.8)} y2={y + 30 * Math.sin(-2.4 + rnd('m' + i) * 1.8)} stroke={C.text} strokeWidth={4} />
                <text x={x} y={y + 64} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontSize={20} fontWeight={700}>{m}</text>
              </g>
            );
          })}
          <circle cx={640} cy={170} r={90} fill={rgba(P.ok, 0.12)} stroke={P.ok} strokeWidth={5} />
          <line x1={640} y1={170} x2={640 + 70 * Math.cos(-Math.PI / 2 + (1 - S.ease('bio', 30, 40)) * 1.4)} y2={170 + 70 * Math.sin(-Math.PI / 2 + (1 - S.ease('bio', 30, 40)) * 1.4)} stroke={C.text} strokeWidth={7} strokeLinecap="round" />
          <text x={640} y={300} textAnchor="middle" fill={P.ok} fontFamily={FONT} fontSize={28} fontWeight={800} opacity={S.lin('bio', 10, 60)}>accept</text>
        </svg>
      ) : null}
      <Lbl at="bio" d={40} x={1040} y={935} c={C.dim} s={22}>line thickness: how reliable each one is</Lbl>
    </>
  );
};
