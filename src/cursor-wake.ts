// A short wake of filaments follows the actual path of the pointer.
export function mountWake() {
  const enabled=matchMedia('(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference) and (forced-colors:none)');
  let cleanup:(()=>void)|undefined;
  function sync(){
    cleanup?.(); cleanup=undefined;
    if(!enabled.matches)return;
    const layer=document.createElement('div'),canvas=document.createElement('canvas');
    const context=canvas.getContext('2d');
    if(!context)return;
    const ctx=context;
    layer.className='cursor-wake';layer.setAttribute('aria-hidden','true');
    canvas.width=canvas.height=256;layer.append(canvas);document.body.append(layer);
    let frame=0,x=0,y=0,last=0,moved=0,tracking=false;
    const points=Array.from({length:15},()=>({x:0,y:0}));
    const stop=()=>{cancelAnimationFrame(frame);frame=0;tracking=false;ctx.clearRect(0,0,256,256)};
    const tick=(now:number)=>{
      const fade=Math.max(0,Math.min(1,1-(now-moved-55)/360));
      if(!fade){stop();return}
      const dt=Math.max(1,Math.min(48,now-last));last=now;
      const steps=Math.ceil(dt/8),k=1-Math.exp(-dt/steps/19);
      points[0].x=x;points[0].y=y;
      for(let s=0;s<steps;s++)for(let i=1;i<points.length;i++){
        const p=points[i],q=points[i-1];p.x+=(q.x-p.x)*k;p.y+=(q.y-p.y)*k;
        const d=Math.hypot(p.x-q.x,p.y-q.y);
        if(d>7){p.x=q.x+(p.x-q.x)*7/d;p.y=q.y+(p.y-q.y)*7/d}
      }
      canvas.style.transform=`translate(${x-128}px,${y-128}px)`;
      ctx.clearRect(0,0,256,256);
      const light=document.documentElement.dataset.theme==='light';
      ctx.strokeStyle=light?'#645486':'#c5b6ed';ctx.lineCap='round';
      for(const strand of [0,1,-1]){
        let px=128,py=128;
        for(let i=1;i<points.length;i++){
          const p=points[i],q=points[i-1],u=i/points.length;
          const bend=strand*Math.sin(u*Math.PI)*Math.sin(u*4+now*.003);
          const nx=128+p.x-x-(p.y-q.y)*bend,ny=128+p.y-y+(p.x-q.x)*bend;
          if(Math.hypot(nx-px,ny-py)>.3){
            ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(nx,ny);
            ctx.lineWidth=6*(1-u)+1;ctx.globalAlpha=fade*(1-u)*.052;ctx.stroke();
            ctx.lineWidth=(strand?1:1.8)*(1-u)+.3;ctx.globalAlpha=fade*(1-u)*(strand?.26:.54);ctx.stroke();
          }
          px=nx;py=ny;
        }
      }
      frame=requestAnimationFrame(tick);
    };
    const events=new AbortController(),opts={signal:events.signal,passive:true};
    window.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||e.buttons){stop();return}
      x=e.clientX;y=e.clientY;moved=performance.now();
      if(!tracking){points.forEach(p=>{p.x=x;p.y=y});tracking=true;last=moved}
      if(!frame)frame=requestAnimationFrame(tick);
    },opts);
    document.documentElement.addEventListener('pointerleave',stop,opts);
    window.addEventListener('blur',stop,opts);window.addEventListener('pagehide',stop,opts);
    cleanup=()=>{stop();events.abort();layer.remove()};
  }
  enabled.addEventListener('change',sync);sync();
}
