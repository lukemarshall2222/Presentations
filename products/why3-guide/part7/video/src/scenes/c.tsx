// Chapter 3: algebraic types.
import React from 'react';
import {dropShadow} from '@remotion/effects/drop-shadow';
import {rings} from '@remotion/effects/rings';
import {C, FONT, MONO, In, H, Svg, rgba, useS, interpolate, CL} from '../kit';
import {Fx, Illus, Code, W, Lb, Note, lerp, clamp01, MiniComb, Chandelier, chandelier, CH, FLOOR} from './_shared';
import {RAL5} from '../model';

// ---------------------------------------------------------------- S0301 Sum and product
const Radio: React.FC<{on: number; label: string}> = ({on, label}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 22, color: C.text}}>
    <div style={{width: 44, height: 44, borderRadius: 22, border: `4px solid ${on > 0.5 ? C.teal : C.slate}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>
      <div style={{width: 22 * on, height: 22 * on, borderRadius: 11, background: C.teal}} />
    </div>
    <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: on > 0.5 ? C.text : C.dim}}>{label}</div>
  </div>
);
export const S0301: React.FC = () => {
  const S = useS();
  const noOn = S.lin('no', 8) * (1 - S.lin('yes', 8));
  const yesOn = S.lin('yes', 8);
  const field = S.ease('yes', 18, 6);
  const typed = S.on('yes', 22) ? Math.min(2, Math.floor((S.f - S.at('yes', 22)) / 6) + 1) : 0;
  const fx = 560, fy = 380;
  return (
    <>
      <H color={C.teal}>Sum and product</H>
      <MiniComb />
      <In at="decl" x={100} y={250}><Code code={`type maybe = No | Yes int`} size={34} /></In>
      <In at="decl" d={8} x={fx} y={fy} w={760} h={440} from="up">
        <div style={{width: 760, height: 440, boxSizing: 'border-box', borderRadius: 22, background: '#18213f', border: `3px solid ${C.line}`, padding: '30px 44px', color: C.text, position: 'relative'}}>
          <div style={{fontFamily: FONT, fontWeight: 700, fontSize: 26, color: C.dim}}>a value of type <span style={{fontFamily: MONO, color: C.teal}}>maybe</span></div>
          <div style={{marginTop: 26}}><Radio on={noOn} label="No" /></div>
          <div style={{marginTop: 26}}><Radio on={yesOn} label="Yes" /></div>
          <div style={{marginTop: 18, marginLeft: 66, height: 120 * field, overflow: 'hidden', opacity: field}}>
            <div style={{fontFamily: FONT, fontSize: 24, color: C.dim}}>int</div>
            <div style={{width: 300, height: 66, marginTop: 6, borderRadius: 10, background: '#0c1226', border: `3px solid ${C.teal}`, display: 'flex', alignItems: 'center', paddingLeft: 18, boxSizing: 'border-box', fontFamily: MONO, fontSize: 36, color: W.num}}>{'42'.slice(0, typed)}</div>
          </div>
        </div>
      </In>
      <Illus x={1136} y={334} at="decl" d={10} />
      <Lb at="no" d={8} out="yes" x={fx + 260} y={fy + 108} s={26} c={W.proved} it wt={600}>complete: nothing more to fill in</Lb>
      <In at="no" d={6} out="yes" x={100} y={420} from="fade"><Code code={`No`} size={34} /></In>
      <In at="yes" d={30} x={100} y={420} from="fade"><Code code={`Yes 42`} size={34} /></In>
      <Lb at="no" d={14} x={100} y={366} s={24} c={C.dim} it wt={500}>the value</Lb>
      <Svg>
        {S.on('sum') ? <path d={`M${fx + 790},${fy + 110} q 30,0 30,30 v 70 q 0,30 -30,30`} stroke={C.gold} strokeWidth={4} fill="none" opacity={S.lin('sum', 10)} /> : null}
        {S.on('prod') ? <path d={`M${fx + 420},${fy + 330} h 400`} stroke={C.gold} strokeWidth={4} opacity={S.lin('prod', 10)} /> : null}
      </Svg>
      <Lb at="sum" x={fx + 840} y={fy + 150} s={32} c={C.gold} wt={700}>sum = which button</Lb>
      <Lb at="prod" x={fx + 840} y={fy + 310} s={32} c={C.gold} wt={700}>product = the fields under it</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0302 Polymorphic and recursive
const Block: React.FC<{t: string; c: string}> = ({t, c}) => (
  <div style={{width: 120, height: 80, borderRadius: 12, background: rgba(c, 0.85), border: `3px solid ${C.text}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, color: C.bg}}>{t}</div>
);
const tailPt = (t: number) => ({x: 980 + t * 780, y: 470 + t * 330 + Math.sin(t * Math.PI * 3) * 45});
export const S0302: React.FC = () => {
  const S = useS();
  const intIn = S.on('some') ? S.sp('some') : 0;
  const swap = S.on('some', 42) ? S.ease('some', 14, 42) : 0;
  const unroll = S.ease('rec', 50, 10);
  const pts = Array.from({length: 41}, (_, i) => tailPt((i / 40) * unroll));
  const BOWS = [0.22, 0.5, 0.78];
  const bx = 150, by = 570;
  return (
    <>
      <H color={C.teal}>Polymorphic and recursive</H>
      <MiniComb />
      <In at="opt" x={100} y={250}><Code code={`type option 'a = None | Some 'a`} size={28} tag="copied from the source" /></In>
      {/* the lunchbox */}
      <Svg>
        <g opacity={S.lin('opt', 12, 6)}>
          <polygon points={`${bx},${by} ${bx + 440},${by} ${bx + 470},${by - 150} ${bx + 30},${by - 150}`} fill="#2f6f8f" stroke="#1d4a60" strokeWidth={4} />
          <text x={bx + 250} y={by - 55} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={48} fill="#e8f4ff">'a</text>
          <rect x={bx} y={by} width={440} height={200} rx={16} fill="#3d86ab" stroke="#1d4a60" strokeWidth={4} />
          <rect x={bx + 20} y={by + 14} width={400} height={170} rx={10} fill="#173244" />
        </g>
      </Svg>
      {intIn > 0 ? <div style={{position: 'absolute', left: bx + 160, top: by + 60 - (1 - intIn) * 160, opacity: 1 - swap}}><Block t="int" c={C.gold} /></div> : null}
      {swap > 0 ? <div style={{position: 'absolute', left: bx + 160, top: by + 60 - (1 - swap) * 160, opacity: swap}}><Block t="bool" c={C.violet} /></div> : null}
      <Lb at="none" x={bx} y={by + 220} s={30} c={C.text} mono wt={700} out="some">None: empty</Lb>
      <Lb at="some" x={bx} y={by + 220} s={30} c={C.text} mono wt={700}>Some 'a: any type fits</Lb>
      <In at="lib" x={bx} y={by + 280} from="pop"><div style={{fontFamily: MONO, fontSize: 26, color: C.teal, border: `2px solid ${C.teal}`, borderRadius: 8, padding: '4px 12px'}}>option.Option</div></In>
      {/* the kite tail */}
      <In at="rec" x={760} y={250} from="right"><Code code={`type list 'a = Nil | Cons 'a (list 'a)`} size={28} /></In>
      <Svg>
        {unroll > 0 ? (
          <g>
            <polygon points="910,420 960,380 1000,440 950,480" fill={C.red} stroke="#7a2030" strokeWidth={3} opacity={S.lin('rec', 10)} />
            <polyline points={pts.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke={C.slate} strokeWidth={4} />
            {BOWS.map((b, i) => {
              if (unroll < b) return null;
              const p = tailPt(b);
              const o = clamp01((unroll - b) * 8);
              return (
                <g key={i} opacity={o}>
                  <polygon points={`${p.x},${p.y} ${p.x - 40},${p.y - 26} ${p.x - 40},${p.y + 26}`} fill={C.gold} stroke="#8a6a1c" strokeWidth={3} />
                  <polygon points={`${p.x},${p.y} ${p.x + 40},${p.y - 26} ${p.x + 40},${p.y + 26}`} fill={C.gold} stroke="#8a6a1c" strokeWidth={3} />
                  <line x1={p.x} y1={p.y} x2={p.x} y2={p.y + 50} stroke={C.slate} strokeWidth={3} />
                  <rect x={p.x - 32} y={p.y + 50} width={64} height={50} rx={8} fill={C.blue} stroke={C.text} strokeWidth={2} />
                  <text x={p.x} y={p.y + 86} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.bg}>{i + 1}</text>
                  <text x={p.x} y={p.y - 36} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.gold}>Cons</text>
                </g>
              );
            })}
            {unroll >= 0.999 ? (
              <g opacity={S.lin('rec', 10, 60)}>
                <circle cx={tailPt(1).x} cy={tailPt(1).y} r={14} fill={C.slate} />
                <text x={tailPt(1).x - 20} y={tailPt(1).y + 50} fontFamily={MONO} fontWeight={700} fontSize={28} fill={C.slate}>Nil</text>
              </g>
            ) : null}
          </g>
        ) : null}
      </Svg>
      <Illus x={1600} y={420} at="rec" d={20} />
      <In at="lib" d={8} x={1240} y={900} from="pop"><div style={{fontFamily: MONO, fontSize: 26, color: C.teal, border: `2px solid ${C.teal}`, borderRadius: 8, padding: '4px 12px'}}>list.List</div></In>
      <Lb at="lib" d={12} x={760} y={340} s={24} c={C.dim} it wt={500}>both are in the standard library</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0303 Mutual recursion
const HX = 1380, HY = 300;
export const S0303: React.FC = () => {
  const S = useS();
  const level = S.ease('each', 60) * 6;
  const swing = S.on('with') ? Math.exp(-(S.f - S.at('with')) / 18) * Math.sin((S.f - S.at('with')) / 4) * 5 : 0;
  const hang = S.ease('with', 14);
  return (
    <>
      <H color={C.teal}>Mutual recursion</H>
      <MiniComb />
      <Svg>
        <rect x={100} y={HY - 30} width={1700} height={10} rx={5} fill="#4a5578" opacity={S.lin('decl', 12)} />
        <Chandelier hx={HX} hy={HY} level={level} show={S.lin('decl', 14, 6)} />
        {hang > 0 ? (
          <g opacity={hang}>
            <line x1={HX} y1={HY - 20} x2={150} y2={400} stroke={rgba(C.slate, 0.7)} strokeWidth={3} />
            <line x1={HX} y1={HY - 20} x2={820} y2={400} stroke={rgba(C.slate, 0.7)} strokeWidth={3} />
          </g>
        ) : null}
      </Svg>
      <In at="decl" x={100} y={400} from="fade">
        <div style={{transform: `rotate(${swing}deg)`, transformOrigin: '50% 0'}}>
          <Code code={`type tree   = Node elt forest\nwith forest = Empty | Cons tree forest`} size={30} w={780} tag="copied from the source" />
        </div>
      </In>
      <Lb at="decl" d={10} x={100} y={578} s={24} c={C.dim} it wt={500}>elt: some element type, declared elsewhere</Lb>
      <Illus x={1640} y={HY + 20} at="decl" d={10} />
      <In at="each" d={40} x={100} y={650} from="up">
        <div style={{display: 'flex', flexDirection: 'column', gap: 18, color: C.text}}>
          {[[CH.GLASS, 'glass drop = a tree:', 'Node elt forest'], [CH.BRASS, 'brass arm = a forest:', 'Cons tree forest'], [CH.BRASS, 'bare end of an arm:', 'Empty']].map(([c, t, m], i) => (
            <div key={i} style={{display: 'flex', alignItems: 'center', gap: 16, opacity: S.lin('each', 10, 40 + i * 10)}}>
              <div style={{width: 30, height: 30, borderRadius: i === 0 ? '50% 50% 50% 50% / 60% 60% 40% 40%' : 15, background: c}} />
              <span style={{fontFamily: FONT, fontSize: 28, color: C.text}}>{t}</span>
              <span style={{fontFamily: MONO, fontSize: 28, color: c}}>{m}</span>
            </div>
          ))}
        </div>
      </In>
      <Lb at="with" d={10} x={100} y={880} s={28} c={C.gold} wt={700}>declared in one step, joined by with</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0304 A field shared by every shape
const COLS = [{t: 'constructor', w: 300}, {t: 'size', w: 220}, {t: 'other', w: 340}];
const ROWS = [['MayBe', 'int', 'option int'], ['Many', 'int', 'list int']];
export const S0304: React.FC = () => {
  const S = useS();
  const lift = S.ease('name', 20);
  const move = S.ease('name', 30, 22);
  const fold = S.ease('sig', 16);
  const sx = 300, sy = 520, rh = 84;
  const colX = sx + COLS[0].w;
  return (
    <>
      <H color={C.teal}>A field shared by every shape</H>
      <MiniComb />
      <In at="sheet" x={100} y={250}><Code code={`type t =\n  | MayBe (size: int) (option int)\n  | Many  (size: int) (list int)`} size={28} tag="copied from the source" /></In>
      <In at="sheet" d={8} x={sx} y={sy} from="up">
        <div style={{position: 'relative', width: 860, height: rh * 3, color: C.text}}>
          {[0, 1, 2].map(r => {
            let x = 0;
            return COLS.map((c, k) => {
              const cell = <div key={`${r}${k}`} style={{position: 'absolute', left: x, top: r * rh, width: c.w, height: rh, boxSizing: 'border-box', border: `2px solid ${C.line}`, background: r === 0 ? '#202a4d' : '#141b34',
                display: 'flex', alignItems: 'center', paddingLeft: 18, fontFamily: r === 0 ? FONT : MONO, fontWeight: r === 0 ? 700 : 500, fontSize: r === 0 ? 26 : 30, color: r === 0 ? C.dim : C.text,
                opacity: k === 1 ? 0 : 1}}>{r === 0 ? c.t : ROWS[r - 1][k]}</div>;
              x += c.w;
              return cell;
            });
          })}
          <div style={{position: 'absolute', left: COLS[0].w, top: 0, width: COLS[1].w, height: rh * 3, boxSizing: 'border-box', border: `3px dashed ${rgba(C.slate, 0.5 * lift)}`}} />
        </div>
      </In>
      {/* the size column as a strip that lifts out */}
      {S.on('sheet', 8) ? (
        <div style={{position: 'absolute', left: lerp(colX, 1330, move), top: sy - lift * 30 + move * 40, width: COLS[1].w, height: rh * 3 * (1 - 0.66 * fold), overflow: 'hidden', opacity: S.lin('sheet', 10, 8) * (1 - fold),
          boxShadow: lift > 0 ? `0 ${20 * lift}px 40px rgba(0,0,0,0.5)` : undefined}}>
          {[0, 1, 2].map(r => (
            <div key={r} style={{height: rh, boxSizing: 'border-box', border: `2px solid ${S.on('name') ? C.gold : C.line}`, background: r === 0 ? (S.on('name') ? rgba(C.gold, 0.3) : '#202a4d') : '#141b34',
              display: 'flex', alignItems: 'center', paddingLeft: 18, fontFamily: r === 0 ? FONT : MONO, fontWeight: r === 0 ? 700 : 500, fontSize: r === 0 ? 26 : 30, color: r === 0 ? (S.on('name') ? C.gold : C.dim) : C.text}}>{r === 0 ? 'size' : 'int'}</div>
          ))}
        </div>
      ) : null}
      <In at="sig" d={8} x={1300} y={600} from="pop"><Code code={`size : t -> int`} size={36} hl={[1]} hlColor={C.gold} /></In>
      <Lb at="sig" d={16} x={1300} y={700} s={26} c={C.dim} it wt={500}>a projection, like a record field</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0305 Ghost constructor arguments
export const S0305: React.FC = () => {
  const S = useS();
  const sw = S.ease('compiled', 24);
  const lampX = lerp(360, 1000, sw), lampY = lerp(560, 300, sw);
  const sh = 1 - sw;
  const tx = 860, ty = 560, tw = 260, th = 170;
  return (
    <>
      <H color={FLOOR.ghost}>Ghost constructor arguments</H>
      <MiniComb />
      <In at="decl" x={100} y={250}><Code code={`type answer =\n  | Yes (ghost int)\n  | No`} size={30} hl={[2]} hlColor={FLOOR.ghost} tag="copied from the source" /></In>
      <Svg>
        <g opacity={S.lin('decl', 12, 6)}>
          <ellipse cx={1000} cy={ty + th + 10} rx={620} ry={110} fill="#3a4568" />
          <ellipse cx={1000} cy={ty + th + 10} rx={520} ry={80} fill="#4a5780" />
          {/* the lamp */}
          <polygon points={`${lampX},${lampY} ${tx},${ty + th} ${tx + tw},${ty + th}`} fill={rgba('#fff2c0', 0.08)} />
          <circle cx={lampX} cy={lampY} r={30} fill="#fff2c0" stroke="#c9a85a" strokeWidth={4} />
          <rect x={lampX - 8} y={lampY - 90} width={16} height={60} fill="#7d86a6" />
        </g>
      </Svg>
      <Lb at="compiled" d={20} x={1040} y={282} s={26} c={C.gold} wt={700}>extracted code</Lb>
      {S.on('decl', 6) ? (
        <Fx x={tx - 60} y={ty - 60} w={760} h={340} effects={[dropShadow({radius: 6, offsetX: 230 * sh, offsetY: 60 * sh, opacity: 0.85 * sh, color: '#140f2a'})]}>
          <div style={{position: 'absolute', left: 80, top: 70, width: tw - 40, height: th - 20, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 120, color: FLOOR.ghost}}>42</div>
        </Fx>
      ) : null}
      <In at="decl" d={6} x={tx} y={ty} from="fade">
        <div style={{width: tw, height: th, borderRadius: 22, background: 'linear-gradient(180deg,#3d6fd0,#2a4fa0)', border: `4px solid ${C.text}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 56, color: C.text, boxSizing: 'border-box'}}>Yes</div>
      </In>
      <Lb at="decl" d={24} out="compiled" x={1190} y={ty + th + 50} s={26} c={FLOOR.ghost} wt={700}>ghost: visible to the proof</Lb>
      <Lb at="compiled" d={24} x={tx - 40} y={ty + th + 120} s={28} c={C.text} wt={600}>compiled: only Yes remains</Lb>
      <Illus x={1600} y={480} at="decl" d={12} />
    </>
  );
};

// ---------------------------------------------------------------- S0306 Non-uniform types
const RC = {x: 1320, y: 600, s: 720};
const RR = [104, 205, 306];
export const S0306: React.FC = () => {
  const S = useS();
  const open = S.ease('rings', 30);
  const disc = lerp(0, 340, open);
  const bead = (k: number) => S.on('five') ? S.sp('five', k * 5) : 0;
  const outer = [-24, -9, 9, 24];
  const pol = (r: number, deg: number) => ({x: RC.x + r * Math.cos((deg * Math.PI) / 180), y: RC.y + r * Math.sin((deg * Math.PI) / 180)});
  return (
    <>
      <H color={C.teal}>Non-uniform types</H>
      <MiniComb />
      <In at="decl" x={100} y={250}><Code code={`type ral 'a =\n  | Empty\n  | Zero    (ral ('a, 'a))\n  | One  'a (ral ('a, 'a))`} size={28} tag="copied from the source" /></In>
      {S.on('rings') ? (
        <Fx x={RC.x - RC.s / 2} y={RC.y - RC.s / 2} w={RC.s} h={RC.s} effects={[rings({colors: [C.gold, C.teal, C.violet], center: [0.5, 0.5], thickness: 12, gap: 88, offset: 10, maskToSourceAlpha: true})]}>
          <div style={{position: 'absolute', left: RC.s / 2 - disc, top: RC.s / 2 - disc, width: disc * 2, height: disc * 2, borderRadius: '50%', background: '#121a33'}} />
        </Fx>
      ) : null}
      <Svg>
        <circle cx={RC.x} cy={RC.y} r={8} fill={C.slate} opacity={S.lin('decl', 10)} />
        {S.on('five') ? (
          <g>
            {(() => { const p = pol(RR[0], -90); const b = bead(0); return <g opacity={b}><circle cx={p.x} cy={p.y - (1 - b) * 80} r={22} fill={C.blue} stroke={C.text} strokeWidth={3} /><text x={p.x} y={p.y + 9 - (1 - b) * 80} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.bg}>1</text></g>; })()}
            {outer.map((deg, i) => {
              const p = pol(RR[2], deg - 90);
              const b = bead(1 + i);
              return <g key={i} opacity={b}><circle cx={p.x} cy={p.y - (1 - b) * 80} r={22} fill={C.blue} stroke={C.text} strokeWidth={3} /><text x={p.x} y={p.y + 9 - (1 - b) * 80} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={24} fill={C.bg}>{i + 2}</text></g>;
            })}
            <g opacity={S.lin('five', 10, 30)} fill="none" stroke={C.gold} strokeWidth={3}>
              {[[0, 1], [2, 3]].map(([a, b], k) => { const p = pol(RR[2] + 34, outer[a] - 90), q = pol(RR[2] + 34, outer[b] - 90); return <path key={k} d={`M${p.x},${p.y} Q ${(p.x + q.x) / 2},${(p.y + q.y) / 2 - 22} ${q.x},${q.y}`} />; })}
              {(() => { const p = pol(RR[2] + 64, outer[0] - 90), q = pol(RR[2] + 64, outer[3] - 90); return <path d={`M${p.x},${p.y} Q ${(p.x + q.x) / 2},${(p.y + q.y) / 2 - 34} ${q.x},${q.y}`} />; })()}
            </g>
          </g>
        ) : null}
      </Svg>
      <In at="rings" d={20} x={100} y={520} from="fade">
        <div style={{display: 'flex', flexDirection: 'column', gap: 12, color: C.text}}>
          {[['inner ring', 'single elements', C.teal], ['middle ring', 'pairs', C.violet], ['outer ring', 'pairs of pairs', C.gold]].map(([a, b, c], i) => (
            <div key={a} style={{display: 'flex', gap: 14, alignItems: 'baseline', opacity: S.lin('rings', 10, 20 + i * 8)}}>
              <span style={{fontFamily: FONT, fontWeight: 800, fontSize: 28, color: c, width: 180}}>{a}</span>
              <span style={{fontFamily: FONT, fontSize: 28, color: C.text}}>{b}</span>
              {S.on('five') ? <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: C.dim, marginLeft: 12, opacity: S.lin('five', 10, 20 + i * 6)}}>{RAL5[i]}</span> : null}
            </div>
          ))}
        </div>
      </In>
      <In at="digits" x={100} y={720} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 26, color: C.text}}>
          {['1', '0', '1'].map((d, i) => <div key={i} style={{width: 70, height: 84, borderRadius: 12, border: `3px solid ${[C.teal, C.violet, C.gold][i]}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 54, color: C.text}}>{d}</div>)}
          <div style={{fontFamily: FONT, fontSize: 28, color: C.gold, fontWeight: 700, marginLeft: 10}}>read outward,<br />least significant first: five</div>
        </div>
      </In>
      <Illus x={1600} y={240} at="five" d={4} />
      <Lb at="poly" x={100} y={860} w={800} s={26} c={C.dim} it wt={500}>polymorphic recursion: functions on it call themselves at a different type, in logic and in programs</Lb>
    </>
  );
};

// ---------------------------------------------------------------- S0307 Tuples and records are single shapes
export const S0307: React.FC = () => {
  const S = useS();
  const tA = S.ease('tuple', 24), tB = S.ease('record', 26);
  const sheetX = tB > 0 ? lerp(270, 1070, tB) : lerp(-700, 270, tA);
  const tabs = S.ease('only', 18);
  const TABS = ['mutable', 'invariant', 'private'];
  return (
    <>
      <H color={C.teal}>Tuples and records are single shapes</H>
      <MiniComb />
      <Illus x={100} y={250} at="tuple" d={8} />
      {/* the record card, with tabs underneath */}
      {TABS.map((t, i) => (
        <div key={t} style={{position: 'absolute', left: 1110 + i * 170, top: 570 + tabs * 130, width: 160, height: 70, borderRadius: '0 0 12px 12px', background: C.gold, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 8, boxSizing: 'border-box',
          fontFamily: MONO, fontWeight: 700, fontSize: 24, color: C.bg, opacity: S.on('record') ? 1 : 0}}>{t}</div>
      ))}
      <In at="tuple" x={300} y={480} from="fade">
        <div style={{width: 500, height: 200, borderRadius: 18, background: '#18213f', border: `3px solid ${C.teal}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>tuple type</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 46, color: C.text}}>(int, bool)</div>
        </div>
      </In>
      <In at="record" x={1100} y={480} from="fade">
        <div style={{width: 500, height: 200, borderRadius: 18, background: '#18213f', border: `3px solid ${C.teal}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 26, color: C.dim}}>record type</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 40, color: C.text}}>{'{ a: int; b: bool }'}</div>
        </div>
      </In>
      {/* the template sheet */}
      {S.on('tuple') ? (
        <div style={{position: 'absolute', left: sheetX, top: 440, width: 560, height: 280, borderRadius: 20, border: `3px solid ${rgba('#dff4ff', 0.8)}`, background: rgba('#dff4ff', 0.12), boxSizing: 'border-box'}}>
          <div style={{position: 'absolute', left: 18, top: 6, fontFamily: FONT, fontWeight: 800, fontSize: 26, color: '#dff4ff', letterSpacing: 1}}>one constructor</div>
        </div>
      ) : null}
      <Lb at="tuple" d={20} x={300} y={760} w={500} s={26} c={C.dim} wt={500}>generated on the fly; written with parentheses and commas</Lb>
      <Lb at="only" d={20} x={300} y={860} s={28} c={C.teal} wt={700}>tuple: no extras</Lb>
      <Lb at="only" d={24} x={1100} y={830} s={28} c={C.gold} wt={700}>only records have these</Lb>
    </>
  );
};

