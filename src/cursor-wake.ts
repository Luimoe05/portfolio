// A moving aperture reveals a stationary field of drifting vapor and glints.
function hash(x:number,y:number){
  let n=Math.imul(x,1597334677)^Math.imul(y,3812015801);
  n=Math.imul(n^(n>>>16),2246822519);
  return ((n^(n>>>13))>>>0)/4294967296;
}
function fog(x:number,y:number){
  const i=Math.floor(x),j=Math.floor(y);
  let u=x-i,v=y-j;
  u=u*u*(3-2*u);v=v*v*(3-2*v);
  return (1-v)*(hash(i,j)*(1-u)+hash(i+1,j)*u)+v*(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u);
}

export function mountWake(){
  const enabled=matchMedia('(pointer:fine) and (hover:hover) and (prefers-reduced-motion:no-preference) and (forced-colors:none)');
  let cleanup:(()=>void)|undefined;
  function sync(){
    cleanup?.();cleanup=undefined;
    if(!enabled.matches)return;
    const layer=document.createElement('div'),canvas=document.createElement('canvas'),mist=document.createElement('canvas');
    const context=canvas.getContext('2d'),small=mist.getContext('2d');
    if(!context||!small)return;
    const ctx=context, low=small;
    const radius=192,size=384,grid=64;
    canvas.width=canvas.height=size;mist.width=mist.height=grid;
    const pixels=low.createImageData(grid,grid);
    layer.className='cursor-wake';layer.setAttribute('aria-hidden','true');layer.append(canvas);document.body.append(layer);
    let x=0,y=0,vx=0,vy=0,tx=0,ty=0,frame=0,last=0,painted=0,strength=0,inside=false;
    const lensRadius=76;
    const aperture=(dx:number,dy:number)=>Math.max(0,Math.exp(-(dx*dx+dy*dy)/(lensRadius*lensRadius))-.017);
    function paint(t:number){
      const paper=document.documentElement.dataset.theme==='light';
      let k=0;
      for(let j=0;j<grid;j++)for(let i=0;i<grid;i++){
        const dx=(i+.5)*6-radius,dy=(j+.5)*6-radius;
        const a=(x+dx)*.019,b=(y+dy)*.026;
        const curl=fog(a+t*.12,b+t*.23);
        const density=.48*curl+.52*fog(a*1.8+curl*2,b*2.2+curl*3-t*.32);
        // Rose above the pointer, apricot toward the lower edge.
        const warmth=Math.max(0,Math.min(1,.5+dy/100+(curl-.5)*.35));
        pixels.data[k++]=paper?163+24*warmth:248+7*warmth;
        pixels.data[k++]=paper?58+35*warmth:112+82*warmth;
        pixels.data[k++]=paper?80-46*warmth:139-41*warmth;
        pixels.data[k++]=aperture(dx,dy)*(13+34*density);
      }
      low.putImageData(pixels,0,0);ctx.clearRect(0,0,size,size);ctx.globalAlpha=1;ctx.drawImage(mist,0,0,size,size);
      ctx.fillStyle=paper?'#a4522c':'#ffdbad';
      const drift=t*14;
      for(let j=Math.floor((y+drift-radius)/8);j<=(y+drift+radius)/8;j++)
        for(let i=Math.floor((x-radius)/8);i<=(x+radius)/8;i++){
          const seed=hash(i,j);
          if(seed<.77)continue;
          const dx=(i+hash(i+42,j))*8-x,dy=(j+hash(i,j+91))*8-y-drift;
          ctx.globalAlpha=aperture(dx,dy)*(.36+.31*Math.sin(seed*97+t*2.1));
          ctx.fillRect(dx+radius,dy+radius,1.0,1.0);
        }
    }
    function stop(){cancelAnimationFrame(frame);frame=0;inside=false;strength=0;canvas.style.opacity='0'}
    function tick(now:number){
      const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;
      const steps=Math.max(1,Math.ceil(dt*120)),h=dt/steps;
      for(let i=0;i<steps;i++){
        vx+=(120*(tx-x)-19*vx)*h;vy+=(120*(ty-y)-19*vy)*h;x+=vx*h;y+=vy*h;
      }
      strength+=(Number(inside)-strength)*(1-Math.exp(-dt/(inside?.3:.55)));
      if(!inside&&strength<.01){stop();return}
      canvas.style.transform=`translate(${x-radius}px,${y-radius}px)`;canvas.style.opacity=String(strength);
      if(now-painted>=32){paint(now/1000);painted=now}
      frame=requestAnimationFrame(tick);
    }
    const events=new AbortController(),opts={signal:events.signal,passive:true};
    window.addEventListener('pointermove',e=>{
      if(e.pointerType!=='mouse'||e.buttons||document.hidden){stop();return}
      tx=e.clientX;ty=e.clientY;
      if(!inside){x=tx;y=ty;vx=vy=0;strength=0}
      inside=true;
      if(!frame){last=performance.now();frame=requestAnimationFrame(tick)}
    },opts);
    document.documentElement.addEventListener('pointerleave',()=>{inside=false},opts);
    document.addEventListener('visibilitychange',stop,opts);
    window.addEventListener('blur',stop,opts);window.addEventListener('pagehide',stop,opts);
    cleanup=()=>{stop();events.abort();layer.remove()};
  }
  enabled.addEventListener('change',sync);sync();
}
