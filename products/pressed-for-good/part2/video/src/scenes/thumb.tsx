import React from 'react';
import {AbsoluteFill} from 'remotion';
import {FONT, Svg} from '../kit';
import {Background} from '../chrome';
import {Loaf, Shopfront, mono} from '../world';

/** 1280 x 720, drawn at 1920 x 1080 and scaled: the lit bakery window with the title sign-written on the glass. */
export const Thumb: React.FC = () => (
  <AbsoluteFill style={{transform: 'scale(0.6667)', transformOrigin: '0 0', width: 1920, height: 1080}}>
    <Background />
    <Svg>
      <g transform="translate(960,560) scale(1.32) translate(-950,-640)">
        <Shopfront day={0} lamp={1}
          inside={<g><rect x={560} y={700} width={760} height={130} fill="#3a2418" /><Loaf x={700} y={770} s={0.62} /><Loaf x={1180} y={770} s={0.62} tone={0.4} /></g>}
          title={<g>
            <text x={940} y={560} fontFamily={FONT} fontSize={150} fontWeight={800} textAnchor="middle" fill="none" stroke="#3a1d08" strokeWidth={12}>Under One</text>
            <text x={940} y={560} fontFamily={FONT} fontSize={150} fontWeight={800} textAnchor="middle" fill="#f6c95e">Under One</text>
            <text x={940} y={730} fontFamily={FONT} fontSize={176} fontWeight={800} textAnchor="middle" fill="none" stroke="#3a1d08" strokeWidth={12}>Roof</text>
            <text x={940} y={730} fontFamily={FONT} fontSize={176} fontWeight={800} textAnchor="middle" fill="#ffd77a">Roof</text>
          </g>}
          awning={<text x={930} y={354} fontFamily={mono} fontSize={34} fontWeight={700} fill="#f6e6c4" textAnchor="middle">cargo workspaces</text>} />
      </g>
    </Svg>
  </AbsoluteFill>
);
