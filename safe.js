(()=>{
  const KEY="andx-consent-v1";
  let state=null;
  try{state=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}
  const subs=[];
  const api=window.andxConsent={
    get:()=>state,
    analytics:()=>!!(state&&state.analytics),
    onAnalytics(cb){subs.push(cb);if(api.analytics())cb()},
    open:()=>show()
  };
  function save(v){
    state={necessary:true,analytics:!!v,ts:Date.now()};
    try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}
    if(state.analytics)subs.forEach(f=>f());
  }
  function show(inline=false){
    const existing=document.getElementById("cookie-bar");
    if(existing){
      if(!inline)document.body.append(existing);
      return;
    }
    const bar=document.createElement("div");
    bar.id="cookie-bar";bar.setAttribute("role","dialog");bar.setAttribute("aria-label","Согласие на cookie");
    const p=document.createElement("p");
    p.textContent="Cookie: только необходимые. Аналитика — с вашего согласия. ";
    const a=document.createElement("button");a.type="button";a.dataset.panel="privacy";a.textContent="Политика";a.style.cssText="color:#e3a8ff;text-decoration:underline;text-underline-offset:2px;background:none;border:0;padding:0;font:inherit";p.append(a);
    const row=document.createElement("div");
    const no=document.createElement("button");no.type="button";no.textContent="Только необходимые";
    const yes=document.createElement("button");yes.type="button";yes.className="ok";yes.textContent="Принять";
    no.onclick=()=>{save(false);bar.remove()};
    yes.onclick=()=>{save(true);bar.remove()};
    row.append(no,yes);bar.append(p,row);
    const parent=inline?document.getElementById("home"):document.body;
    parent.append(bar);
  }
  if(/[?&]reset-cookie/.test(location.search)){try{localStorage.removeItem(KEY)}catch(e){}state=null}
  if(!state)show(true);
  document.addEventListener("click",e=>{if(e.target.closest("[data-cookie-settings]")){e.preventDefault();show()}});
  const harden=()=>document.querySelectorAll('a[target="_blank"]').forEach(a=>{
    const rel=new Set((a.getAttribute("rel")||"").split(/\s+/).filter(Boolean));
    rel.add("noopener");rel.add("noreferrer");a.setAttribute("rel",[...rel].join(" "));
  });
  harden();
  new MutationObserver(harden).observe(document.documentElement,{childList:true,subtree:true});
})();
