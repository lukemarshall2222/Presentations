import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../kit';
import {TH} from '../series';
import {H_, Bricks, Guy, House, KTable, Window} from '../world';

/** Thumbnail: the house at night, three housemates round one table, and the title. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080, background: '#121a2b'}}>
    <svg viewBox="0 0 1920 1080" width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
      <defs><linearGradient id="ths" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0f1626" /><stop offset="1" stopColor="#2c3a58" /></linearGradient></defs>
      <rect width={1920} height={1080} fill="url(#ths)" />{Array.from({length: 60}, (_, i) => <circle key={i} cx={(i * 337) % 1920} cy={(i * 191) % 620} r={1.5 + (i % 3)} fill="#fff" opacity={0.5} />)}
      <rect y={980} width={1920} height={100} fill="#2a3b2d" />
      <House id="th" x={960} y={420} w={820} h={530} t={40} rooms={[
        {x: 0, y: 0, w: 820, h: 530, wall: '#4f6068', el: <><Window x={90} y={70} w={130} h={150} /><Window x={600} y={70} w={130} h={150} />
          <Guy x={140} y={496} who="main" s={1.42} look={0.8} hr={[100, -118]} /><Guy x={680} y={496} who="B" s={1.42} look={-0.8} hl={[-100, -118]} /><Guy x={410} y={460} who="A" s={1.42} hl={[-22, -112]} hr={[22, -112]} />
          <KTable x={410} y={512} w={470} h={150} label="memory" s={64} /></>}]} />
    </svg>
    <div style={{position: 'absolute', left: 90, top: 250, fontFamily: FONT, fontSize: 178, fontWeight: 800, color: C.text, lineHeight: 1.02, textShadow: '0 10px 40px rgba(0,0,0,0.6)'}}>Share<br />Without<br /><span style={{color: C.gold}}>Racing</span></div>
    <div style={{position: 'absolute', left: 98, top: 830, fontFamily: FONT, fontSize: 66, fontWeight: 700, color: TH.A}}>Threads in Rust</div>
  </AbsoluteFill>
);
void Bricks; void H_;
