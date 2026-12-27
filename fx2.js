(()=>{
  if(matchMedia("(prefers-reduced-motion: reduce)").matches||window.ANDX?.save)return;
  const low=(navigator.hardwareConcurrency||8)<=4;
  const all=[...document.querySelectorAll("section[id]")];
  const home=document.getElementById("home")||all[0];
  if(!home)return;
  const second=all[all.indexOf(home)+1];
  const LET="ANDXSTARS".split("");
  const sprites={};
  const rnd=(a,b)=>a+Math.random()*(b-a);
  function glyph(ch){
    const c=document.createElement("canvas");c.width=c.height=160;
    const g=c.getContext("2d");
    g.font="800 96px Montserrat,Arial,sans-serif";g.textAlign="center";g.textBaseline="middle";
    g.shadowColor="#c36ef5";g.shadowBlur=30;g.fillStyle="#ecd0ff";
    g.fillText(ch,80,84);g.fillText(ch,80,84);
    return c;
  }
  const dustSprite=(()=>{
    const c=document.createElement("canvas");c.width=c.height=32;
    const g=c.getContext("2d"),r=g.createRadialGradient(16,16,0,16,16,16);
    r.addColorStop(0,"#f2d8ffff");r.addColorStop(.3,"#b36cf0aa");r.addColorStop(1,"#7a3fd000");
    g.fillStyle=r;g.fillRect(0,0,32,32);return c;
  })();
  const stages=[];
  let raf=0,last=0,mxg=-1e4,myg=-1e4,ready=false;
  addEventListener("pointermove",e=>{mxg=e.clientX;myg=e.clientY},{passive:true});
  function seed(st){
    const phone=innerWidth<901||(window.ANDX&&ANDX.phone);
    const c=st.cfg,k=(window.ANDX?ANDX.k:((low||innerWidth<900)?.5:1))*(phone?.72:1);
    const area=Math.min(3,Math.max(.6,st.w*st.h/(1400*850)));
    st.dust=Array.from({length:Math.round(c.dust*k*area)},()=>({
      x:rnd(0,st.w),y:rnd(0,st.h),vx:rnd(-8,8),vy:-rnd(6,22),s:rnd(6,c.dustMax),ph:rnd(0,6.28)
    }));
    const letters=phone && (st.sec.id==="home"||st.sec.id==="about") ? 0 : Math.round(c.letters*k*area);
    st.lets=Array.from({length:letters},()=>({
      ch:LET[Math.floor(Math.random()*LET.length)],x:rnd(0,st.w),y:rnd(0,st.h),
      vx:rnd(-6,6),vy:-rnd(5,14),sz:rnd(46,c.letMax),rot:rnd(-.5,.5),vr:rnd(-.12,.12),ph:rnd(0,6.28)
    }));
  }
  function make(sec,cfg){
    if(getComputedStyle(sec).position==="static")sec.style.position="relative";
    const cv=document.createElement("canvas");
    cv.setAttribute("aria-hidden","true");
    cv.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;mix-blend-mode:screen";
    sec.append(cv);
    cv.width=cv.height=1;
    const st={sec,cv,ctx:cv.getContext("2d"),cfg,w:1,h:1,dpr:1,dust:[],lets:[],vis:false};
    const size=()=>{
      if(!st.vis)return;
      const r=sec.getBoundingClientRect();
      if(st.w===r.width&&st.h===r.height)return;
      const phone=innerWidth<901||(window.ANDX&&ANDX.phone);
      st.dpr=Math.min(devicePixelRatio||1,phone?1.2:1.5,Math.sqrt((phone?1400000:2500000)/Math.max(1,r.width*r.height)));
      st.w=Math.max(1,r.width);st.h=Math.max(1,r.height);
      cv.width=Math.round(st.w*st.dpr);cv.height=Math.round(st.h*st.dpr);
      seed(st);
    };
    const resizer=new ResizeObserver(size);
    new IntersectionObserver(es=>{
      st.vis=es[es.length-1].isIntersecting;
      if(st.vis){
        size();resizer.observe(sec);kick();
      }else{
        resizer.unobserve(sec);
        // Release offscreen drawing buffers instead of keeping ten full-size canvases.
        cv.width=cv.height=st.w=st.h=1;
      }
    }).observe(sec);
    stages.push(st);
  }
  function draw(st,t,dt){
    const {ctx,cfg:c,w,h}=st,sp=c.speed;
    const r=st.cv.getBoundingClientRect();
    const mx=mxg-r.left,my=myg-r.top;
    const inside=mx>0&&my>0&&mx<w&&my<h;
    ctx.setTransform(st.dpr,0,0,st.dpr,0,0);
    ctx.clearRect(0,0,w,h);
    for(const p of st.lets.slice(0,Math.ceil(st.lets.length*(window.ANDX?ANDX.live:1)))){
      p.x+=(p.vx*sp+Math.sin(t*.35*sp+p.ph)*14*sp)*dt;
      p.y+=p.vy*sp*dt;p.rot+=p.vr*sp*dt;
      if(inside){
        const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy)||1;
        if(d<260){const f=1-d/260;p.x+=dx/d*40*f*dt*sp;p.y+=dy/d*40*f*dt*sp}
      }
      if(p.y<-p.sz){p.y=h+p.sz;p.x=rnd(0,w)}
      if(p.x<-p.sz)p.x=w+p.sz;if(p.x>w+p.sz)p.x=-p.sz;
      const edge=Math.max(0,Math.min(1,p.y/(h*.14),(h-p.y)/(h*.14)));
      const a=c.lA*(.35+.65*(.5+.5*Math.sin(t*.55*sp+p.ph)))*edge;
      const s=p.sz*(1+.07*Math.sin(t*1.2*sp+p.ph));
      ctx.globalAlpha=a;ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);
      const sp1=sprites[p.ch];if(sp1)ctx.drawImage(sp1,-s/2,-s/2,s,s);
      ctx.restore();
    }
    for(const p of st.dust.slice(0,Math.ceil(st.dust.length*(window.ANDX?ANDX.live:1)))){
      p.x+=(p.vx*sp+Math.sin(t*.7*sp+p.ph)*8*sp)*dt;
      p.y+=p.vy*sp*dt;
      if(inside){
        const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy)||1;
        if(d<230){
          const f=1-d/230;
          if(c.swirl){p.x+=(-dy/d*110-dx/d*45)*f*dt;p.y+=(dx/d*110-dy/d*45)*f*dt}
          else{p.x+=dx/d*30*f*dt;p.y+=dy/d*30*f*dt}
        }
      }
      if(p.y<-20){p.y=h+20;p.x=rnd(0,w)}
      if(p.x<-20)p.x=w+20;if(p.x>w+20)p.x=-20;
      ctx.globalAlpha=.3+.7*(.5+.5*Math.sin(t*1.7*sp+p.ph*3));
      ctx.drawImage(dustSprite,p.x-p.s/2,p.y-p.s/2,p.s,p.s);
    }
    ctx.globalAlpha=1;
  }
  function frame(now){
    raf=0;
    if(document.hidden)return;
    if(now-last<(phone||low?32:16)){raf=requestAnimationFrame(frame);return}
    const t=now/1000,dt=Math.min(.05,(now-last)/1000||.016);last=now;
    let any=false;
    for(const st of stages)if(st.vis){any=true;draw(st,t,dt)}
    if(any&&!document.hidden)raf=requestAnimationFrame(frame);
  }
  function kick(){if(ready&&!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
  document.addEventListener("visibilitychange",kick);
  const phone=innerWidth<901||(window.ANDX&&ANDX.phone);
  all.forEach((s,i)=>{const k=i===0?0:Math.min(i,4);make(s,i===0?{letters:phone?5:11,dust:phone?36:70,speed:1,lA:phone?.14:.2,letMax:phone?54:120,dustMax:phone?12:18,swirl:false}:{letters:phone?7+k:16+k*2,dust:phone?48+k*8:110+k*12,speed:1.35+(i%2)*.45,lA:phone?.18:.26,letMax:phone?62:140,dustMax:phone?14:22,swirl:i%2===1})});
  (document.fonts?document.fonts.ready:Promise.resolve()).then(()=>{
    LET.forEach(ch=>{sprites[ch]=glyph(ch)});ready=true;kick();
  });
})();
