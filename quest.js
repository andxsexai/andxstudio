"use strict";
const andxQuest = (() => {
  const levels = ["Цель", "Опыт", "Что мешает", "Инструменты", "Свой формат", "Первый шаг"];
  const questions = [
    ["Что хочешь сделать за месяц?", "Снять серию Reels", "Применить ИИ в работе", "Стать увереннее в кадре", "Представить себя и свой проект"],
    ["Для кого ты это делаешь?", "Для себя", "Для подписчиков", "Для клиентов", "Для команды"],
    ["Сколько времени найдётся в обычный день?", "5 минут", "15 минут", "Полчаса", "Час"],
    ["Как поймёшь, что есть результат?", "Появится готовая работа", "Получу обратную связь", "Смогу делать это быстрее", "Начну делать это регулярно"],
    ["Что чаще всего тормозит тебя на старте?", "Слишком много идей", "Не хватает времени", "Боюсь чужой оценки", "Путаюсь в инструментах"],

    ["Когда ты в последний раз пробовал это сделать?", "На этой неделе", "В прошлом месяце", "Давно, больше месяца назад", "Это будет первая попытка"],
    ["С чего обычно начинаешь?", "Ищу примеры", "Пишу план", "Сразу пробую", "Спрашиваю совета"],
    ["Что у тебя уже есть для этой задачи?", "Заметки с идеями", "Первые черновики", "Готовые примеры работ", "Пока только желание"],
    ["Что было полезнее всего в прошлый раз?", "Повторить за автором урока", "Сделать несколько попыток", "Разобрать работу с кем-то", "Ещё не знаю"],
    ["До какого этапа обычно доходишь?", "До выбора идеи", "До первого черновика", "До готовой версии", "Уже показываю результат другим"],

    ["Какой момент забирает больше всего сил?", "Выбрать тему", "Собрать материалы", "Переделать после ошибки", "Показать готовое"],
    ["Что делаешь, когда первая версия не нравится?", "Начинаю с нуля", "Правлю одну деталь", "Откладываю на потом", "Показываю знакомому"],
    ["Когда в последний раз откладывал эту задачу?", "Сегодня", "На этой неделе", "Больше недели назад", "Пока не откладывал"],
    ["Чего не хватало в тот момент?", "Понятного примера", "Свободного времени", "Тихого места", "Взгляда со стороны"],
    ["Что помогло бы вернуться к задаче?", "Короткий шаблон", "Таймер на один подход", "Разбор примера", "Совместная практика"],

    ["Как ты сейчас используешь ИИ?", "Пока не пробовал", "Задаю вопросы", "Создаю тексты или картинки", "Встроил в рабочие процессы"],
    ["Какую часть работы хочется упростить?", "Поиск идеи", "Составление плана", "Подготовку черновика", "Проверку результата"],
    ["Что сложнее всего при работе с ИИ?", "Начать диалог", "Объяснить задачу", "Получить ответ в своём стиле", "Проверить качество"],
    ["Как тебе удобнее зафиксировать идею?", "Напечатать пару строк", "Записать голосовое", "Сделать фото", "Снять короткое видео"],
    ["Как ты решишь, что подсказка ИИ годится?", "Проверю факты", "Сравню со своим вариантом", "Проверю на маленьком примере", "Обсужу с человеком"],

    ["В каком формате удобнее учиться?", "Самостоятельно по шагам", "По видео с примером", "С наставником", "Вместе с командой"],
    ["Какая обратная связь полезнее?", "Одна точная правка", "Сравнение двух вариантов", "Вопросы зрителя", "Пока хочу оценить сам"],
    ["Где получится спокойно поработать?", "Дома", "В студии или офисе", "В дороге", "На прогулке"],
    ["Какой ритм тебе ближе?", "Немного каждый день", "Несколько длинных подходов", "Один день на весь проект", "По настроению"],
    ["Какую помощь искал в последний раз?", "Готовый шаблон", "Урок или инструкцию", "Личный разбор", "Справлялся своими силами"],

    ["Когда завтра есть свободное окно?", "Утром", "В обед", "Вечером", "Время пока плавает"],
    ["С какого действия готов начать?", "Сформулировать мысль", "Выбрать один пример", "Сделать пробную версию", "Попросить о помощи"],
    ["Кто увидит первую версию?", "Пока только я", "Близкий человек", "Коллега или наставник", "Подписчики"],
    ["Что сравнишь в начале и конце недели?", "Количество готовых работ", "Время на задачу", "Понятность результата", "Насколько легко начинать"],
    ["Что хочешь оставить себе на седьмой день?", "Работу для портфолио", "Шаблон для повторения", "Заметки с выводами", "Идею для следующей недели"]
  ];
  const paths = [
    {
      title:"Первый ролик", advice:"Сними один дубль на 15 секунд. Покажи результат в первом кадре, затем один шаг, который к нему привёл.",
      template:"Хочу показать ___ . В начале зритель видит ___ . Затем я показываю, как ___ . В конце предлагаю попробовать ___ .",
      draft:"Сними три коротких кадра. Покажи исходную ситуацию, главное действие и результат.",
      polish:"Убери длинное вступление. Проверь без звука, понятно ли по первому кадру, о чём ролик.",
      example:"Покажи черновой кадр, процесс съёмки и финальный ролик."
    },
    {
      title:"ИИ в работе", advice:"Выбери одно повторяющееся действие. Замерь, сколько времени оно занимает, и попробуй сделать его с ИИ на вымышленном примере.",
      template:"Помоги мне сделать ___ для ___ . Есть такие исходные данные — ___ . Нужен результат в виде ___ . Если данных мало, сначала задай два вопроса.",
      draft:"Попроси ИИ подготовить один черновик по шаблону. Бери только открытые или вымышленные данные.",
      polish:"Сравни черновик с обычным способом работы. Проверь факты и убери всё, чего не было в исходных данных.",
      example:"Покажи длинную заметку, запрос к ИИ и короткий список действий."
    },
    {
      title:"Свобода в кадре", advice:"Поставь телефон на уровне глаз. Скажи одну фразу так, будто записываешь сообщение другу. Сохрани первый дубль для сравнения.",
      template:"Раньше мне было сложно ___ . Однажды я попробовал такой шаг — ___ . Вот что изменилось — ___ .",
      draft:"Запиши одну мысль дважды. Первый раз скажи её спокойно, второй — как увлекательную новость для друга.",
      polish:"Послушай оба дубля без картинки. Выбери один и перезапиши с короткой паузой перед ключевым словом.",
      example:"Произнеси одну фразу дважды и покажи, как пауза меняет впечатление."
    },
    {
      title:"Я и мой проект", advice:"Закончи фразу «Я помогаю людям сделать…». Замени общее обещание одним примером работы, который можно показать.",
      template:"Я помогаю ___ решить ___ . Для этого я ___ . Вот пример моей работы — ___ . Первый шаг для знакомства — ___ .",
      draft:"Собери короткую визитку из трёх частей. Кому ты помогаешь, что делаешь и какой пример это показывает.",
      polish:"Прочитай визитку вслух. Замени одно абстрактное слово наблюдаемым действием и добавь простой способ связаться.",
      example:"Покажи задачу клиента, один этап работы и результат без личных данных."
    }
  ];
  const barriers = [
    "Выбери только одну идею, которую можно проверить сегодня. Остальные сохрани на потом.",
    "Освободи одно короткое окно. Заранее открой нужный файл, чтобы не тратить время на подготовку.",
    "Первую версию можно оставить себе. Оцени только одну деталь, с которой готов поработать.",
    "На этой неделе используй одно знакомое приложение. Остальные инструменты подождут."
  ];
  const stages = [
    "Оставь две идеи и выбери ту, где уже есть материал.",
    "Разреши первому черновику быть коротким. Заверши его до следующей правки.",
    "Сохрани готовую версию и проверь её по одному критерию.",
    "У тебя уже есть опыт показа. Сравни реакции на две разные подачи одной идеи."
  ];
  const tools = [
    "Предложи три разных подхода к этой задаче и одну причину выбрать каждый.",
    "Разбей задачу на три действия. Начни с самого короткого.",
    "Подготовь первый черновик. Отдельно укажи, какие детали нужно добавить мне.",
    "Найди в примере одно неясное место и предложи два способа его исправить."
  ];
  const formats = [
    "Пройди один шаг сам и запиши, что получилось. Это станет твоей инструкцией на завтра.",
    "Посмотри один короткий пример, закрой видео и повтори приём на своём материале.",
    "Принеси на разбор один черновик и один конкретный вопрос о нём.",
    "Разделите роли. Один делает черновик, другой объясняет, как понял основную мысль."
  ];
  const bonusNames=["Сценарий Reels", "Три промпта для ИИ", "Уверенность в кадре"];
  const key="andxstudio.quest.v1";
  const fresh=()=>({answers:[],step:0,pause:false,bonus:-1,done:[]});
  let state=fresh(),saved=true;
  const valid=(n,max)=>Number.isInteger(n)&&n>=0&&n<max;
  try{
    const prev=JSON.parse(localStorage.getItem(key));
    if(prev && Array.isArray(prev.answers) && prev.answers.length<=questions.length &&
       prev.answers.every((a,i)=>valid(a,questions[i].length-1)) && valid(prev.step,prev.answers.length+1)){
      state={answers:prev.answers,step:prev.step,pause:!!prev.pause&&prev.step>0&&prev.step<30&&prev.step%5===0,
        bonus:valid(prev.bonus,3)?prev.bonus:-1,done:Array.isArray(prev.done)?prev.done.filter(i=>valid(i,7)):[]};
    }
  }catch{saved=false}
  const choice=i=>questions[i][state.answers[i]+1];
  const goal=()=>paths[state.answers[0]];
  const first=()=>goal().advice+" "+barriers[state.answers[4]];
  function experience(){
    const a=state.answers;
    const restart=["Продолжи с места, где остановился на этой неделе.","Открой последнюю версию и выбери, что в ней стоит сохранить.","После перерыва начни с одной знакомой детали.","Для первой попытки хватит одного маленького примера."][a[5]];
    const entry=["Ограничь поиск двумя примерами.","Оставь в плане только три пункта.","Сохрани первую попытку до правок.","Задай один конкретный вопрос вместо просьбы оценить всё сразу."][a[6]];
    const repeat=["Повтори один удачный приём из урока.","Сделай два дубля и сравни их.","Обсуди черновик с тем, кому доверяешь.","Попробуй два способа и отметь, какой легче повторить."][a[8]];
    return [restart,entry,repeat].join(" ");
  }
  function obstacle(){
    const a=state.answers;
    const issue=["Возьми тему из последнего вопроса, который тебе задали.","Собери нужные файлы в одну папку заранее.","На каждую правку сохрани отдельную версию.","Начни показ с одного человека, которому доверяешь."][a[10]];
    const revision=["Прежде чем начинать заново, оставь одну удачную деталь.","Сравни результат до и после одной правки.","Заранее выбери время для второго подхода.","Попроси отметить одну сильную сторону работы."][a[11]];
    const resource=["Подготовь пример с похожей задачей.","Поставь таймер и остановись по сигналу.","Заранее найди место, где сможешь сосредоточиться.","Выбери человека для обратной связи."][a[13]];
    const next=["Заполни одну строку шаблона.","Выдели на черновик один короткий подход.","Подчеркни ключевую мысль в любимом примере.","Предложи знакомому сделать задание вместе."][a[14]];
    return [issue,revision,a[12]===3?"Сохрани привычный ритм.":resource,next].join(" ");
  }
  function prompt(){
    const a=state.answers;
    const style=["Объясняй простыми словами.","Сначала уточни, что я хочу получить.","Дай два варианта для сравнения.","Укажи, какой шаг можно повторять по шаблону."][a[15]];
    const help=["Начни с одного вопроса.","Сформулируй, как ты понял задачу.","Спроси у меня пример моего стиля.","Дай три критерия проверки."][a[17]];
    return ["Хочу "+choice(0).toLowerCase()+".",tools[a[16]],style,help].join(" ");
  }
  function rhythm(){
    const a=state.answers;
    const place=["Заранее подготовь дома рабочее место.","Выбери спокойное время в студии или офисе.","В дороге достаточно наброска в заметках.","На прогулке зафиксируй идею и вернись к ней дома."][a[22]];
    const timing=["Делай по одному шагу в день.","Объедини соседние дни плана в три подхода.","Выполни семь шагов за один день с перерывами.","Держи под рукой самый короткий шаг, чтобы начать в удобный момент."][a[23]];
    const support=["Сохрани шаблон из квеста как основу.","К каждому уроку добавляй одну попытку на своём материале.","Для разбора выбери один вопрос к своей работе.","Оставь себе короткую памятку о том, что сработало."][a[24]];
    return [place,timing,support].join(" ");
  }
  const card=$("#q-stage"),summary=$("#q-summary"),prize=$("#q-prize");
  function save(){
    try{localStorage.setItem(key,JSON.stringify(state));saved=true}catch{saved=false}
    storageNote();
  }
  function storageNote(){
    $("#q-save").textContent=saved?"Прогресс сохраняется в этом браузере.":"Хранилище недоступно. Прогресс сохранится только до перезагрузки.";
  }
  function week(){
    const a=state.answers;
    const when=["Утром","В обед","Вечером","В первое свободное окно"][a[25]];
    const start=["Запиши главную мысль одним предложением.","Найди один пример и назови деталь, которую хочешь повторить.","Сразу сделай самый простой набросок.","Сформулируй один вопрос человеку, у которого можно попросить помощи."][a[26]];
    const media=["в двух строках","в голосовом сообщении","на одном фото","в коротком видео"][a[18]];
    const review=["Проверь факты.","Сравни со своим вариантом.","Проверь на одном примере.","Обсуди подсказку с человеком."][a[19]];
    const finish=["Сохрани лучшую версию с коротким описанием для портфолио.","Выпиши удачные шаги как шаблон для повторения.","Запиши, что оставить и что убрать в следующий раз.","Выбери одну деталь, которую разовьёшь на следующей неделе."][a[29]];
    const feedback=["Спроси, что стоит изменить в первую очередь.","Предложи сравнить две версии.","Узнай, какой вопрос возник после просмотра.","Сначала оцени результат самостоятельно."][a[21]];
    const showTo=["Посмотри на работу после перерыва. Запиши одну сильную сторону и одну правку.","Покажи работу близкому человеку.","Покажи работу коллеге или наставнику.","Поделись версией с подписчиками, когда будешь готов."][a[27]];
    return [
      when+" выдели время на старт. "+start,
      "Зафиксируй идею "+media+". "+stages[a[9]],
      goal().draft,
      "Попробуй с ИИ на обезличенном примере. «"+tools[a[16]]+"» "+review,
      goal().polish,
      showTo+(a[27]===0?"":" "+feedback),
      "Сравни с первым днём по критерию «"+choice(28).toLowerCase()+"». "+finish
    ];
  }
  function bonus(){
    const g=goal();
    return [
      "0–3 сек. Открой ролик готовым результатом. «Вот что изменилось за одну неделю».\n\n3–12 сек. "+g.example+"\n\n12–15 сек. «Какой из этих шагов тебе показать подробнее?»",
      "1. Моя цель — "+choice(0).toLowerCase()+". У меня есть "+choice(2).toLowerCase()+" в день. Предложи три идеи, которые можно проверить за это время.\n\n2. Вот мой черновик — [текст]. "+tools[state.answers[16]]+"\n\n3. Оцени мой пример по критерию «"+choice(28).toLowerCase()+"». Отдели наблюдения от предположений и предложи одну правку.",
      "Поставь телефон на уровне глаз. Выбери фразу «На этой неделе моя цель — "+choice(0).toLowerCase()+"».\n\nДубль 1. Скажи её как голосовое другу.\nДубль 2. Сделай паузу после слова «цель».\nДубль 3. Посмотри в объектив и произнеси фразу чуть медленнее.\n\nПрослушай три записи и отметь, где ты звучишь естественнее."
    ][state.bonus];
  }
  function insight(level){
    const a=state.answers;
    switch(level){
      case 1:return first();
      case 2:return experience()+" "+["Выбери одну заметку.","Доработай один черновик.","Возьми предыдущую работу за основу.","Начни с примера из квеста."][a[7]];
      case 3:return goal().template;
      case 4:return "Запрос для ИИ под твою цель. «"+prompt()+"»";
      case 5:return formats[a[20]]+" "+rhythm();
    }
  }
  function stars(n){
    return levels.map((title,i)=>'<i class="'+(n>=(i+1)*5?'won':n>=i*5?'current':'')+'"><span style="width:'+Math.max(0,Math.min(100,(n-i*5)*20))+'%"></span></i>').join("");
  }
  const action=(act,text,css="q-link")=>'<button class="'+css+'" data-q="'+act+'">'+text+'</button>';
  const switcher=(n)=>'<div class="q-controls">'+(n?action("back","← Назад"):"<span>Выбери один вариант</span>")+(state.answers.length?action("restart","Сначала"):"")+'</div>';
  function renderCard(){
    const n=state.step,level=Math.floor(n/5),complete=n===30;
    const label=complete?"Финиш":state.pause?"Уровень "+level+" пройден":(level+1)+" / 6 · "+levels[level];
    let html='<div class="q-kicker"><span>'+label+'</span><b>'+String(n).padStart(2,"0")+' / 30</b></div><div class="q-meter" role="progressbar" aria-label="Ответов" aria-valuenow="'+n+'" aria-valuemin="0" aria-valuemax="30">'+stars(n)+'</div>';
    if(complete){
      html+='<div class="q-win">✦</div><h3 tabindex="-1">Все шесть уровней пройдены</h3><p>План на семь дней готов. Выбери свой бонус и сохрани его вместе с планом.</p>'+action("result","Забрать награду ↓","pill");
    }else if(state.pause){
      const gift=["","Твой первый шаг","Что уже работает","Твой шаблон","Промпт для старта","Как тебе учиться"][level];
      html+='<div class="q-win">✦</div><h3 tabindex="-1">'+gift+'</h3><p>'+insight(level)+'</p>'+action("continue","Дальше · "+levels[level]+" →","pill");
      if(level===3)html+=action("copy-template","Скопировать шаблон");
    }else{
      const [title,...options]=questions[n];
      html+='<h3 tabindex="-1"><small>Вопрос '+(n+1)+'</small>'+title+'</h3><div class="q-options">';
      options.forEach((text,i)=>{
        html+='<button data-q="pick" data-value="'+i+'" aria-pressed="'+(state.answers[n]===i)+'"><span>'+number(i)+'</span>'+text+'</button>';
      });
      html+='</div>';
    }
    card.innerHTML=html+switcher(n);
    document.querySelectorAll(".q-rewards span").forEach((el,i)=>el.classList.toggle("earned",state.answers.length>=[5,15,30][i]));
  }
  const crystal='<svg class="q-crystal" viewBox="0 0 240 180" aria-hidden="true"><defs><linearGradient id="facet" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#f8e6ff"/><stop offset=".38" stop-color="#ae65f0"/><stop offset=".7" stop-color="#491d80"/><stop offset="1" stop-color="#e6aaff"/></linearGradient></defs><g stroke="#ecceff" stroke-width=".9" fill="url(#facet)"><path d="M120 9 175 52 162 122 120 170 78 122 65 52Z"/><path d="M65 52 120 35 175 52 120 97Z"/><path d="M120 35 151 62 120 170 89 62Z"/><path d="M120 35 120 170 89 62Z"/></g><ellipse cx="120" cy="90" rx="108" ry="27" transform="rotate(-16 120 90)" stroke="#d689ff" stroke-dasharray="310 27" fill="none"/><path fill="#fff" d="M186 31l3 11 11 3-11 3-3 11-3-11-11-3 11-3zM45 95l2 7 7 2-7 2-2 7-2-7-7-2 7-2z"/></svg>';
  function renderResult(){
    const n=state.answers.length;
    const finished=n===30;
    $("#result").classList.toggle("has-plan",finished);
    const title=$("#q-title");
    title.innerHTML=finished?'План на <em>7 дней</em>':n>=5?'Твой <em>старт</em>':'Твоя <em>неделя</em>';
    if(n<5){
      summary.innerHTML='<p>Твой первый совет появится после пяти ответов. Чтобы получить шаблон, пройди три уровня. За все шесть получишь план на неделю и один из трёх бонусов.</p>'+action('play',n?'Продолжить квест':'Начать квест ↑','pill');
      prize.innerHTML=crystal+'<h3>Выбери приз на финише</h3><p>Сценарий короткого ролика, три запроса для ИИ или упражнение для уверенности в кадре.</p><small>Без оплаты и регистрации</small>';
      return;
    }
    let html='<h3>'+goal().title+'</h3><p>'+first()+'</p>';
    if(finished){
      html+='<div class="q-meta"><span>'+choice(1)+'</span><span>'+choice(2)+' в день</span></div><p>Твой ориентир — «'+choice(3)+'». '+formats[state.answers[20]]+'</p>';
      html+=action("share","Обсудить план в Telegram ↗","pill")+'<small>Откроется редактируемый черновик с целью, препятствием и первым шагом. Отправку выбираешь ты.</small>';
    }
    if(n>=15)html+='<details'+(finished?'':' open')+'><summary>Шаблон для старта</summary><p>'+goal().template+'</p>'+action('copy-template','Скопировать шаблон')+'</details>';
    if(n>=15)html+='<details><summary>Как обойти препятствия</summary><p>'+obstacle()+'</p></details>';
    if(n>=20)html+='<details><summary>Подсказка для ИИ</summary><p>'+insight(4)+'</p></details>';
    if(n>=25)html+='<details><summary>Как найти свой ритм</summary><p>'+rhythm()+'</p></details>';
    if(!finished){
      html+=action('play','Продолжить квест ↑','pill');
      prize.innerHTML=crystal+'<h3>'+n+' из 30 ответов</h3><p>'+(n<15?'До шаблона осталось ответить ещё на '+(15-n)+' '+plural(15-n)+'.':'Шаблон открыт. После шестого уровня здесь появится план на неделю и бонус на выбор.')+'</p>';
    }else{
      prize.innerHTML='<div class="q-kicker">Твои шаги <b id="q-days"></b></div><ol class="q-days">'+week().map((task,i)=>'<li><label><input type="checkbox" data-day="'+i+'" '+(state.done.includes(i)?"checked":"")+'><span><b>День '+(i+1)+'</b>'+task+'</span></label></li>').join("")+'</ol><div class="q-bonus"><h3>Выбери бонус</h3><div class="q-options">'+bonusNames.map((name,i)=>'<button data-q="bonus" data-value="'+i+'" aria-pressed="'+(state.bonus===i)+'"><span>'+(state.bonus===i?'✓':number(i))+'</span>'+name+'</button>').join("")+'</div><div id="q-bonus-text" tabindex="-1"></div></div>'+action("copy-plan","Скопировать план","pill");
      showBonus();
      updateDays();
    }
    summary.innerHTML=html;
  }
  function plural(n){return n===1?"вопрос":n<5?"вопроса":"вопросов"}
  function showBonus(){
    const text=$("#q-bonus-text");
    text.textContent=state.bonus<0?"":bonus();
    if(state.bonus>=0)text.insertAdjacentHTML("beforeend",action("copy-bonus","Скопировать бонус"));
    prize.querySelectorAll('[data-q="bonus"]').forEach((button,i)=>{
      button.setAttribute('aria-pressed',String(i===state.bonus));
      button.querySelector('span').textContent=i===state.bonus?'✓':number(i);
    });
  }
  function updateDays(){$("#q-days").textContent=state.done.length+' / 7'}
  function planText(){
    return ["ANDX Quest · "+goal().title,first(),rhythm(),goal().template,...week().map((task,i)=>"День "+(i+1)+". "+task),state.bonus>=0?bonusNames[state.bonus]+"\n"+bonus():""].filter(Boolean).join("\n\n");
  }
  async function copy(button,text){
    try{
      await navigator.clipboard.writeText(text);
      const old=button.textContent;
      button.textContent="Скопировано ✓";
      setTimeout(()=>{button.textContent=old},1800);
    }catch{
      show("Скопируй текст",'<textarea rows="9" readonly aria-label="Текст для копирования"></textarea>',"ANDX Quest");
      const box=modal.querySelector('textarea');box.value=text;box.focus();box.select();
    }
  }
  function focusOn(el,heading,force=false){
    const rect=el.getBoundingClientRect();
    const available=window.innerHeight;
    if(force||rect.top<$("header").offsetHeight||rect.bottom>available){
      el.scrollIntoView({block:"start"});
    }
    heading.focus({preventScroll:true});
  }
  function visitResult(){focusOn($("#result"),$("#q-title"),true)}
  function refresh(focus=false){
    renderCard();renderResult();storageNote();
    if(focus)focusOn($("#quest-card"),card.querySelector("h3"));
  }
  function reset(){
    state=fresh();
    try{localStorage.removeItem(key);saved=true}catch{saved=false}
    refresh();
    return saved;
  }
  function handle(event){
    const button=event.target.closest("[data-q]");
    if(!button)return;
    const act=button.dataset.q,i=Number(button.dataset.value);
    const n=state.step;
    if(act==="play")return focusOn($("#quest-card"),card.querySelector("h3"),true);
    if(act==="result")return visitResult();
    if(act==="copy-template")return copy(button,goal().template);
    if(act==="copy-plan")return copy(button,planText());
    if(act==="copy-bonus")return copy(button,bonus());
    if(act==="share"){
      const note=["Мой результат ANDX Quest.", "Цель — "+choice(0).toLowerCase()+".", "Что мешает — "+choice(4).toLowerCase()+".", "Первый шаг — "+choice(26).toLowerCase()+".", "Хочу обсудить план на неделю."].join("\n");
      return order("general",note);
    }
    if(act==="bonus"&&valid(i,3)){
      state.bonus=i;save();showBonus();
      focusOn($("#q-bonus-text"),$("#q-bonus-text"));
      return;
    }
    if(act==="restart"){
      if(confirm("Начать заново? Ответы и отметки в плане на этом устройстве будут удалены.")){
        reset();focusOn($("#quest-card"),card.querySelector("h3"));
      }
      return;
    }
    if(act==="continue")state.pause=false;
    else if(act==="back"&&n>0){state.step--;state.pause=false}
    else if(act==="pick"&&n<30&&valid(i,questions[n].length-1)){
      if(state.answers[n]!==i)state.done=[];
      state.answers[n]=i;
      state.step++;
      state.pause=state.step<30&&state.step%5===0;
    }else return;
    save();refresh(state.step!==30);
    if(state.step===30)visitResult();
  }
  $("#quest").addEventListener("click",handle);
  $("#result").addEventListener("click",handle);
  prize.addEventListener("change",e=>{
    if(!e.target.matches("[data-day]"))return;
    const day=Number(e.target.dataset.day);
    if(!valid(day,7))return;
    state.done=state.done.filter(n=>n!==day);
    if(e.target.checked)state.done.push(day);
    updateDays();save();
  });
  refresh();
  return {reset};
})();
