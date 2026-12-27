(()=>{
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine=matchMedia("(pointer:fine)").matches;
  const mobile=matchMedia("(max-width:900px)").matches;
  if(reduce)return;
  document.documentElement.classList.add("fx");
  const secs=[...document.querySelectorAll("section[id]")].filter(s=>s.id!=="home");
  secs.forEach(s=>[...s.children].forEach((c,i)=>{c.classList.add("fx-i");c.style.setProperty("--i",Math.min(i,8))}));
  const io=new IntersectionObserver(entries=>{
    for(const entry of entries){
      entry.target.classList.toggle("fx-in",entry.isIntersecting);
      if(mobile&&entry.isIntersecting)io.unobserve(entry.target);
    }
  },mobile?{rootMargin:"48px 0px",threshold:0}:{threshold:.12});
  secs.forEach(s=>io.observe(s));
  if(!fine)return;
  const g=document.createElement("div");
  g.id="fxglow";g.innerHTML="<i></i>";document.body.append(g);
  let tx=innerWidth/2,ty=innerHeight/2,x=tx,y=ty,raf=0;
  const tick=()=>{
    x+=(tx-x)*.22;y+=(ty-y)*.22;
    g.style.transform="translate3d("+x+"px,"+y+"px,0)";
    raf=(Math.abs(tx-x)+Math.abs(ty-y)>.3)?requestAnimationFrame(tick):0;
  };
  addEventListener("pointermove",e=>{
    if(e.pointerType!=="mouse")return;
    tx=e.clientX;ty=e.clientY;
    g.classList.add("on");
    g.classList.toggle("hot",!!e.target.closest("a,button,summary,[data-sector]"));
    if(!raf)raf=requestAnimationFrame(tick);
  },{passive:true});
  document.addEventListener("pointerout",e=>{if(!e.relatedTarget)g.classList.remove("on")});
})();
