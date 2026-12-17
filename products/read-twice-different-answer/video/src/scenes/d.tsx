// Chapter 3, the whole program: 6-1 (pause: can A affect D? dye through the valley), 6-2 (the field that wasn't
// planted), 7-1 (starting from a sequential program: the same valley, re-read).
import React from 'react';
import {saturation} from '@remotion/effects/saturation';
import {linearProgressiveBlur} from '@remotion/effects/linear-progressive-blur';
import {lut} from '@remotion/effects/lut';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Ring as Countdown} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, Cap} from '../pat';
import {Basin, Channel, Field, Parch, Lbl, TagChip, Tick, Cross, Sluice, STOPWATCH_PREVIEW, mix, clamp01, DYE, lines} from '../valley';
import {Figure} from './b';

// ---------------------------------------------------------------- 6-1 · dye through the valley
const VF = [{x: 120, y: 560, w: 470, h: 330}, {x: 730, y: 560, w: 460, h: 330}, {x: 1330, y: 560, w: 470, h: 330}];
const BA: [number, number] = [300, 760], BB: [number, number] = [660, 650], BC: [number, number] = [1260, 650], BD: [number, number] = [1620, 760];
const DYEC = C.violet;
export const S0301: React.FC = () => {
  const S = useS();
  const t = S.on('ans') ? S.f - S.at('ans', 4) : -1;
  const seg = (k: number) => (t < 0 ? 0 : clamp01((t - k * 34) / 22));   // the dye's run along each stretch
  const sat = (k: number) => (t < 0 ? 0 : clamp01((t - k * 34 - 18) / 16));  // each basin deepening in turn
  const gate = S.on('waits') ? S.ease('waits', 16, 6) : 0;
  const join = S.on('join') ? S.ease('join', 24) : 0;
  const basinBox = (b: [number, number], k: number, label: string) => {
    const W = 220, H = 110, x = b[0] - W / 2, y = b[1] - H / 2 + 10;
    const body = (
      <svg width={W} height={H} viewBox={`${x} ${y} ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}>
        <Basin x={b[0]} y={b[1]} rx={66} ry={27} shared={k > 0 && k < 3} dye={DYEC} dyeO={k === 0 ? 1 : (S.on('ans') ? 1 : 0)} />
      </svg>
    );
    const s = k === 0 ? 1 : sat(k - 1);
    return (
      <div key={label} style={{position: 'absolute', left: x, top: y, width: W, height: H, color: C.text}}>
        {k > 0 && S.on('ans') && s < 0.99 ? <Fx w={W} h={H} effects={[saturation({amount: s})]}>{body}</Fx> : <div style={{position: 'relative', width: W, height: H}}>{k === 0 || S.on('ans') ? body : (
          <svg width={W} height={H} viewBox={`${x} ${y} ${W} ${H}`} style={{position: 'absolute', left: 0, top: 0}}><Basin x={b[0]} y={b[1]} rx={66} ry={27} shared={k > 0 && k < 3} /></svg>
        )}</div>}
        <div style={{position: 'absolute', left: 0, top: H - 4, width: W, textAlign: 'center', fontFamily: MONO, fontSize: 28, fontWeight: 800, color: k > 0 && k < 3 ? C.teal : C.text}}>{label}</div>
      </div>
    );
  };
  return (
    <>
      <Title at="whole">The whole program</Title>
      <Svg>
        {VF.map((F, i) => <Field key={i} x={F.x + (i === 0 ? 20 : i === 2 ? -20 : 0) * join} y={F.y} w={F.w} h={F.h} kind="task" label={`task ${i + 1}`} o={S.lin('whole', 14, i * 6)} />)}
        {join > 0.01 ? <rect x={100} y={506} width={1720} height={424} rx={30} fill="none" stroke={rgba(C.violet, 0.8)} strokeWidth={3} strokeDasharray="10 10" opacity={join} /> : null}
        <Channel pts={[BA, [440, 720], [560, 660], [BB[0] - 64, BB[1]]]} flow={{c: DYEC, p: seg(0)}} o={S.lin('whole', 14)} />
        <Channel pts={[[BB[0] + 64, BB[1]], [820, 700], [1100, 700], [BC[0] - 64, BC[1]]]} flow={{c: DYEC, p: seg(1)}} o={S.lin('whole', 14)} />
        <Channel pts={[[BC[0] + 64, BC[1]], [1400, 700], [1500, 760], [BD[0] - 60, BD[1]]]} flow={{c: DYEC, p: seg(2)}} o={S.lin('whole', 14)} />
        {/* what a task waits on: a teal gate at the mouth of task 2, now an input */}
        <g opacity={S.lin('waits', 12)}>
          <Sluice x={960} y={600} open={gate} c={C.teal} />
          <path d="M960,600 C 960,700 1000,760 1080,800" fill="none" stroke={C.violet} strokeWidth={5} strokeDasharray="10 8" opacity={gate} />
        </g>
        {/* an interrupt source at the valley's edge, by name */}
        <g opacity={S.lin('source', 12)}>
          <circle cx={70} cy={960} r={30} fill={rgba(C.orange, 0.22)} stroke={C.orange} strokeWidth={4} />
          <path d="M100,955 C150,930 200,900 230,880" fill="none" stroke={C.orange} strokeWidth={5} strokeDasharray="8 8" />
        </g>
      </Svg>
      {basinBox(BA, 0, 'A')}{basinBox(BB, 1, 'B')}{basinBox(BC, 2, 'C')}{basinBox(BD, 3, 'D')}
      <Lbl at="waits" d={10} x={990} y={462} c={C.teal} s={22}>waits on → an input to everything it produces</Lbl>
      <Lbl at="source" d={6} x={120} y={990} c={C.orange} s={22}>an interrupt source, by its name: an input</Lbl>
      {/* the pause card */}
      <In at="q" x={100} y={190} w={560} from="up">
        <div style={{boxSizing: 'border-box', padding: '18px 24px', borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, color: C.text}}>
          {['task 1 derives B from A', 'task 2 derives C from B', 'task 3 derives D from C'].map((t, i) => <div key={i} style={{fontFamily: MONO, fontSize: 26, lineHeight: 1.6, color: C.text}}>{t}</div>)}
        </div>
      </In>
      <Countdown x={820} y={300} r={58} />
      {/* the map: claimed against computed */}
      {S.on('compare') ? (
        <Parch x={1100} y={170} w={720} o={S.lin('compare', 12)} title="claimed · computed" s={24}
          lines={[{t: '--# derives D from A …'}]}>
          <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 6, color: C.text}}>
            <span style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#2b2416'}}>computed: D from A</span>
            {S.on('compare', 16) ? <Tick size={40} /> : null}
          </div>
        </Parch>
      ) : S.on('ans') ? (
        <Parch x={1100} y={170} w={720} o={sat(2)} title="followed to the end" s={26} lines={[{t: 'D from A'}]} />
      ) : null}
      <Lbl at="ans" d={110} x={700} y={430} c={C.violet} s={24} out="compare">keep following connections until nothing new is reached</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- 6-2 · the field that wasn't planted
const F4 = [{x: 100, y: 480, w: 380, h: 300}, {x: 540, y: 480, w: 380, h: 300}, {x: 980, y: 480, w: 380, h: 300}, {x: 1420, y: 480, w: 400, h: 300}];
export const S0302: React.FC = () => {
  const S = useS();
  const fade = S.on('leave') ? S.ease('leave', 46, 8) : 0;
  const strike = S.on('leave') ? S.ease('leave', 14) : 0;
  const lost = S.on('certain') ? S.lin('certain', 14) : 0;
  const FB = {x: 1400, y: 440, w: 440, h: 380};
  const f4 = (
    <svg width={FB.w} height={FB.h} viewBox={`${FB.x} ${FB.y} ${FB.w} ${FB.h}`} style={{position: 'absolute', left: 0, top: 0}}>
      <Field {...F4[3]} kind="task" label="task 4" />
      <Channel pts={[[1520, 650], [1440, 660], [1400, 660]]} />
      <Basin x={1640} y={650} rx={60} ry={24} />
    </svg>
  );
  const cl = ['with Sensors,', '     Filter,', '     Logger,', '     Display;'];
  return (
    <>
      <Title at="catch">A task left out</Title>
      <Svg>
        {F4.slice(0, 3).map((F, i) => <Field key={i} {...F} kind="task" label={`task ${i + 1}`} />)}
        <Basin x={290} y={650} rx={60} ry={24} />
        <Channel pts={[[350, 650], [450, 640], [560, 620]]} />
        <Basin x={730} y={650} rx={60} ry={24} shared />
        <Channel pts={[[790, 650], [900, 640], [1000, 620]]} />
        <Basin x={1170} y={650} rx={60} ry={24} shared />
        <Channel pts={[[1230, 650], [1320, 660], [1380, 660]]} />
        <Basin x={1380} y={860} rx={70} ry={28} shared label="D" />
        <Channel pts={[[1640, 680], [1560, 820], [1450, 860]]} o={1 - fade} />
        {fade > 0.01 ? <Field {...F4[3]} outline o={fade} /> : null}
      </Svg>
      {/* task 4 fades out from its far edge */}
      <div style={{position: 'absolute', left: FB.x, top: FB.y, width: FB.w, height: FB.h, opacity: 1 - fade * 0.9, color: C.text}}>
        {fade > 0.01 ? <Fx w={FB.w} h={FB.h} effects={[linearProgressiveBlur({start: [mix(1.0, 0.0, fade), 0.5], end: [1, 0.5], startBlur: 0, endBlur: 30 * fade})]}>{f4}</Fx> : <div style={{position: 'relative', width: FB.w, height: FB.h}}>{f4}</div>}
      </div>
      {/* the main program's context clause, at the head of the valley */}
      <In at="catch" d={8} x={100} y={190} w={560} from="up">
        <div style={{boxSizing: 'border-box', padding: '14px 22px', borderRadius: 14, background: '#111318', border: `2px solid ${C.line}`, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 17, fontWeight: 700, color: C.dim, marginBottom: 6}}>the main program's context clause · for example</div>
          {cl.map((l, i) => (
            <div key={i} style={{position: 'relative', fontFamily: MONO, fontSize: 26, lineHeight: 1.45, whiteSpace: 'pre', color: i === 3 ? (strike > 0 ? C.red : C.text) : C.text}}>
              <span style={{color: '#d6a8e8'}}>{i === 0 ? 'with' : '    '}</span>{l.slice(4)}
              {i === 3 && strike > 0 ? <div style={{position: 'absolute', left: 60, top: '52%', width: 150 * strike, height: 3, background: C.red}} /> : null}
            </div>
          ))}
        </div>
      </In>
      <In at="legal" x={700} y={210} from="pop"><TagChip c={C.green} s={24}>compiles</TagChip></In>
      <In at="legal" d={18} x={700} y={268} from="pop"><TagChip c={C.red} s={24}>not the program you meant</TagChip></In>
      {/* the map: the claim stays; the computed line for D goes */}
      <Parch x={1100} y={160} w={720} title="claimed · computed" s={24} lines={[{t: 'claimed:  D from … task 4 …', c: lost > 0 ? '#b8323a' : undefined}]}>
        <div style={{fontFamily: MONO, fontSize: 24, fontWeight: 700, color: '#2b2416', lineHeight: 1.45, opacity: 1 - lost, whiteSpace: 'pre', textDecoration: lost > 0.5 ? 'line-through' : 'none'}}>computed: D from … task 4 …</div>
        {lost > 0.01 ? <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 800, color: '#b8323a', marginTop: 6, opacity: lost}}>no match: flow error</div> : null}
      </Parch>
      {S.on('preview') ? (
        <div style={{position: 'absolute', left: 100, top: 860, opacity: S.lin('preview', 14), color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 19, lineHeight: 1.4, whiteSpace: 'pre', color: rgba(C.violet, 0.95)}}>{STOPWATCH_PREVIEW}</div>
          <div style={{fontFamily: FONT, fontSize: 20, fontWeight: 600, color: C.dim, marginTop: 6}}>a real program states its flow this way, inputs named after its buttons</div>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 7-1 · the same valley, re-read
/** an old-map colour table: everything browned towards sepia */
const SEPIA = (() => {
  const N = 9, out = ['TITLE "old map"', `LUT_3D_SIZE ${N}`, ''];
  for (let b = 0; b < N; b++) for (let g = 0; g < N; g++) for (let r = 0; r < N; r++) {
    const c = [r / (N - 1), g / (N - 1), b / (N - 1)];
    const l = 0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2];
    const o = [l * 1.08 + 0.04, l * 0.92 + 0.03, l * 0.7 + 0.02];
    out.push(o.map(v => clamp01(v).toFixed(4)).join(' '));
  }
  return out.join('\n');
})();
const SEQ_MAIN = lines(`--# main_program;
procedure Main
--# global in out Sensors.State, Display.State;
--# derives Sensors.State from * &
--#         Display.State from *, Sensors.State;`);
export const S0303: React.FC = () => {
  const S = useS();
  const copy = S.on('copy') ? S.ease('copy', 26) : 0;
  const regrade = S.on('single') ? S.lin('single', 30) : 0;
  const add = S.on('add') ? S.ease('add', 30) : 0;
  const bar = S.on('startup') ? S.lin('startup', 70, 6) : 0;
  const walk = bar >= 1 ? S.f - S.at('startup', 76) : -1;
  const LX = 760, LY = 832, LR = 300;
  const tt = walk > 0 ? walk / 80 : 0;
  const fx = LX + LR * Math.cos(tt * Math.PI * 2 + Math.PI / 2), fy = LY + LR * 0.27 * Math.sin(tt * Math.PI * 2 + Math.PI / 2);
  const VB = {x: 240, y: 440, w: 1640, h: 560};
  const valley = (
    <svg width={VB.w} height={VB.h} viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`} style={{position: 'absolute', left: 0, top: 0}}>
      <Field x={300} y={500} w={920} h={430} kind="main" label="the main program's own thread" />
      <ellipse cx={LX} cy={LY} rx={LR} ry={LR * 0.27} fill="none" stroke={rgba(C.slate, 0.8)} strokeWidth={4} strokeDasharray="10 10" />
      <Basin x={520} y={575} rx={70} ry={28} label="Sensors.State" />
      <Basin x={1000} y={575} rx={70} ry={28} label="Display.State" />
      <Channel pts={[[590, 575], [760, 555], [930, 575]]} />
      <Figure x={walk > 0 ? fx : LX} y={walk > 0 ? fy : LY + LR * 0.27} walk={walk > 0 ? walk / 14 : 0} />
      {add > 0.01 ? (
        <g opacity={add}>
          <Field x={1330} y={500} w={480} h={430} kind="task" label="a new task" draw={add} />
          <Channel pts={[[1070, 575], [1180, 590], [1290, 730]]} draw={add} />
          <Basin x={1290} y={760} rx={70} ry={28} shared label="shared" />
        </g>
      ) : null}
    </svg>
  );
  return (
    <>
      <Title at="seq">Starting from a sequential program</Title>
      <Src x={100} y={190} w={820} s={22} title="a sequential main program · for example" lines={SEQ_MAIN} at="seq" hl={[{at: 'copy', a: 3, b: 5, c: C.violet}]} />
      {S.on('copy') ? (
        <div style={{position: 'absolute', left: mix(140, 1040, copy), top: mix(260, 180, copy), opacity: clamp01(copy * 2), color: C.text}}>
          <Parch x={0} y={0} w={780} title="partition annotation: copied word for word" s={21}
            lines={[{t: '--# global in out Sensors.State, Display.State;'}, {t: '--# derives Sensors.State from * &'}, {t: '--#         Display.State from *, Sensors.State;'}, ...(add > 0.3 ? [{t: '--#  … and what the new task adds', c: '#1e6b52'}] : [])]} />
        </div>
      ) : null}
      {/* the same valley: first as an old map, then re-read through a new colour table */}
      <div style={{position: 'absolute', left: VB.x, top: VB.y, width: VB.w, height: VB.h, color: C.text}}>
        <div style={{position: 'relative', width: VB.w, height: VB.h}}>{valley}</div>
        {regrade < 0.99 ? (
          <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - regrade}}>
            <Fx w={VB.w} h={VB.h} effects={[lut({content: SEPIA})]}>{valley}</Fx>
          </div>
        ) : null}
      </div>
      <Lbl at="single" d={20} x={1240} y={460} c={C.blue} s={26} out="add">one task: the main program, same flow</Lbl>
      {S.on('startup') ? (
        <div style={{position: 'absolute', left: 300, top: 1010, width: 920, opacity: S.lin('startup', 10), color: C.text}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 16}}>
            <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: C.slate, whiteSpace: 'nowrap'}}>start-up</div>
            <div style={{flex: 1, height: 14, borderRadius: 7, background: rgba(C.slate, 0.25), overflow: 'hidden'}}><div style={{width: `${bar * 100}%`, height: '100%', background: C.slate}} /></div>
            <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 700, color: bar >= 1 ? C.green : C.dim, whiteSpace: 'nowrap'}}>{bar >= 1 ? 'then the main program runs' : 'packages being set up'}</div>
          </div>
        </div>
      ) : null}
    </>
  );
};
