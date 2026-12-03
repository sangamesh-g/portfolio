"use client";
import type { ReactNode } from "react";

import {useEffect,useRef} from "react";
import visuals from "../content/visuals.json";

export function Art({src}:{src:string}) {
 return <img src={src} alt="" loading="lazy" onError={e=>{e.currentTarget.hidden=true}}/>;
}
export function Landing({children}:{children:ReactNode}){
 const portrait=useRef<HTMLImageElement>(null);
 const reels=useRef<HTMLDivElement>(null);
 const about=useRef<HTMLDivElement>(null);
 useEffect(()=>{
   const media=matchMedia("(prefers-reduced-motion: reduce)");
   let frame=0;
   function update(){
     frame=0;
     if(!reels.current||!about.current)return;
     const offset=media.matches?0:Math.max(0,Math.min(400,(innerHeight-reels.current.getBoundingClientRect().top)*.3));
     reels.current.style.setProperty("--shift",offset+"px");
     const rect=about.current.getBoundingClientRect();
     const progress=(innerHeight*.8-rect.top)/(innerHeight*.6+rect.height);
     about.current.style.setProperty("--progress",String(media.matches?1:progress));
   }
   function schedule(){if(!frame)frame=requestAnimationFrame(update)}
   update();window.addEventListener("scroll",schedule,{passive:true});window.addEventListener("resize",schedule);media.addEventListener("change",schedule);
   return ()=>{cancelAnimationFrame(frame);window.removeEventListener("scroll",schedule);window.removeEventListener("resize",schedule);media.removeEventListener("change",schedule)};
 },[]);
 const bio = [
   "I’m Sangamesh, a developer focused on backend engineering and AI-powered applications.",
   "I build with Python, FastAPI, Django, and PostgreSQL. I’m interested in agentic AI, retrieval-augmented generation (RAG), multi-agent workflows, and reliable backend architecture.",
   "I enjoy understanding how products work at scale, from system design and engineering trade-offs to performance. My goal is to build intelligent software that solves practical problems.",
 ];
 return <><section className="landing" onPointerMove={e=>{if(!portrait.current||e.pointerType!=="mouse"||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const r=e.currentTarget.getBoundingClientRect();portrait.current.style.translate=((e.clientX-r.left-r.width/2)*.032)+"px "+((e.clientY-r.top-r.height/2)*.023)+"px"}} onPointerLeave={()=>{if(portrait.current)portrait.current.style.translate="0 0"}}>
 <h1>Hi, I’m Sangamesh</h1><div className="avatar"><img ref={portrait} src="/media/avatar-transparent.png" width="1254" height="1254" alt="Sangamesh Gulle’s 3D avatar" fetchPriority="high"/></div>
 <div className="landing-foot"><p>A Python backend &amp; AI engineer building APIs and intelligent developer tools.</p><a className="pill" href="#contact">Contact me ↗</a></div></section>
 <div ref={reels}>{children}</div>
 <section className="about" id="about">{visuals.corners.map(src=><Art key={src} src={src}/>)}<h2>About me</h2><div className="about-copy" ref={about}>{bio.map((paragraph,index)=><p key={paragraph} style={{opacity:"clamp(.8, calc(.8 + var(--progress,1) - "+index*.15+"), 1)"}}>{paragraph}</p>)}</div><a className="pill" href="#contact">Contact me ↗</a><a href="/profile/">Education &amp; background ↗</a></section></>;
}


