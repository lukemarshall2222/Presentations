// Part 0, cold open: slides 6-1-1, 6-1-2, 6-1-3 and 6-2-1.
import React from 'react';
import {zoomBlur} from '@remotion/effects/zoom-blur';
import {C, FONT, MONO, rgba, useS, In, T, Svg, Arrow, Card} from '../kit';
import {CodeCard, Term, CBMC, Stamp, Padlock} from '../kani';
import {Fx, Illus} from '../fx';
import {Parser, Strip, ByteBox, Fan, MapBase, PARSER_TILE, PARSE_BUG, FIELD, hex, bell, mix, interpolate, CL} from '../motifs';

export const HARNESS = [
  '#[kani::proof]',
  'fn parse_any_buffer() {',
  '    let bytes: [u8; 8] = kani::any();',
  '    let len: usize = kani::any_where(|n| *n <= 8);',
  '    let buf = &bytes[..len];',
  '    let _ = parse(buf);',
  '}',
];

// ---------------------------------------------------------------- 6-1-1 · A parser with passing tests
export const S0001: React.FC = () => {
  const S = useS();
  const msg = [0x01, 0x00, 0x00, 0x02, 0xab, 0xcd];
  const B = 96, G = 14, X0 = 110, Y0 = 300;
  // the bytes drop into four slots, one field at a time, while parse's line for it is lit
  const slots = [{x: 110, w: 110, name: 'version', val: '1'}, {x: 270, w: 110, name: 'flags', val: '0'}, {x: 430, w: 220, name: 'length', val: '2'}, {x: 690, w: 220, name: 'body', val: 'AB CD'}];
  const fieldOf = [0, 1, 2, 2, 3, 3];
  const step = (k: number) => S.ease('bytes', 18, 10 + k * 26);
  const tB = S.at('bytes');
  const hl = [
    {at: tB + 10, a: 6, b: 6}, {at: tB + 36, a: 10, b: 10}, {at: tB + 62, a: 11, b: 11}, {at: tB + 88, a: 12, b: 12}, {at: tB + 114, a: 16, b: 16, c: C.green}, {at: tB + 140, a: 0, b: 0},
  ];
  return (
    <>
      <Parser x={930} y={190} w={950} s={20} at="panel" hl={hl} />
      <Illus x={1720} y={140} t="for example" at="panel" />
      <In at="bytes" x={110} y={232} from="fade"><T s={26} w={700} c={C.dim}>bytes from outside →</T></In>
      {msg.map((b, i) => {
        if (!S.on('bytes', i * 3)) return null;
        const p = step(fieldOf[i]);
        const sl = slots[fieldOf[i]];
        const inSlot = fieldOf[i] === 2 || fieldOf[i] === 3 ? i % 2 : 0;
        const x = mix(X0 + i * (B + G), sl.x + 7 + inSlot * (B + 10), p), y = mix(Y0, 540, p);
        const e = S.ease('bytes', 14, i * 3);
        return (
          <div key={i} style={{position: 'absolute', left: x - (1 - e) * 80, top: y, opacity: e}}>
            <ByteBox b={b} i={i} s={B} />
          </div>
        );
      })}
      {slots.map((sl, k) => (
        <In key={k} at="bytes" d={4} x={sl.x} y={526} from="fade">
          <div style={{width: sl.w + (k >= 2 ? 6 : 0), height: 124, boxSizing: 'border-box', borderRadius: 14, border: `2px dashed ${rgba(k < 3 ? FIELD[k] : C.slate, 0.6)}`}} />
          <div style={{marginTop: 10, fontFamily: FONT, fontSize: 26, fontWeight: 700, color: k < 3 ? FIELD[k] : C.dim}}>
            {sl.name}{S.on('bytes', 10 + k * 26 + 16) ? <span style={{color: C.text}}> = {sl.val}</span> : null}
          </div>
        </In>
      ))}
      <Term x={110} y={760} w={760} s={24} at="test" title="cargo test" rows={[
        {t: 'cargo test', cmd: true, at: 'test'},
        {t: 'test tests::parses_a_well_formed_message ... ok', at: S.at('test') + 20, c: C.text},
        {t: 'test result: ok. 1 passed', at: S.at('test') + 28, c: C.green},
      ]} />
    </>
  );
};

// ---------------------------------------------------------------- 6-1-2 · No claim, still FAILED
export const S0002: React.FC = () => {
  const S = useS();
  const tH = S.at('harness');
  const red = [0x01, 0xff, 0x00, 0x05, 0xff, 0xff, 0xff, 0xff];
  const B = 76, G = 10, RX = 300, RY = 790;
  const g = S.ease('ghost', 18);
  return (
    <>
      <CodeCard x={100} y={190} w={860} s={22} gut title="harness" lines={HARNESS.map((t, i) => ({t, m: 'h', at: tH + i * 4}))} />
      <Fan x={110} y={500} at="fan" n={12} rows={6} s={20} colW={230} step={2} />
      <Svg><Arrow x1={590} y1={590} x2={1080} y2={380} at="fan" d={10} color={C.violet} w={6} bend={-40} /></Svg>
      <CBMC x={1100} y={190} s={0.95} at="harness" d={10} busy={['fan', 'stamp']} />
      <Stamp x={1420} y={260} ok={false} at="stamp" sum=" ** 1 of 53 failed" s={30} />
      <In at="pick" x={RX} y={RY - 56} from="fade"><T s={26} w={700} c={C.red}>the buffer Kani found</T></In>
      {red.map((b, i) => (
        <In key={i} at="pick" d={i * 2} x={RX + i * (B + G)} y={RY} from="up">
          <ByteBox b={b} i={i} s={B} c={i >= 4 ? C.slate : undefined} style={{borderColor: i < 4 ? undefined : rgba(C.red, 0.8)}} />
        </In>
      ))}
      {[['version', '1', 0, 1], ['flags', '255', 1, 1], ['length', '5', 2, 2]].map(([t, v, i, n], k) => (
        <In key={k} at="pick" d={14 + k * 5} x={RX + (i as number) * (B + G)} y={RY + B + 10} w={(n as number) * (B + G) - G} from="fade">
          <T s={22} w={700} c={FIELD[k]} center lh={1.1}>{t}<br /><span style={{color: C.text}}>{v}</span></T>
        </In>
      ))}
      {/* the slice reaches one byte past the end: the ghost byte */}
      {S.on('ghost') ? (
        <>
          <div style={{position: 'absolute', left: RX + 8 * (B + G), top: RY, opacity: g}}><ByteBox b={null} s={B} ghost style={{opacity: 0.45 + 0.55 * Math.abs(Math.sin(S.f / 9))}} /></div>
          <Svg>
            <path d={`M${RX + 4 * (B + G)},${RY - 14} v-18 H${RX + 4 * (B + G) + (5 * (B + G) - G) * g} v18`} fill="none" stroke={C.red} strokeWidth={5} strokeLinejoin="round" />
          </Svg>
          <In at="ghost" d={6} x={RX + 4 * (B + G)} y={RY - 92} from="fade"><T s={26} mono c={C.red}>{'&buf[4..4 + body_len]'}<span style={{color: C.dim}}>{'  4..9, but len is 8'}</span></T></In>
          <In at="ghost" d={10} x={RX + 8 * (B + G) - 30} y={RY + B + 12} from="fade"><T s={24} w={700} c={C.red}>past the end</T></In>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 6-1-3 · Title
export const S0003: React.FC = () => {
  const S = useS();
  const p = S.ease('pull', 40);
  // camera: from deep inside the parser tile out to the whole map
  const T0 = PARSER_TILE, cx = T0.x + T0.w / 2, cy = T0.y + T0.h / 2;
  const z = mix(9, 1, p);
  const blur = bell(S.lin('pull', 40));
  const codeO = interpolate(p, [0, 0.45], [1, 0], CL);
  const title = S.sp('title');
  return (
    <>
      <Fx x={0} y={0} w={1920} h={1080} effects={blur > 0.03 ? [zoomBlur({amount: 70 * blur, center: [cx / 1920, cy / 1080], samples: 24})] : []}>
        <div style={{position: 'absolute', inset: 0, transform: `translate(${960 - cx}px, ${540 - cy}px) scale(${z})`, transformOrigin: `${cx}px ${cy}px`}}>
          <MapBase />
          {/* the parser's code, tiny inside its tile, visible only while zoomed in */}
          <div style={{position: 'absolute', left: T0.x + 6, top: T0.y + 6, width: T0.w - 12, height: T0.h - 30, overflow: 'hidden', opacity: codeO}}>
            {PARSE_BUG.slice(1, 13).map((l, i) => <div key={i} style={{fontFamily: MONO, fontSize: 3.6, lineHeight: '5px', whiteSpace: 'pre', color: C.blue}}>{l}</div>)}
          </div>
        </div>
      </Fx>
      <Illus x={1600} y={250} t="for example" at="pull" d={30} />
      {S.on('title') ? (
        <div style={{position: 'absolute', left: 460, top: 400, width: 1000, padding: '40px 50px', borderRadius: 30, background: rgba(C.bg, 0.94), border: `4px solid ${C.teal}`, textAlign: 'center', opacity: Math.min(1, title * 1.6), transform: `scale(${0.85 + 0.15 * title})`, boxShadow: '0 30px 80px rgba(0,0,0,0.6)'}}>
          <T s={110} w={800} center lh={1.02}>Follow the Tests</T>
          <T s={34} w={600} c={C.dim} center style={{marginTop: 14}}>Model-Checked Rust · video 6</T>
        </div>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- 6-2-1 · What to carry in
const Dealt: React.FC<{k: number; at: string; x: number; y: number; w: number; h: number; title: string; children: React.ReactNode}> = ({k, at, x, y, w, h, title, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  const p = S.ease(at, 22);
  const flip = interpolate(p, [0.35, 0.8], [180, 0], CL);
  const sx = 1720, sy = 860;
  const px = mix(sx - w / 2, x, p), py = mix(sy - h / 2, y, p);
  const front = flip < 90;
  return (
    <div style={{position: 'absolute', left: px, top: py, width: w, height: h, transform: `perspective(1400px) rotateY(${flip}deg) scale(${mix(0.35, 1, p)}) rotate(${(1 - p) * (k % 2 ? 6 : -6)}deg)`}}>
      {front ? (
        <Card color={C.teal} pad="22px 28px">
          <T s={22} w={800} c={C.teal} style={{letterSpacing: 2.5, textTransform: 'uppercase', marginBottom: 12}}>{k + 1} · {title}</T>
          {children}
        </Card>
      ) : <div style={{width: '100%', height: '100%', borderRadius: 24, background: `repeating-linear-gradient(45deg, ${C.panel2}, ${C.panel2} 14px, ${C.panel} 14px, ${C.panel} 28px)`, border: `3px solid ${C.line}`, transform: 'scaleX(-1)'}} />}
    </div>
  );
};
export const S0004: React.FC = () => {
  const S = useS();
  const left = 4 - [1, 2, 3, 4].filter(i => S.on(`c${i}`)).length;
  const W = 830, H = 330, X = [110, 980], Y = [180, 560];
  const chip = (t: string, c: string) => <span style={{fontFamily: MONO, fontSize: 24, color: c, background: rgba(c, 0.12), border: `2px solid ${rgba(c, 0.6)}`, borderRadius: 10, padding: '3px 10px', marginRight: 10, display: 'inline-block', marginBottom: 10}}>{t}</span>;
  return (
    <>
      {Array.from({length: left}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: 1640 - i * 6, top: 790 - i * 6, width: 160, height: 120, borderRadius: 14, background: `repeating-linear-gradient(45deg, ${C.panel2}, ${C.panel2} 10px, ${C.panel} 10px, ${C.panel} 20px)`, border: `3px solid ${C.line}`}} />
      ))}
      <Dealt k={0} at="c1" x={X[0]} y={Y[0]} w={W} h={H} title="A harness">
        <div style={{fontFamily: MONO, fontSize: 30, lineHeight: 1.5}}>
          <div style={{color: C.teal, fontWeight: 700}}>#[kani::proof]</div>
          <div style={{color: C.dim, textDecoration: 'line-through', opacity: 0.6}}>#[test]</div>
          <div>fn check() {'{ … }'}</div>
        </div>
        <T s={28} w={600} c={C.dim} style={{marginTop: 12}}>looks like a test; checked for every input at once</T>
      </Dealt>
      <Dealt k={1} at="c2" x={X[1]} y={Y[0]} w={W} h={H} title="Every input">
        <div>{chip('kani::any()', C.violet)}{chip('kani::any_where(…)', C.violet)}</div>
        <div>{chip('kani::assume(…)', C.gold)}{chip('kani::bounded_any::<_, N>()', C.violet)}</div>
        <T s={28} w={600} c={C.dim} style={{marginTop: 8}}>every value; an assumption narrows them; a collection of every length up to N</T>
      </Dealt>
      <Dealt k={2} at="c3" x={X[0]} y={Y[1]} w={W} h={H} title="Loops are unrolled">
        <div style={{display: 'flex', alignItems: 'center', gap: 12, marginTop: 10}}>
          {[1, 2, 3].map(i => <div key={i} style={{width: 92, height: 70, borderRadius: 10, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.12), fontFamily: MONO, fontSize: 26, color: C.text, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>turn {i}</div>)}
          <div style={{width: 8, height: 96, borderRadius: 4, background: C.gold}} />
          <div style={{width: 92, height: 70, borderRadius: 10, border: `3px dashed ${C.amber}`, fontFamily: FONT, fontSize: 40, fontWeight: 800, color: C.amber, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>?</div>
        </div>
        <T s={26} w={600} c={C.dim} style={{marginTop: 16}}><span style={{fontFamily: MONO, color: C.gold}}>#[kani::unwind(3)]</span> · could it go round again? the unwinding assertion fails</T>
      </Dealt>
      <Dealt k={3} at="c4" x={X[1]} y={Y[1]} w={W} h={H} title="The answer">
        <div>{chip('SUCCESS', C.green)}{chip('FAILURE', C.red)}{chip('UNREACHABLE', C.amber)}{chip('UNDETERMINED', C.amber)}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 24, marginTop: 6}}>
          <span style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.green, border: `3px solid ${C.green}`, borderRadius: 10, padding: '4px 12px'}}>VERIFICATION:- SUCCESSFUL</span>
          <span style={{position: 'relative', fontFamily: MONO, fontSize: 26, color: C.orange, paddingLeft: 40}}><Padlock x={0} y={-4} s={30} />-Z …</span>
        </div>
      </Dealt>
    </>
  );
};
