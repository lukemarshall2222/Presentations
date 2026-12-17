// Scenes for section 4: Equal elements
import React from 'react';
import {C, M, FONT, MONO, In, H, Svg, rgba, useS} from '../kit';
import {Mark} from '../verus';
import {Illus} from '../fx';
import {Code, Lbl, lerp, tx, mx, blob, Strip} from '../motifs';

// ---------------------------------------------------------------- F11 Equal elements, equal values
const CabW = 300, CabH = 330;
const Cabinet: React.FC<{x: number; name: string; open: number; f2?: boolean; built: number; tag?: number}> = ({x, name, open, f2, built, tag = 0}) => {
  const y = 250;
  const drawer = (k: number) => {
    const top = 46 + k * 140;
    return (
      <div key={k} style={{position: 'absolute', left: 18, top, width: CabW - 36, height: 124, borderRadius: 8, background: '#14161b', border: '2px solid #59606e', overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 10, top: 4, ...mx(24, C.dim, 700)}}>{k === 0 ? 'a' : 'b'}</div>
        {k === 0 ? (
          <div style={{position: 'absolute', left: 40, top: 40, display: 'flex', gap: 8}}>
            {[1, 2, 3].map(v => {
              const late = f2 && v === 3;
              const p = late ? built : 1;
              return <div key={v} style={{width: 54, height: 54, borderRadius: 8, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.15), display: 'flex', alignItems: 'center', justifyContent: 'center', ...mx(28, C.text, 700), opacity: p, transform: `translateX(${(1 - p) * 60}px)`}}>{v}</div>;
            })}
          </div>
        ) : (
          <svg width={CabW - 36} height={124} style={{position: 'absolute', left: 0, top: 0}}>
            <path d={blob(150, 66, 90, 44, 2)} fill={rgba(C.violet, 0.15)} stroke={C.violet} strokeWidth={2.5} />
            {[4, 5, 6].map((v, i) => {
              const late = f2 && v === 4;
              const p = late ? built : 1;
              const pos = f2 ? [[110, 70], [150, 54], [190, 76]][[5, 6, 4].indexOf(v) === -1 ? 0 : [5, 6, 4].indexOf(v)] : [[110, 70], [150, 54], [190, 76]][i];
              return <text key={v} x={pos[0]} y={pos[1] + 10 - (1 - p) * 50} textAnchor="middle" fill={C.text} fontFamily={MONO} fontWeight={700} fontSize={28} opacity={p}>{v}</text>;
            })}
          </svg>
        )}
        {/* the drawer front: covers the contents when shut */}
        <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 124 * (1 - open) + 14 * open, transform: `translateY(${(124 - 14) * open}px)`, background: 'linear-gradient(180deg, #5a6170, #434957)', borderTop: '2px solid #7d8696'}}>
          <div style={{position: 'absolute', left: '50%', top: open > 0.5 ? 2 : 54, width: 60, marginLeft: -30, height: 8, borderRadius: 4, background: '#9aa3b5'}} />
        </div>
      </div>
    );
  };
  return (
    <div style={{position: 'absolute', left: x, top: y, width: CabW, height: CabH, borderRadius: 14, background: 'linear-gradient(180deg, #3b414d, #2b3039)', border: `3px solid ${M.z}`, boxSizing: 'border-box'}}>
      <div style={{position: 'absolute', left: 16, top: 6, ...mx(28, C.text, 700)}}>{name}</div>
      {tag > 0 ? <div style={{position: 'absolute', left: 120, top: -34, opacity: tag, ...mx(22, C.gold, 700), background: rgba(C.gold, 0.14), border: `2px solid ${C.gold}`, borderRadius: 8, padding: '2px 8px'}}>ext_equal</div> : null}
      {[0, 1].map(drawer)}
    </div>
  );
};
export const F11: React.FC = () => {
  const S = useS();
  const built = S.ease('8.0s', 16);
  // drawers: open at the start (so the contents can be seen built), shut at s1, open at s2, shut on "through."
  const open = S.on('16.1s') ? 1 - S.ease('16.1s', 10) + S.ease('19.4s', 10) : S.on('s2') ? S.ease('s2', 12) : 1 - S.ease('s1', 10);
  const meet = S.ease('s1', 10) * (1 - S.ease('11.0s', 10)) + S.ease('16.1s', 14) * (1 - S.ease('s3', 10));
  const bounce = S.on('11.0s') && !S.on('s2') ? Math.sin(S.lin('11.0s', 10) * Math.PI) * 30 : 0;
  const shift = meet * 20 - bounce;
  const lines = S.ease('13.3s', 16) * (1 - S.lin('16.1s', 8));
  const fade4 = 1 - S.lin('s4', 12);
  const env = (i: number) => S.ease('26.8s', 12, i * 10);
  return (
    <>
      <Strip lit={['collections']} />
      <H color={C.violet}>Equal elements, equal values</H>
      <Code x={100} y={240} w={1000} s={24} lines={[
        {t: 'struct Foo { a: Seq<int>, b: Set<int> }', m: 'e'},
        {t: 'let f1 = Foo { a: seq![1, 2, 3], b: set!{4, 5, 6} };', m: 'p'},
        {t: 'let f2 = Foo { a: seq![1, 2].push(3), b: set!{5, 6}.insert(4) };', m: 'p', bg: C.gold, bgAt: '8.0s', bgOut: 's1'},
        {t: 'assert(f1 == f2);', m: 'p', at: 's1', bg: M.bad, bgAt: '11.0s', bgOut: 's2'},
      ]} />
      <div style={{opacity: fade4}}>
        <Code x={100} y={460} w={640} s={24} at="s2" lines={['assert(f1.a =~= f2.a);', 'assert(f1.b =~= f2.b);', 'assert(f1 == f2);']} />
        {S.on('16.1s') ? <Mark x={760} y={530} s={46} kind="ok" at="16.1s" /> : null}
        <Code x={100} y={620} w={640} s={24} at="s3" lines={[{t: '#[verifier::ext_equal]', bg: C.gold, bgAt: 's3'}, 'struct Foo { a: Seq<int>, b: Set<int> }', 'assert(f1 =~= f2);']} />
        {S.on('19.4s') ? <Mark x={760} y={690} s={46} kind="ok" at="19.4s" label="every field at once" /> : null}
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080}}>
          <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${shift}px)`}}><Cabinet x={1160} name="f1" open={open} built={1} tag={S.lin('s3', 10)} /></div>
          <div style={{position: 'absolute', left: 0, top: 0, transform: `translateX(${-shift}px)`}}><Cabinet x={1500} name="f2" open={open} f2 built={built} tag={S.lin('s3', 10)} /></div>
          {lines > 0 ? (
            <Svg>
              <g opacity={lines} stroke={C.gold} strokeWidth={2.5}>
                {[0, 1, 2].map(i => <path key={i} d={`M${1218 + 25 + i * 62},${360} Q${1480},${300 - i * 20} ${1558 + 25 + i * 62},${360}`} fill="none" />)}
                {[[1288, 504, 1628, 504], [1328, 488, 1668, 488], [1368, 510, 1708, 512]].map(([a, b, c, d], i) => <path key={'b' + i} d={`M${a},${b} Q${1480},${560 + i * 10} ${c},${d}`} fill="none" />)}
              </g>
            </Svg>
          ) : null}
          {S.on('11.0s') && !S.on('s2') ? <Mark x={1452} y={600} s={56} kind="bad" at="11.0s" /> : null}
          {S.on('16.1s') ? <Mark x={1452} y={600} s={56} kind="ok" at="16.1s" /> : null}
          <Illus x={1160} y={600} t="cabinets: illustration" at={0} />
        </div>
      </div>
      {/* one level down vs all the way down */}
      <Code x={100} y={460} w={1000} s={24} at="s4" lines={[
        {t: 'let s2 = s1.update(0, s1[0].insert(1));', m: 'p'},
        {t: 'let s3 = s1.update(0, s1[0].insert(2).insert(3));', m: 'p'},
        {t: 'assert(s2 =~= s3);', m: 'p', at: '24.1s'},
        {t: 'assert(s2 =~~= s3);', m: 'p', at: '26.8s'},
      ]} />
      {S.on('24.6s') ? <Mark x={440} y={540} s={42} kind="bad" at="24.6s" label="one level down" /> : null}
      {S.on('28.4s') ? <Mark x={440} y={575} s={42} kind="ok" at="28.4s" label="all the way down" /> : null}
      {S.on('s4') ? (
        <div style={{position: 'absolute', left: 1160, top: 300, width: 640, height: 300, opacity: S.lin('s4', 12)}}>
          <div style={{position: 'absolute', left: 0, top: 0, ...mx(24, C.dim, 700)}}>Seq&lt;Set&lt;int&gt;&gt;</div>
          {/* the row's lid, laid open by =~= */}
          <div style={{position: 'absolute', left: 0, top: 50, width: 620, height: 170, borderRadius: 12, border: `2.5px solid ${C.blue}`, background: rgba(C.blue, 0.06)}} />
          <div style={{position: 'absolute', left: 0, top: 50, width: 620, height: 170 * (1 - S.ease('24.1s', 14)), borderRadius: 12, background: 'linear-gradient(180deg, #3b414d, #2b3039)', border: `2.5px solid ${C.blue}`, boxSizing: 'border-box'}} />
          {[0, 1, 2].map(i => {
            const o = env(i);
            return (
              <svg key={i} width={180} height={130} style={{position: 'absolute', left: 20 + i * 200, top: 70, opacity: S.lin('24.1s', 10)}}>
                <rect x={6} y={20} width={168} height={100} rx={8} fill="#e8e1d2" stroke="#b9ae96" strokeWidth={2} />
                {o > 0 ? <text x={90} y={84} textAnchor="middle" fill="#2a2d35" fontFamily={MONO} fontWeight={700} fontSize={26} opacity={o}>{['{1, 4}', '{5}', '{6}'][i]}</text> : null}
                <path d={`M6,20 L90,${lerp(78, -20, o)} L174,20`} fill={o > 0.5 ? 'none' : '#d9d0bd'} stroke="#b9ae96" strokeWidth={2} />
              </svg>
            );
          })}
          {S.on('24.6s') ? <Mark x={200} y={230} s={50} kind="bad" at="24.6s" out="28.4s" label="=~= : envelopes stay sealed" /> : null}
          {S.on('28.4s') ? <Mark x={200} y={230} s={50} kind="ok" at="28.4s" label="=~~= : every envelope opened" /> : null}
        </div>
      ) : null}
      {S.on('s4') ? <Illus x={1160} y={250} t="envelopes: illustration" at="s4" /> : null}
      {/* == already means =~= in these three places */}
      {['assert', 'ensures', 'invariant'].map((k, i) => {
        if (!S.on('s5', i * 5)) return null;
        const m = S.ease('34.6s', 14, i * 4);
        return (
          <In key={k} at="s5" d={i * 5} x={100 + i * 420} y={820} w={380} h={96}>
            <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 16, border: `2.5px solid ${C.teal}`, background: rgba(C.teal, 0.1), display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22}}>
              <span style={{...mx(30, C.teal, 700)}}>{k}</span>
              <span style={{position: 'relative', display: 'inline-block', width: 80, height: 40}}>
                <span style={{position: 'absolute', left: 0, top: 0, ...mx(34, C.gold, 700), opacity: 1 - m}}>==</span>
                <span style={{position: 'absolute', left: 0, top: 0, ...mx(34, C.gold, 700), opacity: m}}>=~=</span>
              </span>
            </div>
          </In>
        );
      })}
      <Lbl x={1380} y={846} at="35.0s" s={28} c={C.dim} w={600}>on collections</Lbl>
    </>
  );
};
