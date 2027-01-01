import React from 'react';
import {AbsoluteFill, Audio, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';

type SceneIndex = 0 | 1 | 2 | 3 | 4 | 5;
const BEATS = [
  {start: 0, end: 90, caption: 'Raat ke teen baje...\npayal kiski baji?'},
  {start: 90, end: 180, caption: 'Darwaza toh maine andar se lock kiya tha.'},
  {start: 180, end: 300, caption: 'Beta... darwaza kholo. Main Ammi hoon.'},
  {start: 300, end: 420, caption: 'Aap meri Ammi nahi ho!'},
  {start: 420, end: 510, caption: 'Maine neeche dekha... unke pair ulte the.'},
  {start: 510, end: 600, caption: 'Phir darwaza... khud khulne laga.'},
] as const;

const clamp = {extrapolateLeft: 'clamp' as const, extrapolateRight: 'clamp' as const};

const Room: React.FC<{doorOpen?: number; shadow?: boolean; lantern?: boolean}> = ({doorOpen = 0, shadow = false, lantern = true}) => (
  <>
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#17263c"/><stop offset=".58" stopColor="#0a172a"/><stop offset="1" stopColor="#050a14"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#192033"/><stop offset="1" stopColor="#05070d"/>
      </linearGradient>
      <linearGradient id="doorWood" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#07172b"/><stop offset=".45" stopColor="#17416a"/><stop offset="1" stopColor="#07172b"/>
      </linearGradient>
      <radialGradient id="amberGlow">
        <stop offset="0" stopColor="#ffbd62" stopOpacity=".78"/><stop offset=".35" stopColor="#e8912d" stopOpacity=".25"/><stop offset="1" stopColor="#e8912d" stopOpacity="0"/>
      </radialGradient>
      <radialGradient id="vignette">
        <stop offset=".48" stopColor="#05070d" stopOpacity="0"/><stop offset="1" stopColor="#02040a" stopOpacity=".94"/>
      </radialGradient>
      <linearGradient id="redCloth" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#c34a2c"/><stop offset=".5" stopColor="#8f1d12"/><stop offset="1" stopColor="#4b100f"/>
      </linearGradient>
      <linearGradient id="tealCloth" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#267d7c"/><stop offset=".5" stopColor="#0f5b63"/><stop offset="1" stopColor="#05252e"/>
      </linearGradient>
      <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f0c6a2"/><stop offset=".58" stopColor="#c98969"/><stop offset="1" stopColor="#835044"/>
      </linearGradient>
      <linearGradient id="ghostSkin" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#eadfca"/><stop offset=".6" stopColor="#aaa393"/><stop offset="1" stopColor="#4b5558"/>
      </linearGradient>
      <filter id="softGlow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="46"/></filter>
      <filter id="hairShadow" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="13"/></filter>
    </defs>
    <rect width="1080" height="1920" fill="#05070d"/>
    <path d="M0 0H1080V1450L0 1510Z" fill="url(#wall)"/>
    <path d="M0 1520L1080 1450V1920H0Z" fill="url(#floor)"/>
    <path d="M0 400L1080 290M0 1460L1080 1395" stroke="#5b6270" strokeOpacity=".12" strokeWidth="8"/>
    <path d="M0 0V1500M1078 0V1460" stroke="#8290a0" strokeOpacity=".08" strokeWidth="10"/>
    <g opacity=".28">
      <path d="M85 340l110 -22M320 260l90 -18M70 1040l140 -28M420 1380l120 -22M905 290l110 -24" stroke="#9a8b78" strokeWidth="4"/>
      <path d="M190 670l55 -13M760 970l85 -20M300 1200l70 -12" stroke="#6b6a68" strokeWidth="6"/>
    </g>
    {lantern && <>
      <circle cx="145" cy="630" r="360" fill="url(#amberGlow)" filter="url(#softGlow)"/>
      <g transform="translate(145 500)">
        <path d="M-30 0H30L24 135H-24Z" fill="#1b1820" stroke="#b77c3d" strokeWidth="8"/>
        <rect x="-21" y="36" width="42" height="74" rx="10" fill="#e8912d" opacity=".65"/>
        <path d="M0 30C-35 65 -12 90 0 112C15 85 32 62 0 30Z" fill="#ffd58b"/>
        <path d="M-53 0H53M-44 140H44" stroke="#7d522e" strokeWidth="12"/>
      </g>
    </>}
    <g opacity=".55">
      <path d="M40 1470V1320L380 1320V1470Z" fill="#070d18" stroke="#24364d" strokeWidth="12"/>
      <path d="M75 1370H345M210 1328V1465" stroke="#213247" strokeWidth="8"/>
    </g>
    {/* Charpai silhouette */}
    <g opacity=".45" transform="translate(70 1540)">
      <path d="M0 0H390L430 110H-35Z" fill="#241b1a" stroke="#72523b" strokeWidth="13"/>
      <path d="M-8 20L390 20M-16 48L405 48M-24 76L417 76" stroke="#9c7650" strokeOpacity=".45" strokeWidth="5"/>
      <path d="M15 95V285M360 95V285" stroke="#5c4030" strokeWidth="22"/>
    </g>
    {/* Door recess */}
    <rect x="555" y="365" width="470" height="1125" fill="#02050b" stroke="#4b3a2d" strokeWidth="30"/>
    <rect x="580" y="395" width="420" height="1060" fill="#020812"/>
    {doorOpen > 0 && <path d="M580 395H1000V1455H580Z" fill="#010207"/>}
    <g transform={`rotate(${-doorOpen} 590 410)`}>
      <rect x="590" y="410" width="390" height="1035" rx="5" fill="url(#doorWood)" stroke="#263d53" strokeWidth="20"/>
      {Array.from({length: 6}).map((_, i) => <g key={i}>
        <rect x={610 + i * 61} y="440" width="42" height="975" fill="#0a2037" opacity=".8"/>
        <path d={`M${616 + i * 61} 455V1400`} stroke="#7390a4" strokeOpacity=".15" strokeWidth="5"/>
      </g>)}
      <path d="M590 580H980M590 1320H980" stroke="#31516a" strokeWidth="22" opacity=".75"/>
      <circle cx="925" cy="930" r="24" fill="#d39b4f"/><circle cx="925" cy="930" r="9" fill="#533a27"/>
      <rect x="590" y="410" width="390" height="1035" fill="none" stroke="#6e523e" strokeWidth="12"/>
    </g>
    {shadow && <g opacity=".9">
      <path d="M585 1430Q750 1365 950 1435L980 1470H570Z" fill="#010207"/>
      <path d="M790 1430Q845 1370 910 1438" stroke="#05070d" strokeWidth="34" strokeLinecap="round"/>
    </g>}
    <rect width="1080" height="1920" fill="url(#vignette)"/>
  </>
);

const Hero: React.FC<{scale?: number; x?: number; y?: number; scared?: boolean}> = ({scale = 1, x = 520, y = 950, scared = true}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    {/* long black hair silhouette */}
    <path d="M-300 -260Q-360 -570 -80 -650Q210 -720 325 -440Q410 -130 305 410L220 645L125 375L70 660L-80 420L-190 660L-250 320Z" fill="#08090d"/>
    {/* red dupatta */}
    <path d="M-360 130Q-250 -60 -110 -90Q30 -160 190 -70Q330 30 390 300L460 760H-440Z" fill="url(#redCloth)" stroke="#5a1712" strokeWidth="16"/>
    <path d="M-320 230Q-190 100 -50 60M-300 320Q-120 200 20 170M220 95Q310 175 370 370" stroke="#e88d61" strokeOpacity=".28" strokeWidth="12" fill="none"/>
    {/* face */}
    <path d="M-214 -320Q-205 -560 0 -585Q230 -560 220 -315L184 80Q140 260 0 285Q-145 260 -185 75Z" fill="url(#skin)" stroke="#6c4037" strokeWidth="13"/>
    <path d="M-216 -325Q-240 -545 -55 -650Q140 -720 250 -510L210 -295Q140 -420 20 -420Q-110 -410 -216 -325Z" fill="#08090d"/>
    <path d="M-195 -340Q-240 -130 -270 120Q-310 430 -225 620L-145 480L-160 120Z" fill="#08090d"/>
    <path d="M196 -350Q245 -120 265 170Q275 430 220 580L150 390L170 45Z" fill="#08090d"/>
    {/* brows */}
    <path d="M-150 -190Q-85 -260 -20 -210" stroke="#34201d" strokeWidth="24" fill="none" strokeLinecap="round"/>
    <path d="M35 -210Q110 -275 170 -200" stroke="#34201d" strokeWidth="24" fill="none" strokeLinecap="round"/>
    {/* wide frightened eyes */}
    <ellipse cx="-86" cy="-120" rx="70" ry="92" fill="#f5ead8"/>
    <ellipse cx="92" cy="-120" rx="70" ry="92" fill="#f5ead8"/>
    <ellipse cx="-66" cy="-112" rx="27" ry="54" fill="#241c1a"/>
    <ellipse cx="112" cy="-112" rx="27" ry="54" fill="#241c1a"/>
    <circle cx="-75" cy="-137" r="12" fill="#fff"/>
    <circle cx="103" cy="-137" r="12" fill="#fff"/>
    {scared && <path d="M-30 -10Q0 -45 35 -10Q42 60 0 72Q-43 60 -30 -10Z" fill="#4b1c22"/>}
    <path d="M-15 20Q0 7 16 20" stroke="#f2bda1" strokeWidth="8" fill="none"/>
    <path d="M-18 185Q0 166 20 185" stroke="#713a36" strokeWidth="13" fill="none" strokeLinecap="round"/>
    {/* hair strands */}
    <path d="M-238 -260Q-265 30 -212 330M-185 -330Q-210 -40 -168 250M230 -280Q280 20 226 360" stroke="#252126" strokeWidth="15" fill="none" opacity=".8"/>
    <path d="M-270 30Q-295 230 -260 460" stroke="#6c3327" strokeWidth="9" fill="none" opacity=".5"/>
    {/* ear/earring */}
    <circle cx="-214" cy="15" r="28" fill="#bb7d61"/><circle cx="-216" cy="60" r="12" fill="#e8b75e"/>
    <circle cx="218" cy="15" r="28" fill="#bb7d61"/>
  </g>
);

const Creature: React.FC<{scale?: number; x?: number; y?: number; shadowed?: boolean}> = ({scale = 1, x = 790, y = 900, shadowed = false}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-310 80Q-300 -250 -120 -350Q30 -430 230 -250Q350 0 330 690H-360Z" fill="#07090f"/>
    <path d="M-330 170Q-190 20 -35 0Q185 -60 340 170L440 850H-440Z" fill="url(#tealCloth)" stroke="#052b33" strokeWidth="24"/>
    <path d="M-270 220Q-90 110 80 145Q215 185 325 330M-260 345Q-60 250 110 292Q235 325 360 440" stroke="#75a5a0" strokeOpacity=".24" strokeWidth="18" fill="none"/>
    <path d="M-220 -300Q-230 -510 0 -545Q230 -510 220 -250L190 100Q125 280 0 280Q-150 265 -190 90Z" fill="url(#ghostSkin)" stroke="#535450" strokeWidth="16"/>
    {/* hair veil */}
    <path d="M-250 -400Q-365 -190 -265 240L-320 620L-170 470L-130 700L-30 390L70 700L150 400L245 620L260 180Q340 -200 210 -420Z" fill="#07080d"/>
    {shadowed ? <>
      <path d="M-245 -180Q-120 -260 0 -170Q140 -275 245 -150L220 80Q95 40 0 110Q-135 25 -225 95Z" fill="#080a10"/>
    </> : <>
      <ellipse cx="-88" cy="-75" rx="74" ry="53" fill="#f4f0dc"/>
      <ellipse cx="95" cy="-75" rx="74" ry="53" fill="#f4f0dc"/>
      <ellipse cx="-85" cy="-75" rx="20" ry="45" fill="#fdfbf0"/>
      <ellipse cx="98" cy="-75" rx="20" ry="45" fill="#fdfbf0"/>
      <path d="M-180 -165Q-90 -220 -8 -155M10 -155Q100 -220 180 -165" stroke="#514a45" strokeWidth="24" fill="none"/>
      <path d="M-22 8Q0 28 24 8Q35 75 0 85Q-34 70 -22 8Z" fill="#4e3532"/>
      <path d="M-125 150Q-55 105 0 150Q70 105 130 150" stroke="#61544d" strokeWidth="10" fill="none"/>
      {Array.from({length: 6}).map((_,i)=><path key={i} d={`M${-130+i*52} -10l-18 42`} stroke="#7d7366" strokeWidth="5" opacity=".65"/>)}
    </>}
    <path d="M-235 -220Q-280 100 -210 350M-180 -320Q-210 50 -170 420M220 -270Q280 70 225 360" stroke="#242329" strokeWidth="18" fill="none"/>
  </g>
);

const Feet: React.FC = () => (
  <g transform="translate(540 1040)">
    <path d="M-220 -450Q-180 -220 -185 -70L-205 160Q-200 240 -245 300L-360 360Q-395 390 -350 430Q-260 458 -155 410Q-75 370 -100 300L-75 110Q-60 -90 -80 -250L-55 -450Z" fill="#9e7465" stroke="#48352f" strokeWidth="18"/>
    <path d="M80 -450Q70 -230 90 -50L115 155Q100 250 150 300L265 360Q300 390 255 430Q170 460 65 410Q-10 375 10 300L-5 100Q-15 -100 0 -255L-5 -450Z" fill="#9e7465" stroke="#48352f" strokeWidth="18"/>
    <path d="M-290 335Q-400 365 -465 430Q-480 475 -415 500Q-300 530 -170 470Q-95 438 -135 390Z" fill="#d3a68d" stroke="#523a32" strokeWidth="18"/>
    <path d="M230 335Q340 365 405 430Q420 475 355 500Q240 530 110 470Q35 438 75 390Z" fill="#d3a68d" stroke="#523a32" strokeWidth="18"/>
    {/* reversed heel/toe indicators */}
    <path d="M-428 420l-54 18 58 30M368 420l54 18-58 30" stroke="#f0d3bd" strokeWidth="15" strokeLinecap="round" fill="none"/>
    <path d="M-180 -420Q0 -470 180 -420" stroke="#0f5b63" strokeWidth="90" strokeLinecap="round"/>
    <path d="M-130 -390Q0 -330 130 -390" stroke="#2b807b" strokeWidth="20" fill="none"/>
  </g>
);

const Clock: React.FC<{frame: number}> = ({frame}) => (
  <g opacity={interpolate(frame,[0,15],[0,.85],cl)}>
    <text x="920" y="125" fill="#df9b58" fontSize="42" textAnchor="end" fontFamily="Arial" letterSpacing="5">03:00 AM</text>
  </g>
);

const SceneArt: React.FC<{scene: SceneIndex; progress: number; frame: number}> = ({scene, progress, frame}) => {
  const shake = scene === 3 ? Math.sin(frame * .7) * 5 : scene === 0 ? Math.sin(frame * .22) * 2 : 0;
  const zoom = scene === 0 ? interpolate(progress,[0,1],[1.0,1.12],cl)
    : scene === 2 ? interpolate(progress,[0,1],[.92,1.08],cl)
    : scene === 3 ? interpolate(progress,[0,1],[1.0,1.17],cl)
    : scene === 4 ? interpolate(progress,[0,1],[1.0,1.12],cl)
    : scene === 5 ? interpolate(progress,[0,1],[1.0,1.08],cl) : 1;
  const doorOpen = scene === 5 ? interpolate(progress,[0,.8],[0,58],cl) : 0;
  return (
    <svg width="100%" height="100%" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">
      <Room doorOpen={doorOpen} shadow={scene === 1 || scene === 5} lantern={scene !== 4}/>
      <g transform={`translate(${shake} 0) translate(540 960) scale(${zoom}) translate(-540 -960)`}>
        {scene === 0 && <>
          <Hero scale={1.25} x={520} y={1030}/>
          <g opacity=".65"><circle cx="860" cy="1360" r="10" fill="#e8dcc3"/><path d="M850 1360q-40 24 0 48q40 -24 0 -48Z" fill="none" stroke="#e8dcc3" strokeWidth="5"/></g>
        </>}
        {scene === 1 && <>
          <Clock frame={frame}/>
          <path d="M590 1418Q720 1350 990 1410" stroke="#020409" strokeWidth="42" fill="none"/>
          <ellipse cx="790" cy="1430" rx={interpolate(progress,[0,1],[20,180],cl)} ry="20" fill="#010207" opacity=".95"/>
          <path d="M650 1440Q770 1375 965 1435" stroke="#05070d" strokeWidth="22" fill="none"/>
          <g opacity=".8"><circle cx="420" cy="960" r="9" fill="#e8912d"/><circle cx="420" cy="960" r="44" fill="none" stroke="#e8912d" strokeOpacity=".3" strokeWidth="5"/></g>
        </>}
        {scene === 2 && <>
          <Clock frame={frame}/>
          <path d="M620 420H970V1430H620Z" fill="#02040a" opacity=".92"/>
          <Creature scale={.73} x={790} y={880} shadowed/>
          <path d="M700 430Q780 300 875 430" stroke="#0f5b63" strokeWidth="65" fill="none" opacity=".85"/>
          <circle cx="770" cy={interpolate(progress,[0,1],[1080,1120],cl)} r="12" fill="#e8dcc3" opacity=".7"/>
        </>}
        {scene === 3 && <>
          <Creature scale={1.4} x={550} y={1010}/>
          <path d="M0 800Q170 760 260 840" stroke="#05070d" strokeWidth="90" opacity=".4" fill="none"/>
          <circle cx="810" cy="310" r="210" fill="#0f5b63" opacity=".08"/>
        </>}
        {scene === 4 && <>
          <path d="M0 0H1080V600Q540 760 0 600Z" fill="#04070d"/>
          <Feet/>
          <path d="M0 1490Q540 1390 1080 1490V1920H0Z" fill="#05070d" opacity=".55"/>
          <path d="M160 1080L920 1080" stroke="#e8912d" strokeOpacity=".12" strokeWidth="7"/>
        </>}
        {scene === 5 && <>
          <Clock frame={frame}/>
          <path d="M585 400H1000V1450H585Z" fill="#010207" opacity=".98"/>
          <Creature scale={.58} x={790} y={940} shadowed/>
          <path d="M585 400H1000V1450H585Z" fill="#010207" opacity={interpolate(progress,[0,.7,1],[.08,.2,.48],cl)}/>
          <g opacity={interpolate(progress,[0,.45,1],[0,.9,0],cl)}>
            <text x="540" y="1190" textAnchor="middle" fontSize="54" fill="#d5c7b2" fontFamily="Georgia" fontStyle="italic">"Beta..."</text>
          </g>
        </>}
      </g>
      <rect width="1080" height="1920" fill="url(#vignette)" pointerEvents="none"/>
      <rect x="26" y="26" width="1028" height="1868" rx="18" fill="none" stroke="#d9a168" strokeOpacity=".08" strokeWidth="4"/>
    </svg>
  );
};

export const HorrorReel: React.FC = () => {
  const frame = useCurrentFrame();
  const {width} = useVideoConfig();
  const index = Math.min(5, BEATS.findIndex((b) => frame >= b.start && frame < b.end)) as SceneIndex;
  const scene = (index < 0 ? 0 : index) as SceneIndex;
  const beat = BEATS[scene];
  const progress = (frame - beat.start) / (beat.end - beat.start);
  const fade = interpolate(frame,[beat.start,beat.start+8],[0,1],cl);
  const captionFade = interpolate(frame,[beat.end-6,beat.end],[1,0],cl);
  const captionScale = width / 1080;
  return (
    <AbsoluteFill style={{backgroundColor:'#05070d',overflow:'hidden'}}>
      <SceneArt scene={scene} progress={progress} frame={frame}/>
      <AbsoluteFill style={{justifyContent:'flex-end',alignItems:'center',paddingBottom:190*captionScale,opacity:fade*captionFade,pointerEvents:'none'}}>
        <div style={{
          width:'90%', textAlign:'center', whiteSpace:'pre-line', color:'#fffaf1',
          fontFamily:'Arial, Helvetica, sans-serif', fontSize:56*captionScale, lineHeight:1.18,
          fontWeight:900, letterSpacing:'-.5px', WebkitTextStroke:`${3.5*captionScale}px #05070d`,
          paintOrder:'stroke', textShadow:`0 5px 2px #000, 0 0 18px rgba(0,0,0,.95)`,
          padding:'0 24px'
        }}>{beat.caption}</div>
      </AbsoluteFill>
      <Audio src={staticFile('audio/horror-mix.mp3')} volume={1}/>
      <AbsoluteFill style={{opacity:interpolate(frame,[0,5],[.0,.08],cl),backgroundColor:'#e8dcc3',mixBlendMode:'screen',pointerEvents:'none'}}/>
    </AbsoluteFill>
  );
};
