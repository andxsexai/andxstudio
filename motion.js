"use strict";
(()=>{
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const upright=matchMedia("(max-width:600px) and (orientation:portrait)");
  const fine=matchMedia("(hover:hover) and (pointer:fine)");
  const phone=()=>innerWidth<901||(window.ANDX&&ANDX.phone);
  const low=()=>navigator.connection?.saveData||navigator.hardwareConcurrency<4||(window.ANDX&&ANDX.tier==="low");
  const header=$("header"), stage=$(".stage"), art=$(".art"),pointer=$("#pointer");
  const stars=$("#stars"),dna=$("#helix"),ctx=stars.getContext("2d",{alpha:true}),dc=dna.getContext("2d",{alpha:true});
  let dust=[];
  let mx=0,my=0,frame=0,dnaSeen=false,first=true,last=0,paintLast=0;
  let w=0,h=0,artHeight=0,dpr=1;
  const seedDust=()=>{
    const n=low()?28:phone()?42:90;
    dust=Array.from({length:n},()=>[Math.random(),Math.random(),Math.random()]);
  };
  function fit(){
    w=stage.clientWidth;h=stage.clientHeight;artHeight=art.clientHeight;
    dpr=Math.min(devicePixelRatio||1,phone()?1.25:1.6);
    stars.width=Math.round(w*dpr);stars.height=Math.round(h*dpr);
    stars.style.width=w+"px";stars.style.height=h+"px";
    ctx.setTransform(dpr,0,0,dpr,0,0);
    dna.width=phone()?640:900;dna.height=phone()?720:1000;
    seedDust();
    update();if(dnaSeen)drawDNA(0);drawDust(0);
  }
  function drawDust(t){
    ctx.setTransform(dpr,0,0,dpr,0,0);
    ctx.clearRect(0,0,w,h);
    const live=window.ANDX?ANDX.live:1;
    const count=Math.ceil(dust.length*live);
    for(let i=0;i<count;i++){
      const [a,b,z]=dust[i];
      const x=w*a+mx*13*z+Math.sin(z*12+t*.3)*7;
      const y=(h*(1+b)-t*6*z)%h;
      ctx.fillStyle="rgba(231,184,255,"+(.31+.25*Math.sin(t+z*37))+")";
      ctx.beginPath();ctx.arc(x,(y+h)%h,z*1.35+.3,0,Math.PI*2);ctx.fill();
    }
  }
  function drawDNA(t){
    const W=dna.width,H=dna.height,cx=W/2,cy=H/2;
    dc.setTransform(1,0,0,1,0,0);
    dc.clearRect(0,0,W,H);
    dc.save();dc.translate(cx,cy);dc.rotate(.52+mx*.08);
    dc.globalCompositeOperation="lighter";
    const glow=dc.createRadialGradient(0,0,0,0,0,H*.47);
    glow.addColorStop(0,"#662db950");glow.addColorStop(1,"#3d197000");
    dc.fillStyle=glow;dc.fillRect(-cx,-cy,W,H);
    const steps=phone()||low()?96:160;
    const gap=H/steps;
    const beads=phone()||low()?7:10;
    for(let i=0;i<steps;i++){
      const y=i*gap-cy;
      const p=y*.0108+t*.42;
      const radius=W*.19+Math.sin(y*.007+t)*W*.033;
      for(let j=0;j<2;j++){
        const a=p+Math.PI*j,x=Math.cos(a)*radius,z=Math.sin(a);
        if(!j&&i%3===0){
          dc.strokeStyle="#c596ff62";dc.lineWidth=1.5;
          dc.beginPath();dc.moveTo(x,y);dc.bezierCurveTo(x*.3,y+22,-x*.4,y-22,-x,y);dc.stroke();
        }
        for(let l=0;l<beads;l++){
          const px=x+Math.sin(a*7+l*.56)*l*2.7;
          const py=y+Math.cos(a*7+l*.56)*l*2;
          const r=l===0?5.5+z*2:1.55+z*.8;
          dc.globalAlpha=(.58+.33*z)*(l===0?1:.56);
          dc.fillStyle=l%2?"#9252df":"#efbeff";
          dc.beginPath();dc.arc(px,py,r,0,Math.PI*2);dc.fill();
        }
        dc.globalAlpha=1;
      }
    }
    dc.restore();
  }
  function animate(now){
    frame=0;
    if(document.hidden||reduce.matches||(!first&&!dnaSeen))return;
    const min=low()?40:phone()?32:16;
    if(now-last>=min){
      if(first)drawDust(now/1000);
      if(dnaSeen)drawDNA(now/1000);
      last=now;
    }
    frame=requestAnimationFrame(animate);
  }
  function start(){if(!frame)frame=requestAnimationFrame(animate)}
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.target===dna){
        dnaSeen=entry.isIntersecting;
        if(dnaSeen && reduce.matches)drawDNA(0);
      }
      else first=entry.isIntersecting;
    }
    start();
  },{rootMargin:"80px"});
  observer.observe(stage);observer.observe(dna);
  document.addEventListener("visibilitychange",start);
  let sx=0,sy=0,sp=0,tp=0,smoothFrame=0;
  const ease=(cur,target,dt,speed)=>cur+(target-cur)*(1-Math.pow(1-speed,dt*60));
  function paint(now){
    smoothFrame=0;
    const dt=Math.min(.05,((now||performance.now())-(paintLast||now||performance.now()))/1000||.016);
    paintLast=now||performance.now();
    const motion=reduce.matches?0:1;
    const mobile=phone();
    const k=motion ? (mobile ? .115 : .16) : 1;
    sx=ease(sx,mx,dt,k);sy=ease(sy,my,dt,k);sp=ease(sp,tp,dt,k);
    const p=motion*sp,shape=stage.style;
    shape.setProperty("--bx",(-sx*3*motion).toFixed(2)+"px");
    // The A starts at x=42 of 1672. Keep the whole word inside the viewport.
    const travel=p*artHeight*(upright.matches ? .062 : mobile ? .18 : .095);
    shape.setProperty("--by",(-sy*2*motion+travel).toFixed(2)+"px");
    shape.setProperty("--bz",(1+p*(mobile ? .018 : .032)).toFixed(4));
    shape.setProperty("--px",(sx*3*motion-p*w*(mobile ? .008 : .019)).toFixed(2)+"px");
    shape.setProperty("--py",(sy*2*motion+travel*(mobile ? 1 : .75)).toFixed(2)+"px");
    shape.setProperty("--pz",(1+p*(upright.matches ? .085 : mobile ? .14 : .27)).toFixed(4));
    if(Math.abs(mx-sx)>.0004||Math.abs(my-sy)>.0004||Math.abs(tp-sp)>.0004)smoothFrame=requestAnimationFrame(paint);
  }
  function kick(){if(!smoothFrame){paintLast=performance.now();smoothFrame=requestAnimationFrame(paint)}}
  function update(){
    const y=window.scrollY,progress=Math.min(1,Math.max(0,y/Math.max(1,h)));
    const motion=reduce.matches?0:1;
    const mobile=phone();
    header.classList.toggle("scrolled",y>36);
    tp=progress;
    if(y<=h+100)kick();
    let current="home";
    const vh=window.visualViewport?.height||innerHeight;
    for(const s of chapters){
      const rect=s.getBoundingClientRect();
      if(rect.top<vh*.49)current=s.id;
      if(rect.top<vh&&rect.bottom>0){
        const position=(rect.top+rect.height*.5-vh*.5)/vh;
        s.style.setProperty("--drift",(-position*motion*(mobile?14:42)).toFixed(2)+"px");
      }
    }
    const group={artist:"about",design:"projects",quest:"ai",result:"ai"};
    $$("nav a").forEach(a=>{
      if(a.hash==="#"+(group[current]||current))a.setAttribute("aria-current","location");
      else a.removeAttribute("aria-current");
    });
  }
  let pending=false;
  function requestUpdate(){
    if(!pending)requestAnimationFrame(()=>{pending=false;update()});
    pending=true;
  }
  const hide=()=>document.documentElement.classList.remove("cursor-on");
  document.addEventListener("pointermove",e=>{
    if(!fine.matches||reduce.matches||e.pointerType!=="mouse"||dialog.open)return hide();
    mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5;
    if(e.target.closest("input,textarea,select,video"))return hide();
    document.documentElement.classList.add("cursor-on");
    pointer.classList.toggle("over",!!e.target.closest("button,a,summary,[data-sector]"));
    pointer.style.transform=`translate3d(${e.clientX-3}px,${e.clientY-3}px,0)`;
    if(first)kick();
  },{passive:true});
  document.addEventListener("pointerout",e=>{if(!e.relatedTarget)hide()});
  document.addEventListener("keydown",hide);
  window.addEventListener("blur",hide);
  // The phone browser toolbar can change height on each frame during scroll.
  if("ResizeObserver" in window){
    const sizes=new ResizeObserver(()=>{
      if(w!==stage.clientWidth||h!==stage.clientHeight||artHeight!==art.clientHeight)fit();
    });
    sizes.observe(stage); sizes.observe(art);
  }else window.addEventListener("resize",fit);
  window.visualViewport?.addEventListener("resize",requestUpdate);
  window.addEventListener("scroll",requestUpdate,{passive:true});
  reduce.addEventListener("change",()=>{hide();fit();start()});
  document.querySelectorAll(".reels button").forEach(tile=>{
    tile.style.transition="transform .45s cubic-bezier(.2,.8,.2,1)";
    tile.onpointermove=e=>{
      if(!fine.matches||reduce.matches)return;
      const b=tile.getBoundingClientRect();
      const tilt=(e.clientX-b.x)/b.width-.5;
      tile.style.transform="perspective(900px) rotateY("+(tilt*16).toFixed(2)+"deg) scale(1.025)";
    };
    tile.onpointerleave=()=>tile.style.removeProperty("transform");
  });
  fit();start();
})();
