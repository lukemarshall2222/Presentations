// Chapters 4 and 5: Talking to the world (S0401–S0403) and Close (S0501).
import React from 'react';
import {cylinder} from '@remotion/effects/cylinder';
import {evolve} from '@remotion/effects/evolve';
import {C, FONT, MONO, In, H, rgba, useS} from '../kit';
import {Session, Exchange, Fx, Mono, Cap, Illus, paintML, lerp, ERRC, TYC, VALC, KWC, output, wordAt} from '../motifs';
import {Frame, Machine, Listing, Zoom, rowY, frameH, LINTEL, FUNC, SIGC} from '../mod5';
import {PROGRAMS} from '../programs';
import {runAll, ex, same, Pill} from './common';

// ---------------------------------------------------------------- S0401 Character streams
const TEXT = 'hello\nworld\n';            // illustration
const cellOf = (ch: string) => ch === '\n' ? '\\n' : ch;
const PRIMS: [string, string, string][] = [
  ['prims', 'stdIn, stdOut', 'the terminal'],
  ['prims', 'openIn, openOut', 'connect a file (raise Io if they can\'t)'],
  ['inputN', 'inputN(s, n)', 'up to n characters; fewer at the end'],
  ['lookahead', 'lookahead(s)', 'peek at the next character, don\'t take it'],
  ['end', 'endOfStream(s)', 'is anything left?'],
  ['end', 'inputLine(s)', 'a line, up to the newline'],
  ['end', 'output(s, str)', 'write'],
  ['end', 'closeIn, closeOut', 'close; writing to a closed stream raises Io'],
  ['print', 'print str', 'output(stdOut, str)'],
  ['use', 'use "file.sml"', 'load a file as if it were typed in'],
];
export const S0401: React.FC = () => {
  const S = useS();
  const CW = 64, Y = 430, EDGE = 1000;
  // the strip advances in steps: three characters torn off by inputN, the end brought into view by endOfStream
  const taken = S.on('inputN') ? 3 : 0;
  const shift = S.ease('inputN', 20) * 3 + S.ease('end', 30) * 6;
  const spin = S.f * 2.2 + shift * 40;
  const look = S.on('lookahead') ? Math.sin(Math.min(1, S.lin('lookahead', 40, 6)) * Math.PI) : 0;
  const tear = S.ease('inputN', 26, 18);
  const wind = S.ease('print', 40);
  const chars = TEXT.split('');
  return (
    <>
      <H>Character streams</H>
      {/* the producer: the strip curves round a roller (the cylinder) and feeds right, past the reading edge */}
      <In at="roll" x={0} y={0} w={1920} h={600} from="fade">
        <Fx x={120} y={336} w={300} h={260} effects={[cylinder({radius: 105, rotation: spin % 360, position: [0.5, 0.5], shading: 0.45})]}>
          <div style={{position: 'absolute', inset: 0, background: '#efe9d8', display: 'flex', alignItems: 'center', fontFamily: MONO, fontSize: 40, fontWeight: 700, color: '#1d2338', letterSpacing: 6, whiteSpace: 'pre', paddingLeft: 6}}>
            {'hello\\nworld\\n hello\\nworld'}
          </div>
        </Fx>
        <Cap x={120} y={600} w={300} s={24} center>producer</Cap>
        {chars.map((ch, i) => {
          const x = 420 + (i - shift) * CW;
          const isTaken = i < taken;
          const ty = isTaken ? -110 * tear : i === 3 && !isTaken ? -40 * look : 0;
          if (x < 400 && !isTaken) return null;
          const xx = isTaken ? lerp(420 + i * CW, 1060 + i * (CW + 6), tear) : x;
          return (
            <div key={i} style={{position: 'absolute', left: xx, top: Y + ty, width: CW - 4, height: 72, background: '#efe9d8', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 34, fontWeight: 700, color: '#1d2338', opacity: i === 3 && look ? 1 - 0.5 * look : 1, boxShadow: i === 3 && look ? `0 0 20px ${rgba(C.gold, look)}` : undefined}}>{cellOf(ch)}</div>
          );
        })}
        {/* the strip's end */}
        {S.on('end') ? <div style={{position: 'absolute', left: 420 + (chars.length - shift) * CW, top: Y - 6, width: 8, height: 84, background: C.amber, opacity: S.lin('end', 10, 20)}} /> : null}
        <div style={{position: 'absolute', left: EDGE, top: Y - 40, width: 5, height: 150, background: C.teal}} />
        <Cap x={EDGE - 100} y={Y + 120} w={200} s={24} c={C.teal} center>instream</Cap>
        {S.on('inputN') ? <Mono x={1290} y={Y - 92} s={26} c={C.gold} o={S.lin('inputN', 10, 30)}>inputN(s, 3) ⇒ "{TEXT.slice(0, 3)}"</Mono> : null}
        {S.on('lookahead') ? <Mono x={560} y={Y + 110} s={26} c={C.gold} o={S.lin('lookahead', 10, 20)}>lookahead(s) ⇒ SOME #"{TEXT[3]}"</Mono> : null}
        {/* the consumer: an outstream winds a strip onto a smaller roller (plain drawing) */}
        <div style={{position: 'absolute', left: 1660, top: 400, width: 130, height: 130, borderRadius: 65, background: `radial-gradient(circle at 40% 35%, #f6f1e4, #b9b29f)`, border: '3px solid #8d8775', transform: `rotate(${S.f * 3}deg)`}}><div style={{position: 'absolute', left: 58, top: 8, width: 8, height: 30, background: '#8d8775', borderRadius: 4}} /></div>
        <Cap x={1575} y={545} w={300} s={24} center>consumer · outstream</Cap>
        {S.on('print') ? 'hi\\n'.split('').filter((_, i) => i < 3).map((ch, i) => {
          const p = Math.min(1, wind * 1.3 - i * 0.12);
          return <div key={i} style={{position: 'absolute', left: lerp(1400 + i * 58, 1660, Math.max(0, p)), top: 432, width: 54, height: 66, background: '#efe9d8', borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 30, fontWeight: 700, color: '#1d2338', opacity: p >= 1 ? 0 : 1, transform: `scale(${1 - 0.5 * Math.max(0, p)})`}}>{['h', 'i', '\\n'][i]}</div>;
        }) : null}
        {S.on('print') ? <Mono x={1400} y={Y + 110} s={26} c={C.gold} o={S.lin('print', 10)}>print "hi\n"</Mono> : null}
        <Illus x={1640} y={250} />
      </In>
      {/* the primitives, today's names (TextIO) */}
      <div style={{position: 'absolute', left: 100, top: 640, width: 1720, display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: 40, rowGap: 6}}>
        {PRIMS.map(([k, name, gloss], i) => {
          const order = ['prims', 'inputN', 'lookahead', 'end', 'print', 'use'];
          const on = S.on(k);
          const cur = on && order.indexOf(k) === Math.max(...order.filter(o => S.on(o)).map(o => order.indexOf(o)));
          const col = i < 5 ? 0 : 1, row = i % 5;
          return (
            <div key={name} style={{gridColumn: col + 1, gridRow: row + 1, opacity: on ? S.lin(k, 10) : 0, display: 'flex', gap: 18, alignItems: 'baseline', padding: '6px 14px', borderRadius: 10, background: cur ? rgba(C.teal, 0.12) : undefined, borderLeft: `5px solid ${cur ? C.teal : 'transparent'}`}}>
              <span style={{fontFamily: MONO, fontSize: 27, fontWeight: 700, color: C.text, whiteSpace: 'pre', minWidth: 290}}>{name}</span>
              <span style={{fontFamily: FONT, fontSize: 24, fontWeight: 500, color: C.dim}}>{gloss}</span>
            </div>
          );
        })}
      </div>
      <Cap x={100} y={990} w={1720} s={20} o={S.lin('prims', 10, 30)}>names in early Standard ML: std_in, std_out, open_in, input, end_of_stream, input_line, io_failure</Cap>
    </>
  );
};

// ---------------------------------------------------------------- S0402 Hanoi, out loud
const sHn = runAll(new Session(), PROGRAMS.hanoi);
output();
sHn.run('tower_of_hanoi(3);');
const HANOI = output().split('\n').filter(Boolean);
const DISKS = HANOI.map(l => +/^Move (\d+)/.exec(l)![1]);
const lowBit = (k: number) => Math.log2(k & -k) + 1;
same(DISKS.join(','), [1, 2, 3, 4, 5, 6, 7].map(lowBit).join(','), 'each line moves the disk named by the lowest set bit');
same(String(HANOI.length), String(2 ** 3 - 1), '7 moves');
const PRINT_LINE = PROGRAMS.hanoi.split('\n').find(l => l.includes('print ('))!.trim().replace(/^else \(/, '');
export const S0402: React.FC = () => {
  const S = useS();
  const t0 = S.at('lines', 50), t1 = S.at('seven', -8);
  const shown = Math.max(0, Math.min(7, Math.floor((S.f - t0) / ((t1 - t0) / 7)) + 1));
  const k = S.f >= t0 ? shown : 0;
  return (
    <>
      <H>Hanoi, out loud</H>
      <In at="lines" x={100} y={250} w={1720} from="fade">
        <div style={{fontFamily: MONO, fontSize: 25, whiteSpace: 'pre'}}>{paintML(PRINT_LINE)}</div>
      </In>
      <In at="lines" d={10} x={100} y={320} w={900} h={620} from="up">
        <div style={{width: '100%', height: '100%', boxSizing: 'border-box', borderRadius: 18, background: '#070b16', border: `2px solid ${rgba(C.slate, 0.45)}`, padding: '22px 30px', fontFamily: MONO, fontSize: 34, lineHeight: 1.5, color: '#cfe8d6', whiteSpace: 'pre'}}>
          <div style={{color: C.dim}}>- tower_of_hanoi(3);</div>
          {HANOI.slice(0, k).map((l, i) => <div key={i} style={{color: i === k - 1 ? '#ffffff' : '#cfe8d6'}}>{l}</div>)}
        </div>
      </In>
      {/* the 3-bit counter: once per line; its lowest set bit is the disk that line moves */}
      <In at="lines" d={20} x={1160} y={360} w={700} from="fade">
        <div style={{display: 'flex', gap: 18}}>
          {[2, 1, 0].map(b => {
            const on = (k >> b) & 1, low = k > 0 && lowBit(k) === b + 1;
            return <div key={b} style={{width: 140, height: 160, borderRadius: 20, border: `4px solid ${low ? C.gold : rgba(C.slate, 0.6)}`, background: low ? rgba(C.gold, 0.18) : rgba(C.panel, 0.8), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 96, fontWeight: 800, color: low ? C.gold : on ? C.text : C.dim}}>{on}</div>;
          })}
        </div>
        <div style={{display: 'flex', gap: 18, marginTop: 10}}>{[3, 2, 1].map(d => <div key={d} style={{width: 140, textAlign: 'center', fontFamily: FONT, fontSize: 22, color: C.dim}}>bit {d}</div>)}</div>
      </In>
      {S.on('count') ? <Cap x={1160} y={600} w={660} s={30} c={C.text} o={S.lin('count', 10)}>the lowest bit that's set names the disk: {k > 0 ? <span style={{fontFamily: MONO, color: C.gold, fontWeight: 800}}>disk {lowBit(k)}</span> : null}</Cap> : null}
      {S.on('seven') ? <Cap x={1160} y={720} w={660} s={44} c={C.gold} wt={800} o={S.lin('seven', 10)}>{HANOI.length} moves = 2³ − 1</Cap> : null}
    </>
  );
};

// ---------------------------------------------------------------- S0403 A chess board
const sB = runAll(new Session(), PROGRAMS.board);
output();
sB.run('printboard([(1,2),(2,4),(3,1),(4,3)], 4, TextIO.stdOut);');
const BOARD = output().split('\n').filter(Boolean);
const PLACE: [number, number][] = [[1, 2], [2, 4], [3, 1], [4, 3]];
PLACE.forEach(([r, c]) => same(BOARD[r - 1].slice((c - 1) * 3, c * 3), ' Q ', `queen at ${r},${c}`));
export const S0403: React.FC = () => {
  const S = useS();
  const BX = 300, BY = 380, CS = 132;
  const rowT = (i: number) => wordAt('S0403', 'row', 2 + i);
  return (
    <>
      <H>A chess board</H>
      <In at="board" x={BX} y={270} w={900} from="fade">
        <div style={{fontFamily: MONO, fontSize: 34, fontWeight: 700, whiteSpace: 'pre'}}>
          <span style={{color: C.dim}}>[</span>
          {PLACE.map(([r, c], i) => {
            const lit = S.f >= rowT(i) ? 1 : 0;
            return <span key={i}><span style={{color: lit ? C.gold : C.text, textShadow: lit ? `0 0 14px ${rgba(C.gold, 0.8)}` : undefined}}>({r},{c})</span>{i < 3 ? <span style={{color: C.dim}}>,</span> : null}</span>;
          })}
          <span style={{color: C.dim}}>]</span>
        </div>
      </In>
      <In at="board" d={8} x={BX - 10} y={BY - 10} w={CS * 4 + 20} h={CS * 4 + 20} from="fade">
        <div style={{position: 'absolute', inset: 0, borderRadius: 14, border: `3px solid ${rgba(C.slate, 0.7)}`, background: '#070b16'}} />
        {Array.from({length: 16}, (_, i) => <div key={i} style={{position: 'absolute', left: 10 + (i % 4) * CS, top: 10 + Math.floor(i / 4) * CS, width: CS, height: CS, background: ((i % 4) + Math.floor(i / 4)) % 2 ? rgba(C.slate, 0.1) : 'transparent'}} />)}
      </In>
      {/* each row appears as printboard writes it */}
      {BOARD.map((line, i) => {
        if (S.f < rowT(i)) return null;
        const p = Math.min(1, (S.f - rowT(i)) / 24);
        return (
          <Fx key={i} x={BX} y={BY + i * CS} w={CS * 4} h={CS} effects={[evolve({progress: p, direction: 'left', feather: 0.15})]}>
            <div style={{position: 'absolute', inset: 0, display: 'flex'}}>
              {[0, 1, 2, 3].map(c => {
                const cell = line.slice(c * 3, c * 3 + 3);
                const q = cell.trim() === 'Q';
                return <div key={c} style={{width: CS, height: CS, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: q ? 76 : 60, fontWeight: 800, color: q ? C.gold : C.dim, whiteSpace: 'pre'}}>{cell}</div>;
              })}
            </div>
          </Fx>
        );
      })}
      <Listing x={960} y={380} w={900} code={PROGRAMS.board} s={18} at="board" d={14} lh={1.4} />
    </>
  );
};

// ---------------------------------------------------------------- S0501 Parts, plugged together
const CHAIN = ['SymbolFun', 'SymbolTableFun', 'AbstSyntaxFun', 'ParserFun'];
export const S0501: React.FC = () => {
  const S = useS();
  const ap = (i: number) => S.ease('apply', 16, i * 16);
  const merge = S.ease('apply', 30, 70);
  const box = S.ease('box', 30);
  const MY = 560, MW = 300, MH = 150;
  const mx = (i: number) => 140 + i * 420;
  return (
    <>
      <H>Parts, plugged together</H>
      {/* callback: the opaque panel */}
      <In at="panel" x={130} y={250} w={620} from="up">
        <div style={{position: 'relative', width: 520, height: frameH(2)}}>
          <Frame x={0} y={0} w={520} name="S :> SIG" rows={[{id: 't', kind: 'type', name: 't', def: 'int'}, {id: 'x', kind: 'val', name: 'x', value: 'fn', type: 'S.t -> S.t'}]} />
          <div style={{position: 'absolute', left: 12, top: LINTEL + 4, width: 496, height: frameH(2) - LINTEL - 10, borderRadius: '0 0 12px 12px', background: 'linear-gradient(180deg, #04060d, #56617f)'}} />
          <Mono x={30} y={rowY(0, 0) + 10} s={27}><span style={{color: KWC}}>type </span>t</Mono>
          <Mono x={30} y={rowY(0, 1) + 10} s={27}>x<span style={{color: C.dim}}> : </span><span style={{color: TYC}}>S.t -&gt; S.t</span></Mono>
        </div>
      </In>
      <In at="panel" d={10} x={700} y={300} w={800} from="fade"><Cap x={0} y={0} w={800} s={30} c={C.text}>an abstraction hides what the signature doesn't say</Cap></In>
      {S.on('box') ? <div style={{position: 'absolute', left: lerp(110, 90, box), top: lerp(MY - 40, MY - 90, box), width: lerp(1700, 1740, box), height: lerp(MH + 80, MH + 200, box), borderRadius: 30, border: `4px dashed ${rgba(SIGC, 0.9 * box)}`, background: rgba(SIGC, 0.06 * box)}}>
        <div style={{position: 'absolute', left: 30, top: 8, fontFamily: MONO, fontSize: 30, fontWeight: 700, color: C.text, opacity: box}}>structure Parser : PARSER</div>
      </div> : null}
      {CHAIN.map((n, i) => (
        <Machine key={n} x={mx(i)} y={MY} w={MW} h={MH} name={n} inSig="" inSlots={i === 0 ? [] : [['', 'sym', 'sym', 'pcs'][i]]} outSlots={[['sym', 'tab', 'syn', 'par'][i]]} at="machines" d={i * 8} s={26} glow={S.on('apply') ? ap(i) * (1 - S.lin('box', 20)) : 0} />
      ))}
      {S.on('apply') ? <svg width={1920} height={1080} style={{position: 'absolute', left: 0, top: 0}}>
        {[0, 1, 2].map(i => { const p = ap(i + 1); const x1 = mx(i) + MW + 6, x2 = mx(i + 1) - 64; return p > 0 ? <line key={i} x1={x1} y1={MY + MH / 2} x2={lerp(x1, x2, p)} y2={MY + MH / 2} stroke={C.gold} strokeWidth={6} strokeLinecap="round" /> : null; })}
      </svg> : null}
      {/* callback: the two Symbol sub-boxes merge */}
      {S.on('apply', 50) ? [1, 2].map(i => (
        <div key={i} style={{position: 'absolute', left: lerp(mx(i) + 60, (mx(1) + mx(2)) / 2 + 60 + 0 * i, merge), top: MY + MH + 30, width: 180, height: 56, borderRadius: 12, border: `3px solid ${C.violet}`, background: rgba(C.violet, 0.14), display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontSize: 22, fontWeight: 700, opacity: (i === 2 && merge > 0.98 ? 0 : 1) * S.lin('apply', 8, 50)}}>Symbol</div>
      )) : null}
      {S.on('box') ? <Cap x={(mx(1) + mx(2)) / 2 + 270} y={MY + MH + 42} w={420} s={24} c={C.violet} o={S.lin('box', 10)}>shared: one Symbol</Cap> : null}
      <In at="answer" x={130} y={900} w={1660} from="up">
        <div style={{fontFamily: FONT, fontSize: 38, fontWeight: 700, color: C.text, lineHeight: 1.3}}>Write each part as a function of the parts it needs. Building the program is applying them, and <span style={{color: C.gold}}>sharing</span> says which pieces must be the same.</div>
      </In>
    </>
  );
};
