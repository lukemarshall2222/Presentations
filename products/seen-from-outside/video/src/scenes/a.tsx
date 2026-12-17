// Cold open, title, the View trait: slides 1-1, 1-2, 2-1.
import React from 'react';
import {shadowsHighlights} from '@remotion/effects/shadows-highlights';
import {linearGradient} from '@remotion/effects/linear-gradient';
import {C, FONT, MONO, rgba, useS, In, T} from '../kit';
import {Fx} from '../fx';
import {Src, Head, Cap} from '../base';
import {Screen, ShadeRow, ShadeText, Shade, Lamp, Backstage, Audience, Val, Lbl, INK, STACK, VIEW_TRAIT} from '../motifs';

// ---------------------------------------------------------------- 1-1 · behind the screen (shadowsHighlights)
const SX = 1040, SY = 200, SW = 760, SH = 520;
export const S0001: React.FC = () => {
  const S = useS();
  const drop = S.ease('screen', 26);
  const lit = S.lin('screen', 18, 14);
  const hide = S.ease('hide', 30);
  const crisp = S.ease('hide', 36, 10);
  // the shadow starts washed out and soft; on "can't see items" its contrast deepens (shadowsHighlights)
  const sq = (o: number) => <ShadeRow x={(SW - 3 * 120 - 2 * 30) / 2} y={190} n={3} s={120} gap={30} o={o} />;
  const paperBody = (
    <Screen x={0} y={0} w={SW} h={SH} drop={drop} lit={lit}>
      <div style={{position: 'absolute', inset: 0, background: rgba('#ffffff', 0.18 * (1 - crisp))}} />
      {sq(0.55 + 0.45 * crisp)}
    </Screen>
  );
  return (
    <>
      <Backstage x={100} y={200} w={820} h={600} o={1 - 0.85 * hide}>
        <Src x={30} y={56} w={560} s={26} title="stack.rs · for example" lines={STACK} at="stack" />
        <In at="stack" d={20} x={0} y={0} from="fade">
          <Lbl x={330} y={330} s={22}>items</Lbl>
          <Val x={330} y={370} v="3" s={90} />
          <Val x={440} y={370} v="1" s={90} />
          <Val x={550} y={370} v="4" s={90} />
        </In>
        <Lamp x={90} y={360} on={lit} />
      </Backstage>
      {drop > 0 ? (
        crisp > 0.01 ? (
          <Fx x={SX - 20} y={SY - 10} w={SW + 40} h={SH + 40} effects={[shadowsHighlights({shadows: -0.9 * crisp, highlights: 0.55 * crisp})]}>
            <div style={{position: 'absolute', left: 20, top: 10}}>{paperBody}</div>
          </Fx>
        ) : <div style={{position: 'absolute', left: SX, top: SY}}>{paperBody}</div>
      ) : null}
      <Audience x={SX + 80} y={SY + SH + 50} n={6} w={SW - 160} o={S.lin('hide', 16, 20)} />
      <In at="means" x={SX} y={SY + SH + 160} w={SW} from="fade"><T s={30} w={700} c={C.gold} center>what callers see</T></In>
      <Cap at="means" d={24} y={920} x={100} w={820} s={30} c={C.dim}>what the stack means: a sequence of elements</Cap>
    </>
  );
};

// ---------------------------------------------------------------- 1-2 · title
export const S0002: React.FC = () => {
  const S = useS();
  const stops = ['the trait', 'your own view', 'the free views', 'deeper'];
  return (
    <>
      <Screen x={360} y={150} w={1200} h={560} lit={0.8}>
        <div style={{opacity: S.lin('title', 22)}}>
          <ShadeText x={0} y={180} w={1200} s={120} center>Seen From Outside</ShadeText>
          <ShadeText x={0} y={330} w={1200} s={42} center o={0.75}>Views as models of types</ShadeText>
        </div>
      </Screen>
      {stops.map((t, i) => {
        if (!S.on('stops', i * 10)) return null;
        const sp = S.sp('stops', i * 10);
        return (
          <div key={t} style={{position: 'absolute', left: 360 + i * 305, top: 790, width: 285, opacity: Math.min(1, sp * 1.6), transform: `translateY(${(1 - sp) * 24}px)`}}>
            <div style={{position: 'relative', height: 84, borderRadius: 10, background: 'linear-gradient(180deg, #ece2c8, #d9cdb0)', boxShadow: '0 10px 24px rgba(0,0,0,0.45)'}}><Shade x={110} y={12} w={64} h={60} r={10 + i * 8} /></div>
            <div style={{fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, textAlign: 'center', marginTop: 12}}>{t}</div>
          </div>
        );
      })}
    </>
  );
};

// ---------------------------------------------------------------- 2-1 · the lamp (linearGradient)
const BX = 1080, BY = 230, BW = 720, BH = 520;
export const S0101: React.FC = () => {
  const S = useS();
  const on = S.ease('lamp', 18);
  const show = S.lin('lamp', 16, 14);
  const sh = S.lin('shallow', 14);
  // the beam: a cone from the lamp's bulb to the screen's left edge, filled by the linearGradient generator
  const lx = 190, ly0 = 760;
  const cone = `polygon(${lx - 120}px ${ly0 - 165}px, ${BX - 120}px ${BY + 160 - 150}px, ${BX - 120}px ${BY + BH - 40 - 150}px, ${lx - 120}px ${ly0 - 135}px)`;
  return (
    <>
      <Head at="trait">The View trait</Head>
      <Src x={100} y={210} w={620} s={28} title="creusot-std/src/model.rs" lines={VIEW_TRAIT} at="trait" />
      <In at="lamp" x={100} y={520} w={640} from="fade"><T s={34} w={700} mono><span style={{color: C.violet}}>x@</span> <span style={{color: C.dim}}>means</span> <span style={{color: C.violet}}>x.view()</span></T></In>
      {on > 0.01 ? (
        <div style={{position: 'absolute', left: 120, top: 150, width: BX - 120, height: BH + 200, clipPath: cone, opacity: 0.42 * on, mixBlendMode: 'screen'}}>
          <Fx w={BX - 120} h={BH + 200} effects={[linearGradient({start: [0, 0.5], end: [1, 0.5], startColor: '#ffe3a0', endColor: '#2a2418'} as any)]}>
            <div style={{position: 'absolute', inset: 0, background: '#888'}} />
          </Fx>
        </div>
      ) : null}
      <Lamp x={lx - 60} y={ly0 - 70} on={on} />
      <In at="trait" d={20} x={360} y={640} from="fade">
        <Lbl x={0} y={-36} s={22}>Vec&lt;u32&gt;</Lbl>
        <Val x={0} y={0} v="3" s={84} />
        <Val x={100} y={0} v="1" s={84} />
        <Val x={200} y={0} v="4" s={84} />
      </In>
      <Screen x={BX} y={BY} w={BW} h={BH} lit={on}>
        <div style={{opacity: show}}>
          <ShadeText x={60} y={70} s={44} mono>Seq</ShadeText>
          <ShadeRow x={170} y={180} n={3} s={110} gap={36} labels={['3', '1', '4']} />
          <div style={{opacity: sh}}>
            {[0, 1, 2].map(i => <ShadeText key={i} x={170 + i * 146} y={316} w={110} s={26} mono center o={0.8}>u32</ShadeText>)}
          </div>
        </div>
      </Screen>
      <In at="shallow" d={10} x={BX} y={BY + BH + 50} w={BW} from="up"><T s={30} w={700} c={C.gold} center>shallow: still the u32s themselves</T></In>
    </>
  );
};
