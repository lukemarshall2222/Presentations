// Chapter 1 (second half): the pause on obsolete or detached, the tools on the tree, menus and keys, preferences.
import React from 'react';
import {C, FONT, MONO, In, T, H, Svg, Ring, rgba, useS} from '../kit';
import {thermalVision} from '@remotion/effects/thermal-vision';
import {Fx, Illus, Code, GoalChip, W, Lb, Detached, Obsolete, lerp, clamp01, mix, useType, MiniRings, Panel} from './_shared';

// ---------------------------------------------------------------- S0105 / S0106 the three events
const EV = [
  {n: '1', t: 'a typo breaks parsing, then is fixed'},
  {n: '2', t: 'lemma L is deleted'},
  {n: '3', t: "goal G's formula is edited"},
];
const evX = (i: number) => 100 + i * 590;
const EvArt: React.FC<{i: number}> = ({i}) => (
  <div style={{fontFamily: MONO, fontSize: 27, lineHeight: 1.5, color: C.text, height: 88, whiteSpace: 'pre'}}>
    {i === 0 ? <><div><span style={{color: W.invalid, textDecoration: 'underline wavy', textUnderlineOffset: 6}}>gaol</span> A : x = x</div><div><span style={{color: W.kw}}>goal</span> A : x = x</div></> : null}
    {i === 1 ? <div style={{color: C.dim, textDecoration: `line-through ${W.invalid} 4px`}}>lemma L : x + 0 = x</div> : null}
    {i === 2 ? <><div style={{color: C.dim}}>goal G : x * 1 = x</div><div><span style={{color: W.kw}}>goal</span> G : <span style={{color: W.unknown, fontWeight: 700}}>1 * x</span> = x</div></> : null}
  </div>
);
const EvCard: React.FC<{i: number; chip?: React.ReactNode}> = ({i, chip}) => (
  <div style={{width: 540, height: 370, boxSizing: 'border-box', borderRadius: 22, background: '#151c36', border: `2px solid ${C.line}`, padding: '24px 28px', color: C.text, fontFamily: FONT}}>
    <div style={{display: 'flex', gap: 16, height: 92}}>
      <span style={{fontFamily: MONO, fontSize: 40, fontWeight: 700, color: C.gold, lineHeight: 1}}>{EV[i].n}</span>
      <span style={{fontSize: 34, fontWeight: 700, lineHeight: 1.2}}>{EV[i].t}</span>
    </div>
    <EvArt i={i} />
    <div style={{marginTop: 34, height: 62, display: 'flex', alignItems: 'center'}}>
      {chip ?? <div style={{width: 300, height: 52, boxSizing: 'border-box', borderRadius: 28, border: `3px dashed ${C.dim}`}} />}
    </div>
  </div>
);
export const S0105: React.FC = () => (
  <>
    <H color={C.amber} sub="three events, one after another">Obsolete, or detached?</H>
    <MiniRings />
    <Illus x={100} y={268} />
    {['c1', 'c2', 'c3'].map((k, i) => <In key={k} at={k} x={evX(i)} y={325}><EvCard i={i} /></In>)}
    <Lb at="q" x={100} y={775} s={40} c={C.text} wt={700}>What happens to the proof attempts?</Lb>
    <In at="q" d={8} x={100} y={850} from="fade">
      <div style={{display: 'flex', gap: 20, alignItems: 'center', color: C.text}}><Obsolete name="" size={28} /><span style={{fontFamily: FONT, fontSize: 30, color: C.dim}}>or</span><Detached name="" size={28} /></div>
    </In>
    <Ring x={1640} y={830} r={72} />
  </>
);

const HYP = ['x >= 0', 'y = x + 1', 'n > y', 'a[0] = 0', 'm <= n', 'k = 2 * m', 'b = true', 'z <> x'];
const KEEP1 = [0, 1, 2, 4], KEEP2 = [1, 2];
export const S0106: React.FC = () => {
  const S = useS();
  const up = S.ease('menu', 22);
  const chips = [
    S.on('re', 6) ? <GoalChip name="Alt-Ergo" status="proved" size={28} /> : S.on('a1', 10) ? <Detached name="Alt-Ergo" size={28} /> : undefined,
    S.on('a2', 6) ? <Detached name="Alt-Ergo" size={28} /> : undefined,
    S.on('a3', 6) ? <Obsolete name="Z3" size={28} /> : undefined,
  ];
  const items: {k: string; t: string; cap: string; key?: string}[] = [
    {k: 'rv', t: 'Replay valid obsolete proofs', cap: 'only those that were Valid'},
    {k: 'ra', t: 'Replay all obsolete proofs', cap: 'whatever the old result'},
    {k: 'mo', t: 'Mark obsolete', key: 'O', cap: 'then everything must be replayed'},
    {k: 'bis', t: 'Bisect', cap: 'valid proofs only · shrinks the context'},
  ];
  const last = items.reduce((a, it, i) => (S.on(it.k) ? i : a), -1);
  const keep = S.on('hyp', 26) ? KEEP2 : S.on('hyp', 4) ? KEEP1 : HYP.map((_, i) => i);
  return (
    <>
      <H color={W.proved}>{up > 0.5 ? 'The tools on the tree' : 'Obsolete, or detached: the answer'}</H>
      <MiniRings />
      {up < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - up, transform: `translateY(${-up * 200}px)`, color: C.text}}>
          {EV.map((_, i) => <div key={i} style={{position: 'absolute', left: evX(i), top: 325}}><EvCard i={i} chip={chips[i]} /></div>)}
          <Lb at="re" d={10} x={evX(0) + 28} y={715} s={28} c={W.proved} wt={600}>detached, then reattached when it parses</Lb>
          <Lb at="a2" d={14} x={evX(1) + 28} y={715} s={28} c={W.timeout} wt={600}>detached until you remove them</Lb>
          <Lb at="a3" d={14} x={evX(2) + 28} y={715} s={28} c={W.unknown} wt={600}>obsolete: replay to renew</Lb>
        </div>
      ) : null}
      <Illus x={100} y={up > 0.5 ? 222 : 268} t={up > 0.5 ? 'schematic' : 'illustration'} />
      {/* the row and its right-click menu */}
      <In at="menu" d={8} x={100} y={290} from="left">
        <div style={{width: 900, boxSizing: 'border-box', display: 'flex', alignItems: 'center', gap: 18, background: '#1b2444', border: `2px solid ${C.line}`, borderRadius: 12, padding: '12px 22px', color: C.text}}>
          <span style={{fontFamily: MONO, fontSize: 32, fontWeight: 700}}>goal G</span><Obsolete name="Z3" size={28} />
        </div>
      </In>
      {S.on('menu', 14) ? (
        <Svg><polygon points="370,372 370,412 381,402 388,418 396,414 389,399 403,398" fill={C.text} stroke={C.bg} strokeWidth={2} opacity={S.lin('menu', 8, 14)} /></Svg>
      ) : null}
      {items.map((it, i) => {
        const p = S.sp(it.k, 0, {damping: 13});
        if (!S.on(it.k)) return null;
        const lit = i === last;
        return (
          <div key={it.k} style={{position: 'absolute', left: 160, top: 424 + i * 118, width: 840, height: 108, boxSizing: 'border-box', transformOrigin: '0% 100%', transform: `rotate(${(1 - p) * -38}deg)`, opacity: Math.min(1, p * 2),
            background: lit ? '#22305c' : '#141b33', border: `3px solid ${lit ? C.gold : C.line}`, borderRadius: 14, padding: '12px 24px', color: C.text, fontFamily: FONT}}>
            <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 34, fontWeight: 700}}><span>{it.t}</span>
              {it.key ? <span style={{fontFamily: MONO, fontSize: 28, border: `2px solid ${C.slate}`, borderRadius: 8, padding: '0 14px'}}>{it.key}</span> : null}</div>
            <div style={{fontSize: 27, color: C.dim, marginTop: 2}}>{it.cap}</div>
          </div>
        );
      })}
      {/* bisect: a context that halves twice */}
      <In at="bis" d={20} x={1120} y={290} from="right">
        <Panel title={<span>context of a valid proof</span>} w={640}>
          <div style={{padding: '16px 24px 20px'}}>
            {HYP.map((h, i) => {
              const k = keep.includes(i);
              return <div key={h} style={{display: 'flex', gap: 20, fontFamily: MONO, fontSize: 30, lineHeight: 1.62, color: k ? C.text : C.dim, opacity: k ? 1 : 0.28, textDecoration: k ? undefined : 'line-through'}}>
                <span style={{color: S.on('hyp', 26) && k ? W.proved : C.dim, width: 60}}>H{i + 1}</span><span style={{fontWeight: S.on('hyp', 26) && k ? 700 : 500}}>{h}</span></div>;
            })}
          </div>
        </Panel>
      </In>
      <Lb at="bis" d={26} x={1120} y={790} s={30} c={C.slate} wt={600}>hypotheses: <M2 n={keep.length} /> {keep.length === 2 ? '(the ones it used)' : ''}</Lb>
    </>
  );
};
const M2: React.FC<{n: number}> = ({n}) => <span style={{fontFamily: MONO, fontWeight: 700, color: n === 2 ? W.proved : C.gold}}>{n}</span>;

// ---------------------------------------------------------------- S0107 Menus, the command field and the keys
type Item = {t: string; on?: string[]};
const MENUS: {name: string; items: Item[]}[][] = [
  [{name: 'File', items: ['Add File to session', 'Preferences', 'Save session', 'Save files', 'Save session and files', 'Save all and Refresh session', 'Quit'].map(t => ({t}))}],
  [{name: 'Tools', items: [{t: 'Strategies', on: ['ctx']}, {t: 'Provers', on: ['ctx']}, {t: 'Transformations'}, {t: 'Edit', on: ['ctx', 'edit']}, {t: 'Replay valid obsolete proofs'}, {t: 'Replay all obsolete proofs'}, {t: 'Clean node', on: ['ctx']}, {t: 'Remove node', on: ['ctx']}]}],
  [{name: ' ', items: [{t: 'Mark obsolete'}, {t: 'Interrupt', on: ['ctx']}, {t: 'Bisect'}, {t: 'Focus', on: ['focus']}, {t: 'Unfocus', on: ['focus']}, {t: 'Copy'}, {t: 'Paste'}]}],
  [{name: 'View', items: [{t: 'Enlarge font'}, {t: 'Reduce font'}, {t: 'Collapse proved goals'}, {t: 'Expand all'}, {t: 'Collapse under node'}, {t: 'Expand below node'}, {t: 'Expand all below node'}, {t: 'Go to parent node'}, {t: 'Go to first child'}, {t: 'Select next unproven goal', on: ['next']}]}],
];
const COLW = [410, 400, 290, 380];
const KEYS: [string, string][] = [
  ['e', 'edit'], ['r', 'replay'], ['c', 'clean'], ['Delete', 'remove'], ['o', 'mark obsolete'], ['Return', 'go to the command field'],
  ['Ctrl-down', 'next unproven goal'], ['Ctrl-up', 'parent node'], ['!', 'collapse proved goals'], ['− / +', 'collapse / expand node'],
  ['Ctrl-c / Ctrl-v', 'copy / paste'], ['Ctrl-s', 'save session and files'], ['Ctrl-r', 'save all and refresh'], ['Ctrl-plus / minus', 'font size'], ['Ctrl-q', 'quit'],
];
const KB: {t: string; w: number; h?: 'hot' | 'warm'}[][] = [
  [{t: '`', w: 1}, {t: '1 !', w: 1, h: 'warm'}, ...'234567890-='.split('').map(t => ({t, w: 1})), {t: 'Delete', w: 2, h: 'hot'}],
  [{t: 'Tab', w: 1.5}, ...'QWERTYUIOP[]'.split('').map(t => ({t, w: 1, h: (t === 'E' || t === 'R' || t === 'O' ? 'hot' : undefined) as any})), {t: '\\', w: 1.5}],
  [{t: 'Caps', w: 1.8}, ..."ASDFGHJKL;'".split('').map(t => ({t, w: 1})), {t: 'Return', w: 2.2, h: 'hot'}],
  [{t: 'Shift', w: 2.4}, ...'ZXCVBNM,./'.split('').map(t => ({t, w: 1, h: (t === 'C' ? 'hot' : undefined) as any})), {t: 'Shift', w: 2.6}],
  [{t: 'Ctrl', w: 1.6, h: 'warm'}, {t: 'Alt', w: 1.4}, {t: '', w: 7}, {t: 'Alt', w: 1.4}, {t: '↑', w: 1.2}, {t: '↓', w: 1.2, h: 'warm'}, {t: '→', w: 1.2}],
];
export const S0107: React.FC = () => {
  const S = useS();
  const type = useType();
  const unroll = S.ease('tour', 40, 8);
  const gone = S.lin('keys', 10);
  const litOf = (it: Item) => {
    // the most recent cue that has fired decides what is lit
    const order = ['ctx', 'edit', 'focus', 'next', 'field'];
    const cur = [...order].reverse().find(k => S.on(k));
    return !!cur && !!it.on?.includes(cur);
  };
  const help = type('help', 'help', 12);
  const ae = type('alt-ergo 20', 'plim', 14);
  const heat = S.ease('keys', 30, 12);
  const gray = (v: number) => { const g = Math.round(v * 255); return `rgb(${g},${g},${g})`; };
  const U = 65;
  return (
    <>
      <H color={W.proved}>{gone > 0.5 ? 'The keys you will use most' : 'Menus and the command field'}</H>
      <MiniRings />
      {gone < 1 ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, opacity: 1 - gone, color: C.text}}>
          <Illus x={1380} y={150} t="schematic" />
          <div style={{position: 'absolute', left: 100, top: 235, width: 1580, height: 10 + 500 * unroll, overflow: 'hidden', borderRadius: 14, background: '#141b33', border: `2px solid ${C.line}`, boxSizing: 'border-box'}}>
            <div style={{display: 'flex', padding: '12px 22px', gap: 18}}>
              {MENUS.map((col, ci) => (
                <div key={ci} style={{width: COLW[ci]}}>
                  {col.map(m => (
                    <div key={m.name}>
                      <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.gold, height: 42}}>{m.name}</div>
                      {m.items.map(it => {
                        const l = litOf(it);
                        return <div key={it.t} style={{fontFamily: FONT, fontSize: 26, lineHeight: '38px', height: 38, marginBottom: 5, padding: '0 8px', marginLeft: -8, borderRadius: 8, whiteSpace: 'nowrap',
                          color: l ? C.bg : C.text, background: l ? W.proved : undefined, fontWeight: l ? 700 : 500}}>{it.t}</div>;
                      })}
                    </div>
                  ))}
                  {ci === 0 ? <div style={{marginTop: 8}}>
                    <span style={{fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.gold}}>Help</span>
                    <span style={{fontFamily: FONT, fontSize: 26, fontWeight: 500, color: C.text, marginLeft: 20}}>Legend · About</span>
                  </div> : null}
                </div>
              ))}
            </div>
          </div>
          <In at="edit" out="focus" x={100} y={775} from="up">
            <div style={{display: 'flex', gap: 30, fontFamily: FONT, fontSize: 30, color: C.text}}>
              <div style={{width: 720, padding: '16px 24px', borderRadius: 14, background: '#1b2444', border: `2px solid ${C.line}`}}><b style={{color: C.gold}}>Edit</b>, automatic prover:<br />the exact file sent to it</div>
              <div style={{width: 720, padding: '16px 24px', borderRadius: 14, background: '#1b2444', border: `2px solid ${C.line}`}}><b style={{color: C.gold}}>Edit</b>, interactive prover:<br />its proof script, kept even if the goal changes</div>
            </div>
          </In>
          <Lb at="focus" out="field" x={100} y={780} s={32} c={C.text} wt={600}><b style={{color: W.proved}}>Focus</b>: show only one node's subtree</Lb>
          <Lb at="next" out="field" x={100} y={840} s={32} c={C.text} wt={600}><b style={{color: W.proved}}>Select next unproven goal</b>: <span style={{fontFamily: MONO}}>Ctrl-down</span></Lb>
          {/* the text field between the two panes */}
          <In at="field" x={100} y={760} from="up">
            <div style={{width: 1000, color: C.text, fontFamily: FONT, fontSize: 26}}>
              <div style={{height: 58, background: '#10172c', border: `2px solid ${C.line}`, borderRadius: '12px 12px 0 0', padding: '10px 20px', boxSizing: 'border-box', color: C.dim}}>source and task</div>
              <div style={{height: 72, background: '#1c274b', border: `3px solid ${C.gold}`, padding: '0 20px', boxSizing: 'border-box', display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 36, fontWeight: 700, color: C.text}}>
                {S.on('plim') ? ae : help}<span style={{display: 'inline-block', width: 4, height: 40, background: C.gold, marginLeft: 4}} />
              </div>
              <div style={{height: 58, background: '#10172c', border: `2px solid ${C.line}`, borderRadius: '0 0 12px 12px', padding: '10px 20px', boxSizing: 'border-box', color: C.dim}}>messages</div>
            </div>
          </In>
          <Lb at="help" d={10} x={1140} y={770} s={28} c={C.text} wt={600}>every menu command,</Lb>
          <Lb at="help" d={60} x={1140} y={812} s={28} c={C.text} wt={600}>and transformations with arguments</Lb>
          <Lb at="plim" d={14} x={1140} y={874} s={28} c={C.gold} wt={600}>a prover, then its time limit in seconds</Lb>
        </div>
      ) : null}
      {S.on('keys', 8) ? (
        <>
          <div style={{position: 'absolute', left: 100, top: 235, opacity: S.lin('keys', 12, 8), color: C.text}}>
            {KEYS.map(([k, t], i) => (
              <div key={k} style={{display: 'flex', height: 48, alignItems: 'center', fontFamily: FONT, fontSize: 27, color: i < 6 ? C.text : C.slate, fontWeight: i < 6 ? 700 : 500}}>
                <span style={{width: 290, fontFamily: MONO, fontSize: 25, color: i < 6 ? C.amber : C.dim}}>{k}</span>{t}</div>
            ))}
          </div>
          <Illus x={830} y={290} t="schematic" />
          <Fx x={830} y={350} w={15 * U + 14} h={5 * U + 14} effects={[thermalVision({amount: heat})]} style={{opacity: S.lin('keys', 10, 8)}}>
            <div style={{position: 'absolute', inset: 0, background: gray(0.03), borderRadius: 16}} />
            {KB.map((row, r) => {
              let x = 7;
              return row.map((k, i) => {
                const left = x; x += k.w * U;
                const v = lerp(0.16, k.h === 'hot' ? 0.84 : k.h === 'warm' ? 0.56 : 0.1, heat);
                return <div key={r + '-' + i} style={{position: 'absolute', left: left + 3, top: 7 + r * U + 3, width: k.w * U - 6, height: U - 6, borderRadius: 10, background: gray(v), display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: FONT, fontWeight: 700, fontSize: 24, color: gray(v > 0.4 ? 0.02 : lerp(0.75, k.h ? 0.02 : 0.32, heat))}}>{k.t}</div>;
              });
            })}
          </Fx>
          <Lb at="keys" d={30} x={830} y={740} s={28} c={C.amber} wt={600}>hot: one keystroke on a tree row</Lb>
        </>
      ) : null}
    </>
  );
};

// ---------------------------------------------------------------- S0108 Preferences that stick
const VALS = ['time limit  5 s', 'memory limit  1000 MB', 'provers in parallel  4', 'allow editing the source  ✓', 'save session on exit (default) / never / ask'];
const TABS: [string, string, number][] = [['General', 'gen', 250], ['Appearance', 'app', 300], ['Editors', 'ed', 250], ['Provers', 'prov', 250], ['Uninstalled provers policies', 'pol', 510]];
const TOG = ['full task context', 'attributes', 'coercions', 'source locations', 'time and memory limits per proof'];
export const S0108: React.FC = () => {
  const S = useS();
  const active = TABS.reduce((a, t, i) => (S.on(t[1]) ? i : a), -1);
  const clear = S.ease('close', 26, 14);
  const fire = S.ease('save', 40, 6);
  const hot = S.on('save') ? 1 - S.lin('save', 40, 34) : 0;
  const full = S.ease('full', 20);
  const rows = S.ease('pol', 24, 60);
  const chip = S.ease('forget', 22, 10);
  const TX = 980, TY = 330, TW = 800;
  return (
    <>
      <H color={W.proved}>Preferences that stick</H>
      <MiniRings />
      <Illus x={1150} y={150} t="schematic · sample values" />
      <In at="dlg" x={100} y={236} from="fade">
        <div style={{display: 'flex', gap: 10}}>
          {TABS.map(([t, k, w], i) => (
            <div key={k} style={{width: w, height: 60, boxSizing: 'border-box', borderRadius: '12px 12px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700,
              background: i === active ? '#2a3868' : '#141b33', color: i === active ? C.text : C.dim, border: `2px solid ${i === active ? W.proved : C.line}`}}>{t}</div>
          ))}
        </div>
      </In>
      {/* the fogged window */}
      <In at="gen" out="app" x={100} y={TY} from="fade">
        <div style={{position: 'relative', width: 820, height: 440, borderRadius: 10, overflow: 'hidden', border: '12px solid #46527c', boxSizing: 'border-box', background: 'linear-gradient(#0b1430 0%, #17244a 65%, #0c1226 66%)', color: C.text}}>
          {[[90, 60], [260, 120], [520, 50], [690, 150], [400, 190]].map(([x, y], i) => <div key={i} style={{position: 'absolute', left: x, top: y, width: 7, height: 7, borderRadius: 4, background: '#f4e7b4'}} />)}
          <div style={{position: 'absolute', inset: 0, opacity: 1 - clear, background: 'linear-gradient(170deg, #aebbd6, #c3cde2 45%, #9fadca)'}} />
          <div style={{position: 'absolute', left: 36, top: 34, opacity: 1 - clear}}>
            {VALS.map((v, i) => <div key={v} style={{fontFamily: FONT, fontStyle: 'italic', fontWeight: 700, fontSize: 33, lineHeight: '70px', color: '#16213f', textShadow: '0 0 5px rgba(22,33,63,0.55)', whiteSpace: 'pre',
              clipPath: `inset(0 ${100 - 100 * S.lin('gen', 26, 12 + i * 72)}% 0 0)`}}>{v}</div>)}
          </div>
        </div>
      </In>
      <In at="close" out="app" x={100} y={795} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 20, color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, border: `3px solid ${C.slate}`, borderRadius: 12, padding: '10px 26px'}}>Close</div>
          <div style={{fontFamily: FONT, fontSize: 30, color: C.slate}}>this run only: gone when you quit</div>
        </div>
      </In>
      {/* the fired tile */}
      {S.on('save') ? (
        <div style={{position: 'absolute', left: TX, top: TY, width: TW, height: 590, opacity: S.lin('save', 12), borderRadius: 14, boxSizing: 'border-box', color: '#1c3a6e', overflow: 'hidden',
          background: mix('#f4efe2', '#e2703a', hot * 0.9), border: `10px solid ${mix('#d9cfb8', '#b84f22', hot)}`, boxShadow: hot > 0 ? `0 0 ${80 * hot}px ${rgba('#ff8a3d', 0.7 * hot)}` : '0 18px 40px rgba(0,0,0,0.45)'}}>
          <div style={{position: 'absolute', left: -120, top: -200, width: 420, height: 900, background: 'linear-gradient(90deg, rgba(255,255,255,0.5), rgba(255,255,255,0))', transform: 'rotate(24deg)'}} />
          <div style={{position: 'absolute', left: 28, top: 14, right: 28, fontFamily: MONO, fontSize: 32, fontWeight: 700, color: '#1c3a6e', borderBottom: '3px solid #1c3a6e', paddingBottom: 6}}>why3.conf</div>
          <div style={{position: 'absolute', left: 28, top: 76}}>
            {VALS.map(v => <div key={v} style={{fontFamily: FONT, fontWeight: 700, fontSize: 28, lineHeight: '42px', color: '#1c3a6e', whiteSpace: 'pre', opacity: fire}}>{v}</div>)}
          </div>
          {rows > 0 ? (
            <div style={{position: 'absolute', left: 28, top: 306, width: 724, opacity: rows}}>
              <div style={{borderTop: '3px dashed #1c3a6e', paddingTop: 10, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#1c3a6e'}}>Alt-Ergo 2.1.0 → upgrade</div>
              <div style={{fontFamily: FONT, fontSize: 24, fontWeight: 600, color: '#3d5688', lineHeight: 1.25, marginTop: 4}}>interactive provers: copy duplicates edited scripts · upgrade reuses them</div>
            </div>
          ) : null}
          {chip > 0 ? <div style={{position: 'absolute', left: 14, top: 458, width: 560, height: 76, background: '#b98a5e', clipPath: 'polygon(0% 12%, 30% 0%, 72% 8%, 100% 0%, 97% 60%, 100% 94%, 60% 100%, 22% 92%, 2% 100%)'}} /> : null}
        </div>
      ) : null}
      {rows > 0 && chip < 1 ? (
        <div style={{position: 'absolute', left: TX + 10 + 14, top: TY + 10 + 458 + chip * chip * 260, width: 560, height: 76, opacity: rows * (1 - clamp01(chip * 1.6 - 0.6)), transform: `rotate(${chip * 16}deg)`, boxSizing: 'border-box', padding: '16px 14px',
          background: '#f4efe2', clipPath: 'polygon(0% 12%, 30% 0%, 72% 8%, 100% 0%, 97% 60%, 100% 94%, 60% 100%, 22% 92%, 2% 100%)', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#1c3a6e'}}>CVC4 1.5 → keep</div>
      ) : null}
      <In at="save" out="app" d={6} x={100} y={875} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 20, color: C.text}}>
          <div style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, border: `3px solid ${W.proved}`, borderRadius: 12, padding: '10px 26px', color: W.proved}}>Save and Close</div>
          <div style={{fontFamily: FONT, fontSize: 30, color: C.slate}}>written to the configuration file</div>
        </div>
      </In>
      {/* appearance */}
      <In at="app" out="ed" x={100} y={TY} from="left">
        <div style={{width: 820, color: C.text}}>
          {TOG.map((t, i) => {
            const p = i === 0 ? full : 0;
            return <div key={t} style={{display: 'flex', alignItems: 'center', gap: 20, height: 50, fontFamily: FONT, fontSize: 29, fontWeight: i === 0 ? 700 : 500, color: i === 0 ? C.text : C.slate}}>
              <div style={{width: 64, height: 34, borderRadius: 18, background: p > 0.5 ? W.proved : C.line, position: 'relative'}}><div style={{position: 'absolute', top: 4, left: 4 + p * 30, width: 26, height: 26, borderRadius: 13, background: C.text}} /></div>{t}</div>;
          })}
          <div style={{fontFamily: FONT, fontSize: 25, fontStyle: 'italic', color: C.dim, height: 44, lineHeight: '44px'}}>+ an alternative icon set, if installed</div>
        </div>
      </In>
      <In at="app" d={10} out="ed" x={100} y={645} from="up">
        <Panel title="task" w={820}>
          <div style={{padding: '10px 22px', fontFamily: MONO, fontSize: 25, lineHeight: '34px', whiteSpace: 'pre', color: C.text}}>
            <div style={{height: 136 * full, overflow: 'hidden', color: C.slate}}>{'type int\naxiom Assoc : …\naxiom Comm : …\nuse int.EuclideanDivision …'}</div>
            <div>{'constant x : int\nH : x > 0\ngoal G : x + 1 > 1'}</div>
          </div>
        </Panel>
      </In>
      {/* editors */}
      <In at="ed" out="prov" x={100} y={TY + 20} from="left">
        <div style={{width: 820, boxSizing: 'border-box', borderRadius: 16, background: '#151c36', border: `2px solid ${C.line}`, padding: '26px 30px', color: C.text, fontFamily: FONT}}>
          <div style={{fontSize: 34, fontWeight: 700}}>Coq <span style={{color: C.dim, fontWeight: 500}}>(now Rocq)</span></div>
          <div style={{marginTop: 20, fontSize: 34, fontWeight: 700}}><span style={{color: C.dim}}>CoqIDE</span> <span style={{color: C.gold}}>→</span> <span style={{color: W.proved}}>Emacs + Proof General</span></div>
          <div style={{marginTop: 16, fontSize: 27, color: C.dim}}>a default editor, and one per interactive prover</div>
        </div>
      </In>
      {/* provers */}
      <In at="prov" out="pol" x={100} y={TY + 20} from="left">
        <div style={{width: 820, color: C.text, fontFamily: MONO, fontSize: 32}}>
          {['Alt-Ergo', 'CVC4', 'Z3'].map((p, i) => {
            const off = i === 1 && S.on('prov', 30);
            return <div key={p} style={{display: 'flex', alignItems: 'center', gap: 20, height: 64, color: off ? C.dim : C.text}}>
              <div style={{width: 34, height: 34, borderRadius: 8, border: `3px solid ${off ? C.dim : W.proved}`, background: off ? undefined : W.proved, color: C.bg, fontFamily: FONT, fontWeight: 800, fontSize: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box'}}>{off ? '' : '✓'}</div>
              <span>{p}</span>{off ? <span style={{fontFamily: FONT, fontSize: 27, color: C.dim}}>hidden from the menus</span> : null}</div>;
          })}
        </div>
      </In>
      {/* policies */}
      <In at="pol" x={100} y={TY + 20} from="left">
        <div style={{width: 820, color: C.text, fontFamily: FONT}}>
          <div style={{fontSize: 32, fontWeight: 700, marginBottom: 18}}>When a prover is upgraded:</div>
          <div style={{display: 'flex', gap: 14}}>{['keep', 'remove', 'upgrade', 'copy'].map((t, i) => <span key={t} style={{fontSize: 32, fontWeight: 700, color: C.gold, border: `2px solid ${C.gold}`, borderRadius: 12, padding: '8px 22px', opacity: S.lin('pol', 8, 28 + i * 14)}}>{t}</span>)}</div>
        </div>
      </In>
      <Lb at="pol" d={120} x={100} y={530} w={800} s={30} c={C.slate} wt={600}>remembered per prover · replay follows it too</Lb>
      <Lb at="forget" x={100} y={610} s={30} c={W.unknown} wt={700}>click a decision to forget it</Lb>
    </>
  );
};
