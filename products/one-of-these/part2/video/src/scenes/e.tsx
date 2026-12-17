// Chapters 7–8: let…else, close.
import React from 'react';
import {xyTranslate} from '@remotion/effects/translate';
import {radialWipe} from '@remotion/effects/radial-wipe';
import {C, FONT, MONO, H, In, Ring, Chip, rgba, useS} from '../kit';
import {RustCard, TerminalCard, rustGeom, termGeom} from '../rustkit';
import {R} from '../palette';
import {Track, trackGeom, Fx, Lab, lerp} from '../track';
import {EXISTED_IN, NESTED, PRODUCE, LET_ELSE} from '../code';
import {ADMITTED, DESCRIBE_LINES} from '../values';

const YearChip: React.FC<{state: 'Alabama' | 'Alaska'; at: string; d?: number; x: number; y: number}> = ({state, at, d = 0, x, y}) => (
  <In at={at} d={d} x={x} y={y} from="pop">
    <div style={{display: 'flex', alignItems: 'center', gap: 12, fontFamily: FONT, fontSize: 28, color: C.text, background: C.panel, border: `2px solid ${rgba(C.gold, 0.6)}`, borderRadius: 999, padding: '6px 20px'}}>
      {state} <span style={{fontFamily: MONO, color: R.val, fontWeight: 700}}>{ADMITTED[state]}</span>
    </div>
  </In>
);

// ---------------------------------------------------------------- S0701 work pushed into a branch
export const S0701: React.FC = () => {
  const S = useS();
  const nx = 900, ny = 360, ns = 22;
  const geo = rustGeom(nx, ny, ns);
  // the nesting bracket: depth 1 for the if let, depth 2 for the inner if/else
  const br = S.ease('nested', 30, 30);
  return (
    <>
      <H at="method">Work pushed into a branch</H>
      <RustCard x={90} y={250} s={21} at="method" code={EXISTED_IN} hl={[{line: 3, at: 'years', color: C.gold}, {line: 4, at: 'years', d: 8, color: C.gold}]} />
      <YearChip state="Alabama" at="years" x={90} y={600} />
      <YearChip state="Alaska" at="years" d={8} x={360} y={600} />
      <RustCard x={nx} y={ny} s={ns} at="nested" type="nested" typeDur={60} code={NESTED} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {br > 0 ? <>
          <path d={`M${nx - 18},${geo.lineTop(1)} h-16 V${lerp(geo.lineTop(1), geo.lineTop(9), br)} h16`} stroke={C.violet} strokeWidth={4} fill="none" />
          <path d={`M${nx - 44},${geo.lineTop(2)} h-16 V${lerp(geo.lineTop(2), geo.lineTop(7), br)} h16`} stroke={C.gold} strokeWidth={4} fill="none" />
          <text x={nx - 70} y={geo.lineY(1)} fill={C.violet} fontFamily={FONT} fontSize={22} textAnchor="end" opacity={br}>depth 1</text>
          <text x={nx - 70} y={geo.lineY(3)} fill={C.gold} fontFamily={FONT} fontSize={22} textAnchor="end" opacity={br}>depth 2</text>
        </> : null}
        {S.on('end') ? <ellipse cx={geo.colX(12)} cy={geo.lineY(8)} rx={110} ry={30} fill="none" stroke={rgba(C.red, 0.75)} strokeWidth={4} opacity={S.ease('end', 12)} /> : null}
      </svg>
      <In at="end" d={8} x={geo.colX(20)} y={geo.lineTop(8)}><Lab x={0} y={0} s={24} c={C.dim}>every other coin, at the very end</Lab></In>
    </>
  );
};

// ---------------------------------------------------------------- S0702 produce, or return early
export const S0702: React.FC = () => {
  const S = useS();
  const cx = 90, cy = 250, s = 26;
  const geo = rustGeom(cx, cy, s);
  const W = Math.round(Math.max(...PRODUCE.split('\n').map(l => l.length)) * s * 0.6 + 72);
  const right = cx + W;
  const pv = S.ease('value', 26), pl = S.ease('leaves', 26);
  return (
    <>
      <H at="produce">Produce, or return early</H>
      <RustCard x={cx} y={cy} s={s} at="produce" code={PRODUCE} hl={[{line: 2, at: 'value', color: C.green}, {line: 4, at: 'leaves', color: C.red}]} />
      <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {/* one branch: state flows down into the next line */}
        {pv > 0 ? <path d={`M${geo.colX(16)},${geo.lineY(2)} C${right + 40},${geo.lineY(2)} ${right + 40},${geo.lineY(7)} ${geo.colX(40)},${geo.lineY(7)}`} stroke={C.green} strokeWidth={5} fill="none" strokeDasharray="900" strokeDashoffset={900 * (1 - pv)} /> : null}
        {/* the other: return None curves off the card */}
        {pl > 0 ? <path d={`M${geo.colX(22)},${geo.lineY(4)} C${right + 120},${geo.lineY(4)} ${right + 220},${geo.lineY(3)} ${right + 420},${geo.lineY(1)}`} stroke={C.red} strokeWidth={5} fill="none" strokeDasharray="900" strokeDashoffset={900 * (1 - pl)} /> : null}
      </svg>
      <In at="value" d={20} x={right + 70} y={geo.lineY(5) - 18}><Lab x={0} y={0} s={28} c={C.green}>produces a value: <span style={{fontFamily: MONO}}>state</span></Lab></In>
      <In at="leaves" d={22} x={right + 230} y={geo.lineY(1) - 60}><Lab x={0} y={0} s={28} c={C.red}>leaves the function: <span style={{fontFamily: MONO}}>return None</span></Lab></In>
    </>
  );
};

// ---------------------------------------------------------------- S0703 let…else (pause)
export const S0703: React.FC = () => {
  const S = useS();
  const wx = 90, wy = 250, ww = 1100, wh = 300, s = 26;
  const cardH = 2 * 22 + LET_ELSE.split('\n').length * s * 1.5;
  const scroll = S.ease('happy', 70);
  const hide = S.lin('ask', 10);
  const tg = termGeom(330, 650, 26);
  return (
    <>
      <H at="letelse"><span style={{fontFamily: MONO}}>let…else</span></H>
      <div style={{position: 'absolute', inset: 0, opacity: 1 - hide}}>
        {/* the function's main body scrolls straight down past a fixed window: no sideways shift */}
        <div style={{position: 'absolute', left: wx, top: wy, width: ww, height: wh, overflow: 'hidden'}}>
          <Fx x={0} y={0} w={ww} h={cardH + 10} effects={[xyTranslate({x: 0, y: -(cardH - wh + 8) * scroll})]}>
            <RustCard x={0} y={0} s={s} at="letelse" code={LET_ELSE} hl={[{line: 1, at: 'letelse', color: C.violet}, {line: 2, at: 'letelse', d: 6, color: C.violet}]} />
          </Fx>
        </div>
        <div style={{position: 'absolute', left: wx - 6, top: wy - 6, width: ww + 12, height: wh + 12, borderRadius: 22, border: `2px solid ${rgba(C.slate, 0.35)}`, pointerEvents: 'none', opacity: S.ease('happy', 12)}} />
        <In at="letelse" d={30} x={1260} y={330} from="right">
          <div style={{fontFamily: MONO, fontSize: 28, color: C.text, background: R.code, border: `2px solid ${rgba(C.red, 0.6)}`, borderRadius: 14, padding: '12px 20px'}}>
            <span style={{color: R.kw}}>else</span> {'{'} <span style={{color: R.kw}}>return</span> <span style={{color: R.type}}>None</span>; {'}'}
          </div>
          <div style={{fontFamily: FONT, fontSize: 24, color: C.dim, marginTop: 10}}>a short side exit</div>
        </In>
        <In at="happy" d={10} x={1260} y={520}><Lab x={0} y={0} s={30} c={C.green}>the happy path: straight down</Lab></In>
      </div>
      <In at="ask" x={0} y={300} w={1920}>
        <div style={{textAlign: 'center', fontFamily: MONO, fontSize: 40, color: C.text}}>
          <span style={{color: R.fn}}>describe_state_quarter</span>(<span style={{color: R.type}}>Coin::Quarter</span>(<span style={{color: R.type}}>UsState::Alaska</span>))
          <div style={{fontFamily: FONT, fontSize: 40, fontWeight: 700, marginTop: 18}}>returns what?</div>
        </div>
      </In>
      <Ring x={960} y={560} />
      <TerminalCard x={330} y={650} w={1020} at="answer" cmd="" title="Output" lines={DESCRIBE_LINES.map((t, i) => ({t, at: 'answer', d: 6 + i * 6, c: i === 1 ? C.green : undefined}))} />
      <YearChip state="Alaska" at="answer" d={20} x={1380} y={tg.lineTop(1) - 6} />
    </>
  );
};

// ---------------------------------------------------------------- S0801 every case covered
export const S0801: React.FC = () => {
  const S = useS();
  const g = trackGeom(110, 470, 1700, [{w: 120}, {w: 120}, {w: 120}, {w: 120}], 50);
  const wipe = S.ease('four', 50);
  const four: [string, string][] = [['match', 'every case, in order'], ['_', 'the rest, on purpose'], ['if let', 'one case'], ['let…else', 'leave early']];
  return (
    <>
      <H at="track">Every case covered</H>
      <div style={{position: 'absolute', left: 0, top: 380, width: 1920, display: 'flex', justifyContent: 'center', gap: 40, opacity: S.on('four') ? 1 : 0}}>
        {four.map(([k, d], i) => (
          <div key={i} style={{width: 360, textAlign: 'center', padding: '26px 10px', borderRadius: 22, background: C.panel, border: `2px solid ${rgba(C.violet, 0.5)}`}}>
            <div style={{fontFamily: MONO, fontSize: 46, color: R.kw}}>{k}</div>
            <div style={{fontFamily: FONT, fontSize: 26, color: C.dim, marginTop: 10}}>{d}</div>
          </div>
        ))}
      </div>
      {/* the coin-sorting track, a callback, swept away once around its centre to reveal the four */}
      {wipe < 1 ? (
        <Fx x={0} y={250} w={1920} h={500} effects={S.on('four') ? [radialWipe({progress: wipe, startAngle: 0, center: [0.5, 0.5], direction: 'clockwise', feather: 12})] : []}>
          <div style={{position: 'absolute', left: 0, top: -250, width: 1920, height: 1080}}>
            <Track g={g} at="track" s={26} holes={[{label: 'Coin::Penny', val: '1'}, {label: 'Coin::Nickel', val: '5'}, {label: 'Coin::Dime', val: '10'}, {label: 'Coin::Quarter(state)', val: '25'}]} />
          </div>
        </Fx>
      ) : null}
      <In at="end" x={0} y={820} w={1920}>
        <div style={{textAlign: 'center', fontFamily: FONT, fontSize: 48, fontWeight: 700, color: C.text}}>Every case covered: by <span style={{fontFamily: MONO, color: R.kw}}>match</span>, or deliberately set aside.</div>
      </In>
    </>
  );
};
