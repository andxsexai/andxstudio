(()=>{
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine=matchMedia("(pointer:fine)").matches;
  if(reduce)return;
  document.documentElement.classList.add("fx");
  const secs=[...document.querySelectorAll("section[id]")].filter(s=>s.id!=="home");
  secs.forEach(s=>[...s.children].forEach((c,i)=>{c.classList.add("fx-i");c.style.setProperty("--i",Math.min(i,8))}));
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle("fx-in",e.isIntersecting)),{threshold:.12});
  secs.forEach(s=>io.observe(s));
  if(!fine)return;
  const g=document.createElement("div");
  g.id="fxglow";g.innerHTML="<i></i>";document.body.append(g);
  let tx=innerWidth/2,ty=innerHeight/2,x=tx,y=ty,raf=0;
  const tick=()=>{
    x+=(tx-x)*.14;y+=(ty-y)*.14;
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
