// Scenes for section 6: The summary (S6-1, S6-2)
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {C, MONO, rgba, useS, In, H, Svg, rnd} from '../kit';
import {CBMC, Padlock, Term} from '../kani';
import {Fx, Illus} from '../fx';
import {Cap, Pill, FileIcon, lerp, clamp01, bell, txt, ROSE} from '../motifs';

// ---------------------------------------------------------------- F24 · S6-1 Read the whole summary
const SUM = [' ** 0 of 448 failed (29 unreachable)', ' ** 0 of 1 cover properties satisfied', 'VERIFICATION:- SUCCESSFUL'];
/** Points every `step` px along a polyline. */
const along = (pts: [number, number][], step: number) => {
  const out: [number, number][] = [];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    const L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / step));
    for (let k = i === 1 ? 0 : 1; k <= n; k++) out.push([lerp(x0, x1, k / n), lerp(y0, y1, k / n)]);
  }
  return out;
};
export const F24: React.FC = () => {
  const S = useS();
  const FS = 50, CW = FS * 0.6, LH = 95, PT = 50;
  const BW = 38 * CW + 80, BX = 960 - BW / 2, BY = 300;
  const TX = BX + 40;
  const cy = (i: number) => BY + PT + i * LH + LH / 2;
  // rings: [col a, col b, line]
  const R = [{a: 1, b: 19, l: 0, c: C.green, k: 's1'}, {a: 20, b: 36, l: 0, c: C.amber, k: 's2'}, {a: 1, b: 38, l: 1, c: ROSE, k: 's3'}];
  const rx = (r: {a: number; b: number}) => [TX + r.a * CW - 10, TX + r.b * CW + 10];
  const ctr = (i: number) => i < 3 ? (rx(R[i])[0] + rx(R[i])[1]) / 2 : TX + 12.5 * CW;
  const top = (l: number) => cy(l) - 34, bot = (l: number) => cy(l) + 34, gap = (l: number) => cy(l) + LH / 2;
  const hops: {k: string; pts: [number, number][]}[] = [
    {k: 's1', pts: [[BX - 140, cy(0)], [rx(R[0])[0] - 4, cy(0)]]},
    {k: 's2', pts: [[ctr(0), top(0)], [ctr(0), top(0) - 14], [ctr(1), top(0) - 14], [ctr(1), top(0)]]},
    {k: 's3', pts: [[ctr(1), bot(0)], [ctr(1), gap(0)], [ctr(2), gap(0)], [ctr(2), top(1)]]},
    {k: '22.88s', pts: [[ctr(2), bot(1)], [ctr(2), gap(1)], [ctr(3), gap(1)], [ctr(3), top(2) + 4]]},
  ];
  const pulse = bell(S.lin('s5', 26));
  const vOn = S.ease('22.88s', 12) * (1 - 0.65 * S.lin('29.76s', 14));
  const cells = S.on('32.48s');
  return (
    <>
      <H color={C.blue}>Read the whole summary</H>
      <In at={0} x={BX} y={BY} w={BW} from="fade">
        <div style={{boxSizing: 'border-box', width: BW, height: PT + 3 * LH + 30, borderRadius: 18, background: '#07080b', border: `3px solid ${C.slate}`, boxShadow: 'inset 0 0 24px rgba(0,0,0,0.9)', padding: `${PT}px 0 0 40px`}}>
          {SUM.map((t, i) => (
            <div key={i} style={{height: LH, display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: FS, fontWeight: 700, whiteSpace: 'pre',
              color: i === 2 ? C.green : i === 1 ? ROSE : C.text, opacity: i === 2 ? 0.35 + 0.65 * vOn : 1, textShadow: i === 2 && vOn > 0.5 ? `0 0 16px ${rgba(C.green, 0.6 * vOn)}` : undefined}}>{t}</div>
          ))}
        </div>
      </In>
      <Svg>
        {hops.map((h, i) => {
          if (!S.on(h.k)) return null;
          const pts = along(h.pts, 18);
          const n = Math.ceil(pts.length * S.lin(h.k, 14));
          return <g key={i}>{pts.slice(0, n).map(([x, y], j) => <circle key={j} cx={x} cy={y} r={3.5} fill={rgba(C.text, 0.55)} />)}</g>;
        })}
        {R.map((r, i) => {
          if (!S.on(r.k, 12)) return null;
          const [x0, x1] = rx(r);
          return <rect key={i} x={x0} y={top(r.l)} width={x1 - x0} height={68} rx={30} fill="none" stroke={r.c} strokeWidth={3 + 4 * pulse} opacity={S.lin(r.k, 8, 12)} />;
        })}
      </Svg>
      <In at="8.96s" x={ctr(0) - 200} y={BY - 64} w={400} from="fade"><div style={{textAlign: 'center', ...txt(30, 600, C.green)}}><i>nothing broke</i></div></In>
      <In at="14.24s" x={ctr(1) - 250} y={BY - 64} w={500} from="fade"><div style={{textAlign: 'center', ...txt(30, 600, C.amber)}}><i>are any of them yours?</i></div></In>
      <In at="19.12s" x={ctr(2) - 300} y={BY + PT + 3 * LH + 50} w={600} from="fade">
        <div style={{textAlign: 'center', ...txt(30, 600, ROSE)}}><i>was this expected?</i>{S.on('20.48s') ? <span style={{...txt(26, 600, C.dim), marginLeft: 18, opacity: S.lin('20.48s', 10)}}><i>here, yes</i></span> : null}</div>
      </In>
      <In at="s5" x={260} y={760} w={1400} from="fade"><div style={{textAlign: 'center', ...txt(40, 800, C.text)}}>three numbers, not one</div></In>
      {cells ? (
        <Svg>
          <g opacity={S.lin('32.48s', 14)}>
            {Array.from({length: 448}, (_, i) => {
              const col = i % 112, row = Math.floor(i / 112);
              const mine = rnd('cell' + i) < 0.08;
              return <rect key={i} x={176 + col * 14} y={850 + row * 14} width={12} height={12} rx={2} fill={mine ? rgba(C.teal, 0.8) : rgba(C.slate, 0.45)} />;
            })}
          </g>
        </Svg>
      ) : null}
      <Cap at="32.48s" d={6} x={176} y={918} w={1200} c={C.dim} s={28}>448 checks, mostly the standard library's UTF-8 code</Cap>
      <Illus x={1600} y={918} at="32.48s" t="illustration" />
    </>
  );
};

// ---------------------------------------------------------------- F25 · S6-2 Shorter, and for machines
const DR = 200, DCIRC = Math.round(2 * Math.PI * DR), DLEN = 760;
const BLOCKS = 10;
export const F25: React.FC = () => {
  const S = useS();
  // the drum: speed ramps up from "long", full at "check", slows from "terse"
  const t = S.f / 30;
  const t0 = S.at('1.04s') / 30, t1 = S.at('2.88s') / 30, t2 = S.at('4.72s') / 30, t3 = t2 + 1.0, V = 110;
  const ang = (() => {
    if (t <= t0) return 0;
    if (t <= t1) return 0.5 * V * (t - t0) ** 2 / (t1 - t0);
    const a1 = 0.5 * V * (t1 - t0);
    if (t <= t2) return a1 + V * (t - t1);
    const a2 = a1 + V * (t2 - t1);
    const u = Math.min(t, t3) - t2;
    return a2 + V * u - 0.5 * V * u * u / (t3 - t2);
  })();
  const away = S.ease('4.72s', S.at('6.2s') - S.at('4.72s'));
  const drumOn = !S.on('6.3s');
  const radius = Math.min(1000, Math.max(1, DR + 220 * away));
  const CX = 530, CY = 560;
  const strip = (
    <div style={{position: 'absolute', left: (DCIRC - DLEN) / 2, top: (DLEN - DCIRC) / 2, width: DLEN, height: DCIRC, transform: 'rotate(-90deg)', background: '#0d0f14'}}>
      {Array.from({length: BLOCKS}, (_, i) => (
        <div key={i} style={{position: 'absolute', left: 30, top: i * (DCIRC / BLOCKS) + 8, width: DLEN - 60, ...txt(22, 600, '#c9ced8', true), whiteSpace: 'pre', lineHeight: '30px'}}>
          <div>Check {i + 1}: <span style={{display: 'inline-block', width: 260 + rnd('dw' + i) * 180, height: 12, borderRadius: 6, background: rgba(C.slate, 0.55), verticalAlign: 'middle'}} /></div>
          <div>{'         - Status: '}<span style={{color: C.green}}>SUCCESS</span></div>
          <div>{'         - Description: '}<span style={{display: 'inline-block', width: 160 + rnd('dd' + i) * 160, height: 12, borderRadius: 6, background: rgba(C.slate, 0.4), verticalAlign: 'middle'}} /></div>
        </div>
      ))}
    </div>
  );
  // SARIF
  const outP = S.ease('13.52s', 22);
  const SF = {x: lerp(1080, 1290, outP), y: lerp(330, 310, outP)};
  const sarifCmd = 'kani round_up.rs --sarif round_up.sarif';
  const sTyped = Math.round(sarifCmd.length * S.lin('13.52s', 30));
  const jsonCmd = 'cargo kani -Z unstable-options --export-json kani.json';
  const jTyped = Math.round(jsonCmd.length * S.lin('34.48s', 50));
  const shut = 1 - S.ease('31.6s', 8);
  return (
    <>
      <H color={C.blue}>Shorter, and for machines</H>
      {/* the long report on a drum */}
      {drumOn ? (
        <div style={{position: 'absolute', left: 0, top: 0, opacity: 1 - away, transform: `scale(${1 - 0.45 * away})`, transformOrigin: `${CX}px ${CY}px`}}>
          <Fx x={CX - DCIRC / 2} y={CY - DLEN / 2} w={DCIRC} h={DLEN} effects={[cylinder({radius, rotation: ang, rotationZ: 90, shading: 0.7, render: 'front'})]}>
            {strip}
          </Fx>
        </div>
      ) : null}
      {drumOn ? <div style={{position: 'absolute', left: 150, top: 790, opacity: 1 - away}}><Illus x={0} y={0} t="illustration" /></div> : null}
      <Term x={100} y={240} w={860} s={26} at="4.72s" title="align" rows={[
        {t: 'cargo kani --output-format terse', cmd: true, at: '4.72s'},
        {t: '…', c: C.dim, at: '6.2s'},
        {t: 'Checking harness verification::check_round_up...', at: '6.2s'},
        {t: ' ', at: '6.2s'},
        {t: 'VERIFICATION RESULT:', at: '6.2s'},
        {t: ' ** 0 of 13 failed', c: S.on('7.84s') ? C.green : '#c9ced8', at: '6.2s'},
        {t: ' ', at: '6.2s'},
        {t: 'VERIFICATION:- SUCCESSFUL', c: C.green, at: '6.2s'},
        {t: '…', c: C.dim, at: '6.2s'},
      ]} />
      {S.on('7.84s') ? <Svg><rect x={100 + 18 + 0.6 * 26 * 1 - 10} y={240 + 34 + 13 + 5 * 37.7 - 2} width={18 * 15.6 + 20} height={41} rx={8} fill="none" stroke={C.green} strokeWidth={3} opacity={S.lin('7.84s', 8) * (1 - 0.6 * S.lin('7.84s', 20, 40))} /></Svg> : null}
      {/* SARIF */}
      <CBMC x={1020} y={300} s={0.75} at="s2" />
      {S.on('13.52s') ? (
        <div style={{position: 'absolute', left: 1020, top: 240, whiteSpace: 'pre', ...txt(26, 700, C.text, true)}}><span style={{color: C.green}}>$ </span>{sarifCmd.slice(0, sTyped)}</div>
      ) : null}
      {S.on('13.52s') ? (
        <div style={{position: 'absolute', left: SF.x, top: SF.y, opacity: S.lin('13.52s', 8), transform: `scale(${0.5 + 0.5 * outP})`, transformOrigin: 'left center'}}>
          <FileIcon name="round_up.sarif" c={C.blue} s={22} w={110} h={136} lit={S.on('19.92s') ? 1 : 0}>
            <div style={{position: 'absolute', left: 14, top: 44, ...txt(18, 800, C.blue, true)}}>{'{ }'}</div>
          </FileIcon>
        </div>
      ) : null}
      <In at="16.16s" x={1460} y={340} from="fade"><Pill c={C.blue} s={26}>for code-scanning tools</Pill></In>
      <In at="19.92s" x={1020} y={520} w={800} from="pop">
        <div style={{boxSizing: 'border-box', width: 800, borderRadius: 14, background: '#0b0c10', border: `2px solid ${rgba(C.blue, 0.7)}`, padding: '14px 22px', ...txt(24, 600, '#c9ced8', true), lineHeight: '36px', whiteSpace: 'pre'}}>
          <div>"ruleId": "kani.cbmc.assertion"</div>
          <div>"level": <span style={{color: C.red}}>"error"</span></div>
          <div style={{color: C.text, fontWeight: 700}}>[check_round_up] attempt to add with overflow</div>
          <div style={{color: C.dim}}>round_up.rs · line 3 · column 6</div>
          <div style={{color: C.dim, opacity: S.lin('19.92s', 10, 24)}}>… and two more results</div>
        </div>
      </In>
      {S.on('19.92s') ? <Svg><line x1={1345} y1={472} x2={1345} y2={518} stroke={rgba(C.blue, 0.7)} strokeWidth={3} strokeDasharray="6 5" opacity={S.lin('19.92s', 10)} /></Svg> : null}
      <Illus x={1660} y={440} at="13.52s" t="illustration" />
      {/* JSON */}
      <In at="25.92s" x={100} y={770} from="pop">
        <div style={{position: 'relative'}}>
          <FileIcon name="kani.json" c={C.orange} s={22} w={110} h={136}>
            <div style={{position: 'absolute', left: 14, top: 40, ...txt(18, 800, C.orange, true)}}>{'{ }'}</div>
          </FileIcon>
          <Padlock x={52} y={70} s={44} open={shut} c={C.orange} />
        </div>
      </In>
      <In at="27.12s" x={260} y={772} from="left">
        <div style={{...txt(24, 600, C.text, true), whiteSpace: 'pre', lineHeight: '36px'}}>
          <div>metadata · project · tools · harness_metadata · error_details</div>
          <div style={{opacity: S.lin('27.12s', 10, 12)}}>property_details · cbmc · verification_results · coverage</div>
        </div>
      </In>
      {S.on('31.6s') ? <div style={{position: 'absolute', left: 1180, top: 776, opacity: S.lin('31.6s', 10)}}><Pill c={C.orange} s={24}>unstable</Pill></div> : null}
      {S.on('34.48s') ? (
        <div style={{position: 'absolute', left: 260, top: 872, whiteSpace: 'pre', ...txt(26, 700, C.text, true)}}><span style={{color: C.green}}>$ </span>{jsonCmd.slice(0, jTyped)}</div>
      ) : null}
      <In at="36.16s" x={1240} y={868} from="fade"><Pill c={C.amber} s={26}>format may change</Pill></In>
    </>
  );
};
