// From a sentence to a formula (S0301 to S0305).
import React from 'react';
import {C, FONT, H, MONO, Svg, rgba, rnd, useS} from '../kit';
import {Illus} from '../fx';
import {M} from '../palette';
import {V} from '../values';
import {Chalk, Clicker, Cross, Curve, P2, Pane, Rope, Strip, Tab, Tag5, Tick, Tin, Tx, clamp01, crv, curve, ez, io, lerp, lin, mix, pulse, since, steps, win} from '../motifs';

// ================================================================ S0301 English with a fixed shape
const Tape: React.FC<{x: number; y: number; t: string; c: string; o?: number; rot?: number}> = ({x, y, t, c, o = 1, rot = 0}) => <g transform={`translate(${x},${y}) rotate(${rot})`} opacity={o}><rect x={-t.length * 12 - 16} y={-25} width={t.length * 24 + 32} height={50} rx={7} fill={c} stroke={mix(c, '#000000', 0.4)} strokeWidth={3} /><path d={`M ${-t.length * 12 - 4} -25 v 50 M ${t.length * 12 + 4} -25 v 50`} stroke={mix(c, '#000000', 0.25)} strokeWidth={3} /><text y={11} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={31} fill={M.ink}>{t}</text></g>;
const TC = {IF: '#8fc7e8', THEN: '#f2c14e', SHALL: '#f08a6b'};
const Blade: React.FC<{x: number; y: number; o?: number}> = ({x, y, o = 1}) => <g transform={`translate(${x},${y})`} opacity={o}><path d="M -11 -150 H 11 V -24 L 0 8 L -11 -24 Z" fill={M.steelHi} stroke={M.steelDk} strokeWidth={3.5} strokeLinejoin="round" /><rect x={-20} y={-228} width={40} height={84} rx={10} fill={M.wood} stroke={M.woodLo} strokeWidth={4} /></g>;
export const S0301: React.FC = () => {
  const S = useS();
  const y0 = 580, pegs = [545, 1130, 1560], py = 655;
  const cut1 = lin(S, 'cut', 8, 14), cut2 = lin(S, 'cut', 8, 36), hung = io(S, 'cut', 34, 52), away = io(S, 'bad', 22, 2);
  const seg: {x1: number; x2: number; t: string; n: string}[] = [{x1: 120, x2: 1036, t: 'a customer tries to withdraw more than the balance', n: 'condition'}, {x1: 1040, x2: 1352, t: 'the account', n: 'system'}, {x1: 1356, x2: 1810, t: 'leave the balance unchanged', n: 'response'}];
  const blade = (k: number): [number, number] => S.on('cut') && !S.on('bad') ? [k < 1 ? 1038 : 1354, 0] : [0, 0];
  const chop = (d: number) => { const t = since(S, 'cut', d); return t < 14 ? lerp(-110, -6, clamp01(t / 14)) : lerp(-6, -110, clamp01((t - 14) / 8)); };
  const pats: [string, string][] = [['always', 't0'], ['WHILE', 'p1'], ['WHEN', 'p2'], ['IF … THEN', 'p3'], ['WHERE', 'p3'], ['a mix of these', 'p3']];
  const jam = S.on('bad') ? Math.sin(since(S, 'bad', 34) * 1.2) * 6 * Math.exp(-since(S, 'bad', 34) / 16) * (S.on('bad', 34) ? 1 : 0) : 0, back = io(S, 'bad', 26, 62);
  return <>
    <H>English with a fixed shape</H><Strip on={1} />
    <div style={{position: 'absolute', left: 100, top: 232, display: 'flex', gap: 18}}>{pats.map(([p, k], i) => { const q = lin(S, k, 10, k === 't0' ? 20 : i > 3 ? 10 + (i - 3) * 8 : 0); return <div key={p} style={{opacity: 0.25 + 0.75 * q, fontFamily: FONT, fontWeight: 800, fontSize: 32, color: q > 0.5 ? M.ropeHi : C.dim, background: '#1b1e24', border: `2.5px solid ${q > 0.5 ? M.rope : C.line}`, borderRadius: 12, padding: '8px 22px'}}>{p}</div>; })}</div>
    <Svg>
      {hung > 0 ? pegs.map((x, i) => <g key={i} opacity={Math.min(1, hung * 3)}><circle cx={x} cy={py} r={15} fill={M.steel} stroke={M.steelDk} strokeWidth={4} /></g>) : null}
      {seg.map((g, i) => {
        const gap = i === 0 ? -20 * cut1 : i === 1 ? 6 * cut1 - 6 * cut2 : 20 * cut2, mid = (g.x1 + g.x2) / 2 + gap, half = (g.x2 - g.x1) / 2, X = pegs[i], L = Math.min(half, 190);
        const f = (u: number): P2 => { const s: P2 = [mid + u * half, y0 + 12 * Math.sin((u + 1) * 2)]; const h: P2 = [X + Math.sign(u) * Math.min(1, Math.abs(u) * 5) * 34, py - 14 + Math.max(0, Math.abs(u) - 0.12) * (L * 1.1 + 20)]; return [lerp(s[0], h[0], hung), lerp(s[1], h[1], hung)]; };
        const pts = Array.from({length: 11}, (_, k) => f(k / 5 - 1));
        return <g key={i} opacity={lin(S, 't0', 12, 4)}><Rope d={crv(pts)} w={26} />
          {i === 0 ? <Tape x={f(-0.93)[0] + 18 * (1 - hung)} y={f(-0.93)[1]} t="IF" c={TC.IF} /> : null}
          {i === 1 ? <Tape x={f(-0.75)[0] + 14 * (1 - hung)} y={f(-0.75)[1]} t="THEN" c={TC.THEN} /> : null}
          {i === 2 ? <Tape x={f(-0.8)[0] + 14 * (1 - hung)} y={f(-0.8)[1]} t="SHALL" c={TC.SHALL} /> : null}
          <Tab x={lerp(i === 0 ? mid + 30 : i === 1 ? mid + 66 : mid + 46, X, hung)} y={lerp(y0 + 62, py + 226, hung)} t={g.t} s={i === 0 ? 30 : i === 1 ? 27 : 27} o={1} bg="#1b1e24" />
          <Tab x={X} y={py - 52} t={g.n} s={30} c={[TC.IF, TC.THEN, TC.SHALL][i]} line={[TC.IF, TC.THEN, TC.SHALL][i]} o={hung} />
        </g>; })}
      {S.on('cut') && !S.on('cut', 62) ? <Blade x={S.on('cut', 24) ? 1354 : 1038} y={y0 + (S.on('cut', 24) ? chop(24) : chop(0))} /> : null}
      {S.on('bad') ? <g transform={`translate(${lerp(-1500, 0, away) + back * 1900},0)`}><Rope d={`M 420 445 Q 760 470 1000 446 T 1560 446`} w={26} /><Tape x={640} y={455} t="SHALL" c={TC.SHALL} /><Tape x={1150} y={440} t="SHALL" c={TC.SHALL} /></g> : null}
      {S.on('bad', 18) && back < 0.6 ? <><Blade x={900 + jam} y={384} o={lin(S, 'bad', 8, 18) * (1 - back)} /><g opacity={lin(S, 'bad', 10, 40) * (1 - back)}><Tab x={1000} y={300 + 24} a="start" t="two SHALLs: sent back" s={32} c={C.red} line={C.red} /></g></> : null}
    </Svg>
    <Pane x={100} y={930} at="cut" d={60} s={32} c={C.green}>no model used</Pane>
    <Pane x={1000} y={930} at="own" s={32} c={C.gold}>its own <b style={{color: M.ropeHi}}>{V.criteria}</b> requirements are written this way</Pane>
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0302 Agree on the words
const SC = {state: '#5f9ac4', event: '#d98a3c'};
export const Emboss: React.FC<{t: string; k: 'state' | 'event'; s?: number; style?: React.CSSProperties}> = ({t, k, s = 28, style}) => <span style={{display: 'inline-block', fontFamily: MONO, fontWeight: 800, fontSize: s, letterSpacing: 1, color: '#fff', background: `linear-gradient(180deg, ${mix(SC[k], '#ffffff', 0.14)}, ${mix(SC[k], '#000000', 0.22)})`, borderRadius: 5, padding: `${s * 0.12}px ${s * 0.42}px`, textShadow: '0 1px 0 rgba(0,0,0,0.45), 0 -1px 0 rgba(255,255,255,0.35)', boxShadow: '0 3px 8px rgba(0,0,0,0.45)', whiteSpace: 'nowrap', lineHeight: 1.25, ...style}}>{t}</span>;
export const S0302: React.FC = () => {
  const S = useS();
  const T = since(S, 'what'), turn = S.on('what') ? Math.floor(T / 5) * 47 : 0, out = S.on('what') ? clamp01(T / 46) : 0, second = S.on('ev') ? clamp01(since(S, 'ev') / 46) : 0;
  const word = S.on('ev') ? 'excess_withdrawal' : 'balance', n = Math.round(word.length * (S.on('ev') ? second : out));
  const entry = (k: 'state' | 'event', w: string, ty: string, m: string, at: string, y: number) => <Pane x={830} y={y} w={990} at={at} s={30}><div style={{display: 'flex', alignItems: 'center', gap: 18}}><Emboss t={w} k={k} s={30} /><span style={{color: SC[k] === SC.state ? '#8fc7e8' : M.ropeHi, fontWeight: 700}}>{k}</span><span style={{fontFamily: MONO, color: C.dim, fontSize: 28}}>{ty}</span></div><div style={{marginTop: 8, fontWeight: 500}}>{m}</div></Pane>;
  const line = (id: string, i: number) => { const t = V.ears[id], at = t.lastIndexOf('balance'), q = lin(S, 'once', 10, i * 10); return <div key={id} style={{height: 62, lineHeight: '56px', fontFamily: FONT, fontSize: 26, letterSpacing: -0.2, fontWeight: 600, color: C.text, whiteSpace: 'nowrap'}}><span style={{fontFamily: MONO, color: C.dim, marginRight: 10, fontSize: 24}}>{id}</span>{id === 'R3' ? '… THEN the account SHALL leave the ' : t.slice(0, at)}{q > 0 ? <Emboss t="balance" k="state" s={24} style={{transform: `rotate(-1deg) scale(${1.25 - 0.25 * q})`}} /> : 'balance'}{t.slice(at + 7)}</div>; };
  return <>
    <H>Agree on the words</H><Strip on={2} />
    <Svg>
      <g transform="translate(400,640)">
        <ellipse cx={10} cy={222} rx={270} ry={24} fill="#000" opacity={0.35} />
        <path d="M -250 -60 Q -262 -170 -150 -186 L 120 -186 Q 226 -180 232 -70 L 236 60 Q 234 120 170 124 L 60 126 L 40 210 Q 32 226 12 226 L -60 226 Q -82 224 -84 200 L -92 126 L -190 120 Q -246 112 -250 60 Z" fill="#b4493d" stroke="#5d211b" strokeWidth={6} /><path d="M -226 -80 Q -226 -158 -146 -164 L 90 -164" fill="none" stroke="#e28a7d" strokeWidth={9} strokeLinecap="round" />
        <circle cx={-30} cy={-34} r={126} fill="#23262d" stroke="#14161a" strokeWidth={5} />
        <g transform={`rotate(${turn},-30,-34)`}>{'abcdefghijklmnopqrstuvwxyz_'.split('').map((l, i) => { const a = i / 27 * Math.PI * 2; return <text key={i} x={-30 + Math.sin(a) * 103} y={-34 - Math.cos(a) * 103 + 7} textAnchor="middle" fontFamily={MONO} fontWeight={700} fontSize={21} fill={M.chalk} transform={`rotate(${i / 27 * 360},${-30 + Math.sin(a) * 103},${-34 - Math.cos(a) * 103})`}>{l}</text>; })}<circle cx={-30} cy={-34} r={74} fill="#3a3f49" stroke="#14161a" strokeWidth={4} /><path d="M -30 -96 V -54" stroke={M.rope} strokeWidth={9} strokeLinecap="round" /></g>
        <path d="M -42 -176 L -18 -176 L -30 -154 Z" fill={M.chalk} /><rect x={222} y={-40} width={30} height={64} rx={5} fill="#14161a" />
      </g>
    </Svg>
    {n > 0 ? <div style={{position: 'absolute', left: 652, top: 608, width: 176, overflow: 'hidden', height: 60}}>{!S.on('gl') || S.on('ev') && !S.on('once') ? <div style={{transform: `translateX(${S.on('ev') ? -260 + 260 * Math.min(1, second) : 0}px)`}}><Emboss t={word.slice(0, n) || ' '} k={S.on('ev') ? 'event' : 'state'} s={30} /></div> : null}</div> : null}
    {entry('state', 'balance', 'int', 'The money in the account now, in cents.', 'gl', 224)}
    {S.on('ev') ? entry('event', 'excess_withdrawal', 'bool', 'A customer asks to withdraw more money than the balance.', 'ev', 372) : null}
    {S.on('once') ? <div style={{position: 'absolute', left: 830, top: 540, width: 1030, opacity: ez(S, 'once', 12)}}>{['R1', 'R3', 'R8'].map(line)}</div> : null}
    {S.on('ten') ? <div style={{position: 'absolute', left: 830, top: 764, width: 1000, display: 'flex', flexWrap: 'wrap', gap: '14px 14px'}}>{V.terms.map(([t, k], i) => <div key={t} style={{opacity: lin(S, 'ten', 8, i * 3), transform: `translateY(${(1 - ez(S, 'ten', 12, i * 3)) * 30}px)`}}><Emboss t={t} k={k} s={25} /></div>)}</div> : null}
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0303 Ask more than once
export const S0303: React.FC = () => {
  const S = useS();
  const GW = 420, GH = 570, GY = 385;
  const A: P2[] = [[210, 540], [190, 430], [230, 320], [200, 190], [225, 70]], B3: P2[] = [[210, 540], [190, 430], [230, 320], [300, 200], [345, 80]];
  const cA = curve(A), cB = curve(A.map(([x, y]) => [x + 3, y] as P2)), cC = curve(B3);
  const ab = io(S, 'cmp', 30), c = io(S, 'df', 30), draw = lin(S, 'three', 34, 10);
  const xs = [lerp(130, 330, ab), lerp(630, 342, ab), lerp(lerp(1130, 790, ab), 354, c)];
  const sheet = (i: number, cv: Curve, col: string) => { const p = ez(S, 'three', 18, i * 6); return p <= 0 ? null : <g key={i} transform={`translate(${xs[i]},${GY + (1 - p) * 40}) skewY(-4)`} opacity={p}>
    <rect width={GW} height={GH} rx={6} fill={rgba('#a9d3e6', 0.1)} stroke="#b9dcea" strokeWidth={4} /><path d={`M 18 ${GH - 18} V 18 H ${GW - 18}`} fill="none" stroke="#fff" strokeWidth={3} opacity={0.35} /><path d={`M 60 ${GH - 20} L ${GW - 70} 20 M 110 ${GH - 20} L ${GW - 20} 60`} stroke="#fff" strokeWidth={22} opacity={0.04} />
    <Chalk d={cv.d(0, 1)} w={11} c={col} p={draw} />{draw >= 1 ? <circle cx={cv.at(0)[0]} cy={cv.at(0)[1]} r={12} fill={col} /> : null}
    <text x={30 + i * 34} y={56} fontFamily={MONO} fontWeight={800} fontSize={36} fill={col}>{'ABC'[i]}</text></g>; };
  const ladder: [string, number][] = [['condition', 470], ['system', 320], ['response', 150]];
  return <>
    <H>Ask more than once</H><Strip on={2} />
    <Svg>
      {sheet(2, cC, '#f3b27a')}{sheet(1, cB, '#bfe0f0')}{sheet(0, cA, M.chalk)}
      {S.on('cmp') ? ladder.map(([t, y], i) => { const hot = i === 2 && S.on('where'); return <g key={t} opacity={ez(S, 'cmp', 14, 24)}><path d={`M 280 ${GY + y} H 328`} stroke={hot ? C.gold : C.dim} strokeWidth={4} /><Tab x={270} y={GY + y} a="end" t={t} s={29} c={hot ? M.ink : C.dim} bg={hot ? M.rope : '#15171c'} line={hot ? M.ropeHi : C.line} /></g>; }) : null}
      {S.on('where') ? <circle cx={354 + 262} cy={GY + 232} r={lerp(120, 58, ez(S, 'where', 16))} fill="none" stroke={C.gold} strokeWidth={7} opacity={ez(S, 'where', 10)} /> : null}
    </Svg>
    <Pane x={1300} y={244} at="fix" d={4} s={34} o={S.on('cmp') ? 1 : 1}><span style={{fontFamily: MONO, fontSize: 31}}>IF <span style={{border: `2px dashed ${C.gold}`, padding: '0 22px', borderRadius: 6}}>{S.on('three', 44) ? '…' : ' '}</span> THEN <span style={{border: `2px dashed ${C.gold}`, padding: '0 22px', borderRadius: 6}}>{S.on('three', 44) ? '…' : ' '}</span></span></Pane>
    {S.on('cmp') ? <><Pane x={1230} y={400} w={590} at="cmp" d={24} s={34}><b>3</b> drafts, separately</Pane><Pane x={1230} y={492} w={590} at="ag" s={34} c={C.green}>agree → <b style={{color: C.green}}>review</b></Pane><Pane x={1230} y={584} w={590} at="df" d={10} s={34} c={C.gold}>differ → <b style={{color: M.ropeHi}}>Ambiguous</b>, and where</Pane></> : null}
    <Tag5 x={1230} y={740} t="built, not connected" s={30} at="not" /><Pane x={1230} y={806} w={590} at="not" d={12} s={30}>so far: scripted answers only</Pane>
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0304 Read it back in English
const PIECES: [string, string, number][] = [['balance', 'balance', 300], ['@post', 'after the call', 330], ['==', 'equals', 190], ['balance', 'balance', 300], ['@pre', 'before the call', 350]];
export const S0304: React.FC = () => {
  const S = useS();
  const sw = io(S, 'mis', 30, 6), bad = S.on('mis', 22), again = S.on('see', -6);
  let x = 140; const xs = PIECES.map(p => { const v = x; x += p[2] + 42; return v; });
  return <>
    <H>Read it back in English</H><Strip on={2} />
    <Pane x={100} y={222} at="t0" d={6} mono s={38} c={C.gold}>balance@{bad ? <span style={{color: C.red}}>pre</span> : 'post'} == balance@pre</Pane>
    <Svg>
      {PIECES.map(([t, , w], i) => { const p = ez(S, 'tmpl', 16, i * 7), sp = win(S, 'tmpl', 'two', 10, 24 + i * 12, 0); if (p <= 0) return null;
        const plate = (tt: string, yy: number, o: number, c = M.steel) => <g transform={`translate(${xs[i]},${yy})`} opacity={o}><rect x={7} y={10} width={w} height={150} rx={10} fill="#000" opacity={0.35} /><rect width={w} height={150} rx={10} fill={c} stroke={M.steelDk} strokeWidth={4} /><path d={`M 12 12 H ${w - 14}`} stroke={M.steelHi} strokeWidth={4} opacity={0.8} /><circle cx={20} cy={130} r={7} fill="#15171c" /><circle cx={w - 20} cy={130} r={7} fill="#15171c" /><text x={w / 2} y={94} textAnchor="middle" fontFamily={MONO} fontWeight={800} fontSize={52} fill="#15171c">{tt}</text><path d={`M ${w / 2 - t.length * 14} 78 H ${w / 2 + t.length * 14}`} stroke={c} strokeWidth={5} /></g>;
        return <g key={i}>{i === 1 ? <>{sw < 1 ? plate('@post', 400 - sw * 190, p * (1 - sw)) : null}{sw > 0 ? plate('@pre', 400 + (1 - sw) * -0 , sw, '#e2a59d') : null}</> : plate(t, 400 + (1 - p) * -40, p)}
          {sp > 0 ? Array.from({length: 36}, (_, k) => <circle key={k} cx={xs[i] + w * rnd('z' + i + k)} cy={585 + 100 * rnd('zz' + i + k)} r={3 + 5 * rnd('zr' + i + k)} fill={M.ropeHi} opacity={0.22 * sp} />) : null}
        </g>; })}
    </Svg>
    {PIECES.map(([, e, w], i) => { const q = lin(S, 'tmpl', 12, 26 + i * 12); if (q <= 0) return null; const wrong = i === 1 && bad; return <div key={i} style={{position: 'absolute', left: xs[i], top: 600, width: w, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: 42, color: wrong ? C.red : M.ropeHi, opacity: q * (wrong ? lin(S, 'mis', 10, 30) : 1), whiteSpace: 'nowrap'}}>{wrong ? 'before the call' : e}</div>; })}
    <Pane x={100} y={740} w={1720} at="eng" s={36} c={again ? C.red : C.line}>For every call, if <Emboss t="excess_withdrawal" k="event" s={29} /> (“A customer asks to withdraw more money than the balance.”), then <b style={{color: again ? C.red : M.ropeHi}}>balance {again ? 'before' : 'after'} the call equals balance before the call</b>.</Pane>
    <Pane x={100} y={930} at="nm" d={6} s={31} o={1}><span style={{color: C.dim}}>shortened</span>  ·  made from fixed templates, <b>not by a model</b></Pane>
    {again ? <Pane x={1240} y={930} at="see" s={31} c={C.red}>plainly silly, and you can see it</Pane> : S.on('two') ? <Pane x={1060} y={930} at="two" s={31} c={C.green}>different formulas, different words</Pane> : null}
    <Illus x={1200} y={56} />
  </>;
};

// ================================================================ S0305 What "while" means
const Photo: React.FC<{x: number; y: number; s?: number; rot?: number; p?: number; o?: number; cap?: string; mark?: 'tick' | 'q' | null; mp?: number; children?: React.ReactNode}> = ({x, y, s = 1, rot = 0, p = 1, o = 1, cap, mark, mp = 1, children}) => o <= 0 ? null : <g transform={`translate(${x},${y}) rotate(${rot}) scale(${s})`} opacity={o}><rect x={-150} y={-160} width={300} height={350} rx={6} fill="#000" opacity={0.35} transform="translate(8,12)" /><rect x={-150} y={-160} width={300} height={350} rx={6} fill="#f6f2e8" /><rect x={-128} y={-138} width={256} height={240} fill="#39424e" />{children}<rect x={-128} y={-138} width={256} height={240} fill="#cfd6cf" opacity={(1 - p) * 0.95} />{cap ? <text x={mark ? -30 : 0} y={155} textAnchor="middle" fontFamily={FONT} fontWeight={700} fontSize={32} fill={M.ink}>{cap}</text> : null}{mark === 'tick' ? <Tick x={100} y={146} s={46} c="#2f9a63" p={mp} /> : mark === 'q' ? <text x={104} y={160} textAnchor="middle" fontFamily={FONT} fontWeight={800} fontSize={50} fill="#c0503f" opacity={mp}>?</text> : null}</g>;
export const S0305: React.FC = () => {
  const S = useS();
  const pop = (k: string, d = 0) => { const t = since(S, k, d); return S.on(k, d) ? {e: clamp01(t / 18), dev: clamp01((t - 14) / 30), fl: t < 6 ? 1 - t / 6 : 0} : {e: 0, dev: 0, fl: 0}; };
  const a = pop('one', 2), b = pop('no', 2), pr = [0, 1, 2].map(i => pop('pair', 8 + i * 22));
  const flash = Math.max(a.fl, b.fl, ...pr.map(p => p.fl)), away = io(S, 'ct', 26), away2 = io(S, 'pair', 20, -6);
  const cam: P2 = [330, 720];
  const pairs: [string, number, number][] = [['increment', 7, 7], ['decrement', 7, 6], ['reset', 7, 0]];
  return <>
    <H>What “while” means</H><Strip on={2} />
    <Svg>
      <g opacity={1 - away}><Tin x={940} y={860} s={1.15} lid={0} coins={0} /><Tab x={940} y={920} t="closed" s={30} /></g>
      <g opacity={away * (1 - away2)}><Clicker x={940} y={700} s={1.15} n={7} label="limit 5" /></g>
      <g opacity={away2}><Clicker x={330} y={460} s={0.62} n={7} label="limit 5" /></g>
      {/* the instant camera */}
      <g transform={`translate(${cam[0]},${cam[1]})`}><ellipse cx={0} cy={186} rx={210} ry={18} fill="#000" opacity={0.4} /><path d="M -190 -100 Q -186 -130 -150 -134 L -70 -134 L -50 -164 H 60 L 80 -134 H 150 Q 188 -130 190 -100 L 198 150 Q 198 180 168 180 H -168 Q -198 180 -198 150 Z" fill="#e6dfcd" stroke="#5f584a" strokeWidth={6} /><path d="M -197 70 H 197" stroke="#5f584a" strokeWidth={5} /><rect x={-150} y={104} width={300} height={22} rx={8} fill="#2b2a28" />{['#d9574a', '#e9a23b', '#5aa469', '#4b86b4'].map((c, i) => <rect key={c} x={-190 + i * 13} y={-96} width={13} height={163} fill={c} />)}<circle cx={10} cy={-26} r={78} fill="#2b2f37" stroke="#14161a" strokeWidth={6} /><circle cx={10} cy={-26} r={46} fill="#16324a" stroke="#536273" strokeWidth={6} /><circle cx={-6} cy={-42} r={13} fill="#a8cbe2" opacity={0.8} /><rect x={108} y={-110} width={66} height={42} rx={7} fill={flash > 0 ? '#fff' : '#cfd8de'} stroke="#5f584a" strokeWidth={4} /></g>
      {a.e > 0 && away < 1 ? <Photo x={lerp(330, 1500, a.e)} y={lerp(880, 620, a.e)} s={lerp(0.5, 1.25, a.e)} rot={lerp(0, 4, a.e)} p={a.dev} o={1 - away} cap="closed: empty" mark="tick" mp={ez(S, 'one', 12, 46)}><g transform="translate(0,66) scale(0.62)"><Tin x={0} y={30} lid={0} coins={0} /></g></Photo> : null}
      {b.e > 0 && away2 < 1 ? <Photo x={lerp(330, 1500, b.e)} y={lerp(880, 620, b.e)} s={lerp(0.5, 1.25, b.e)} rot={lerp(0, -3, b.e)} p={b.dev} o={1 - away2} cap="count 7" mark="q" mp={lin(S, 'no', 12, 44)}><g transform="translate(-4,-10) scale(0.72)"><Clicker x={0} y={0} n={7} label="limit 5" /></g></Photo> : null}
      {pairs.map(([n, u, w], i) => { const q = pr[i], x0 = 800 + i * 400, y0 = 560; return q.e > 0 ? <g key={n}>
        {[u, w].map((v, k) => <Photo key={k} x={lerp(330, x0 + (k ? 84 : -84), q.e)} y={lerp(880, y0 + (k ? 60 : -10), q.e)} s={lerp(0.3, 0.6, q.e)} rot={k ? 5 : -5} p={q.dev} cap={k ? 'after' : 'before'}><g transform="translate(-4,-10) scale(0.72)"><Clicker x={0} y={0} n={v} /></g></Photo>)}
        <Tab x={x0} y={y0 + 226} t={n} mono s={28} o={q.dev} /></g> : null; })}
      {flash > 0 ? <rect width={1920} height={1080} fill="#fff" opacity={flash * 0.35} /> : null}
    </Svg>
    {S.on('ct') && !S.on('pair') ? <Pane x={700} y={250} w={1120} at="ct" s={34}>WHILE the count is above the limit, it SHALL not increase.</Pane> : S.on('ct') ? null : <Pane x={700} y={250} w={1120} at="cl" s={34}>WHILE the account is closed, it SHALL hold no money.</Pane>}
    <Pane x={700} y={250} w={1120} at="both" s={33}><b style={{color: '#8fc7e8'}}>one state</b>: WHILE closed, hold no money</Pane>
    <Pane x={700} y={338} w={1120} at="both" d={10} s={33}><b style={{color: M.ropeHi}}>before and after</b>: WHILE above the limit, don't increase</Pane>
    <Pane x={700} y={900} w={1120} at="rec" s={33} c={M.brass}>the choice, with its reason, is reviewed</Pane>
    <Illus x={1080} y={56} t={S.on('ct') ? 'illustration · for example' : 'illustration'} />
  </>;
};
