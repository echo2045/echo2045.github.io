
import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import "./project-folder.css";
import ProjectFolder from "./ProjectFolder.jsx";
import { HERO_PICTURES } from "./projects.js";

const gameStats = [
["Updating and Maintaining","5M+","Downloads Scale Game"],
["Contributed to","100K+","New Downloads"],
["Published","1","IEEE Research Paper on Serious Games"],
["","3","Games Live"],
["","2","Upcoming Games"]
];

const esportsStats = [
["Organised","10+","Online Tournaments"],
["Organised","5+","LAN Tournaments"],
["Supported","500+","Players Supported"],
["Managed","24+","Competitive Teams Managed"],
["Hosted","2","National Qualifiers Hosted"]
];

const contacts = [
["Email","forkannafis@gmail.com","mailto:forkannafis@gmail.com"],
["LinkedIn","Nafis Forkan","https://www.linkedin.com/in/nafis-forkan-b24922184/"],
// Discord has no public link for a username, so this one is plain text.
["Discord","echo_20"]
];

function Contact() {
 return (
  <address className="contact" aria-label="Contact">
    {contacts.map(([label,text,href])=>{
      const content = <><span className="contactLabel">{label}</span> {text}</>;
      if (!href) return <span key={label} className="linkChip contactText">{content}</span>;
      const newTab = href.startsWith("http") ? {target:"_blank",rel:"noreferrer noopener"} : {};
      return <a key={label} className="linkChip isLive" href={href} {...newTab}>{content}</a>;
    })}
  </address>
 );
}

// A slow 3D ring of project pictures. Purely decorative, so screen readers
// skip it. The motion is CSS (see "Hero orbit" in style.css); dragging just
// winds those same animations forwards or backwards.
function HeroOrbit() {
 const count = HERO_PICTURES.length;
 const orbitRef = useRef(null);
 const drag = useRef(null);
 const glide = useRef(0);

 useEffect(()=>()=>cancelAnimationFrame(glide.current),[]);

 // Turn the ring so the front picture moves by this many pixels.
 const turnBy = (pixels) => {
  const animations = orbitRef.current.getAnimations({subtree:true});
  const ring = animations.find(a=>a.animationName==="orbitSpin");
  if (!ring) return;
  const lap = ring.effect.getComputedTiming().duration;
  const radius = orbitRef.current.querySelector(".orbitPath").offsetWidth/2;
  let shift = pixels/(2*Math.PI*radius)*lap;
  // Time can't go below zero, so borrow whole laps, which look identical.
  while (ring.currentTime+shift<0) shift += lap;
  animations.forEach(a=>{ a.currentTime += shift; });
 };

 const grab = (e) => {
  if (e.button!==0) return;
  cancelAnimationFrame(glide.current);
  e.currentTarget.setPointerCapture(e.pointerId);
  e.currentTarget.classList.add("isGrabbed");
  drag.current = {x:e.clientX,time:e.timeStamp,speed:0};
 };

 const move = (e) => {
  const d = drag.current;
  if (!d) return;
  const pixels = e.clientX-d.x;
  const elapsed = Math.max(e.timeStamp-d.time,1);
  turnBy(pixels);
  drag.current = {x:e.clientX,time:e.timeStamp,speed:d.speed*.6+pixels/elapsed*.4};
 };

 // Letting go mid-swing lets the ring coast to a stop.
 const release = (e) => {
  const d = drag.current;
  if (!d) return;
  drag.current = null;
  const orbit = orbitRef.current;
  const still = e.timeStamp-d.time>80 || matchMedia("(prefers-reduced-motion: reduce)").matches;
  let speed = still ? 0 : Math.max(-3,Math.min(3,d.speed));
  let last = performance.now();
  const coast = (now) => {
   const elapsed = Math.min(Math.max(now-last,0),50);
   last = now;
   if (Math.abs(speed)<.02) { orbit.classList.remove("isGrabbed"); return; }
   turnBy(speed*elapsed);
   speed *= Math.exp(-elapsed/350);
   glide.current = requestAnimationFrame(coast);
  };
  coast(last);
 };

 return (
  <div className="orbit" aria-hidden="true" ref={orbitRef}
    onPointerDown={grab} onPointerMove={move} onPointerUp={release} onPointerCancel={release}>
    <div className="orbitTilt">
      <div className="orbitRing">
        <div className="orbitPath"/>
        {HERO_PICTURES.map(({src,fit},i)=>(
          <div key={src} className="orbitSlot" style={{"--turn":i/count}}>
            <div className="orbitFace">
              <img src={src} alt="" draggable={false} style={{objectFit:fit}}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
 );
}

function Card({data}) {
 return (
  <div className="statCard">
    <div className="top">{data[0]}</div>
    <div className="number">{data[1]}</div>
    <div className="bottom">{data[2]}</div>
  </div>
 );
}

function CardContainer({title,items,side}) {
 return (
  <div className={"cardContainer "+side}>
    <h2>{title}</h2>
    <div className="cards">
      {items.map((item,index)=><Card key={index} data={item}/>)}
    </div>
  </div>
 );
}

function App(){
 return (
  <main>
   <section className="hero">
    <div className="heroText">
    <h1>Nafis Forkan</h1>
    <h3>Game Developer</h3>
    <p>Gameplay Programmer • Unity • Unreal Engine • Game Systems</p>
    <div className="divider"></div>
    <p>Building games, gameplay systems, and player-focused experiences.</p>
    <Contact/>
    </div>
    <HeroOrbit/>
   </section>

   <section className="achievementArea">
    <CardContainer title="Game Development Milestones" items={gameStats} side="left"/>
    <CardContainer title="Esports Milestones" items={esportsStats} side="right"/>
   </section>

   <ProjectFolder/>
  </main>
 );
}

createRoot(document.getElementById("root")).render(<App/>);
