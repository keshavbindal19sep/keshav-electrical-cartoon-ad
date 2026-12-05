import React from "react";
import {AbsoluteFill, interpolate, Sequence, useCurrentFrame} from "remotion";

const navy = "#101827";
const gold = "#ffd166";
const cream = "#fff7e6";

const Character = ({kind, x, y, scale = 1}) => {
  const round = kind === "Bunty";
  const skin = round ? "#f4bd8a" : "#f3c59c";
  return (
    <div style={{position:"absolute",left:x,top:y,transform:`scale(${scale})`,transformOrigin:"bottom center"}}>
      <svg width="360" height="520" viewBox="0 0 360 520">
        <ellipse cx="180" cy="493" rx="105" ry="18" fill="#000" opacity=".22"/>
        <rect x="112" y="300" width="136" height="150" rx="42" fill={round ? "#f59e0b" : "#2585d8"}/>
        <rect x="126" y="424" width="45" height="70" rx="18" fill="#25324a"/>
        <rect x="190" y="424" width="45" height="70" rx="18" fill="#25324a"/>
        <circle cx="180" cy="185" r={round ? 112 : 104} fill={skin} stroke="#4a2c25" strokeWidth="7"/>
        {round
          ? <path d="M80 150 Q80 40 180 58 Q280 40 280 150 L255 115 Q180 85 105 125Z" fill="#24202a"/>
          : <path d="M82 152 Q78 35 180 55 Q282 35 278 152 Q240 93 180 105 Q120 93 82 152Z" fill="#26364a"/>}
        <ellipse cx="143" cy="183" rx="17" ry="23" fill="white"/>
        <ellipse cx="217" cy="183" rx="17" ry="23" fill="white"/>
        <circle cx="148" cy="188" r="8" fill="#17243b"/>
        <circle cx="212" cy="188" r="8" fill="#17243b"/>
        <path d="M145 240 Q180 270 215 240" fill="none" stroke="#8c3b35" strokeWidth="8" strokeLinecap="round"/>
        <circle cx="105" cy="225" r="18" fill="#ef8b83" opacity=".8"/>
        <circle cx="255" cy="225" r="18" fill="#ef8b83" opacity=".8"/>
        <path d="M118 330 Q180 365 242 330" fill="none" stroke={round ? "#fff0c7" : "#bfe6ff"} strokeWidth="8"/>
        <text x="180" y="405" textAnchor="middle" fontSize="25" fontWeight="900" fill={round ? "#6b3500" : "#eaf7ff"}>{kind.toUpperCase()}</text>
      </svg>
    </div>
  );
};

const Shop = () => (
  <div style={{position:"absolute",left:180,top:120,width:1560,height:700,border:"12px solid #d9a441",borderRadius:32,background:"#fff4dc",boxShadow:"0 25px 50px #0007",overflow:"hidden"}}>
    <div style={{height:130,background:"#7b1e2b",display:"flex",alignItems:"center",justifyContent:"center",color:"#fff",fontSize:68,fontWeight:900}}>केशव इलेक्ट्रिकल</div>
    <div style={{height:500,display:"flex",justifyContent:"space-evenly",alignItems:"center",background:"linear-gradient(180deg,#fff9ec,#e8f2ff)"}}>
      {["💡","✨","🔆","💡","✨"].map((v,i)=><div key={i} style={{fontSize:105,filter:"drop-shadow(0 0 18px #ffc94a)"}}>{v}</div>)}
    </div>
    <div style={{height:70,background:"#e9b94f",display:"flex",alignItems:"center",justifyContent:"center",fontSize:34,fontWeight:800,color:"#35220d"}}>लाइट्स • पंखे • इलेक्ट्रिकल सामान</div>
  </div>
);

const Scene = ({title, subtitle, shop=false, children}) => (
  <AbsoluteFill style={{background:`radial-gradient(circle at 50% 35%, #35527a, ${navy} 72%)`,fontFamily:"Noto Sans Devanagari, Arial, sans-serif",color:"white"}}>
    {shop && <Shop/>}
    {children}
    <div style={{position:"absolute",left:90,right:90,bottom:45,textAlign:"center",padding:"22px 30px",borderRadius:28,background:"#07111ee8",border:`3px solid ${gold}`}}>
      <div style={{fontSize:46,fontWeight:900,color:gold}}>{title}</div>
      <div style={{fontSize:30,marginTop:8}}>{subtitle}</div>
    </div>
  </AbsoluteFill>
);

const Intro = () => (
  <Scene title="एक मजेदार मुलाकात!" subtitle="दो दोस्त पहुंचे एक शानदार इलेक्ट्रिकल शॉप पर">
    <div style={{position:"absolute",top:120,left:0,right:0,textAlign:"center",fontSize:76,fontWeight:900,color:cream}}>SPECIAL CARTOON AD</div>
    <Character kind="Bunty" x="520px" y="350px" scale={.85}/>
    <Character kind="Chintu" x="1040px" y="350px" scale={.85}/>
  </Scene>
);

const Visit = () => (
  <Scene shop title="वाह! इतनी शानदार लाइट्स!" subtitle="बंटी: अरे चिंटू, ये दुकान तो कमाल की है!">
    <Character kind="Bunty" x="400px" y="390px" scale={.65}/>
    <Character kind="Chintu" x="1240px" y="390px" scale={.65}/>
  </Scene>
);

const Talk = () => (
  <Scene shop title="यहां मिलेगा बढ़िया इलेक्ट्रिकल सामान!" subtitle="घर और दुकान की रोशनी के लिए आइए केशव इलेक्ट्रिकल">
    <Character kind="Bunty" x="400px" y="390px" scale={.65}/>
    <Character kind="Chintu" x="1240px" y="390px" scale={.65}/>
  </Scene>
);

const End = () => (
  <Scene title="केशव इलेक्ट्रिकल" subtitle="हनुमानगढ़ रोड, एलेनाबाद | आपके घर की रोशनी, हमारी जिम्मेदारी">
    <div style={{position:"absolute",top:145,left:0,right:0,textAlign:"center",fontSize:54,color:cream,fontWeight:800}}>आज ही पधारें!</div>
    <Character kind="Bunty" x="560px" y="350px" scale={.8}/>
    <Character kind="Chintu" x="1030px" y="350px" scale={.8}/>
  </Scene>
);

export const KeshavAd = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame,[0,15,885,899],[0,1,1,0],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  return (
    <AbsoluteFill style={{opacity:fade}}>
      <Sequence from={0} durationInFrames={180}><Intro/></Sequence>
      <Sequence from={180} durationInFrames={240}><Visit/></Sequence>
      <Sequence from={420} durationInFrames={240}><Talk/></Sequence>
      <Sequence from={660} durationInFrames={240}><End/></Sequence>
    </AbsoluteFill>
  );
};
