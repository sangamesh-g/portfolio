"use client";

import { useEffect, useRef, useState } from "react";

const tau = Math.PI * 2;
const rings = Array.from({ length: 180 }, (_, i) => {
  const t = tau * i / 180;
  const r = 1.32 + .56 * Math.cos(3 * t);
  const x = r * Math.cos(2*t), y = r * Math.sin(2*t), z = .77 * Math.sin(3*t);
  const tangent = [-1.68*Math.sin(3*t)*Math.cos(2*t)-2*y, -1.68*Math.sin(3*t)*Math.sin(2*t)+2*x, 2.31*Math.cos(3*t)];
  const length = Math.hypot(...tangent);
  const [a,b,c] = tangent.map(v => v/length);
  const horizontal = Math.hypot(a,b), nx = -b/horizontal, ny = a/horizontal;
  return Array.from({length: 45}, (_,j) => {
    const u = tau*j/44, p = .32*Math.cos(u), q = .32*Math.sin(u);
    return [x+p*nx-q*c*ny, y+p*ny+q*c*nx, z+q*horizontal];
  });
});

export default function Knot() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [paused,setPaused] = useState(false);
  const phase = useRef(0);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, previous = 0, visible = true;
    function draw(now: number) {
      if (!canvas || !ctx) return;
      const size = canvas.clientWidth;
      const pixel = Math.min(devicePixelRatio || 1,2);
      if (canvas.width !== Math.round(size*pixel)) canvas.width = canvas.height = Math.round(size*pixel);
      if (previous && !paused && !motion.matches) phase.current += Math.min(now-previous,80)*.00012;
      previous = now;
      ctx.setTransform(pixel,0,0,pixel,0,0);
      ctx.clearRect(0,0,size,size);
      const angle = -.32 + phase.current, cos = Math.cos(angle), sin = Math.sin(angle);
      const shapes = rings.map(ring => {
        const points = ring.map(([x,y,z]) => {
          const xx = x*cos-z*sin, zz = x*sin+z*cos;
          const yy = y*.84-zz*.54, depth = y*.54+zz*.84;
          const scale = size*.211*(1+depth*.055);
          return [size*.5+xx*scale,size*.49+yy*scale,depth];
        });
        return {points,depth:points[0][2]};
      }).sort((a,b)=>a.depth-b.depth);
      for (const {points,depth} of shapes) {
        const light = Math.max(28,Math.min(79,49+depth*18));
        ctx.beginPath();
        points.forEach(([x,y],i)=> i ? ctx.lineTo(x,y) : ctx.moveTo(x,y));
        ctx.closePath();
        ctx.fillStyle = "#19120f"; ctx.fill();
        ctx.strokeStyle = `hsl(${21+depth*4} 100% ${light}%)`; ctx.lineWidth = Math.max(.8,size/425); ctx.stroke();
      }
      if (visible && !paused && !motion.matches && !document.hidden) frame = requestAnimationFrame(draw);
    }
    function restart() { cancelAnimationFrame(frame); previous=0; draw(performance.now()); }
    const resize = new ResizeObserver(restart);
    const observer = new IntersectionObserver(([entry]) => { visible=entry.isIntersecting; restart(); });
    resize.observe(canvas); observer.observe(canvas); motion.addEventListener("change",restart); document.addEventListener("visibilitychange",restart);
    restart();
    return () => { cancelAnimationFrame(frame); resize.disconnect(); observer.disconnect(); motion.removeEventListener("change",restart); document.removeEventListener("visibilitychange",restart); };
  },[paused]);
  return <figure className="knot"><canvas ref={ref} aria-label="A rotating copper trefoil knot rendered from 180 wire loops" role="img"/><figcaption><span>Trefoil study</span><button type="button" aria-label={paused ? "Play sculpture animation" : "Pause sculpture animation"} aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused ? "▶" : "Ⅱ"}</button></figcaption></figure>;
}
