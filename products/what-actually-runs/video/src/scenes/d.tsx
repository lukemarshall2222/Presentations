// Chapter 3, across crates: 8-1 (two builds), 8-2 (which error? pause; the switch; core and std).
import React from 'react';
import {regionBlur} from '@remotion/effects/region-blur';
import {C, FONT, MONO, rgba, useS, In, T, Ring} from '../kit';
import {Fx, Illus} from '../fx';
import {Src, Title, Note, Pane, Txt, PL} from '../pat';
import {Err, Box, mix} from '../war';

const YOURS: PL[] = [{t: '#[erasure(dep::f)]'}, {t: 'fn f2(x: A) { /* ... */ }'}];
const DEP: PL[] = [{t: 'pub fn f(x: A) {'}, {t: '    let y = g(x);'}, {t: '    h(y)'}, {t: '}'}];

const Folder: React.FC<{x: number; y: number; name: string; files: number; o?: number; c?: string; fileO?: number}> = ({x, y, name, files, o = 1, c = C.gold, fileO = 1}) => (
  <div style={{position: 'absolute', left: x, top: y, width: 360, height: 150, opacity: o, color: C.text}}>
    <div style={{position: 'absolute', left: 0, top: 0, width: 120, height: 24, borderRadius: '8px 8px 0 0', background: rgba(c, 0.5)}} />
    <div style={{position: 'absolute', left: 0, top: 20, width: 360, height: 130, borderRadius: '0 12px 12px 12px', background: rgba(c, 0.16), border: `2.5px solid ${rgba(c, 0.8)}`}} />
    <div style={{position: 'absolute', left: 18, top: 34, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>{name}</div>
    {Array.from({length: files}, (_, i) => (
      <div key={i} style={{position: 'absolute', left: 22 + i * 62, top: 80, width: 48, height: 56, borderRadius: 6, background: '#e8e3d6', opacity: fileO, boxShadow: '0 4px 10px rgba(0,0,0,0.4)'}} />
    ))}
  </div>
);

// ---------------------------------------------------------------- 8-1 · two builds
export const S0301: React.FC = () => {
  const S = useS();
  const blur = 1 - S.lin('second', 20, 6);
  const scan = S.on('first') ? mix(110, 840, S.lin('first', 40, 6)) : 0;
  const scanO = S.on('first') ? 1 - S.lin('first', 10, 48) : 0;
  const drop = S.ease('second', 20, 26);
  return (
    <>
      <Title at="crates">Across crates: two builds</Title>
      {/* the two crates */}
      <In at="crates" x={100} y={190} from="up">
        <div style={{width: 760, height: 330, boxSizing: 'border-box', borderRadius: 20, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.06), color: C.text}}>
          <div style={{padding: '14px 22px', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.blue}}>your crate</div>
        </div>
      </In>
      <Src x={130} y={270} w={700} s={24} title="lib.rs" lines={YOURS} at="crates" d={6} />
      <Illus x={130} y={460} t="for example" at="crates" d={10} />
      <In at="crates" d={8} x={1060} y={190} from="up">
        <div style={{width: 760, height: 330, boxSizing: 'border-box', borderRadius: 20, border: `2.5px solid ${C.slate}`, background: rgba(C.slate, 0.06), color: C.text}}>
          <div style={{padding: '14px 22px', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: C.slate}}>a dependency</div>
        </div>
      </In>
      {S.on('crates', 8) ? (
        <Fx x={1080} y={250} w={720} h={250} effects={blur > 0.01 ? [regionBlur({topLeft: [0.02, 0.28], bottomRight: [0.98, 0.95], blurRadius: Math.round(16 * blur), feather: 10, roundness: 0.3})] : []}>
          <Src x={10} y={10} w={700} s={24} title="dep · f" lines={DEP} static_ />
        </Fx>
      ) : null}
      <In at="crates" d={30} x={1080} y={530} from="fade" out="second"><T s={24} w={700} c={C.dim}>its body: unreadable from your crate</T></In>
      {/* first build: the scan collects what is needed */}
      {scanO > 0 ? <div style={{position: 'absolute', left: scan, top: 200, width: 8, height: 310, borderRadius: 4, background: rgba(C.gold, 0.9), opacity: scanO, boxShadow: `0 0 18px ${rgba(C.gold, 0.7)}`}} /> : null}
      <In at="first" d={30} x={100} y={580} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 16, color: C.text}}>
          <T s={26} w={800} c={C.gold}>1 · needed:</T><Box c={C.gold} s={24} mono>dep::f</Box>
        </div>
      </In>
      {/* second build: the dependency saves the body */}
      <In at="second" x={1060} y={580} from="fade"><T s={26} w={800} c={C.gold}>2 · saved</T></In>
      <Folder x={1060} y={630} name="_creusot_erasure/" files={S.on('second', 26) ? 1 : 0} c={C.gold} o={S.on('second') ? S.lin('second', 10) : 0} />
      {S.on('second', 6) && drop < 1 ? <div style={{position: 'absolute', left: 1082, top: mix(380, 710, drop), width: 48, height: 56, borderRadius: 6, background: '#e8e3d6', boxShadow: '0 4px 10px rgba(0,0,0,0.4)', color: C.text}} /> : null}
      {/* clean build */}
      <Folder x={1460} y={630} name="target/creusot/" files={3} c={C.slate} o={S.on('clean') ? S.lin('clean', 10) : 0} fileO={1 - S.lin('clean', 16, 20)} />
      <In at="clean" d={36} x={1460} y={790} from="fade"><T s={22} w={700} c={C.dim}>emptied; the saved bodies stay</T></In>
      {/* the commands */}
      <Pane x={100} y={720} w={900} title="terminal" term at="cmds" s={22}>
        <Txt s={24} lines={[
          {t: '$ cargo creusot --only=coma', c: C.text},
          {t: '$ rm -r target/creusot # Force rebuilding from scratch', c: C.text},
          {t: '$ cargo creusot --erasure-check', c: C.gold, w: 700},
        ].map((l, i) => ({...l, at: i === 0 ? undefined : S.at('cmds', 18 * i)}))} />
      </Pane>
    </>
  );
};

// ---------------------------------------------------------------- 8-2 · which error?
const POS = ['no', 'warn', 'error'];
export const S0302: React.FC = () => {
  const S = useS();
  const lever = S.on('flag') ? mix(1, 2, S.ease('flag', 20, 10)) : 1;
  const isErr = S.on('flag', 24);
  return (
    <>
      <Title at="warn">One build, or two?</Title>
      <Err x={100} y={200} w={1080} s={24} warn={!isErr} lines={[isErr ? 'error: Missing body of #[erasure] target dep::f' : 'warning: Missing body of #[erasure] target dep::f']} at="warn" />
      <Illus x={100} y={300} t="for example" at="warn" d={10} />
      <In at="q" x={100} y={380} w={1000} from="fade" out="ans"><T s={36} w={700}>Fresh clone, one build. Is your code wrong?</T></In>
      <Ring x={1500} y={380} />
      <In at="ans" x={100} y={380} w={1300} from="up">
        <div style={{display: 'grid', gridTemplateColumns: '380px 60px 600px', rowGap: 18, alignItems: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>
          <div>one build</div><div style={{color: C.dim}}>→</div><div style={{color: C.amber}}>missing body</div>
          <div>rebuilt from scratch</div><div style={{color: C.dim}}>→</div><div><span style={{color: C.green}}>pass</span>, or the real mismatch</div>
        </div>
      </In>
      {/* the switch */}
      <In at="switch" x={100} y={620} from="up">
        <div style={{position: 'relative', width: 720, height: 200, color: C.text}}>
          <div style={{position: 'absolute', left: 40, top: 60, width: 600, height: 16, borderRadius: 8, background: C.line}} />
          {POS.map((p, i) => (
            <div key={p} style={{position: 'absolute', left: 40 + i * 300 - 60, top: 96, width: 120, textAlign: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: Math.round(lever) === i ? (i === 2 ? C.red : C.amber) : C.dim}}>{p}</div>
          ))}
          <div style={{position: 'absolute', left: 40 + lever * 300 - 22, top: 46, width: 44, height: 44, borderRadius: 22, background: lever > 1.5 ? C.red : C.amber, boxShadow: '0 6px 16px rgba(0,0,0,0.5)'}} />
          <div style={{position: 'absolute', left: 40, top: 152, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.text}}>--erasure-check{S.on('flag', 24) ? '  (bare: error)' : '  (default: warn)'}</div>
        </div>
      </In>
      {/* core and std */}
      <In at="std" x={1000} y={620} from="up">
        <div style={{display: 'flex', gap: 24, color: C.text}}>
          {['dep', 'core', 'std'].map((n, i) => (
            <div key={n} style={{width: 240, height: 140, boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${i ? C.blue : C.slate}`, background: rgba(i ? C.blue : C.slate, 0.08), display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, opacity: i ? 1 : 0.6}}>
              <div style={{fontFamily: MONO, fontSize: 32, fontWeight: 700, color: C.text}}>{n}</div>
              {i ? <Box c={C.gold} s={18} mono>-Zbuild-std</Box> : <div style={{fontFamily: FONT, fontSize: 20, color: C.dim}}>a dependency</div>}
            </div>
          ))}
        </div>
      </In>
      <In at="std" d={20} x={1264} y={790} from="fade"><T s={24} w={700} c={C.dim}>needs the <span style={{fontFamily: MONO, color: C.text}}>rust-src</span> component</T></In>
      <Note x={1000} y={840} at="std" d={26}>$ rustup component add rust-src --toolchain $MY_TOOLCHAIN</Note>
    </>
  );
};
