"use strict";
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const dialog = $("dialog"), modal = $("#modal");
const chapters = $$("main>section");
const arrow = '<svg aria-hidden="true"><use href="#go"/></svg>';
const external = 'target="_blank" rel="noopener noreferrer"';
const isPromo = () => Date.now() < offerEnd;
const number = i => String(i+1).padStart(2,"0");
const serviceKeys = Object.keys(services).filter(k=>!["general","free"].includes(k));

function refreshOffer() {
  const active = isPromo();
  $(".gift").hidden = !active;
  $("#book").dataset.order = active ? "free" : "general";
  $("#book").innerHTML = (active ? "Записаться бесплатно " : "Оставить заявку ") + arrow;
  $("#invite").textContent = active
    ? "До 31 декабря включительно каждому, кто оставит заявку, — бесплатная консультация на 30 минут. Обсудим вашу идею и выберем первый шаг."
    : "Расскажите о своей задаче. Обсудим формат, сроки и стоимость в Telegram.";
}
refreshOffer();
document.addEventListener("visibilitychange",refreshOffer);
if(isPromo() && offerEnd-Date.now()<2147483647) {
  setTimeout(()=>{
    refreshOffer();
    if (dialog.open && modal.querySelector('[data-promo]')) panel("catalog");
  },offerEnd-Date.now()+100);
}
function serviceRows(keys) {
  return keys.map(k=>{
    const [name,duration,price] = services[k];
    return `<button data-order="${k}" class="row"><b>${name}</b><small>${duration}</small><strong>${price}</strong>${arrow}</button>`;
  }).join("");
}
$(".service-list").innerHTML = serviceRows(serviceKeys.slice(0,5));
function songRows(items) {
  return items.map(({title,duration},i)=>`<button class="row song" data-track="${i}"><small>${number(i)}</small><b>${title}</b><small>${duration}</small>${arrow}</button>`).join("");
}
$("#tracks").innerHTML = songRows(tracks.slice(0,5));

function clearPlayer(){
  modal.querySelectorAll("video").forEach(v=>v.pause());
}
function show(title,html,tag="ANDX Studio",type="") {
  clearPlayer();
  dialog.className=type;
  modal.innerHTML=`<div class="eyebrow">${tag}</div><h2 id="modal-title" tabindex="-1">${title}</h2>${html}`;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $("#modal-title").focus({preventScroll:true});
}
dialog.addEventListener("close",()=>{clearPlayer();modal.replaceChildren()});
$(".close").onclick=()=>dialog.close();
dialog.addEventListener("click",e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
});
function panel(type) {
  switch(type) {
    case "menu":
      show("Разделы",`<a class="row artlive-menu" href="https://andx-threads.vercel.app/play" target="_blank" rel="noopener"><small>✦</small><b>ARTLIVE · Игра и кабинет</b>${arrow}</a><a class="text-btn" href="https://andx-threads.vercel.app/play#register" target="_blank" rel="noopener">Подать заявку · 15 вопросов ↗</a>`+chapters.map((s,i)=>`<a href="#${s.id}" class="row"><small>${number(i)}</small><b>${s.dataset.name}</b>${arrow}</a>`).join("")+'<button class="text-btn" data-panel="pay">Оплата ↗</button>');
      break;
    case "music":
      show("Релизы ANDX",songRows(tracks)+'<div class="inline"><a href="https://music.yandex.ru/artist/6024682">Яндекс Музыка ↗</a><a href="https://music.apple.com/us/artist/andx/1665364455">Apple Music ↗</a><a href="https://ok.ru/music/artist/122900633854714">ОК Музыка ↗</a></div>',"Выберите трек");
      break;
    case "pay":
      show("Оплата",`<h3>Разовая консультация</h3>
      <a class="row" href="${consultationURL}" ${external}><b>Биометрия личности</b><small>60 мин</small><strong>3 000 ₽</strong>${arrow}</a>
      <p>Остальные услуги — по предварительной записи.</p>
      <button class="text-btn" data-panel="catalog">Услуги и цены ↗</button>
      <details><summary>Подписки ANDX</summary><p>Автопродление каждый месяц до отмены. Подписки оформляются отдельно от консультации.</p>
      ${subscriptions.map(([name,desc,price,id])=>`<a class="row" ${external} href="${subscriptionBase+id}"><b>${name}<small>${desc}</small></b><strong>${price} ₽/мес</strong>${arrow}</a>`).join("")}</details>`,"Оформление на Lava.top");
      break;
    case "catalog":
      show("Услуги и цены",(isPromo()?'<button data-promo class="text-btn" data-order="free">30 минут бесплатно до 31 декабря ↗</button>':"")+serviceRows(serviceKeys));
      break;
    case "privacy":
      show("Данные и cookie",`<p>Сайт не ставит рекламные или аналитические cookie. Ответы в ANDX Quest, выбор бонуса и отметки о выполнении сохраняются в этом браузере. Результат рассчитывается на устройстве.</p>
      <p>ARTLIVE открывается на отдельном сайте. Игра и просмотр кабинета доступны без регистрации. Для заявки понадобятся псевдоним, режим, настройки маршрута и данные для входа. Пароль и секретная фраза проверяются по хешам. Для входа используется cookie сеанса. Разработчик отдельно подтверждает регистрацию и подключение соцсетей.</p>
      <p>Если решишь обсудить план, можно отредактировать короткое резюме перед переходом в Telegram. Полный список ответов остаётся на устройстве.</p>
      <p>Текст заявки формируется на устройстве. При переходе он передаётся Telegram в ссылке и открывается как черновик. Сообщение отправляете вы. Не указывайте пароли, данные карт и другую конфиденциальную информацию.</p>
      <p>Оплата проходит на сайте Lava.top. Хостинг, соцсети и внешние сервисы обрабатывают данные по своим правилам.</p>
      <div class="inline"><a href="https://telegram.org/privacy">Telegram ↗</a><a href="https://lava.top/">Lava.top ↗</a><a href="https://docs.github.com/ru/site-policy/privacy-policies/github-general-privacy-statement">GitHub ↗</a></div>
      <button class="text-btn" id="purge-quest">Удалить прогресс квеста</button>
      <button class="text-btn" id="purge" hidden>Удалить старые данные планера и баланса</button>`);
      $("#purge-quest").onclick=()=>{
        if(!confirm("Удалить ответы, бонус и отметки в плане на этом устройстве?"))return;
        $("#purge-quest").textContent=andxQuest.reset()?"Прогресс удалён":"Не удалось очистить хранилище браузера";
      };
      try{$("#purge").hidden=!localStorage.getItem("andxstudio.life.v1")}catch{}
      $("#purge").onclick=()=>{
        if(!confirm("Удалить старые задачи, привычки и оценки на этом устройстве?"))return;
        try{localStorage.removeItem("andxstudio.life.v1");$("#purge").textContent="Данные удалены";$("#purge").disabled=true}
        catch{$("#purge").textContent="Не удалось очистить хранилище браузера"}
      };
  }
}
function song(i){
  const {title,duration,platforms}=tracks[i];
  show(title,Object.entries(platforms).map(([name,url])=>`<a class="row" href="${url}" ${external}><b>${name}</b>${arrow}</a>`).join("")+'<button class="text-btn" data-panel="music">← Все треки</button>',"ANDX · "+duration+" · Слушать на");
}
function order(key,context=""){
  if(key==="free"&&!isPromo())key="general";
  const [name,duration,price,description]=services[key];
  const options=serviceKeys.map(k=>`<option value="${k}" ${k===key?'selected':''}>${services[k][0]}</option>`).join("");
  show(name,`
    <p>${description}</p>
    ${key==="bio"?`<a class="pill buy" href="${consultationURL}" ${external}>Оплатить 3 000 ₽ ${arrow}</a>`:""}
    <form id="request" ${key==="free"?"data-promo":""}>
      <label>Что вас интересует?
        <select name="topic"><option value="general">Обсудить идею</option>${options}</select>
      </label>
      <label>Как к вам обращаться?<input name="name" maxlength="60" placeholder="Имя" autocomplete="given-name"></label>
      <label>Задача и удобное время<textarea maxlength="480" name="task" rows="2" placeholder="Что хотите обсудить? Когда удобно созвониться?"></textarea></label>
      <button class="pill" type="submit">${key==="free"?"Записаться в Telegram":"Обсудить в Telegram"} ${arrow}</button>
      <small>Откроется черновик для @andxstars. Нажмите «Отправить» в Telegram, чтобы я получил заявку.</small>
      <button class="copy-request" type="button">Скопировать заявку</button>
    </form>
    ${key!=="free"&&isPromo()?'<button class="text-btn" data-order="free" data-promo>30 минут бесплатно · до 31 декабря ↗</button>':""}
    `,[duration,price].filter(Boolean).join(" · ")||"Заявка");
  const form=$("#request");
  if(context)form.elements.task.value=context;
  if(key!=="general"&&key!=="free"){
    form.elements.topic.closest("label").hidden=true;
  }
  function message() {
    const data=new FormData(form), topic=data.get("topic"), who=data.get("name").trim(), task=data.get("task").trim();
    return ["Привет, ANDX!"+(who?" Меня зовут "+who+".":""),
      key==="free"&&isPromo()?"Хочу записаться на бесплатную предновогоднюю консультацию на 30 минут.":"Заявка с сайта ANDX Studio.",
      topic==="general"?"Хочу обсудить идею.":"Интересует «"+services[topic][0]+"».",task].filter(Boolean).join("\n");
  }
  form.onsubmit=e=>{
    e.preventDefault();
    if(key==="free"&&!isPromo()){refreshOffer();return order("general")}
    window.open(telegram+"?text="+encodeURIComponent(message()),"_blank","noopener,noreferrer");
  };
  $(".copy-request").onclick=async e=>{
    const button=e.currentTarget;
    try{await navigator.clipboard.writeText(message());button.textContent="Заявка скопирована"}
    catch{const box=document.createElement("textarea");box.value=message();box.readOnly=true;button.replaceWith(box);box.select()}
  };
}
const examples=[
  ["flow","Световые нити","Полупрозрачные линии сплетаются и рассыпаются в темноте. Такой ритм подойдёт для обложки в движении или заставки трека."],
  ["bloom","Куб в цвету","Грани куба собирают изображения цветов. В таком формате можно показать серию продуктов или смену образов."]
];
function reel(i) {
  const [file,name,description]=examples[i];
  show(name,`<div class="viewer"><video controls playsinline autoplay muted preload="metadata" poster="assets/${file}.webp" src="assets/${file}.mp4"></video>
    <div><p>${description}</p><button class="pill" id="similar">Обсудить ролик ${arrow}</button><button class="text-btn" data-reel="${1-i}">Другой референс →</button></div></div>`,"Видеореференс · 0"+(i+1)+" / 02","theater");
  $("#similar").onclick=()=>order("reels","Мне нравится референс «"+name+"». ");
}
document.addEventListener("click",event=>{
  const target=event.target.closest("button,a");
  if(!target)return;
  const d=target.dataset;
  if(d.panel)panel(d.panel);
  if(d.order)order(d.order);
  if(d.track!==undefined)song(+d.track);
  if(d.reel!==undefined)reel(+d.reel);
  if(d.color!==undefined){
    $(".sleeve").style.setProperty("--hue",d.color+"deg");
    $$("[data-color]").forEach(b=>b.setAttribute("aria-pressed",b===target));
  }
  if(target.matches('dialog a[href^="#"]'))dialog.close();
});

// The hero is the only full-size illustration needed before scrolling.
function revealArt(element){
  if(element.dataset.poster)element.poster=element.dataset.poster;
  element.classList.remove("deferred");
}
const artwork=$$(".deferred,video[data-poster]");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      revealArt(entry.target);
      observer.unobserve(entry.target);
    }
  },{rootMargin:"0px 0px -1px"});
  artwork.forEach(el=>observer.observe(el));
  // Start loading the next portrait with the first swipe, before it comes into view.
  if(matchMedia("(max-width:900px)").matches && !navigator.connection?.saveData){
    const about=$(".portrait-two");
    const warmPortrait=()=>{
      if(window.scrollY<=0 || window.scrollY>window.innerHeight)return;
      observer.unobserve(about);
      revealArt(about);
      window.removeEventListener("scroll",warmPortrait);
    };
    window.addEventListener("scroll",warmPortrait,{passive:true});
  }
}else artwork.forEach(revealArt);

$$(".reels video").forEach(v=>{
  const preview=()=>{
    if(navigator.connection?.saveData ||
       !matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference)").matches)return;
    if(!v.hasAttribute("src"))v.src=v.dataset.src;
    v.play().catch(()=>{});
  };
  v.parentElement.onmouseenter=preview;
  v.parentElement.onmouseleave=()=>v.pause();
  v.parentElement.onclick=()=>v.pause();
});
