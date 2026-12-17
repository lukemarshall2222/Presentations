// Chapter 1 (second half): pause 4; pooling; LeNet-5 and AlexNet; reuse and reshape.
import React from 'react';
import {pixelate} from '@remotion/effects/pixelate';
import {C, FONT, MONO, In, T, H, Svg, Chip, Ring, rgba, useS} from '../kit';
import {Fx, Illus, Lbl, Txt, lerp, clamp01, POOL, EDGE_MAX, SLABS, FLAT, CONV_MACS, CONV_PARAMS, FC_MACS, FC_PARAMS, LENET, LENET_C1_CONN, LENET_TOTAL, UNPADDED} from './_shared';
import {Net, EdgeMap} from './a';

// ---------------------------------------------------------------- S0103 Pause: size and count
export const S0103: React.FC = () => {
  const S = useS();
  const gx = 180, gy = 380, gs = 500, px = gs / 100;
  const ax = S.ease('across', 60, 6), dn = S.ease('down', 50, 4);
  const fx = gx + ax * (UNPADDED - 1) * px, fy = gy + dn * (UNPADDED - 1) * px;
  const padded = S.ease('padded', 24, 10);
  return (
    <>
      <H color={C.amber}>Pause: size and count</H>
      <Lbl at="q" x={140} y={250} c={C.text} s={30}>A 100 × 100 image, a 3 × 3 filter, no padding.</Lbl>
      <Lbl at="q" d={6} x={140} y={296} c={C.gold} s={30}>Output size? Free parameters?</Lbl>
      <Svg>
        {Array.from({length: 100}, (_, i) => <rect key={i} x={gx + (i % 10) * 50} y={gy + Math.floor(i / 10) * 50} width={49} height={49} fill={(i + Math.floor(i / 10)) % 2 ? C.panel2 : rgba(C.slate, 0.18)} />)}
        <rect x={gx - px} y={gy - px} width={gs + 2 * px} height={gs + 2 * px} fill="none" stroke={C.teal} strokeWidth={px} opacity={padded} />
        <rect x={fx} y={fy} width={3 * px} height={3 * px} fill={C.gold} />
        <rect x={fx - 10} y={fy - 10} width={3 * px + 20} height={3 * px + 20} fill="none" stroke={C.gold} strokeWidth={2} />
        <line x1={gx} y1={gy + gs + 30} x2={gx + 50} y2={gy + gs + 30} stroke={C.dim} strokeWidth={3} />
      </Svg>
      <Lbl at="q" d={10} x={gx + 60} y={gy + gs + 16} c={C.dim} s={20}>10 pixels (one block)</Lbl>
      <Lbl at="q" d={10} x={gx} y={gy - 40} c={C.gold} s={20}>the filter: 3 × 3 pixels</Lbl>
      <Lbl at="across" d={50} x={800} y={400} c={C.text} s={30} mono>98 positions across</Lbl>
      <Lbl at="down" d={40} x={800} y={450} c={C.text} s={30} mono>98 down</Lbl>
      <Lbl at="down" d={50} x={800} y={510} c={C.gold} s={36} mono>{padded > 0.5 ? 'output: 100 × 100 (padded)' : 'output: 98 × 98'}</Lbl>
      <In at="count" d={10} x={800} y={600}><Chip color={C.gold} size={30} mono>9 weights + 1 bias = 10 parameters</Chip></In>
      <Lbl at="count" d={40} x={800} y={670} c={C.dim} s={24}>shared by all 9,604 positions</Lbl>
      <Lbl at="padded" d={20} x={800} y={740} c={C.teal} s={24}>one pixel of padding all round keeps 100 × 100</Lbl>
      <Ring x={1740} y={300} />
    </>
  );
};

// ---------------------------------------------------------------- S0104 Pooling, then fully connected (pixelate)
const poolPath = (s: number) => { const k = s / 50; let d = ''; POOL.forEach((row, y) => row.forEach((v, x) => { if (v > 0.12 * EDGE_MAX) d += `M${x * k},${y * k}h${k}v${k}h-${k}z`; })); return d; };
const Slab: React.FC<{x: number; y: number; n: number; c: number; s: number; col: string}> = ({x, y, n, c, s, col}) => (
  <g>{Array.from({length: Math.min(c, 8)}, (_, i) => <rect key={i} x={x + i * 10} y={y - i * 10} width={s} height={s} fill={rgba(col, 0.14)} stroke={col} strokeWidth={1.5} />)}</g>
);
const fmt = (v: number) => (v >= 1e6 ? `${(v / 1e6).toFixed(1)} M` : v >= 1e3 ? `${Math.round(v / 1e3)} k` : `${v}`);
export const S0104: React.FC = () => {
  const S = useS();
  const s = 400, ox = 140, oy = 300;
  const pb = S.ease('pool', 40, 60), swap = S.on('pool', 130);
  const unf = S.ease('flat', 50, 10);
  const mx = Math.max(CONV_MACS, FC_MACS), mp = Math.max(CONV_PARAMS, FC_PARAMS);
  return (
    <>
      <H color={C.gold}>Pooling, then fully connected</H>
      <div style={{position: 'absolute', left: ox, top: oy, width: s, height: s, background: '#05070f'}} />
      {!swap ? <Fx x={ox} y={oy} w={s} h={s} effects={[pixelate({blockSize: Math.max(1, Math.round(1 + 7 * pb)), disabled: pb < 0.02})]}>
        <div style={{position: 'absolute', inset: 0, background: '#05070f'}} />
        <EdgeMap s={s} c={C.amber} />
      </Fx> : <svg width={s} height={s} style={{position: 'absolute', left: ox, top: oy}}><path d={poolPath(s)} fill={C.amber} /></svg>}
      <Lbl at="pool" x={ox} y={oy + s + 14} c={C.text} s={26} mono>{swap ? '50 × 50' : '100 × 100'}</Lbl>
      <Lbl at="pool" d={130} x={ox} y={oy + s + 54} c={C.dim} s={22}>max of each 2 × 2 patch, stride 2</Lbl>
      <Lbl at="pool" d={160} x={ox} y={oy + s + 86} c={C.gold} s={22}>no parameters</Lbl>
      {/* slabs */}
      {S.on('slabs') ? <Svg>{SLABS.map((sl, i) => <g key={i} opacity={S.lin('slabs', 14, i * 16)}><Slab x={620 + i * 200} y={560 - i * 20} n={sl.n} c={sl.c} s={sl.n * 2.4} col={C.slate} /></g>)}</Svg> : null}
      {SLABS.map((sl, i) => <Lbl key={i} at="slabs" d={i * 16 + 6} x={620 + i * 200} y={700} c={C.dim} s={22} mono>{`${sl.c} × ${sl.n} × ${sl.n}`}</Lbl>)}
      {S.on('flat') ? <Svg>
        <rect x={1220} y={320 + (1 - unf) * 200} width={28} height={480 * unf} fill={rgba(C.teal, 0.2)} stroke={C.teal} strokeWidth={2} />
        {Array.from({length: 24}, (_, i) => <line key={i} x1={1220} y1={320 + i * 20} x2={1248} y2={320 + i * 20} stroke={rgba(C.teal, 0.6)} strokeWidth={1} opacity={unf} />)}
        {Array.from({length: 12}, (_, i) => Array.from({length: 8}, (_, j) => <line key={`${i}_${j}`} x1={1248} y1={330 + i * 40} x2={1400} y2={350 + j * 60} stroke={rgba(C.slate, 0.35)} strokeWidth={1} opacity={S.lin('flat', 14, 50)} />))}
        {Array.from({length: 8}, (_, j) => <circle key={j} cx={1400} cy={350 + j * 60} r={14} fill={C.panel2} stroke={C.slate} strokeWidth={2} opacity={S.lin('flat', 14, 50)} />)}
      </Svg> : null}
      <Lbl at="flat" d={30} x={1140} y={820} c={C.teal} s={22} mono>{`${FLAT.toLocaleString('en-US')} values`}</Lbl>
      <Lbl at="flat" d={50} x={1360} y={820} c={C.text} s={22}>fully connected (512 units)</Lbl>
      <Lbl at="flat" d={80} x={1360} y={860} c={C.teal} s={22}>a face anywhere in the image</Lbl>
      {/* where the work and the parameters are */}
      {S.on('where') ? <Svg>{[['computation', CONV_MACS / mx, FC_MACS / mx, CONV_MACS, FC_MACS], ['parameters', CONV_PARAMS / mp, FC_PARAMS / mp, CONV_PARAMS, FC_PARAMS]].map(([t, a, b], i) => { const x = 1500 + i * 190, o = S.lin('where', 14, i * 40); return <g key={i} opacity={o}>
        <rect x={x} y={560 - 200 * (a as number)} width={60} height={200 * (a as number)} fill={C.gold} />
        <rect x={x + 70} y={560 - 200 * (b as number)} width={60} height={Math.max(2, 200 * (b as number))} fill={C.teal} />
        <line x1={x - 6} y1={560} x2={x + 136} y2={560} stroke={C.dim} strokeWidth={2} />
      </g>; })}</Svg> : null}
      {S.on('where') ? <>
        <Lbl at="where" d={6} x={1500} y={572} c={C.text} s={20}>computation</Lbl>
        <Lbl at="where" d={46} x={1690} y={572} c={C.text} s={20}>parameters</Lbl>
        <Lbl at="where" d={6} x={1500} y={604} c={C.dim} s={18} mono>{`${fmt(CONV_MACS)} / ${fmt(FC_MACS)}`}</Lbl>
        <Lbl at="where" d={46} x={1690} y={604} c={C.dim} s={18} mono>{`${fmt(CONV_PARAMS)} / ${fmt(FC_PARAMS)}`}</Lbl>
        <Lbl at="where" d={10} x={1500} y={300} c={C.gold} s={20}>■ convolutional</Lbl>
        <Lbl at="where" d={10} x={1690} y={300} c={C.teal} s={20}>■ fully connected</Lbl>
        <Lbl at="where" d={60} x={1500} y={640} c={C.dim} s={18}>for this example stack</Lbl>
      </> : null}
      <Lbl at="where" d={90} x={660} y={900} c={C.text} s={26}>convolutions analyze, fully connected layers synthesize: regularize where the parameters are</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0105 LeNet-5 and AlexNet
export const S0105: React.FC = () => {
  const S = useS();
  const lx = (i: number) => 150 + i * 215;
  const cheque = S.lin('lenet', 160, 200);
  const e1 = S.ease('err', 40, 20), e5 = S.ease('err', 40, 140);
  return (
    <>
      <H color={C.gold}>LeNet-5 and AlexNet</H>
      <Svg>
        {LENET.map((l, i) => { const h = i === 0 ? 120 : i < 5 ? 130 - i * 16 : 90 - (i - 5) * 20, isMap = i < 5; return <g key={i} opacity={S.lin(i < 2 ? 'lenet' : 'rest', 12, i < 2 ? i * 20 : (i - 2) * 30)}>
          {isMap ? Array.from({length: i === 0 ? 1 : 3}, (_, k) => <rect key={k} x={lx(i) + k * 8} y={330 - h / 2 - k * 8} width={h} height={h} fill={rgba(i % 2 ? C.gold : C.slate, 0.14)} stroke={i % 2 ? C.gold : C.slate} strokeWidth={1.5} />) : <rect x={lx(i) + 40} y={330 - h} width={28} height={2 * h} rx={6} fill={rgba(C.teal, 0.2)} stroke={C.teal} strokeWidth={1.5} />}
        </g>; })}
      </Svg>
      {LENET.map((l, i) => <React.Fragment key={i}>
        <Lbl at={i < 2 ? 'lenet' : 'rest'} d={i < 2 ? i * 20 + 6 : (i - 2) * 30 + 6} x={lx(i)} y={430} c={C.text} s={19} mono>{l.shape}</Lbl>
        {i > 0 ? <Lbl at={i < 2 ? 'lenet' : 'rest'} d={i < 2 ? 60 : (i - 2) * 30 + 12} x={lx(i)} y={458} c={C.gold} s={19} mono>{`${l.p.toLocaleString('en-US')} p`}</Lbl> : null}
      </React.Fragment>)}
      <In at="lenet" d={80} x={lx(1) - 10} y={500}><Chip color={C.gold} size={22} mono>{`C1: ${LENET_C1_CONN.toLocaleString('en-US')} connections, 156 parameters`}</Chip></In>
      {S.on('lenet', 200) ? <div style={{position: 'absolute', left: lerp(-420, 2000, cheque), top: 570, width: 400, height: 90, borderRadius: 10, background: '#e9e2cc', border: '2px solid #b9ae8c', color: '#222', fontFamily: 'cursive', fontSize: 40, padding: '18px 24px', boxSizing: 'border-box'}}>pay 1,204.50</div> : null}
      <Lbl at="lenet" d={200} x={150} y={664} c={C.dim} s={20}>read cheques (illustration)</Lbl>
      <In at="rest" d={200} x={1200} y={500}><Chip color={C.slate} size={22}>≈ 60,000 parameters, 60,000 examples (M-NIST)</Chip></In>
      {/* AlexNet */}
      {S.on('alex') ? <Svg>{Array.from({length: 8}, (_, i) => { const x = 160 + i * 120, conv = i < 5, h = conv ? 220 - i * 22 : 120 - (i - 5) * 30; return <g key={i} opacity={S.lin('alex', 12, i * 8)}>
        {conv ? Array.from({length: 4}, (_, k) => <rect key={k} x={x + k * 9} y={870 - h / 2 - k * 9} width={70} height={h} fill={rgba(C.gold, 0.12)} stroke={C.gold} strokeWidth={1.5} />) : <rect x={x + 20} y={870 - h} width={30} height={2 * h} rx={6} fill={rgba(C.teal, 0.2)} stroke={C.teal} strokeWidth={1.5} />}
      </g>; })}</Svg> : null}
      <Lbl at="alex" d={6} x={160} y={716} c={C.text} s={26}>AlexNet: 5 convolutional + 3 fully connected</Lbl>
      <In at="alex" d={60} x={790} y={710}><Chip color={C.gold} size={24} mono>≈ 60 million parameters</Chip></In>
      {S.on('err') ? <Svg>
        <rect x={1280} y={760} width={500} height={40} rx={8} fill={C.panel2} />
        <rect x={1280} y={760} width={500 * lerp(1, 0.375, e1)} height={40} rx={8} fill={C.red} />
        <rect x={1280} y={840} width={500} height={40} rx={8} fill={C.panel2} opacity={S.lin('err', 10, 120)} />
        <rect x={1280} y={840} width={500 * lerp(1, 0.17, e5)} height={40} rx={8} fill={C.amber} opacity={S.lin('err', 10, 120)} />
      </Svg> : null}
      <Lbl at="err" d={20} x={1280} y={724} c={C.text} s={22}>{`error: ${(lerp(100, 37.5, e1)).toFixed(1)} %`}</Lbl>
      <Lbl at="err" d={130} x={1280} y={806} c={C.text} s={22}>{`top-5 error: ${(lerp(100, 17.0, e5)).toFixed(1)} %`}</Lbl>
      <Lbl at="err" d={180} x={1280} y={900} c={C.dim} s={22}>1.2 million images, 1,000 classes</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- S0106 Reuse and reshape
const Panel: React.FC<{x: number; y: number; at: string; title: string; children?: React.ReactNode}> = ({x, y, at, title, children}) => {
  const S = useS();
  if (!S.on(at)) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: 820, height: 360, borderRadius: 18, background: C.panel, border: `2px solid ${C.line}`, opacity: S.lin(at, 14), color: C.text}}>
    <div style={{position: 'absolute', left: 22, top: 14, fontFamily: FONT, fontWeight: 800, fontSize: 28, color: C.text}}>{title}</div>
    {children}
  </div>;
};
export const S0106: React.FC = () => {
  const S = useS();
  const lift = S.ease('transfer', 40, 140);
  const gaps = S.ease('deconv', 30, 60), conv = S.ease('deconv', 30, 150);
  const merge = S.ease('multi', 40, 60);
  return (
    <>
      <H color={C.gold}>Reuse and reshape</H>
      <Panel x={140} y={240} at="transfer" title="Transfer learning">
        <svg width={820} height={360} style={{position: 'absolute', left: 0, top: 0}}>
          {[0, 1, 2].map(i => <rect key={i} x={60 + i * 70} y={110} width={40} height={180} rx={8} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={2} />)}
          {[0, 1, 2].map(i => <rect key={'m' + i} x={lerp(60, 440, lift) + i * 70} y={lerp(110, 130, lift)} width={40} height={180} rx={8} fill={rgba(C.slate, 0.3)} stroke={C.slate} strokeWidth={2} opacity={S.on('transfer', 140) ? 1 : 0} />)}
          {[0, 1].map(i => <rect key={'n' + i} x={650 + i * 70} y={150} width={40} height={140} rx={8} fill={S.on('transfer', 200) ? rgba(C.gold, 0.5) : C.panel2} stroke={S.on('transfer', 200) ? C.gold : C.slate} strokeWidth={2} opacity={S.lin('transfer', 14, 100)} />)}
          <text x={60} y={330} fill={C.dim} fontFamily={FONT} fontSize={20}>trained on a similar task</text>
          <text x={560} y={330} fill={C.gold} fontFamily={FONT} fontSize={20} opacity={S.lin('transfer', 14, 200)}>train only these</text>
        </svg>
      </Panel>
      <Panel x={980} y={240} at="deconv" title="Deconvolution">
        <svg width={820} height={360} style={{position: 'absolute', left: 0, top: 0}}>
          <path d="M40,90 L200,150 L200,250 L40,310 Z" fill={rgba(C.slate, 0.2)} stroke={C.slate} strokeWidth={2} />
          <path d="M420,150 L580,90 L580,310 L420,250 Z" fill={rgba(C.teal, 0.12)} stroke={C.teal} strokeWidth={2} />
          {Array.from({length: 16}, (_, i) => { const r = Math.floor(i / 4), c = i % 4, sp = lerp(22, 40, gaps); return <rect key={i} x={240 + c * sp} y={140 + r * sp} width={20} height={20} fill={C.teal} />; })}
          {gaps > 0.5 ? Array.from({length: 12}, (_, i) => <rect key={'z' + i} x={240 + (i % 4) * 40} y={160 + Math.floor(i / 4) * 40} width={20} height={20} fill="none" stroke={C.dim} strokeWidth={1} />) : null}
          {Array.from({length: 64}, (_, i) => <rect key={'f' + i} x={620 + (i % 8) * 20} y={120 + Math.floor(i / 8) * 20} width={19} height={19} fill={rgba(C.teal, 0.3 + 0.5 * ((i * 7) % 5) / 5)} opacity={conv} />)}
          <text x={240} y={340} fill={C.dim} fontFamily={FONT} fontSize={20}>upsample with zeros, then convolve</text>
        </svg>
      </Panel>
      <Panel x={140} y={630} at="incept" title="Side by side: inception">
        <svg width={820} height={360} style={{position: 'absolute', left: 0, top: 0}}>
          {[1, 3, 5].map((k, i) => <g key={k} opacity={S.lin('incept', 12, i * 14)}><rect x={60 + i * 160} y={110} width={120} height={60} rx={10} fill={rgba(C.gold, 0.15)} stroke={C.gold} strokeWidth={2} /><text x={120 + i * 160} y={148} textAnchor="middle" fill={C.text} fontFamily={MONO} fontSize={24}>{`${k} × ${k}`}</text><line x1={120 + i * 160} y1={170} x2={560} y2={240} stroke={C.gold} strokeWidth={2} /></g>)}
          {[0, 1, 2].map(i => <rect key={i} x={560 + i * 14} y={200 - i * 14} width={90} height={90} fill={rgba([C.gold, C.amber, C.teal][i], 0.2)} stroke={[C.gold, C.amber, C.teal][i]} strokeWidth={2} opacity={S.lin('incept', 14, 60)} />)}
          <text x={560} y={330} fill={C.dim} fontFamily={FONT} fontSize={20} opacity={S.lin('incept', 14, 60)}>stacked as channels</text>
        </svg>
      </Panel>
      <Panel x={980} y={630} at="multi" title="Multimodal">
        <svg width={820} height={360} style={{position: 'absolute', left: 0, top: 0}}>
          {['speech', 'lips'].map((t, i) => <g key={t}>{[0, 1, 2].map(k => <rect key={k} x={60 + k * 110} y={120 + i * 110} width={80} height={60} rx={8} fill={rgba(i ? C.amber : C.teal, 0.15)} stroke={i ? C.amber : C.teal} strokeWidth={2} />)}<text x={60} y={110 + i * 110} fill={i ? C.amber : C.teal} fontFamily={FONT} fontSize={20}>{t}</text>
            <path d={`M380,${150 + i * 110} C 440,${150 + i * 110} 460,205 ${lerp(380, 520, merge)},205`} fill="none" stroke={i ? C.amber : C.teal} strokeWidth={3} opacity={merge} /></g>)}
          <rect x={520} y={160} width={120} height={90} rx={10} fill={rgba(C.violet, 0.2)} stroke={C.violet} strokeWidth={2} opacity={merge} />
          <text x={520} y={290} fill={C.violet} fontFamily={FONT} fontSize={20} opacity={merge}>merged higher up</text>
        </svg>
      </Panel>
    </>
  );
};
