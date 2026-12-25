(()=>{
  const A=window.ANDX||{};
  if(A.reduce||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  if(!matchMedia("(pointer:coarse)").matches&&!(navigator.maxTouchPoints>0))return;
  const cv=document.createElement("canvas");
  cv.id="fxtouch";cv.setAttribute("aria-hidden","true");
  cv.style.cssText="position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:9997";
  document.body.append(cv);
  const ctx=cv.getContext("2d");
  let W=0,H=0,dpr=1;
  const size=()=>{dpr=Math.min(devicePixelRatio||1,A.tier==="low"?1:1.5);W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr};
  size();addEventListener("resize",size);
  const LET="ANDXSTARS".split(""),sprites={};
  const rnd=(a,b)=>a+Math.random()*(b-a);
  function glyph(ch){
    const c=document.createElement("canvas");c.width=c.height=128;
    const g=c.getContext("2d");
    g.font="800 76px Montserrat,Arial,sans-serif";g.textAlign="center";g.textBaseline="middle";
    g.shadowColor="#c36ef5";g.shadowBlur=24;g.fillStyle="#f0d8ff";
    g.fillText(ch,64,68);g.fillText(ch,64,68);
    return c;
  }
  const dustSprite=(()=>{
    const c=document.createElement("canvas");c.width=c.height=32;
    const g=c.getContext("2d"),r=g.createRadialGradient(16,16,0,16,16,16);
    r.addColorStop(0,"#f6e4ffff");r.addColorStop(.3,"#b36cf0bb");r.addColorStop(1,"#7a3fd000");
    g.fillStyle=r;g.fillRect(0,0,32,32);return c;
  })();
  let ps=[],rings=[],raf=0,last=0;
  const kf=()=>(A.k||1)*(A.live||1);
  function poly(x,y,r,n,rot){
    ctx.beginPath();
    for(let i=0;i<n;i++){const a=rot+i*6.2832/n,px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}
    ctx.closePath();
  }
  function burst(x,y){
    const k=kf(),nl=Math.max(3,Math.round(9*k)),nd=Math.max(10,Math.round(34*k));
    for(let i=0;i<nl;i++){
      const a=rnd(0,6.283),v=rnd(120,340);
      ps.push({t:0,life:rnd(.9,1.5),x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,s:rnd(28,64),rot:rnd(-1,1),vr:rnd(-4,4),ch:LET[(Math.random()*LET.length)|0]});
    }
    for(let i=0;i<nd;i++){
      const a=rnd(0,6.283),v=rnd(60,420);
      ps.push({t:0,life:rnd(.7,1.7),x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:rnd(5,15),dust:1,ph:rnd(0,6.28)});
    }
    if(ps.length>220)ps.splice(0,ps.length-220);
    rings.push({x,y,t:0});
    if(navigator.vibrate&&!A.save)try{navigator.vibrate(8)}catch(e){}
    kick();
  }
  function frame(now){
    raf=0;
    const dt=Math.min(.05,(now-last)/1000||.016);last=now;
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,W,H);
    ctx.globalCompositeOperation="lighter";
    const damp=Math.pow(.12,dt);
    for(const p of ps){
      p.t+=dt;p.vx*=damp;p.vy*=damp;
      if(p.dust){p.vy-=20*dt;p.x+=Math.sin(p.t*6+p.ph)*22*dt}
      p.x+=p.vx*dt;p.y+=p.vy*dt;
      const f=Math.max(0,1-p.t/p.life),a=Math.pow(f,1.2);
      if(p.dust){
        ctx.globalAlpha=a*(.6+.4*Math.sin(p.t*14+p.ph));
        ctx.drawImage(dustSprite,p.x-p.s/2,p.y-p.s/2,p.s,p.s);
      }else{
        p.rot+=p.vr*dt;
        const sp=sprites[p.ch];if(!sp)continue;
        ctx.globalAlpha=a*.85;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);
        const s=p.s*(1+.4*(1-f));ctx.drawImage(sp,-s/2,-s/2,s,s);ctx.restore();
      }
    }
    ctx.globalAlpha=1;
    for(const r of rings){
      r.t+=dt;
      const k=r.t/.6,rad=8+k*95,a=(1-k)*.75;
      for(let s=0;s<2;s++){
        poly(r.x,r.y,rad*(1-s*.25),6,s?-r.t*2:r.t*2);
        ctx.lineWidth=s?1:1.6;
        ctx.strokeStyle=(s?"rgba(94,231,255,":"rgba(200,130,255,")+(Math.max(0,a)*(s?.7:1)).toFixed(3)+")";
        ctx.stroke();
      }
    }
    ps=ps.filter(p=>p.t<p.life);rings=rings.filter(r=>r.t<.6);
    ctx.globalCompositeOperation="source-over";
    if(ps.length||rings.length)raf=requestAnimationFrame(frame);
  }
  function kick(){if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
  let sx=0,sy=0,st=0,id=-1;
  addEventListener("pointerdown",e=>{
    if(e.pointerType==="mouse")return;
    sx=e.clientX;sy=e.clientY;st=performance.now();id=e.pointerId;
  },{passive:true});
  addEventListener("pointerup",e=>{
    if(e.pointerId!==id)return;id=-1;
    if(Math.hypot(e.clientX-sx,e.clientY-sy)<12&&performance.now()-st<450)burst(e.clientX,e.clientY);
  },{passive:true});
  (document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{LET.forEach(ch=>{sprites[ch]=glyph(ch)})});
})();
