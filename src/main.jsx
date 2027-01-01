
import React from "react";
import { createRoot } from "react-dom/client";
import "./style.css";
import "./project-folder.css";
import ProjectFolder from "./ProjectFolder.jsx";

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
    <h1>Nafis Forkan</h1>
    <h3>Game Developer</h3>
    <p>Gameplay Programmer • Unity • Unreal Engine • Game Systems</p>
    <div className="divider"></div>
    <p>Building games, gameplay systems, and player-focused experiences.</p>
    <Contact/>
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
