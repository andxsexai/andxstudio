"use strict";
const areas = ["Здоровье","Работа","Деньги","Общение","Отдых","Творчество","Семья","Развитие"];
const emptyLife = () => ({scores:[6,8,5,7,5,8,6,7],tasks:[],habits:[]});
const storageKey="andxstudio.life.v1";
let life=emptyLife();
try {
  const saved=JSON.parse(localStorage.getItem(storageKey));
  if(saved&&saved.scores?.length===8&&Array.isArray(saved.habits)&&Array.isArray(saved.tasks))life=saved;
} catch {}
function saveLife(){
  try{localStorage.setItem(storageKey,JSON.stringify(life))}
  catch{$("#life small").textContent="Хранилище недоступно. Данные останутся до перезагрузки."}
}
function resetLife(){
  life=emptyLife();try{localStorage.removeItem(storageKey)}catch{}
  drawWheel();
}
function point(i,r) {
  const a=i*Math.PI/4;
  return [r*Math.sin(a),-r*Math.cos(a)];
}
function drawWheel() {
  const nodes=areas.map((name,i)=>{
    const [x,y]=point(i,125),[cx,cy]=point(i,life.scores[i]*10);
    return `<g data-sector="${i}"><line x2="${x*.8}" y2="${y*.8}"/><circle cx="${cx}" cy="${cy}" r="3"/>
      <text x="${x}" y="${y+3}">${name}</text><text x="${x}" y="${y+16}">${life.scores[i]}</text></g>`;
  });
  const poly=values=>values.map((n,i)=>point(i,n*10).join(",")).join(" ");
  $("#radar").innerHTML=`<defs><linearGradient id="l"><stop stop-color="#fbb9ff" stop-opacity=".85"/><stop offset="1" stop-color="#7020eb" stop-opacity=".28"/></linearGradient></defs>
    ${[2,4,6,8,10].map(n=>`<polygon points="${poly(areas.map(()=>n))}"/>`).join("")}
    <polygon fill="url(#l)" stroke="#d89dff" points="${poly(life.scores)}"/>${nodes.join("")}`;
  $("#score").value=life.scores[+$("#area").value];
  $("#rating").textContent=$("#score").value+" / 10";
}
$("#rate").innerHTML=`<select id="area" aria-label="Сфера жизни">${areas.map((n,i)=>`<option value="${i}">${n}</option>`).join("")}</select><input id="score" type="range" min="1" max="10" aria-label="Оценка сферы"><output id="rating"></output>`;
$("#area").onchange=drawWheel;
$("#radar").onclick=e=>{
  const sector=e.target.closest("[data-sector]");
  if(sector){$("#area").value=sector.dataset.sector;drawWheel()}
};
$("#score").oninput=()=>{life.scores[+$("#area").value]=+$("#score").value;drawWheel();saveLife()};
drawWheel();

function dateKey(d) {
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,"0"),String(d.getDate()).padStart(2,"0")].join("-");
}
function openPlanner() {
  show("Планер",`<div class="date"><button aria-label="Назад на день">←</button><input id="date" type="date" aria-label="Дата плана" value="${dateKey(new Date())}"><button aria-label="Вперёд на день">→</button></div>
    <p id="stat" role="status"></p><progress value="0" max="1"></progress><div id="list"></div>
    <form id="add"><label>Добавить в план<select name="kind"><option value="tasks">Задача на выбранную дату</option><option value="habits">Ежедневная привычка</option></select></label>
    <input required maxlength="90" name="entry" aria-label="Название" placeholder="Например, записать демо"><button class="pill">Добавить +</button></form>
    <small>Задачи привязаны к дате. Привычки повторяются каждый день с выбранной даты. Оценки по умолчанию приведены для примера.</small>`,"Задачи и привычки");
  const date=$("#date");
  function render(){
    const day=date.value;
    if(!day)return;
    const list=$("#list");
    list.replaceChildren();
    let done=0,total=0;
    for(const kind of ["tasks","habits"]){
      const habit=kind==="habits";
      life[kind].forEach((item,index)=>{
        if(habit?item.date>day:item.date!==day)return;
        total++;
        const checked=habit?item.days.includes(day):item.done;
        if(checked)done++;
        const row=document.createElement("div");
        row.className="row task";
        row.innerHTML='<label><input type="checkbox"><span></span></label><small></small><button aria-label="Удалить">×</button>';
        row.querySelector("span").textContent=item.name;
        row.querySelector("small").textContent=habit?"Привычка":"Задача";
        const box=row.querySelector("input");
        box.checked=checked;
        box.onchange=()=>{
          if(habit)item.days=box.checked?[...item.days,day]:item.days.filter(d=>d!==day);
          else item.done=box.checked;
          saveLife();render();
        };
        row.querySelector("button").onclick=()=>{
          if(habit&&!confirm("Удалить привычку и все её отметки?"))return;
          life[kind].splice(index,1);saveLife();render();
        };
        list.append(row);
      });
    }
    $("progress").value=total?done/total:0;
    $("#stat").textContent=total?`Выполнено ${done} из ${total} · ${Math.round(done/total*100)}%`:"Пока нет задач на этот день.";
  }
  date.onchange=render;
  $$(".date button").forEach((b,i)=>b.onclick=()=>{if(!date.value)date.value=dateKey(new Date());date.stepUp(i?1:-1);render()});
  $("#add").onsubmit=e=>{
    e.preventDefault();
    const {entry,kind}=e.target.elements;
    if(!entry.value.trim()||!date.value)return;
    life[kind.value].push({name:entry.value.trim(),date:date.value,days:[],done:false});
    saveLife();entry.value="";render();
  };
  render();
}

let duration=1500,remaining=duration,deadline=0,interval;
function clockFace(){
  const m=Math.floor(remaining/60),s=remaining%60;
  $("#time").textContent=[m,s].map(x=>String(x).padStart(2,"0")).join(":");
  $(".dial").style.setProperty("--angle",(1-remaining/duration)*360+"deg");
  $("#start").textContent=deadline?"Пауза":remaining===0?"Повторить":remaining===duration?"Начать":"Продолжить";
}
function stopTimer(){clearInterval(interval);deadline=0;clockFace()}
function tick(){
  remaining=Math.max(0,Math.ceil((deadline-Date.now())/1000));
  if(!remaining)stopTimer();else clockFace();
}
$("#start").onclick=()=>{
  if(deadline){tick();return stopTimer()}
  if(!remaining)remaining=duration;
  deadline=Date.now()+remaining*1000;
  interval=setInterval(tick,250);clockFace();
};
$("#reset").onclick=()=>{remaining=duration;stopTimer()};
$$("[data-min]").forEach(b=>b.onclick=()=>{
  $$("[data-min]").forEach(n=>n.setAttribute("aria-pressed",n===b));
  duration=remaining=Number(b.dataset.min)*60;stopTimer();
});
