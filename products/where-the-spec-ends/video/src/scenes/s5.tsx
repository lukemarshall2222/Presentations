// Scenes for section 5: Capability Analysis Tables
import React from 'react';
import {pageTurn} from '@remotion/effects/page-turn';
import {irisWipe} from '@remotion/effects/iris-wipe';
import {C, FONT, MONO, rgba, useS, In, H, Svg, Arrow, Ring, Chip} from '../kit';
import {Fx, Illus} from '../fx';
import {Cap, Lbl, Legend, STag, Grid, Cond, Coin, GoldLine, txt, lerp, clamp01, mix, smooth, hatch, stip} from '../motifs';
import type {GCol, GRow} from '../motifs';
import {Spacecraft} from './s4';

// ---------------------------------------------------------------- F20 · A table for people
export const F20: React.FC = () => {
  const S = useS();
  const AX = 160, AY = 250, AW = 1600, AH = 720;
  const turnP = S.on('14.80s') ? clamp01((S.f - S.at('14.80s')) / (S.at('17.04s') - S.at('14.80s'))) : 0;
  const tE = turnP * turnP * (3 - 2 * turnP);
  const fold = (t: number): [number, number] => [lerp(1.25, -0.45, t), lerp(1.25, -0.45, t)];
  const tight = S.on('3.12s') ? S.ease('3.12s', 16) : 0;
  const lineP = S.on('5.60s') ? S.ease('5.60s', 18) : 0;
  const tLit = S.on('8.88s') ? S.lin('8.88s', 10) : 0, sLit = S.on('10.08s') ? S.lin('10.08s', 10) : 0;
  const blank = S.on('12.32s') ? S.lin('12.32s', 10) : 0;
  const turned = turnP >= 1;
  const cols: GCol[] = [{w: 280, t: 'outputs', c: C.text}, {w: 170, t: 'Cond', sub: true}, {w: 190, t: 'Beh', sub: true}, {w: 170, t: 'Cond', sub: true}, {w: 190, t: 'Beh', sub: true}, {w: 200, t: 'Old State'}, {w: 200, t: 'New State'}];
  const ph = S.on('24.88s') ? S.lin('24.88s', 10) : 0;
  const bh = (k: number) => ph > 0 ? <span style={{display: 'inline-block', width: 120, height: 26, borderRadius: 6, background: rgba(C.blue, 0.35 * ph), border: `2px solid ${rgba(C.blue, 0.8 * ph)}`}} /> : null;
  const rows: GRow[] = [0, 1, 2].map(i => ({cells: ['', '', bh(i), '', i === 1 && S.on('28.80s') ? null : bh(i), '', '']}));
  const parts = S.on('18.08s') ? S.lin('18.08s', 10, 12) : 0;
  // the open atlas: front spread (legend + blank page)
  const front = (
    <div style={{position: 'relative', width: AW, height: AH}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: AW / 2 - 4, height: AH, borderRadius: '14px 4px 4px 14px', background: C.panel2, border: `2px solid ${C.line}`}} />
      <div style={{position: 'absolute', left: AW / 2 + 4, top: 0, width: AW / 2 - 4, height: AH, borderRadius: '4px 14px 14px 4px', background: C.panel2, border: `2px solid ${C.line}`}}>
        {blank > 0 ? <div style={{position: 'absolute', left: 0, right: 0, top: AH / 2 - 20, textAlign: 'center', opacity: blank, ...txt(30, 600, C.dim), fontStyle: 'italic'}}>blank: how the behavior works isn't here</div> : null}
      </div>
      <div style={{position: 'absolute', left: 36, top: 50, width: AW / 2 - 60, transformOrigin: '0 0', transform: `scale(${lerp(1, 0.86, tight)})`, letterSpacing: lerp(0, -1, tight)}}>
        <Legend x={0} y={0} w={AW / 2 - 60} title={<span style={{fontFamily: MONO, textTransform: 'none'}}>move-motor</span>} s={30} gap={30} pad={26}
          rows={[
            {f: 'T', lit: tLit, lines: [{t: '(:)', fill: 'stip'}], side: <div style={{marginTop: 8}}><STag v="…" s={24} lit={sLit} /></div>},
            {f: 'A', lines: [{t: 'motion (self, rel. to own frame)'}]},
            {f: 'P', lines: [{t: <>motor, sensor (:)</>}]},
            {f: 'E', lines: [{t: 'temperature (T_L < temperature < T_H)'}]},
          ]} />
      </div>
      <svg width={AW} height={AH} style={{position: 'absolute', left: 0, top: 0}}><GoldLine x={AW / 2} y1={10} y2={AH - 10} p={lineP} /></svg>
    </div>
  );
  return (
    <>
      <H color={C.blue} at={0}>A table for people</H>
      {/* the next spread: a ruled grid, the Capability Analysis Table */}
      {S.on('14.80s') ? (
        <div style={{position: 'absolute', left: AX, top: AY, width: AW, height: AH, borderRadius: 14, background: C.panel2, border: `2px solid ${C.line}`, backgroundImage: `linear-gradient(${rgba(C.dim, 0.08)} 1.5px, transparent 1.5px), linear-gradient(90deg, ${rgba(C.dim, 0.08)} 1.5px, transparent 1.5px)`, backgroundSize: '40px 40px'}}>
          {S.on('18.08s') ? <div style={{position: 'absolute', left: 60, top: 40, opacity: S.lin('18.08s', 10), ...txt(44, 800, C.text)}}>Capability Analysis Table</div> : null}
          {S.on('21.36s') ? <div style={{position: 'absolute', left: 60, top: 118, opacity: S.lin('21.36s', 10)}}><Chip color={C.blue} size={30} mono>move-motor</Chip></div> : null}
        </div>
      ) : null}
      {parts > 0 ? (
        <div style={{opacity: parts}}>
          <Grid x={AX + 60} y={AY + 190} cols={cols} rows={rows} rowH={84} headH={56} groupH={50} s={28}
            groups={[{a: 1, n: 2, t: 'input', c: C.slate}, {a: 3, n: 2, t: 'input', c: C.slate}, {a: 5, n: 2, t: 'states', c: C.gold}]} />
        </div>
      ) : null}
      {S.on('28.80s') ? <Coin x={AX + 60 + 280 + 170 + 190 + 170 + 95} y={AY + 190 + 50 + 56 + 90 + 42} r={36} name="" o={S.lin('28.80s', 10)} faceT=" " /> : null}
      <Lbl at="28.80s" d={6} x={AX + 60 + 1200 + 30} y={AY + 190 + 50 + 56 + 90 + 20} s={28} c={C.gold} italic w={500}>each smaller behavior's<br />own specification</Lbl>
      {!turned && S.on('0.52s') ? (
        <div style={{position: 'absolute', left: AX, top: AY, width: AW, height: AH, opacity: S.lin('0.52s', 12)}}>
          <Fx w={AW} h={AH} effects={turnP > 0 ? [pageTurn({foldPosition: fold(tE), foldRadius: 90, backPageOpacity: 0.15, paperColor: '#2a3358'})] : []}>{front}</Fx>
        </div>
      ) : null}
      {S.on('0.52s') ? <Illus x={AX + AW - 200} y={AY - 46} at="0.52s" /> : null}
      <Cap at="23.04s" y={AY + AH - 120} s={34} c={C.text}>one table per behavior, at one level of detail</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F21 · Braitenberg vehicle
export const F21: React.FC = () => {
  const S = useS();
  const L1 = {a: {x: 270, y: 400}, b: {x: 500, y: 650}}, L2 = {a: {x: 470, y: 400}, b: {x: 240, y: 650}};
  const w1 = S.on('8.76s') ? S.ease('8.76s', 16) : 0, w2 = S.on('11.04s') ? S.ease('11.04s', 16) : 0;
  const GX = 700, GY = 300;
  const cols: GCol[] = [{w: 230, t: 'outputs', c: C.text}, {w: 175, t: 'Cond', sub: true}, {w: 230, t: 'Beh', sub: true}, {w: 175, t: 'Cond', sub: true}, {w: 230, t: 'Beh', sub: true}, {w: 150, t: 'a priori', c: C.gold}];
  const colX = (k: number) => GX + cols.slice(0, k).reduce((p, c) => p + c.w, 0);
  const RH = 90, HH = 56, GH = 52;
  const rowY = (i: number) => GY + GH + HH + i * (RH + 6);
  const ab = S.on('26.40s') ? 'O: a, b' : S.on('25.76s') ? 'O: a' : '';
  const lift1 = S.on('29.60s') ? S.ease('29.60s', 22) : 0, lift2 = S.on('33.36s') ? S.ease('33.36s', 22) : 0;
  const rows: GRow[] = [
    {at: '17.44s', cells: ['right motor', S.on('30.56s') ? 'O: avail.' : '', S.on('31.84s') ? 'B_R' : '', '', '', ab], cellLit: [0, lift1 >= 1 ? 0.6 : 0, lift1 >= 1 ? 0.6 : 0]},
    {at: '18.48s', cells: ['left motor', '', '', S.on('33.36s', 22) ? 'O: avail.' : '', S.on('33.36s', 30) ? 'B_L' : '', ab], cellLit: [0, 0, 0, lift2 >= 1 ? 0.6 : 0, lift2 >= 1 ? 0.6 : 0]},
  ];
  const wire = (l: typeof L1, p: number, lift: number, tx: number, ty: number) => {
    if (p <= 0) return null;
    const ax = lerp(l.a.x, tx - 160, lift), ay = lerp(l.a.y, ty, lift), bx = lerp(lerp(l.a.x, l.b.x, p), tx + 160, lift), by = lerp(lerp(l.a.y, l.b.y, p), ty, lift);
    return <line x1={ax} y1={ay} x2={bx} y2={by} stroke={C.teal} strokeWidth={6} strokeLinecap="round" opacity={lift >= 1 ? 0 : 1} />;
  };
  const read = S.on('39.68s') ? S.ease('39.68s', 16) : 0, speed = S.on('40.88s') ? S.ease('40.88s', 16) : 0;
  const needle = S.on('42.64s') ? lerp(0, -40, S.ease('42.64s', 24)) : 0;
  return (
    <>
      <H color={C.teal} at={0}>Braitenberg vehicle</H>
      {S.on('2.16s') ? (
        <Svg>
          <g opacity={S.lin('2.16s', 10)}>
            <rect x={220} y={380} width={300} height={320} rx={40} fill={rgba(C.slate, 0.12)} stroke={C.slate} strokeWidth={4} />
            {S.on('5.92s') ? [[200, 620], [500, 620]].map(([x, y], i) => <rect key={i} x={x} y={y} width={40} height={80} rx={10} fill={rgba(C.slate, 0.5)} stroke={C.slate} strokeWidth={3} opacity={S.lin('5.92s', 8)} />) : null}
            {S.on('4.32s') ? [L1.a, L2.a].map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={16} fill={C.gold} opacity={S.lin('4.32s', 8)} />) : null}
            {wire(L1, w1, lift1, colX(1) + 202, rowY(0) + RH / 2)}
            {wire(L2, w2, lift2, colX(3) + 202, rowY(1) + RH / 2)}
            {lift1 >= 1 ? <line x1={L1.a.x} y1={L1.a.y} x2={L1.b.x} y2={L1.b.y} stroke={rgba(C.teal, 0.3)} strokeWidth={3} strokeDasharray="6 6" /> : null}
            {lift2 >= 1 ? <line x1={L2.a.x} y1={L2.a.y} x2={L2.b.x} y2={L2.b.y} stroke={rgba(C.teal, 0.3)} strokeWidth={3} strokeDasharray="6 6" /> : null}
            {read > 0 ? <rect x={182} y={420 - 100 * read} width={20} height={100 * read} rx={4} fill={C.gold} /> : null}
            {speed > 0 ? <rect x={548} y={700 - 140 * speed} width={20} height={140 * speed} rx={4} fill={C.blue} /> : null}
            {speed > 0 ? <rect x={172} y={700 - 60 * speed} width={20} height={60 * speed} rx={4} fill={C.blue} /> : null}
          </g>
        </Svg>
      ) : null}
      <Lbl at="2.16s" x={370} y={730} s={28} c={C.slate} anchor="c">Braitenberg vehicle 2B</Lbl>
      <Lbl at="4.32s" x={370} y={330} s={26} c={C.gold} anchor="c">light sensors</Lbl>
      <Lbl at="5.92s" x={370} y={650} s={26} c={C.slate} anchor="c">motors</Lbl>
      {S.on('2.16s') ? <Illus x={420} y={250} at="2.16s" /> : null}
      {S.on('s4') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('s4', 10)}}>
          <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
            <g transform="translate(560,880)">
              <circle r={70} fill={C.panel2} stroke={C.slate} strokeWidth={3} />
              {['N', 'E', 'S', 'W'].map((d, i) => <text key={d} x={Math.sin((i * Math.PI) / 2) * 52} y={-Math.cos((i * Math.PI) / 2) * 52 + 9} textAnchor="middle" fill={C.dim} fontFamily={FONT} fontWeight={700} fontSize={24}>{d}</text>)}
              <g transform={`rotate(${needle})`}><polygon points="0,-44 9,0 -9,0" fill={C.red} /><polygon points="0,44 9,0 -9,0" fill={C.slate} /></g>
            </g>
            <g transform="translate(110,330)">
              <circle r={22} fill={C.gold} />
              {Array.from({length: 8}, (_, i) => <line key={i} x1={Math.cos(i * Math.PI / 4) * 30} y1={Math.sin(i * Math.PI / 4) * 30} x2={Math.cos(i * Math.PI / 4) * 42} y2={Math.sin(i * Math.PI / 4) * 42} stroke={C.gold} strokeWidth={4} strokeLinecap="round" />)}
            </g>
          </svg>
          <div style={{position: 'absolute', left: 84, top: 380, ...txt(26, 600, C.gold)}}>light</div>
        </div>
      ) : null}
      <Lbl at="42.64s" d={10} x={660} y={860} s={30} c={C.text} italic>turns toward the light</Lbl>
      {S.on('s2') ? (
        <div style={{opacity: S.lin('s2', 10)}}>
          <Grid x={GX} y={GY} cols={cols} rows={rows} rowH={RH} headH={HH} groupH={GH} s={30}
            colAt={[undefined, '20.08s', '20.08s', '22.88s', '22.88s', '24.80s']}
            groups={[{a: 1, n: 2, t: 'left sensor', c: C.gold, at: '20.08s'}, {a: 3, n: 2, t: 'right sensor', c: C.gold, at: '22.88s'}, {a: 5, n: 1, t: 'fixed', c: C.gold, at: '24.80s'}]} />
        </div>
      ) : null}
      <Lbl at="17.44s" x={GX} y={GY + GH + HH + 2 * (RH + 6) + 20} s={26} c={C.dim} w={900}>one row per output · one column per input</Lbl>
      {S.on('37.08s') ? <div style={{position: 'absolute', left: GX, top: 690, opacity: S.lin('37.08s', 10), padding: '14px 26px', borderRadius: 12, border: `2px solid ${C.teal}`, background: rgba(C.teal, 0.08), ...txt(34, 600, C.text, true)}}>B_R: right motor = a × left sensor + b</div> : null}
      <Lbl at="33.36s" d={30} x={GX + 1180} y={rowY(1) + RH + 20} s={26} c={C.teal} anchor="r" italic>the crossing, now a diagonal</Lbl>
    </>
  );
};

// ---------------------------------------------------------------- F22 · Conditions and states
export const F22: React.FC = () => {
  const S = useS();
  const BXx = 520, BYy = 360, BW = 200, BH = 240;
  const ly = {T: 420, P: 480, O: 540};
  const gate = S.on('5.44s') ? S.ease('5.44s', 12) : 0;
  const parcel = S.on('11.60s') ? S.ease('11.60s', 40) : 0;
  const stream = S.on('17.76s') ? Math.min(S.f, S.at('19.44s') + 20) - S.at('17.76s') : -1;
  const stack = S.on('20.64s') ? S.ease('20.64s', 20) : 0;
  const fire = S.on('24.08s') ? S.lin('24.08s', 10) : 0;
  const states = S.on('25.60s');
  const cols: GCol[] = [{w: 150, t: 'T', c: C.gold}, {w: 150, t: 'P', c: C.gold}, {w: 150, t: 'O', c: C.gold}, {w: 180, t: 'Beh', c: C.blue}, ...(states ? [{w: 200, t: 'Old State', c: C.text}, {w: 200, t: 'New State', c: C.text}] : [])];
  const pen = (k: string, t: string) => S.on(k) ? <span style={{color: C.gold, opacity: S.lin(k, 8), fontStyle: 'italic'}}>{t}</span> : '';
  const rows: GRow[] = [
    {cells: ['✓', '✓', '✓', fire > 0 ? 'B' : '', pen('40.64s', 'any'), 'B1'], cellLit: [0, 0, 0, fire], o: 1},
    ...(S.on('38.72s') ? [{cells: ['✓', '', '✓', 'B', pen('41.36s', 'none'), 'B4'], at: '38.72s'} as GRow] : []),
  ];
  const towns = {Start: {x: 1300, y: 360}, B1: {x: 1500, y: 540}, B5: {x: 1740, y: 400}, B4: {x: 1400, y: 760}};
  const roads: [keyof typeof towns, keyof typeof towns, number][] = [['Start', 'B1', 0], ['B1', 'B5', 30], ['B5', 'B1', 30], ['B1', 'B4', 0]];
  const dead = S.on('34.48s') ? S.lin('34.48s', 10) : 0;
  const ring = S.on('36.48s') ? S.ease('36.48s', 14) : 0;
  const line = (y: number, k: string, c: string) => S.on(k) ? <line x1={140} y1={y} x2={lerp(140, BXx, S.ease(k, 14))} y2={y} stroke={c} strokeWidth={6} strokeLinecap="round" /> : null;
  const lo = 1 - 0.6 * stack;
  return (
    <>
      <H color={C.gold} at={0}>Conditions and states</H>
      <div style={{position: 'absolute', inset: 0, opacity: lo}}>
        <div style={{position: 'absolute', left: BXx, top: BYy, width: BW, height: BH, borderRadius: 16, background: rgba(C.blue, 0.18), border: `3px solid ${C.blue}`, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(60, 800, C.text, true)}}>B</div>
        <Svg>
          {line(ly.T, '3.44s', C.gold)}{line(ly.P, '9.84s', C.gold)}{line(ly.O, '15.84s', C.gold)}
          {S.on('3.44s') ? (
            <g transform={`translate(330,${ly.T})`} opacity={S.lin('3.44s', 10, 8)}>
              <circle cx={0} cy={-34} r={8} fill={C.slate} />
              <line x1={0} y1={-34} x2={0} y2={34} stroke={C.text} strokeWidth={8} strokeLinecap="round" transform={`rotate(${-80 * gate} 0 -34)`} />
            </g>
          ) : null}
          {parcel > 0 && parcel < 1 ? <rect x={lerp(160, BXx - 30, parcel)} y={ly.P - 16} width={30} height={30} rx={5} fill={C.gold} /> : null}
          {stream >= 0 ? Array.from({length: 6}, (_, i) => {
            const x = 160 + ((stream * 6 + i * 60) % (BXx - 170));
            return <circle key={i} cx={x} cy={ly.O} r={8} fill={C.gold} opacity={S.on('19.44s', 20) ? 0 : 1} />;
          }) : null}
        </Svg>
        {[['3.44s', 'T', ly.T], ['9.84s', 'P', ly.P], ['15.84s', 'O', ly.O]].map(([k, l, y]) => <Lbl key={l as string} at={k as string} x={100} y={(y as number) - 20} s={30} w={800} c={C.gold} mono>{l}</Lbl>)}
        <Lbl at="6.72s" x={760} y={ly.T - 20} s={28} c={C.text}><b style={{color: C.gold}}>T:</b> must hold, not passed in</Lbl>
        <Lbl at="14.04s" x={760} y={ly.P - 20} s={28} c={C.text}><b style={{color: C.gold}}>P:</b> once, at the start</Lbl>
        <Lbl at="19.44s" x={760} y={ly.O - 20} s={28} c={C.text}><b style={{color: C.gold}}>O:</b> keeps arriving</Lbl>
      </div>
      {stack > 0 ? (
        <div style={{opacity: stack}}>
          <Grid x={120} y={680} cols={cols} rows={rows} rowH={78} headH={56} s={30} />
        </div>
      ) : null}
      <Lbl at="20.64s" d={10} x={120} y={640} s={26} c={C.dim} out="25.60s">every condition in the row must hold</Lbl>
      {/* the sketch map: states as towns on one-way roads */}
      {S.on('30.48s') ? (
        <div style={{position: 'absolute', inset: 0, opacity: S.lin('30.48s', 12)}}>
          <Svg>
            {roads.map(([a, b, bend], i) => {
              const A = towns[a], B = towns[b];
              const lit = b === 'B4' ? dead : 0;
              return <Arrow key={i} x1={A.x + (B.x - A.x) * 0.2} y1={A.y + (B.y - A.y) * 0.2} x2={A.x + (B.x - A.x) * 0.78} y2={A.y + (B.y - A.y) * 0.78} at="30.48s" d={i * 5} color={lit > 0 ? mix(C.slate, C.red, lit) : C.slate} w={lit > 0 ? 6 : 4} bend={bend} />;
            })}
            {Object.entries(towns).map(([n, p]) => (
              <g key={n}><circle cx={p.x} cy={p.y} r={44} fill={C.panel2} stroke={n === 'B4' && dead > 0 ? C.red : C.slate} strokeWidth={4} /><text x={p.x} y={p.y + 10} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={n === 'Start' ? 24 : 30}>{n}</text></g>
            ))}
            {ring > 0 ? <circle cx={towns.B4.x} cy={towns.B4.y} r={66} fill="none" stroke={C.red} strokeWidth={6} strokeDasharray="12 8" pathLength={1} opacity={ring} /> : null}
          </Svg>
          <Illus x={1600} y={300} t="sketch" at="30.48s" />
        </div>
      ) : null}
      <Lbl at="36.48s" x={1480} y={830} s={28} c={C.red} italic>never an old state:<br />a dead end</Lbl>
      <Lbl at="25.60s" d={12} x={1300} y={240} s={28} c={C.dim} w={500} out="30.48s">who may follow whom</Lbl>
      <Cap at="43.76s" x={120} w={1300} y={940} s={34} c={C.gold} left>considered, even when empty</Cap>
    </>
  );
};

// ---------------------------------------------------------------- F23 · Reading the gaps (pause 3)
export const F23: React.FC = () => {
  const S = useS();
  const GX = 420, GY = 280, RH = 84, HH = 60;
  const cols: GCol[] = [{w: 300, t: 'Old State', c: C.text}, {w: 480, t: 'condition', c: C.gold}, {w: 300, t: 'New State', c: C.text}];
  const pulseS = S.on('27.57s') ? Math.sin(Math.PI * clamp01(S.lin('27.57s', 16))) : 0;
  const pulseF = S.on('29.01s') ? Math.sin(Math.PI * clamp01(S.lin('29.01s', 16))) : 0;
  const ghost = S.on('24.77s') ? S.lin('24.77s', 10) : 0;
  const rows: GRow[] = [
    {at: '7.44s', cells: ['Start', '', 'B1']},
    {at: '9.92s', cells: ['B1', S.on('13.12s') ? <Cond k="T" s={28}>variable updates</Cond> : '', 'B5']},
    {at: '14.40s', cells: ['B5', S.on('17.12s') ? <span style={{display: 'inline-block', transform: `scale(${1 + 0.15 * pulseS})`}}><Cond k="T" s={28}>B5 success</Cond></span> : '', 'B1']},
    ...(S.on('24.77s') ? [{cells: [S.on('26.29s') ? 'B5' : '', S.on('26.29s') ? <span style={{display: 'inline-block', transform: `scale(${1 + 0.15 * pulseF})`}}><Cond k="T" s={28} c={C.red}>B5 fails</Cond></span> : '', S.on('26.29s') ? <span style={{color: C.red}}>?</span> : ''], dash: ghost, c: C.red} as GRow] : []),
  ];
  const pencil = S.on('19.04s') ? clamp01(S.lin('19.04s', 28)) : 0;
  const py = GY + HH + (pencil < 0.5 ? pencil * 2 : (1 - pencil) * 2) * (3 * (RH + 6));
  const exitP = S.on('39.09s') ? S.lin('39.09s', 10) : 0;
  const rng = S.on('44.65s') ? S.lin('44.65s', 10) : 0, rngRed = S.on('47.17s') ? S.lin('47.17s', 8) : 0;
  return (
    <>
      <H color={C.red} at={0}>Reading the gaps</H>
      <Grid x={GX} y={GY} cols={cols} rows={rows} rowH={RH} headH={HH} s={34} at="1.44s" />
      {pencil > 0 && pencil < 1 ? (
        <Svg><g transform={`translate(${GX - 30},${py + 40}) rotate(-35)`}><rect x={-8} y={-70} width={16} height={60} rx={3} fill={C.gold} /><polygon points="-8,-10 8,-10 0,8" fill={C.slate} /></g></Svg>
      ) : null}
      {exitP > 0 ? (
        <div style={{position: 'absolute', left: GX + 780 + 6, top: GY + HH + 4 * (RH + 6), width: 288, height: RH, borderRadius: 8, border: `3px dashed ${C.red}`, background: rgba(C.red, 0.06), opacity: exitP, display: 'flex', alignItems: 'center', justifyContent: 'center', ...txt(32, 700, C.red, true)}}>Exit?</div>
      ) : null}
      <Lbl at="39.09s" d={6} x={GX + 760} y={GY + HH + 5 * (RH + 6) + 10} s={26} c={C.red} anchor="r" italic>no exit state</Lbl>
      {rng > 0 ? (
        <div style={{position: 'absolute', left: 1560, top: 420, opacity: rng}}>
          <div style={{...txt(28, 700, C.gold, true), marginBottom: 12}}>O: in range</div>
          <div style={{display: 'flex', width: 300, height: 34, borderRadius: 17, overflow: 'hidden', border: `2px solid ${C.line}`}}>
            <div style={{flex: 1, background: rngRed > 0 ? rgba(C.red, 0.85 * rngRed) : C.panel2}} />
            <div style={{flex: 2, background: C.teal}} />
            <div style={{flex: 1, background: rngRed > 0 ? rgba(C.red, 0.85 * rngRed) : C.panel2}} />
          </div>
          {rngRed > 0 ? <div style={{...txt(28, 600, C.red), marginTop: 12, fontStyle: 'italic', opacity: rngRed}}>no row for outside</div> : null}
        </div>
      ) : null}
      <Cap at="20.08s" d={-8} y={880} s={40} c={C.text} out="s3">Something's missing. What?</Cap>
      <Cap at="32.37s" y={880} s={36} c={C.red}>incomplete: found without running anything</Cap>
      <Ring x={1760} y={190} />
    </>
  );
};

// ---------------------------------------------------------------- F24 · System checkout
const ST = ['move-arm-motor', 'move-gripper-motor', 'pan-tilt-move', 'camera-data', 'comms-out-check', 'Exit'];
const ST_AT = ['7.92s', '9.52s', '11.68s', '13.76s', '15.68s', '17.04s'];
export const F24: React.FC = () => {
  const S = useS();
  const sx = (i: number) => 260 + i * 280, SY = 440;
  const FR = {x: 1300, y: 660};
  const trav = S.on('5.44s') ? S.ease('5.44s', 20) : 0;
  const tagStation = S.on('33.52s') ? lerp(1, 2, S.ease('33.52s', 14)) : S.on('31.36s') ? S.ease('31.36s', 14) : 0;
  const tagTxt = S.on('33.52s', 8) ? 'Camera' : S.on('31.36s', 8) ? 'Gripper' : S.on('28.96s') ? 'Arm' : '…';
  const wrong = S.on('35.12s') ? S.lin('35.12s', 10) : 0;
  const notes = ['which motor', 'where it is', 'how far to move', 'where it started', 'how close counts'];
  const noteAt = ['40.36s', '41.28s', '42.48s', '43.84s', '44.96s'];
  return (
    <>
      {S.on('2.56s') ? <Svg><Spacecraft x={330} y={130} s={0.42} o={S.lin('2.56s', 10)} /></Svg> : null}
      <Lbl at="2.56s" x={150} y={240} s={26} c={C.dim}>system checkout</Lbl>
      <Svg>
        {trav > 0 ? <line x1={sx(0)} y1={SY} x2={lerp(sx(0), sx(5), trav)} y2={SY} stroke={C.slate} strokeWidth={5} /> : null}
        {/* red side roads to fault-response */}
        {S.on('18.88s') ? [0, 1, 2, 3, 4].map(i => {
          const lit = i === 1 ? wrong : 0;
          return <line key={i} x1={sx(i)} y1={SY + 84} x2={FR.x} y2={FR.y - 40} stroke={rgba(C.red, 0.5 + 0.5 * lit)} strokeWidth={3 + 4 * lit} strokeDasharray="10 8" opacity={S.lin('18.88s', 10, i * 3)} />;
        }) : null}
        {ST.map((t, i) => trav * 6 > i ? <circle key={i} cx={sx(i)} cy={SY} r={20} fill={S.on(ST_AT[i]) ? (i === 5 ? C.green : C.blue) : C.panel2} stroke={C.slate} strokeWidth={4} /> : null)}
        {S.on('18.88s') ? <circle cx={FR.x} cy={FR.y} r={36} fill={rgba(C.red, 0.25)} stroke={C.red} strokeWidth={5} opacity={S.lin('18.88s', 10, 12)} /> : null}
      </Svg>
      {ST.map((t, i) => <Lbl key={i} at={ST_AT[i]} x={sx(i)} y={SY + 40} s={24} c={i === 5 ? C.green : C.text} mono anchor="c">{t}</Lbl>)}
      <Lbl at="19.76s" x={FR.x + 56} y={FR.y - 22} s={28} c={C.red} mono>fault-response</Lbl>
      <Lbl at="21.76s" x={FR.x + 56} y={FR.y + 16} s={28} c={C.red} italic>graceful shutdown</Lbl>
      <Lbl at="s1" x={sx(0) - 60} y={SY - 150} s={26} c={C.dim} out="26.40s">a traverse: one station per behavior</Lbl>
      {S.on('26.40s') ? (
        <div style={{position: 'absolute', left: lerp(sx(0), sx(1), clamp01(tagStation)) + (tagStation > 1 ? (sx(2) - sx(1)) * (tagStation - 1) : 0) - 120, top: SY - 128, width: 240, opacity: S.lin('26.40s', 10), textAlign: 'center'}}>
          <div style={{display: 'inline-block', padding: '6px 18px', borderRadius: 10, background: rgba(C.gold, 0.2), border: `3px solid ${C.gold}`}}>
            <div style={{...txt(24, 700, C.gold)}}>Active Motor ID</div>
            <div style={{...txt(32, 800, C.text)}}>{tagTxt}</div>
          </div>
        </div>
      ) : null}
      {wrong > 0 ? (
        <div style={{position: 'absolute', left: sx(1) - 120, top: SY - 128, width: 240, opacity: wrong * 0.85, textAlign: 'center'}}>
          <div style={{display: 'inline-block', padding: '6px 18px', borderRadius: 10, background: rgba(C.red, 0.12), border: `3px dashed ${C.red}`}}>
            <div style={{...txt(24, 700, C.red)}}>Active Motor ID</div>
            <div style={{...txt(32, 800, C.text)}}>Arm</div>
          </div>
        </div>
      ) : null}
      <Lbl at="35.12s" d={6} x={sx(1)} y={SY - 172} s={26} c={C.red} italic anchor="c">wrong: a failure</Lbl>
      {[0, 1, 2].map(i => S.on('39.36s') ? (
        <div key={i} style={{position: 'absolute', left: sx(i) - 132, top: 750, width: 264, opacity: S.lin('39.36s', 10, i * 3), padding: '12px 16px', boxSizing: 'border-box', borderRadius: 10, background: C.panel2, border: `2px solid ${C.slate}`}}>
          {notes.map((n, k) => S.on(noteAt[k]) ? <div key={k} style={{...txt(25, 600, C.text), opacity: S.lin(noteAt[k], 6)}}>{n}</div> : null)}
        </div>
      ) : null)}
      <Lbl at="39.36s" x={sx(3) - 40} y={800} s={28} c={C.dim} italic w={600}>every motor behavior:<br />the same inputs</Lbl>
      {S.on('2.56s') ? <Illus x={600} y={120} at="2.56s" /> : null}
    </>
  );
};

// ---------------------------------------------------------------- F25 · Tables inside tables (irisWipe)
const CHK = [['move-arm-motor', 'move-gripper-motor'], ['move-gripper-motor', 'pan-tilt-move'], ['pan-tilt-move', 'camera-data'], ['camera-data', 'comms-out-check'], ['comms-out-check', 'Exit'], ['Exit', '']];
export const F25: React.FC = () => {
  const S = useS();
  const shrink = S.on('s2') ? smooth(S.lin('s2', 50)) : 0;
  const ox = lerp(440, 70, shrink), oy = lerp(280, 620, shrink), osc = lerp(1, 0.5, shrink);
  const cols: GCol[] = [{w: 420, t: 'behavior', c: C.text}, {w: 300, t: 'on success', c: C.green}, {w: 280, t: 'on failure', c: C.red}];
  const rows: GRow[] = CHK.map(([b, n], i) => ({at: '2.00s', d: i * 3, cells: [b, n, i < 5 ? 'fault-response' : ''], c: i === 5 ? C.green : C.text, dash: 0}));
  const frame = S.on('s1') ? S.lin('s1', 10) : 0;
  // iris: from the move-arm-motor row centre, 6.32–8.00 s
  const RCX = 440 + 500, RCY = 280 + 60 + 37;
  const irisP = S.on('s2') ? clamp01((S.f - S.at('s2')) / (S.at('8.00s') - S.at('s2'))) : 0;
  const irisOn = S.on('s2') && irisP < 1;
  const R = Math.min(2000, Math.max(0, 1500 * irisP * irisP));
  const IX = 600, IY = 200, IW = 1240, IH = 640;
  const math = S.on('10.00s') ? S.lin('10.00s', 10) : 0;
  const base = S.on('21.20s') ? S.ease('21.20s', 16) : 0;
  const lastLit = S.on('33.60s') ? S.lin('33.60s', 10) : 0;
  const ins = [{t: 'current pose', o: 'current pose', k: '25.76s'}, {t: 'goal change', o: 'goal change', k: '27.92s'}, {t: 'SP_a', o: 'Start-Pose_a', k: '29.92s'}, {t: 't_a', o: 't_a', k: '30.88s'}];
  const inX = (i: number) => IX + 340 + i * 220;
  const CHW = [170, 160, 200, 80];
  const keyIn = (i: number) => ({x: 90 + CHW.slice(0, i).reduce((a, b) => a + b + 10, 0) + CHW[i] / 2 - 40, y: 946});
  const inset = (
    <div style={{position: 'absolute', left: IX, top: IY, width: IW, height: IH, borderRadius: 12, background: C.panel, border: `3px solid ${C.gold}`, boxShadow: '0 20px 50px rgba(0,0,0,0.5)'}}>
      <div style={{position: 'absolute', inset: 10, border: `1.5px solid ${rgba(C.gold, 0.4)}`, borderRadius: 6}} />
      <div style={{position: 'absolute', left: 40, top: 30, ...txt(36, 800, C.text, true)}}>move-arm-motor</div>
      <div style={{position: 'absolute', left: 40, top: 110, width: IW - 80, height: 56, borderRadius: 8, background: rgba(C.line, 0.6), display: 'flex', alignItems: 'center'}}>
        <div style={{width: 300, paddingLeft: 16, ...txt(26, 700, C.dim)}}>outputs</div>
        {ins.map((n, i) => <div key={i} style={{width: 220, textAlign: 'center', ...txt(26, 700, S.on(n.k) ? C.teal : C.slate, i >= 2), textDecoration: S.on(n.k) ? 'underline' : undefined}}>{n.t}</div>)}
      </div>
      {[['motor command', math > 0 ? 'command = f(tolerance, remaining)' : ''], ['remaining', S.on('15.12s') ? <>remaining = goal change{S.on('17.28s') ? <span style={{opacity: S.lin('17.28s', 8)}}> − moved so far</span> : null}</> : ''], ['exit', 'exit criteria']].map(([o, m], i) => (
        <div key={i} style={{position: 'absolute', left: 40, top: 180 + i * 104, width: IW - 80, height: 92, borderRadius: 8, background: i === 2 && lastLit > 0 ? rgba(C.green, 0.18 * lastLit) : rgba(C.panel2, 0.9), border: `2px solid ${i === 2 && lastLit > 0 ? mix(C.line, C.green, lastLit) : C.line}`, display: 'flex', alignItems: 'center'}}>
          <div style={{width: 300, paddingLeft: 16, ...txt(30, 700, i === 2 ? C.green : C.text)}}>{o}</div>
          <div style={{...txt(30, 500, C.text, true), opacity: i === 2 ? 1 : math}}>{m}</div>
        </div>
      ))}
    </div>
  );
  return (
    <>
      <H color={C.gold} at={0}>Tables inside tables</H>
      {shrink > 0.5 ? (
        <div style={{position: 'absolute', left: 90, top: 946, opacity: clamp01(shrink * 2 - 1), display: 'flex', gap: 10}}>
          {ins.map((n, i) => <span key={i} style={{width: CHW[i], boxSizing: 'border-box', textAlign: 'center', padding: '2px 0', borderRadius: 6, border: `1.5px solid ${C.slate}`, ...txt(24, 600, C.slate, i >= 2)}}>{n.o}</span>)}
        </div>
      ) : null}
      {/* the inset, opened by an iris from the row: the inset sits under a cover that the iris cuts away */}
      {S.on('s2') ? inset : null}
      {irisOn ? (
        <Fx x={IX - 20} y={IY - 20} w={IW + 40} h={IH + 40} effects={R > 0.5 ? [irisWipe({center: [clamp01((RCX - IX + 20) / (IW + 40)), clamp01((RCY - IY + 20) / (IH + 40))], points: 48, outerRadius: R, feather: 24})] : []}>
          <div style={{position: 'absolute', inset: 0, background: C.bg}} />
        </Fx>
      ) : null}
      {/* the outer table: system checkout (shrinks to a key, bottom-left) */}
      <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${ox - 440 * osc}px, ${oy - 280 * osc}px) scale(${osc})`}}>
        <Grid x={440} y={280} cols={cols} rows={rows} rowH={70} headH={56} s={30} title="system checkout" />
        {frame > 0 ? <div style={{position: 'absolute', left: 432, top: 280 + 56 + 2 - 4, width: 1016, height: 78, borderRadius: 10, border: `5px solid ${C.gold}`, opacity: frame}} /> : null}
      </div>
      {S.on('s2') && !irisOn ? (
        <Svg>
          <line x1={ox + 1000 * osc} y1={oy + 56 * osc + 35 * osc} x2={IX} y2={oy + 56 * osc + 35 * osc} stroke={rgba(C.gold, 0.7)} strokeWidth={3} strokeDasharray="8 6" />
          {base > 0 ? <line x1={IX} y1={IY + IH + 24} x2={IX + IW * base} y2={IY + IH + 24} stroke={C.gold} strokeWidth={8} strokeLinecap="round" /> : null}
          {ins.map((n, i) => S.on(n.k) ? <path key={i} d={`M${inX(i)},${IY + IH + 34} L${inX(i)},${892 + i * 12} L${keyIn(i).x + 40},${892 + i * 12} L${keyIn(i).x + 40},${944}`} fill="none" stroke={C.teal} strokeWidth={3} pathLength={1} strokeDasharray={`${S.ease(n.k, 14)} 1`} /> : null)}
          {S.on('34.72s') ? <path d={`M${IX},${IY + 180 + 2 * 104 + 46} C${IX + 40},${960} ${ox + 60 * osc},${960} ${ox + 60 * osc},${oy + (56 + 6 * 76) * osc + 4}`} fill="none" stroke={C.green} strokeWidth={5} pathLength={1} strokeDasharray={`${S.ease('34.72s', 16)} 1`} /> : null}
        </Svg>
      ) : null}
      <Lbl at="21.20s" x={IX + IW} y={IY - 50} s={28} c={C.gold} italic anchor="r">no smaller table below</Lbl>
      <Lbl at="34.72s" d={10} x={70} y={470} s={28} c={C.green} italic>the exit the outer<br />table counts on</Lbl>
      <Lbl at="10.00s" x={IX + IW} y={IY - 50} s={28} c={C.dim} italic anchor="r" out="21.20s">plain math, not behaviors</Lbl>
    </>
  );
};
