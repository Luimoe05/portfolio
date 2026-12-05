// A closed trefoil tube. Shade each face using its rotated surface normal.
type V=[number,number,number];
const unit=(v:V):V=>{const m=Math.hypot(...v);return [v[0]/m,v[1]/m,v[2]/m]};
function center(t:number):V {
  return [Math.sin(t)+2*Math.sin(2*t),Math.cos(t)-2*Math.cos(2*t),-Math.sin(3*t)];
}
export function mountKnot(button:HTMLButtonElement){
  const canvas=button.querySelector('canvas')!,ctx=canvas.getContext('2d');
  if(!ctx)return;
  const N=96,M=12,pts:V[]=[],normals:V[]=[],tau=Math.PI*2;
  const faces:{ids:number[],z:number}[]=[];
  for(let i=0;i<N;i++){
    const t=tau*i/N,p=center(t),[a,b,c]=unit([Math.cos(t)+4*Math.cos(2*t),-Math.sin(t)+4*Math.sin(2*t),-3*Math.cos(3*t)]);
    const [u,v]=unit([-b,a,0]);
    for(let j=0;j<M;j++){
      const h=tau*j/M,k=Math.cos(h),l=Math.sin(h);
      const n:V=[u*k-c*v*l,v*k+c*u*l,(a*v-b*u)*l];
      normals.push(n);pts.push([p[0]+.39*n[0],p[1]+.39*n[1],p[2]+.39*n[2]]);
      const next=(i+1)%N*M,q=(j+1)%M;
      faces.push({ids:[i*M+j,i*M+q,next+q,next+j],z:0});
    }
  }
  const colors=Array.from({length:128},(_,i)=>{
    const t=i/127;return `rgb(${83+172*Math.min(1,t*1.4)} ${39+195*t} ${46+150*t*t})`;
  });
  let angle=.25,paused=false,visible=false,last=0,frame=0;
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const draw=()=>{
    const co=Math.cos(angle),si=Math.sin(angle);
    const project=([x,y,z]:V):V=>[x*co+z*si,y*.98-(z*co-x*si)*.2,y*.2+(z*co-x*si)*.98];
    const p=pts.map(project),n=normals.map(project);
    ctx.clearRect(0,0,360,360);ctx.lineWidth=1.25;ctx.lineJoin='round';
    for(const f of faces)f.z=f.ids.reduce((sum,i)=>sum+p[i][2],0);
    faces.sort((a,b)=>a.z-b.z);
    for(const {ids} of faces){
      const [x,y,z]=n[ids[0]];
      if(z<-.35)continue;
      const diffuse=Math.max(0,-.52*x-.69*y+.5*z);
      const shine=Math.pow(Math.max(0,-.3*x-.45*y+.84*z),12);
      const t=Math.min(1,.12+.56*diffuse+.52*shine+.19*Math.max(0,x));
      ctx.fillStyle=ctx.strokeStyle=colors[Math.round(127*t)];ctx.beginPath();
      ids.forEach((i,j)=>{const [x,y]=p[i];if(j)ctx.lineTo(180+x*49,198+y*49);else ctx.moveTo(180+x*49,198+y*49)});
      ctx.closePath();ctx.fill();ctx.stroke();
    }
  };
  const tick=(now:number)=>{if(now-last>=40){if(last)angle+=Math.min(now-last,80)*.00024;last=now;draw()}frame=requestAnimationFrame(tick)};
  const sync=()=>{
    cancelAnimationFrame(frame);last=0;button.disabled=motion.matches;
    button.title=motion.matches?'Trefoil knot':paused?'Resume knot rotation':'Pause knot rotation';button.setAttribute('aria-label',button.title);
    if(!paused&&visible&&!document.hidden&&!motion.matches)frame=requestAnimationFrame(tick);
  };
  draw();button.hidden=false;sync();
  button.addEventListener('click',()=>{paused=!paused;sync()});
  motion.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()}).observe(button);
}
