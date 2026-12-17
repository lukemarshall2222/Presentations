// Scenes for section 6: One instance, a back door (S6-1, S6-2, S6-3)
import React from 'react';
import {C, FONT, MONO, rgba, useS, H, Svg, In, Ring} from '../kit';
import {Illus} from '../fx';
import {Lb, Cap, Draw, Tx, Pipe, Joint, Gauge, Mark, CodeCard, McuBoard, PINS, lerp, clamp01, mix} from '../motifs';

// S6-1: the one service main: laid on the first request, every later tap teed in, a second main capped off
export const F20: React.FC = () => {
  const S = useS();
  const mods: [string, number][] = [['Display', 220], ['Comms', 470], ['Sensor', 720]];
  const MY = 500;
  const laid = S.ease('11.20s', 20) * (1 - S.ease('29.28s', 16));
  const tap = (i: number) => i === 0 ? S.ease('9.04s', 14) : S.ease('14.08s', 14, (i - 1) * 6);
  const second = S.ease('15.44s', 30);
  const capped = S.ease('18.16s', 10);
  const serial = S.ease('26.88s', 20);
  const braces = S.ease('20.72s', 14);
  const BX = 380, BY = 830, bs = 0.75;
  const tx = [BX + PINS.TX[0] * bs, BY + PINS.TX[1] * bs];
  return (
    <>
      <H color={C.blue} at={0}>The singleton</H>
      <Svg>
        {mods.map(([n, x], i) => {
          const p = S.ease('1.28s', 12, i * 4);
          return p > 0 ? <g key={n} opacity={p}>
            <rect x={x - 100} y={260} width={200} height={66} rx={12} fill={rgba(C.blue, 0.16)} stroke={C.blue} strokeWidth={3.5} />
            <Tx x={x} y={303} s={28}>{n}</Tx>
            {tap(i) > 0 ? <Pipe d={`M${x},326 L${x},${lerp(326, MY - 14, tap(i))}`} w={20} /> : null}
          </g> : null;
        })}
        {/* the main: dashed outline, then laid */}
        <Pipe d={`M100,${MY} L860,${MY}`} w={34} dash p={S.ease('2.64s', 14)} o={1 - laid} />
        {laid > 0 ? <Pipe d={`M100,${MY} L860,${MY}`} w={34} p={laid} /> : null}
        {laid > 0.9 ? [220, 470, 720].map((x, i) => tap(i) > 0.9 ? <Joint key={x} x={x} y={MY} w={34} h={false} /> : null) : null}
        {/* the second main, from outside the class, capped off */}
        {second > 0 ? <g opacity={1 - S.ease('22.32s', 12)}>
          <Pipe d={`M100,${MY + 90} L${lerp(100, 560, second)},${MY + 90}`} w={30} c={mix(C.slate, C.red, capped)} />
          {capped > 0 ? <rect x={556} y={MY + 66} width={22} height={48} rx={5} fill={C.red} opacity={capped} /> : null}
          <Mark x={620} y={MY + 90} p={capped} s={0.9} />
        </g> : null}
        {/* the main runs to the board's TX pin: the one serial port */}
        {serial > 0 ? <g opacity={1 - S.ease('29.28s', 16)}>
          <Draw d={`M860,${MY} L900,${MY} L900,${tx[1]} L${tx[0] + 6},${tx[1]}`} p={serial} c={C.copper} w={8} len={900} />
        </g> : null}
        <g opacity={S.ease('26.88s', 14)}><McuBoard x={BX} y={BY} s={bs} glow={serial > 0.9 ? 'TX' : undefined} /></g>
      </Svg>
      <Lb at="4.48s" x={100} y={650} s={40} c={C.blue}>singleton</Lb>
      <Lb at="18.16s" x={660} y={MY + 70} s={26} c={C.red} mono out="22.32s">new Singleton</Lb>
      <Lb at="23.00s" x={110} y={MY + 34} s={28} c={C.text} out="26.88s">the log</Lb>
      <Lb at="26.88s" x={110} y={MY + 34} s={28} c={C.copper} out="29.28s">the one serial port</Lb>
      <Cap at="32.12s" x={100} y={960} w={900} s={32} c={C.green}>built on first use: an unused module costs nothing</Cap>
      <div style={{position: 'absolute', left: 940, top: 240, borderRadius: 18, boxShadow: braces > 0 ? `0 0 0 ${4 * braces}px ${C.teal}` : undefined}}>
        <CodeCard x={0} y={0} w={900} s={22} gutter={C.blue} at="6.32s" lines={[
          {t: 'class Singleton {', g: C.teal},
          {t: 'public:'},
          {t: '    static Singleton* GetInstance() {'},
          {t: '        if (instance_ == nullptr) {', hl: '7.92s', hlOut: '11.20s'},
          {t: '            instance_ = new Singleton;', hl: '11.20s', hlOut: '12.32s'},
          {t: '        }'},
          {t: '        return instance_;', hl: '12.32s', hlOut: '15.44s'},
          {t: '    }'},
          {t: 'protected:'},
          {t: '    Singleton() {} // no one can create this except itself', hl: '17.20s', hlOut: '22.32s'},
          {t: 'private:'},
          {t: '    static Singleton* instance_; // the one single instance', g: C.lilac},
          {t: '};', g: C.teal},
          {t: '// Define the one and only Singleton pointer'},
          {t: 'Singleton* Singleton::instance_ = nullptr;', g: C.lilac},
        ]} />
      </div>
      <Illus x={760} y={MY - 80} t="illustration" at="2.64s" />
    </>
  );
};

// S6-2: a capped test tee on the sealed run; a gauge, a borrowed hose, a seal wire
export const F21: React.FC = () => {
  const S = useS();
  const WX = 560, WY = 360, WW = 800, WH = 260;
  const RY = 470; // the sealed run
  const TX0 = 960, TY = 700; // tee end
  const flick = S.on('12.24s') && !S.on('12.56s') ? 0.4 + 0.6 * ((Math.floor((S.f - S.at('12.24s')) / 2) % 2)) : 1;
  const tee = S.ease('15.44s', 16);
  const capOff = S.ease('18.16s', 10) * (1 - S.ease('28.08s', 10));
  const gauge = S.ease('18.16s', 12, 8) * (1 - S.ease('21.76s', 10));
  const hose = S.ease('23.52s', 18) * (1 - S.ease('28.08s', 12));
  const seal = S.ease('29.36s', 18);
  return (
    <>
      <H color={C.teal} at={0}>A back door to private data</H>
      <Svg>
        {/* log.c inside its teal wall, the sealed run */}
        <g opacity={S.ease('1.92s', 14)}>
          <rect x={WX} y={WY} width={WW} height={WH} rx={26} fill={rgba(C.panel, 0.7)} stroke={C.teal} strokeWidth={8} opacity={flick} />
          <Pipe d={`M${WX + 80},${RY} L${WX + WW - 80},${RY}`} w={40} c={C.lilac} bore={rgba(C.lilac, 0.18)} />
          {[WX + 70, WX + WW - 90].map(x => <rect key={x} x={x} y={RY - 26} width={20} height={52} rx={5} fill={C.lilac} />)}
        </g>
        {/* the tee, through the wall */}
        {tee > 0 ? <g opacity={tee}>
          <Pipe d={`M${TX0},${RY + 20} L${TX0},${lerp(RY + 20, TY, tee)}`} w={30} c={C.lilac} bore={rgba(C.lilac, 0.18)} />
          {capOff < 1 ? <rect x={TX0 - 24} y={TY - 6 + capOff * 40} width={48} height={22} rx={5} fill={C.slate} opacity={1 - capOff} /> : null}
        </g> : null}
        {/* the harness's gauge on the tee */}
        {gauge > 0 ? <g opacity={gauge}>
          <path d={`M250,550 L250,${TY + 40} L${TX0 - 34},${TY + 40}`} stroke={C.slate} strokeWidth={4} fill="none" strokeDasharray="10 8" />
          <Gauge x={TX0} y={TY + 40} r={34} v={S.ease('20.56s', 14) * 0.7} />
        </g> : null}
        {/* the other part's hose */}
        {hose > 0 ? <Draw d={`M1680,550 C1680,730 1300,730 ${TX0 + 4},${TY + 14}`} p={hose} c={C.lilac} w={12} len={900} /> : null}
        {/* the seal wire through the cap */}
        {seal > 0 ? <g>
          <Draw d={`M${TX0 - 30},${TY + 6} C${TX0 - 60},${TY + 60} ${TX0 + 60},${TY + 60} ${TX0 + 30},${TY + 6}`} p={seal} c={C.gold} w={3} len={300} />
          <circle cx={TX0} cy={TY + 52} r={10} fill={C.gold} opacity={clamp01(seal * 3 - 2)} />
        </g> : null}
      </Svg>
      <Lb at="1.92s" x={WX + 20} y={WY + 14} s={26} c={C.dim} mono>log.c</Lb>
      <Lb at="1.92s" x={WX + 140} y={WY + 16} s={24} c={C.lilac} mono>static struct sLogStruct gLogData;</Lb>
      {S.on('12.56s') ? <div style={{position: 'absolute', left: WX + 140, top: WY + 16, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.teal, textShadow: `0 0 18px ${C.teal}`, opacity: S.ease('12.56s', 6) * (1 - S.ease('15.44s', 12))}}>static</div> : null}
      <In at="4.32s" x={100} y={440} w={300} h={110}><div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: FONT, fontSize: 30, fontWeight: 700, color: C.text}}>test harness</div></In>
      <In at="6.00s" x={1520} y={440} w={320} h={110}><div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 14, border: `3px solid ${C.blue}`, background: rgba(C.blue, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: FONT, fontSize: 28, fontWeight: 700, color: C.text, lineHeight: 1.2}}>another part<br />of the system</div></In>
      <Lb at="9.52s" x={100} y={960} s={26} c={C.dim}>C++: a friend class</Lb>
      <Lb at="16.72s" x={TX0 + 40} y={TY - 60} s={26} c={C.lilac} mono>LogInternalState()</Lb>
      <CodeCard x={100} y={760} w={760} s={24} gutter={C.lilac} at="15.44s" lines={[
        {t: 'static struct sLogStruct gLogData;'}, {t: 'struct sLogStruct* LogInternalState() {', g: C.teal}, {t: '    return &gLogData;', g: C.teal}, {t: '}', g: C.teal},
      ]} />
      <Lb at="20.56s" x={100} y={580} s={26} c={C.slate} mono out="21.76s">reads: logOn · 5 levels</Lb>
      <Lb at="25.04s" x={1440} y={580} s={28} c={C.lilac} w={420} wrap out="28.08s">while logging isn't using it</Lb>
      <Lb at="26.60s" x={1200} y={780} s={36} c={C.gold}>a back door</Lb>
      <Lb at="28.08s" x={1200} y={840} s={30} c={C.text}>use it sparingly</Lb>
      <Lb at="29.36s" x={1200} y={890} s={30} c={C.gold}>and guard it</Lb>
      <Illus x={1660} y={980} t="illustration" at="15.44s" />
    </>
  );
};

// S6-3: pause — the preprocessor's sweep, which runs before any call exists
export const F22: React.FC = () => {
  const S = useS();
  const CX = 100, CY = 240, FS = 28, LH = FS * 1.5, top0 = CY + 2 + 22 * 0.7;
  const ly = (i: number) => top0 + i * LH; // top of line i (0-based)
  const errRed = S.ease('25.59s', 8) * (1 - S.ease('38.27s', 8));
  // first sweep: from line 0 at 21.55 to the #error line (3) at 25.59, halt
  const sw1 = S.on('21.55s') && !S.on('38.27s') ? lerp(ly(0), ly(3), S.lin('21.55s', Math.round((25.59 - 21.55) * 30))) : -1;
  // second sweep after "zero,": runs to the end, skipping #error
  const sw2 = S.on('38.27s') ? lerp(ly(0), ly(8), S.lin('38.27s', 50)) : -1;
  const sweep = sw2 >= 0 ? sw2 : sw1;
  const fade = S.ease('36.67s', 10) * (1 - S.ease('36.67s', 10, 22));
  const chip1 = !S.on('38.27s');
  return (
    <>
      <H color={C.lilac} at={0}>Does production build?</H>
      <CodeCard x={CX} y={CY} w={1060} s={FS} gutter={C.blue} at="0.56s" lines={[
        {t: 'static struct sLogStruct gLogData;'},
        {t: 'struct sLogStruct* LogInternalState() {', o: 1} as any,
        {t: '#if PRODUCTION', g: C.lilac, hl: '2.32s', hlOut: '5.44s', c: C.lilac},
        {t: '#error "Internal state of logging protected!"', g: C.lilac, hl: '5.44s', hlOut: '8.16s', c: errRed > 0 ? C.red : C.lilac},
        {t: '#else', g: C.lilac, c: C.lilac},
        {t: '    return &gLogData;', hl: '8.16s', hlOut: '11.44s'},
        {t: '#endif /* PRODUCTION */', g: C.lilac, c: C.lilac},
        {t: '}'},
      ]} />
      {/* take it out: the function's lines fade and return */}
      {fade > 0 ? <div style={{position: 'absolute', left: CX + 14, top: ly(1), width: 1040, height: LH * 7, background: '#0f1218', opacity: fade * 0.85}} /> : null}
      <Svg>
        {errRed > 0 ? <rect x={CX + 8} y={ly(3)} width={1050} height={LH} fill={rgba(C.red, 0.18 * errRed)} /> : null}
        {sweep >= 0 ? <g>
          <line x1={CX - 10} y1={sweep} x2={CX + 1070} y2={sweep} stroke={C.gold} strokeWidth={4} />
          <rect x={CX + 1078} y={sweep - 18} width={170} height={36} rx={8} fill={rgba(C.gold, 0.15)} stroke={C.gold} strokeWidth={2} />
          <Tx x={CX + 1163} y={sweep + 8} s={22} c={C.gold}>preprocessor</Tx>
        </g> : null}
        {sw2 >= ly(3) ? <path d={`M${CX - 30},${ly(3) + 4} q-30,${LH / 2} 0,${LH - 8}`} fill="none" stroke={C.gold} strokeWidth={3} opacity={S.ease('38.27s', 10, 20)} /> : null}
        {S.on('23.71s') ? <g opacity={S.ease('23.71s', 12) * 0.5}>
          <rect x={1520} y={640} width={260} height={80} rx={14} fill="none" stroke={C.dim} strokeWidth={3} strokeDasharray="10 8" />
          <Tx x={1650} y={690} s={28} c={C.dim}>compiler</Tx>
        </g> : null}
      </Svg>
      {/* build chip and note */}
      <In at="11.44s" x={1400} y={400}>
        <div style={{padding: '12px 24px', borderRadius: 14, border: `3px solid ${C.lilac}`, background: rgba(C.lilac, 0.15), fontFamily: MONO, fontSize: 34, fontWeight: 700, color: C.text}}>PRODUCTION = {chip1 ? '1' : '0'}</div>
      </In>
      <Lb at="12.40s" x={1400} y={480} w={460} s={26} c={C.teal} wrap dim="31.11s">nothing in the product calls LogInternalState()</Lb>
      <Lb at="31.11s" x={1400} y={570} s={26} c={C.dim} out="38.27s">… doesn't matter</Lb>
      {/* terminal strip */}
      {S.on('27.15s') ? <div style={{position: 'absolute', left: CX, top: 640, width: 1060, padding: '10px 20px', boxSizing: 'border-box', borderRadius: 12, background: '#070a0e', border: `2px solid ${C.line}`, fontFamily: MONO, fontSize: 24, fontWeight: 700, color: C.red, opacity: S.ease('27.15s', 10) * (1 - S.ease('38.27s', 10))}}>
        error: "Internal state of logging protected!"
      </div> : null}
      <Lb at="27.15s" d={8} x={1200} y={760} s={30} c={C.red} out="38.27s">✗ production build</Lb>
      <Lb at="40.35s" x={1200} y={760} s={30} c={C.green}>✓ development build</Lb>
      <Lb at="33.47s" x={CX} y={740} s={32} c={C.text}>the back door can't ship by accident</Lb>
      <Lb at="36.67s" x={CX + 700} y={740} s={30} c={C.dim} out="38.27s">take it out</Lb>
      <Lb at="15.68s" x={CX} y={850} s={40} c={C.text}>Does the production build succeed?</Lb>
      <Lb at="20.43s" x={CX} y={920} s={44} c={C.red} dim="38.27s">No.</Lb>
      <Ring x={1760} y={190} />
    </>
  );
};
