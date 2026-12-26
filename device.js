(()=>{
  const w=window,n=navigator,d=document.documentElement;
  const coarse=matchMedia("(pointer:coarse)").matches||(n.maxTouchPoints>0&&!matchMedia("(pointer:fine)").matches);
  const phone=coarse&&Math.min(screen.width,screen.height)<768;
  const mem=n.deviceMemory||4,cores=n.hardwareConcurrency||4;
  const conn=n.connection||{};
  const save=!!conn.saveData||/(^|-)2g$/.test(conn.effectiveType||"");
  const reduce=matchMedia("(prefers-reduced-motion: reduce)").matches;
  let score=0;
  if(cores>=8)score+=2;else if(cores>=6)score+=1;
  if(mem>=8)score+=2;else if(mem>=4)score+=1;
  if(!phone)score+=1;
  if(save||reduce)score=0;
  const tier=score>=4?"high":score>=2?"mid":"low";
  const K={high:1,mid:.6,low:.35};
  const A=w.ANDX={tier,phone,touch:coarse,reduce,save,k:phone?Math.min(K[tier],.78):K[tier],live:1,fps:60};
  d.classList.add("tier-"+tier);
  if(phone)d.classList.add("dev-phone");
  if(coarse)d.classList.add("dev-touch");
  if(!reduce){
    let f=0,t0=0;
    const probe=t=>{
      if(!t0)t0=t;f++;
      if(t-t0<900){requestAnimationFrame(probe);return}
      const fps=f*1000/(t-t0);A.fps=Math.round(fps);
      if(fps<40){A.live=fps<28?.4:.65;d.classList.add("tier-slow")}
    };
    addEventListener("load",()=>setTimeout(()=>requestAnimationFrame(probe),1200));
  }
  if(n.getBattery)n.getBattery().then(b=>{
    if(!b.charging&&b.level<.2){A.live=Math.min(A.live,.5);d.classList.add("tier-saver")}
  }).catch(()=>{});
})();
