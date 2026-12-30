/* ===== ПОРТАЛ ЗЛОСТИ · Редакция 2.0 · Модуль 1 (БГ 2.56, 2.62, 2.63) =====
   Единый источник данных: галерея, печать и симулятор берут карты отсюда.
   ВАЖНО (аудит): уникальных карт слов 26, а не 27 — «кродхах̣» одна карта-хамелеон
   на две строки (2.56 поз.7 и 2.62 поз.8).                                                                 */
const LINES = [
  { ref:'2.56', title:'Строка 2.56', color:'#e75480', light:'#ffe3ec',
    verse:'duḥkheṣv anudvigna-manāḥ sukheṣu vigata-spṛhaḥ\nvītarāga-bhaya-krodhaḥ sthita-dhīr munir ucyate',
    ru:'«Того, кто невозмутим в страдании, не восторгается в счастье и свободен от привязанности, страха и гнева, называют мудрецом с устойчивым умом»',
    lineBonus:'Уничтожьте любого врага + Портал −15 HP' },
  { ref:'2.62', title:'Строка 2.62', color:'#1f8a9c', light:'#dff6f8',
    verse:'dhyāyato viṣayān puṁsaḥ saṅgas teṣūpajāyate\nsaṅgāt sañjāyate kāmaḥ kāmāt krodho ’bhijāyate',
    ru:'«Созерцая объекты чувств, человек привязывается к ним; из привязанности рождается вожделение, а из вожделения — гнев»',
    lineBonus:'Базе +6 HP и +4 щита + Портал −15 HP' },
  { ref:'2.63', title:'Строка 2.63', color:'#7c4dff', light:'#ece4ff',
    verse:'krodhād bhavati sammohaḥ sammohāt smṛti-vibhramaḥ\nsmṛti-bhraṁśād buddhi-nāśo buddhi-nāśāt praṇaśyati',
    ru:'«Из гнева — заблуждение; из заблуждения — расстройство памяти; из расстройства памяти — потеря разума; с потерей разума человек падает»',
    lineBonus:'Всем врагам −3 HP + Портал −15 HP' },
];
/* Полустроки: [verse, bonusText, effectKey] */
const HALVES = [
  {line:0,pos:[1,2],       text:'duḥkheṣu anudvigna-manāḥ',      bonus:'+3 щита, снять 1 негативный эффект', fx:'shieldCleanse'},
  {line:0,pos:[3,4],       text:'sukheṣu vigata-spṛhaḥ',        bonus:'Базе +2 HP, каждый игрок берёт 1 карту', fx:'healDraw'},
  {line:0,pos:[5,6,7],     text:'vītarāga-bhaya-krodhaḥ',       bonus:'3 урона любому врагу (или уничтожить врага Оков)*', fx:'dmg3'},
  {line:0,pos:[8,9,10],    text:'sthita-dhīḥ muniḥ ucyate',     bonus:'+5 щита, положивший игрок берёт 2 карты', fx:'shieldDrawSelf'},
  {line:1,pos:[1,2,3,4],   text:'dhyāyataḥ viṣayān puṁsaḥ saṅgaḥ', bonus:'Всем врагам −1 к атаке до конца фазы врагов', fx:'weakenAll'},
  {line:1,pos:[5,6,7,8],   text:'teṣu upajāyate kāmaḥ krodhaḥ', bonus:'2 урона всем врагам (мимо щитов врагов)', fx:'dmgAll2'},
  {line:2,pos:[1,2,3,4],   text:'krodhāt bhavati sammohaḥ sammoḥāt', bonus:'Выбранный враг пропускает следующую атаку', fx:'stunOne'},
  {line:2,pos:[5,6,7,8,9], text:'smṛti-vibhramaḥ … praṇaśyati', bonus:'Каждый: сбросить до 2 и взять +1 (в симуляторе: 4 урона одному врагу — проще)', fx:'dmg4'},
];
/* type: atk/def/heal/spec · val · propName/prop (коротко для карты) · mnemo — образ · icon — эмодзи-картинка */
const WORDS = [
 {id:'duhkhesu',w:'duḥkheṣu',dev:'दुःखेषु',ru:'в страданиях',line:0,pos:1,type:'def',val:2,propName:'Возмездие',prop:'Когда враг бьёт базу/щит, он получит 1 урон (1 раз за раунд).',icon:'👻🍶',mnemo:'«ДУХ» кашляет в кислый кефир — дуḥкхешу',half:0},
 {id:'anudvignamanah',w:'anudvigna-manāḥ',dev:'अनुद्विग्नमनाः',ru:'чей ум спокоен',line:0,pos:2,type:'def',val:4,propName:'Покров',prop:'Этот щит нельзя игнорировать в этом раунде.',icon:'🧘🏽‍♀️🌊',mnemo:'Аня НЕ двигается, как спокойное озеро',half:0},
 {id:'sukhesu',w:'sukheṣu',dev:'सुखेषु',ru:'в радостях · в счастье',line:0,pos:3,type:'heal',val:1,propName:'Очищение',prop:'Снимите один негативный эффект с любого игрока.',icon:'🌬️👂☀️',mnemo:'ФЕН сушит УШИ, а солнце — радость: «сухие уши»',half:1},
 {id:'vigatasprhah',w:'vigata-spṛhaḥ',dev:'विगतस्पृहः',ru:'без жажды · незаинтересованный',line:0,pos:4,type:'spec',val:0,propName:'Игнорирование',prop:'Отмените постоянное свойство одного врага до конца раунда.',icon:'🎈💨',mnemo:'Желание-шарик унесло ветром — вигата (убежала)',half:1},
 {id:'vitaraga',w:'vīta-rāga',dev:'वीतराग',ru:'свободный от привязанности',line:0,pos:5,type:'spec',val:0,propName:'Разрыв',prop:'Уничтожьте врага семейства «Оковы» при любом HP; иначе 3 урона.',icon:'🔇🎸',mnemo:'Витя выключил назойливую музыку-рагу',half:2},
 {id:'bhaya',w:'bhaya',dev:'भय',ru:'страх',line:0,pos:6,type:'spec',val:0,propName:'Ослабление 2',prop:'Врагу −2 к атаке до конца волны.',icon:'🐯🚪',mnemo:'Няня Бая закрывает дверь от тигра-страха',half:2},
 {id:'krodhah',w:'krodhaḥ',dev:'क्रोधः',ru:'гнев',line:[0,1],pos:[7,8],type:'atk',val:3,propName:'Рвение ♥',prop:'Атака 3 и +3 щита. Бонус произношения — только к одному из двух.',icon:'🦡💢',mnemo:'КРОТ злится и топает: «крот — да!»',half:2,chameleon:true},
 {id:'sthitadhih',w:'sthita-dhīḥ',dev:'स्थितधीः',ru:'чей ум устойчив',line:0,pos:8,type:'def',val:5,propName:'Непоколебимость',prop:'Щит не уменьшить эффектами врагов — только прямым уроном.',icon:'🌳🪵',mnemo:'Дерево СТОИТ, корни держат ум: стхита-дхи',half:3},
 {id:'munih',w:'muniḥ',dev:'मुनिः',ru:'мудрец',line:0,pos:9,type:'spec',val:0,propName:'Разведка',prop:'Посмотрите верх карты колоды и оставьте наверху или уберите вниз.',icon:'🐄🧘',mnemo:'Корова «Му» спокойно жуёт — муни',half:3},
 {id:'ucyate',w:'ucyate',dev:'उच्यते',ru:'называется · говорят',line:0,pos:10,type:'spec',val:0,propName:'Усиление',prop:'Следующая карта этого хода получит +1 к числу.',icon:'📣👩‍🏫',mnemo:'Учитель говорит: «УЧУ — я!»',half:3},
 {id:'dhyayatah',w:'dhyāyataḥ',dev:'ध्यायतः',ru:'созерцающего · размышляя',line:1,pos:1,type:'spec',val:0,propName:'Подготовка',prop:'В начале вашего следующего хода возьмите ещё 1 карту.',icon:'🕵️‍♂️🔍',mnemo:'ДЯДЯ думает, глядя на объекты: дхйайатах',half:4},
 {id:'visayan',w:'viṣayān',dev:'विषयान्',ru:'объекты чувств',line:1,pos:2,type:'def',val:1,propName:'Приманка',prop:'Одна атака «игнорирует щит» в этом раунде бьёт сначала по щиту.',icon:'🍒👀',mnemo:'ВИШНЯ на тарелке тянет чувства',half:4},
 {id:'pumsah',w:'puṁsaḥ',dev:'पुंसः',ru:'человека · личности',line:1,pos:3,type:'def',val:2,propName:'—',prop:'Просто крепкий щит.',icon:'🐆',mnemo:'ПУМА — человек сильный и внимательный',half:4},
 {id:'sangah',w:'saṅgaḥ',dev:'सङ्गः',ru:'привязанность',line:1,pos:4,type:'def',val:3,propName:'Провокация',prop:'В этом раунде все враги сначала бьют по щиту (даже «игнор»).',icon:'🧲🧲',mnemo:'Магниты СЛИПЛИСЬ — санга (привязанность)',half:4},
 {id:'teshu',w:'teṣu',dev:'तेषु',ru:'в них · к ним',line:1,pos:5,type:'spec',val:0,propName:'Связка',prop:'Если в этот ход сыграете ещё карту слова — возьмите 1 карту.',icon:'🫵✨',mnemo:'Пальцы показывают: «ТЕ — шу, в них!»',half:5},
 {id:'upajayate',w:'upajāyate',dev:'उपजायते',ru:'возникает · рождается',line:1,pos:6,type:'spec',val:0,propName:'Копия',prop:'Повторите особое свойство последней карты этого раунда.',icon:'🎷✨',mnemo:'Джаз УПАл из ниоткуда и возникает!',half:5},
 {id:'kamah',w:'kāmaḥ',dev:'कामः',ru:'вожделение · желание',line:1,pos:7,type:'atk',val:2,propName:'Искушение',prop:'Любой игрок может отменить атаку, сбросив 2 карты.',icon:'🎂😋',mnemo:'Катя хочет торт — кама (хочу!)',half:5},
 {id:'krodhat',w:'krodhāt',dev:'क्रोधात्',ru:'из гнева',line:2,pos:1,type:'atk',val:3,propName:'Рвение ♥',prop:'Атака 3 и +3 щита. Как «кродхах̣», но из гнева рождается…',icon:'🌋🦡',mnemo:'КРОТ в горячем АДУ гнева — кродхат',half:6},
 {id:'bhavati',w:'bhavati',dev:'भवति',ru:'возникает · становится',line:2,pos:2,type:'spec',val:0,propName:'Трансформация ♥',prop:'Джокер: в любую пустую ячейку любой строки. После строки уходит из игры.',icon:'☁️👵',mnemo:'Бабушка из ВАТЫ возникает: бха-вати',half:6,wild:true},
 {id:'sammohah',w:'sammohaḥ',dev:'सम्मोहः',ru:'полное заблуждение',line:2,pos:3,type:'spec',val:0,propName:'Дезориентация',prop:'Враг в следующую атаку бьёт случайную цель.',icon:'🌿😵‍💫',mnemo:'САМ забрёл в МОХ и заблудился',half:6},
 {id:'sammohāt',w:'sammoḥāt',dev:'सम्मोहात्',ru:'из заблуждения',line:2,pos:4,type:'spec',val:0,propName:'Дезориентация +',prop:'Враг пропускает атаку, а в следующую бьёт случайно.',icon:'🌲🧌',mnemo:'Из МОХА выходит тролль-заблуждение',half:6},
 {id:'smrtivibhramah',w:'smṛti-vibhramaḥ',dev:'स्मृतिविभ्रमः',ru:'расстройство памяти',line:2,pos:5,type:'spec',val:0,propName:'Амнезия',prop:'Игрок сбрасывает случайную карту и берёт 2.',icon:'📱💫',mnemo:'Телефон ВИБРИРУЕТ — память путается',half:7},
 {id:'smrtibhramsat',w:'smṛti-bhraṁśāt',dev:'स्मृतिभ्रंशात्',ru:'из расстройства памяти',line:2,pos:6,type:'atk',val:1,propName:'Помеха',prop:'Если враг ранен — его свойство молчит до конца раунда.',icon:'🪜😖',mnemo:'Память ШАТАЕТСЯ и падает с лестницы',half:7},
 {id:'buddhinashah',w:'buddhi-nāśaḥ',dev:'बुद्धिनाशः',ru:'потеря разума',line:2,pos:7,type:'atk',val:3,propName:'Цепная реакция',prop:'Если убивает врага — каждый игрок берёт по 1 карте.',icon:'🧠💨',mnemo:'Разум БУДДИ улетел: потерян!',half:7},
 {id:'buddhinasat',w:'buddhi-nāśāt',dev:'बुद्धिनाशात्',ru:'из-за потери разума',line:2,pos:8,type:'spec',val:0,propName:'Цепная реакция +',prop:'Уничтожьте врага с HP ≤ 3; все берут по 1 карте.',icon:'💥🧠',mnemo:'Из потерянного разума — БУМ по слабому врагу',half:7},
 {id:'pranasyati',w:'praṇaśyati',dev:'प्रणश्यति',ru:'падает · погибает',line:2,pos:9,type:'atk',val:2,propName:'Тень ⚠',prop:'Проклятая карта: пока она в сбросе, все враги +1 к атаке. Не держите в сбросе!',icon:'🌊⬇️',mnemo:'ПРАНА ныряет и ПАДАЕТ в воду',half:7,cursed:true},
];
const WORD_BY_ID = Object.fromEntries(WORDS.map(w=>[w.id,w]));
/* ===== ВРАГИ: 6 семейств × 6 вариантов. Фазы: [код, ...] =====
   atk,dmg,times,ignore | shield,n | flash,n | idle | berserk | buff | sac | grudge | spec,sub */
const FAMILIES = [
 {id:'sparks',name:'Искры Гнева',icon:'🔥',bg:'linear-gradient(150deg,#5a1206,#a32d08 55%,#e86a17)',accent:'#ffb03a',
  passive:'«Искры»: если этот враг ранил Базу (мимо щита), дополнительно снимите 1 щит, если он есть.',
  variants:[
   {name:'Раздражение',hp:1,ph:[['atk',1,1],['idle'],['atk',1,1],['flash',1]]},
   {name:'Вспыльчивость',hp:2,ph:[['atk',2,2],['idle'],['atk',2,1],['shield',1]]},
   {name:'Обида',hp:3,ph:[['atk',1,1],['shield',2],['atk',1,1],['grudge']]},
   {name:'Ярость',hp:4,ph:[['atk',3,1],['atk',3,1],['shield',2],['berserk']]},
   {name:'Нетерпение',hp:5,ph:[['atk',2,2],['idle'],['atk',2,1],['shield',2]]},
   {name:'Безумная фурия',hp:6,ph:[['atk',3,2],['buff'],['atk',3,1],['sac']]},
  ]},
 {id:'whispers',name:'Шёпоты Сомнения',icon:'🌫️',bg:'linear-gradient(150deg,#12283f,#1d4e79 60%,#2f7fc0)',accent:'#8fd0ff',
  passive:'Без постоянного свойства. Коварство — в фазах.',
  variants:[
   {name:'Лёгкая неуверенность',hp:1,ph:[['spec','zealBan'],['idle'],['atk',1,1],['idle']]},
   {name:'Тень ошибки',hp:2,ph:[['atk',1,1],['spec','discardRand'],['idle'],['atk',1,1]]},
   {name:'Страх неудачи',hp:3,ph:[['spec','cancelHeal'],['atk',1,1],['idle'],['spec','cancelHeal']]},
   {name:'Шёпот',hp:4,ph:[['atk',1,1,1],['idle'],['atk',1,1,1],['spec','vanish']]},
   {name:'Парализующая нерешительность',hp:5,ph:[['spec','limit1'],['idle'],['atk',1,1],['idle']],persist:'Пока жив: каждый игрок может сыграть не более 1 карты слова за ход.'},
   {name:'Утрата веры в себя',hp:6,ph:[['spec','bottomDeck'],['atk',2,1],['idle'],['atk',2,1]]},
  ]},
 {id:'fetters',name:'Оковы Привязанности',icon:'🔗',bg:'linear-gradient(150deg,#6b4a00,#b07d10 60%,#edbd3f)',accent:'#ffe9a3',dark:true,
  passive:'«Прилипание»: враг держится за место на поле. В симуляторе — запреты ниже.',
  variants:[
   {name:'Лёгкое увлечение',hp:1,ph:[['spec','stick'],['atk',1,1],['idle'],['idle']]},
   {name:'Памятная вещица',hp:2,ph:[['idle'],['atk',1,1],['idle'],['shield',2]],persist:'⚠ Редакция 2.0 (мягче): «сбросить и взять» стоит 2 действия, а не запрещено совсем.'},
   {name:'Зона комфорта',hp:3,ph:[['idle'],['atk',2,1],['idle'],['idle']],persist:'⚠ Редакция 2.0: добровольный сброс недоступен, пока враг жив (лечится атаками по нему).'},
   {name:'Вредная привычка',hp:4,ph:[['spec','stealTopDiscard'],['atk',1,1],['shield',1],['atk',1,1]]},
   {name:'Одержимость',hp:5,ph:[['spec','stealHand'],['atk',2,1],['idle'],['atk',2,1]]},
   {name:'Патологическая зависимость',hp:6,ph:[['idle'],['atk',2,1],['shield',3],['atk',2,1]],persist:'Пока жив: нельзя класть карты в строки. Убейте его атаками!'},
  ]},
 {id:'lazy',name:'Путы Лени',icon:'🦥',bg:'linear-gradient(150deg,#2c2c30,#585862 60%,#9a9aa5)',accent:'#e8e8f0',
  passive:'«Вялость»: карты со свойством «Рвение» (кродхах̣, кродхат) не ранят это семейство.',
  variants:[
   {name:'Прокрастинация',hp:1,ph:[['idle'],['idle'],['atk',1,1],['idle']],persist:'Пока жив: эффект «Подготовка» (дхйайатах̣) срабатывает на ход позже.'},
   {name:'Апатия',hp:2,ph:[['idle'],['idle'],['atk',1,1],['idle']],persist:'Пока жив: лечение Базы −1.'},
   {name:'Скука',hp:3,ph:[['spec','boredHeal'],['atk',2,1],['idle'],['shield',2]],persist:'Если за раунд никого не убили — Скука лечится на 2 HP.'},
   {name:'Бездействие',hp:4,ph:[['idle'],['atk',3,1],['idle'],['idle']],persist:'Чтобы сыграть атаку, сначала сбросьте другую карту.'},
   {name:'Уныние',hp:5,ph:[['idle'],['atk',2,1],['idle'],['shield',2]],persist:'Пока жив: рука игрока — 2 карты вместо 3.'},
   {name:'Оцепенение',hp:6,ph:[['idle'],['atk',3,1],['idle'],['atk',3,1]],persist:'В начале хода игрока: сбросьте случайную карту или пропустите ход (в симуляторе — автосброс).'},
  ]},
 {id:'sorrow',name:'Волны Печали',icon:'🌊',bg:'linear-gradient(150deg,#063a4a,#0e7490 60%,#22b8cf)',accent:'#a5f3fc',
  passive:'«Печаль»: когда враг этого семейства умирает, все игроки сбрасывают по 1 карте (Лёгкая грусть — наоборот: убийца берёт 1).',
  variants:[
   {name:'Лёгкая грусть',hp:1,ph:[['atk',1,1],['idle'],['idle'],['idle']],persist:'При смерти: убивший её игрок берёт 1 карту.'},
   {name:'Тоска',hp:2,ph:[['atk',2,1],['idle'],['atk',2,1],['idle']]},
   {name:'Отчаяние',hp:3,ph:[['atk',2,1,1],['idle'],['atk',2,1],['shield',1]]},
   {name:'Скорбь',hp:4,ph:[['idle'],['atk',3,1],['idle'],['atk',3,1]],persist:'Пока жива: лечение Базы запрещено.'},
   {name:'Плач',hp:5,ph:[['idle'],['atk',2,1],['idle'],['atk',2,1]],persist:'Пока жив: все атаки карт слов −1.'},
   {name:'Безысходность',hp:6,ph:[['spec','discardOr base'],['atk',3,1],['idle'],['atk',3,1]]},
  ]},
 {id:'shadows',name:'Тени Замешательства',icon:'🌀',bg:'linear-gradient(150deg,#2a1650,#5b21b6 60%,#9333ea)',accent:'#d8b4fe',
  passive:'«Хаос»: порядок ходов в следующем раунде разворачивается.',
  variants:[
   {name:'Лёгкое сомнение',hp:1,ph:[['idle'],['atk',1,1],['idle'],['idle']],persist:'Пока живо: бонуса за верное произношение нет.'},
   {name:'Путаница',hp:2,ph:[['spec','confuseAtk'],['idle'],['atk',2,1],['idle']]},
   {name:'Иллюзорность',hp:3,ph:[['idle'],['atk',1,1],['idle'],['shield',2]],persist:'Не занимает лимит поля: в волну может прийти лишний такой враг.'},
   {name:'Двойственность',hp:4,ph:[['spec','spawnCopy'],['atk',2,1],['idle'],['atk',2,1]],persist:'При появлении создаёт копию: HP 1, фазы ⚔1 · 💤 · ⚔1 · 💤.'},
   {name:'Смятение',hp:5,ph:[['spec','passCards'],['atk',3,1],['idle'],['atk',3,1]]},
   {name:'Волна головокружения',hp:6,ph:[['spec','flare'],['atk',3,1],['idle'],['shield',3]],persist:'При появлении: все враги немедленно выполняют свои фазы!'},
  ]},
];
const FAMILY_BY_ID = Object.fromEntries(FAMILIES.map(f=>[f.id,f]));
const EVENTS = [
 {id:'divine',name:'Божественное вмешательство',icon:'✨🕉️',text:'База +2 щита. Каждый игрок берёт 2 карты.',fx:'divine'},
 {id:'teacher',name:'Милость учителя',icon:'👨‍🏫🌸',text:'Бонус за верное произношение в этой волне: +2 вместо +1.',fx:'teacher'},
 {id:'echo',name:'Эхо прошлых ошибок',icon:'🔁📚',text:'Каждый игрок сбрасывает 1 карту, затем берёт 2.',fx:'echo'},
 {id:'storm',name:'Пыльная буря',icon:'🌪️🏜️',text:'Все враги этой волны атакуют на 1 меньше (минимум 0).',fx:'storm'},
 {id:'doubts',name:'Нашествие сомнений',icon:'🌑👥',text:'В эту волну приходит +1 дополнительный враг.',fx:'doubts'},
 {id:'insight',name:'Внезапное прозрение',icon:'💡🔍',text:'1 раз за волну: сбросить 3 карты и найти в колоде любое нужное слово.',fx:'insight'},
];
function phaseText(ph){
  if(!ph) return '—';
  const [k,a,b,c]=ph;
  if(k==='atk') return `⚔️ Атака ${a}${b&&b>1?' × '+b+' раза':''}${c?' · мимо щита':''}`;
  if(k==='idle') return '💤 Бездействие';
  if(k==='shield') return `🛡️ Щит ${a}`;
  if(k==='flash') return `💥 Вспышка: базе −${a} мимо щита`;
  if(k==='berserk') return '😡 Берсерк: атака 4, враг −1 HP';
  if(k==='buff') return '⬆️ Усиление: +1 к атаке навсегда';
  if(k==='grudge') return '🫦 Злопамятность: +1 к атаке до конца волны';
  if(k==='sac') return '🩸 Жертва: базе −2, врагу −1 HP';
  if(k==='spec'){
    const m={zealBan:'🚫 «Рвение» запрещено в этом раунде',discardRand:'🃏 Случайный игрок сбрасывает карту',
    cancelHeal:'🚫 Отмена первого лечения/бонуса в раунде',vanish:'👻 Исчезновение: не бьёт и неуязвим до следующей фазы',
    limit1:'🐌 Лимит: не более 1 карты за ход',bottomDeck:'⬇️ Каждый кладёт карту вниз колоды',
    stick:'📌 Прилипает к полю (флавор)',stealTopDiscard:'🦝 Крадёт верхнюю карту сброса',
    stealHand:'🥷 Крадёт случайную карту из руки',boredHeal:'🥱 «Скука» (лечится, если за раунд нет убийств)',
    discardOr:'🃏 Сбросить карту — или базе −2 мимо щита','discardOr base':'🃏 Сбросить карту — или базе −2 мимо щита',
    confuseAtk:'🎲 Атакует случайную цель',spawnCopy:'👥 Создаёт копию при появлении!',passCards:'🔄 Все передают карту соседу слева',
    flare:'🌪️ При появлении: все враги атакуют сейчас!'};
    return m[a]||('✦ '+a);
  }
  return String(k);
}
