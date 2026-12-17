'use strict';
const $=s=>document.querySelector(s), main=$('main'),nav=$('nav');
const paths={
 wave:'M2 14C8 14 7 3 15 4q6 0 7 6c-7-5-10 5-2 5M2 19q3 2 6 0t6 0t8 0',
 bolt:'M14 2 4 14h7l-1 8 10-13h-7z',
 home:'M3 11 12 3l9 8v9h-6v-6H9v6H3z',
 game:'M8 6h8c4 0 5 5 6 11q0 6-6 0H8q-6 6-6 0C3 11 4 6 8 6ZM6 11h4m-2-2v4m7-1h.1m2-2h.1',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 chart:'M4 20v-7h4v7zm6 0V4h4v16zm6 0V9h4v11z',
 next:'m9 6 6 6-6 6',back:'m15 6-6 6 6 6',x:'M5 5l14 14M19 5 5 19',
 cloud:'M6 17a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9M9 15l3 3 5-6',
 sound:'M3 9h4l5-4v14l-5-4H3zM16 9q3 3 0 6M19 5q6 7 0 14',
 star:'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
 play:'M7 4v16l13-8z',check:'m4 13 5 5L20 6',
 arrow:'M4 12h16m-7-7 7 7-7 7',time:'M12 3a9 9 0 1 0 .1 0M12 7v5l4 2',
 cards:'M6 18H3L5 4l10 1M9 8l12 1-1 13-12-1zM13 14l4 .3',
 undo:'M3 10l5-5m-5 5 5 5m-5-5h12a5 5 0 0 1 0 10h-3',
 compass:'M12 2a10 10 0 1 0 .1 0M8 16l2-6 6-2-2 6z',
 chat:'M3 17q-3-13 9-13t9 13q-2 4-12 2l-6 2zM8 11h.1m4 0h.1m4 0h.1',
 search:'M10 3a7 7 0 1 0 .01 0M15 15l6 6',
 flag:'M5 22V4q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
 pairs:'M3 3h7v7H3zM14 14h7v7h-7zM14 3h7v7h-7zM3 14h7v7H3z',
 sun:'M12 7a5 5 0 1 0 .01 0M12 2v1m0 18v1M2 12h1m18 0h1M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1'
};
function icon(k,size=23,fill=false){return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill?'currentColor':'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`}
const btn=(a,t,c='',extra='')=>`<button class="${c}" data-act="${a}" ${extra}>${t}</button>`;
const tool=(a,k,title,on=false)=>btn(a,icon(k,22,on),'tool '+(on?'gold':''),`aria-label="${title}"`);
const sound=i=>tool('audio:'+i,'sound','Прослушать');
const shuffle=arr=>{const a=[...arr];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const translation=["Поверни налево, затем двигайся прямо.", "Ты раньше катался на сёрфе?", "Можешь продолжать?", "Где встретимся?", "У тебя всё в порядке с лишем?", "Как сидит лайкра?", "У тебя болит щиколотка?", "Ляг на доску.", "Ещё два гребка!", "Готов к следующей волне?", "Какую ногу ставишь впереди?", "Покажи, как ты встаёшь на доску.", "Ты поймал ту волну?", "Что случилось?", "Что сегодня было для тебя трудным?", "Выгребай за мной.", "Сегодня здесь много людей.", "Видишь пик?", "В какую сторону едешь?", "Эта волна слишком крутая.", "Чья очередь?", "Нас сносит влево.", "Что здесь под водой?", "Вода прибывает.", "Ветер изменился.", "Перенеси больше веса на переднюю ногу.", "Ты ехал лицом к волне?", "Что случилось на той волне?", "На сколько времени тебе нужна доска?", "Я заеду за тобой в шесть тридцать.", "Ты уехал слишком далеко на плечо волны.", "Волна раскрывалась постепенно или закрылась целиком?", "Период составляет четырнадцать секунд.", "Какого размера были волны?", "Сместись дальше в море на длину одной доски.", "Ты потерял скорость на плоской воде у основания.", "Над чем хочешь поработать?", "В повороте ты стоишь слишком прямо.", "Ты уже делал переворот с доской?", "У этой доски больше объём.", "Предпочитаешь два плавника или четыре?", "Когда заметил трещину?", "Хочешь посмотреть на полной скорости?", "Хочешь покататься на рассвете?", "Ты всё время уезжаешь на плечо волны. Над чем поработаем?"];
const levels=['Базовый','Средний','Углублённый'];
const titles=['Курс','Игры','Словарь','Прогресс'];
const parts=['Знакомство','На слух','Вспомни сам','С тренером'];
const words=course.flatMap((l,n)=>l.slice(2,10).map((w,j)=>{const [en,ru]=w.split('=');return {id:n*8+j,n,en,ru}}));
const key='swell-bali-1',day=86400000;
let db={xp:0,level:0,done:{},fav:[],stats:{},resume:{},seconds:0,days:[],best:0,effects:true};
try{Object.assign(db,JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
let page=0,lesson=null,game=null,mode='level',term='',off='Загрузка…',ready=false,timer,toastTimer;
function notify(msg){const el=$('aside');el.textContent=msg;el.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.hidden=true,3200)}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{notify('Не удалось сохранить прогресс. Проверь свободное место.')}}
const due=()=>words.filter(w=>db.stats[w.id]?.due<=Date.now()).sort((a,b)=>db.stats[a.id].due-db.stats[b.id].due);
function record(id,ok){
 const t=Date.now(),s=db.stats[id]??={stage:0,due:0,errors:0};
 if(!ok){s.stage=0;s.errors++;s.hard=true;s.due=t+600000}
 else if(s.due<=t){s.stage=Math.min(6,s.stage+1);s.due=t+[0,1,3,7,14,30,60][s.stage]*day;s.hard=false}
 if(ok)db.xp+=2;
 const today=new Date().toDateString();if(!db.days.includes(today))db.days.push(today)
}
let lastTick=Date.now();
setInterval(()=>{let now=Date.now();if(game&&!document.hidden&&now-lastTick<6500){db.seconds+=Math.round((now-lastTick)/1000);save()}lastTick=now},5000);
let bank,player=new Audio(),url;
let audioContext,spokenAnswer,voiceRequest=0;
function stopVoice(){
 voiceRequest++;
 player.pause();
 spokenAnswer?.stop();
 spokenAnswer=null
}
function chime(ctx,ok){
 const t=ctx.currentTime;
 function note(offset,from,to,volume,length){
  const osc=ctx.createOscillator(),gain=ctx.createGain(),start=t+offset;
  osc.frequency.setValueAtTime(from,start);
  osc.frequency.exponentialRampToValueAtTime(to,start+.043);
  gain.gain.setValueAtTime(0,start);
  gain.gain.linearRampToValueAtTime(volume,start+.007);
  gain.gain.exponentialRampToValueAtTime(.0001,start+length);
  osc.connect(gain).connect(ctx.destination);
  osc.start(start);
  osc.stop(start+length)
 }
 if(ok){
  // A rising droplet followed by a quiet bell and its overtone.
  note(0,480,880,.16,.135);
  note(.075,1318,1318,.10,.245);
  note(.075,2648,2648,.022,.13)
 }else{
  note(0,520,392,.135,.145);
  note(.083,349,294,.105,.18)
 }
}
async function answerSound(ok,text){
 stopVoice();
 if(!db.effects){if(text)play(text);return}
 const request=voiceRequest;
 try{
  const ctx=audioContext??=new AudioContext();
  if(ctx.state!=='running')await ctx.resume();
  if(request!==voiceRequest)return;
  chime(ctx,ok);
  if(!text)return;
  // Schedule the word on the same audio clock. Skip it if the learner moved on.
  const start=ctx.currentTime+.205;
  const [a,b]=clips[text];
  const buffer=await ctx.decodeAudioData(await bank.slice(a,b).arrayBuffer());
  if(request!==voiceRequest)return;
  spokenAnswer=ctx.createBufferSource();
  spokenAnswer.buffer=buffer;
  spokenAnswer.connect(ctx.destination);
  spokenAnswer.start(Math.max(start,ctx.currentTime))
 }catch{
  if(text&&request===voiceRequest)play(text)
 }
}
async function loadAudio(){
 const response=await fetch('voice.bin');if(!response.ok)throw Error();
 bank=await response.blob();if(bank.size!==Math.max(...Object.values(clips).map(p=>p[1]))){bank=null;throw Error()}
}
function play(t,slow=false){
 if(!bank){notify('Звук ещё загружается. Попробуй снова.');return}
 if(!clips[t])return;
 stopVoice();if(url)URL.revokeObjectURL(url);
 const [a,b]=clips[t];url=URL.createObjectURL(bank.slice(a,b,'audio/mpeg'));player.src=url;
 player.playbackRate=slow?.75:1;player.play().catch(e=>{if(e.name!=='AbortError')notify('Нажми на динамик, чтобы включить звук.')})
}
async function install(){
 try{
 if(!('serviceWorker' in navigator))throw Error();
 await navigator.serviceWorker.register('./sw.js');
 await Promise.race([navigator.serviceWorker.ready,new Promise((_,reject)=>setTimeout(reject,60000))]);
 if(!navigator.serviceWorker.controller)await new Promise((resolve,reject)=>{
  navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true});
  setTimeout(reject,12000)
 });
 await loadAudio();
 const check=await fetch('./offline-check');
 if((await check.text())!=='ready')throw Error();
 ready=true;off='Офлайн готов';
 }catch{off='Проверить сеть';if(!bank)loadAudio().catch(()=>{})}
 document.querySelectorAll('.status').forEach(el=>{el.innerHTML=statusText()})
}
function statusText(){return icon('cloud',18)+off}
function head(){return `<header><div class="brand"><i>${icon('wave',26)}</i>Swell</div>${btn('offline',statusText(),'status')}${btn('nav:3',icon('bolt',19,true)+db.xp+' XP','xp')}</header>`}
const tabs=()=>`<div class="tabs">${levels.map((x,i)=>btn('level:'+i,x,db.level===i?'sel':'')).join('')}</div>`;
const bar=(n,max)=>`<div class="track"><div style="width:${100*n/max}%"></div></div>`;
const count=n=>db.done[n]||0;
const ids=n=>Array.from({length:8},(_,j)=>n*8+j);
const range=l=>Array.from({length:15},(_,j)=>l*15+j);
const nextLesson=l=>range(l).find(n=>count(n)<4);
function home(){
 const list=range(db.level),next=nextLesson(db.level),n=next??list[0],sum=list.reduce((a,j)=>a+count(j),0);
 const label=next==null?'Уровень пройден':course[n][0];
 const tiles=['compass','chat','flag','sun','wave','star','cards','sound'];
 return tabs()+`<div class="columns"><div class="left"><section class="hero">
 <div class="caption"><small>${next==null?'Финиш':'Урок '+(n%15+1)+' из 15'}</small><h1 style="--len:${label.length>13?1:0}">${label}</h1></div>
 ${btn('open:'+n,icon('play',18,true)+(next==null?'Повторить':count(n)||db.resume[n]?'Продолжить':'Начать урок'),'sunny')}
 <span class="duration">${icon('time',17)} ${20-5*(count(n)%4)} мин</span></section>
 ${due().length?btn('review',icon('cards')+' Пора повторить · '+due().length+icon('next'),'review'):''}
 </div><section class="route"><div class="row"><h2>План занятий</h2><small>${Math.floor(sum/4)} из 15</small></div>${bar(sum,60)}
 ${list.map((i,j)=>btn('open:'+i,`<i class="tile t${j%4}">${icon(count(i)===4?'check':tiles[j%tiles.length],25)}</i><span><b>${j+1}. ${course[i][0]}</b><small>${count(i)===4?'Пройдено':count(i)||db.resume[i]?count(i)+' из 4 частей':words[i*8].en+' · '+words[i*8+1].en}</small></span>${icon(i===next?'play':'next',19,i===next)}`,'item '+(i===next?'current':''))).join('')}</section></div>
`}
const back=()=>btn('close',icon('back')+titles[page],'link');
const favorite=i=>tool('fav:'+i,'star','В избранное',db.fav.includes(i));
function wordRows(ws){return ws.map(({id,en,ru})=>`<div class="word">${sound(id)}<span><b lang="en">${en}</b><small>${ru}</small></span>${favorite(id)}</div>`).join('')||'<p>Пока пусто. Попробуй другую подборку.</p>'}
function details(n){
 const part=count(n)%4;
 return `${back()}<div class="detail"><small>${levels[db.level]} · Урок ${n%15+1} из 15</small><h1>${course[n][0]}</h1>
 <p>${course[n][1]}</p>${btn('start:'+part,icon('play',18,true)+(db.resume[n]?'Продолжить':count(n)===4?'Пройти заново':'Начать')+' · '+parts[part],'primary')}
 <div class="parts">${parts.map((p,j)=>btn('start:'+j,(j<count(n)?icon('check',18):j+1)+' '+p,j===part?'active':'',j>count(n)?'disabled':'')).join('')}</div>
 <div class="row"><h2>Слова урока</h2>${btn('cards',icon('cards',19)+' Карточки','link')}</div>${wordRows(ids(n).map(i=>words[i]))}</div>`
}
const pools={level:'Весь уровень',seen:'Изученные',hard:'Ошибки',fav:'Избранное',due:'Пора повторить',quick:'Перед водой'};
function pool(){
 const cond={level:w=>Math.floor(w.n/15)===db.level,seen:w=>db.stats[w.id],hard:w=>db.stats[w.id]?.hard,fav:w=>db.fav.includes(w.id),quick:w=>[0,1,2,7,8,9,13].includes(w.n)};
 return mode==='due'?due():words.filter(cond[mode])
}
function filters(){return `<select id="pool" aria-label="Подборка слов">${Object.entries(pools).map(([v,t])=>`<option value="${v}" ${v===mode?'selected':''}>${t}</option>`).join('')}</select>`+(mode==='level'?tabs():'')}
function games(){
 const games=[['cards','Карточки','Проверь себя и переверни','cards'],['pair','Найди пару','Соедини слова с переводом','pairs'],['ear','Шум прибоя','Узнай фразу на слух','sound'],['build','Конструктор','Собери слово или фразу','game'],['sprint','Спринт','Сколько успеешь за 60 секунд?','bolt'],['write','Диктант','Запиши то, что услышишь','book'],['talk','У тренера','Ответь в диалоге','chat'],['map','Покажи на схеме','Доска и волна · все уровни','compass']];
 return `<h1>Игры</h1>${filters()}<p>В подборке · ${pool().length} из 360</p><div class="grid">${games.map(([k,t,d,i],j)=>btn('mini:'+k,`<i class="tile t${j%4}">${icon(i,26)}</i><b>${t}</b><small>${d}</small>`,'mini')).join('')}</div>`
}
function dictionary(){return `<h1>Словарь</h1><label class="search">${icon('search')}<input type="search" placeholder="Все 360 слов и фраз" aria-label="Поиск" id="query"></label><div id="filters">${filters()}</div><div id="results"></div>`}
function search(){
 let q=term.trim().toLowerCase().replaceAll('ё','е');
 $('#filters').hidden=!!q;
 $('#results').innerHTML=wordRows(q?words.filter(w=>(w.en+' '+w.ru).toLowerCase().replaceAll('ё','е').includes(q)):pool())
}
function progress(){
 return `<h1>Прогресс</h1><div class="summary"><div><b>${Object.keys(db.stats).length}</b>из 360 слов</div><div><b>${Math.floor(db.seconds/60)}</b>минут в игре</div><div><b>${db.days.length}</b>дней</div></div>
 ${levels.map((l,i)=>{let n=range(i).reduce((a,j)=>a+count(j),0);return `<div class="row"><b>${l}</b><small>${n*5} / 300 мин</small></div>${bar(n,60)}`}).join('')}
 <p>Каждый уровень рассчитан на 15 занятий по 20 минут. Полоски показывают пройденные части по плану. Сверху — фактическое время в упражнениях.</p>
 <label class="row"><b>Звуки ответов</b><input type="checkbox" role="switch" id="effects" ${db.effects?'checked':''}></label>
 <h2>Повторение</h2><p>За верный ответ получаешь 2 XP. Повторения назначаются через 1, 3, 7, 14, 30 и 60 дней. После ошибки слово вернётся в игре и через 10 минут.</p>
 ${btn('review','Пора повторить · '+due().length,'primary')}<p>Рекорд в спринте · ${db.best}</p>
 <h2>${statusText()}</h2><p>После первого запуска дождись отметки "Офлайн готов" в приложении с домашнего экрана. На каждом устройстве свой прогресс. Очистка данных сайта может удалить его и загруженные уроки.</p>
 ${!ready?btn('reload','Проверить ещё раз','link'):''}
 <p>Это языковой тренажёр. Условия в воде, сигналы и технику обсуждай с местным инструктором.</p>
 <small>Голос · Piper LJ Speech (США) &nbsp; / &nbsp; Шрифт · <a href="OFL.txt">Manrope</a></small>`
}
function render(reset=true){
 nav.hidden=lesson!==null||!!game;
 nav.innerHTML=titles.map((t,i)=>btn('nav:'+i,icon(['home','game','book','chart'][i])+t,page===i?'on':'')).join('');
 main.className=nav.hidden?'narrow':page===0?'wide':'standard';
 main.innerHTML=game?exercise():lesson!==null?details(lesson):head()+[home,games,dictionary,progress][page]();
 if(!nav.hidden&&page===2){$('#query').value=term;search()}
 if(reset)window.scrollTo(0,0)
}
function tasks(n,p){
 const group=ids(n),arr=(k,a=shuffle(group))=>a.map(id=>({k,id}));
 const prev=shuffle(words.filter(w=>w.n<n&&db.stats[w.id])).slice(0,4).map(w=>w.id);
 if(p===0)return [...arr('intro',group.slice(0,4)),...arr('meaning',shuffle(group.slice(0,4))),...arr('intro',group.slice(4)),...arr('meaning',shuffle(group.slice(4)))];
 if(p===1)return [...arr('ear'),...chunks(shuffle(group)),...arr('reverse')];
 if(p===2)return [...arr('build'),...arr('write')];
 return [...arr('reverse'),...arr('ear',shuffle(prev.concat(group))),{k:'talk',id:n*8},{k:'reply',id:n*8}];
}
function chunks(a){let result=[];for(let i=0;i<a.length;i+=4){const set=a.slice(i,i+4);result.push(set.length===1?{k:'reverse',id:set[0]}:{k:'pair',id:set[0],set})}return result}
function start(p){
 const saved=db.resume[lesson];
 game=saved?.p===p?saved:{p,n:lesson,title:parts[p],queue:tasks(lesson,p),index:0,hits:0,miss:0};
 step()
}
function mini(k,ws=pool()){
 if(!ws.length){notify('Пока нет слов. Выбери другую подборку.');return}
 let list=(mode==='due'?ws:shuffle(ws)).slice(0,k==='pair'?12:10).map(w=>w.id);
 let queue=list.map(id=>({id,k}));
 if(k==='pair')queue=chunks(list);
 if(k==='talk')queue=shuffle([...new Set(ws.map(w=>w.n))]).slice(0,6).map(n=>({id:n*8,k}));
 if(k==='sprint'){
  queue=[];
  while(queue.length<100)queue.push(...shuffle(ws).map(w=>({k:'meaning',id:w.id})));
  queue.length=100
 }
 game={title:({cards:'Карточки',pair:'Найди пару',build:'Конструктор',ear:'Шум прибоя',sprint:'Спринт',write:'Диктант',talk:'У тренера',reverse:'Повторение'})[k],queue,index:0,hits:0,miss:0};
 if(k==='sprint'){game.end=Date.now()+60000;timer=setInterval(tick,250)}
 step()
}
function tick(){
 if(!game?.end)return;
 const left=Math.ceil((game.end-Date.now())/1000);
 if(left<=0)finish();else if($('#clock'))$('#clock').textContent=left+' с'
}
function persist(){if(game?.n!=null&&game.p===count(game.n))db.resume[game.n]=game;save()}
let q,w,l,choices,tiles,picked,first,matched,locked,flipped,wrongPair;
function step(){
 if(game.index>=game.queue.length)return finish();
 q=game.queue[game.index];w=words[q.id];l=course[w.n];locked=false;flipped=false;first=null;matched=[];picked=[];wrongPair=new Set();
 choices=shuffle([w,...shuffle(ids(w.n).filter(i=>i!==q.id)).slice(0,3).map(i=>words[i])]);
 if(q.k==='pair')choices=[shuffle(q.set),shuffle(q.set)];
 if(q.k==='talk')choices=shuffle([12,13]);
 if(['build','reply'].includes(q.k)){
 const ans=clean(q.k==='build'?w.en:l[12].split('=')[0]);
 const pool=ans.includes(' ')?ans.split(' '):ans.split('');
 tiles=shuffle(pool);if(tiles.join('')===pool.join(''))tiles.push(tiles.shift())
 }
 persist();render();if(["build","reply"].includes(q.k))buildTiles();
 if(['write','ear','talk','intro','map'].includes(q.k))play(q.k==='talk'?l[10]:w.en)
}
const clean=t=>t.toLowerCase().replace(/[.,?!“”'’]/g,'').replace(/[-\s]+/g,' ').trim();
const listen=()=>`<div class="listen">${btn('hear',icon('sound',35),'hear','aria-label="Слушать"')}${btn('slow','0,75×','slow','aria-label="Слушать медленно"')}</div>`;
function exercise(){
 const k=q.k,g=game,a=l[12].split('=');
 let title={map:'Где находится…',intro:w.en.includes(' ')?'Запомни фразу':'Запомни слово',cards:'Вспомни перевод',meaning:'Выбери перевод',reverse:'Как сказать по-английски?',ear:'Что ты услышал?',write:'Запиши по-английски',build:'Собери по-английски',pair:'Соедини пары',talk:'Что ответишь тренеру?',reply:'Собери свой ответ'}[k];
 let content='';
 if(k==='map'){content=mapView(w.id)}else if(k==='intro'||k==='cards'){
 const shown=k==='intro'||flipped;
 content=`<div class="flash">${favorite(w.id)}<h1 lang="en">${w.en}</h1>${listen()}${shown?'<h2>'+w.ru+'</h2>':btn('flip','Показать перевод','link')}</div>`+
 (k==='intro'?btn('next','Дальше','primary'):shown?`<div class="row">${btn('again','Ещё раз','option')}${btn('know','Помню','primary')}</div>`:'')
 }else if(k==='pair'){
 content='<div class="pairs">'+choices.map((col,i)=>'<div>'+col.map(id=>btn('match:'+i+':'+id,i?words[id].ru:words[id].en,'option',`data-id="${id}"`)).join('')+'</div>').join('')+'</div>'
 }else if(k==='build'||k==='reply'){
 content=`<h2>${k==='reply'?a[1]:w.ru}</h2><div id="picked"></div><div id="tiles"></div>${btn('verify','Проверить','primary','disabled')}`
 }else if(k==='write'){
 content=listen()+`<form><input id="answer" lang="en" placeholder="Твой ответ" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Ответ" enterkeyhint="done"><button class="primary">Проверить</button></form>${btn('hint','Подсказка','link')}<p id="hint"></p>`
 }else if(k==='talk'){
 content=`<div class="bubble" lang="en">${l[10]}${tool('hear','sound','Слушать')}</div><details><summary>Перевод тренера</summary>${translation[w.n]}</details><p>${l[11]}</p>`+choices.map(i=>btn('choose:'+i,l[i].split('=')[0],'option')).join('')
 }else{
 content=(k==='ear'?listen():`<h2>${k==='reverse'?w.ru:w.en} ${k==='meaning'?sound(w.id):''}</h2>`)+choices.map(o=>btn('choose:'+o.id,k==='reverse'?o.en:o.ru,'option')).join('')
 }
 return `<div class="gamebar">${tool('close','x','Закрыть')}<b>${g.title}</b><small id="clock">${g.end?'60 с':(g.index+1)+' / '+g.queue.length}</small></div>${bar(g.end?g.hits:g.index,g.end?100:g.queue.length)}<section class="task"><small>${k==='pair'&&g.n==null?'Английский и русский':k==='map'?(q.id<80?'Доска':'Волна'):l[0]}</small><h1>${title}</h1><div id="body">${content}</div><div id="feedback" aria-live="polite"></div></section>`
}
function buildTiles(){
 const spacer=clean(q.k==='reply'?l[12].split('=')[0]:w.en).includes(' ')?' ':'';
 $('#picked').innerHTML=picked.map(i=>btn('unpick:'+i,tiles[i],'chip')).join('')||'<small>Нажимай на блоки внизу</small>';
 $('#tiles').innerHTML=tiles.map((t,i)=>btn('pick:'+i,t,'chip',picked.includes(i)?'disabled':'')).join('');
 $('[data-act="verify"]').disabled=picked.length!==tiles.length;
 return picked.map(i=>tiles[i]).join(spacer)
}
function retry(){
 if(!game.end&&!q.retry)game.queue.splice(Math.min(game.index+4,game.queue.length),0,{...q,retry:true})
}
function feedback(ok,el){
 if(locked)return;locked=true;
 const dialogue=['talk','reply'].includes(q.k),[en,ru]=dialogue?l[12].split('='):[w.en,w.ru];
 if(!dialogue&&q.k!=='pair')record(w.id,ok);
 if(ok){game.hits++;if(dialogue)db.xp+=2}else{game.miss++;retry()}
 persist();
 if(q.k==='map')document.querySelector('[data-act="choose:'+w.id+'"]').classList.add('right');
 if(el)el.classList.add(ok?'right':'wrong');
 if(q.k!=='pair')answerSound(ok,game.end?null:en);
 if(game.end){
  if(!ok)notify(w.en+' · '+w.ru);
  const old=game;setTimeout(()=>{if(old===game)advance()},ok?300:950);return
 }
 const box=$('#feedback');box.className=ok?'right':'wrong';
 box.innerHTML=`<b>${ok?'Верно!':q.retry?'Повтори ещё раз позже':'Вернёмся к этому ещё раз'}</b>${q.k==='pair'?'':`<div>${en} ${tool('correct','sound','Прослушать ответ')}</div>${ru}`}${btn('next','Дальше '+icon('arrow',19),'primary')}`;
 document.querySelectorAll('#body button,#body input').forEach(e=>e.disabled=true);
 box.scrollIntoView({block:'nearest'})
}
function match(el,col,id){
 if(locked||matched.includes(id))return;
 if(!first||col===first.col){
 first?.el.classList.remove('selected');first=first?.el===el?null:{col,id,el};if(first)el.classList.add('selected');return
 }
 const other=first;first=null;other.el.classList.remove('selected');
 if(other.id===id){
 matched.push(id);[el,other.el].forEach(b=>{b.classList.add('matched');b.disabled=true});
 if(!wrongPair.has(id))record(id,true);
 answerSound(true,words[id].en);
 if(matched.length===q.set.length)feedback(!wrongPair.size)
 }else{
 answerSound(false);
 [id,other.id].forEach(i=>{if(!wrongPair.has(i))record(i,false);wrongPair.add(i)});
 [el,other.el].forEach(b=>{b.classList.add('wrong');setTimeout(()=>b.classList.remove('wrong'),400)})
 }
 persist()
}
function advance(){stopVoice();game.index++;step()}
function finish(){
 const g=game;game=null;clearInterval(timer);stopVoice();
 let title='Раунд завершён',action='close',caption='Готово';
 if(g.n!=null){
 if(g.p===count(g.n)){
 db.done[g.n]=g.p+1;delete db.resume[g.n];
 if(count(g.n)===4)db.xp+=20
 }
 title=g.p===3?'Урок пройден!':'Часть пройдена!';
 if(g.p<3){caption='Дальше · '+parts[g.p+1];action='start:'+(g.p+1)}
 else if(g.n<44){action='open:'+(g.n+1);caption='Следующий урок'}
 if(range(db.level).every(n=>count(n)===4)&&g.p===3)title='Уровень пройден!'
 }
 if(g.end)db.best=Math.max(db.best,g.hits);
 save();main.innerHTML=`<div class="finish"><img src="icon.png" alt=""><h1>${title}</h1><p>Верно · ${g.hits} &nbsp; Ошибок · ${g.miss}</p><p>${g.end?'Рекорд · '+db.best:db.xp+' XP всего'}</p>${btn(action,caption,'primary')}${g.n!=null&&action!=='close'?btn('close','К плану занятий','link'):''}</div>`;window.scrollTo(0,0)
}
document.addEventListener('change',e=>{
 if(e.target.id==='pool'){mode=e.target.value;render(false)}
 if(e.target.id==='effects'){db.effects=e.target.checked;save();if(db.effects)answerSound(true)}
});
document.addEventListener('input',e=>{if(e.target.id==='query'){term=e.target.value;search()}});
document.addEventListener('submit',e=>{
 e.preventDefault();if(!game||locked)return;
 const input=$('#answer');if(!input.value.trim()){input.focus();return}
 input.blur();feedback(clean(input.value)===clean(w.en))
});
document.addEventListener('click',e=>{
 const el=e.target.closest('button[data-act]');if(!el||el.disabled)return;
 const [a,v,z]=el.dataset.act.split(':'),i=Number(v);
 switch(a){
 case 'nav':page=i;mode='level';term='';lesson=null;stopVoice();render();break;
 case 'offline':if(ready)notify('Все уроки и звук доступны без интернета.');else{page=3;render();window.scrollTo(0,document.body.scrollHeight)}break;
 case 'reload':location.reload();break;
 case 'level':db.level=i;save();render();break;
 case 'open':lesson=i;db.level=Math.floor(i/15);save();render();break;
 case 'close':stopVoice();clearInterval(timer);game=null;lesson=null;render();break;
 case 'start':start(i);break;
 case 'mini':if(v==='map')mapGame();else mini(v);break;
 case 'review':mini('reverse',due());break;
 case 'cards':mini('cards',ids(lesson).map(j=>words[j]));break;
 case 'fav':
 if(db.fav.includes(i))db.fav=db.fav.filter(j=>j!==i);else db.fav.push(i);
 save();el.outerHTML=favorite(i);if(!game&&page===2&&mode==='fav')search();break;
 case 'audio':play(words[i].en);break;
 case 'hear':case 'slow':play(q.k==='talk'?l[10]:w.en,a==='slow');break;
 case 'correct':play(['talk','reply'].includes(q.k)?l[12].split('=')[0]:w.en);break;
 case 'flip':flipped=true;render(false);break;
 case 'again':case 'know':
 record(w.id,a==='know');if(a==='again'){game.miss++;retry()}else game.hits++;
 advance();answerSound(a==='know');break;
 case 'next':advance();break;
 case 'choose':feedback(i===(q.k==='talk'?12:w.id),el);break;
 case 'match':match(el,i,Number(z));break;
 case 'pick':picked.push(i);buildTiles();break;
 case 'unpick':picked=picked.filter(j=>j!==i);buildTiles();break;
 case 'verify':feedback(buildTiles()===clean(q.k==='reply'?l[12].split('=')[0]:w.en));break;
 case 'hint':$('#hint').textContent=w.ru+' · '+w.en.replace(/\B[a-z]/gi,'_');el.outerHTML=btn('reveal','Показать ответ','link');break;
 case 'reveal':feedback(false);break
 }
});
render();install();
