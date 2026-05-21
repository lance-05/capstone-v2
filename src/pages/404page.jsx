import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/Button";

const lerp  = (a, b, t) => a + (b - a) * t;
const clamp = (v, mn, mx) => Math.max(mn, Math.min(mx, v));
const easeOut = t => 1 - Math.pow(1 - t, 3);

/* Pig SVG */
const PigSVG = ({ tiredT, legPhase }) => {
  const amp   = lerp(12, 0, easeOut(tiredT));
  const fl    =  Math.sin(legPhase)           * amp;
  const bl    =  Math.sin(legPhase + Math.PI) * amp;
  const fr    =  Math.sin(legPhase + Math.PI) * amp;
  const br    =  Math.sin(legPhase)           * amp;
  const bodyY =  lerp(0, 6, easeOut(tiredT));

  const eyeOpen = lerp(1, 0, easeOut(clamp((tiredT - 0.4) / 0.6, 0, 1)));
  const sweatO  = clamp((tiredT - 0.5) / 0.5, 0, 1);
  const linesO  = clamp(1 - tiredT * 2, 0, 1);
  const zzzO    = clamp((tiredT - 0.6) / 0.4, 0, 1);

  const tailPath = tiredT < 0.5
    ? `M 28 ${52+bodyY} Q 12 ${44+bodyY} 18 ${36+bodyY} Q 24 ${28+bodyY} 16 ${24+bodyY}`
    : `M 28 ${52+bodyY} Q 14 ${64+bodyY} 18 ${72+bodyY}`;

  return (
    <svg viewBox="0 0 160 130" width="220" height="195"
      style={{ filter:"drop-shadow(0 6px 14px rgba(0,0,0,0.15))", display:"block" }}>

      <path d={tailPath} fill="none" stroke="#f4a7b9" strokeWidth="4" strokeLinecap="round"/>

      <rect x={36} y={70+bodyY} width="14" height="24" rx="7" fill="#f9c4d0"
        transform={`rotate(${bl},43,${72+bodyY})`}/>
      <ellipse cx={43+bl*0.3} cy={98+bodyY+Math.abs(bl)*0.1} rx="9" ry="5" fill="#e07a8a"/>

      <rect x={52} y={70+bodyY} width="14" height="24" rx="7" fill="#f4a7b9"
        transform={`rotate(${br},59,${72+bodyY})`}/>
      <ellipse cx={59+br*0.3} cy={98+bodyY+Math.abs(br)*0.1} rx="9" ry="5" fill="#e07a8a"/>

      <ellipse cx="72" cy={58+bodyY} rx="48" ry="32" fill="#ffb7c5"/>
      <ellipse cx="72" cy={63+bodyY} rx="28" ry="18" fill="#ffd5df" opacity="0.7"/>

      <rect x={80} y={70+bodyY} width="14" height="24" rx="7" fill="#f9c4d0"
        transform={`rotate(${fl},87,${72+bodyY})`}/>
      <ellipse cx={87+fl*0.3} cy={98+bodyY+Math.abs(fl)*0.1} rx="9" ry="5" fill="#e07a8a"/>

      <rect x={96} y={70+bodyY} width="14" height="24" rx="7" fill="#f4a7b9"
        transform={`rotate(${fr},103,${72+bodyY})`}/>
      <ellipse cx={103+fr*0.3} cy={98+bodyY+Math.abs(fr)*0.1} rx="9" ry="5" fill="#e07a8a"/>

      <ellipse cx="114" cy={45+bodyY} rx="26" ry="24" fill="#ffb7c5"/>

      <ellipse cx="98"  cy={26+bodyY} rx="10" ry="13" fill="#f4a7b9" transform={`rotate(-20,98,${26+bodyY})`}/>
      <ellipse cx="98"  cy={27+bodyY} rx="6"  ry="8"  fill="#f9d0d8" transform={`rotate(-20,98,${27+bodyY})`}/>
      <ellipse cx="130" cy={26+bodyY} rx="10" ry="13" fill="#f4a7b9" transform={`rotate(20,130,${26+bodyY})`}/>
      <ellipse cx="130" cy={27+bodyY} rx="6"  ry="8"  fill="#f9d0d8" transform={`rotate(20,130,${27+bodyY})`}/>

      <g opacity={eyeOpen}>
        <circle cx="106" cy={40+bodyY} r="5" fill="#fff"/>
        <circle cx="106" cy={40+bodyY} r="3" fill="#3d2b2b"/>
        <circle cx="107" cy={39+bodyY} r="1" fill="#fff"/>
        <circle cx="122" cy={40+bodyY} r="5" fill="#fff"/>
        <circle cx="122" cy={40+bodyY} r="3" fill="#3d2b2b"/>
        <circle cx="123" cy={39+bodyY} r="1" fill="#fff"/>
      </g>
      <g opacity={1 - eyeOpen}>
        <text x="101" y={45+bodyY} fontSize="11" fill="#3d2b2b" fontWeight="bold">x</text>
        <text x="117" y={45+bodyY} fontSize="11" fill="#3d2b2b" fontWeight="bold">x</text>
      </g>

      <ellipse cx="130" cy={52+bodyY} rx="14" ry="11" fill="#f4a7b9"/>
      <circle  cx="126" cy={52+bodyY} r="4" fill="#e07a8a" opacity="0.6"/>
      <circle  cx="134" cy={52+bodyY} r="4" fill="#e07a8a" opacity="0.6"/>

      <ellipse cx="103" cy={48+bodyY} rx="6" ry="4" fill="#ff9fb0"
        opacity={lerp(0.5,0.2,tiredT)}/>

      <path d={`M 96 ${32+bodyY} Q 92 ${38+bodyY} 96 ${42+bodyY} Q 100 ${38+bodyY} 96 ${32+bodyY}`}
        fill="#87ceeb" opacity={sweatO*0.85}/>

      <line x1="8"  y1={44+bodyY} x2="28" y2={44+bodyY} stroke="#ffb7c5" strokeWidth="3" strokeLinecap="round" opacity={linesO*0.6}/>
      <line x1="4"  y1={54+bodyY} x2="24" y2={54+bodyY} stroke="#ffb7c5" strokeWidth="2" strokeLinecap="round" opacity={linesO*0.4}/>
      <line x1="10" y1={64+bodyY} x2="26" y2={64+bodyY} stroke="#ffb7c5" strokeWidth="2" strokeLinecap="round" opacity={linesO*0.3}/>

      <g opacity={zzzO} style={{ animation: zzzO > 0.05 ? "floatUp 1.6s ease-out infinite" : "none" }}>
        <text x="138" y={30+bodyY} fontSize="13" fill="#94a3b8" fontWeight="bold">z</text>
        <text x="149" y={19+bodyY} fontSize="15" fill="#94a3b8" fontWeight="bold">z</text>
        <text x="159" y={7 +bodyY} fontSize="17" fill="#94a3b8" fontWeight="bold">Z</text>
      </g>
    </svg>
  );
};

/* Ground strip */
const GroundStrip = ({ offset }) => {
  const W = 80;
  return (
    <div className="absolute bottom-0 left-0 right-0 overflow-hidden" style={{ height:68 }}>
      <div style={{ display:"flex", transform:`translateX(${-(offset%W)}px)`, width:`${W*18}px` }}>
        {Array.from({length:18}).map((_,i)=>(
          <div key={i} style={{
            width:W, height:68, flexShrink:0,
            background: i%2===0 ? "#6dbf44" : "#5aab2e",
            borderTop:"5px solid #4a9a22", position:"relative",
          }}>
            <div style={{position:"absolute",top:20,left:10,width:18,height:3,background:"#4a9a22",borderRadius:2,opacity:0.3}}/>
            <div style={{position:"absolute",top:34,left:46,width:12,height:3,background:"#4a9a22",borderRadius:2,opacity:0.22}}/>
          </div>
        ))}
      </div>
    </div>
  );
};

/* Cloud */
const Cloud = ({ x, y, scale=1 }) => (
  <div style={{position:"absolute",left:x,top:y,transform:`scale(${scale})`,transformOrigin:"left top"}}>
    <div style={{position:"relative",width:110,height:55}}>
      <div style={{position:"absolute",bottom:0,left:10,width:90,height:32,background:"#fff",borderRadius:20,opacity:0.93}}/>
      <div style={{position:"absolute",bottom:18,left:18,width:44,height:38,background:"#fff",borderRadius:"50%",opacity:0.93}}/>
      <div style={{position:"absolute",bottom:18,left:52,width:34,height:30,background:"#fff",borderRadius:"50%",opacity:0.93}}/>
    </div>
  </div>
);

/* Scrolling background */
const ScrollingBg = ({ offset }) => {
  const bgOff = offset % 720;
  const trees  = [55,195,360,515,710,910];
  const clouds = [{x:40,y:26,s:0.9},{x:215,y:11,s:1.1},{x:430,y:36,s:0.75},{x:625,y:17,s:1.0}];
  return (
    <div className="absolute inset-0 overflow-hidden" style={{bottom:68}}>
      <div className="absolute inset-0"
        style={{background:"linear-gradient(180deg,#87ceeb 0%,#b8e4f7 65%,#d4f1a0 100%)"}}/>
      <div style={{position:"absolute",inset:0,transform:`translateX(${-bgOff}px)`,width:"230%"}}>
        {[...clouds,...clouds.map(c=>({...c,x:c.x+720}))].map((c,i)=>(
          <Cloud key={i} x={c.x} y={c.y} scale={c.s}/>
        ))}
        {[...trees,...trees.map(t=>t+720)].map((tx,i)=>(
          <div key={i} style={{position:"absolute",bottom:0,left:tx}}>
            <div style={{position:"absolute",bottom:0,left:14,width:14,height:52,background:"#7a5c12",borderRadius:"4px 4px 0 0"}}/>
            <div style={{position:"absolute",bottom:40,left:-9,width:56,height:56,background:"#43a047",borderRadius:"50% 50% 40% 40%",border:"3px solid #2e7d32"}}/>
            <div style={{position:"absolute",bottom:58,left:2,width:38,height:38,background:"#66bb6a",borderRadius:"50%",border:"2px solid #388e3c"}}/>
          </div>
        ))}
        {Array.from({length:30}).map((_,i)=>(
          <div key={i} style={{position:"absolute",bottom:0,left:i*50}}>
            <div style={{position:"absolute",bottom:19,left:0,width:46,height:6,background:"#c8a96e",borderRadius:3}}/>
            <div style={{position:"absolute",bottom:31,left:0,width:46,height:6,background:"#c8a96e",borderRadius:3}}/>
            <div style={{position:"absolute",bottom:0,left:5, width:8,height:42,background:"#b8955a",borderRadius:"3px 3px 0 0"}}/>
            <div style={{position:"absolute",bottom:0,left:26,width:8,height:42,background:"#b8955a",borderRadius:"3px 3px 0 0"}}/>
          </div>
        ))}
      </div>
    </div>
  );
};

/* Main page */
export default function NotFound404() {
  const navigate = useNavigate();
  const [legPhase, setLegPhase] = useState(0);
  const [bgOffset, setBgOffset] = useState(0);
  const [tiredT,   setTiredT]   = useState(0);
  const [showGlow, setShowGlow] = useState(false);

  const startRef   = useRef(Date.now());
  const prevRef    = useRef(Date.now());
  const rafRef     = useRef(null);

  const RUN_MS  = 10000;
  const FADE_MS = 1800;

  useEffect(()=>{
    const tick = () => {
      const now     = Date.now();
      const dt      = (now - prevRef.current) / 1000;
      prevRef.current = now;
      const elapsed = now - startRef.current;

      if (elapsed < RUN_MS) {
        setLegPhase(p => p + dt * 8);
        setBgOffset(o => o + dt * 130);
        setTiredT(0);
        rafRef.current = requestAnimationFrame(tick);
      } else {
        const fadeRaw = clamp((elapsed - RUN_MS) / FADE_MS, 0, 1);
        const t       = easeOut(fadeRaw);
        setLegPhase(p => p + dt * lerp(8,  0, t));
        setBgOffset(o => o + dt * lerp(130, 0, t));
        setTiredT(t);
        if (fadeRaw >= 1) { setShowGlow(true); }
        else              { rafRef.current = requestAnimationFrame(tick); }
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const isTired = tiredT > 0.5;

  return (
    <div className="relative w-full min-h-screen overflow-hidden"
      style={{fontFamily:"'Plus Jakarta Sans','Archivo',sans-serif"}}>

      <style>{`
        @keyframes floatUp {
          0%   { transform:translateY(0);     opacity:1; }
          100% { transform:translateY(-24px); opacity:0; }
        }
        @keyframes wiggle {
          0%,100% { transform:rotate(-2deg); }
          50%      { transform:rotate(2deg); }
        }
        @keyframes fadeUp {
          from { opacity:0; transform:translateY(12px); }
          to   { opacity:1; transform:translateY(0);    }
        }
      `}</style>

      {/* Background */}
      <ScrollingBg offset={bgOffset}/>
      <GroundStrip  offset={bgOffset}/>

      {/* UI */}
      <div className="absolute inset-x-0 flex flex-col items-center justify-center"
        style={{top:0, bottom:68+195, zIndex:10}}>

        {/* 404 */}
        <div style={{
          fontFamily:"'Archivo',sans-serif",
          fontSize:"clamp(72px,13vw,130px)", fontWeight:900,
          color:"#fff",
          textShadow:"4px 6px 0 #e07a8a,8px 12px 0 rgba(0,0,0,0.10)",
          letterSpacing:"-3px", lineHeight:1,
          animation:"wiggle 3s ease-in-out infinite",
        }}>404</div>

        {/* Message */}
        <div style={{
          background:"rgba(255,255,255,0.90)", borderRadius:22,
          padding:"18px 36px", boxShadow:"0 4px 28px rgba(0,0,0,0.11)",
          textAlign:"center", maxWidth:360, marginTop:14,
          backdropFilter:"blur(8px)",
          animation:"fadeUp 0.5s ease both",
        }}>
          <p style={{fontFamily:"'Archivo',sans-serif",fontSize:22,fontWeight:900,color:"#c94f6d",margin:0,marginBottom:6}}>
            {isTired ? "Oink… I'm pooped!" : "Oink! This page ran away!"}
          </p>
          <p style={{fontFamily:"'Plus Jakarta Sans',sans-serif",fontSize:15,fontWeight:500,color:"#7a5a6a",margin:0,lineHeight:1.5}}>
            {isTired
              ? "Even pigs need a break. Let's get you home."
              : "We looked everywhere but couldn't sniff it out."}
          </p>
        </div>

        {/* Go Home button */}
        <div style={{ marginTop: 20, width: 200, animation: showGlow ? "glowPulse 1.1s ease-in-out infinite" : "none" }}>
          <Button
            label="Go Home"
            bgColor="#ff8fab"
            textColor="#fff"
            baseColor="#ff4d6d"
            onClick={() => navigate("/")}
          />
        </div>

      </div>

      {/* Pig */}
      <div style={{
        position:"absolute",
        bottom: 3,
        left:"50%",
        transform:"translateX(-50%)",
        zIndex:20,
        lineHeight:0,
      }}>
        {tiredT < 0.85 && (
          <div style={{
            position:"absolute", bottom:12, left:-34,
            display:"flex", gap:5,
            opacity: clamp(1 - tiredT * 1.2, 0, 1),
          }}>
            {[0,1,2].map(i=>(
              <div key={i} style={{
                width:10+i*4, height:10+i*4, borderRadius:"50%",
                background:"rgba(255,255,255,0.6)",
                animation:`floatUp ${0.55+i*0.14}s ease-out infinite`,
                animationDelay:`${i*0.11}s`,
              }}/>
            ))}
          </div>
        )}
        <PigSVG tiredT={tiredT} legPhase={legPhase}/>
      </div>
    </div>
  );
}
