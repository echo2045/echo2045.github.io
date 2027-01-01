
import React from "react";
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
// skip it. All the motion is CSS (see "Hero orbit" in style.css).
function HeroOrbit() {
 const count = HERO_PICTURES.length;
 return (
  <div className="orbit" aria-hidden="true">
    <div className="orbitTilt">
      <div className="orbitRing">
        <div className="orbitPath"/>
        {HERO_PICTURES.map(({src,fit},i)=>(
          <div key={src} className="orbitSlot" style={{"--turn":i/count}}>
            <div className="orbitFace">
              <img src={src} alt="" style={{objectFit:fit}}/>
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
