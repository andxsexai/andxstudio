"use strict";
(()=>{
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  const fine=matchMedia("(hover:hover) and (pointer:fine)");
  const low=navigator.connection?.saveData || navigator.hardwareConcurrency<4;
  const header=$("header"), stage=$(".stage"),pointer=$("#pointer");
  const stars=$("#stars"),dna=$("#helix"),ctx=stars.getContext("2d"),dc=dna.getContext("2d");
  const dust=Array.from({length:low?30:90},()=>[Math.random(),Math.random(),Math.random()]);
  let mx=0,my=0,frame=0,dnaSeen=false,first=true,last=0;
  let w=0,h=0;
  function fit(){
    w=stage.clientWidth;h=stage.clientHeight;
    stars.width=w;stars.height=h;
    dna.width=900;dna.height=1000;
    update();drawDNA(0);drawDust(0);
  }
  function drawDust(t){
    ctx.clearRect(0,0,w,h);
    dust.forEach(([a,b,z])=>{
      const x=w*a+mx*13*z+Math.sin(z*12+t*.3)*7;
      const y=(h*(1+b)-t*6*z)%h;
      ctx.fillStyle="rgba(231,184,255,"+(.31+.25*Math.sin(t+z*37))+")";
      ctx.beginPath();ctx.arc(x,(y+h)%h,z*1.35+.3,0,Math.PI*2);ctx.fill();
    });
  }
  function drawDNA(t){
    dc.clearRect(0,0,900,1000);
    dc.save();dc.translate(450,500);dc.rotate(.52+mx*.08);
    dc.globalCompositeOperation="lighter";
    const glow=dc.createRadialGradient(0,0,0,0,0,470);
    glow.addColorStop(0,"#662db950");glow.addColorStop(1,"#3d197000");
    dc.fillStyle=glow;dc.fillRect(-470,-470,940,940);
    for(let i=0;i<180;i++){
      const y=i*6-540;
      const p=y*.0108+t*.42;
      const radius=175+Math.sin(y*.007+t)*30;
      for(let j=0;j<2;j++){
        const a=p+Math.PI*j,x=Math.cos(a)*radius,z=Math.sin(a);
        if(!j&&i%3===0){
          dc.strokeStyle="#c596ff62";dc.lineWidth=1.5;
          dc.beginPath();dc.moveTo(x,y);dc.bezierCurveTo(x*.3,y+22,-x*.4,y-22,-x,y);dc.stroke();
        }
        for(let l=0;l<11;l++){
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
    if(now-last>(low?48:30)){
      if(first)drawDust(now/1000);
      if(dnaSeen)drawDNA(now/1000);
      last=now;
    }
    frame=requestAnimationFrame(animate);
  }
  function start(){if(!frame)frame=requestAnimationFrame(animate)}
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(entry.target===dna)dnaSeen=entry.isIntersecting;
      else first=entry.isIntersecting;
    }
    start();
  });
  observer.observe(stage);observer.observe(dna);
  document.addEventListener("visibilitychange",start);
  let sx=0,sy=0,sp=0,tp=0,smoothFrame=0;
  function paint(){
    smoothFrame=0;
    const motion=reduce.matches?0:1;
    const mobile=innerWidth<901;
    const k=motion?.075:1;
    sx+=(mx-sx)*k;sy+=(my-sy)*k;sp+=(tp-sp)*k;
    const p=motion*sp,shape=stage.style;
    shape.setProperty("--bx",(-sx*3*motion).toFixed(2)+"px");
    shape.setProperty("--by",(-sy*2*motion+p*h*.095).toFixed(2)+"px");
    shape.setProperty("--bz",(1+p*.11).toFixed(4));
    shape.setProperty("--px",(sx*3*motion-p*w*.027).toFixed(2)+"px");
    shape.setProperty("--py",(sy*2*motion+p*h*(mobile?.135:.065)).toFixed(2)+"px");
    shape.setProperty("--pz",(1.01+p*.38).toFixed(4));
    if(Math.abs(mx-sx)>.0004||Math.abs(my-sy)>.0004||Math.abs(tp-sp)>.0004)smoothFrame=requestAnimationFrame(paint);
  }
  function kick(){if(!smoothFrame)smoothFrame=requestAnimationFrame(paint)}
  function update(){
    const y=window.scrollY,progress=Math.min(1,Math.max(0,y/h));
    const motion=reduce.matches?0:1;
    const mobile=innerWidth<901;
    header.classList.toggle("scrolled",y>36);
    tp=progress;
    if(y<=h+100)kick();
    let current="home";
    for(const s of chapters){
      const rect=s.getBoundingClientRect();
      if(rect.top<innerHeight*.49)current=s.id;
      if(rect.top<innerHeight&&rect.bottom>0){
        const position=(rect.top+rect.height*.5-innerHeight*.5)/innerHeight;
        s.style.setProperty("--drift",(-position*motion*(mobile?18:48))+"px");
      }
    }
    const group={artist:"about",design:"projects",app:"ai",life:"ai"};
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
    if(first)requestUpdate();
  },{passive:true});
  document.addEventListener("pointerout",e=>{if(!e.relatedTarget)hide()});
  document.addEventListener("keydown",hide);
  window.addEventListener("blur",hide);
  window.addEventListener("resize",fit);
  window.addEventListener("scroll",requestUpdate,{passive:true});
  reduce.addEventListener("change",()=>{hide();fit();start()});
  document.querySelectorAll(".reels button").forEach(tile=>{
    tile.onpointermove=e=>{
      if(!fine.matches||reduce.matches)return;
      const b=tile.getBoundingClientRect();
      const tilt=(e.clientX-b.x)/b.width-.5;
      tile.style.transform="perspective(900px) rotateY("+tilt*24+"deg) scale(1.03)";
    };
    tile.onpointerleave=()=>tile.style.removeProperty("transform");
  });
  fit();start();
})();
