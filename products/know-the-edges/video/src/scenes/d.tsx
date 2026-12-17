// Chapters 4–5: 9-1 (a growing tree), 10-1 (out of balance), 11-1 (the card and the rail).
import React from 'react';
import {colorCorrection} from '@remotion/effects/color-correction';
import {C, FONT, MONO, rgba, useS, In, T} from '../kit';
import {Fx, Illus} from '../fx';
import {Title, Note} from '../pat';
import {Rail, R, G, File, Folder, Term, ProvedCard, VERSION_ERR, mix, clamp01} from '../kte';

const SUBS_8 = [{t: 'doc', c: G.sub}, {t: 'clean', c: G.sub}, {t: 'why3', c: G.sub}];
const RAIL_ALL = [R.only, R.erasure, R.pattern, R.pkg, R.i, R.replay, R.j, R.cargo];

// ---------------------------------------------------------------- 9-1 · a growing tree
const Toggle: React.FC<{on: number; label: string; note: string}> = ({on, label, note}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 16, color: C.text}}>
    <div style={{position: 'relative', width: 64, height: 34, borderRadius: 99, background: on > 0.5 ? rgba(C.green, 0.5) : C.panel2, border: `2px solid ${on > 0.5 ? C.green : C.line}`, flex: 'none'}}>
      <div style={{position: 'absolute', top: 3, left: mix(3, 33, on), width: 24, height: 24, borderRadius: 99, background: on > 0.5 ? C.green : C.dim}} />
    </div>
    <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: on > 0.5 ? C.text : C.dim, width: 170}}>{label}</div>
    <div style={{fontFamily: FONT, fontSize: 22, fontWeight: 600, color: C.dim}}>{note}</div>
  </div>
);
export const S0402: React.FC = () => {
  const S = useS();
  const f = (k: string, d: number) => (S.on(k, d) ? S.lin(k, 10, d) : 0);
  // the three flags go on one at a time (--main and --no-std can't be combined)
  const tMain = S.ease('flags', 10, 30) * (1 - S.ease('flags', 10, 80));
  const tTests = S.ease('flags', 10, 80) * (1 - S.ease('flags', 10, 130));
  const tNoStd = S.ease('flags', 10, 130);
  const verO = S.lin('repair', 14, 20);
  const LX = 120, RX = 640, TY = 250;
  return (
    <>
      <Title at="new">Starting a project</Title>
      {/* new: a new folder */}
      <In at="new" x={LX} y={TY - 60} from="fade"><T s={24} w={700} c={G.sub}><span style={{fontFamily: MONO}}>cargo creusot new demo</span></T></In>
      <In at="new" d={8} x={LX} y={TY} from="pop"><Folder x={0} y={0} name="demo/" s={28} /></In>
      <In at="new" d={20} x={LX + 46} y={TY + 56} from="fade"><File x={0} y={0} name="Cargo.toml" c={C.slate} s={25} /></In>
      <In at="new" d={28} x={LX + 46} y={TY + 106} from="fade">
        <File x={0} y={0} name="src/lib.rs" c={C.blue} s={25}>
          {tNoStd > 0.01 ? <span style={{marginLeft: 12, opacity: tNoStd, fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.teal, padding: '1px 8px', borderRadius: 6, border: `2px solid ${C.teal}`, whiteSpace: 'nowrap'}}>#![no_std]</span> : null}
        </File>
      </In>
      <In at="new" d={36} x={LX + 46} y={TY + 156} from="fade"><File x={0} y={0} name="why3find.json" c={C.gold} s={25} /></In>
      {tMain > 0.01 ? <File x={LX + 46} y={TY + 206} name="src/main.rs" c={C.blue} s={25} o={tMain} /> : null}
      {tTests > 0.01 ? <File x={LX + 46} y={TY + 206} name="tests/test.rs" c={C.blue} s={25} o={tTests} /> : null}
      {/* init: the folder you're in */}
      <In at="init" x={RX} y={TY - 60} from="fade"><T s={24} w={700} c={G.sub}><span style={{fontFamily: MONO}}>cargo creusot init</span></T></In>
      <In at="new" d={8} x={RX} y={TY} from="fade"><Folder x={0} y={0} name="./" s={28} o={S.on('init') ? 1 : 0.5} /></In>
      <In at="new" d={12} x={RX + 110} y={TY + 8} from="fade"><T s={22} w={600} c={C.dim}>(the folder you’re in)</T></In>
      <In at="init" d={10} x={RX + 46} y={TY + 56} from="fade"><File x={0} y={0} name="Cargo.toml" c={C.slate} s={25} /></In>
      <In at="init" d={18} x={RX + 46} y={TY + 106} from="fade"><File x={0} y={0} name="src/lib.rs" c={C.blue} s={25} /></In>
      <In at="init" d={26} x={RX + 46} y={TY + 156} from="fade"><File x={0} y={0} name="why3find.json" c={C.gold} s={25} /></In>
      {/* dev versions only: a local patch */}
      <In at="dev" x={RX + 46} y={TY + 206} from="fade">
        <File x={0} y={0} name=".cargo/config.toml" c={C.orange} s={25} dashed />
      </In>
      <In at="dev" d={10} x={RX + 46} y={TY + 256} w={560} from="fade">
        <div style={{fontFamily: MONO, fontSize: 20, fontWeight: 700, color: C.text, padding: '8px 14px', borderRadius: 10, border: `2px dashed ${rgba(C.orange, 0.7)}`, background: '#111318', whiteSpace: 'pre', display: 'inline-block'}}>
          <span style={{color: C.orange}}>[patch.crates-io]</span>{'\n'}creusot-std = {'{'} path = "…" {'}'}
        </div>
        <T s={21} w={700} c={C.orange} style={{marginTop: 6}}>development version only</T>
      </In>
      {/* the repair: an existing package's dependency, brought into step */}
      <In at="repair" x={1220} y={TY - 60} w={640} from="up">
        <T s={26} w={800} c={C.green}>init, again: the repair command</T>
        <div style={{marginTop: 14, fontFamily: MONO, fontSize: 24, fontWeight: 700, padding: '14px 18px', borderRadius: 12, background: '#111318', border: `2px solid ${C.line}`, color: C.text, whiteSpace: 'pre'}}>
          <div style={{fontSize: 18, color: C.dim, marginBottom: 6}}>an existing Cargo.toml</div>
          <span style={{color: '#d6a8e8'}}>[dependencies]</span>{'\n'}creusot-std = "
          <span style={{position: 'relative', display: 'inline-block'}}>
            <span style={{opacity: 1 - verO, color: C.orange}}>0.x.y</span>
            <span style={{position: 'absolute', left: 0, top: 0, opacity: verO, color: C.green}}>0.x.z</span>
          </span>"
        </div>
        <T s={22} w={600} c={C.dim} style={{marginTop: 10}}>+ why3find.json, if it’s missing</T>
      </In>
      <Illus x={1720} y={TY - 52} t="for example" at="repair" d={6} />
      {/* the three flags */}
      <div style={{position: 'absolute', left: 1220, top: 590, display: 'flex', flexDirection: 'column', gap: 18, opacity: f('flags', 0)}}>
        <Toggle on={tMain} label="--main" note="adds src/main.rs" />
        <Toggle on={tTests} label="--tests" note="adds tests/test.rs" />
        <Toggle on={tNoStd} label="--no-std" note="#![no_std] in lib.rs" />
      </div>
      <In at="flags" d={140} x={1220} y={800} w={640} from="fade"><T s={21} w={600} c={C.dim}><span style={{fontFamily: MONO}}>--main</span> and <span style={{fontFamily: MONO}}>--no-std</span> can’t be combined</T></In>
      <Rail items={RAIL_ALL} subs={[...SUBS_8, {t: 'new', c: G.sub, at: 'new', d: 2}, {t: 'init', c: G.sub, at: 'init', d: 2}]} />
    </>
  );
};

// ---------------------------------------------------------------- 10-1 · out of balance
const Badge: React.FC<{name: string; ver: React.ReactNode}> = ({name, ver}) => (
  <div style={{width: 440, height: 150, boxSizing: 'border-box', borderRadius: 20, background: `linear-gradient(180deg, ${rgba('#c8ccd4', 0.34)}, ${rgba('#c8ccd4', 0.16)})`, border: `3px solid #c8ccd4`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: C.text}}>
    <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>{name}</div>
    <div style={{fontFamily: MONO, fontSize: 44, fontWeight: 700, color: C.text, marginTop: 4}}>{ver}</div>
  </div>
);
export const S0403: React.FC = () => {
  const S = useS();
  const off = S.on('drift') ? S.ease('drift', 22) * (1 - S.ease('fix', 22, 6)) : 0;
  const back = S.on('drift') && !S.on('fix', 6);
  const lit = S.lin('fix', 10);
  const BY = 210;
  const stdBadge = <Badge name="creusot-std" ver={back ? '0.x.y' : '0.x.z'} />;
  const lines = VERSION_ERR('0.x.y', '0.x.z').map((t, i) => (i === 0 ? {t, c: C.red, w: 700} : i === 3 ? {t, c: lit > 0.5 ? C.gold : C.dim, w: lit > 0.5 ? 700 : undefined} : {t, c: C.text}));
  return (
    <>
      <Title at="badges">Versions must match</Title>
      <In at="badges" x={330} y={BY} from="up"><Badge name="creusot" ver="0.x.z" /></In>
      <In at="badges" d={6} x={0} y={0} from="up">
        {off > 0.01 ? (
          <Fx x={1110} y={BY} w={440} h={150} effects={[colorCorrection({temperature: 1 * off, tint: 0.3 * off, saturation: 1 + 1.5 * off, exposure: 0.25 * off})]}>
            {stdBadge}
          </Fx>
        ) : <div style={{position: 'absolute', left: 1110, top: BY}}>{stdBadge}</div>}
      </In>
      <In at="badges" d={10} x={800} y={BY + 50} w={300} from="fade">
        <T s={60} w={800} c={off > 0.3 ? C.red : C.green} center>{off > 0.3 ? '≠' : '='}</T>
      </In>
      <Illus x={330} y={BY + 166} t="for example" at="badges" d={10} />
      <Term x={330} y={460} w={1220} s={24} at="msg" title="cargo creusot" lines={lines} border={rgba(C.red, 0.7)} file="cargo-creusot/src/main.rs" />
      <In at="risk" x={330} y={720} from="up">
        <div style={{display: 'flex', alignItems: 'center', gap: 18, color: C.text}}>
          <div style={{fontFamily: MONO, fontSize: 26, fontWeight: 700, color: C.orange, padding: '6px 14px', borderRadius: 8, border: `2px solid ${C.orange}`, background: rgba(C.orange, 0.14)}}>--no-check-version</div>
          <T s={26} w={700} c={C.orange}>“use at your own risk!”</T>
        </div>
      </In>
      <Rail items={RAIL_ALL} subs={[...SUBS_8, {t: 'new', c: G.sub}, {t: 'init', c: G.sub, lit: 'fix'}, {t: 'version', c: G.sub, at: 'version', d: 2}]} />
    </>
  );
};

// ---------------------------------------------------------------- 11-1 · the card and the rail
const COVER = ['capacity overflow (easy with zero-sized types), and running out of memory', 'a different target', 'std’s vec! (import the stand-in)'];
const CMDS = [<>cargo creusot <span style={{color: C.gold}}>[patterns] [-p]</span> <span style={{color: C.blue}}>[--only]</span> <span style={{color: C.teal}}>[-i]</span></>, <>doc · clean · why3</>, <>new · init · version</>];
export const S0501: React.FC = () => {
  const S = useS();
  const titleO = S.lin('title', 16);
  return (
    <>
      <In at="recap" x={0} y={0} from="fade">
        <ProvedCard x={100} y={190} w={600} star={1} full={3} />
      </In>
      <In at="recap" d={4} x={780} y={180} from="fade"><T s={26} w={800} c={C.gold} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>What a proof doesn’t cover</T></In>
      {COVER.map((t, i) => (
        <In key={i} at="recap" d={10 + i * 40} x={780} y={228 + i * 52} w={1060} from="left"><T s={28} w={600}>· {t}</T></In>
      ))}
      <In at="cmds" x={780} y={420} from="fade"><T s={26} w={800} c={C.green} style={{letterSpacing: 1.5, textTransform: 'uppercase'}}>The commands</T></In>
      {CMDS.map((t, i) => (
        <In key={i} at="cmds" d={8 + i * 30} x={780} y={468 + i * 52} w={1060} from="left"><div style={{fontFamily: MONO, fontSize: 28, fontWeight: 700, color: C.text}}>{t}</div></In>
      ))}
      <In at="line" x={100} y={690} w={1720} from="up"><T s={34} w={700} center>Read the contract, know the edges, and let one command do the rest.</T></In>
      <Rail items={RAIL_ALL} subs={[...SUBS_8, {t: 'new', c: G.sub}, {t: 'init', c: G.sub}, {t: 'version', c: G.sub}]} />
      {S.on('title') ? (
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, background: rgba(C.bg, 0.75 * titleO)}}>
          <div style={{position: 'absolute', left: 460, top: 380, width: 1000, opacity: titleO, padding: '30px 44px', boxSizing: 'border-box', borderRadius: 24, background: rgba(C.bg, 0.95), border: `3px solid ${rgba(C.gold, 0.85)}`, color: C.text, textAlign: 'center'}}>
            <T s={84} w={800} lh={1.02} center>Know the Edges</T>
            <T s={30} w={600} c={C.dim} center style={{marginTop: 12}}>Limits and commands in Creusot</T>
          </div>
        </div>
      ) : null}
    </>
  );
};
