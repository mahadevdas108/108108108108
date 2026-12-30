/* ===== Портал Злости · Редакция 2.0 · симулятор + галерея + печать ===== */
const $=s=>document.querySelector(s);
let UID=1;
const rnd=n=>Math.floor(Math.random()*n);
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
const LINE_SIZES=[10,8,9];
const TYPE_META={atk:{label:'⚔️ Атака',heart:'⚔️'},def:{label:'🛡️ Защита',heart:'🛡️'},heal:{label:'❤️ Лечение',heart:'❤️'},spec:{label:'✨ Особое',heart:'✨'}};
function wordCardHTML(w,print){
  const t=TYPE_META[w.type];
  const lines=Array.isArray(w.line)?w.line:[w.line];
  const refText=lines.map((ln,i)=>`${LINES[ln].ref} ${Array.isArray(w.pos)?w.pos[i]:w.pos}/${LINE_SIZES[ln]}`).join(' · ');
  const big=w.val?`<span class="heart">${t.heart} ${w.val}</span>`:'';
  const cls=w.w.length>13?'long':'';
  if(print){
    return `<div class="pcard" style="background:${LINES[lines[0]].light}">
      <div class="ref"><span>${refText}</span><span>${t.label}${w.val?' '+w.val:''}</span></div>
      <div><div class="bigicon">${w.icon}</div>
      <div class="word ${cls}">${w.w}</div>
      <div class="devno">${w.dev}</div><div class="ru">${w.ru}</div>
      <div class="mnemo">🧠 Образ: ${w.mnemo}</div></div>
      <div class="fx"><b>${w.propName}</b><p>${w.prop}</p></div>
      <div class="foot"><span>${lines.map(l=>LINES[l].ref).join(' / ')}</span><span>${w.chameleon?'🦎 ХAMEЛЕОН':w.wild?'🃏 ДЖОКЕР':w.cursed?'⚠ ПРОКЛЯТАЯ':''}</span></div>
    </div>`;
  }
  return `<div class="wcard" style="background:linear-gradient(160deg,${LINES[lines[0]].light},#fff8ee)">
    ${big}<div class="ref"><span>${refText}</span><span>${t.label}${w.val?' '+w.val:''}</span></div>
    <div class="bigicon">${w.icon}</div>
    <div class="word ${cls}">${w.w}</div><div class="dev">${w.dev}</div>
    <div class="trans">${w.w} · /${w.w}/</div><div class="ru">${w.ru}</div>
    <div class="mnemo">🧠 <b>Образ-запоминалка:</b> ${w.mnemo}</div>
    <div class="fx"><b>${TYPE_META[w.type].heart} ${w.propName}${w.val?' '+w.val:''}</b><p>${w.prop}</p></div>
  </div>`;
}
function enemyCardHTML(fam,v,idx,print){
  const ph=v.ph.map((p,i)=>`<div class="ph"><b>ФАЗА ${i+1}</b>${phaseText(p)}</div>`).join('');
  const pers=v.persist||('<b>Постоянное:</b> '+fam.passive);
  return `<div class="ecard" style="background:${fam.bg};${fam.dark?'color:#241a00':''}">
    <div class="fam">${fam.icon} ${fam.name} · вар. ${idx+1}/6</div>
    <div class="ename">${v.name}</div><span class="hp">❤️ HP ${v.hp} · ⚔️ по фазам</span>
    <div class="centerIcon">${fam.icon}</div>
    <div class="phases">${ph}</div>
    <div class="pers">${v.persist?'<b>Постоянное свойство:</b> '+v.persist:'<b>Постоянное:</b> '+fam.passive}</div>
  </div>`;
}
function renderGalleries(){
  if(typeof document==='undefined')return;
  $('#wordGallery').innerHTML=WORDS.map(w=>wordCardHTML(w,false)).join('');
  $('#enemyGallery').innerHTML=FAMILIES.flatMap(f=>f.variants.map((v,i)=>enemyCardHTML(f,v,i,false))).join('');
  $('#eventGallery').innerHTML=EVENTS.map(e=>`<div class="step" style="text-align:center"><div style="font-size:38px">${e.icon}</div><h3>${e.name}</h3><p>${e.text}</p></div>`).join('');
  $('#sheetWords').innerHTML=WORDS.map(w=>wordCardHTML(w,true)).join('');
  $('#sheetEnemies').innerHTML=FAMILIES.flatMap(f=>f.variants.map((v,i)=>enemyCardHTML(f,v,i,true))).join('');
  let board=`<h2>📿 Планшет строк · Портал Злости</h2>`;
  LINES.forEach((L,li)=>{
    board+=`<div style="margin-bottom:6mm"><h3 style="color:${L.color};margin:3mm 0 1mm">${L.title} — ${L.lineBonus}</h3>
    <div style="white-space:pre-line;font-weight:800;margin-bottom:2mm">${L.verse}\n<i>${L.ru}</i></div><div class="cells">`;
    for(let p=1;p<=LINE_SIZES[li];p++){
      const w=WORDS.find(x=>(Array.isArray(x.line)?x.line.includes(li):x.line===li)&&(Array.isArray(x.pos)?x.pos[x.line.indexOf(li)]===p:x.pos===p));
      board+=`<div class="cell" style="width:26mm;min-height:20mm"><div class="cn">${L.ref} · ${p}/${LINE_SIZES[li]}</div><div class="cw">${w?w.w:'?'}</div><div style="font-size:8pt">${w?w.ru:''}</div></div>`;
    }
    board+=`</div></div>`;
  });
  board+=`<div class="grid2"><div class="cardbox" style="text-align:center"><div style="font-size:34pt">🌀</div><b>ПОРТАЛ ЗЛОСТИ · 45 HP</b><br>−15 HP за строку. Ярость при ≤15 HP.</div>
  <div class="cardbox" style="text-align:center"><div style="font-size:34pt">🏯</div><b>БАЗА СОЗНАНИЯ · 20 HP</b><br>Щит → HP. Лечение ≤20.</div></div>`;
  $('#printBoard').innerHTML=`<div class="sheetBoard">${board}</div>`;
  const tb=$('#cheatTable');
  WORDS.forEach(w=>{
    const lines=Array.isArray(w.line)?w.line:[w.line];
    const tr=document.createElement('tr');
    tr.innerHTML=`<td><b>${w.w}</b><br><span class="small">${w.dev}</span></td><td>/${w.w}/</td><td>${w.ru}</td>
    <td>${lines.map(l=>LINES[l].ref).join(' / ')}</td><td>${w.icon} ${w.mnemo}</td>
    <td><b>${TYPE_META[w.type].label}${w.val?' '+w.val:''}</b> — ${w.propName}: ${w.prop}</td>`;
    tb.appendChild(tr);
  });
}
/* ================= SIMULATOR ================= */
let G=null;
const liveEnemies=()=>G.enemies.filter(e=>!e.dead);
const famOf=e=>FAMILY_BY_ID[e.famId];
function bans(){
  const b={forbidBoard:false,forbidDiscard:false,redrawCosts2:false,limit1:false,healMinus:false,healBlock:false,wordAtkMinus:false,noPron:false,handMaxMinus:false,attackNeedsDiscard:false,startDiscard:false,delayPrep:false};
  liveEnemies().forEach(e=>{
    if(e.mutedRound)return;
    const k=e.famId+'#'+e.variantIdx;
    if(k==='fetters#5')b.forbidBoard=true;
    if(k==='fetters#2')b.forbidDiscard=true;
    if(k==='fetters#1')b.redrawCosts2=true;
    if(k==='whispers#4')b.limit1=true;
    if(k==='lazy#1')b.healMinus=true;
    if(k==='lazy#4')b.handMaxMinus=true;
    if(k==='lazy#3')b.attackNeedsDiscard=true;
    if(k==='lazy#5')b.startDiscard=true;
    if(k==='lazy#0')b.delayPrep=true;
    if(k==='sorrow#3')b.healBlock=true;
    if(k==='sorrow#4')b.wordAtkMinus=true;
    if(k==='shadows#0')b.noPron=true;
  });
  return b;
}
const handMax=()=>3-(bans().handMaxMinus?1:0);
function log(html,cls=''){
  if(!G)return; G.logLines.push(`<span class="${cls}">${html}</span>`);
  if(G.logLines.length>350)G.logLines.shift();
  if(typeof document!=='undefined'&&!G.silent){const el=$('#logBox');if(el){el.innerHTML=G.logLines.join('<br>');el.scrollTop=el.scrollHeight;}}
}
function drawCardTo(p,n=1){
  for(let i=0;i<n;i++){
    if(!G.deck.length&&G.discard.length){G.deck=shuffle(G.discard.splice(0));log('🔀 Колода закончилась — сброс перемешан в новую колоду.','gold');}
    if(!G.deck.length){log('⚠ Колода и сброс пусты.','bad');break;}
    G.hands[p].push(G.deck.pop());
  }
}
function refill(p){while(G.hands[p].length<handMax()&&G.deck.length+G.discard.length>0)drawCardTo(p,1);}
function discardInst(p,inst,silentWhy){const i=G.hands[p].indexOf(inst);if(i>=0){G.hands[p].splice(i,1);G.discard.push(inst);if(!silentWhy)log(`🗑️ Игрок ${p+1} сбрасывает <b>${WORD_BY_ID[inst.id].w}</b>.`);return true;}return false;}
function randomHandCard(p){return G.hands[p].length?G.hands[p][rnd(G.hands[p].length)]:null;}
function forceDiscard(p,why){const c=randomHandCard(p);if(c){discardInst(p,c,true);log(`🃏 ${why}: игрок ${p+1} сбрасывает <b>${WORD_BY_ID[c.id].w}</b>.`,'bad');}}
function healBase(n,why){
  if(n<=0)return;
  const before=G.baseHp; G.baseHp=Math.min(20,G.baseHp+n);
  log(`❤️ База ${why||''} +${G.baseHp-before} HP → ${G.baseHp}/20.`,'good');
}
function addShield(n,why){G.shield+=n;log(`🛡️ Щит ${why||''} +${n} → ${G.shield}.`,'good');}
function validCellsFor(inst){
  const w=WORD_BY_ID[inst.id]; const out=[];
  if(w.wild){for(let l=0;l<3;l++)for(let p=1;p<=LINE_SIZES[l];p++)if(!G.board[`${l}:${p}`])out.push(`${l}:${p}`);return out;}
  const lines=Array.isArray(w.line)?w.line:[w.line];
  lines.forEach((ln,idx)=>{const pos=Array.isArray(w.pos)?w.pos[idx]:w.pos;const key=`${ln}:${pos}`;if(!G.board[key])out.push(key);});
  return out;
}
function cellWord(key){if(G.board[key])return WORD_BY_ID[G.board[key].id];return null;}
function damageEnemy(e,dmg,opts={}){
  if(!e||e.dead||dmg<=0)return 0;
  if(e.ghost&&!opts.ignoreGhost){log(`👻 <b>${e.name}</b> исчезла — урон не проходит!`,'gold');return 0;}
  let rest=dmg;
  if(e.shield>0&&!opts.ignoreShield){const ab=Math.min(e.shield,rest);e.shield-=ab;rest-=ab;log(`🛡️ Щит врага «${e.name}» поглотил ${ab}.`);}
  if(rest>0){e.hp-=rest;log(`⚔️ Враг <b>${e.name}</b> получает ${rest} урона (${Math.max(0,e.hp)}/${e.maxHp} HP).`);}
  if(e.hp<=0)killEnemy(e,opts.killer,opts.cardId);
  return rest;
}
function killEnemy(e,killer,cardId){
  if(e.dead)return; e.dead=true; G.killsThisRound++;
  log(`💀 Враг <b>${e.name}</b> (${famOf(e).name}) уничтожен!`,'good');
  if(e.famId==='sorrow'){
    if(e.variantIdx===0){if(killer!=null){drawCardTo(killer,1);log(`🌊 «Лёгкая грусть»: убийца (игрок ${killer+1}) берёт 1 карту.`,'good');}}
    else{G.hands.forEach((h,p)=>forceDiscard(p,'🌊 «Печаль»'));}
  }
  if(cardId==='buddhinashah'){G.hands.forEach((h,p)=>{drawCardTo(p,1);});log('⛓️ «Цепная реакция»: каждый игрок берёт по 1 карте.','good');}
}
function damageBase(amount,ignore,e){
  if(G.over)return;
  if(amount<=0){log(`💤 «${e?e.name:'Враг'}» бьёт на 0 — ничего.`);return;}
  if(ignore&&(G.roundProvocation||G.roundLure>0)){
    if(G.roundLure>0)G.roundLure--;
    ignore=false; log('🧲 «Приманка/Провокация»: атака перенаправлена в щит!','gold');
  }
  let rest=amount;
  if(!ignore&&G.shield>0){const ab=Math.min(G.shield,rest);G.shield-=ab;rest-=ab;log(`🛡️ Щит поглотил ${ab} (осталось ${G.shield}).`);}
  if(rest>0){G.baseHp-=rest;log(`💥 База получает ${rest} урона → ${Math.max(0,G.baseHp)} HP! ${ignore?'(мимо щита)':''}`,'bad');
    if(e&&e.famId==='sparks'&&G.shield>0){G.shield--;log('🔥 «Искры»: дополнительно −1 щит.','bad');}
  }
  if(e&&G.roundVengeance&&!e.dead){log('👻 «Возмездие»: враг получает 1 урон.','gold');damageEnemy(e,1,{});G.roundVengeance=false;}
  if(G.baseHp<=0){G.baseHp=0;gameOver(false);}
}
function gameOver(win){
  if(G.over)return; G.over=win?'win':'lose';
  log(win?'🏆 ПОБЕДА! Портал Злости разрушен!':'🌑 ПОРАЖЕНИЕ. База пала… но мудрецы не сдаются!_try again.',win?'good':'bad');
  if(typeof document!=='undefined'&&!G.silent){
    $('#endIcon').textContent=win?'🏆':'🌑';
    $('#endTitle').textContent=win?'Победа мудрецов!':'База пала…';
    $('#endText').innerHTML=win?`Портал разрушен на волне ${G.wave}. Все три строки Бхагавад-гиты прозвучали — злость растворилась.`: `База пала на волне ${G.wave}. Попробуйте снова: больше лечите базу и не держите проклятую «праṇаш́йати» в сбросе!`;
    $('#endModal').classList.add('open');
  }
}
function afterWordPlayed(p){
  G.playedThisTurn++;
  if(G.teshuBy===p&&G.playedThisTurn>=2&&!G.teshuPaid){G.teshuPaid=true;drawCardTo(p,1);log('🔗 «Связка» (теṣu): +1 карта.','good');}
}
function checkHalvesAndLines(placer){
  let progressed=true;
  while(progressed){
    progressed=false;
    for(const h of HALVES){
      const key=`${h.line}:${h.pos[0]}-${h.pos[h.pos.length-1]}`;
      if(G.halfDone.has(key))continue;
      if(h.pos.every(pos=>G.board[`${h.line}:${pos}`])){
        G.halfDone.add(key); progressed=true;
        log(`📿 Полустрока собрана: <b>${h.text}</b> → ${h.bonus}`,'gold');
        applyHalf(h,placer);
        if(G.over)return;
      }
    }
  }
  for(let l=0;l<3;l++){
    let full=true; for(let p=1;p<=LINE_SIZES[l];p++)if(!G.board[`${l}:${p}`])full=false;
    if(full&&G.pendingLine==null){G.pendingLine=l;log(`📿✨ СТРОКА ${LINES[l].ref} СОБРАНА!`,'gold');
      if(G.silent)applyLine(l); else if(typeof document!=='undefined')openChant(l);
      return;
    }
  }
}
function strongestEnemy(){let best=null;liveEnemies().forEach(e=>{if(!best||e.hp>best.hp)best=e;});return best;}
function weakestEnemy(){let best=null;liveEnemies().forEach(e=>{const v=e.hp+e.shield;if(!best||v<best.hp+best.shield)best=e;});return best;}
function applyHalf(h,placer){
  const all=liveEnemies();
  switch(h.fx){
    case 'shieldCleanse': addShield(3,'(полустрока 2.56)'); G.roundLure=0;log('🧹 Снят 1 негативный эффект раунда.','good');break;
    case 'healDraw': healBase(2,'(полустрока 2.56)'); G.hands.forEach((x,p)=>drawCardTo(p,1));break;
    case 'dmg3': {const att=all.find(e=>e.famId==='fetters'); if(att){log('✂️ «Разрыв» полустроки уничтожает врага Оков!','gold');att.hp=0;killEnemy(att,placer);} else {const t=strongestEnemy(); if(t)damageEnemy(t,3,{killer:placer});} break;}
    case 'shieldDrawSelf': addShield(5,'(полустрока 2.56)'); if(placer!=null)drawCardTo(placer,2);break;
    case 'weakenAll': G.roundAtkMod-=1; log('🌊 Все враги −1 к атаке в эту фазу врагов.','good');break;
    case 'dmgAll2': [...liveEnemies()].forEach(e=>damageEnemy(e,2,{ignoreShield:true,killer:placer}));break;
    case 'stunOne': {const t=strongestEnemy(); if(t){t.stun=true;log(`😵 «${t.name}» пропустит следующую атаку.`,'gold');} break;}
    case 'dmg4': {const t=strongestEnemy(); if(t)damageEnemy(t,4,{killer:placer}); break;}
  }
}
function openChant(l){
  $('#chantTitle').textContent=`Строка ${LINES[l].ref} собрана!`;
  $('#chantText').textContent=`${LINES[l].verse}\n\n${LINES[l].ru}\n\nБонус: ${LINES[l].lineBonus}`;
  $('#chantModal').classList.add('open');
}
function applyLine(l){
  if(G.pendingLine!==l&&G.pendingLine!=null)return;
  G.pendingLine=null;
  if(typeof document!=='undefined')$('#chantModal')?.classList.remove('open');
  G.portalHp-=15; log(`🌀 Портал получает −15 HP → ${Math.max(0,G.portalHp)}.`,'gold');
  for(let p=1;p<=LINE_SIZES[l];p++){
    const key=`${l}:${p}`,inst=G.board[key]; if(!inst)continue;
    if(inst.id==='bhavati'){G.removed.push(inst);log('🃏 «бхавати» (джокер) удаляется из игры.');}
    else G.discard.push(inst);
    delete G.board[key];
  }
  HALVES.filter(h=>h.line===l).forEach(h=>G.halfDone.delete(`${h.line}:${h.pos[0]}-${h.pos[h.pos.length-1]}`));
  if(l===0){const t=strongestEnemy(); if(t){log(`🌸 Эффект 2.56: «${t.name}» уничтожен!`,'gold');t.hp=0;killEnemy(t,null);}}
  if(l===1){healBase(6,'(строка 2.62)');addShield(4,'(строка 2.62)');}
  if(l===2){[...liveEnemies()].forEach(e=>damageEnemy(e,3,{killer:null}));log('🌀 Эффект 2.63: всем врагам −3 HP.','gold');}
  if(G.portalHp<=15&&G.portalHp>0)log('😡 ПОРТАЛ В ЯРОСТИ! Со следующей волны: +1 враг, +1 к атаке.','bad');
  if(G.portalHp<=0){G.portalHp=0;gameOver(true);}
}
function doPlayToBoard(p,inst,cellKey,opts={}){
  const b=bans();
  if(b.forbidBoard&&!opts.force){log('⛓️ «Патологическая зависимость» не даёт класть карты в строки! Убейте её атаками.','bad');return false;}
  if(!validCellsFor(inst).includes(cellKey)){log('⚠ Эта ячейка не подходит для карты.','bad');return false;}
  const i=G.hands[p].indexOf(inst); if(i<0)return false;
  G.hands[p].splice(i,1); G.board[cellKey]=inst;
  const w=WORD_BY_ID[inst.id];
  log(`📿 Игрок ${p+1} кладёт <b>${w.w}</b> в строку ${LINES[cellKey.split(':')[0]].ref} (поз. ${cellKey.split(':')[1]}).`);
  G.actionsLeft--; afterWordPlayed(p);
  checkHalvesAndLines(p);
  return true;
}
function applySpec(id,p,target,opts={}){
  const b=bans();
  switch(id){
    case 'vigata': if(target){target.mutedRound=true;log(`🎈 «Игнорирование»: свойство «${target.name}» отключено до конца раунда.`,'gold');}break;
    case 'vitaraga': if(target){if(target.famId==='fetters'){target.hp=0;killEnemy(target,p);}else damageEnemy(target,3,{killer:p});}break;
    case 'bhaya': if(target){target.weakWave-=2;log(`🐯 «${target.name}» −2 к атаке до конца волны.`,'gold');}break;
    case 'munih': if(G.deck.length){const top=G.deck[G.deck.length-1];G.deck.pop();G.deck.unshift(top);log(`🔍 «Разведка»: сверху была <b>${WORD_BY_ID[top.id].w}</b> — убрана вниз колоды.`,'gold');}break;
    case 'ucyate': G.nextBoost=(G.nextBoost||0)+1;G.nextBoostOwner=p;log('📣 «Усиление»: следующая числовая карта получит +1.','gold');break;
    case 'dhyayatah': {const delay=b.delayPrep?2:1;G.pendingDraws.push({p,round:G.round+delay});log(`🕵️ «Подготовка»: игрок ${p+1} возьмёт +1${b.delayPrep?' (задержано Прокрастинацией!)':''}.`,'gold');break;}
    case 'teshu': G.teshuBy=p;G.teshuPaid=false;log('🔗 «Связка»: сыграйте ещё слово в этот ход — и возьмёте карту.','gold');break;
    case 'upajayate': {const last=G.lastSpecial&&G.lastSpecial!==id?G.lastSpecial:null;
      if(last){log(`🎷 «Копия»: повторяется «${WORD_BY_ID[last].propName}» (${WORD_BY_ID[last].w}).`,'gold');applySpec(last,p,target,opts);}
      else{drawCardTo(p,1);log('🎷 «Копия» нечего копировать — возьмите 1 карту.','gold');}break;}
    case 'bhavati': {let found=null;for(let i=0;i<Math.min(3,G.deck.length);i++){const c=G.deck[G.deck.length-1-i];if(validCellsFor(c).length){found=c;G.deck.splice(G.deck.length-1-i,1);break;}}
      if(found){G.hands[p].push(found);log(`☁️ «Трансформация»: из верха колоды найдено <b>${WORD_BY_ID[found.id].w}</b>!`,'gold');}
      else drawCardTo(p,1);break;}
    case 'sammohah': if(target){target.confuseNext=true;log(`🌿 «${target.name}» в следующую атаку ударит случайно.`,'gold');}break;
    case 'sammohāt': if(target){target.stun=true;target.confuseNext=true;log(`🌲 «${target.name}» пропускает атаку, потом бьёт случайно.`,'gold');}break;
    case 'smrtivibhramah': forceDiscard(p,'💫 «Амнезия»');drawCardTo(p,2);log('💫 Игрок берёт 2 карты.','good');break;
    case 'buddhinasat': if(target&&target.hp<=3){target.hp=0;killEnemy(target,p);G.hands.forEach((h,pp)=>drawCardTo(pp,1));log('💥 «Цепная реакция +»: враг уничтожен, все берут по 1.','gold');}else log('⚠ «Цепная реакция +» требует врага с HP ≤ 3.','bad');break;
    default: log(`✨ Особое свойство «${WORD_BY_ID[id].propName}» применено.`,'gold');
  }
}
const SPEC_NEEDS_TARGET=['vigata','vitaraga','bhaya','sammohah','sammohāt','buddhinasat'];
function doPlayInstant(p,inst,targetEid,opts={}){
  const w=WORD_BY_ID[inst.id]; const b=bans();
  if(b.limit1&&(G.playedThisTurn>=1)&&!opts.force){log('🐌 «Парализующая нерешительность»: не более 1 карты слова за ход!','bad');return false;}
  if(w.type==='atk'&&b.attackNeedsDiscard){
    if(G.hands[p].length<2){log('🦥 «Бездействие»: для атаки нужна ещё одна карта на сброс — её нет.','bad');return false;}
    const other=G.hands[p].find(c=>c!==inst); discardInst(p,other,true); log('🦥 «Бездействие» требует жертвы: сброшена ещё одна карта.','bad');
  }
  let target=null;
  if(targetEid!=null)target=liveEnemies().find(e=>e.eid===targetEid)||null;
  if((w.type==='atk'||SPEC_NEEDS_TARGET.includes(w.id))&&!target){log('⚠ Выберите врага-цель.','bad');return false;}
  const i=G.hands[p].indexOf(inst); if(i<0)return false;
  G.hands[p].splice(i,1); G.discard.push(inst);
  G.actionsLeft--; afterWordPlayed(p);
  const pron=opts.pron!==false&&!b.noPron;
  let bonus=pron?(G.waveEventFx==='teacher'?2:1):0;
  if(G.nextBoostOwner===p&&G.nextBoost){bonus+=G.nextBoost;G.nextBoost=0;log('📣 «Усиление» +1 применено.','gold');}
  log(`⚡ Игрок ${p+1} мгновенно играет <b>${w.w}</b> (${w.ru})${pron?' 🔊 произнесено верно!':''}`);
  if(w.type==='atk'){
    let dmg=w.val+bonus-(b.wordAtkMinus?1:0); dmg=Math.max(0,dmg);
    const zeal=['krodhah','krodhat'].includes(w.id);
    if(zeal&&target.famId==='lazy'){log('🦥 «Вялость»: «Рвение» не ранит Путы Лени!','bad');dmg=0;}
    const dealt=damageEnemy(target,dmg,{killer:p,cardId:w.id});
    if(w.id==='smrtibhramsat'&&dealt>0&&!target.dead){target.mutedRound=true;log('🪜 «Помеха»: свойство врага молчит до конца раунда.','gold');}
    if(zeal)addShield(3,'(Рвение)');
  } else if(w.type==='def'){
    addShield(w.val+bonus,'(защита)');
    if(w.id==='duhkhesu')G.roundVengeance=true;
    if(w.id==='anudvignamanah')log('🧘 «Покров»: щит нельзя игнорировать в этом раунде.','gold');
    if(w.id==='visayan'){G.roundLure++;log('🍒 «Приманка»: одна атака «мимо щита» ударит в щит.','gold');}
    if(w.id==='sangah'){G.roundProvocation=true;log('🧲 «Провокация»: все враги сначала бьют по щиту.','gold');}
  } else if(w.type==='heal'){
    if(G.cancelNextHeal){G.cancelNextHeal=false;log('🌫️ «Страх неудачи» отменил первое лечение!','bad');}
    else if(b.healBlock)log('🌊 «Скорбь» запрещает лечение, пока жива!','bad');
    else{let amt=w.val+bonus-(b.healMinus?1:0);amt=Math.max(0,amt);healBase(amt,'(лечение)');}
    if(w.id==='sukhesu'){G.roundLure=0;log('🌬️👂 «Очищение»: снят 1 негативный эффект раунда.','good');}
  } else if(w.type==='spec'){
    const prev=G.lastSpecial;
    applySpec(w.id,p,target,opts);
    if(w.id!=='upajayate')G.lastSpecial=w.id; else G.lastSpecial=prev;
  }
  return true;
}
function doDiscardRedraw(p,inst,opts={}){
  const b=bans();
  if(b.forbidDiscard&&!opts.force){log('🛋️ «Зона комфорта» запрещает добровольный сброс, пока жива!','bad');return false;}
  if(b.redrawCosts2&&G.actionsLeft<2){log('🧸 «Памятная вещица» (2.0): сброс+взять стоит ОБА действия в этот ход.','bad');return false;}
  const card=inst||G.hands[p][0]; if(!card)return false;
  discardInst(p,card);
  drawCardTo(p,1);
  G.actionsLeft-= b.redrawCosts2?2:1;
  return true;
}
function spawnEnemy(famIdx,varIdx,isCopy=false,isFlare=false){
  const fam=FAMILIES[famIdx], v=fam.variants[varIdx];
  const e={eid:UID++,famId:fam.id,variantIdx:varIdx,name:isCopy?v.name+' (копия)':v.name,
    hp:v.hp,maxHp:v.hp,shield:0,phaseIdx:0,buffPerm:0,weakWave:0,spawnAtkBonus:(G.portalHp<=15&&G.wave>1)?1:0,
    ghost:false,stun:false,confuseNext:false,mutedRound:false,dead:false,isCopy,
    phasesList:isCopy?[['atk',1,1],['idle'],['atk',1,1],['idle']]:v.ph};
  G.enemies.push(e);
  log(`🎲 Появляется <b>${e.name}</b> (${fam.name}) · HP ${e.hp} · Фаза 1: ${phaseText(e.phasesList[0])}`);
  if(!isCopy&&fam.id==='shadows'&&varIdx===3){
    log('👥 «Двойственность» создаёт копию!','gold');
    const copy=spawnEnemy(famIdx,varIdx,true);
    return e;
  }
  if(!isCopy&&fam.id==='shadows'&&varIdx===5&&!isFlare){
    log('🌪️ «Волна головокружения»! Все враги немедленно выполняют Фазу 1.','bad');
    [...liveEnemies()].forEach(en=>{
      const ph=en.phasesList[en.phaseIdx];
      if(ph[0]==='atk')damageBase(Math.max(0,ph[1]+en.buffPerm+en.weakWave+en.spawnAtkBonus),!!ph[3],en);
      else if(ph[0]==='flash')damageBase(ph[1],true,en);
    });
  }
  return e;
}
function spawnWave(){
  G.enemies=[]; G.killsThisRound=0;
  G.waveEventFx=null; G.waveAtkMod=0; G.insightLeft=0;
  if(!G.eventBag.length)G.eventBag=shuffle(EVENTS.map(e=>e.id));
  const evId=G.eventBag.pop(); const ev=EVENTS.find(e=>e.id===evId);
  G.waveEvent=ev;
  log(`🌊 <b>ВОЛНА ${G.wave}</b> · Событие: <b>${ev.icon} ${ev.name}</b> — ${ev.text}`,'gold');
  let count=G.numPlayers+1+(G.wave>=4?1:0)+(G.wave>=7?1:0)+(G.wave>=10?1:0)+(G.portalHp<=15?1:0);
  if(ev.fx==='doubts')count++;
  count=Math.min(6,count);
  if(ev.fx==='divine'){addShield(2,'(событие)');for(let p=0;p<G.numPlayers;p++)drawCardTo(p,2);}
  if(ev.fx==='echo'){for(let p=0;p<G.numPlayers;p++){forceDiscard(p,'🔁 «Эхо»');drawCardTo(p,2);}}
  if(ev.fx==='storm'){G.waveAtkMod=-1;log('🌪️ «Пыльная буря»: враги −1 к атаке в этой волне.','good');}
  if(ev.fx==='teacher'){G.waveEventFx='teacher';log('👨‍🏫 «Милость учителя»: бонус произношения +2 в этой волне.','good');}
  if(ev.fx==='insight')G.insightLeft=1;
  for(let i=0;i<count;i++)spawnEnemy(rnd(6),rnd(6));
  if(G.portalHp<=15)log('😡 Ярость Портала: новые враги +1 к атаке.','bad');
}
function startTurnEffects(p){
  const b=bans();
  const due=G.pendingDraws.filter(x=>x.p===p&&x.round<=G.round);
  if(due.length){G.pendingDraws=G.pendingDraws.filter(x=>!(x.p===p&&x.round<=G.round));due.forEach(()=>drawCardTo(p,1));log(`🕵️ Игрок ${p+1} получает отложенную карту («Подготовка»).`,'good');}
  if(b.startDiscard)forceDiscard(p,'🦥 «Оцепенение»');
}
function startRoundFrom(spawned){
  G.round++; G.killsThisRound=0;
  G.roundVengeance=false;G.roundLure=0;G.roundProvocation=false;G.roundAtkMod=0;G.cancelNextHeal=false;
  liveEnemies().forEach(e=>e.mutedRound=false);
  G.turnOrder=G.hands.map((_,i)=>i);
  if(G.reverseNext){G.turnOrder.reverse();G.reverseNext=false;log('🌀 «Хаос»: порядок ходов развёрнут на этот раунд!','gold');}
  G.turnPos=0; G.passed=new Set();
  setupCurrentTurn();
}
function setupCurrentTurn(){
  if(G.over)return;
  const p=G.turnOrder[G.turnPos];
  if(p==null){enemyPhase();return;}
  G.currentPlayer=p; G.actionsLeft=2; G.playedThisTurn=0; G.teshuBy=null;G.teshuPaid=false;
  startTurnEffects(p);
  log(`👉 Ход игрока ${p+1} (2 действия).`);
  renderAll();
}
function endCurrentTurn(){
  const p=G.currentPlayer;
  refill(p);
  if(G.nextBoostOwner===p)G.nextBoost=0;
  G.teshuBy=null;
  G.passed.add(p);
  G.turnPos++;
  const np=G.turnOrder[G.turnPos];
  if(np==null){renderAll();enemyPhase();}
  else setupCurrentTurn();
}
function passCurrent(){log(`✋ Игрок ${G.currentPlayer+1} пасует.`);endCurrentTurn();}
function executePhase(e){
  if(G.over||e.dead)return;
  if(e.ghost){e.ghost=false;log(`👻 «${e.name}» снова появляется.`);}
  if(e.shield>0){log(`🛡️ Щит «${e.name}» сгорает перед новым поворотом.`);e.shield=0;}
  if(e.stun){e.stun=false;log(`😵 «${e.name}» пропускает фазу (оглушён).`,'gold');return;}
  const ph=e.phasesList[e.phaseIdx];
  const atkBonus=e.buffPerm+e.weakWave+e.spawnAtkBonus+G.waveAtkMod+G.roundAtkMod+(G.discard.some(c=>c.id==='pranasyati')?1:0);
  log(`👹 «${e.name}» выполняет Фазу ${e.phaseIdx+1}: <b>${phaseText(ph)}</b>`);
  const k=ph[0];
  if(k==='atk'){
    let dmg=Math.max(0,ph[1]+atkBonus);
    if(e.confuseNext){e.confuseNext=false;
      if(Math.random()<0.35){const others=liveEnemies().filter(x=>x!==e);const t=others[rnd(others.length)];
        if(t){log(`🎲 «Дезориентация»: «${e.name}» бьёт своего!`,'gold');damageEnemy(t,dmg,{});return;}}
      log('🎲 «Дезориентация»: удар всё же по Базе!','bad');}
    for(let i=0;i<(ph[2]||1);i++){if(G.over||e.dead)break;damageBase(dmg,!!ph[3],e);}
  }
  else if(k==='idle')log('💤 Бездействие.');
  else if(k==='shield'){e.shield+=ph[1];log(`🛡️ «${e.name}» получает щит ${ph[1]} до следующего поворота.`,'gold');}
  else if(k==='flash')damageBase(ph[1],true,e);
  else if(k==='berserk'){damageBase(4,false,e);if(!e.dead){e.hp-=1;log(`😡 «${e.name}» теряет 1 HP от берсерка.`,'bad');if(e.hp<=0)killEnemy(e,null);}}
  else if(k==='buff'){e.buffPerm++;log(`⬆️ «${e.name}»: +1 к атаке навсегда (важн. ${atkBonus+1}).`,'bad');}
  else if(k==='grudge'){e.buffPerm++;log(`🫦 «${e.name}» злопамятна: +1 к атаке.`,'bad');}
  else if(k==='sac'){damageBase(2,true,e);if(!e.dead){e.hp-=1;if(e.hp<=0)killEnemy(e,null);}}
  else if(k==='spec'){
    const sub=ph[1];
    if(sub==='zealBan')log('🚫 В этом раунде «Рвение» не даёт щита (флавор: атака без +щита).');
    else if(sub==='discardRand'){const ps=G.hands.map((h,p)=>h.length?p:null).filter(x=>x!=null);if(ps.length)forceDiscard(ps[rnd(ps.length)],'🌫️ «Тень ошибки»');}
    else if(sub==='cancelHeal'){G.cancelNextHeal=true;log('🌫️ Первое лечение/бонус в раунде будет отменено.','bad');}
    else if(sub==='vanish'){e.ghost=true;log('👻 «Исчезновение»: не атакует и неуязвим до следующей фазы врагов.','gold');}
    else if(sub==='bottomDeck'){G.hands.forEach((h,p)=>{const c=randomHandCard(p);if(c){discardInst(p,c,true);G.deck.unshift(c);}});log('⬇️ Каждый игрок кладёт случайную карту вниз колоды.','bad');}
    else if(sub==='stick')log('📌 Прилипает к полю (стоит на месте, не мешает картам).');
    else if(sub==='stealTopDiscard'){const c=G.discard.pop();if(c){G.removed.push(c);log(`🦝 «Вредная привычка» крадёт из сброса: <b>${WORD_BY_ID[c.id].w}</b> (уходит из игры до конца партии).`,'bad');}}
    else if(sub==='stealHand'){const ps=G.hands.map((h,p)=>h.length?p:null).filter(x=>x!=null);if(ps.length){const p=ps[rnd(ps.length)];const c=randomHandCard(p);discardInst(p,c,true);log(`🥷 «Одержимость» крадёт <b>${WORD_BY_ID[c.id].w}</b> из руки игрока ${p+1}!`,'bad');}}
    else if(sub==='boredHeal')log('🥱 «Скука» поглядывает: никого не убили за раунд — подлечится.');
    else if(sub==='discardOr base'){const ps=G.hands.map((h,p)=>h.length?p:null).filter(x=>x!=null);
      if(ps.length){const p=ps[rnd(ps.length)];forceDiscard(p,'🌊 «Безысходность»');}else damageBase(2,true,e);}
    else if(sub==='confuseAtk'){const others=liveEnemies().filter(x=>x!==e);
      if(others.length&&Math.random()<0.4){const t=others[rnd(others.length)];log(`🎲 «Путаница» бьёт свою же команду: «${t.name}»!`,'gold');damageEnemy(t,2,{});}
      else damageBase(2,false,e);}
    else if(sub==='passCards'){const taken=G.hands.map((h,p)=>{const c=randomHandCard(p);if(c)discardInst(p,c,true);return c;});
      taken.forEach((c,i)=>{if(c)G.hands[(i+1)%G.hands.length].push(c);});log('🔄 «Смятение»: каждый передал случайную карту соседу слева.','bad');}
    else if(sub==='flare')log('🌪️ Вспышка уже была при появлении.');
    else if(sub==='spawnCopy')log('👥 Копия уже создана при появлении.');
    else if(sub==='limit1')log('🐌 Лимит уже действует как постоянное свойство.');
  }
}
function enemyPhase(){
  if(G.over)return;
  log('👹 <b>Фаза врагов:</b> каждый выполняет активную фазу, потом поворачивается.','bad');
  if(G.discard.some(c=>c.id==='pranasyati'))log('⚠ Проклятая «праṇаш́йати» в сбросе: всем врагам +1 к атаке!','bad');
  [...liveEnemies()].forEach(e=>{
    executePhase(e);
    if(!e.dead)e.phaseIdx=(e.phaseIdx+1)%4;
    if(G.over)return;
  });
  // Скука
  if(G.killsThisRound===0)liveEnemies().filter(e=>e.famId==='lazy'&&e.variantIdx===2).forEach(e=>{e.hp=Math.min(e.maxHp,e.hp+2);log(`🥱 «Скука» лечится на 2 HP (никого не убили за раунд).`,'bad');});
  if(liveEnemies().some(e=>e.famId==='shadows'))G.reverseNext=true;
  G.roundVengeance=false;G.roundLure=0;G.roundProvocation=false;G.roundAtkMod=0;G.cancelNextHeal=false;
  if(G.over)return;
  if(liveEnemies().length===0){
    log('🌊 Волна отбита! Следующая волна…','good');
    G.wave++; spawnWave();
    if(G.over)return;
  }
  startRoundFrom(false);
  renderAll();
}
function newGame(n){
  G={numPlayers:n,deck:WORDS.map(w=>({uid:UID++,id:w.id})),hands:Array.from({length:n},()=>[]),discard:[],removed:[],
    board:{},halfDone:new Set(),baseHp:20,shield:0,portalHp:45,wave:1,round:0,enemies:[],eventBag:[],
    logLines:[],over:null,silent:false,pendingLine:null,actionsLeft:2,playedThisTurn:0,currentPlayer:0,
    turnOrder:[],turnPos:0,passed:new Set(),roundVengeance:false,roundLure:0,roundProvocation:false,roundAtkMod:0,
    cancelNextHeal:false,nextBoost:0,nextBoostOwner:null,lastSpecial:null,teshuBy:null,teshuPaid:false,
    pendingDraws:[],killsThisRound:0,reverseNext:false,waveAtkMod:0,waveEventFx:null,insightLeft:0,steps:0};
  shuffle(G.deck);
  for(let p=0;p<n;p++)drawCardTo(p,3);
  log(`🕉️ Новая партия! Игроков: ${n}. База 20 HP, Портал 45 HP. Цель — три строки: 2.56, 2.62, 2.63.`,'gold');
  spawnWave();
  startRoundFrom(true);
  renderAll();
}
/* ================= UI RENDER ================= */
let UI={sel:null,mode:null};
function renderAll(){
  if(typeof document==='undefined'||!G||G.silent)return;
  $('#baseV').textContent=`${Math.max(0,G.baseHp)} HP · 🛡️ ${G.shield}`;
  $('#baseBar').style.width=`${Math.max(0,G.baseHp)/20*100}%`;
  $('#portalV').textContent=`${Math.max(0,G.portalHp)} HP`;
  $('#portalBar').style.width=`${Math.max(0,G.portalHp)/45*100}%`;
  $('#furyLbl').textContent=G.portalHp<=15&&G.portalHp>0?'😡 ЯРОСТЬ!':'';
  $('#waveV').textContent=G.wave;
  $('#deckV').textContent=`колода ${G.deck.length} · сброс ${G.discard.length}`;
  $('#eventMini').textContent=G.waveEvent?`${G.waveEvent.icon} ${G.waveEvent.name}`:'';
  $('#phaseChip').textContent=G.over?(G.over==='win'?'🏆 Победа!':'🌑 Поражение'):`Раунд ${G.round} · ход игрока ${G.currentPlayer+1} · действий: ${'●'.repeat(Math.max(0,G.actionsLeft))}${'○'.repeat(Math.max(0,2-G.actionsLeft))}`;
  const bb=$('#eventBanner');
  bb.innerHTML=G.waveEvent?`<div class="callout warn" style="padding:10px 14px;margin:6px 0">🌊 <b>Волна ${G.wave}:</b> ${G.waveEvent.icon} <b>${G.waveEvent.name}</b> — ${G.waveEvent.text}</div>`:'';
  const ib=$('#insightBtn'); if(ib)ib.style.display=G.insightLeft>0&&!G.over?'':'none';
  // enemies
  const er=$('#enemyRow');
  er.innerHTML=liveEnemies().length?liveEnemies().map(e=>{
    const fam=famOf(e);const ph=e.phasesList[e.phaseIdx];
    const dots=[0,1,2,3].map(i=>`<i class="${i===e.phaseIdx?'on':''}"></i>`).join('');
    return `<div class="eslot ${UI.mode==='enemy'?'targetable':''}" data-eid="${e.eid}" style="background:${fam.bg}">
      <div style="font-weight:1000;font-size:12px">${fam.icon} ${fam.name}</div>
      <div style="font-family:Georgia,serif;font-size:19px;line-height:1.15">${e.name}</div>
      <div style="font-weight:900">❤️ ${Math.max(0,e.hp)}/${e.maxHp}${e.shield?` · 🛡️ ${e.shield}`:''}${e.stun?' · 😵 оглушён':''}${e.ghost?' · 👻 исчез':''}${e.mutedRound?' · 🔇 свойство выкл.':''}</div>
      <div class="dots">${dots}</div>
      <div class="nextph">Фаза ${e.phaseIdx+1}: ${phaseText(ph)}</div>
      <div style="font-size:11.5px;font-weight:750;margin-top:6px;opacity:.92">${fam.variants[e.variantIdx].persist||''}</div>
    </div>`;}).join(''):'<div class="callout fix">🌊 Поле пусто — волна отбита!</div>';
  // board
  const validNow=UI.sel&&UI.mode==='board'?new Set(validCellsFor(UI.inst)):new Set();
  let bh='';
  LINES.forEach((L,li)=>{
    bh+=`<div class="boardLine"><b style="color:${L.color}">${L.title}</b> <span class="small">${L.lineBonus}</span><div class="cells" style="margin-top:5px">`;
    HALVES.filter(h=>h.line===li).forEach(h=>{
      bh+=`<span class="halfgroup" style="display:inline-flex;gap:5px;padding:4px">`;
      h.pos.forEach(pos=>{
        const key=`${li}:${pos}`,inst=G.board[key];
        bh+=`<div class="cell ${inst?'filled':''} ${validNow.has(key)?'targetable':''}" data-cell="${key}"><div class="cn">${L.ref} ${pos}/${LINE_SIZES[li]}</div>${inst?`<div class="cw">${WORD_BY_ID[inst.id].w}</div><div>${WORD_BY_ID[inst.id].icon}</div>`:'<div style="opacity:.5">· пусто ·</div>'}</div>`;
      });
      bh+=`</span>`;
    });
    bh+=`</div></div>`;
  });
  $('#boardBox').innerHTML=bh;
  // players
  const b=bans();
  $('#playersBox').innerHTML=G.hands.map((hand,p)=>{
    const active=p===G.currentPlayer&&!G.over;
    const cards=hand.map(inst=>{
      const w=WORD_BY_ID[inst.id];
      const sel=UI.sel&&UI.inst&&UI.inst.uid===inst.uid;
      return `<div class="hcard ${sel?'sel':''}" data-p="${p}" data-uid="${inst.uid}" style="background:${LINES[Array.isArray(w.line)?w.line[0]:w.line].light};${active?'':'opacity:.72'}">
        <div style="font-weight:1000;font-size:11px">${TYPE_META[w.type].label}${w.val?' '+w.val:''}</div>
        <div style="font-size:24px;text-align:center">${w.icon}</div>
        <div class="hw">${w.w}</div><div>${w.dev}</div><div><i>${w.ru}</i></div>
        <div style="font-size:11px"><b>${w.propName}</b> ${w.cursed?'⚠ проклята в сбросе!':''}</div></div>`;
    }).join('');
    return `<div class="playerbox ${active?'active':''}">
      <b style="font-size:17px">🧙 Игрок ${p+1}</b> ${active?'<span class="chip" style="background:#ffe3ec">👉 ваш ход · действий '+Math.max(0,G.actionsLeft)+'</span>':''}
      <span class="small">рука: ${hand.length}/${handMax()}${p===0&&b.delayPrep?' · Дхйайата задержан':''}</span>
      <div class="hand">${cards||'<span class="small">пусто — доберёт в конце хода</span>'}</div></div>`;
  }).join('');
  // action bar
  const ab=$('#actionBar');
  if(G.over){ab.innerHTML=`<button class="btn pink" onclick="document.querySelector('#newGameBtn').click()">🔄 Новая партия</button>`;}
  else if(UI.sel){
    const w=WORD_BY_ID[UI.inst.id];
    const noBoardCells=validCellsFor(UI.inst).length===0;
    ab.innerHTML=`<span class="chip">Выбрано: <b>${w.w}</b> — ${w.ru} · ${w.icon} ${w.mnemo}</span>
      <button class="btn small pink" data-act="board" ${b.forbidBoard||noBoardCells?'disabled':''}>📿 В строку${noBoardCells?' (ячейка занята)':''}</button>
      <button class="btn small" data-act="instant">⚡ Мгновенно</button>
      <button class="btn small ghost" data-act="redraw">🗑️ Сброс+взять${b.redrawCosts2?' (2 действия!)':''}</button>
      <button class="btn small ghost" data-act="cancel">✖ Отмена</button>
      <button class="btn small ghost" data-act="pass">✋ Пас</button>`;
  } else {
    ab.innerHTML=`<span class="chip">👆 Выберите карту активного игрока → действие справа.</span>
      <button class="btn small ghost" data-act="redraw1" ${b.forbidDiscard?'disabled':''}>🗑️ Сброс+взять (первая карта)</button>
      <button class="btn small ghost" data-act="pass">✋ Пас (${G.currentPlayer+1} игрок)</button>
      ${UI.mode?'<span class="chip" style="background:#ffe3ec">🎯 кликните цель (врага или ячейку)</span>':''}`;
  }
  const lb=$('#logBox'); if(lb){lb.innerHTML=G.logLines.join('<br>');lb.scrollTop=lb.scrollHeight;}
}
/* ================= BOT ================= */
function botGame(){
  let guard=0;
  while(!G.over&&guard++<8000){
    G.steps++;
    if(G.pendingLine!=null){applyLine(G.pendingLine);continue;}
    const p=G.currentPlayer;
    if(p==null){enemyPhase();continue;}
    if(G.actionsLeft<=0){endCurrentTurn();continue;}
    const hand=G.hands[p]; const b=bans();
    let acted=false;
    // 1) в строку
    if(!b.forbidBoard){
      for(const inst of [...hand]){
        const cells=validCellsFor(inst);
        if(cells.length){ // prefer completing
          let bestCell=cells[0],bestScore=-1;
          cells.forEach(c=>{const [l,pos]=c.split(':').map(Number);const h=HALVES.find(x=>x.line===l&&x.pos.includes(pos));
            let score=0; if(h)score=h.pos.filter(pp=>G.board[`${l}:${pp}`]).length;
            if(score>bestScore){bestScore=score;bestCell=c;}});
          if(doPlayToBoard(p,inst,bestCell,{})){acted=true;break;}
        }
      }
    }
    if(acted)continue;
    // 2) атака
    if(liveEnemies().length){
      const atkCards=hand.filter(c=>WORD_BY_ID[c.id].type==='atk').sort((a2,b2)=>WORD_BY_ID[b2.id].val-WORD_BY_ID[a2.id].val);
      if(atkCards.length&&!(b.limit1&&G.playedThisTurn>=1)){
        const t=weakestEnemy();
        if(doPlayInstant(p,atkCards[0],t?t.eid:null,{pron:true,force:true})){acted=true;}
      }
      if(acted)continue;
    }
    // 3) лечение
    if(G.baseHp<=9){
      const hc=hand.find(c=>WORD_BY_ID[c.id].type==='heal');
      if(hc&&doPlayInstant(p,hc,null,{pron:true,force:true})){acted=true;continue;}
    }
    // 4) защита
    if(G.shield<=2){
      const dc=hand.find(c=>WORD_BY_ID[c.id].type==='def');
      if(dc&&doPlayInstant(p,dc,null,{pron:true,force:true})){acted=true;continue;}
    }
    // 5) spec
    const sc=hand.find(c=>WORD_BY_ID[c.id].type==='spec');
    if(sc&&!(b.limit1&&G.playedThisTurn>=1)){
      const need=SPEC_NEEDS_TARGET.includes(sc.id);
      const t=need?strongestEnemy():null;
      if(sc.id==='buddhinasat'){const t2=liveEnemies().find(e=>e.hp<=3);if(t2&&doPlayInstant(p,sc,t2.eid,{pron:true,force:true})){acted=true;continue;}}
      else if(doPlayInstant(p,sc,t?t.eid:null,{pron:true,force:true})){acted=true;continue;}
    }
    // 6) redraw
    if(hand.length&&doDiscardRedraw(p,hand[0],{force:false})){continue;}
    // 7) pass
    endCurrentTurn();
  }
  if(!G.over){G.over='lose';log('⌛ Пат: партия затянулась без решения (редкий софт-лок фаз) — засчитано поражением автопилота.','bad');}
  return {win:G.over==='win',wave:G.wave,round:G.round,base:G.baseHp,portal:G.portalHp};
}
function runBot20(){
  const n=$('#numPlayers')?parseInt($('#numPlayers').value):2;
  const silentBackup=G?G.silent:false;
  let wins=0,waves=[],rounds=0;
  for(let i=0;i<20;i++){
    newGameSilent(n);
    const r=botGame();
    if(r.win){wins++;}else{waves.push(r.wave);}
    rounds+=r.round;
  }
  newGame(n); // показать свежую партию
  const span=$('#botStats');
  if(span)span.innerHTML=`🤖 Автопилот: <b>${wins}/20 побед (${wins*5}%)</b> при ${n} игрок(ах), средняя волна поражения ${waves.length?(waves.reduce((a,b)=>a+b,0)/waves.length).toFixed(1):'—'} · проверьте ещё раз — кубики честные!`;
  log(`🤖 Автопилот ×20: побед ${wins}/20.`,'gold');
}
function newGameSilent(n){
  const keepLog=G?G.logLines:[];
  newGame(n);
  G.silent=true; G.logLines=[];
}
/* ================= INIT ================= */
if(typeof document!=='undefined'){
  document.addEventListener('DOMContentLoaded',()=>{
    renderGalleries();
    const np=$('#numPlayers');
    $('#newGameBtn').addEventListener('click',()=>{UI={sel:null,mode:null};newGame(parseInt(np.value));});
    $('#endBtn').addEventListener('click',()=>{$('#endModal').classList.remove('open');UI={sel:null,mode:null};newGame(parseInt(np.value));});
    $('#chantBtn').addEventListener('click',()=>{if(G&&G.pendingLine!=null)applyLine(G.pendingLine);renderAll();});
    $('#botBtn').addEventListener('click',runBot20);
    document.querySelectorAll('[data-print]').forEach(btn=>btn.addEventListener('click',()=>{
      document.documentElement.dataset.printmode=btn.dataset.print;
      setTimeout(()=>window.print(),60);
    }));
    $('#insightBtn').addEventListener('click',()=>{
      if(!G||G.insightLeft<=0)return;
      const p=G.currentPlayer;
      if(G.hands[p].length<3){log('💡 «Прозрение»: нужно сбросить 3 карты.','bad');renderAll();return;}
      for(let i=0;i<3;i++){const c=G.hands[p][0];G.hands[p].shift();G.discard.push(c);}
      G.insightLeft=0;
      let foundIdx=-1;
      for(let i=G.deck.length-1;i>=0;i--){if(validCellsFor(G.deck[i]).length){foundIdx=i;break;}}
      if(foundIdx>=0){const c=G.deck.splice(foundIdx,1)[0];G.hands[p].push(c);log(`💡 «Прозрение»! Найдена карта <b>${WORD_BY_ID[c.id].w}</b>.`,'gold');}
      else log('💡 «Прозрение»: нужных карт в колоде не осталось — сброс впустую.','bad');
      renderAll();
    });
    document.addEventListener('click',ev=>{
      const ab=ev.target.closest('[data-act]');
      if(ab&&G&&!G.over){
        const act=ab.dataset.act; const p=G.currentPlayer;
        const pronEl=$('#pronToggle'); const pron=pronEl?pronEl.checked:true;
        if(act==='pass'){UI={sel:null,mode:null};passCurrent();}
        if(act==='cancel'){UI={sel:null,mode:null};renderAll();}
        if(act==='board'){UI.mode='board';renderAll();}
        if(act==='instant'){
          const w=WORD_BY_ID[UI.inst.id];
          if(w.type==='atk'||SPEC_NEEDS_TARGET.includes(w.id)){UI.mode='enemy';renderAll();}
          else{const ok=doPlayInstant(p,UI.inst,null,{pron});UI={sel:null,mode:null};if(ok&&G.actionsLeft<=0)endCurrentTurn();else renderAll();}
        }
        if(act==='redraw'){if(UI.inst)doDiscardRedraw(p,UI.inst);UI={sel:null,mode:null};if(G.actionsLeft<=0&&!G.over)endCurrentTurn();else renderAll();}
        if(act==='redraw1'){if(doDiscardRedraw(p,null)){} if(G.actionsLeft<=0&&!G.over)endCurrentTurn();else renderAll();}
        return;
      }
      const hc=ev.target.closest('.hcard');
      if(hc&&G&&!G.over){
        const p=+hc.dataset.p, uid=+hc.dataset.uid;
        if(p!==G.currentPlayer){log('👉 Карты выбирает только активный игрок ('+(G.currentPlayer+1)+').','gold');return;}
        const inst=G.hands[p].find(c=>c.uid===uid);
        if(inst){UI={sel:true,inst:inst,mode:null};renderAll();}
        return;
      }
      const cell=ev.target.closest('.cell[data-cell]');
      if(cell&&UI.mode==='board'&&UI.inst&&G&&!G.over){
        const ok=doPlayToBoard(G.currentPlayer,UI.inst,cell.dataset.cell,{});
        UI={sel:null,mode:null};
        if(ok&&G.actionsLeft<=0&&G.pendingLine==null)endCurrentTurn();else renderAll();
        return;
      }
      const es=ev.target.closest('.eslot');
      if(es&&UI.mode==='enemy'&&UI.inst&&G&&!G.over){
        const pronEl=$('#pronToggle'); const pron=pronEl?pronEl.checked:true;
        const ok=doPlayInstant(G.currentPlayer,UI.inst,+es.dataset.eid,{pron});
        UI={sel:null,mode:null};
        if(ok&&G.actionsLeft<=0&&G.pendingLine==null)endCurrentTurn();else renderAll();
        return;
      }
    });
    newGame(parseInt(np.value));
  });
}
/* headless export for balance tests */
if(typeof module!=='undefined'&&module.exports){module.exports={WORDS,FAMILIES,EVENTS,LINES,HALVES,newGame,botGame,getG:()=>G};}
