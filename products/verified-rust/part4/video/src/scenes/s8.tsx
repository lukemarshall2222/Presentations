// Scenes for section 8: Bit vectors
import React from 'react';
import {C, M, FONT, MONO, In, H, Svg, rgba, useS} from '../kit';
import {ErrBlock, Mark} from '../verus';
import {Illus} from '../fx';
import {Code, L2, Lbl, lineTop, lerp, tx, mx, Strip, Room, Tok} from '../motifs';

const STRIP = ['arithmetic'];
const B = (181).toString(2).padStart(32, '0'); // b, for example

// ---------------------------------------------------------------- F23 Numbers as rows of bits
export const F23: React.FC = () => {
  const S = useS();
  const X0 = 112, CWc = 50, G = 3, RY = 260;
  const cx = (i: number) => X0 + i * (CWc + G);
  const row = S.on('3.9s');
  const mask = S.ease('6.0s', 16);
  const div = S.ease('9.4s', 14), rise = S.ease('10.4s', 12);
  const sw = S.ease('20.4s', 14);
  const sweep = S.lin('21.4s', 26);
  const dimRows = 1 - S.lin('s3', 12);
  const into = S.ease('31.04s', 18);
  const bitCell = (bit: string, i: number, y: number, o = 1, red?: boolean) => (
    <g key={`${i}-${y}`} opacity={o}>
      <rect x={cx(i)} y={y} width={CWc} height={56} rx={6} fill={rgba(red ? C.amber : C.blue, bit === '1' ? 0.32 : 0.1)} stroke={red ? C.amber : C.blue} strokeWidth={2} />
      {sw > 0.5 && y === RY ? (
        <g>
          <rect x={cx(i) + 8} y={y + 18} width={34} height={20} rx={10} fill={bit === '1' ? C.green : '#3a404d'} />
          <circle cx={cx(i) + (bit === '1' ? 32 : 18)} cy={y + 28} r={8} fill={C.text} />
        </g>
      ) : <text x={cx(i) + CWc / 2} y={y + 38} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={26} fontWeight={700}>{bit}</text>}
    </g>
  );
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.slate}>Numbers as rows of bits</H>
      {row && dimRows > 0 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: dimRows}}>
          <Svg>
            <g opacity={S.lin('3.9s', 10)}>{B.split('').map((b, i) => bitCell(b, i, RY))}</g>
            {/* the mask for & 7 */}
            {mask > 0 ? <rect x={cx(0) - 4} y={RY - 6} width={(cx(29) - cx(0) - 2) * mask} height={68} rx={8} fill={rgba('#0b0c10', 0.72)} stroke={C.dim} strokeWidth={2} /> : null}
            {/* the copy, divided by eight: shifted right three places, the remainder rising */}
            {S.on('9.4s') ? B.split('').map((b, i) => {
              const j = i + 3 * div;
              const rem = i >= 29;
              if (rem) return <g key={'r' + i} transform={`translate(0 ${lerp(0, -66, rise)})`}>{bitCell(b, i, RY + 130, 1, true)}</g>;
              return j < 32 ? <g key={'c' + i} transform={`translate(${(j - i) * (CWc + G)} 0)`}>{bitCell(b, i, RY + 130, 1 - 0.5 * div)}</g> : null;
            }) : null}
            {sweep > 0 && sweep < 1 ? <rect x={cx(Math.floor(sweep * 32))} y={RY - 8} width={CWc} height={72} rx={8} fill={rgba(C.gold, 0.35)} /> : null}
          </Svg>
          <Lbl x={X0} y={RY - 46} at="3.9s" s={24} c={C.dim} mono w={700}>b: u32</Lbl>
          <Lbl x={X0 + 200} y={RY - 46} at="6.0s" s={24} c={C.gold} mono w={700}>b &amp; 7 keeps the last three</Lbl>
          <Lbl x={X0} y={RY + 200} at="9.4s" s={24} c={C.amber} mono w={700}>b % 8: the remainder after dividing by eight</Lbl>
          <Illus x={1600} y={RY - 48} t="for example" at="3.9s" />
          <Lbl x={cx(29)} y={RY + 200} at="10.4s" s={24} c={C.gold} w={700}>same</Lbl>
        </div>
      ) : null}
      <Code x={100} y={520} w={900} s={24} gut={false} lines={[
        {t: 'assert(b & 7 == b % 8);', at: 's1', bg: M.bad, bgAt: 's1', node: S.on('14.8s') ? (
          <svg width={30} height={35} style={{position: 'absolute', left: 24 * 0.8 + 9 * 14.4 - 8, top: 0, opacity: S.lin('14.8s', 8)}}>
            <rect x={0} y={0} width={30} height={35} fill="#111318" />
            <rect x={9} y={5} width={18} height={25} rx={3} fill="none" stroke={C.text} strokeWidth={2} />
            <line x1={1} y1={12} x2={9} y2={12} stroke={C.text} strokeWidth={2} /><line x1={1} y1={23} x2={9} y2={23} stroke={C.text} strokeWidth={2} />
          </svg>
        ) : null},
        {t: 'assert(b & 7 == b % 8) by (bit_vector);', at: 's2', bg: C.green, bgAt: '23.0s'},
      ]} />
      <Mark x={1020} y={532} s={40} kind="bad" at="s1" out="s2" />
      <Lbl x={1074} y={536} at="14.8s" out="s2" s={24} c={M.bad} w={700}>to Z3, &amp; is just a name</Lbl>
      <Mark x={1020} y={566} s={40} kind="ok" at="23.0s" />
      <Lbl x={1074} y={570} at="23.0s" s={24} c={M.ok} w={700}>32 switches, checked directly</Lbl>
      {/* the side room, called back */}
      {S.on('s3') ? (
        <Room x={1340} y={650} w={460} h={290} at="s3" light={1} door={S.ease('31.04s', 10) * (1 - S.ease('31.04s', 10, 22))} label="bit-vector">
          {S.on('31.04s') ? <div style={{position: 'absolute', left: lerp(-190, 30, into), top: 140, opacity: Math.min(1, into * 3)}}><Tok c={C.amber} s={24}>x == y</Tok></div> : null}
          {S.on('33.9s') ? <Mark x={190} y={100} s={50} kind="ok" at="33.9s" /> : null}
        </Room>
      ) : null}
      <Illus x={1340} y={606} t="side room: illustration" at="s3" />
      {S.on('26.4s') && !S.on('31.04s') ? <div style={{position: 'absolute', left: 1150, top: 770, opacity: S.lin('26.4s', 8)}}><Tok c={C.violet} s={24}>x == y</Tok></div> : null}
      <Lbl x={1150} y={826} at="26.4s" out="31.04s" s={24} c={C.violet} w={700}>stays outside</Lbl>
      <Code x={100} y={640} w={1000} s={22} at="s3" out="s4" lines={[
        {t: 'fn test_fails(x: u32, y: u32)', m: 'e'}, {t: '    requires', m: 's'}, {t: '        x == y,', m: 's', bg: C.violet, bgAt: '26.4s'},
        {t: '{', m: 'e'}, {t: '    assert(x & 3 == y & 3) by (bit_vector);', m: 'p', bg: M.bad, bgAt: '29.8s'}, {t: '}', m: 'e'},
      ]} />
      <Code x={100} y={640} w={1000} s={22} at={S.at('s4', 6)} lines={[
        {t: 'fn test_success(x: u32, y: u32)', m: 'e'}, {t: '    requires', m: 's'}, {t: '        x == y,', m: 's'},
        {t: '{', m: 'e'}, {t: '    assert(x & 3 == y & 3) by (bit_vector)', m: 'p'},
        {t: '        requires', m: 'p', bg: C.amber, bgAt: 's4'}, {t: '            x == y,', m: 'p', bg: C.amber, bgAt: 's4'}, {t: '    ;', m: 'p'}, {t: '}', m: 'e'},
      ]} />
      <ErrBlock x={1000} y={250} w={820} s={22} at="29.8s" out="s4" msg="`bit_vector` assertion not satisfied" src="    assert(x & 3 == y & 3) by (bit_vector);" caret={[4, 6]} />
    </>
  );
};

// ---------------------------------------------------------------- F24 What bit-vector mode is for
export const F24: React.FC = () => {
  const S = useS();
  const AY = 600;
  const seg = (k: string, next?: string) => S.on(k) && (next === undefined || !S.on(next));
  const cell = (x: number, y: number, w: number, bit: string | null, c = C.blue, key?: any, o = 1) => (
    <g key={key} opacity={o}>
      <rect x={x} y={y} width={w - 2} height={44} rx={4} fill={rgba(c, bit === '1' ? 0.4 : 0.1)} stroke={c} strokeWidth={1.5} />
      {bit !== null && w >= 30 ? <text x={x + w / 2 - 1} y={y + 31} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24} fontWeight={700}>{bit}</text> : null}
    </g>
  );
  // 1: truncation
  const keep = S.ease('6.6s', 16);
  // 2: no shared bits
  const A8 = '10100100', B8 = '01001010';
  const merge = S.ease('13.0s', 16);
  // 4: the 1 marching left
  const march = S.ease('21.7s', S.at('28.0s') - S.at('21.7s')) * 31 + S.ease('28.0s', 40) * 9;
  const fall = S.ease('28.0s', 16);
  const W64 = 26, X64 = 1800 - 64 * W64;
  const flick = S.on('35.0s') && !S.on('35.0s', 24) ? Math.floor((S.f - S.at('35.0s')) / 4) % 2 : -1;
  return (
    <>
      <Strip lit={STRIP} />
      <H color={C.slate}>What bit-vector mode is for</H>
      <Code x={100} y={240} w={1160} s={22} gut={false} lines={[
        {t: 'assert(a as u32 == a & 0xffff_ffff) by (bit_vector);', at: 's1', node: S.on('7.8s') ? <div style={{position: 'absolute', left: 1080, top: 2}}><Mark x={0} y={0} s={28} kind="ok" at="7.8s" /></div> : null},
        {t: 'assert((a & b) == 0 ==> (a | b) == (a + b) && (a + b) < 256) by (bit_vector);', at: 's2', node: S.on('15.4s') ? <div style={{position: 'absolute', left: 1080, top: 2}}><Mark x={0} y={0} s={28} kind="ok" at="15.4s" /></div> : null},
        {t: 'spec fn get_bit(val: u32, index: u32) -> bool {', at: 's3', c: C.violet},
        {t: '    0x1u32 & (val >> index) == 1', at: 's3', c: C.violet},
        {t: '}', at: 's3', c: C.violet},
        {t: 'assert(get_bit(128u32, 7)) by (bit_vector);', at: 's3', node: S.on('18.0s') ? <div style={{position: 'absolute', left: 1080, top: 2}}><Mark x={0} y={0} s={28} kind="ok" at="18.0s" /></div> : null},
        {t: 'assert(1u32 << y == 1u64 << y);', at: 's4', node: S.on('30.3s') ? <div style={{position: 'absolute', left: 1080, top: 2}}><Mark x={0} y={0} s={28} kind="bad" at="30.3s" /></div> : null},
        {t: 'assert(1u32 << y == 1u64 << y) by (bit_vector);', at: 's4', node: S.on('30.3s') ? <div style={{position: 'absolute', left: 1080, top: 2}}><Mark x={0} y={0} s={28} kind="bad" at="30.3s" /></div> : null},
      ]} />
      <Lbl x={1290} y={250} at="s1" s={24} c={C.dim} w={600}>truncation</Lbl>
      <Lbl x={1290} y={282} at="s2" s={24} c={C.dim} w={600}>overflow tests</Lbl>
      <Lbl x={1290} y={346} at="s3" s={24} c={C.dim} w={600}>your own spec functions</Lbl>
      <Lbl x={1290} y={456} at="s4" s={24} c={C.dim} w={600}>fails in both modes</Lbl>
      <Illus x={1640} y={AY - 50} t="illustration" at="s1" />
      {/* 1: a u64 cut to its low 32 bits */}
      {seg('s1', 's2') ? (
        <Svg>
          {Array.from({length: 64}, (_, i) => {
            const hi = i < 32;
            return cell(X64 + i * W64 - (hi ? keep * 60 : 0), AY + 20, W64, null, hi ? C.dim : C.blue, i, hi ? 1 - keep : 1);
          })}
          <rect x={X64 + 32 * W64 - 6} y={AY + 8} width={32 * W64 + 10} height={68} rx={8} fill="none" stroke={C.gold} strokeWidth={4} opacity={S.lin('6.6s', 8)} />
        </Svg>
      ) : null}
      {seg('s1', 's2') ? <Lbl x={X64 + 32 * W64} y={AY + 90} at="6.6s" s={24} c={C.gold} mono w={700}>a as u32: the low 32 bits</Lbl> : null}
      {/* 2: two rows with no shared bits merge, and no carry */}
      {seg('s2', 's3') ? (
        <Svg>
          {A8.split('').map((b, i) => cell(700 + i * 64, lerp(AY, AY + 40, merge), 64, b === '1' ? '1' : merge > 0.9 ? null : '0', C.blue, 'a' + i, b === '1' || merge < 0.9 ? 1 : 0))}
          {B8.split('').map((b, i) => cell(700 + i * 64, lerp(AY + 80, AY + 40, merge), 64, b === '1' ? '1' : merge > 0.9 ? null : '0', C.teal, 'b' + i, b === '1' || merge < 0.9 ? 1 : 0))}
          {merge > 0.9 ? '00000000'.split('').map((b, i) => cell(700 + i * 64, AY + 150, 64, b, S.on('15.4s') ? C.green : C.dim, 'c' + i)) : null}
        </Svg>
      ) : null}
      {seg('s2', 's3') ? <>
        <Lbl x={600} y={AY + 6} at="s2" out="13.0s" s={26} c={C.blue} mono w={700}>a</Lbl>
        <Lbl x={600} y={AY + 86} at="s2" out="13.0s" s={26} c={C.teal} mono w={700}>b</Lbl>
        <Lbl x={560} y={AY + 46} at="13.4s" s={26} c={C.text} mono w={700}>a | b</Lbl>
        <Lbl x={1240} y={AY + 158} at="15.4s" s={24} c={C.green} w={700}>carries: none</Lbl>
      </> : null}
      {/* 3: a call bubble opened in place */}
      {seg('s3', 's4') ? (
        <div style={{position: 'absolute', left: 300, top: AY + 30, ...mx(34, C.text, 700)}}>
          assert(<span style={{display: 'inline-block', padding: '4px 14px', borderRadius: 30, border: `2.5px solid ${C.violet}`, background: rgba(C.violet, 0.14)}}>{S.on('18.0s') ? <span style={{color: C.violet}}>0x1u32 &amp; (128u32 &gt;&gt; 7) == 1</span> : 'get_bit(128u32, 7)'}</span>)
        </div>
      ) : null}
      {seg('s3', 's4') ? <Lbl x={300} y={AY + 110} at="18.0s" s={26} c={C.dim} w={600}>inlined: the body sits where the call was</Lbl> : null}
      {/* 4: the 1 walks off the shorter row */}
      {seg('s4', 's5') ? (
        <Svg>
          {Array.from({length: 32}, (_, i) => cell(X64 + (32 + i) * W64, AY, W64, null, C.blue, 't' + i))}
          {Array.from({length: 64}, (_, i) => cell(X64 + i * W64, AY + 70, W64, null, C.teal, 'u' + i))}
          {S.on('21.7s') ? <circle cx={X64 + (63 - Math.min(march, 31.5 + fall * 1.5)) * W64 + W64 / 2} cy={AY + 22 + fall * 120} r={10} fill={C.gold} opacity={1 - fall} /> : null}
          <circle cx={X64 + (63 - march) * W64 + W64 / 2} cy={AY + 92} r={10} fill={C.gold} />
        </Svg>
      ) : null}
      {seg('s4', 's5') ? <>
        <Lbl x={X64} y={AY - 38} at="s4" s={24} c={C.blue} mono w={700}>1u32 &lt;&lt; y</Lbl>
        <Lbl x={X64} y={AY + 124} at="s4" s={24} c={C.teal} mono w={700}>1u64 &lt;&lt; y</Lbl>
        <Lbl x={X64 + 300} y={AY + 124} at="28.0s" s={24} c={M.bad} w={700}>falls off the shorter row: simply false</Lbl>
      </> : null}
      {/* 5: usize at both widths */}
      {S.on('s5') ? (
        <Svg>
          {S.on('35.0s', 24) ? <>
            {Array.from({length: 32}, (_, i) => cell(X64 + (32 + i) * W64, AY, W64, null, C.blue, 'y' + i))}
            {Array.from({length: 64}, (_, i) => cell(X64 + i * W64, AY + 70, W64, null, C.teal, 'z' + i, S.lin('35.0s', 10, 24)))}
          </> : Array.from({length: 64}, (_, i) => (i >= 32 || flick === 1) ? cell(X64 + i * W64, AY, W64, null, C.blue, 'z' + i) : null)}
        </Svg>
      ) : null}
      {S.on('s5') ? <Lbl x={X64} y={AY - 38} at="s5" s={24} c={C.blue} mono w={700}>usize: checked at 32 and at 64 bits</Lbl> : null}
    </>
  );
};
