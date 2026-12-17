// Scenes for section 5: Outro (S5-1)
import React from 'react';
import {C, FONT, rgba, useS, H} from '../kit';
import {RustCard, paintRust} from '../rustkit';
import {Illus} from '../fx';
import {PROG} from './s2';
import {Clipboard, Crate, Folder, PaperTag, Counter, useP, MS} from '../motifs';

const DONE = [
  {t: 'a project, made by Cargo', at: '2.16s', thumb: 'tree'},
  {t: <>a mutable <span style={{fontFamily: MS, color: C.teal}}>String</span></>, at: '3.20s'},
  {t: <><span style={{fontFamily: MS, color: C.blue}}>read_line</span> through <span style={{fontFamily: MS, color: C.violet}}>&amp;mut</span></>, at: '6.32s'},
  {t: <>a <span style={{fontFamily: MS, color: C.teal}}>Result</span>, handled by <span style={{fontFamily: MS, color: C.blue}}>expect</span></>, at: '7.44s'},
  {t: <><span style={{fontFamily: MS}}>rand</span> in Cargo.toml</>, at: '13.12s', thumb: 'slip'},
  {t: 'pinned by Cargo.lock', at: '13.92s', thumb: 'note'},
];
const OPEN = [
  {t: 'a secret to hide', at: '18.56s'},
  {t: 'a way to compare', at: '20.16s'},
  {t: 'a reason to ask again', at: '22.32s'},
];
const JOBS = [{t: 'read', c: C.blue}, {t: 'pick', c: C.gold}, {t: 'compare', c: C.violet}, {t: 'repeat', c: C.green}];

export const F22: React.FC = () => {
  const {S, e} = useP();
  const LX = 800, LY = 240;
  const rowY = (i: number) => 34 + 20 + i * 60;
  const thumb = (k?: string) => {
    if (k === 'tree') return <div style={{display: 'flex', alignItems: 'center', gap: 8}}><Folder w={40} /><span style={{fontFamily: MS, fontSize: 22, color: C.blue}}>guessing_game/</span></div>;
    if (k === 'slip') return <div style={{padding: '2px 10px', borderRadius: 8, background: '#1b1e25', borderTop: `4px solid ${C.orange}`, fontFamily: MS, fontSize: 22, whiteSpace: 'pre'}}>{paintRust('rand = "0.8.5"')}</div>;
    if (k === 'note') return <div style={{padding: '2px 10px', borderRadius: 8, background: '#6b4a32', fontFamily: MS, fontSize: 22, whiteSpace: 'pre'}}><span style={{padding: '0 6px', background: '#22262e', borderRadius: 4}}>{paintRust('version = "0.8.8"')}</span></div>;
    return null;
  };
  const OY = rowY(6) + 110;
  return (
    <>
      <H at="0.32s" color={C.green}>The game can listen</H>
      <RustCard x={110} y={240} s={24} at="0.32s" code={PROG} hl={[{line: 6, at: '3.20s', color: C.teal}, {line: 9, at: '6.32s', color: C.violet}, {line: 10, at: '7.44s', color: C.blue}]} />
      {S.on('0.32s') ? <div style={{position: 'absolute', left: LX, top: LY, opacity: e('0.32s', 14)}}>
        <Clipboard w={1020} h={760}>
          {DONE.map((d, i) => S.on(d.at) ? (
            <div key={i} style={{position: 'absolute', left: 24, top: rowY(i) - 34, width: 940, height: 52, display: 'flex', alignItems: 'center', gap: 16, opacity: e(d.at, 10), borderBottom: `1px solid ${rgba(C.slate, 0.25)}`}}>
              <span style={{fontFamily: FONT, fontSize: 36, fontWeight: 900, color: C.green, width: 36, transform: `scale(${S.sp(d.at, 4)})`, display: 'inline-block'}}>✓</span>
              <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>{d.t}</span>
              <div style={{marginLeft: 'auto'}}>{thumb(d.thumb)}</div>
            </div>
          ) : null)}
          {/* s1: the four jobs (callback) */}
          {S.on('16.80s') ? <div style={{position: 'absolute', left: 24, top: rowY(6) - 10, display: 'flex', gap: 16, opacity: e('16.80s', 12)}}>
            {JOBS.map((j, i) => <div key={i} style={{width: 170, height: 52, borderRadius: 26, border: `3px solid ${i === 0 ? j.c : rgba(C.slate, 0.6)}`, background: i === 0 ? rgba(j.c, 0.28) : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 800, color: i === 0 ? j.c : C.dim}}>{j.t}</div>)}
          </div> : null}
          {OPEN.map((o, i) => S.on(o.at) ? (
            <div key={i} style={{position: 'absolute', left: 24, top: OY + i * 62 - 34, height: 52, display: 'flex', alignItems: 'center', gap: 16, opacity: e(o.at, 10)}}>
              <span style={{width: 30, height: 30, borderRadius: 6, border: `3px solid ${C.slate}`, display: 'inline-block', marginRight: 6}} />
              <span style={{fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.dim}}>{o.t}</span>
            </div>
          ) : null)}
        </Clipboard>
      </div> : null}
      <Illus x={LX} y={LY + 770} at="0.32s" />
      {S.on('18.56s') ? <div style={{position: 'absolute', left: LX + 400, top: LY + 34 + OY - 64, opacity: e('18.56s', 12)}}>
        <PaperTag w={80} h={64} string={26}><span style={{fontSize: 22, fontWeight: 800, color: '#2a241a'}}>?</span></PaperTag>
      </div> : null}
      {S.on('23.28s') ? <>
        <div style={{opacity: e('23.28s', 10)}}><Counter x={LX + 680} y={LY + 680} w={280} h={44} /></div>
        <div style={{position: 'absolute', left: LX + 720 + (1 - e('23.28s', 16)) * 160, top: LY + 560, opacity: e('23.28s', 8)}}>
          <Crate w={200} h={120} label="rand" s={36} />
        </div>
      </> : null}
    </>
  );
};
