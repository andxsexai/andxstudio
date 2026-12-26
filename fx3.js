(()=>{
  if(matchMedia("(prefers-reduced-motion: reduce)").matches||!matchMedia("(pointer:fine)").matches||matchMedia("(hover:none)").matches)return;
  const low=(navigator.hardwareConcurrency||8)<=4;
  const N=low?26:44;
  const cv=document.createElement("canvas");
  cv.id="fxweb";cv.setAttribute("aria-hidden","true");
  cv.style.cssText="position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:9997";
  document.body.append(cv);
  const ctx=cv.getContext("2d");
  let W=0,H=0,dpr=1;
  function size(){dpr=Math.min(devicePixelRatio||1,1.5);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr}
  size();addEventListener("resize",size);
  const rnd=(a,b)=>a+Math.random()*(b-a);
  let mx=-1e4,my=-1e4,cx=-1e4,cy=-1e4,vis=0,hot=0,hotT=false,away=true,raf=0,last=0,rings=[];
  const nodes=Array.from({length:N},(_,i)=>({
    x:0,y:0,a:rnd(0,6.28),r:rnd(40,230),w:rnd(-.5,.5),k:rnd(.025,.12),ph:rnd(0,6.28),
    c:i%3===0?"94,231,255":"190,110,255"
  }));
  const dist=new Float32Array(N*N);
  function line(x1,y1,x2,y2,c,a){
    ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);
    ctx.lineWidth=5;ctx.strokeStyle="rgba("+c+","+(a*.16).toFixed(3)+")";ctx.stroke();
    ctx.lineWidth=1;ctx.strokeStyle="rgba("+c+","+Math.min(1,a).toFixed(3)+")";ctx.stroke();
  }
  function poly(x,y,r,n,rot){
    ctx.beginPath();
    for(let i=0;i<n;i++){const a=rot+i*6.2832/n;const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}
    ctx.closePath();
  }
  function frame(now){
    raf=0;
    const t=now/1000,dt=Math.min(.05,(now-last)/1000||.016);last=now;
    cx+=(mx-cx)*.35;cy+=(my-cy)*.35;
    vis+=((away?0:1)-vis)*Math.min(1,dt*6);
    hot+=((hotT?1:0)-hot)*Math.min(1,dt*8);
    for(const n of nodes){
      n.a+=n.w*dt;
      const rr=n.r*(1+.14*Math.sin(t*.9+n.ph))*(1+.3*hot);
      n.x+=(cx+Math.cos(n.a)*rr-n.x)*n.k;
      n.y+=(cy+Math.sin(n.a)*rr*.8-n.y)*n.k;
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,W,H);
    ctx.globalCompositeOperation="lighter";
    ctx.lineCap="round";
    if(vis>.01){
      const D=118+hot*30,DC=200+hot*40,A=vis*(.8+hot*.4);
      for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){
        const d=Math.hypot(nodes[i].x-nodes[j].x,nodes[i].y-nodes[j].y);
        dist[i*N+j]=d;
      }
      let tri=0;const T=D*.85;
      for(let i=0;i<N&&tri<14;i++)for(let j=i+1;j<N&&tri<14;j++){
        if(dist[i*N+j]>T)continue;
        for(let k=j+1;k<N&&tri<14;k++){
          if(dist[i*N+k]>T||dist[j*N+k]>T)continue;
          const a=nodes[i],b=nodes[j],c=nodes[k];
          ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.closePath();
          ctx.fillStyle="rgba(150,90,255,"+(.07*A).toFixed(3)+")";ctx.fill();tri++;
        }
      }
      for(let i=0;i<N;i++){
        const p=nodes[i];
        for(let j=i+1;j<N;j++){
          const d=dist[i*N+j];
          if(d<D)line(p.x,p.y,nodes[j].x,nodes[j].y,p.c,(1-d/D)*A);
        }
        const dc=Math.hypot(p.x-cx,p.y-cy);
        if(dc<DC)line(p.x,p.y,cx,cy,"235,200,255",(1-dc/DC)*A*1.1);
      }
      for(const p of nodes){
        ctx.fillStyle="rgba("+p.c+","+(.16*vis).toFixed(3)+")";
        ctx.beginPath();ctx.arc(p.x,p.y,6,0,6.2832);ctx.fill();
        ctx.fillStyle="rgba("+p.c+","+(.95*vis).toFixed(3)+")";
        ctx.beginPath();ctx.arc(p.x,p.y,1.8,0,6.2832);ctx.fill();
      }
      const pulse=.5+.5*Math.sin(t*3);
      ctx.fillStyle="rgba(210,160,255,"+(.2*vis).toFixed(3)+")";
      ctx.beginPath();ctx.arc(cx,cy,12+pulse*6,0,6.2832);ctx.fill();
      ctx.fillStyle="rgba(255,240,255,"+(.95*vis).toFixed(3)+")";
      ctx.beginPath();ctx.arc(cx,cy,2.6,0,6.2832);ctx.fill();
      poly(cx,cy,13+hot*5,6,t*.9);
      ctx.lineWidth=1.2;ctx.strokeStyle="rgba(94,231,255,"+(.85*vis).toFixed(3)+")";ctx.stroke();
    }
    for(const r of rings){
      r.t+=dt;
      const k=r.t/.8,rad=10+k*170,a=(1-k)*.9;
      for(let s=0;s<2;s++){
        poly(r.x,r.y,rad*(1-s*.22),6,s?-r.t*1.2:r.t*1.2);
        ctx.lineWidth=s?1:2;ctx.strokeStyle=(s?"rgba(94,231,255,":"rgba(200,130,255,")+(a*(s?.7:1)).toFixed(3)+")";ctx.stroke();
      }
    }
    rings=rings.filter(r=>r.t<.8);
    ctx.globalCompositeOperation="source-over";
    if(vis>.01||rings.length||!away)raf=requestAnimationFrame(frame);
  }
  function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
  addEventListener("pointermove",e=>{
    if(e.pointerType!=="mouse")return;
    mx=e.clientX;my=e.clientY;away=false;
    hotT=!!e.target.closest("a,button,summary,[data-sector]");
    if(cx<-1e3){cx=mx;cy=my;nodes.forEach(n=>{n.x=mx;n.y=my})}
    kick();
  },{passive:true});
  addEventListener("pointerdown",e=>{
    if(e.pointerType!=="mouse")return;
    rings.push({x:e.clientX,y:e.clientY,t:0});kick();
  },{passive:true});
  document.addEventListener("pointerout",e=>{if(!e.relatedTarget){away=true;kick()}});
})();
