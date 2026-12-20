// Cold open: a Pos plus a Nat, both ways round; the table answers without naming the row. Title over the course 3 → 8.
import React from 'react';
import {C, H, Svg, useS, rgba, interpolate, CL, MONO, FONT} from '../kit';
import {LeanCard, leanGeom, Info} from '../lean';
import {Illus} from '../motifs';
import {InstanceTable, IRow} from '../instances';
import {Course, MAP} from '../course';
import {Tx, Cap, TPOS, TNAT, lerp, smooth, cl01} from '../world';
import {HADD_EVALS} from '../code';

/** The two evals: line 2 is drawn as line 1's copy whose two type names swap places in an arc. */
const S1 = {x: 100, y: 420, s: 44};
export const S0001: React.FC = () => {
  const S = useS();
  const g = leanGeom(S1.x, S1.y, S1.s);
  const [l1, l2] = HADD_EVALS.split('\n');
  const W = Math.round(l1.length * S1.s * 0.6 + S1.s * 1.6 + 8);
  const sw = smooth(S.lin('turn', 26, 10));
  const copy = S.ease('turn', 12);
  const done = S.on('turn', 38);
  // columns of the two type names in the line: "#eval (3 : Pos) + (5 : Nat)"
  const cPos = l1.indexOf('Pos'), cNat = l1.indexOf('Nat');
  const y2 = g.mid(2) - S1.s * 0.62;
  const tn = (t: string, from: number, to: number, up: number) => {
    const x = lerp(g.col(from), g.col(to), sw), y = y2 - Math.sin(sw * Math.PI) * up;
    return <div style={{position: 'absolute', left: x, top: y, fontFamily: MONO, fontSize: S1.s, lineHeight: `${S1.s * 1.45}px`, color: t === 'Pos' ? TPOS : TNAT, whiteSpace: 'pre', transform: 'translateY(-0.18em)'}}>{t}</div>;
  };
  const under = (line: number, c0: number, n: number, col: string, at: string, d = 0) => {
    const p = S.ease(at, 12, d);
    return p > 0 ? <rect x={g.col(c0)} y={g.under(line) + 2} width={n * g.cw * p} height={5} rx={2.5} fill={col} /> : null;
  };
  const rows: IRow[] = [
    {id: 'a', cls: 'Add', args: ['Nat']},
    {id: 'b', cls: 'Mul', args: ['Nat']},
    {id: 'c', cls: 'ToString', args: ['Pos']},
    {id: 'x', cls: 'HAdd', args: ['Pos', 'Nat', 'Pos'], ghost: 0},
    {id: 'd', cls: 'OfNat', args: ['Pos', '(n + 1)']},
    {id: 'e', cls: 'HAdd', args: ['α', 'α', 'α'], arrow: '←', impl: 'Add α', implC: C.teal},
    {id: 'f', cls: 'Append', args: ['String']},
  ];
  return (<>
    <LeanCard x={S1.x} y={S1.y} s={S1.s} w={W} at="lines"
      lines={[{t: l1}, {t: done ? l2 : ' ', at: 'turn'}]} />
    {/* the copy of line 1 whose types swap */}
    {S.on('turn') && !done ? <div style={{opacity: copy}}>
      <div style={{position: 'absolute', left: g.col(0), top: y2, fontFamily: MONO, fontSize: S1.s, lineHeight: `${S1.s * 1.45}px`, whiteSpace: 'pre', transform: 'translateY(-0.18em)'}}>
        <span style={{color: C.blue, fontWeight: 700}}>#eval</span> (<span style={{color: C.gold}}>3</span> :{'    '}) + (<span style={{color: C.gold}}>5</span> :{'    '})
      </div>
      {tn('Pos', cPos, cNat, 30)}
      {tn('Nat', cNat, cPos, -30)}
    </div> : null}
    <Svg>
      {under(1, cPos - 5, 9, TPOS, 'lines', 8)}
      {under(1, cNat - 5, 9, TNAT, 'lines', 14)}
      {done ? under(2, cPos - 5, 9, TNAT, 'turn', 38) : null}
      {done ? under(2, cNat - 5, 9, TPOS, 'turn', 38) : null}
    </Svg>
    <Info x={S1.x + W + 36} y={S1.y - 4} w={220} s={40} lines={[{t: '8'}, {t: '8', at: S.at('turn', 40)}]} at="eight" />
    {S.on('types') ? <Cap x={S1.x} y={g.line(3) + 40} s={32} c={C.text} o={S.ease('types', 12)}>two types, one plus sign: <span style={{color: TPOS}}>Pos</span> and <span style={{color: TNAT}}>Nat</span></Cap> : null}
    {S.on('add') ? <Cap x={S1.x} y={g.line(3) + 92} s={30} o={S.ease('add', 12)}>Add: <span style={{fontFamily: MONO, color: C.text}}>α → α → α</span>, one type</Cap> : null}
    <InstanceTable x={1190} y={330} w={630} s={26} rows={rows} at="chosen"
      lookups={[{at: S.at('chosen', 16), to: 'x', per: 6, back: true, hold: 20}]} />
    {S.on('chosen', 60) ? <Cap x={1190} y={760} w={630} center o={S.ease('chosen', 12, 60)}>one row picked, not named</Cap> : null}
  </>);
};

// ------------------------------------------------------------------ S0002 Title over the course, control 3 to control 8
export const COURSE38 = [{x: 150, y: 560}, {x: 330, y: 400}, {x: 220, y: 230}, {x: 470, y: 150}, {x: 640, y: 320}, {x: 560, y: 560}];
export const S0002: React.FC = () => {
  const S = useS();
  const sheet = S.sp('map', 0, {damping: 18});
  const draw = S.lin('map', 40, 4);
  const run = S.lin('title', 60);
  const title = S.ease('title', 20);
  const sub = S.ease('sub', 20);
  const MX = 140, MY = 210, MW = 1640, MH = 760;
  return (<>
    <Svg style={{opacity: Math.min(1, sheet * 1.4), transform: `translateY(${(1 - sheet) * 60}px)`}}>
      <Course x={MX} y={MY} w={MW} h={MH} ctrls={COURSE38.map(c => ({x: c.x + 50, y: c.y * 1.1 + 40}))} start={false} first={3} r={36} draw={draw} run={run} seed="fbs" />
      {/* the map's title panel, white, over the margin */}
      <rect x={MX + 790} y={MY + 150} width={800} height={430} rx={8} fill={MAP.paper} stroke={MAP.ink} strokeWidth={2} opacity={0.97} />
    </Svg>
    <Illus x={MX + 30} y={MY + 30} t="illustration" o={sheet} />
    <div style={{position: 'absolute', left: MX + 836, top: MY + 220, width: 740, opacity: title, transform: `translateY(${(1 - title) * 18}px)`}}>
      <div style={{fontFamily: FONT, fontSize: 86, fontWeight: 800, color: MAP.ink, lineHeight: 1.0, whiteSpace: 'nowrap'}}>Found by Search</div>
      <div style={{width: 160, height: 8, background: MAP.mag, borderRadius: 4, marginTop: 26}} />
    </div>
    <div style={{position: 'absolute', left: MX + 836, top: MY + 380, width: 720, fontFamily: FONT, fontSize: 40, fontWeight: 600, color: '#5b5650', lineHeight: 1.25, opacity: sub, transform: `translateY(${(1 - sub) * 14}px)`}}>
      steering how Lean picks an instance
    </div>
  </>);
};
