// Scenes for section 3: Narrowing the cloud (S3-1, S3-2).
import React from 'react';
import {C, FONT, MONO, rgba, useS, In, T, H} from '../kit';
import {CodeCard, Stamp, Mark, Ln} from '../kani';
import {Illus} from '../fx';
import {Tx, Cap, Comb, lerp, mo} from '../motifs';

const WHERE: Ln[] = [
  {t: '#[kani::proof]', m: 'h'}, {t: 'fn verify_with_constraints() {', m: 'h'},
  {t: '    let x: u32 = kani::any_where(|t| *t < 1000); // x < 1000', m: 'k'},
  {t: '    kani::assume(x % 2 == 0);                    // x is even', m: 'h'},
  {t: '    my_function(x);', m: 'h'}, {t: '}', m: 'h'},
];

// ---------------------------------------------------------------- S3-1 · any_where: keep what fits
export const F08: React.FC = () => {
  const S = useS();
  const BX = 100, BW = 1720, BY = 600, BH = 60;
  const draw = S.ease('7.1s', 26);
  const drop = S.ease('19.3s', 12);
  const lift = S.ease('21.2s', 16);
  const spray = S.lin('20.2s', 20);
  const zoom = S.ease('22.2s', 34);
  const SL = 16; // the sliver's width before the push-in (not to scale)
  const sliverW = lerp(SL, BW, zoom);
  const bare = drop > 0;
  const lines = WHERE.map((l, i) => (i === 3 ? {...(l as object), dim: 0} : l)) as Ln[];
  return (
    <>
      <H color={C.violet} at={0}>{mo('any_where', C.violet)}: keep what fits</H>
      <CodeCard x={100} y={240} w={1000} s={26} gut at="3.7s" lines={lines}
        hl={[{at: '12.5s', a: 3, b: 3, c: C.violet}]} marks={[{at: '13.7s', line: 3, a: 33, b: 46, c: C.gold}]} />
      {/* the u32 bar */}
      {draw > 0 && zoom < 1 ? (
        <div style={{position: 'absolute', left: BX, top: BY, width: BW * draw, height: BH, borderRadius: 10, border: `3px solid ${rgba(C.violet, 0.8)}`, boxSizing: 'border-box',
          background: rgba(C.violet, bare ? 0.06 : 0.55), opacity: 1 - zoom}} />
      ) : null}
      {/* the painted sliver, which the push-in widens to the frame */}
      {lift > 0 ? <div style={{position: 'absolute', left: BX, top: BY, width: sliverW, height: BH, borderRadius: 10, background: rgba(C.violet, 0.85), border: `3px solid ${C.violet}`, boxSizing: 'border-box'}} /> : null}
      {zoom > 0 && zoom < 1 ? <div style={{position: 'absolute', left: BX + sliverW, top: BY, width: Math.max(0, BW - sliverW), height: BH, borderRadius: 10, border: `3px solid ${rgba(C.violet, 0.5)}`, boxSizing: 'border-box', opacity: 1 - zoom}} /> : null}
      <Tx at="7.1s" out="22.2s" x={BX} y={BY + BH + 12} s={28} mono c={C.text}>0</Tx>
      <Tx at="9.5s" out="22.2s" x={BX + BW - 220} y={BY + BH + 12} s={28} c={C.text} wt={700}>4 294 967 295</Tx>
      <Tx at="7.1s" out="19.3s" x={BX} y={BY - 52} s={28} c={C.violet} wt={700}>every {mo('u32', C.violet)}</Tx>
      {/* the stencil */}
      {drop > 0 && lift < 1 ? (
        <div style={{position: 'absolute', left: BX - 20, top: BY - 26 - (1 - drop) * 120 - lift * 160, width: BW + 40, height: BH + 52, opacity: Math.min(drop * 2, 1 - lift)}}>
          <svg width={BW + 40} height={BH + 52}>
            <path d={`M0,0 H${BW + 40} V${BH + 52} H0 Z M20,26 V${BH + 26} H${20 + SL} V26 Z`} fill={rgba(C.gold, 0.88)} fillRule="evenodd" stroke={C.gold} strokeWidth={3} />
            {spray > 0 && spray < 1 ? Array.from({length: 40}, (_, i) => <circle key={i} cx={(spray * (BW + 120)) - 60 + (i % 8) * 9} cy={8 + Math.floor(i / 8) * 18} r={4} fill={C.violet} />) : null}
          </svg>
          <div style={{position: 'absolute', left: 300, top: 32, fontFamily: FONT, fontSize: 30, fontWeight: 800, color: C.bg}}>stencil: only {mo('t < 1000', C.bg)} is cut out</div>
        </div>
      ) : null}
      <Illus at="19.3s" x={BX + BW - 190} y={BY - 70} />
      <Tx at="21.2s" out="22.2s" x={BX + 40} y={BY - 52} s={26} c={C.dim}>(not to scale)</Tx>
      <Tx at="24.6s" x={BX} y={BY + BH + 12} s={30} mono wt={700} c={C.text}>0</Tx>
      <Tx at="25.9s" x={BX + BW - 70} y={BY + BH + 12} s={30} mono wt={700} c={C.text}>999</Tx>
      <Tx at="22.2s" d={20} x={BX + BW / 2 - 200} y={BY + 8} s={30} c={C.bg} wt={800}>what's left: 0 … 999</Tx>
      {/* two steps in one line */}
      {[['30.7s', '1 · any value', C.violet], ['32.2s', '2 · keep it if the condition holds', C.gold]].map(([k, t, c], i) => (
        <In key={k} at={k} x={100 + i * 520} y={800} from="up">
          <div style={{padding: '16px 26px', borderRadius: 14, border: `3px solid ${c}`, background: rgba(c, 0.12), fontFamily: FONT, fontSize: 32, fontWeight: 700, color: C.text}}>{t}</div>
        </In>
      ))}
      <In at="32.2s" d={4} x={100 + 470} y={812}><T s={40} w={800} c={C.dim}>→</T></In>
    </>
  );
};

// ---------------------------------------------------------------- S3-2 · assume: a comb
export const F09: React.FC = () => {
  const S = useS();
  const labels: (string | null)[] = [...Array.from({length: 16}, (_, i) => String(i)), null, '996', '997', '998', '999'];
  const CX = 130, CY = 640, FW = 62, GAP = 8;
  const fx = (i: number) => CX + i * (FW + GAP);
  const slide = S.ease('s1', 22);
  const bitX = S.on('14.0s') ? lerp(fx(0) - 30, fx(20) + 80, S.ease('14.0s', 26)) : fx(0) - 60;
  const cut = S.on('14.0s') ? S.ease('14.0s', 26) : 0;
  const isOdd = (i: number) => (i < 16 ? i % 2 === 1 : i === 18 || i === 20);
  const lit = [S.on('17.4s') ? 0 : -1, S.on('18.2s') ? 2 : -1, S.on('18.9s') ? 4 : -1];
  const pin = (i: number, on: boolean, k: string) => S.on(k) ? (
    <div style={{position: 'absolute', left: fx(i) + FW / 2 - 14, top: CY - 70, opacity: S.lin(k, 8)}}>
      <div style={{width: 28, height: 28, borderRadius: 14, background: on ? '#ee8fd8' : 'transparent', border: `3px solid ${on ? '#ee8fd8' : rgba('#ee8fd8', 0.5)}`, boxShadow: on ? '0 0 16px #ee8fd8' : undefined}} />
      <div style={{width: 3, height: 34, background: rgba('#ee8fd8', on ? 0.9 : 0.4), marginLeft: 12.5}} />
    </div>
  ) : null;
  return (
    <>
      <H color={C.gold} at={0}>{mo('assume', C.gold)}: a comb</H>
      <CodeCard x={100} y={240} w={1000} s={26} gut lines={WHERE} hl={[{at: '3.0s', a: 4, b: 4, c: C.gold, until: 's2'}]} />
      {/* the board slides into the jig */}
      {S.on('s1') ? <div style={{position: 'absolute', left: CX - 34, top: CY - 22 + (1 - slide) * 40, width: 21 * (FW + GAP) + 60, height: 180, borderRadius: 16, border: `4px solid ${C.slate}`, background: rgba(C.slate, 0.08), opacity: slide}} /> : null}
      <div style={{position: 'absolute', left: 0, top: 0}}>
        <Comb x={CX} y={CY} labels={labels} fw={FW} fh={118} gap={GAP} cut={cut} isOdd={isOdd} ls={22} lit={lit.filter(v => v >= 0)} />
      </div>
      {S.on('s1') ? <Illus x={CX - 30} y={CY - 66} /> : null}
      {S.on('10.4s') ? <div style={{position: 'absolute', left: bitX, top: CY - 30, width: 44, height: 44, borderRadius: 22, background: C.gold, border: `4px solid ${C.text}`, boxShadow: `0 0 18px ${rgba(C.gold, 0.7)}`, opacity: S.lin('10.4s', 8) * (1 - S.lin('14.0s', 10, 28))}} /> : null}
      <Tx at="10.4s" out="16.7s" x={CX + 200} y={CY - 80} s={28} c={C.gold} wt={700}>router: throw away every path where x % 2 != 0</Tx>
      <Tx at="16.7s" out="s3" x={CX + 200} y={CY - 76} s={30} c={C.violet} wt={800}>a comb: 0, 2, 4, …, 998</Tx>
      {/* the function being checked */}
      <CodeCard x={1170} y={240} w={650} s={26} gut at="s2" lines={[
        {t: 'fn my_function(x: u32) {', m: 'c'}, {t: '    assert!(x < 1000);', m: 'c'}, {t: '    assert!(x % 2 == 0);', m: 'c'}, {t: '    assert!(x <= 998);', m: 'c'}, {t: '}', m: 'c'},
      ]} />
      <Mark x={1640} y={240 + 2 + 13 + 1 * 37.7 - 6} s={44} kind="ok" at="24.2s" />
      <Mark x={1640} y={240 + 2 + 13 + 2 * 37.7 - 6} s={44} kind="ok" at="25.2s" />
      <Mark x={1640} y={240 + 2 + 13 + 3 * 37.7 - 6} s={44} kind="ok" at="27.2s" />
      <Stamp x={1170} y={480} ok at="29.0s" s={24} rot={0} sum=" ** 0 of 13 failed" />
      {/* the top end, with two cover markers */}
      {pin(19, S.on('32.6s'), 's3')}
      {pin(20, false, 's3')}
      <Tx at="32.6s" x={fx(19) + FW - 240} y={CY + 186} s={28} c="#ee8fd8" wt={700}>998: reached</Tx>
      <Tx at="34.6s" x={fx(20) - 20} y={CY + 186} s={28} c={C.dim} wt={700}>999: never reached</Tx>
      {/* the warning */}
      {S.on('38.8s') ? (
        <div style={{position: 'absolute', left: CX, top: 880, width: 1690, height: 22, borderRadius: 6, border: `2px solid ${rgba(C.violet, 0.4)}`, background: rgba(C.violet, 0.08), opacity: S.lin('38.8s', 14)}}>
          <div style={{position: 'absolute', left: 0, top: 0, width: 6, height: 18, background: C.violet}} />
        </div>
      ) : null}
      <Tx at="38.8s" x={CX} y={840} s={24} c={C.dim}>all of {mo('u32')}, for scale</Tx>
      <Cap at="41.8s" x={CX} y={918} c={C.gold}>a narrower cloud is a weaker claim: proved only for the values that are left</Cap>
    </>
  );
};
void MONO;
