import React from 'react';
import {art} from './assets';
import {boardOffset, captions, curve, introFrames, introLift, parallax, propFrames} from './timing';

function Photo({file, x, y, w, h}) {
  return <image href={art(file)} x={x} y={y} width={w} height={h} preserveAspectRatio="none"/>;
}

function Type({x, y, width, size, face, children, ...rest}) {
  return <text x={x} y={y} fontFamily={face} fontSize={size} textLength={width}
    lengthAdjust="spacingAndGlyphs" xmlSpace="preserve" {...rest}>{children}</text>;
}

function TitleWord({frame, word, x, y, size, width, travel, rise, skew}) {
  const dx = curve(frame, [0,3,6,9,12,15,18,21,24,27,34,48], travel);
  const lift = introLift(frame);
  const dy = lift + curve(frame, [0,4,10,18,34], rise);
  const blur = curve(frame, [0,5,10,17], [5,2.8,0.8,0]);
  return <g transform={`translate(${x+dx} ${y+dy}) skewX(${skew})`}
    style={{filter: blur ? `blur(${blur}px)` : undefined}}>
    <Type x={0} y={0} width={width} size={size} face="Song" stroke="currentColor" strokeWidth={1.7} paintOrder="stroke">{word}</Type>
  </g>;
}

function Opening({frame}) {
  const y = introLift(frame);
  const drift = curve(frame,[0,18,34,54],[11,6,0,-3]);
  const move = (values) => curve(frame,introFrames,values);
  const englishY = y + curve(frame,[0,6,12,18,34],[-69,-38,-17,-3,0]);
  const angle = curve(frame,[0,10,18,26,34,50],[1,2.1,3.4,2.4,0,0]);
  const typedWidth = curve(frame,[0,3,6,9,12,15,18,20],[28,83,125,202,254,319,380,402]);
  const leftGearY = move([33,25,21,18,15,12,11,10,9,8,6,2,-6,-19,-43,-77,-133,-217,-328,-412,-493]);
  const rightGearY = move([122,78,54,36,22,10,0,-8,-16,-24,-32,-42,-54,-72,-98,-134,-190,-276,-386,-472,-553]);
  const leftHandY = move([107,84,65,56,46,38,32,28,24,18,14,6,-6,-24,-48,-84,-138,-224,-334,-418,-499]);
  const rightHandY = move([224,194,158,128,106,86,70,54,42,30,20,6,-10,-32,-58,-98,-154,-242,-352,-437,-517]);
  return <g fill="#141317">
    <path transform={`translate(${465+drift} ${321+y})`} d="M 0 0 v 550" stroke="url(#guide-ink)" strokeWidth="1.5" strokeDasharray="2 3"/>
    <TitleWord frame={frame} word="长" x={198} y={259} size={192} width={120} skew={0}
      travel={[-209,-134,-92,-62,-40,-24,-12,-4,0,2,0,-2]} rise={[25,10,2,0,0]}/>
    <TitleWord frame={frame} word="链路" x={316} y={295} size={138} width={263} skew={-10}
      travel={[14,12,12,10,10,8,8,6,4,4,0,-2]} rise={[4,2,1,0,0]}/>
    <TitleWord frame={frame} word="测试" x={575} y={248} size={92} width={184} skew={-10}
      travel={[54,40,30,22,16,12,8,6,4,2,0,-2]} rise={[-19,-11,-4,-3,0]}/>
    <g transform={`translate(${148+drift} ${307+englishY}) rotate(${angle})`}>
      <clipPath id="typewriter"><rect x="-3" y="-66" width={typedWidth} height="89"/></clipPath>
      <Type x={0} y={0} width={393} size={55} face="CondensedItalic" fill="#a6002c" clipPath="url(#typewriter)">Long link testing</Type>
    </g>
    <Photo file="left-palm.webp" x={-40+drift} y={388+leftHandY} w={350} h={148}/>
    <Photo file="right-palm.webp" x={511+drift*0.65} y={346+rightHandY} w={489} h={189}/>
    <Photo file="steel-gear.webp" x={148+drift} y={298+leftGearY} w={133} h={130}/>
    <Photo file="steel-gear.webp" x={553+drift-6} y={260+rightGearY} w={182} h={177}/>
  </g>;
}

const layers = [
  ['highLeft','high-left.webp',0,112,142,148],
  ['highRight','high-right.webp',827,163,173,213],
  ['rightHand','score-right-hand.webp',716,422,284,116],
  ['lowRight','low-right.webp',738,344,130,110],
  ['leftHand','score-left-hand.webp',-40,410,299,130],
  ['lowLeft','low-left.webp',54,293,164,154],
];

function Props({frame, foreground}) {
  const [cameraX] = boardOffset(frame);
  return layers.filter(([key]) => (key === 'lowLeft') === foreground).map(([key,file,x,y,w,h]) =>
    <Photo key={key} file={file} x={x + cameraX + 16}
      y={y + curve(frame,propFrames,parallax[key])} w={w} h={h}/>);
}

// Each glyph enters from below its baseline. Widths are fixed for the full word,
// so completing a number never makes the preceding digits jump sideways.
function Reveal({frame, start, x, baseline, word, widths, face, size, stagger=1.15}) {
  let advance = 0;
  const chars = [...word];
  return <g>{chars.map((letter, i) => {
    const left = x + advance;
    advance += widths[i];
    const age = frame - start - i*stagger;
    if (age < 0 || letter === ' ') return null;
    const k = Math.min(age/4.2,1);
    const dy = 19 * (1-k)**2;
    return <Type key={i} x={left} y={baseline+dy} width={widths[i]} size={size}
      face={face} opacity={Math.min(1,0.48+k*1.7)}>{letter}</Type>;
  })}</g>;
}

function Scorecard({frame}) {
  const [x, y] = boardOffset(frame);
  const yellow = curve(frame,[103,104,105,106,108,110,113,117,122,128,135],[0,4,19,42,106,154,190,216,237,249,256]);
  return <g transform={`translate(${x} ${y})`} fill="#131217">
    <path d="M 481 -620 V 141" stroke="#565055" strokeWidth="1.4" strokeDasharray="2 3"/>
    <Type x={204} y={173} width={342} size={49} face="SerifItalic">SWE Marathon</Type>
    <g transform="translate(549 173) skewX(-10)"><Type x={0} y={0} width={223} size={44} face="Song">长链路测试</Type></g>
    <rect x={542} y={208} width={yellow} height={133} fill="#dfaf02"/>
    <g stroke="#555056" strokeWidth="0.8">
      <path d="M 200 270 H 798 M 200 341 H 798" stroke="url(#rule-x)"/>
      <path d="M 542 186 V 417" stroke="url(#rule-y)"/>
    </g>
    <Reveal frame={frame} start={51} x={202} baseline={255} word="Kimi K3" widths={[43,16,56,16,13,43,49]} face="Heavy" size={51}/>
    <Reveal frame={frame} start={65} stagger={1.7} x={620} baseline={255} word="42.0" widths={[45,42,15,44]} face="Score" size={51}/>
    <Reveal frame={frame} start={69} x={202} baseline={325} word="Fable 5" widths={[36,35,37,16,36,11,53]} face="Heavy" size={51}/>
    <Reveal frame={frame} start={82} stagger={1.5} x={620} baseline={325} word="35.0" widths={[45,42,15,44]} face="Score" size={51}/>
    <Reveal frame={frame} start={89} x={203} baseline={394} word="GPT-5.6Sol" widths={[29,26,24,17,26,11,25,25,26,14]} face="Condensed" size={50} stagger={0.85}/>
    <Reveal frame={frame} start={104} stagger={1.45} x={620} baseline={394} word="39.0" widths={[45,42,15,44]} face="Score" size={51}/>
  </g>;
}

export function Scene({frame}) {
  const [,line,width] = captions.findLast(([start]) => frame >= start);
  return <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="1920" height="1080">
    <defs>
      <linearGradient id="guide-ink" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="380"><stop stopColor="#514d50"/><stop offset=".7" stopColor="#514d50" stopOpacity=".7"/><stop offset="1" stopColor="#514d50" stopOpacity="0"/></linearGradient>
      <linearGradient id="rule-x" gradientUnits="userSpaceOnUse" x1="200" y1="0" x2="798" y2="0"><stop stopColor="#555056" stopOpacity="0"/><stop offset=".45" stopColor="#555056" stopOpacity=".42"/><stop offset="1" stopColor="#555056" stopOpacity="0"/></linearGradient>
      <linearGradient id="rule-y" x1="0" x2="0" y1="186" y2="417" gradientUnits="userSpaceOnUse"><stop stopColor="#555056" stopOpacity="0"/><stop offset=".5" stopColor="#555056" stopOpacity=".44"/><stop offset="1" stopColor="#555056" stopOpacity="0"/></linearGradient>
    </defs>
    {frame===239 ? <Photo file="host-cut.jpg" x={0} y={0} w={960} h={540}/> : <>
      <Photo file="paper.jpg" x={0} y={0} w={960} h={540}/>
      {frame < 63 && <Opening frame={frame}/>}
      {frame >= 46 && <><Props frame={frame} foreground={false}/><Scorecard frame={frame}/><Props frame={frame} foreground/></>}
      <Type x={480} y={502} width={width} size={33} face="Caption" fill="#fcfaf7" textAnchor="middle"
        style={{filter:'drop-shadow(0.5px 1px 1.2px #4b4849)'}}>{line}</Type>
    </>}
  </svg>;
}
