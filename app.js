
const APP=window.APP||'waqfa';
(()=>{
const KEY=APP==='zad'?'zad.v1':'waqfa.v1',LWK=APP==='zad'?'zad.lw':'waqfa.lw',TBL=APP==='zad'?'zad_data':'user_data',STBL=APP==='zad'?'zad_snapshots':'snapshots';
/* ================= icons ================= */
const P={search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',padd:'<path d="M12 5v14M5 12h14"/>',chev:'<path d="M9 6l6 6-6 6"/>',salah:'<path d="M4 20h16M6 20v-8a6 6 0 0 1 12 0v8M12 6V3"/>',dhikr:'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 0 0 16M8 12h8"/>',fardi:'<path d="M4 5h16v11H9l-5 4z"/>',
 jamaai:'<circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M15.5 14.2c2.9.3 5.5 2.6 5.5 5.8"/>',adab:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
 nafs:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
 gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
 back:'<path d="M9 6l6 6-6 6"/>',fwd:'<path d="M15 6l-6 6 6 6"/>',up:'<path d="M6 15l6-6 6 6"/>',down:'<path d="M6 9l6 6 6-6"/>',map:'<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',cam:'<path d="M3.5 8.5A1.5 1.5 0 0 1 5 7h2.2l1.6-2.2h6.4L16.8 7H19a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 19 19H5a1.5 1.5 0 0 1-1.5-1.5z"/><circle cx="12" cy="12.8" r="3.4"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',tag:'<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.5"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',book:'<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5zM12 6.5v13"/>',trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',plus:'<path d="M12 5v14M5 12h14"/>',spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',stop:'<rect x="7" y="7" width="10" height="10" rx="2.5" fill="currentColor" stroke="none"/>'};
const ico=(n,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||''}</svg>`;
/* ================= question bank (from the original app, kept word for word) ================= */
const HEART=['كان غائبًا غالبًا','حاضرًا أحيانًا','حاضرًا غالبًا'];
const Q={
 heart:{id:'heart',label:'حضور القلب',type:'one',opts:HEART},
 khushu:{id:'khushu',label:'الخشوع في الركوع والسجود',type:'one',opts:['شغلني غيره','حاولت','وجدته']},
 understand:{id:'understand',label:'فهم ما أقرأ وأسمع',type:'one',opts:['لم أنتبه','فهمت بعضه','تدبّرت']},
 calm:{id:'calm',label:'الطمأنينة',type:'one',opts:['استعجلت','متوسطة','اطمأننت']},
 qdua:{id:'qdua',label:'الدعاء',type:'one',opts:['دعوت سريعًا','دعوت بحضور','دعوت بتضرّع']},
 meaning:{id:'meaning',label:'الحضور مع المعنى',type:'one',opts:['باللسان فقط','أحيانًا','غالبًا']},
 pace:{id:'pace',label:'التأنّي',type:'one',opts:['بسرعة','متوسط','بتأنٍّ']},
 tadabbur:{id:'tadabbur',label:'التدبّر',type:'one',opts:['قراءة فقط','وقفت عند بعض الآيات','تدبّرت']},
 tajweed:{id:'tajweed',label:'التجويد',type:'one',opts:['لم أنتبه له','انتبهت أحيانًا','اعتنيت به']},
 intent:{id:'intent',label:'تذكّر النية قبل الكلام',type:'one',opts:['نسيت','أحيانًا','غالبًا']},
 gentle:{id:'gentle',label:'الرفق واللين',type:'one',opts:['احتجت أكثر','متوسط','كان حاضرًا']},
 listen:{id:'listen',label:'حسن الاستماع',type:'one',opts:['تكلمت أكثر','متوازن','استمعت جيدًا']},
 focus:{id:'focus',label:'التركيز',type:'one',opts:['تشتّت','متوسط','ركّزت']},
 fahm:{id:'fahm',label:'الفهم',type:'one',opts:['قليل','بعضه','واضح']},
 sintent:{id:'sintent',label:'تذكّر النية لله',type:'one',opts:['نسيت','أحيانًا','تذكّرتها']},
 hide:{id:'hide',label:'إخفاء العمل',type:'one',opts:['حكيته لغيري','لم أقصد شيئًا','أخفيته']},
 joy:{id:'joy',label:'طيب النفس وأنا بخدم',type:'one',opts:['تثاقلت','عادي','بفرح']},
 yaqeen:{id:'yaqeen',label:'اليقين بالإجابة',type:'one',opts:['ضعيف','متوسط','موقن']},
 tadarru:{id:'tadarru',label:'التضرّع',type:'one',opts:['دعوت سريعًا','دعوت بحضور','دعوت بتضرّع']},
 jintent:{id:'jintent',label:'تذكّر النية',type:'one',opts:['نسيت','أحيانًا','غالبًا']},
 jadab:{id:'jadab',label:'الالتزام بالآداب',type:'one',opts:['قصّرت','إلى حدٍّ ما','التزمت']},
 distract:{id:'distract',label:'إيه اللي شغلني؟',type:'many',opts:['الشغل','الأكل','الناس','همّ أو قلق','تعب ونوم','الموبايل']}
};
const KBF=[{id:'hadith',label:'حديث اليوم',type:'text',kb:'حديث',ph:'نص الحديث، ومين رواه'},{id:'ayah',label:'آية اليوم',type:'text',kb:'آية',ph:'الآية، والسورة، وفهمت منها إيه'},{id:'qissa',label:'قصة اليوم',type:'text',kb:'قصة',ph:'القصة باختصار، ومن أي كتاب'}];
const kbArr=v=>Array.isArray(v)?v:(v&&String(v).trim()?[{id:'0',t:String(v)}]:[]);
const hasText=v=>kbArr(v).some(o=>(o.t||'').trim());
const CLOSE=[{id:'quality',label:'أديته زي ما نويت؟',type:'one',opts:['لا','إلى حدٍّ ما','نعم']},{id:'note',label:'إيه اللي ساعدني أو شتّتني؟',type:'text'},{id:'next',label:'خطوة أجرّبها المرة الجاية',type:'text'}];
const cp=o=>JSON.parse(JSON.stringify(o));
const H=(...ids)=>ids.map(i=>cp(Q[i]));
const PERF3=(a,b,c)=>({id:'perf',label:'الأداء',type:'one',opts:[a,b,c]});
const prayer=(id,name,slot,sunnah)=>({id,name,cat:'salah',slot,
 perf:[{id:'perf',label:'الوقت',type:'one',opts:['في وقتها','قضاء']},
  {id:'place',label:'صليت فين؟',type:'one',opts:['في المسجد','جماعة في البيت','منفرد'],mode:'m',when:[{f:'perf',in:['في وقتها','قضاء']}]},
  {id:'idrak',label:'الإدراك',type:'one',opts:['تكبيرة الإحرام','أدركت الركعة الأولى','مسبوق','بعد انتهاء الجماعة'],when:[{f:'perf',in:['في وقتها']},{f:'place',in:['في المسجد','جماعة في البيت'],orMode:'k'}]},
  {id:'row',label:'الصف',type:'one',opts:['الصف الأول','الصفوف الأولى','متأخر'],when:[{f:'perf',in:['في وقتها']},{f:'place',in:['في المسجد'],orMode:'k'}]},
  {id:'early',label:'التبكير',type:'one',opts:['قبل الأذان أو معه','مع الإقامة','بعد الإقامة'],when:[{f:'perf',in:['في وقتها']},{f:'place',in:['في المسجد'],orMode:'k'}]},
  ...(sunnah?[{id:'sunnah',label:'السنن الرواتب',type:'many',opts:sunnah}]:[])],
 heart:H('heart','khushu','understand','distract'),st:{f:'perf',map:{'في وقتها':'done','قضاء':'part','فاتتني':'miss'}}});
const CATS=[['salah','الصلاة'],['dhikr','الذكر والدعاء والصيام'],['fardi','الدعوة والتعليم'],['jamaai','الأعمال الجماعية'],['adab','الآداب وأصول العمل'],['nafs','النفس والمعاملات']];
const ONEOFF=['اتعمل','ما اتعملش'];

const ADAB=[
 ['adab1','نخرج في سبيل الله بأربعة',['النفس','المال','الوقت الحلال','الافتقار إلى الله'],['قصّرت','إلى حدٍّ ما','حاضر بقوة']],
 ['adab2','نلتزم بأربعة',['طاعة خادم الجماعة','العمل الجماعي','آداب المساجد','الصبر والتحمل'],['قصّرت','التزمت غالبًا','التزمت تمامًا']],
 ['adab3','نقيم بالمسجد أربعة أعمال',['الدعوة إلى الله','التعليم والتعلم','العبادات والذكر','خدمة المسلمين'],['قصّرت','إلى حدٍّ ما','أقمته']],
 ['adab4','نقلل من أربعة',['الطعام','المنام','الكلام في غير ذكر الله','وقت قضاء الحاجة'],['زوّدت','معتدل','قلّلت']],
 ['adab5','نمتنع عن أربعة',['الإسراف','الإشراف','استعمال حاجة الغير بدون إذنه','السؤال لغير الله'],['أكتر من مرة','مرة','ولا مرة']],
 ['adab6','لا نتكلم في أربعة',['السياسة','الخلافات الفقهية','أمراض الأمة','الأفكار الأخرى'],['أكتر من مرة','مرة','ولا مرة']]];
const DEFAULT_DEEDS=[
 prayer('fajr','الفجر','fajr',['سنة الفجر']),{...prayer('dhuhr','الظهر','dhuhr',['القبلية','البعدية']),notDays:[5]},
 {id:'jumuah',name:'صلاة الجمعة',cat:'salah',slot:'dhuhr',days:[5],
  perf:[{id:'perf',label:'الصلاة',type:'one',opts:['صليتها','فاتتني']},
   {id:'early',label:'التبكير',type:'one',opts:['بدري قبل الأذان الأول','قبل دخول الخطيب','بعد دخول الخطيب'],when:[{f:'perf',in:['صليتها']}]},
   {id:'prep',label:'التجهّز للجمعة',type:'many',opts:['الغسل','السواك','الطيب','أحسن الثياب','المشي للمسجد'],when:[{f:'perf',in:['صليتها']}]},
   {id:'row',label:'الصف',type:'one',opts:['الصف الأول','الصفوف الأولى','متأخر'],when:[{f:'perf',in:['صليتها']}]},
   {id:'listen',label:'الإنصات للخطبة',type:'one',opts:['انشغلت','أحيانًا','أنصتّ'],when:[{f:'perf',in:['صليتها']}]},
   {id:'sunnah',label:'السنة البعدية',type:'many',opts:['البعدية']}],
  heart:[...H('heart','khushu'),{id:'khutba',label:'أهم حاجة طلعت بيها من الخطبة',type:'text'},cp(Q.distract)],st:{f:'perf',map:{'صليتها':'done','فاتتني':'miss'}}},prayer('asr','العصر','asr'),prayer('maghrib','المغرب','maghrib',['البعدية']),prayer('isha','العشاء','isha',['البعدية']),
 {id:'qiyam',name:'قيام الليل والوتر',cat:'salah',slot:'night',perf:[{id:'n',label:'الركعات',type:'num',unit:'ركعة',goal:11},{id:'parts',label:'فيه إيه',type:'many',opts:['صلاة','قرآن','دعاء','استغفار']}],heart:H('heart','qdua'),st:{num:'n'}},
 {id:'duha',name:'صلاة الضحى',cat:'salah',slot:'duha',perf:[{id:'n',label:'الركعات',type:'num',unit:'ركعة',goal:8}],heart:H('heart','calm'),st:{num:'n'}},
 {id:'kahf',name:'سورة الكهف',cat:'dhikr',slot:'duha',days:[5],perf:[PERF3('قريتها كاملة','بعضها','ما قريتهاش')],heart:H('tadabbur','tajweed'),st:{f:'perf',map:{'قريتها كاملة':'done','بعضها':'part','ما قريتهاش':'miss'}}},
 ...[['sawm2','صيام الاثنين والخميس',{days:[1,4]}],['bayd','صيام الأيام البيض',{hij:[13,14,15]}]].map(([id,name,x])=>({id,name,cat:'dhikr',slot:'maghrib',fast:true,...x,perf:[{id:'perf',label:'الصيام',type:'one',opts:['صمت','لم أصم']}],heart:[],st:{f:'perf',map:{'صمت':'done','لم أصم':'miss'}}})),
 {id:'salawat',name:'الإكثار من الصلاة على النبي ﷺ',cat:'dhikr',slot:'any',days:[5],perf:[{id:'n',label:'العدد',type:'num',unit:'مرة',goal:300,step:10}],heart:H('meaning','pace'),st:{num:'n'}},
 {id:'ijaba',name:'ساعة الإجابة',cat:'dhikr',slot:'asr',days:[5],perf:[{id:'perf',label:'آخر ساعة بعد العصر',type:'one',opts:['دعوت فيها','دعوت شوية','ما لحقتهاش']},{id:'n',label:'المدة',type:'num',unit:'دقيقة',goal:30,step:5},{id:'whom',label:'دعيت لمين',type:'many',opts:['نفسي','أهلي','الأمة','اللي قابلتهم','الأحباب اللي شكّلناهم']}],heart:H('heart','yaqeen','tadarru'),st:{f:'perf',map:{'دعوت فيها':'done','دعوت شوية':'part','ما لحقتهاش':'miss'}}},
 {id:'am',name:'أذكار الصباح',cat:'dhikr',slot:'fajr',perf:[PERF3('كاملة','بعضها','ما قلتهاش'),{id:'time',label:'الوقت',type:'one',opts:['في وقتها','متأخر']}],heart:H('meaning','pace'),st:{f:'perf',map:{'كاملة':'done','بعضها':'part','ما قلتهاش':'miss'}}},
 {id:'pm',name:'أذكار المساء',cat:'dhikr',slot:'asr',perf:[PERF3('كاملة','بعضها','ما قلتهاش'),{id:'time',label:'الوقت',type:'one',opts:['في وقتها','متأخر']}],heart:H('meaning','pace'),st:{f:'perf',map:{'كاملة':'done','بعضها':'part','ما قلتهاش':'miss'}}},
 {id:'quran',name:'ورد القرآن',cat:'dhikr',slot:'any',perf:[{id:'n',label:'التلاوة',type:'num',unit:'صفحة',goal:20},{id:'hifz',label:'الحفظ',type:'num',unit:'آية',goal:5},{id:'ayah',label:'التدبّر: آية وقفت عندها، وفهمت منها إيه',type:'text'}],heart:H('tadabbur','tajweed'),st:{num:'n'}},
 {id:'adhkar',name:'الأذكار المطلقة',cat:'dhikr',slot:'any',perf:[{id:'c',label:'العدد',type:'counts',items:[{n:'الاستغفار',goal:100},{n:'الصلاة على النبي ﷺ',goal:100},{n:'لا إله إلا الله',goal:100},{n:'سبحان الله وبحمده',goal:100}]}],heart:H('meaning','pace'),st:{counts:'c'}},
 {id:'muqayyad',name:'الأذكار المقيدة',cat:'dhikr',slot:'any',perf:[{id:'parts',label:'قلت إيه منها',type:'many',opts:['بعد الصلوات','النوم','دخول وخروج المسجد','الطعام','الخروج من البيت']}],heart:H('meaning'),st:{many:'parts',goal:4}},
 {id:'dua',name:'الدعاء',cat:'dhikr',slot:'any',link:'duas',perf:[{id:'n',label:'المدة',type:'num',unit:'دقيقة',goal:15,step:5},{id:'when',label:'إمتى',type:'many',opts:['آخر الليل','بين الأذان والإقامة','في السجود','بعد الصلوات','قبل المغرب']},{id:'whom',label:'دعيت لمين',type:'many',opts:['نفسي','أهلي','الأمة','اللي قابلتهم','الأحباب اللي شكّلناهم']}],heart:H('heart','yaqeen','tadarru'),st:{num:'n'}},
 {id:'dawah',name:'الدعوة الانفرادية',cat:'fardi',slot:'any',perf:[{id:'n',label:'كلمت كام واحد',type:'num',unit:'شخص',goal:25},{id:'res',label:'النتيجة',type:'many',opts:['اتكلمنا','وعد ييجي المسجد','جه المسجد','اتشكّل']}],heart:H('intent','gentle','listen'),st:{num:'n'}},
 {id:'taleem',name:'التعليم الانفرادي',cat:'fardi',slot:'dhuhr',perf:[{id:'n',label:'المدة',type:'num',unit:'دقيقة',goal:90,step:10},{id:'book',label:'في إيه',type:'many',opts:['رياض الصالحين','حياة الصحابة','منتخب الأحاديث','فضائل الأعمال','القرآن والتفسير']},{id:'topic',label:'الموضوع',type:'text'},...KBF.map(cp)],link:'kb',heart:H('focus','fahm'),st:{num:'n',orText:['hadith','ayah','qissa']}},
 {id:'shura_d',name:'المشورة اليومية',cat:'jamaai',slot:'fajr',link:'shura',perf:[PERF3('حضرت','اتأخرت','غبت'),{id:'role',label:'مشاركتي',type:'one',opts:['كنت مستمع بس','شاركت برأي','بادرت']}],heart:H('jintent','jadab'),st:{f:'perf',map:{'حضرت':'done','اتأخرت':'part','غبت':'miss'}}},
 {id:'halaqa',name:'حلقة التعليم في المسجد',cat:'jamaai',slot:'duha',perf:[PERF3('حضرتها كلها','جزء منها','غبت')],heart:H('focus','fahm'),st:{f:'perf',map:{'حضرتها كلها':'done','جزء منها':'part','غبت':'miss'}}},
 {id:'halaqa_b',name:'التعليم في البيت',cat:'jamaai',slot:'isha',modes:['m'],perf:[{id:'perf',label:'الأداء',type:'one',opts:ONEOFF}],heart:H('focus'),st:{f:'perf',map:{'اتعمل':'done','ما اتعملش':'miss'}}},
 {id:'ziyarat',name:'الزيارات',cat:'jamaai',slot:'asr',modes:['k'],perf:[{id:'n',label:'زرنا كام واحد',type:'num',unit:'زيارة',goal:2}],heart:H('intent','gentle','listen'),st:{num:'n'}},
 {id:'jawla',name:'الجولة',cat:'jamaai',slot:'maghrib',modes:['k'],perf:[{id:'perf',label:'الأداء',type:'one',opts:['طلعت','ما طلعتش']},{id:'n',label:'كلمنا كام واحد',type:'num',unit:'شخص',goal:10}],heart:H('intent','gentle','jadab'),st:{f:'perf',map:{'طلعت':'done','ما طلعتش':'miss'}}},
 {id:'waqt',name:'الوقت اليومي والزيارات',cat:'jamaai',slot:'asr',modes:['m'],perf:[{id:'n',label:'المدة',type:'num',unit:'دقيقة',goal:150,step:15}],heart:H('intent','gentle'),st:{num:'n'}},
 {id:'khidma',name:'خدمة المسلمين',cat:'jamaai',slot:'any',perf:[{id:'whom',label:'خدمت مين النهارده؟',type:'many',opts:['أهلي','الإخوان','حد في الشارع','المسجد','غير ذلك']},{id:'what',label:'خدمته في إيه؟',type:'text'}],heart:H('sintent','hide','joy'),st:{many:'whom',goal:1}},
 ...[['jawla_m','الجولة المقامية','week'],['jawla_t','الجولة الانتقالية','week'],['shura_w','المشورة الأسبوعية','week'],['shura_a','مشورة المنطقة','week'],['juhd_b','جهد البيت','week'],['khuruj3','الخروج الشهري (٣ أيام)','month']]
   .map(([id,name,period])=>({id,name,cat:'jamaai',slot:'any',modes:['m'],period,perf:[{id:'perf',label:'الأداء',type:'one',opts:ONEOFF}],heart:H('jintent'),st:{f:'perf',map:{'اتعمل':'done','ما اتعملش':'miss'}}})),
 ...ADAB.map(([id,name,items,opts])=>({id,name,cat:'adab',slot:'review',noClose:true,perf:items.map((n,i)=>({id:'p'+i,label:n,type:'one',opts:opts.slice(),cmt:true})),heart:[],st:{avg:true}})),
 {id:'tazkiya',name:'تزكية النفس',cat:'nafs',slot:'review',noClose:true,perf:[{id:'overall',label:'سلامتي من العيوب النهارده',type:'one',opts:['سلمت غالبًا','جاهدت','غلبتني']},{id:'f',label:'وقعت في إيه؟ وكام مرة',type:'faults'},{id:'text',label:'الموقف، وإزاي أصلحه بكرة',type:'text'}],heart:[],st:{f:'overall',map:{'سلمت غالبًا':'done','جاهدت':'part','غلبتني':'miss'}}},
 {id:'muamala',name:'التعامل مع الأهل والعمل',nameK:'التعامل مع الإخوان في الجماعة',cat:'nafs',slot:'review',noClose:true,perf:[{id:'perf',label:'حسن التعامل',type:'one',opts:['أحسنت','متوسط','قصّرت']},{id:'who',label:'مع مين بالذات',type:'many',opts:['الإخوان','الأهل','الشغل','الناس']},{id:'text',label:'ملاحظة',type:'text'}],heart:[],st:{f:'perf',map:{'أحسنت':'done','متوسط':'part','قصّرت':'miss'}}},
 {id:'waqt_e',name:'الوقت والطاقة',cat:'nafs',slot:'review',noClose:true,perf:[{id:'perf',label:'استغلال الوقت',type:'one',opts:['استغليته','متوسط','ضاع كتير']},{id:'focus',label:'التركيز',type:'one',opts:['ركّزت','متوسط','تشتّت']},{id:'drain',label:'إيه اللي استنزفني؟',type:'many',opts:['الموبايل','الكلام الزائد','النوم الزائد','السرحان','الأكل الكتير']},{id:'text',label:'أكثر حاجة ضيّعت وقتي أو شتّتتني',type:'text'}],heart:[],st:{f:'perf',map:{'استغليته':'done','متوسط':'part','ضاع كتير':'miss'}}}
];
const SLOTS=[['night','آخر الليل'],['fajr','الفجر'],['duha','الضحى'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء'],['any','طول اليوم']];
const STL={done:'تم',part:'جزء',miss:'المرة القادمة'};
const SOFT={'قصّرت':'المرة القادمة أفضل','ضعيف':'يحتاج إلى تقوية','نسيت':'سأتذكّرها المرة القادمة','غلبتني':'أحتاج مجاهدة أكثر','ما قلتهاش':'ليس اليوم','ما قريتهاش':'ليس اليوم','ما اتعملش':'ليس اليوم','ما طلعتش':'ليس اليوم','ما لحقتهاش':'ليس اليوم','غبت':'لم أحضر','ضاع كتير':'يحتاج إلى تنظيم','تشتّت':'أحتاج تركيزًا أكثر','تثاقلت':'كان ثقيلًا عليّ','قليل':'أحتاج فهمًا أعمق','حكيته لغيري':'تحدّثت عنه','زوّدت':'أحتاج أن أقلّل'};
const sl=o=>SOFT[o]||o;
const INTENT=['intent','sintent','jintent'];

const PQF={id:'pq',label:'الصلاة',type:'one',opts:['تكبيرة الإحرام','أدركتها','في البيت','قضاء']};
const PRE={qiyam:[1,3,5,7,9,11],duha:[2,4,6,8,12],quran:[['ربع',5],['نص',10],['جزء',20],['أكتر',30]],taleem:[10,20,30,60],waqt:[30,60,90,120],dawah:[1,2,3],dua:[5,10,15],salawat:[100,300,500],ziyarat:[1,2,3]};

const FGROUPS=[['lisan','أخلاق اللسان'],['qalb','أخلاق القلب والنفس'],['other','أخلاق تانية']];
const VIRT={'الغيبة':'حفظ اللسان','النميمة':'الستر والإصلاح','الجدال':'ترك المراء','الكِبر':'التواضع','العُجب':'رؤية فضل الله','حب الظهور':'الإخلاص','شُحّ النفس':'السخاء','الأنانية':'الإيثار','حب الراحة':'المجاهدة'};
const DRILL={'حفظ اللسان':'لما حد يتكلم عن غايب، دافع عنه مرة','الستر والإصلاح':'قول كلمة طيبة عن حد قدام اللي زعلان منه','ترك المراء':'سيب نقاش واحد وانت محق','التواضع':'ابدأ بالسلام على ٣ أشخاص، واخدم حد بنفسك','رؤية فضل الله':'بعد كل عمل قول: الحمد لله اللي وفقني','الإخلاص':'عمل واحد في السر محدش يعرفه','السخاء':'صدقة صغيرة أو هدية لحد','الإيثار':'قدّم حد عليك في أكل أو مكان','المجاهدة':'اختار أصعب حاجة في الخدمة'};
const vName=f=>f.virtue||f.name;
const FSTG=['مش واخد بالي منه','باخد بالي بعد ما أقع','باخد بالي وأنا بقع','باخد بالي قبلها وبمنع نفسي','تقريبًا اختفى'];
const FMODES=[['focus','تركيز'],['watch','كل أسبوع'],['off','ليس الآن']];
const FCURE={'الغيبة':['لما حد يتكلم عن غايب قدامك، دافع عنه أو غيّر الموضوع، واذكر له حسنة.','استغفر له، وادعيله باسمه.'],
 'النميمة':['متنقلش كلام بين اتنين حتى لو صحيح. قول: خلّيها بينكم.','أصلح بين اللي نقلت بينهم.'],
 'الجدال':['لما تحس إنك داخل في نقاش للغلبة، اسكت وسيبها وانت محق، واحتسب ترك المراء.','ابدأ اللي جادلته بالسلام وكلمة طيبة.'],
 'الكِبر':['اقبل الحق والنصيحة من أي حد مهما كان سنه، وابدأ بالسلام، واخدم إخوانك بنفسك.','اعتذر للي تعاليت عليه.'],
 'العُجب':['انسب أي توفيق لربنا، وأخفي عملك، وافتكر تقصيرك وذنوبك.','ركعتين لله في السر، وقول: اللهم لك الحمد.'],
 'حب الظهور':['اعمل كل يوم عمل في السر محدش يعرفه، وسيب الصدارة في الكلام والمكان لغيرك.','عمل خفي زيادة النهارده.'],
 'شُحّ النفس':['اتصدّق كل يوم بحاجة ولو صغيرة، واعطي من حاجة بتحبها.','صدقة على قد اللي بخلت بيه.'],
 'الأنانية':['قدّم غيرك في الأكل والمكان والدور، واسأل نفسك: إيه اللي يريّح أخويا؟','خدمة لحد من الجماعة.'],
 'حب الراحة':['اختار الأصعب في الخدمة عمدًا، وقوم أول ما تصحى، وبلاش نوم بعد الفجر.','عمل شاق زيادة النهارده.']};
const DEF_FAULTS=[['lisan','الغيبة'],['lisan','النميمة'],['lisan','الجدال'],['qalb','الكِبر'],['qalb','العُجب'],['qalb','حب الظهور'],['nafs','شُحّ النفس'],['nafs','الأنانية'],['nafs','حب الراحة']];
const DEF_DUAS=['﴿رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ﴾','﴿رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي﴾','اللهم إني أسألك الهدى والتقى والعفاف والغنى','يا حيّ يا قيوم برحمتك أستغيث، أصلح لي شأني كله، ولا تكلني إلى نفسي طرفة عين'];
const NTAGS=['مفاهيم','من البيانات','رسائل','من الأحباب'];
const METRICS=[['juz','صفحات القرآن'],['qiyam','أيام قيام الليل'],['fajrM','الفجر في المسجد'],['dawah','الدعوة الفردية (شخص)'],['halaqa','أيام حلقة التعليم'],['people','الأحباب']];
const SB='https://wlkkleutxulpzuwtvhnn.supabase.co',SBK='sb_publishable_gEfJkkL5K55-rN22u0QxNQ_ZlIc5etZ',AK='waqfa.auth';


const ANCH=[['clock','وقت ثابت'],['fajr','الفجر'],['sunrise','الشروق'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
const DEF_SCHED=[['قيام الليل','fajr',-107,107,'qiyam'],['صلاة الفجر','fajr',0,58,'fajr'],['الأذكار','fajr',58,20,'am'],['مشورة الفكر','fajr',78,82,'shura_d'],['وقت انفرادي','fajr',160,93,'taleem'],
 ['الإفطار','fajr',253,30,''],['صلاة الضحى','fajr',283,19,'duha'],['التعليم الجماعي','fajr',302,86,'halaqa'],['صلاة الظهر','dhuhr',0,49,'dhuhr'],['تكملة التعليم','dhuhr',49,60,''],
 ['أدب الطعام','dhuhr',109,11,''],['وجبة الغداء','dhuhr',120,29,''],['وقت انفرادي','dhuhr',149,32,'taleem'],['صلاة العصر','asr',0,41,'asr'],['مذاكرات','asr',41,30,''],['الزيارات','asr',71,37,'ziyarat'],
 ['الأذكار','asr',108,30,'pm'],['صلاة المغرب','maghrib',0,0,'maghrib'],['صلاة العشاء','isha',0,69,'isha'],['أدب الطعام','isha',69,17,''],['وجبة العشاء','isha',86,18,''],['حياة الصحابة','isha',104,55,''],
 ['مذاكرات','isha',159,15,''],['النوم','isha',174,0,'']];
const defSched=()=>DEF_SCHED.map(([name,anchor,off,dur,link])=>({id:Math.random().toString(36).slice(2,9),name,anchor,off,dur,link}));
const FTYPES=[['one','اختيار واحد'],['many','اختيارات متعددة'],['num','عدد'],['text','كتابة']];
const JTYPES={
 d3:{label:'خروج ٣ أيام',days:3,stageKind:'مسجد',stages:['المسجد'],hint:'مسجد واحد غالبًا، وأعمال اليوم والليلة، والمشورة.'},
 d40:{label:'خروج ٤٠ يوم',days:40,stageKind:'محافظة',stages:['المحافظة الأولى','المحافظة الثانية'],hint:'محافظتين، ٢٠ يوم في كل واحدة، ومسجد كل ٣ أيام.'},
 m4:{label:'خروج ٤ شهور',days:120,stageKind:'تشكيل',stages:['التشكيل الأول','التشكيل الثاني','التشكيل الثالث','التشكيل الرابع'],hint:'٤ تشكيلات، كل تشكيل حوالي شهر، ومعاه فترة في المركز.'}};
const STAGE_KINDS=['محافظة','تشكيل','المركز','مسجد'];
const BAYANAT=[['fajr_b','بيان الفجر','fajr'],['hadith','حديثين الظهر','dhuhr'],['asr_b','بيان العصر','asr'],['ilan','الإعلان','maghrib'],['jawla','آداب الجولة','maghrib'],['targheeb','الترغيب','maghrib'],['isha_b','بيان العشاء','isha']];
const AMAL=[['halaqa_t','حلقة التعليم','duha'],['taam','آداب الطعام','dhuhr'],['sahaba','حياة الصحابة','isha'],['nawm','آداب النوم','isha'],['khidma_t','الخدمة','any']];
const PLANS=[['jamaa','إزاي جماعتنا ترتقي'],['hayy','إزاي الحي والمسجد يتحسن لحد ما يبقى مسجد مقامي'],['naqdan','إزاي نخرج جماعة نقدًا']];
const READY=['خلّص اللي في إيدك، وادخل الحمام لو محتاج','توضأ بخشوع، ومن غير إسراف في المية','اتجه للقبلة، وردّد مع المؤذن','ادعُ بعد الأذان، واغتنم الوقت لحد الإقامة'];
const CITIES=[['cairo','القاهرة',30.0444,31.2357],['giza','الجيزة',30.0131,31.2089],['alex','الإسكندرية',31.2001,29.9187],['qalyubia','القليوبية',30.466,31.1848],
 ['sharqia','الشرقية',30.5877,31.502],['dakahlia','الدقهلية',31.0409,31.3785],['gharbia','الغربية',30.7865,31.0004],['menofia','المنوفية',30.5526,31.0109],
 ['beheira','البحيرة',31.0341,30.4682],['kafr','كفر الشيخ',31.1107,30.9388],['damietta','دمياط',31.4165,31.8133],['portsaid','بورسعيد',31.2653,32.3019],
 ['ismailia','الإسماعيلية',30.5965,32.2715],['suez','السويس',29.9668,32.5498],['fayoum','الفيوم',29.3084,30.8428],['benisuef','بني سويف',29.0661,31.0994],
 ['minya','المنيا',28.1099,30.7503],['assiut','أسيوط',27.1783,31.1859],['sohag','سوهاج',26.5591,31.6957],['qena','قنا',26.1551,32.716],['luxor','الأقصر',25.6872,32.6396],
 ['aswan','أسوان',24.0889,32.8998],['redsea','البحر الأحمر',27.2579,33.8116],['matrouh','مطروح',31.3543,27.2373],['newvalley','الوادي الجديد',25.439,30.5586],
 ['nsinai','شمال سيناء',31.1313,33.7984],['ssinai','جنوب سيناء',28.2416,33.6222]];

/* ================= storage ================= */
let db=null;
const uid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const NSRC=['بيان الفجر','حديثين الظهر','بيان العصر','الترغيب','بيان العشاء','حلقة التعليم','حياة الصحابة','المشورة','زيارة أو جولة','موقف','خاطرة'];
const NTOPICS=['اليقين','اتباع النبي','الصلاة','العلم','الذكر','الإكرام','حسن الخلق','إخلاص النية','حب الدعوة','الجهاد والتضحية','التشكيل'];
const defDeeds=()=>DEFAULT_DEEDS.map(d=>({...cp(d),on:true}));
function blank(){return {version:4,deeds:defDeeds(),logs:{},reviews:{},plans:{},tags:[],kb:[],cols:[],p40:[],notes:[],journeys:[],people:[],
  faults:DEF_FAULTS.map((f,i)=>({id:'flt'+i,g:f[0]==='nafs'?'qalb':f[0],name:f[1],virtue:VIRT[f[1]]||'',mode:'watch',on:true,detail:'',hist:[],stg:[],rules:[],log:[]})),duas:DEF_DUAS.map((t,i)=>({id:'dua'+i,text:t,k:'mathur'})),
  goals:{d3:[],d40:[],m4:[]},gsecs:[{id:'life',name:'أهداف الحياة',items:[]},{id:'work',name:'أهداف العمل',items:[]}],settings:{dayStart:'03:30',city:'cairo',lastBackup:null,useLoc:false,loc:null},sched:{on:true,items:defSched()},noteCfg:{srcs:[...NSRC],topics:[...NTOPICS]},meta:{dirty:false,syncedAt:null}}}
/* rename or merge a topic/tag everywhere (to='' deletes it) */
function renameTagIn(d,from,to){const fix=arr=>{if(!Array.isArray(arr))return arr;const o=[];arr.forEach(x=>{const y=x===from?to:x;if(y&&!o.includes(y))o.push(y)});return o};
  (d.notes||[]).forEach(n=>{if(n.topics)n.topics=fix(n.topics)});(d.kb||[]).forEach(x=>{if(x.tags)x.tags=fix(x.tags)});
  Object.values(d.logs||{}).forEach(l=>Object.values(l||{}).forEach(e=>{if(!e||!e.a)return;Object.values(e.a).forEach(v=>{if(Array.isArray(v))v.forEach(o=>{if(o&&typeof o==='object'&&o.tags)o.tags=fix(o.tags)})})}));
  d.tags=fix(d.tags||[]);if(d.noteCfg)d.noteCfg.topics=fix(d.noteCfg.topics||[])}
function migrate(d){const b=blank();
  if((d.version||1)<4){d.deeds=b.deeds;d.legacyLogs=d.logs;d.logs={}}
  ['p40','notes','journeys','people'].forEach(k=>d[k]=d[k]||b[k]);['logs','reviews','plans'].forEach(k=>d[k]=d[k]||{});
  d.faults=(d.faults||b.faults).map(f=>{const x={detail:'',hist:[],stg:[],g:'other',on:true,...f};if(x.g==='nafs')x.g='qalb';if(!x.mode)x.mode=x.on===false?'off':'watch';if(x.virtue==null)x.virtue=VIRT[x.name]||'';x.rules=x.rules||[];x.log=x.log||[];if(x.detail&&x.signs==null)x.signs=x.detail;return x});d.tags=d.tags||[];d.kb=d.kb||[];d.cols=d.cols||[];d.duas=d.duas||b.duas;d.goals=Object.assign({d3:[],d40:[],m4:[]},d.goals||{});
  d.gsecs=d.gsecs||b.gsecs;d.settings=Object.assign(b.settings,d.settings||{});d.sched=d.sched||b.sched;d.noteCfg=d.noteCfg||b.noteCfg;d.meta=d.meta||b.meta;normNotes(d);d.removed=d.removed||[];
  DEFAULT_DEEDS.forEach((x,i)=>{if(d.deeds.some(y=>y.id===x.id)||d.removed.includes(x.id))return;const prev=DEFAULT_DEEDS.slice(0,i).reverse().find(p=>d.deeds.some(y=>y.id===p.id));const at=prev?d.deeds.findIndex(y=>y.id===prev.id)+1:d.deeds.length;d.deeds.splice(at,0,{...cp(x),on:true})});
  if(!d.kb1){const tl=d.deeds.find(y=>y.id==='taleem');if(tl){const have=new Set((tl.perf||[]).map(f=>f.id));KBF.forEach(f=>{if(!have.has(f.id))(tl.perf=tl.perf||[]).push(cp(f))});tl.link=tl.link||'kb';if(tl.st&&tl.st.num)tl.st.orText=['hadith','ayah','qissa']}d.kb1=1}
  if(!d.hz1){d.hifz=d.hifz||{};for(const k in (d.kbr||{})){const r=d.kbr[k];if(r&&r.reps&&!d.hifz[k])d.hifz[k]={on:true,t:1,d:r.last||''}}d.hz1=1}
  if(!d.kb2){d.kb=d.kb||[];d.kbr=d.kbr||{};const ids=new Set(d.kb.map(x=>x&&x.id));Object.keys(d.logs||{}).forEach(k=>{const day=d.logs[k]||{};for(const did in day){const e=day[did];if(!e||!e.a)continue;KBF.forEach(f=>kbArr(e.a[f.id]).forEach(o=>{const t=(o.t||'').trim();if(!t)return;const sx=o.id&&o.id!=='0'?o.id:'',id='kbl'+k.replace(/-/g,'')+did+f.id+sx;if(ids.has(id))return;ids.add(id);d.kb.push({id,k,type:f.kb,ti:o.ti||'',t,...(o.h?{h:o.h}:{}),tags:o.tags||[],src:o.src||''});const ok=`${k}|${did}|${f.id}`+(sx?'|'+sx:'');if(d.kbr[ok]&&!d.kbr['s|'+id])d.kbr['s|'+id]=d.kbr[ok]}))}});
    d.deeds.forEach(y=>{if((y.perf||[]).some(f=>KBF.some(g=>g.id===f.id))){y.perf=y.perf.filter(f=>!KBF.some(g=>g.id===f.id));if(y.st&&y.st.orText)delete y.st.orText;if(y.link==='kb')delete y.link}});d.kb2=1}
  if(!d.fs1){const M=d.deeds.some(y=>y.must),t=keyOf(new Date());d.deeds.forEach(y=>{if(y.fast){if(M)y.must=true;y.from=y.from||t}});d.fs1=1}
  if(!d.fri){const dh=d.deeds.find(y=>y.id==='dhuhr');if(dh)dh.notDays=[5];d.fri=1}
  if(!d.mg1){renameTagIn(d,'رسائل','مفاهيم');d.mg1=1;d._mg=1}
  if(!d.pr2){const FJ='فاتتني الجماعة',NJ='بعد انتهاء الجماعة',P=new Set();d.deeds.forEach(y=>{if(y.cat!=='salah')return;(y.perf||[]).forEach(f=>{if(f.id==='perf'&&f.opts){f.opts=f.opts.filter(o=>o!=='فاتتني');if(f.label==='الصلاة'&&(y.perf||[]).some(g=>g.id==='idrak'))f.label='الوقت'}if(f.id==='idrak'&&f.opts){f.opts=f.opts.map(o=>o===FJ?NJ:o);P.add(y.id)}});if(y.st&&y.st.map&&y.st.map['فاتتني'])delete y.st.map['فاتتني']});
    Object.values(d.logs||{}).forEach(day=>{for(const id in day){const e=day[id];if(P.has(id)&&e&&e.a&&e.a.idrak===FJ)e.a.idrak=NJ}});d.pr2=1}
  d.version=4;return d}
function normNotes(d){if((d.kb||[]).some(x=>x.type==='فائدة')){d.kbr=d.kbr||{};d.kb.filter(x=>x.type==='فائدة').forEach(x=>{if(!d.notes.some(n=>n.id===x.id))d.notes.push({id:x.id,k:x.k,text:x.t,ti:x.ti||'',h:x.h||'',src:x.src||'',topics:x.tags||[]});if(d.kbr['s|'+x.id]){d.kbr['n|'+x.id]=d.kbr['s|'+x.id];delete d.kbr['s|'+x.id]}});d.kb=d.kb.filter(x=>x.type!=='فائدة')}
  d.notes.forEach(n=>{if(!n.topics){n.topics=n.tag?[n.tag]:[];delete n.tag}n.topics.forEach(x=>{if(!d.noteCfg.topics.includes(x))d.noteCfg.topics.push(x)});if(n.src==null)n.src=''})}
function load(){try{let s=localStorage.getItem(KEY);if(!s&&APP==='zad'){s=localStorage.getItem('waqfa.v1');if(s){const d=migrate(JSON.parse(s));d.meta={...(d.meta||{}),base:null,dirty:true,lw:null};return d}}if(s)return migrate(JSON.parse(s))}catch(e){}return blank()}
let saveT=0;let lsTag=(()=>{try{return localStorage.getItem(LWK)}catch(e){return null}})();
function lsForeign(){try{const t=localStorage.getItem(LWK);if(!t||t===lsTag)return null;const raw=localStorage.getItem(KEY);return raw?{t,d:migrate(JSON.parse(raw))}:null}catch(e){return null}}
function saveLocal(){if(saveT){clearTimeout(saveT);saveT=0}try{const f=lsForeign();if(f){const dirty=db.meta.dirty||f.d.meta&&f.d.meta.dirty;db=mergeDB(db,f.d);db.meta.dirty=!!dirty;lastIds=idsOf(db);lastSig=sigAll(db)}lsTag=uid('w');localStorage.setItem(KEY,JSON.stringify(db));localStorage.setItem(LWK,lsTag)}catch(e){}}
function lsAbsorb(){const f=lsForeign();if(!f)return false;const dirty=db.meta.dirty||f.d.meta&&f.d.meta.dirty;db=mergeDB(db,f.d);db.meta.dirty=!!dirty;lsTag=f.t;lastIds=idsOf(db);lastSig=sigAll(db);return true}
let pushT=null;
const MKEYS=['notes','p40','journeys','people','duas','faults','deeds','kb','cols','caps','ptypes'];
function idsOf(d){const S=new Set();MKEYS.forEach(k=>(d[k]||[]).forEach(o=>o&&o.id&&S.add(o.id)));(d.gsecs||[]).forEach(g=>{S.add(g.id);(g.items||[]).forEach(o=>o&&o.id&&S.add(o.id))});Object.values(d.goals||{}).forEach(a=>(a||[]).forEach(o=>o&&o.id&&S.add(o.id)));return S}
let lastSig=new Map();const sigRec=o=>JSON.stringify(o,(k,v)=>k==='u'?undefined:v),sigAll=d=>{const M=new Map();MKEYS.forEach(k=>(d[k]||[]).forEach(o=>o&&o.id&&M.set(o.id,sigRec(o))));return M};
function stamp(){const t=Date.now(),M=new Map();MKEYS.forEach(k=>(db[k]||[]).forEach(o=>{if(!o||!o.id)return;const g=sigRec(o);if(lastSig.get(o.id)!==g)o.u=t;M.set(o.id,g)}));lastSig=M}
let lastIds=null;const markGone=()=>{const now=idsOf(db);if(lastIds){db.gone=db.gone||{};const t=Date.now();lastIds.forEach(id=>{if(!now.has(id))db.gone[id]=t})}lastIds=now};
function saveSoon(){clearTimeout(saveT);saveT=setTimeout(()=>{saveT=0;saveLocal()},250)}
function flushSave(){if(saveT){clearTimeout(saveT);saveT=0;saveLocal()}}
addEventListener('pagehide',flushSave);addEventListener('beforeunload',flushSave);document.addEventListener('visibilitychange',()=>{if(document.hidden)flushSave()});
function save(){db.meta=db.meta||{};markGone();stamp();db.meta.dirty=true;db.meta.editAt=Date.now();saveSoon();if(auth){clearTimeout(pushT);pushT=setTimeout(syncNow,2500)}paintCloud()}

/* ================= dates & prayer times ================= */
const pad=n=>String(n).padStart(2,'0');
const keyOf=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
function dsMin(){const [h,m]=(db?db.settings.dayStart:'03:30').split(':').map(Number);return h*60+m}
function dayKey(){const now=new Date(),d=new Date(now);if(now.getHours()*60+now.getMinutes()<dsMin())d.setDate(d.getDate()-1);return keyOf(d)}
function fromKey(k){const [y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d,12)}
function shift(k,n){const d=fromKey(k);d.setDate(d.getDate()+n);return keyOf(d)}
function diffDays(a,b){return Math.round((fromKey(b)-fromKey(a))/864e5)}
function fmt(k,o){try{return new Intl.DateTimeFormat('ar-EG-u-nu-latn',o).format(fromKey(k))}catch(e){return k}}
/* التقويم الهجري: أم القرى، مع تصحيح يوم أو يومين للشهر الحالي حسب الرؤية (settings.hijAdj={ym,n}) */
let hijF=null;const hijC=new Map();
function hijRaw(k){let v=hijC.get(k);if(v)return v;try{hijF=hijF||new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'numeric',year:'numeric'});const o={};hijF.formatToParts(fromKey(k)).forEach(x=>o[x.type]=parseInt(x.value,10));v={d:o.day,m:o.month,ym:o.year+'-'+o.month}}catch(e){v={d:0,m:0,ym:''}}hijC.set(k,v);return v}
const hijK=k=>{const a=db&&db.settings.hijAdj;return a&&a.n&&hijRaw(k).ym===a.ym?shift(k,a.n):k},hij=k=>hijRaw(hijK(k));
function hijri(k){try{return new Intl.DateTimeFormat('ar-EG-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long'}).format(fromKey(hijK(k)))}catch(e){return ''}}
/* لا صيام تطوع في رمضان ولا يومي العيد وأيام التشريق */
const fastOK=k=>{const h=hij(k);return h.m!==9&&!(h.m===10&&h.d===1)&&!(h.m===12&&h.d>=10&&h.d<=13)};
const num=(n,s='')=>`<bdi>${Number(n).toLocaleString('en-US',{maximumFractionDigits:1})}${s}</bdi>`;
function hm(min){min=((Math.round(min)%1440)+1440)%1440;const h=Math.floor(min/60),m=min%60;return `<bdi>${((h+11)%12)+1}:${pad(m)}</bdi>`}
function until(d){d=Math.max(0,Math.round(d));const h=Math.floor(d/60),m=d%60;return h?`${num(h)} س ${num(m)} د`:`${num(m)} دقيقة`}
const R=Math.PI/180,sn=d=>Math.sin(d*R),cs=d=>Math.cos(d*R),tn=d=>Math.tan(d*R),asn=x=>Math.asin(x)/R,acs=x=>Math.acos(Math.max(-1,Math.min(1,x)))/R,at2=(y,x)=>Math.atan2(y,x)/R,acot=x=>Math.atan(1/x)/R,fix=(a,b)=>{a=a-b*Math.floor(a/b);return a<0?a+b:a};
function julian(y,m,d){if(m<=2){y-=1;m+=12}const A=Math.floor(y/100),B=2-A+Math.floor(A/4);return Math.floor(365.25*(y+4716))+Math.floor(30.6001*(m+1))+d+B-1524.5}
function sunPos(jd){const D=jd-2451545,g=fix(357.529+0.98560028*D,360),q=fix(280.459+0.98564736*D,360),L=fix(q+1.915*sn(g)+0.02*sn(2*g),360),e=23.439-0.00000036*D;const RA=fix(at2(cs(e)*sn(L),cs(L))/15,24);return{decl:asn(sn(e)*sn(L)),eqt:q/15-RA}}
function prayerTimes(date,lat,lng){const jd=julian(date.getFullYear(),date.getMonth()+1,date.getDate())-lng/(15*24),tz=-date.getTimezoneOffset()/60;
  const sp=t=>sunPos(jd+t/24),noon=t=>fix(12-sp(t).eqt,24);
  const ang=(a,t,ccw)=>{const p=sp(t);const T=acs((-sn(a)-sn(p.decl)*sn(lat))/(cs(p.decl)*cs(lat)))/15;return noon(t)+(ccw?-T:T)};
  const asr=t=>{const p=sp(t);return ang(-acot(1+tn(Math.abs(lat-p.decl))),t)};
  let t={fajr:5,sunrise:6,dhuhr:12,asr:13,maghrib:18,isha:18};
  for(let i=0;i<2;i++)t={fajr:ang(19.5,t.fajr,true),sunrise:ang(0.833,t.sunrise,true),dhuhr:noon(t.dhuhr),asr:asr(t.asr),maghrib:ang(0.833,t.maghrib),isha:ang(17.5,t.isha)};
  const out={};for(const k in t)out[k]=(t[k]+tz-lng/15)*60+(k==='dhuhr'?2:0);return out}
const city=()=>db.settings.useLoc&&db.settings.loc?['loc','موقعك',db.settings.loc.lat,db.settings.loc.lng]:(CITIES.find(c=>c[0]===db.settings.city)||CITIES[0]);
const timesFor=k=>{const c=city();return prayerTimes(fromKey(k),c[2],c[3])};

/* ================= model helpers ================= */
db=load();lastIds=idsOf(db);lastSig=sigAll(db);if(db._mg){delete db._mg;setTimeout(()=>save(),800)}
let view={tab:APP==='zad'?'zhome':'today',day:dayKey(),filter:'all',step:0,zad:'goals',ntag:'',nq:'',month:dayKey().slice(0,7),ready:0};
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const byId=id=>db.deeds.find(x=>x.id===id);
const jOn=k=>db.journeys.find(j=>k>=j.start&&(j.status==='active'||k<=j.end));
const mode=k=>jOn(k)?'k':'m';
const wd=k=>fromKey(k).getDay();
const fits0=(d,k)=>(!d.modes||d.modes.includes(mode(k)))&&(!d.days||d.days.includes(wd(k)))&&(!d.notDays||!d.notDays.includes(wd(k)))&&(!d.from||k>=d.from)&&(!d.fast||fastFits(d,k));
/* معذور: فترات لا يُحسب فيها العمل ولا يُذكَّر به (d.pz=[{f,t}])، إلا إن أدّاه فعلًا */
const pzOf=(d,k)=>(d.pz||[]).find(z=>k>=z.f&&k<=z.t),excused=(d,k)=>!!d.pz&&!!pzOf(d,k)&&!['done','part'].includes(stOf(d,k)),fits=(d,k)=>fits0(d,k)&&!excused(d,k);
const EVER='9999-12-31',pzTxt=z=>z.t===EVER?'':z.t===dayKey()?'اليوم':'حتى '+fmt(z.t,{weekday:'long'});
const pplZ=x=>{const z=(db.settings.pplZ||{})[x],k=dayKey();return z&&k>=z.f&&k<=z.t?z:null};
const baydOn=k=>{const b=byId('bayd');return !!b&&b.on&&fits0(b,k)};
function fastFits(d,k){return fastOK(k)&&(!d.hij||d.hij.includes(hij(k).d))&&(d.id!=='sawm2'||!baydOn(k))}
function fastName(d,k){const w=()=>fmt(k,{weekday:'long'});if(d.id==='sawm2'&&d.name==='صيام الاثنين والخميس')return 'صيام '+w().replace(/^يوم /,'');const s=byId('sawm2');if(d.id==='bayd'&&d.name==='صيام الأيام البيض'&&s&&s.on&&(s.days||[]).includes(wd(k)))return `صيام ${w()} والأيام البيض`;return d.name}
const daily=(k=view.day)=>db.deeds.filter(d=>d.on&&!d.period&&fits(d,k));
const timeline=(k=view.day)=>daily(k).filter(d=>d.slot!=='review');
const periodic=(k=view.day)=>db.deeds.filter(d=>d.on&&d.period&&fits(d,k));
const dname=(d,k=view.day)=>d.fast?fastName(d,k):d.nameK&&mode(k)==='k'?d.nameK:d.name;
const logOf=k=>db.logs[k]||(db.logs[k]={});
const E=(id,k=view.day)=>{const l=logOf(k),e=l[id]||(l[id]={a:{}});e.t=Date.now();return e};
const ans=(e,f)=>((e||{}).a||{})[f];
const perfOf=d=>d.perf||[];
const fieldsOf=d=>[...perfOf(d),...(d.heart||[]),...(d.noClose?[]:CLOSE)];
const simple=()=>db.settings.simple!==false;
const isPrayer=d=>d.cat==='salah'&&(d.perf||[]).some(f=>f.id==='idrak');
const HOME=['جماعة في البيت','منفرد'],pqVal=e=>{const p=ans(e,'perf');return p==='في وقتها'?(HOME.includes(ans(e,'place'))?'في البيت':ans(e,'idrak')==='تكبيرة الإحرام'?'تكبيرة الإحرام':'أدركتها'):p||null};
function simpleFields(d){if(Array.isArray(d.sf)&&d.sf.length)return d.sf.map(id=>id==='pq'?(isPrayer(d)?PQF:null):findF(d,id)).filter(Boolean);return simpleDef(d)}
function simpleDef(d){const hq=(d.heart||[]).find(f=>!INTENT.includes(f.id)&&f.type==='one');
  if(isPrayer(d))return [PQF,findF(d,'sunnah'),hq].filter(Boolean);
  const st=d.st||{},P=perfOf(d).filter(f=>f.type!=='text');let F=[];
  if(st.avg)F=P;else{const key=st.f||st.num||st.counts||st.many,m=P.find(f=>f.id===key);if(m)F.push(m);
    const it=(d.heart||[]).find(f=>INTENT.includes(f.id));
    if(st.f&&!(it&&hq)){const o=P.find(f=>f!==m&&(f.type==='one'||f.type==='faults'));if(o)F.push(o)}if(!F.length)F=P.slice(0,2);if(it)F.push(it)}
  if(hq&&!st.avg)F.push(hq);return F.slice(0,3)}
const findF=(d,fid)=>fieldsOf(d).find(f=>f.id===fid);
function visible(f,e,k){if(f.mode&&f.mode!==mode(k))return false;
  return (f.when||[]).every(c=>(c.orMode&&mode(k)===c.orMode)||c.in.includes(ans(e,c.f)))}
const score=(f,v)=>{if(f.type!=='one'||v==null)return null;const i=f.opts.indexOf(v);return i<0||f.opts.length<2?null:i/(f.opts.length-1)};
const avg=a=>{a=a.filter(x=>typeof x==='number'&&!isNaN(x));return a.length?a.reduce((s,x)=>s+x,0)/a.length:null};
function status(d,e,k){if(!e)return null;if(e.miss)return 'miss';const st=d.st||{},M=!!d.must;
  if(d.cat==='nafs'&&st.f)return Object.values(e.a||{}).some(v=>v!=null&&v!==''&&!(Array.isArray(v)&&!v.length)&&!(typeof v==='object'&&!Array.isArray(v)&&!Object.values(v).some(Number)))?'done':null;
  if(isPrayer(d)&&M){const p=pqVal(e);if(!p)return null;if(p==='فاتتني')return 'miss';const sf=findF(d,'sunnah');return p==='تكبيرة الإحرام'&&(!sf||(ans(e,'sunnah')||[]).length>=sf.opts.length)?'done':'part'}
  if(st.f){const v=ans(e,st.f);if(v==null||v==='')return null;const m=(st.map||{})[v];if(m)return m;const f=findF(d,st.f),o=f&&f.opts||[],i=o.indexOf(v);if(i<0||o.length<2)return v?'done':null;return i===0?'done':i===o.length-1?'miss':'part'}
  if(st.num){const f=findF(d,st.num),v=Number(ans(e,st.num)||0);if(!v)return (st.orText||[]).some(x=>hasText(ans(e,x)))?'part':null;if(!M)return 'done';return v>=(d.mq||f&&f.goal||1)?'done':'part'}
  if(st.counts){const f=findF(d,st.counts),c=ans(e,st.counts)||{};const vs=f.items.map(it=>Number(c[it.n]||0));if(!vs.some(Boolean))return null;if(!M)return 'done';
    const req=d.mq&&typeof d.mq==='object'?Object.entries(d.mq).filter(([,g])=>+g>0):f.items.map(it=>[it.n,it.goal||1]);return req.every(([n,g])=>Number(c[n]||0)>=+g)?'done':'part'}
  if(st.many){const v=ans(e,st.many)||[];if(!v.length)return null;return !M||v.length>=(d.mq||st.goal||1)?'done':'part'}
  if(st.avg){const s=avg(d.perf.map(f=>score(f,ans(e,f.id))));if(s==null)return null;return s>=.75?'done':s>=.4?'part':'miss'}
  return null}
const stOf=(d,k)=>status(d,(db.logs[k]||{})[d.id],k);
function plusOf(d,e,s){if(!s||s==='miss'||!e)return false;if(!d.must)return true;const st=d.st||{};
  if(st.num){const f=findF(d,st.num);return Number(ans(e,st.num)||0)>(d.mq||f&&f.goal||1)}
  if(st.counts&&d.mq&&typeof d.mq==='object'){const c=ans(e,st.counts)||{};return Object.entries(c).some(([n,v])=>+v>0&&!(+d.mq[n]>0))||Object.entries(d.mq).some(([n,g])=>+g>0&&Number(c[n]||0)>+g)}
  return false}
function dLabel(d,e,k){const s=status(d,e,k);if(!s)return '';if(s==='miss')return d.must?'المرة القادمة':'ليس اليوم';if(!d.must)return '⭐ زيادة خير';
  if(s==='part')return isPrayer(d)?(pqVal(e)==='تكبيرة الإحرام'?'بقيت السنة':'صليتها'):'بداية';return plusOf(d,e,s)?'تم ⭐ وزيادة':'تم'}
function qDef(d,e){const st=d.st||{};e.a=e.a||{};
  if(isPrayer(d)){e.a.perf='في وقتها';if(d.must||findF(d,'idrak'))e.a.idrak='تكبيرة الإحرام';const sf=findF(d,'sunnah');if(sf&&d.must)e.a.sunnah=[...sf.opts];return true}
  if(st.num){const x=(PRE[d.id]||[1])[0];e.a[st.num]=d.mq||(Array.isArray(x)?x[1]:x);return true}
  if(st.f&&d.cat!=='nafs'){const f=findF(d,st.f),o=f&&f.opts&&f.opts.find(o=>(st.map||{})[o]==='done');if(o){e.a[st.f]=o;return true}}
  return false}
function dBadge(d,e,k){const s=status(d,e,k);if(!s)return d.must?'<span class="badge">لم يُسجَّل</span>':'<span class="badge soft">زيادة</span>';
  if(s==='miss')return `<span class="badge miss">${d.must?'المرة القادمة':'ليس اليوم'}</span>`;
  if(!d.must)return '<span class="badge plus">⭐ زيادة خير</span>';
  if(s==='part')return `<span class="badge part">${isPrayer(d)?(pqVal(e)==='تكبيرة الإحرام'?'بقيت السنة':'صليتها'):'بداية'}</span>`;
  return `<span class="badge done">تم${plusOf(d,e,s)?' ⭐':''}</span>`}
const W=s=>({done:1,part:.5,miss:0})[s]??0;
function summary(d,e,k){if(!e||!e.a)return '';const out=[];if(isPrayer(d)&&pqVal(e))out.push(pqVal(e));
  for(const f of fieldsOf(d)){const v=e.a[f.id];if(v==null||v===''||!visible(f,e,k))continue;
    if(f.id==='idrak'||f.id==='perf'&&isPrayer(d))continue;if(f.type==='one')out.push(sl(v));else if(f.type==='num'&&v)out.push(`${v} ${f.unit||''}`);else if(f.type==='many'&&v.length&&f.id!=='distract')out.push(v.join('، '));
    else if(f.type==='counts'){const t=Object.values(v).reduce((s,x)=>s+Number(x||0),0);if(t)out.push(`${t} ذكر`)}
    if(out.length>=4)break}
  return out.join(' · ')}
function periodStart(k,p){if(p==='month')return k.slice(0,8)+'01';return shift(k,-((fromKey(k).getDay()+1)%7))}
const activeJ=()=>db.journeys.find(j=>j.status==='active');
const jDay=(j,k=dayKey())=>diffDays(j.start,k)+1;
const plan=k=>db.plans[k]||(db.plans[k]=[]);
const p40done=(it,k)=>(((db.logs[k]||{})._p40)||[]).includes(it.id)||(it.link&&byId(it.link)&&['done','part'].includes(stOf(byId(it.link),k)));

function undoToast(t,fn){toast(t);const el=document.querySelector('.toast');if(!el)return;const u=document.createElement('button');u.textContent='تراجع';u.onclick=ev=>{ev.stopPropagation();el.remove();fn();save();render()};el.append(u)}
function toast(t){document.querySelectorAll('.toast').forEach(x=>x.remove());const el=document.createElement('div'),tx=String(t).replace(/<[^>]*>/g,''),bad=/تعذّر|تعذر|مزدحم|خلصت|بطيئة|مشكلة|خطأ|لا يوجد اتصال/.test(tx);el.className='toast'+(bad?' bad':'');el.textContent=tx;el.addEventListener('click',()=>el.remove());document.body.appendChild(el);setTimeout(()=>el.remove(),bad?12000:Math.min(7000,2500+tx.length*60))}
const buzz=()=>{try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}};

/* ================= metrics ================= */
function metrics(k){const l=db.logs[k]||{},list=daily(k);let w=0,rec=0;list.forEach(d=>{const s=stOf(d,k);if(s)rec++;w+=W(s)});
  const pr=list.filter(d=>d.cat==='salah'&&d.st&&d.st.f==='perf');
  const heart=avg(pr.map(d=>score(findF(d,'heart')||{},ans(l[d.id],'heart'))));
  const quality=avg(list.flatMap(d=>(d.heart||[]).map(f=>score(f,ans(l[d.id],f.id)))));
  const adab=avg(list.filter(d=>d.cat==='adab').flatMap(d=>d.perf.map(f=>score(f,ans(l[d.id],f.id)))));
  const fc=ans(l.tazkiya,'f')||{},faults=Object.values(fc).reduce((s,x)=>s+Number(x||0),0),fwc=ans(l.tazkiya,'fw')||{},wins=Object.values(fwc).reduce((s,x)=>s+Number(x||0),0);
  const pl=db.plans[k]||[],pd=pl.filter(x=>x.done).length;
  const must=list.filter(d=>d.must);let mw=0,mDone=0;must.forEach(d=>{const s=stOf(d,k);mw+=W(s);if(s==='done')mDone++});let mN=must.length;
  if(APP!=='zad'&&mN){const tn=talkN(k),tg=talkGoal();mN++;mw+=tn>=tg?1:tn>0?.5:0;if(tn>=tg)mDone++}
  const plus=list.filter(d=>plusOf(d,l[d.id],stOf(d,k))).length+(APP!=='zad'&&talkN(k)>talkGoal()?1:0);
  return {n:list.length,rec,mN,mDone,plus,pct:mN?mw/mN:list.length?w/list.length:0,heart,quality,adab,faults,fc,wins,fwc,plan:pl.length?pd/pl.length:null,pd,pn:pl.length,
    distract:pr.flatMap(d=>ans(l[d.id],'distract')||[])}}
function windowNow(){const k=dayKey(),P=timesFor(k),d=new Date(),now=d.getHours()*60+d.getMinutes(),ds=dsMin();let key;
  if(now>=P.isha-10||now<ds)key='isha';else if(now<P.fajr-10)key='night';else if(now<P.sunrise+15)key='fajr';else if(now<P.dhuhr-10)key='duha';else if(now<P.asr-10)key='dhuhr';else if(now<P.maghrib-10)key='asr';else key='maghrib';
  const order=[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
  let nx=order.find(([id])=>P[id]>now),nt;if(nx)nt=P[nx[0]];else{nx=order[0];nt=P.fajr+1440}
  return {key,P,next:{id:nx[0],name:nx[1],at:nt,in:nt-now}}}

/* ================= shared UI ================= */
const top=(eyebrow,title,extra='')=>`<header class="top rise"><div class="tt"><span class="eyebrow">${eyebrow}</span><h1 class="title">${title}</h1></div>${extra}</header>`;
const gearBtn=`<span class="hacts"><button class="appsw" data-act="${APP==='zad'?'go-waqfa':'go-zad'}">${APP==='zad'?'وقفة':'زاد'}</button><button class="iconbtn" data-act="settings" aria-label="الإعدادات">${ico('gear')}</button></span>`;
const backTop=(title,eyebrow='',act='back',extra='')=>`<header class="top rise"><div class="back"><button class="iconbtn" data-act="${act}" aria-label="رجوع">${ico('back')}</button><div class="tt"><span class="eyebrow">${eyebrow}</span><h1 class="title" style="font-size:24px">${title}</h1></div></div>${extra}</header>`;
const badge=s=>s?`<span class="badge ${s}">${STL[s]}</span>`:'<span class="badge">لم يُسجَّل</span>';
const tick=(act,attrs,on)=>`<button class="tick" data-act="${act}" ${attrs} aria-pressed="${!!on}" aria-label="تم">${ico('ok')}</button>`;
const xbtn=(act,attrs,label='امسح')=>`<button class="x" data-act="${act}" ${attrs} aria-label="${label}">${ico('x')}</button>`;
function deedRow(d,k){const e=(db.logs[k]||{})[d.id],s=status(d,e,k),sm=summary(d,e,k);let ex='';
  if(d.period){const ps=periodStart(k,d.period);let when=null;for(let x=ps;x<=k;x=shift(x,1))if(stOf(d,x)==='done')when=x;ex=when?`اتعمل ${d.period==='week'?'الأسبوع ده':'الشهر ده'} يوم ${fmt(when,{weekday:'long'})}`:`لم يُؤدَّ بعد ${d.period==='week'?'الأسبوع ده':'الشهر ده'}`}
  const hd=`<span class="ic">${ico(d.cat)}</span><span class="t"><b>${esc(dname(d,k))}</b><span>${esc(sm||ex||(simple()?'':'اضغط للتسجيل'))}</span></span>${dBadge(d,e,k)}`;
  if(simple()){const lb=dLabel(d,e,k),sub=[sm,lb].filter(Boolean).join(' · ');
    return `<div class="row qrow st-${s||'none'}${d.must?'':' xtra'}"><button class="rh" data-act="open" data-id="${d.id}"><span class="ic">${ico(d.cat)}</span><span class="t"><b>${esc(dname(d,k))}</b><span>${esc(sub)}</span></span></button><button class="qchk ${s?'s-'+s:''}${s&&plusOf(d,e,s)?' plus':''}" data-act="qdone" data-id="${d.id}" aria-label="${s?'مسح التسجيل':'تم'}">${s==='miss'?'–':s==='part'?'½':s?(d.must?ico('ok'):'⭐'):''}</button></div>`}
  return `<button class="row st-${s||'none'}${d.must?'':' xtra'}" data-act="open" data-id="${d.id}">${hd}</button>`}


/* ================= field rendering ================= */
function fieldHTML(d,f,e,k){if(!visible(f,e,k))return '';const v=ans(e,f.id),A=`data-id="${d.id}" data-f="${f.id}"`;
  let h=`<div class="fld">${f.type!=='counts'?`<span class="lb">${esc(f.label)}</span>`:''}`;
  if(f.type==='one'){const pv=f.id==='pq'?pqVal(e):v,OP=f.id==='perf'&&isPrayer(d)?f.opts.filter(o=>o!=='فاتتني'||v===o):f.id==='pq'&&pv==='فاتتني'?[...f.opts,'فاتتني']:f.opts,long=OP.length>3||OP.some(o=>sl(o).length>20);
    h+=`<div class="seg ${long?'long':''}" role="radiogroup">${OP.map(o=>`<button role="radio" data-act="${f.id==='pq'?'pq':'one'}" ${A} data-v="${esc(o)}" aria-pressed="${pv===o}">${esc(sl(o))}</button>`).join('')}</div>`;
    if(f.cmt){const c=((e||{}).c||{})[f.id]||'';h+=`<input class="inp" data-act="cmt" ${A} value="${esc(c)}" placeholder="تعليق">`}}
  else if(f.type==='many'){const arr=v||[];h+=`<div class="chips">${f.opts.map(o=>`<button class="chip" data-act="many" ${A} data-v="${esc(o)}" aria-pressed="${arr.includes(o)}">${esc(o)}</button>`).join('')}</div>`}
  else if(f.type==='num'&&simple()&&!view.full&&PRE[d.id]&&(d.st||{}).num===f.id){const n=Number(v||0);
    h+=`<div class="seg">${PRE[d.id].map(x=>{const [l,val]=Array.isArray(x)?x:[num(x),x];return `<button data-act="nset" ${A} data-v="${val}" aria-pressed="${n===val}">${l}</button>`}).join('')}</div>${['qiyam','duha'].includes(d.id)?'':`<div class="row-in"><span class="small muted">أو اكتب العدد</span><input class="inp" style="flex:0 0 90px" type="number" inputmode="numeric" min="0" data-act="numin" ${A} value="${n||''}" placeholder="0"><span class="small muted">${esc(f.unit||'')}</span></div>`}${d.must&&d.mq?`<span class="small muted">المسلّم: ${num(d.mq)} ${esc(f.unit||'')}${d.id==='qiyam'?' بالوتر':''}</span>`:''}`}
  else if(f.type==='num'){const n=Number(v||0),st=f.step||1,g=d.must&&d.mq&&(d.st||{}).num===f.id?d.mq:f.goal;
    h+=`<div class="stepper"><button class="sb" data-act="inc" ${A} data-n="${-st}" aria-label="أقل">−</button><input type="number" inputmode="numeric" min="0" data-act="numin" ${A} value="${n||''}" placeholder="0"><button class="sb" data-act="inc" ${A} data-n="${st}" aria-label="أكتر">+</button><span class="u">${esc(f.unit||'')}${g?` · ${d.must?'المسلّم':'الهدف'} ${num(g)}`:''}</span></div>${g?`<div class="meter"><i style="width:${Math.min(100,n/g*100)}%"></i></div>`:''}`}
  else if(f.type==='text'&&f.kb){const arr=kbArr(v),more=f.kb==='حديث'?'تاني':'تانية';
    h+=(arr.length?arr:[{id:'new',t:''}]).map((o,i)=>`${o.id!=='new'&&(o.t||'').trim()?`<input class="inp ti" data-act="kbti" ${A} data-e="${o.id}" value="${esc(o.ti||'')}" placeholder="عنوان يذكّرك بالموضوع">`:''}<div class="row-in" style="align-items:flex-start"><textarea class="inp" data-act="kbtext" ${A} data-e="${o.id}" placeholder="${esc(i?f.kb+' '+more:(f.ph||'اكتب هنا'))}">${esc(o.t||'')}</textarea>${arr.length>1?xbtn('kbdel',`${A} data-e="${o.id}"`):''}</div>${o.id!=='new'&&(o.t||'').trim()?tagRow(o,A,d.id+f.id+o.id):''}`).join('')
      +`<div class="kbt"><button class="link" data-act="kbadd" ${A}>+ ${esc(f.kb)} ${more}</button>${toolsHTML(d.id+f.id,A)}</div>`}
  else if(f.type==='text'){h+=`<textarea class="inp" data-act="text" ${A} placeholder="${esc(f.ph||'اكتب هنا')}">${esc(v||'')}</textarea>`}
  else if(f.type==='counts'){const c=v||{};h+=`<div>${f.items.map(it=>{const n=Number(c[it.n]||0);return `<div class="crow"><span class="n">${esc(it.n)}</span><span class="mini"><button data-act="cinc" ${A} data-k="${esc(it.n)}" data-n="-10">−</button><input type="number" inputmode="numeric" data-act="cnt" ${A} data-k="${esc(it.n)}" value="${n||''}" placeholder="0"><button data-act="cinc" ${A} data-k="${esc(it.n)}" data-n="33">+</button></span><span class="g ${n>=it.goal?'ok':''}">/ ${num(it.goal)}</span></div>`}).join('')}</div><p class="small muted">+ ٣٣  ·  − ١٠</p>`}
  else if(f.type==='faults'){const c=v||{},w=ans(e,'fw')||{},dr=ans(e,'fd')||{},foc=db.faults.filter(x=>x.mode==='focus'),oth=db.faults.filter(x=>x.mode==='watch'&&x.name);
    const ctr=(x,fid,store,lbl)=>{const n=Number(store[x.id]||0);return `<div class="crow"><span class="n">${lbl}</span><span class="mini"><button data-act="finc" data-id="${d.id}" data-f="${fid}" data-k="${x.id}" data-n="-1">−</button><input type="number" inputmode="numeric" data-act="fcnt" data-id="${d.id}" data-f="${fid}" data-k="${x.id}" value="${n||''}" placeholder="0"><button data-act="finc" data-id="${d.id}" data-f="${fid}" data-k="${x.id}" data-n="1">+</button></span><span class="g">مرة</span></div>`};
    h+=foc.length?foc.map(x=>`<div class="fbox"><div class="ch"><b>${esc(vName(x))}</b>${stgDots(fStage(x))}</div>
      ${x.drill?`<button class="drill ${dr[x.id]?'on':''}" data-act="fdrill" data-id="${d.id}" data-k="${x.id}"><i>${dr[x.id]?ico('ok'):''}</i><span><b>تمرين اليوم</b>${esc(x.drill)}</span></button>`:''}
      ${ctr(x,'fw',w,'عملت الخُلق')}${x.name?ctr(x,f.id,c,`غلبني ${esc(x.name)}`):''}</div>`).join('')
      :'';
    if(oth.length){const open=view.fmore||!foc.length;h+=open?`<span class="lb">${foc.length?'باقي العيوب':'وقعت في إيه؟'}</span><div>${oth.map(x=>ctr(x,f.id,c,esc(x.name))).join('')}</div>`:`<button class="link" data-act="fmore" style="align-self:flex-start">باقي العيوب (${num(oth.length)})</button>`}
    h+=`<p class="fdua">«اللهم اهدني لأحسن الأخلاق، لا يهدي لأحسنها إلا أنت، واصرف عني سيئها، لا يصرف عني سيئها إلا أنت»</p><button class="link" data-act="zad-go" data-v="faults" style="align-self:flex-start">التزكية</button>`}
  return h+'</div>'}
function deedBody(d,k){const e=(db.logs[k]||{})[d.id]||{a:{}},mb=d.st&&!d.st.f&&!d.st.avg&&!isPrayer(d)?`<button class="missbtn" data-act="miss" data-id="${d.id}">${e.miss?'تراجع: سأسجّل لاحقًا':'ليس اليوم'}</button>`:'';
  const xz=!isPrayer(d)&&!['adab','nafs'].includes(d.cat)&&!['done','part'].includes(status(d,e,k))?`<button class="missbtn" data-act="exc-open" data-id="${d.id}">تسجيل عذر</button>`:'';
  const lk=(d.link==='shura'&&activeJ()?`<button class="btn ghost" data-act="go" data-v="shura">فتح المشورة</button>`:'')+(d.link==='kb'?`<button class="btn ghost" data-act="zad-go" data-v="kb">المكتبة</button>`:'')+(d.link==='duas'?`<button class="btn ghost" data-act="zad-go" data-v="duas">فتح الأدعية</button>`:'');
  if(simple()&&!view.full)return `<div class="sec">${simpleFields(d).map(f=>fieldHTML(d,f,e,k)).join('')}${mb||xz?`<div class="mrow">${mb}${xz}</div>`:''}</div><button class="link" data-act="full" style="align-self:flex-start">كل التفاصيل والأسئلة</button>${lk}`;
  let h=`<div class="sec">${perfOf(d).map(f=>fieldHTML(d,f,e,k)).join('')}${mb||xz?`<div class="mrow">${mb}${xz}</div>`:''}</div>`;
  if((d.heart||[]).length)h+=`<div class="sec heart"><h3>وقفة القلب</h3>${d.heart.map(f=>fieldHTML(d,f,e,k)).join('')}</div>`;
  if(!d.noClose)h+=`<div class="sec"><h3>بعد العمل</h3>${CLOSE.map(f=>fieldHTML(d,f,e,k)).join('')}</div>`;
  h+=lk;if(simple())h+=`<button class="link" data-act="full" style="align-self:flex-start">أسئلة أقل</button>`;
  return h}

/* ================= sheet ================= */
const OPK=APP==='zad'?'zad.open':'waqfa.open';
function keepOpen(){try{if(!sheetEl||!view.openK)return localStorage.removeItem(OPK);const F=view.fix&&view.fix.res?view.fix:null,b=sheetEl.querySelector('.sh-b');
  localStorage.setItem(OPK,JSON.stringify({k:view.openK,kbi:view.kbi,fix:F,rt:!!view.rt,ce:!!view.capEdit,sc:b?b.scrollTop:0}))}catch(e){}}
function flushOpen(){const el=document.activeElement;if(el&&el.matches&&el.matches('input,textarea'))el.dispatchEvent(new Event('change',{bubbles:true}));if(view.kbn&&$('#kbnText')){view.kbn.t=kbnTxt();keepDraft()}keepOpen();try{save()}catch(e){}}

document.addEventListener('visibilitychange',()=>{if(document.hidden){if(sheetEl)flushOpen();try{pushInfo()}catch(e){}}});addEventListener('pagehide',()=>{if(sheetEl)flushOpen()});
function restoreOpen(){try{const o=JSON.parse(localStorage.getItem(OPK)||'null');if(!o||!o.k)return;view.rt=!!o.rt;
  if(o.k==='kbn'){const dr=draftNote();if(dr&&dr.kind==='kbn')openKBNew(dr.v.type,dr.v.t,dr.v);else openKBNew(ZTYPES().includes(db.lastKbType)?db.lastKbType:'فائدة','')}
  else if(o.k==='cap'){openCap();view.capEdit=o.ce}else if(o.k==='kbi'&&o.kbi)openKBItem(o.kbi);else return;
  if(o.fix)view.fix=o.fix;paintSheet(false);const b=sheetEl&&sheetEl.querySelector('.sh-b');if(b)b.scrollTop=o.sc||0}catch(e){}}
let sheetEl=null,sheetRender=null;
function openSheet(renderFn,opts={}){closeSheet(true);sheetRender=renderFn;view.openK=view.nextK||'';view.nextK='';const s=document.createElement('div');s.className='scrim';
  s.innerHTML=`<div class="sheet" role="dialog" aria-modal="true"><div class="sh-h"><div class="grab"></div><button class="sh-x" data-act="close-sheet" aria-label="اقفل">${ico('x')}</button><div class="hh"></div></div><div class="sh-b"></div><div class="sh-f"></div></div>`;
  s.addEventListener('click',ev=>{if(ev.target===s)closeSheet()});document.body.appendChild(s);
  const sh=s.querySelector('.sheet');let y0=null,x0=0,dy=0,drag=false;
  sh.addEventListener('touchstart',e=>{const b=sh.querySelector('.sh-b');if(e.target.closest('input[type=range]')){y0=null;return}if(e.target.closest('.sh-h')||(e.target.closest('.sh-b')&&b.scrollTop<=0)){y0=e.touches[0].clientY;x0=e.touches[0].clientX;dy=0;drag=false}else y0=null},{passive:true});
  sh.addEventListener('touchmove',e=>{if(y0==null)return;const d=e.touches[0].clientY-y0,dx=Math.abs(e.touches[0].clientX-x0);if(!drag){if(d>8&&d>dx){drag=true;sh.style.transition='none'}else if(d<-4||dx>8){y0=null;return}else return}
    dy=Math.max(0,d);sh.style.transform=`translateY(${dy}px)`;s.style.background=`rgba(27,27,27,${Math.max(.05,.4-dy/900)})`;if(e.cancelable)e.preventDefault()},{passive:false});
  sh.addEventListener('touchend',()=>{if(!drag){y0=null;return}sh.style.transition='transform .25s var(--ease)';if(dy>110){sh.style.transform='translateY(100%)';setTimeout(()=>closeSheet(),180)}else{sh.style.transform='';s.style.background=''}y0=null;drag=false});document.body.classList.add('lock');sheetEl=s;paintSheet(true,true);const b0=s.querySelector('.sh-b');setTimeout(()=>fitTA(b0),60);if(document.fonts)document.fonts.ready.then(()=>fitTA(b0))}
const scrollers=el=>{const L=[];for(let p=el.parentElement;p;p=p.parentElement)if(p.scrollHeight>p.clientHeight+1)L.push([p,p.scrollTop]);const se=document.scrollingElement||document.documentElement;if(se)L.push([se,se.scrollTop]);return L};
const fitTA=(root=document)=>root.querySelectorAll('textarea.inp').forEach(x=>{const S=scrollers(x),h0=x.offsetHeight;x.style.height=h0+'px';x.style.height='0px';const want=Math.max(x.scrollHeight+2,parseFloat(getComputedStyle(x).minHeight)||0);x.style.height=want+'px';S.forEach(([p,t])=>{if(p)p.scrollTop=t});
  if(x===document.activeElement&&want>h0&&x.selectionEnd>=x.value.length-2){const r=x.getBoundingClientRect(),vh=window.visualViewport?window.visualViewport.height:innerHeight,sp=S[0]&&S[0][0];if(sp&&r.bottom>vh-12)sp.scrollTop+=r.bottom-vh+40}});
function paintSheet(keepScroll=true,fresh=false){if(!sheetEl)return;const r=sheetRender();const b=sheetEl.querySelector('.sh-b'),st=b.scrollTop,P=fresh?(e,h)=>{e.innerHTML=h}:morph;
  P(sheetEl.querySelector('.hh'),r.head);P(b,r.body);P(sheetEl.querySelector('.sh-f'),r.foot||'<button class="btn" data-act="close-sheet">تم</button>');fitTA(b);if(keepScroll)b.scrollTop=st;keepOpen();tickProg();rtDock()}
function closeSheet(silent){if(sheetEl){sheetEl.remove();sheetEl=null;document.body.classList.remove('lock');if(!silent){view.openK='';keepOpen();if(bgPend)setTimeout(bgPaint,50);render();if(view.kbiBack){const fb=view.kbiBack;view.kbiBack=null;openFault(fb)}else if(view.dhBack){const db2=view.dhBack;view.dhBack=null;openDeedHist(db2)}else if(view.mustBack){view.mustBack=false;mustSheet()}}}}
const XDUR=[['1','اليوم'],['3','3 أيام'],['7','أسبوع'],['0','غير محدد']];
function excList(k,sel){return [...(APP!=='zad'&&(db.people||[]).length&&k===dayKey()?[['ppl:v','زيارات الأحباب'],['ppl:c','اتصالات الأحباب']]:[]),...db.deeds.filter(d=>d.on&&(d.id===sel||((['jamaai','fardi'].includes(d.cat)||d.fast)&&(!d.modes||d.modes.includes(mode(k)))))).map(d=>[d.id,d.name])]}
function openExc(sel,k){view.exc={k,n:'1',s:{[sel]:true}};openSheet(()=>{const X=view.exc;if(!X)return {head:'',body:''};const n=Object.values(X.s).filter(Boolean).length;
  return {head:'<h2 class="title">تسجيل عذر</h2>',body:`<div class="fld"><span class="lb">المدة</span><div class="seg">${XDUR.map(([v,t])=>`<button data-act="exc-n" data-v="${v}" aria-pressed="${X.n===v}">${v==='1'&&k!==dayKey()?'هذا اليوم':t}</button>`).join('')}</div></div>
   <div class="fld"><span class="lb">الأعمال</span><div class="chips">${excList(k,sel).map(([v,t])=>`<button class="chip" data-act="exc-s" data-v="${v}" aria-pressed="${!!X.s[v]}">${esc(t)}</button>`).join('')}</div></div>`,
   foot:`<button class="btn" data-act="exc-ok" ${n?'':'disabled'}>تطبيق</button>`}})}
function excEnd(d,k){d.pz=(d.pz||[]).flatMap(z=>k<z.f||k>z.t?[z]:k===dayKey()?(z.f<k?[{f:z.f,t:shift(k,-1)}]:[]):[...(z.f<k?[{f:z.f,t:shift(k,-1)}]:[]),...(z.t>k?[{f:shift(k,1),t:z.t}]:[])]);if(!d.pz.length)delete d.pz}
function excSec(k){const L=db.deeds.filter(d=>d.on&&d.slot!=='review'&&fits0(d,k)&&excused(d,k));return L.length?`<section class="slot rise"><div class="slot-h"><span>معذور</span></div><div class="list">${L.map(d=>`<div class="row xrow"><span class="t"><b>${esc(dname(d,k))}</b>${pzTxt(pzOf(d,k))?`<span>${esc(pzTxt(pzOf(d,k)))}</span>`:''}</span><button class="link" data-act="exc-end" data-id="${d.id}">استئناف</button></div>`).join('')}</div></section>`:''}
function openDeed(id,k=view.day){const d=byId(id);if(!d)return;view.full=false;
  openSheet(()=>{return {head:`<div class="ch"><span class="eyebrow">${esc((CATS.find(c=>c[0]===d.cat)||[])[1]||'')}${d.must?' · من مسلّماتي':''}${k!==dayKey()?' · '+fmt(k,{weekday:'long',day:'numeric',month:'long'}):''}</span>${dBadge(d,(db.logs[k]||{})[d.id],k)}</div><h2 class="title">${esc(dname(d,k))}</h2>`,body:deedBody(d,k)}})}

/* ================= screens ================= */
/* ===== الأحباب ===== */
const PT0=[{id:'resp',name:'مسؤول',v:90,c:30},{id:'hab',name:'أحباب',v:30,c:14},{id:'new',name:'جديد',v:30,c:7},{id:'pros',name:'مدعوّ',v:60,c:14},{id:'know',name:'معارف',v:90,c:30}];
const PTs=()=>{if(!Array.isArray(db.ptypes)||!db.ptypes.length)db.ptypes=PT0.map(x=>({...x}));if((db.ptv||0)===3){const r=db.ptypes.find(t=>t.id==='resp');if(r){r.v=90;r.c=30}db.ptv=4}
  if((db.ptv||0)<3){const old=db.ptypes,ex=old.filter(t=>!PT0.some(d=>d.id===t.id)&&t.id!=='weak');db.ptypes=[...PT0.map(d=>({...d,name:(old.find(t=>t.id===d.id&&t.ed)||d).name})),...ex];(db.people||[]).forEach(p=>{if(p.t==='weak')p.t='new'});db.ptv=4}return db.ptypes};
const ptOf=p=>PTs().find(t=>t.id===p.t)||PTs().find(t=>t.id==='hab')||PTs()[0];
const dsince=k=>k?Math.max(0,Math.round((new Date(dayKey())-new Date(k))/864e5)):null;
const PHI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2"/></svg>';
const WAI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/></svg>';
const phN=s=>{let d=String(s||'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/[^\d+]/g,'');if(d.startsWith('00'))d='+'+d.slice(2);if(/^01\d{9}$/.test(d))d='+2'+d;if(/^201\d{9}$/.test(d))d='+'+d;return d};
const phKey=s=>phN(s).replace(/\D/g,'').slice(-10);
const P_ORD={new:0,hab:1,pros:2,know:3,resp:4};
function pRatio(p,kind){const t=ptOf(p),iv=Math.max(1,kind==='v'?t.v:t.c),last=kind==='v'?p.lv:[p.lv,p.lc].filter(Boolean).sort().pop();if(!last)return 1.5-(P_ORD[t.id]??2)*.05;return dsince(last)/iv}
function pAgo(k){const n=dsince(k);return n==null?'':n===0?'اليوم':n===1?'أمس':`منذ ${num(n)} ${n<=10?'أيام':'يومًا'}`}
const OLD='<span class="pl-old" title="من يوم سابق"><svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="6.2"/><path d="M8 4.8V8l2.2 1.4"/></svg></span>';
const pTel=p=>p.phone?`<a class="pcall" href="tel:${esc(phN(p.phone))}" data-act="ppl-call" data-id="${p.id}" aria-label="اتصال">${PHI}</a>`:'',pWa=p=>p.phone?`<a class="pcall" href="https://wa.me/${esc(phN(p.phone).replace(/\D/g,''))}" target="_blank" rel="noopener" aria-label="واتساب">${WAI}</a>`:'';
const pMeta=(p,noT)=>{const l=[p.lv,p.lc].filter(Boolean).sort().pop(),L=noT?[]:[ptOf(p).name];if(l)L.push((p.lv===l?'زيارة ':'اتصال ')+pAgo(l));return L.join(' · ')};
const pTxt=(p,sub,old)=>`<span class="t"><b><bdi>${esc(p.name)}</bdi>${old?OLD:''}</b>${sub?`<span>${esc(sub)}</span>`:''}</span>`;
const pMain=(p,sub,old)=>`<button class="rh" data-act="ppl-open" data-id="${p.id}">${pTxt(p,sub,old)}</button>`;
/* صف في «الكل»: فتح أو اتصال، ووضع التحديد */
function pRow(p,noT){const S=view.psel;if(S)return `<button class="row prow" data-act="ppl-sel" data-id="${p.id}" aria-pressed="${!!S[p.id]}"><span class="qchk ${S[p.id]?'s-done':''}">${S[p.id]?ico('ok'):''}</span>${pTxt(p,pMeta(p,noT))}</button>`;
  return `<div class="row prow">${pMain(p,pMeta(p,noT))}${pTel(p)}</div>`}
/* صف في «اليوم»: k=v زيارة، c اتصال */
const pDone=(p,k,d)=>k==='v'?p.lv===d:(p.lc===d||p.lv===d);
function pDay(p,k,old){const on=pDone(p,k,dayKey());return `<div class="row prow${on?' ok':''}">${pMain(p,pMeta(p),old&&!on)}${k==='c'?pWa(p):''}${pTel(p)}<button class="qchk ${on?'s-done':''}" data-act="${k==='v'?'ppl-v':'ppl-c'}" data-id="${p.id}" aria-label="${k==='v'?'تمت الزيارة':'تم الاتصال'}" aria-pressed="${on}">${on?ico('ok'):''}</button></div>`}
/* قائمة اليوم: ما لم يتم يُرحَّل لليوم التالي أولًا، والزائد عن العدد ينتظر دوره */
function pplQ(){const td=dayKey(),P=db.people||[],S=db.settings,by=new Map(P.map(p=>[p.id,p])),base={v:pplZ('v')?0:S.pplV||1,c:pplZ('c')?0:S.pplC||3},was=JSON.stringify(S.pplQ||null);let Q=S.pplQ?JSON.parse(was):null;
  if(!Q||Q.d!==td){const o=Q||{d:'9999'},left=k=>[...(o[k]||[]),...((o.w||{})[k]||[])].filter((i,n,A)=>{const p=by.get(i);if(!p||A.indexOf(i)!==n)return false;const l=k==='v'?p.lv:[p.lv,p.lc].filter(Boolean).sort().pop();return !(l&&l>=o.d)}),v=left('v'),c=left('c').filter(i=>!v.slice(0,base.v).includes(i));Q={d:td,v:v.slice(0,base.v),c:c.slice(0,base.c),w:{v:v.slice(base.v),c:c.slice(base.c)},x:{v:0,c:0},old:[...v,...c]}}
  ['v','c'].forEach(k=>{const ok=p=>p&&(k==='v'||p.phone),oth=k==='v'?'c':'v';Q[k]=Q[k].filter(i=>ok(by.get(i)));Q.w[k]=Q.w[k].filter(i=>ok(by.get(i)));
    P.forEach(p=>{if((k==='v'?p.lv:p.lc)===td&&!Q[k].includes(p.id)&&(k==='v'||!Q.v.includes(p.id)))Q[k].push(p.id)});
    const n=pplZ(k)?0:base[k]+Q.x[k],done=i=>pDone(by.get(i),k,td);
    while(Q[k].length>n){let j=-1;Q[k].forEach((i,x)=>{if(!done(i))j=x});if(j<0)break;Q.w[k].unshift(Q[k].splice(j,1)[0])}
    while(Q[k].length<n){let i=Q.w[k].shift();if(!i){const p=P.filter(p=>ok(p)&&!Q[k].includes(p.id)&&!Q[oth].includes(p.id)&&!pDone(p,'c',td)&&(k==='v'||Q[k].length>=base.c||pRatio(p,'c')>=1)).sort((a,b)=>pRatio(b,k)-pRatio(a,k))[0];if(!p)break;i=p.id}else if(k==='v'&&Q.c.includes(i)&&!pDone(by.get(i),'c',td))Q.c=Q.c.filter(x=>x!==i);Q[k].push(i)}});
  if(JSON.stringify(Q)!==was){S.pplQ=Q;save()}return {v:Q.v.map(i=>by.get(i)),c:Q.c.map(i=>by.get(i)),old:new Set(Q.old)}}
const TH_ORD={new:0,pros:1,know:2,hab:3},thDay=k=>(db.settings.thD||[3,4]).includes(fromKey(k).getDay()),thWk=k=>periodStart(k,'week');
const pSec=(t,n,m,body,z)=>`<section class="slot"><div class="slot-h"><span>${t}</span>${z?`<button class="link zlink" data-act="exc-open" data-id="ppl:${z}" aria-label="تسجيل عذر"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M9 6v12M15 6v12"/></svg></button>`:''}<span class="tm"><bdi dir="ltr">${num(n)}/${num(m)}</bdi></span></div><div class="list">${body}</div></section>`;
function thSec(P,td){const ws=thWk(td),L=P.filter(p=>p.phone&&TH_ORD[ptOf(p).id]!=null).sort((a,b)=>(TH_ORD[ptOf(a).id]-TH_ORD[ptOf(b).id])||(a.lc||'').localeCompare(b.lc||'')),pend=L.filter(p=>!(p.lt&&p.lt>=ws)),show=view.thAll?pend:pend.slice(0,10);
  return pSec('تحصيل اللقاء',L.length-pend.length,L.length,show.map(p=>`<div class="row prow">${pMain(p,pMeta(p))}${pWa(p)}${pTel(p)}<button class="qchk" data-act="ppl-th" data-id="${p.id}" aria-label="تم التحصيل"></button></div>`).join('')+(pend.length>show.length?`<button class="zt-more" data-act="ppl-thall">عرض الكل (${num(pend.length)})</button>`:'')+(pend.length?'':'<p class="pnone">تم تحصيل الجميع هذا الأسبوع</p>'),'c')}
/* ما بقي من زيارات اليوم واتصالاته، للرئيسية وللتذكير */
function pplLeft(){const P=db.people||[];if(!P.length)return null;const td=dayKey(),Q=pplQ(),z=pplZ('c'),th=!z&&thDay(td),ws=thWk(td);return {Q,v:Q.v.filter(p=>!pDone(p,'v',td)),c:z||th?[]:Q.c.filter(p=>!pDone(p,'c',td)),th:th?P.filter(p=>p.phone&&TH_ORD[ptOf(p).id]!=null&&!(p.lt&&p.lt>=ws)).length:0}}
function pplHome(k){if(APP==='zad'||k!==dayKey())return '';const L=pplLeft();if(!L||!(L.v.length+L.c.length+L.th))return '';
  const row=(p,x)=>`<div class="row prow">${pMain(p,x==='v'?'زيارة':'اتصال',L.Q.old.has(p.id))}${x==='c'?pWa(p):''}${pTel(p)}<button class="qchk" data-act="${x==='v'?'ppl-v':'ppl-c'}" data-id="${p.id}" data-u="1" aria-label="${x==='v'?'تمت الزيارة':'تم الاتصال'}"></button></div>`;
  return `<section class="card rise phome"><div class="ch"><h2>الأحباب</h2><button class="iconbtn" data-tab="ppl" aria-label="فتح الأحباب">${ico('fwd')}</button></div><div class="list">${L.v.map(p=>row(p,'v')).join('')}${L.c.map(p=>row(p,'c')).join('')}${L.th?`<button class="row prow" data-tab="ppl"><span class="t"><b>تحصيل اللقاء</b><span>باقي ${num(L.th)}</span></span>${ico('fwd')}</button>`:''}</div></section>`}
const nrm=t=>String(t||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u064B-\u0652]/g,''),dig=t=>String(t||'').replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c)).replace(/\D/g,'');
function pplAll(){const q=nrm((view.pq||'').trim()),dq=dig(q),tf=view.pt||'';return (db.people||[]).filter(p=>(!tf||ptOf(p).id===tf)&&(!q||nrm(p.name).includes(q)||nrm(p.area).includes(q)||(dq.length>2&&dig(p.phone).includes(dq)))).sort((a,b)=>(a.name||'').localeCompare(b.name||'','ar',{sensitivity:'base'}))}
const pCount=n=>`${num(n)} ${n===1?'شخص':n===2?'شخصان':n%100>=3&&n%100<=10?'أشخاص':'شخصًا'}`;
function pplLists(){const P=db.people||[];
  if((view.pm||'today')==='all'){const L=pplAll(),S=view.psel,tf=view.pt||'',all=S&&L.length&&L.every(p=>S[p.id]);
    return `<div class="phead"><span>${pCount(L.length)}</span>${!L.length?'':S?`<button class="link" data-act="ppl-selall">${all?'إلغاء تحديد الكل':'تحديد الكل'}</button>`:`<button class="link" data-act="ppl-sort">تصنيف سريع</button><button class="link" data-act="ppl-seli">تحديد</button>`}</div>
    ${L.length?`<div class="list">${L.map(p=>pRow(p,!!tf)).join('')}</div>`:`<div class="list"><p class="pnone">${view.pq?'لا نتائج':'لا أحد هنا بعد'}</p></div>`}`}
  const td=dayKey(),Q=pplQ(),zs=(k,t)=>{const z=pplZ(k);return z?`<section class="slot"><div class="slot-h"><span>${t}</span></div><div class="list"><div class="row xrow"><span class="t"><b>معذور</b>${pzTxt(z)?`<span>${esc(pzTxt(z))}</span>`:''}</span><button class="link" data-act="exc-pend" data-v="${k}">استئناف</button></div></div></section>`:''},more=(k,t)=>P.some(p=>!Q.v.includes(p)&&!Q.c.includes(p)&&(k==='v'||p.phone))?`<button class="zt-more" data-act="ppl-more" data-v="${k}">+ ${t}</button>`:'',dn=k=>Q[k].filter(p=>pDone(p,k,td)).length;
  return (zs('v','زيارات اليوم')||pSec('زيارات اليوم',dn('v'),Q.v.length,Q.v.map(p=>pDay(p,'v',Q.old.has(p.id))).join('')+more('v','زيارة أخرى'),'v'))
   +(zs('c',thDay(td)?'تحصيل اللقاء':'اتصالات اليوم')||(thDay(td)?thSec(P,td):pSec('اتصالات اليوم',dn('c'),Q.c.length,Q.c.map(p=>pDay(p,'c',Q.old.has(p.id))).join('')+more('c','اتصال آخر'),'c')))}
function renderPpl(){const P=db.people||[],mode=view.pm||'today',S=view.psel,sn=S?P.filter(p=>S[p.id]).length:0,pd=!sheetEl&&pendLoad(),tf=view.pt||'';
  if(S)return `<header class="top hd"><button class="link" data-act="ppl-selx">إلغاء</button><b>${sn?`${num(sn)} محدَّد`:'تحديد'}</b><span class="ghostw">إلغاء</span></header>${pTools(P,tf)}<div id="pplList" class="pstack">${pplLists()}</div>
   <div class="pmove"><span>${sn?`نقل ${num(sn)} إلى`:'اختر من تريد نقلهم'}</span><div class="pmv">${PTs().map(t=>`<button data-act="ppl-mv" data-v="${t.id}" ${sn?'':'disabled'}>${esc(t.name)}</button>`).join('')}</div></div>`;
  let h=`<header class="top hd rise"><h1 class="title">الأحباب</h1><span class="hacts"><button class="iconbtn" data-act="ppl-types" aria-label="إعدادات الأحباب">${ico('gear')}</button><button class="iconbtn" data-act="ppl-add" aria-label="إضافة">${ico('padd')}</button></span></header>`;
  if(pd&&pd.items&&pd.items.length)h+=`<section class="card pend"><div class="pendr"><span class="t"><b>استيراد لم يكتمل</b><span>${num(pd.items.filter(x=>x.on).length)} محدَّد من ${num(pd.items.length)}</span></span><button class="link danger" data-act="pi-drop">تجاهل</button><button class="btn sm" data-act="pi-resume">متابعة</button></div></section>`;
  if(!P.length)return h+`<section class="card rise"><h2>أضف أحبابك</h2><div class="stack">${pImpBtns()}<button class="btn ghost" data-act="ppl-new">إضافة شخص</button></div></section>`;
  return h+`<div class="seg"><button data-act="ppl-m" data-v="today" aria-pressed="${mode==='today'}">اليوم</button><button data-act="ppl-m" data-v="all" aria-pressed="${mode==='all'}">الكل</button></div>${mode==='all'?pTools(P,tf):''}<div id="pplList" class="pstack">${pplLists()}</div>`}
function pTools(P,tf){return `<div class="pfind"><label class="pq">${ico('search')}<input id="ppq" type="search" placeholder="اسم أو رقم" value="${esc(view.pq||'')}" autocomplete="off" enterkeyhint="search"></label><div class="chips hs">${[['','الكل'],...PTs().map(t=>[t.id,t.name])].map(([v,l])=>`<button class="chip" data-act="ppl-tf" data-v="${v}" aria-pressed="${tf===v}">${esc(l)} <span class="cn">${num(v?P.filter(p=>ptOf(p).id===v).length:P.length)}</span></button>`).join('')}</div></div>`}
const hasCP=()=>'contacts' in navigator&&'select' in navigator.contacts;
function pImpBtns(){return `<button class="btn" data-act="${hasCP()?'ppl-cp':'ppl-cphelp'}">اختيار من جهات الاتصال</button><label class="btn ghost">من ملف جهات اتصال (vCard)<input type="file" accept=".vcf,text/vcard,text/x-vcard" data-act="ppl-vcf" hidden></label><label class="btn ghost">من صور قائمة واتساب<input type="file" accept="image/*" multiple data-act="ppl-img" hidden></label><button class="btn ghost" data-act="ppl-paste">لصق قائمة أسماء وأرقام</button>`}
function pSort(){openSheet(()=>{const Q=view.qs;if(!Q)return {head:'',body:''};const p=(db.people||[]).find(x=>x.id===Q.ids[Q.i]);if(!p)return {head:'',body:''};
  return {head:`<span class="eyebrow">تصنيف سريع · ${num(Q.i+1)} من ${num(Q.ids.length)}</span><h2 class="title">${esc(p.name)}</h2>`,
   body:`<div class="qs-bar"><i style="width:${(Q.i/Q.ids.length*100).toFixed(1)}%"></i></div>${p.phone?`<p class="small muted" dir="ltr" style="text-align:end">${esc(p.phone)}</p>`:''}<div class="qs-t">${PTs().map(t=>`<button class="btn ${p.t===t.id?'':'ghost'}" data-act="qs-t" data-v="${t.id}">${esc(t.name)}</button>`).join('')}</div>`,
   foot:`<button class="btn ghost" data-act="qs-back" ${Q.h.length?'':'disabled'}>رجوع</button><button class="btn ghost" data-act="qs-skip">تخطّي</button>`}})}
function pOpen(id){openSheet(()=>{const p=(db.people||[]).find(x=>x.id===id);if(!p)return {head:'',body:''};const L=(p.log||[]).slice().reverse();
  return {head:`<span class="eyebrow">${esc(pMeta(p))}</span><h2 class="title"><bdi>${esc(p.name)}</bdi></h2>`,
   body:`${p.phone?`<div class="pact"><a class="btn ghost" href="tel:${esc(phN(p.phone))}" data-act="ppl-call" data-id="${p.id}">${PHI} اتصال</a><a class="btn ghost" href="https://wa.me/${esc(phN(p.phone).replace(/\D/g,''))}" target="_blank" rel="noopener">${WAI} واتساب</a></div>`:''}
   <div class="fld"><span class="lb">النوع</span><div class="chips">${PTs().map(t=>`<button class="chip" data-act="ppl-type" data-id="${p.id}" data-v="${t.id}" aria-pressed="${ptOf(p).id===t.id}">${esc(t.name)}</button>`).join('')}</div></div>
   <div class="fld"><span class="lb">تسجيل تواصل</span><input class="inp" id="plNote" placeholder="ملاحظة"><div class="pact"><button class="btn ghost" data-act="ppl-log" data-id="${p.id}" data-v="v">${ico('ok')} زيارة</button><button class="btn ghost" data-act="ppl-log" data-id="${p.id}" data-v="c">${ico('ok')} اتصال</button></div></div>
   <div class="fld"><span class="lb">للمتابعة</span><textarea class="inp" data-act="ppl-f" data-id="${p.id}" data-f="note" placeholder="ما تريد تذكّره عنه">${esc(p.note||'')}</textarea></div>
   ${L.length?`<div class="fld"><span class="lb">السجل</span>${L.slice(0,20).map(l=>`<div class="plog"><b>${l.k==='v'?'زيارة':'اتصال'}</b><span class="small muted">${fmt(l.d,{day:'numeric',month:'long'})}</span>${l.x?`<div class="small">${esc(l.x)}</div>`:''}</div>`).join('')}</div>`:''}
   <details class="dd"><summary>تعديل البيانات</summary><div class="fld"><span class="lb">الاسم</span><input class="inp" data-act="ppl-f" data-id="${p.id}" data-f="name" value="${esc(p.name)}"></div><div class="fld"><span class="lb">الرقم</span><input class="inp" type="tel" dir="ltr" data-act="ppl-f" data-id="${p.id}" data-f="phone" value="${esc(p.phone||'')}"></div><div class="fld"><span class="lb">المسجد أو المنطقة</span><input class="inp" data-act="ppl-f" data-id="${p.id}" data-f="area" value="${esc(p.area||'')}"></div><button class="link danger" data-act="ppl-del" data-id="${p.id}">حذف</button></details>`}})}
function pAdd(){openSheet(()=>({head:'<h2 class="title">إضافة</h2>',body:`<div class="stack">${pImpBtns()}<button class="btn ghost" data-act="ppl-new">إضافة شخص</button></div>`,foot:' '}))}
function pNew(){openSheet(()=>({head:'<h2 class="title">إضافة شخص</h2>',body:`<div class="fld"><span class="lb">الاسم</span><input class="inp" id="npName"></div><div class="fld"><span class="lb">الرقم</span><input class="inp" id="npPhone" type="tel" dir="ltr"></div>
  <div class="fld"><span class="lb">النوع</span><div class="chips">${PTs().map(t=>`<button class="chip" data-act="np-type" data-v="${t.id}" aria-pressed="${(view.npT||'new')===t.id}">${esc(t.name)}</button>`).join('')}</div></div>`,foot:'<button class="btn" data-act="np-save">حفظ</button>'}))}
function pLog(p,k,x){const td=dayKey();p.log=p.log||[];p.log.push({d:td,k,...(x?{x}:{})});if(k==='v')p.lv=td;else p.lc=td}
function pUnlog(p,k){const td=dayKey(),f=k==='v'?'lv':'lc';p.log=(p.log||[]).filter(l=>!(l.d===td&&l.k===k));const l=p.log.filter(l=>l.k===k).map(l=>l.d).sort().pop();if(l)p[f]=l;else delete p[f]}
function vcfParse(txt){const out=[];txt.replace(/\r\n[ \t]/g,'').split(/BEGIN:VCARD/i).slice(1).forEach(b=>{const L=b.split(/\r?\n/);let n='',ph=[];L.forEach(l=>{const m=l.match(/^([^:]+):(.*)$/);if(!m)return;const key=m[1].toUpperCase(),v=m[2].trim();if(key.startsWith('FN'))n=v;else if(key.startsWith('N')&&!n){n=v.split(';').filter(Boolean).reverse().join(' ')}else if(key.includes('TEL'))ph.push(v)});n=n.replace(/\\,/g,',').trim();if(n||ph.length)out.push({name:n||ph[0],phone:ph[0]||''})});return out}
function listParse(txt){return txt.split(/\n+/).map(l=>l.trim()).filter(Boolean).map(l=>{l=l.replace(/[٠-٩]/g,c=>'٠١٢٣٤٥٦٧٨٩'.indexOf(c));const m=l.match(/(\+?\d[\d\s\-()]{7,}\d)/);const ph=m?m[1]:'';const name=(m?l.replace(m[1],''):l).replace(/[|:\-–,،]+/g,' ').replace(/\s+/g,' ').trim();return {name:name||ph,phone:ph}}).filter(x=>x.name)}
const PEND='waqfa.pimp',pendSave=()=>{try{view.pimp?localStorage.setItem(PEND,JSON.stringify(view.pimp)):localStorage.removeItem(PEND)}catch(e){}},pendLoad=()=>{try{return JSON.parse(localStorage.getItem(PEND)||'null')}catch(e){return null}};
function pImport(list,resume){if(resume){view.pimp=resume}else{const have=new Set((db.people||[]).map(p=>phKey(p.phone)).filter(Boolean)),seen=new Set();view.pimp={t:'new',items:list.map(x=>{const k=phKey(x.phone),dup=(k&&(have.has(k)||seen.has(k)));if(k)seen.add(k);return {...x,on:!dup,dup}})}}pendSave();
  openSheet(()=>{const I=view.pimp;if(!I)return {head:'',body:''};const n=I.items.filter(x=>x.on).length;return {head:`<span class="eyebrow">استيراد</span><h2 class="title">${num(I.items.length)} اسمًا</h2>`,
   body:`<div class="fld"><span class="lb">نوع من ستضيفهم</span><div class="chips">${PTs().map(t=>`<button class="chip" data-act="pi-type" data-v="${t.id}" aria-pressed="${I.t===t.id}">${esc(t.name)}</button>`).join('')}</div></div>
   <div class="row-in"><button class="link" data-act="pi-all" data-v="1">تحديد الكل</button><button class="link" data-act="pi-all" data-v="0">إلغاء التحديد</button></div>
   <div class="list">${I.items.map((x,i)=>`<button class="row pirow" data-act="pi-tog" data-v="${i}"><span class="qchk ${x.on?'s-done':''}">${x.on?ico('ok'):''}</span><span class="t"><b>${esc(x.name)}</b><span dir="ltr">${esc(x.phone||'')}${x.dup?' · موجود بالفعل':''}</span></span></button>`).join('')}</div>`,
   foot:`<button class="btn" data-act="pi-save" ${n?'':'disabled'}>إضافة (${num(n)})</button>`}})}
async function pImgs(files){const all=[];toast('يقرأ الصور…');for(const f of files){try{const image=await shrinkImage(f,1800);const r=await afetch(SB+'/functions/v1/ocr',{method:'POST',headers:{},body:JSON.stringify({image,mime:'image/jpeg',kind:'contacts'})});const j=await r.json().catch(()=>({}));if(!r.ok){toast(j.error==='limit'?'وصلت للحد اليومي للذكاء الاصطناعي':j.error==='login'?'سجّل الدخول أولًا':'تعذّرت قراءة صورة',true);continue}all.push(...listParse(j.text||''))}catch(e){toast('تعذّرت قراءة صورة',true)}}
  if(all.length)pImport(all);else toast('لم أجد أسماء في الصور',true)}
function pTypes(){const st=(k,l,d)=>`<div class="pset"><span>${l}</span><div class="stp sm"><button class="btn ghost" data-act="ppl-n" data-k="${k}" data-n="-1" aria-label="إنقاص">−</button><b>${num(db.settings[k]||d)}</b><button class="btn ghost" data-act="ppl-n" data-k="${k}" data-n="1" aria-label="زيادة">+</button></div></div>`;
  openSheet(()=>({head:'<h2 class="title">إعدادات الأحباب</h2>',body:`<div>${st('pplV','زيارات اليوم',1)}${st('pplC','اتصالات اليوم',3)}</div>
  <div class="fld"><span class="lb">أيام التحصيل</span><div class="chips">${WDS.map(([n,t])=>`<button class="chip" data-act="ppl-thd" data-v="${n}" aria-pressed="${(db.settings.thD||[3,4]).includes(n)}">${t}</button>`).join('')}</div></div>
  <div class="fld"><span class="lb">الأنواع</span><div class="ptab"><div class="pth"><span></span><span>زيارة كل</span><span>اتصال كل</span><span></span></div>${PTs().map((t,i)=>`<div class="ptr"><input class="inp" data-act="pt-f" data-i="${i}" data-f="name" value="${esc(t.name)}" aria-label="اسم النوع"><label><input class="inp" type="number" inputmode="numeric" min="1" data-act="pt-f" data-i="${i}" data-f="v" value="${t.v}" aria-label="زيارة كل"><span>يوم</span></label><label><input class="inp" type="number" inputmode="numeric" min="1" data-act="pt-f" data-i="${i}" data-f="c" value="${t.c}" aria-label="اتصال كل"><span>يوم</span></label>${xbtn('pt-del',`data-i="${i}"`,'حذف النوع')}</div>`).join('')}</div><button class="link" data-act="pt-add" style="align-self:flex-start">+ نوع جديد</button></div>`}))}

/* morph: patch DOM in place instead of replacing it (no flash, no replayed animations, keeps focus/scroll) */
const _tpl=document.createElement('template');
function noRise(n){if(n.nodeType!==1)return n;n.classList.remove('rise');n.querySelectorAll('.rise').forEach(e=>e.classList.remove('rise'));return n}
function mSame(a,b){return a.nodeType===b.nodeType&&a.nodeName===b.nodeName&&(a.nodeType!==1||((a.id||'')===(b.id||'')&&(a.getAttribute('data-act')||'')===(b.getAttribute('data-act')||'')))}
function mAttrs(a,b){const ae=a.attributes,be=b.attributes;for(let i=ae.length-1;i>=0;i--){const n=ae[i].name;if(!b.hasAttribute(n)&&!(n==='open'&&a.nodeName==='DETAILS')&&n!=='style'&&n!=='data-skip')a.removeAttribute(n)}for(let i=0;i<be.length;i++){const{name,value}=be[i];if(a.getAttribute(name)!==value)a.setAttribute(name,value)}}
function mNode(a,b){if(a.nodeType===3||a.nodeType===8){if(a.nodeValue!==b.nodeValue)a.nodeValue=b.nodeValue;return}
  const act=document.activeElement,foc=a.isContentEditable&&(a===act||a.contains(act))&&!(a.dataset&&a.dataset.skip);mAttrs(a,b);
  const t=a.nodeName;if(t==='INPUT'){if(a!==act){const v=b.getAttribute('value')||'';if(a.value!==v)a.value=v}a.checked=b.hasAttribute('checked');return}
  if(t==='TEXTAREA'){if(a!==act&&a.value!==b.value)a.value=b.value;return}
  if(foc)return;mKids(a,b);if(t==='SELECT'){const o=[...b.options].findIndex(x=>x.hasAttribute('selected'));if(o>=0&&a.selectedIndex!==o)a.selectedIndex=o}}
function mKids(P,N){const a=[...P.childNodes],b=[...N.childNodes];for(let i=0;i<b.length;i++){const x=a[i],y=b[i];if(!x)P.appendChild(noRise(y));else if(mSame(x,y))mNode(x,y);else P.replaceChild(noRise(y),x)}for(let i=b.length;i<a.length;i++)a[i].remove()}
function morph(el,html){_tpl.innerHTML=html;mKids(el,_tpl.content)}
let lastVK='';function render(){const vk=view.tab+'|'+(view.sub||''),same=vk===lastVK;lastVK=vk;
  document.querySelectorAll('nav.tabs [data-tab]').forEach(b=>b.setAttribute('aria-current',b.dataset.tab===view.tab&&!view.sub?'page':'false'));
  const s=view.sub;let h;
  if(s==='review')h=renderReview();else if(s==='khuruj')h=renderKhuruj();else if(s==='shura')h=renderShura();else if(s==='settings')h=renderSettings();else if(s==='set-ntf')h=renderSetNtf();else if(s==='set-pt')h=renderSetPt();else if(s==='set-acc')h=renderSetAcc();else if(s==='custom')h=renderCustom();else if(s==='cat')h=renderCat();else if(s==='sched')h=renderSched();else if(s==='harvest')h=renderHarvest();
  else if(s==='col')h=renderCol();else if(s==='sess')h=renderSess();
  else if(APP==='zad')h=view.tab==='lib'?renderIlm():view.tab==='cols'?renderCols():renderZHome();
  else h=view.tab==='ppl'?renderPpl():view.tab==='today'?renderToday():view.tab==='progress'?renderProgress():(view.tab==='ilm'||view.tab==='notes')?renderIlm():renderZad();
  {const A=$('#app');if(A.__h!==h){same?morph(A,h):(A.innerHTML=h);A.__h=h}}
  document.querySelectorAll('.wz-nav').forEach(x=>{if(view.sub!=='review')x.remove()});
  document.body.classList.toggle('wz',view.sub==='review');document.body.classList.toggle('psel',view.tab==='ppl'&&!view.sub&&!!view.psel);
  if(view.sub==='review')renderWzNav();
  if(sheetEl)paintSheet()}
function ring(p,m){const r=44,c=2*Math.PI*r;return `<div class="ring"><svg viewBox="0 0 104 104"><circle class="bg" cx="52" cy="52" r="${r}"/><circle class="fg" cx="52" cy="52" r="${r}" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(1,p))}"/></svg><div class="v"><span>${m&&m.mN?`<b>${num(m.mDone)}</b><br><span>من ${num(m.mN)}</span>`:`<b>${num(m?m.rec:0)}</b><br><span>عمل</span>`}</span></div></div>`}
function cheer(m){const r=m.mN?m.mDone/m.mN:0;
  if(m.mN&&m.mDone>=m.mN)return m.plus?`أتممت مسلّماتك و${num(m.plus)} زيادة خير، يوم مبارك ✨`:'أتممت مسلّماتك كلها، يوم موفّق ✨';
  if(r>=.6)return m.plus?`ما شاء الله، اقتربت، و${num(m.plus)} زيادة خير`:'ما شاء الله، اقتربت من إتمام مسلّماتك';
  if(r>=.25||m.rec>=3)return m.plus?`تسير بخير، و${num(m.plus)} زيادة خير، واصل`:'تسير بخير، واصل';
  if(m.rec)return 'بداية طيبة، وكل عمل له أثر';
  return '«أحب الأعمال إلى الله أدومها وإن قلّ»'}
const FOLD=(()=>{try{return JSON.parse(localStorage.getItem('waqfa.fold')||'{}')}catch(e){return {}}})(),foldSet=(k,v)=>{FOLD[k]=v;try{localStorage.setItem('waqfa.fold',JSON.stringify(FOLD))}catch(e){}};
function planCarry(k){if(k!==dayKey())return;let ch=0;const pl=plan(k),G=db.gone||(db.gone={});for(let i=1;i<=7;i++){const d=shift(k,-i);(db.plans[d]||[]).forEach(x=>{if(x.done||x.mv)return;x.mv=1;x.u=Date.now();ch=1;const id='c_'+x.id.replace(/^(c_)+/,'');if(!G[id]&&!pl.some(z=>z.id===id||(z.t===x.t&&!z.done)))pl.push({id,t:x.t,done:false,from:d,...(x.at?{at:x.at}:{}),...(x.rg?{rg:1}:{})})})}
  const seen=new Set();const keep=[];pl.forEach(z=>{const key=(z.t||'').trim();if(!z.done&&seen.has(key)){if(z.id)G[z.id]=Date.now();ch=1;return}if(!z.done)seen.add(key);keep.push(z)});if(keep.length!==pl.length)db.plans[k]=keep;if(ch)save()}
/* مواعيد المهام: x.at = 'YYYY-MM-DDTHH:MM' بتوقيت الجهاز، x.rg = رنين إن لم تُنجز */
const tkNow=()=>{const d=new Date();return new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),d.getHours(),d.getMinutes()))},tkIso=()=>tkNow().toISOString().slice(0,16),tkLate=x=>!x.done&&!!x.at&&x.at<=tkIso();
const tkRead=t=>tkParse(t,tkNow(),dsMin(),(p=>Object.fromEntries(Object.entries(p).filter(([,v])=>typeof v==='number').map(([k,v])=>[k,Math.round(v)])))(timesFor(dayKey())||{}));
function tkApply(x){const r=tkRead(x.t);if(r.at){x.t=r.t;x.at=r.at}return x}
const BELL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7 2.5 7h-17S6 15 6 9"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/></svg>',RINGI='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/></svg>';
const TKP=()=>{const n=tkNow(),b=new Date(n.getTime()-dsMin()*6e4);b.setUTCHours(0,0,0,0);const o=(d,h)=>new Date(b.getTime()+d*864e5+h*36e5).toISOString().slice(0,16),L=[[new Date(n.getTime()+36e5).toISOString().slice(0,16),'بعد ساعة'],[o(0,21),'الليلة 9 م'],[o(1,10),'غدًا 10 ص'],[o(1,17),'غدًا 5 م']];return L.filter(x=>x[0]>tkIso())};
function tkSheet(k,i){const x=i==null?null:plan(k)[i];if(i!=null&&!x)return;view.tk=x?{k,id:x.id,t:x.t,at:x.at||'',rg:!!x.rg}:{k,t:'',at:'',rg:false};
  openSheet(()=>{const s=view.tk;if(!s)return {head:'',body:''};return {head:`<h2 class="title">${s.id?'المهمة':'مهمة جديدة'}</h2>`,
   body:`<textarea class="inp" data-act="tk-text" id="tkText" placeholder="أتصل بالبنك غدًا الساعة 11" style="min-height:84px">${esc(s.t)}</textarea>
    <div class="fld"><span class="lb">الموعد</span><div class="chips">${TKP().map(([v,l])=>`<button class="chip" data-act="tk-p" data-v="${v}" aria-pressed="${s.at===v}">${l}</button>`).join('')}<button class="chip" data-act="tk-p" data-v="" aria-pressed="${!s.at}">بلا موعد</button></div><input type="datetime-local" class="inp" id="tkAt" data-act="tk-at" value="${esc(s.at)}"></div>
    <div class="nrow tk-r"><span class="t"><b>رنين إن لم تُنجز</b></span><button class="nsw ${s.rg?'on':''}" data-act="tk-ring" role="switch" aria-checked="${s.rg}" aria-label="رنين إن لم تُنجز"><i></i></button></div>`,
   foot:`${s.id?'<button class="btn ghost" data-act="tk-done">تمّت</button>':''}<button class="btn" data-act="tk-save">حفظ</button>`}});
  if(!x)setTimeout(()=>{const e=$('#tkText');e&&e.focus()},350)}
/* الرنين والإضافة بالصوت */
let TC=null;async function tkCfg(){if(!auth||APP==='zad')return;try{TC=await circleCall('task_cfg',{});bgPaint()}catch(e){}}
function tkCard(){if(!auth)return '';if(!TC){TC={};setTimeout(tkCfg,0)}return `<section class="card"><h2>المهام</h2><button class="nrow nbtn" data-act="ring-open"><span class="t"><b>الرنين</b></span><span class="small muted">${TC.ring?'مفعّل':'غير مفعّل'}</span></button><button class="nrow nbtn" data-act="siri-open"><span class="t"><b>الإضافة بالصوت</b></span><span class="small muted">${TC.key?'مفعّلة':'غير مفعّلة'}</span></button></section>`}
function ringSheet(){openSheet(()=>({head:'<h2 class="title">الرنين</h2>',body:`<ol class="stepsl"><li>ثبّت تطبيق <a class="link" href="https://critalarm.app" target="_blank" rel="noopener">Crit Alarm</a> واسمح له بالمنبّه.</li><li>أنشئ فيه موضوعًا (Topic) وفعّل له Critical.</li><li>انسخ اسم الموضوع والرمز (يبدأ بـ <bdi>tk_</bdi>) إلى هنا.</li></ol>
   <input class="inp" id="rgT" dir="ltr" autocapitalize="off" autocorrect="off" placeholder="اسم الموضوع"><input class="inp" id="rgK" type="password" dir="ltr" autocomplete="off" placeholder="الرمز tk_…">${TC&&TC.ring?'<div class="ch"><button class="btn ghost sm" data-act="ring-test">تجربة الرنين</button><button class="link danger" data-act="ring-off">إيقاف</button></div>':''}`,foot:'<button class="btn" data-act="ring-save">حفظ</button>'}))}
function siriSheet(){openSheet(()=>({head:'<h2 class="title">الإضافة بالصوت</h2>',body:view.sk?`<p class="small muted" style="margin:0">يظهر هذا الرابط مرة واحدة، فانسخه الآن ولا ترسله إلى أحد.</p><div class="row-in"><input class="inp" dir="ltr" readonly id="skU" value="${esc(view.sk)}"><button class="btn sm" data-act="siri-copy">نسخ</button></div>
   <ol class="stepsl"><li>افتح تطبيق <bdi dir="ltr">Shortcuts</bdi> واضغط +، وسمِّ الاختصار <bdi dir="ltr">Brain Dump</bdi>.</li><li>أضف <bdi dir="ltr">Dictate Text</bdi>، ومن <bdi dir="ltr">Language</bdi> اختر العربية.</li><li>أضف <bdi dir="ltr">Get Contents of URL</bdi> والصق الرابط. اضغط السهم، واجعل <bdi dir="ltr">Method</bdi> على <bdi dir="ltr">POST</bdi> و<bdi dir="ltr">Request Body</bdi> على <bdi dir="ltr">JSON</bdi>.</li><li>اضغط <bdi dir="ltr">Add new field</bdi> ثم <bdi dir="ltr">Text</bdi>: اكتب <bdi dir="ltr">t</bdi> في <bdi dir="ltr">Key</bdi>، واختر <bdi dir="ltr">Dictated Text</bdi> في القيمة.</li><li>أضف <bdi dir="ltr">Show Notification</bdi> واختر <bdi dir="ltr">Contents of URL</bdi>.</li><li>للتشغيل بلا Siri: <bdi dir="ltr">Settings › Accessibility › Touch › Back Tap</bdi> ثم اختر الاختصار.</li></ol>`:`<p style="margin:0">قل <bdi dir="ltr">Hey Siri, Brain Dump</bdi> ثم قل المهمة بالعربية.</p>${TC&&TC.key?'<p class="small muted" style="margin:0">الرابط الجديد يوقف الرابط السابق.</p>':''}`,foot:view.sk?'<button class="btn" data-act="close-sheet">تم</button>':`<button class="btn" data-act="siri-new">${TC&&TC.key?'رابط جديد':'إنشاء الرابط'}</button>`}))}
const GRIP='<svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor"><circle cx="5.5" cy="3.5" r="1.4"/><circle cx="10.5" cy="3.5" r="1.4"/><circle cx="5.5" cy="8" r="1.4"/><circle cx="10.5" cy="8" r="1.4"/><circle cx="5.5" cy="12.5" r="1.4"/><circle cx="10.5" cy="12.5" r="1.4"/></svg>';
function planCard(k,title='خطة اليوم',editable=true){if(editable){planCarry(k);const P=plan(k),o=[...P.filter(tkLate),...P.filter(x=>!x.done&&!tkLate(x)),...P.filter(x=>x.done)];if(o.some((x,j)=>x!==P[j]))db.plans[k]=o}const pl=plan(k),d=pl.filter(x=>x.done).length,open=!editable||FOLD.plan!==false;
  return `<section class="card rise"><div class="ch">${editable?`<button class="vw-h" data-act="plan-tog" aria-expanded="${open}"><h2>${title}</h2><span class="vw-c">${open?'▾':'◂'}</span></button>`:`<h2>${title}</h2>`}${pl.length?`<span class="badge ${d===pl.length?'done':''}">${num(d)} من ${num(pl.length)}</span>`:''}${editable?`<button class="pl-add" data-act="tk-new" data-k="${k}" aria-label="مهمة جديدة">${ico('plus')}</button>`:''}</div>
   ${!open?'':pl.length?`<div class="${editable?'pl-list':''}">${pl.map((x,i)=>`${editable&&x.done&&(i===0||!pl[i-1].done)?`<div class="pl-sep">تمّ · ${num(d)}</div>`:''}<div class="check pl-row ${x.done?'done':''}" data-i="${i}">${tick('pl-tog',`data-k="${k}" data-i="${i}"`,x.done)}<div class="t"><div class="pl-tx">${editable?`<span class="pl-t" contenteditable="plaintext-only" data-act="pl-txt" data-k="${k}" data-i="${i}">${esc(x.t)}</span>`:`<span>${esc(x.t)}</span>`}${editable?(x.from&&!x.done?'<span class="pl-old" title="من يوم سابق"><svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="8" r="6.2"/><path d="M8 4.8V8l2.2 1.4"/></svg></span>':''):x.from?'<span class="small muted">منقولة من يوم سابق</span>':x.mv?'<span class="small muted">نُقلت إلى اليوم التالي</span>':''}</div>${x.at&&!x.done?`<button class="pl-at${tkLate(x)?' late':''}" ${editable?`data-act="tk-open" data-k="${k}" data-i="${i}"`:'disabled'}>${x.rg?RINGI:BELL}${tkLabel(x.at,tkNow(),dsMin())}</button>`:''}</div>${editable?(x.at||x.done?'':`<button class="x pl-bell" data-act="tk-open" data-k="${k}" data-i="${i}" aria-label="موعد">${BELL}</button>`)+xbtn('pl-del',`data-k="${k}" data-i="${i}"`)+`<span class="pl-grip" data-k="${k}" aria-label="اسحب لإعادة الترتيب">${GRIP}</span>`:''}</div>`).join('')}</div>`:editable?`<div class="check"><span class="tick"></span><div class="t"><span class="pl-t" contenteditable="plaintext-only" data-act="pl-txt" data-new="1" data-k="${k}" data-i="0" data-ph="اكتب أول خطوة"></span></div></div>`:'<p class="lead">لا توجد خطوات بعد.</p>'}

   </section>`}
function p40Card(k){if(!db.p40.length)return '';const d=db.p40.filter(it=>p40done(it,k)).length;
  return `<section class="card rise"><div class="ch"><h2>خطة الخروج</h2><span class="hb"><span class="badge ${d===db.p40.length?'done':''}">${num(d)} من ${num(db.p40.length)}</span><button class="link" data-act="p40-edit">تعديل</button></span></div><div class="meter"><i style="width:${d/db.p40.length*100}%"></i></div>
   <div>${db.p40.map(it=>{const ok=p40done(it,k),auto=it.link&&byId(it.link);return `<div class="check ${ok?'done':''}">${tick('p40',`data-id="${it.id}"`,ok)}<div class="t"><span>${esc(it.text)}</span>${auto?`<span class="small muted">بيتعلّم لوحده لما تسجّل ${esc(auto.name)}</span>`:''}</div></div>`}).join('')}</div></section>`}
/* ===== قراراتي + عدّاد الكلام عن الله ===== */
const talkN=k=>((db.talk||{})[k]||{}).n||0,talkGoal=()=>db.talkGoal||25;
function heroFoot(k,m){const r=16,c=2*Math.PI*r,p=Math.min(1,m.pct||0),fr=(a,b)=>`<bdi dir="ltr">${num(a)}${b!=null?`<small>/${num(b)}</small>`:''}</bdi>`;
  const mi=`<div class="hx-st"><div class="hx-tx"><span>${m.mN?'مسلّماتي':'الأعمال'}</span><b>${m.mN?fr(m.mDone,m.mN):fr(m.rec)}</b></div><svg class="hx-ring" viewBox="0 0 40 40"><circle cx="20" cy="20" r="${r}" class="bg"/><circle cx="20" cy="20" r="${r}" class="fg" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c*(1-p)).toFixed(1)}"/></svg></div>`;
  if(APP==='zad')return `<div class="hx-f one">${mi}</div>`;const n=talkN(k),g=talkGoal();
  return `<div class="hx-f"><div class="hx-st"><button class="hx-tx" data-act="talk-goal" aria-label="تعديل العدد والهدف"><span>الكلام عن الله</span><b>${fr(n,g)}</b></button><button class="hx-plus" data-act="talk" data-n="1" aria-label="مرة أخرى">+</button></div>${mi}</div>`}

function vowsCard(){const V=db.vows;if(!V||!(V.items||[]).length)return `<section class="card vows rise" data-act="vows-edit"><div class="ch"><h2>قراراتي</h2><button class="link" data-act="vows-edit">+ اكتب قراراتك</button></div><p class="small muted">نواياك بعد الخروج، أمامك كل يوم.</p></section>`;
  const open=FOLD.vows!==false;
  return `<section class="card vows rise" data-act="vows-edit"><div class="ch"><button class="vw-h" data-act="vows-tog" aria-expanded="${open}"><h2>قراراتي</h2><span class="vw-c">${open?'▾':'◂'}</span></button></div>
   ${V.head?`<p class="vw-in">${esc(V.head)}</p>`:''}${open?`<ol class="vw-l">${V.items.map((x,i)=>`<li><span class="vw-n">${i+1}</span><span>${esc(x)}</span></li>`).join('')}</ol>`:''}</section>`}
function vowsSheet(){const V=db.vows||{};openSheet(()=>({head:'<span class="eyebrow">بعد الخروج</span><h2 class="title">قراراتي</h2>',
  body:`<div class="fld"><span class="lb">النية (سطر واحد)</span><input class="inp" id="vwHead" value="${esc(V.head||'')}" placeholder="إرضاء الله وإصلاح نفسي"></div>
   <div class="fld"><span class="lb">القرارات، كل قرار في سطر</span><textarea class="inp" id="vwItems" style="min-height:260px">${esc((V.items||[]).join('\n'))}</textarea></div>`,
  foot:'<button class="btn" data-act="vows-save">حفظ</button>'}))}
function renderToday(){
  const k=view.day,today=dayKey(),isT=k===today,m=metrics(k),w=windowNow(),j=activeJ();
  let h=`<header class="top hd rise"><div class="tt"><h1 class="title">${isT?'يومك':fmt(k,{weekday:'long'})}</h1><div class="dl"><button data-act="day-shift" data-n="-1" aria-label="اليوم السابق">${ico('chev')}</button><span>${fmt(k,isT?{weekday:'long',day:'numeric',month:'long'}:{day:'numeric',month:'long'})} · ${esc(hijri(k))}</span>${isT?'':`<button class="nx" data-act="day-shift" data-n="1" aria-label="اليوم التالي">${ico('chev')}</button><button class="link" data-act="go-today">اليوم</button>`}</div></div>
   <span class="hacts"><button class="appsw" data-act="${APP==='zad'?'go-waqfa':'go-zad'}">${APP==='zad'?'وقفة':'زاد'}</button><button class="iconbtn" data-act="settings" aria-label="الإعدادات">${ico('gear')}${cloudDot()}</button></span></header>`;
  if(isT&&!auth)h+=`<div class="notice"><span>بياناتك على هذا الجهاز فقط. فعّل النسخ الاحتياطي حتى لا تضيع.</span><button class="link" data-act="settings">حفظ</button></div>`;
  const lb=db.settings.lastBackup;if(isT&&auth&&0&&Object.keys(db.logs).length>3&&(!lb||diffDays(lb,today)>=7))h+=`<div class="notice"><span>بقالك أسبوع من غير نسخة احتياطية</span><button class="link" data-act="backup">اعتماد</button></div>`;
  if(isT){const P=w.P;let extra='';
    if(w.next.in<=10){const i=Math.min(view.ready,READY.length);extra+=`<div class="ready"><span>${i<READY.length?`${num(i+1)}. ${READY[i]}`:'جاهز، ربنا يتقبّل.'}</span>${i<READY.length?'<button class="btn sm" data-act="ready">تم</button>':''}</div>`}
    if(j){const sh=(j.shura||{})[k];if(sh&&sh.assign){const mine=BAYANAT.concat(AMAL).filter(([id])=>sh.assign[id]&&sh.assign[id].mine);if(mine.length)extra+=`<div class="mine">عليك اليوم: <b>${mine.map(x=>x[1]).join('، ')}</b></div>`}}
    const PR=[['fajr','الفجر'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']],ni=PR.findIndex(x=>x[0]===w.next.id);
    h+=`<section class="hero hx rise"><div class="hx-t"><div><span class="eyebrow">الصلاة القادمة</span><b>${esc(w.next.name)} ${hm(w.next.at)}</b></div><span class="hx-cd">بعد ${until(w.next.in)}</span></div>
     <div class="hx-seg">${PR.map(([id,n],i)=>`<div class="${i===ni?'cur':i<ni?'past':''}">${n}<b>${hm(P[id])}</b></div>`).join('')}</div>${schedHero()}${extra}${heroFoot(k,m)}</section>`}
  else h+=`<section class="hero hx rise"><div class="hx-t hsum"><div><span class="eyebrow">ملخص اليوم</span><b>${cheer(m)}</b></div>${m.heart!=null?`<span class="hx-cd">حضور القلب ${num(Math.round(m.heart*100),'%')}</span>`:''}</div>${heroFoot(k,m)}</section>`;
  if(APP!=='zad')h+=vowsCard();
  h+=pplHome(k)+planCard(k)+(jOn(k)?p40Card(k):'');
  if(j)h+=`<button class="card journey rise" data-act="go" data-v="khuruj" style="text-align:start"><span class="ic">${ico('map')}</span><span class="t"><b>${esc(JTYPES[j.type].label)}</b><span class="small muted">اليوم ${num(Math.max(1,Math.min(jDay(j),j.days)))} من ${num(j.days)}</span><span class="meter"><i style="width:${Math.min(100,jDay(j)/j.days*100)}%"></i></span></span>${ico('fwd')}</button>`;
  const cats=CATS.filter(c=>!['adab','nafs'].includes(c[0]));
  h+=`<div class="filters">${[['all','الكل']].concat(cats).map(([id,n])=>`<button class="chip" data-act="filter" data-v="${id}" aria-pressed="${view.filter===id}">${n}</button>`).join('')}</div>`;
  const tl=timeline(k).filter(d=>view.filter==='all'||d.cat===view.filter),P=timesFor(k),tm={fajr:P.fajr,duha:P.sunrise+15,dhuhr:P.dhuhr,asr:P.asr,maghrib:P.maghrib,isha:P.isha};
  SLOTS.forEach(([sid,sn])=>{const list=tl.filter(d=>d.slot===sid);if(!list.length)return;const cur=isT&&w.key===sid;
    h+=`<section class="slot rise"><div class="slot-h"><span>${sn}</span>${cur?'<span class="now">الآن</span>':''}${tm[sid]?`<span class="tm">${hm(tm[sid])}</span>`:''}</div><div class="list">${list.map(d=>deedRow(d,k)).join('')}</div></section>`});
  const per=periodic(k).filter(d=>view.filter==='all'||d.cat===view.filter);
  if(per.length)h+=`<section class="slot rise"><div class="slot-h"><span>أعمال الأسبوع والشهر</span></div><div class="list">${per.map(d=>deedRow(d,k)).join('')}</div></section>`;
  h+=excSec(k);
  const r=db.reviews[k]||{};
  h+=`<section class="hero rise" style="grid-template-columns:1fr"><div class="np"><span class="eyebrow">قبل النوم</span><b>محاسبة الليلة</b><span class="small" style="color:rgba(255,255,255,.7)">${r.done?'خلّصت محاسبة اليوم ده ✓':'الآداب، وتزكية النفس، والمعاملات، وخطة الغد'}</span></div><div class="hbtns"><button class="btn" data-act="go" data-v="${r.done?'harvest':'review'}" style="background:var(--neon);color:var(--ink)">${r.done?'حصاد اليوم':'ابدأ المحاسبة'}</button>${r.done?'<button class="link" data-act="go" data-v="review" style="color:rgba(255,255,255,.75)">مراجعة المحاسبة</button>':''}</div></section>`;
  return h}

function openP40(){openSheet(()=>{const opts=sel=>`<option value="">مش مربوط بعمل</option>${db.deeds.map(x=>`<option value="${x.id}"${sel===x.id?' selected':''}>${esc(x.name)}</option>`).join('')}`;
  return {head:'<span class="eyebrow">بنودك اليومية طول الخروج</span><h2 class="title">خطة الخروج</h2>',
   body:`${db.p40.length?'':'<p class="lead">لا توجد بنود بعد.</p>'}${db.p40.map((it,i)=>`<div class="ed-f"><div class="row-in"><input class="inp" data-act="p40-text" data-id="${it.id}" value="${esc(it.text)}">
     <button class="x" data-act="p40-mv" data-id="${it.id}" data-n="-1" aria-label="لفوق">${ico('up')}</button><button class="x" data-act="p40-mv" data-id="${it.id}" data-n="1" aria-label="لتحت">${ico('down')}</button>${xbtn('p40-del',`data-id="${it.id}"`)}</div>
     <select class="inp" data-act="p40-link" data-id="${it.id}">${opts(it.link)}</select></div>`).join('')}
    <div class="sec"><h3>بند جديد</h3><input class="inp" id="p40-new" placeholder="مثلًا: ورد رياض الصالحين"><select class="inp" id="p40-newlink">${opts('')}</select><span class="small muted">بيتعلّم لوحده مع العمل.</span><button class="btn" data-act="p40-add">إضافة البند</button></div>`}})}
/* ---------- review wizard ---------- */
const STEPS=[['day','مراجعة اليوم'],['adab','الآداب وأصول العمل'],['tazkiya','تزكية النفس'],['nafs','المعاملات والوقت'],['plans','الخطط'],['tomorrow','خطة الغد'],['close','الختام']];
function renderReview(){const k=view.day,i=view.step,[sid,st]=STEPS[i],m=metrics(k),l=db.logs[k]||{};
  let h=backTop(st,`محاسبة الليلة · ${num(i+1)} من ${num(STEPS.length)}`,'back')+`<div class="wz-bar">${STEPS.map((_,x)=>`<i class="${x<=i?'on':''}"></i>`).join('')}</div>`;
  if(sid==='day'){const tl=timeline(k),miss=tl.filter(d=>(d.must||!db.deeds.some(x=>x.must))&&(!stOf(d,k)||stOf(d,k)==='miss'));
    h+=`<p class="lead">${cheer(m)}</p><div class="stats rise"><div class="stat"><b>${m.mN?`${num(m.mDone)}/${num(m.mN)}`:num(m.rec)}</b><span>${m.mN?'من مسلّماتك':'عمل'}</span></div><div class="stat"><b>${m.heart==null?'–':num(Math.round(m.heart*100),'%')}</b><span>حضور القلب في الصلاة</span></div><div class="stat"><b>${m.quality==null?'–':num(Math.round(m.quality*100),'%')}</b><span>جودة الأعمال</span></div></div>
     ${miss.length?`<section class="slot"><div class="slot-h"><span>${db.deeds.some(x=>x.must)?'مسلّمات لم تُسجَّل بعد':'لم تُسجَّل بعد'} (${num(miss.length)})</span></div><div class="list">${miss.map(d=>deedRow(d,k)).join('')}</div></section>`:'<div class="notice"><span>ما شاء الله، سجّلت مسلّماتك كلها.</span></div>'}`}
  if(sid==='adab')h+=`<p class="lead">كنت فين من كل نقطة؟</p>`+daily(k).filter(d=>d.cat==='adab').map(d=>{const e=l[d.id]||{a:{}};return `<section class="card rise"><div class="ch"><h2>${esc(d.name)}</h2>${dBadge(d,e,k)}</div>${d.perf.map(f=>`<div class="point"><b>${esc(f.label)}</b>${fieldHTML(d,{...f,label:''},e,k).replace('<span class="lb"></span>','')}</div>`).join('')}</section>`}).join('');
  if(sid==='tazkiya'||sid==='nafs'){const ids=sid==='tazkiya'?['tazkiya']:['muamala','waqt_e'];h+=ids.map(byId).filter(d=>d&&d.on).map(d=>`<section class="card rise"><div class="ch"><h2>${esc(dname(d,k))}</h2>${dBadge(d,(db.logs[k]||{})[d.id],k)}</div>${deedBody(d,k)}</section>`).join('')}
  if(sid==='plans')h+=(plan(k).length?planCard(k,'خطة اليوم: اتنفذ إيه؟',false):'<div class="notice"><span>ما كانش فيه خطة لليوم ده.</span></div>')+p40Card(k);
  if(sid==='tomorrow')h+=``+planCard(shift(k,1),'خطة '+fmt(shift(k,1),{weekday:'long'}));
  if(sid==='close'){const r=db.reviews[k]||{};h+=`<section class="card rise"><div class="fld"><span class="lb">هل أدّيت أعمالك اليوم كما نويت؟</span><div class="seg">${['لا','إلى حدٍّ ما','نعم'].map(o=>`<button data-act="rv1" data-f="niyya" data-v="${o}" aria-pressed="${r.niyya===o}">${o}</button>`).join('')}</div></div>
    <div class="fld"><span class="lb">أمر أُحسنه غدًا</span><textarea class="inp" data-act="rv" data-f="better">${esc(r.better||'')}</textarea></div>
    <div class="fld"><span class="lb">أمر آخر اجتهدت فيه</span><textarea class="inp" data-act="rv" data-f="more">${esc(r.more||'')}</textarea></div>
    <div class="fld"><span class="lb">نعمة أشكر الله عليها اليوم</span><textarea class="inp" data-act="rv" data-f="thanks">${esc(r.thanks||'')}</textarea></div></section><p class="ayah">﴿بَلِ الْإِنسَانُ عَلَىٰ نَفْسِهِ بَصِيرَةٌ﴾</p>`}
  return h+'<div style="height:60px"></div>'}
function renderWzNav(){let n=$('.wz-nav');if(!n){n=document.createElement('div');n.className='wz-nav';document.body.appendChild(n)}
  const i=view.step,last=i===STEPS.length-1;n.innerHTML=`<div>${i>0?'<button class="btn ghost" data-act="wz" data-n="-1">السابق</button>':''}<button class="btn" data-act="${last?'rv-done':'wz'}" data-n="1">${last?'خلّصت المحاسبة':'التالي'}</button></div>`}

/* ---------- journey ---------- */
function jStats(j){const end=j.status==='active'?dayKey():j.end,lastD=shift(j.start,j.days-1),last=end<lastD?end:lastD,n=Math.max(0,diffDays(j.start,last)+1);
  const s={n,qiyam:0,fajrM:0,halaqa:0,dawah:0,juz:0};
  for(let i=0;i<n;i++){const k=shift(j.start,i),l=db.logs[k]||{};const q=byId('qiyam');if(q&&['done','part'].includes(stOf(q,k)))s.qiyam++;
    if(ans(l.fajr,'perf')==='في وقتها'&&(mode(k)==='k'||ans(l.fajr,'place')==='في المسجد'))s.fajrM++;const hq=byId('halaqa');if(hq&&stOf(hq,k)==='done')s.halaqa++;
    s.dawah+=Number(ans(l.dawah,'n')||0);s.juz+=Number(ans(l.quran,'n')||0)}
  return s}
function renderKhuruj(){const j=activeJ();let h=backTop('الخروج','الإعدادات','go-settings');
  if(!j){const sel=view.jtype||'d40';
    h+=`<div class="sgrp">${Object.entries(JTYPES).map(([id,t])=>`<button class="row srow" data-act="jtype" data-v="${id}" aria-pressed="${sel===id}"><span class="radio"></span><span class="t"><b>${t.label}</b><span>${t.hint}</span></span></button>`).join('')}</div>
     <section class="card"><div class="fld"><span class="lb">تاريخ البداية</span><input class="inp" type="date" id="jstart" value="${dayKey()}"></div><button class="btn block" data-act="jbegin">ابدأ ${JTYPES[sel].label}</button></section>`;
    const old=db.journeys.filter(x=>x.status==='archived');if(old.length)h+=`<section class="card"><h2>خروج سابق</h2>${old.map(o=>`<div class="check"><div class="t"><span>${JTYPES[o.type].label}</span><span class="small muted">من ${fmt(o.start,{day:'numeric',month:'long',year:'numeric'})} · ${num((o.mosques||[]).length)} مسجد</span></div></div>`).join('')}</section>`;return h}
  const t=JTYPES[j.type],d=jDay(j),s=jStats(j),st=j.stages.find(x=>x.id===j.curStage)||j.stages[0],ms=j.mosques||[],cm=ms[ms.length-1];
  h+=`<section class="card"><div class="ch"><h2>${t.label}</h2><span class="badge ink">اليوم ${num(Math.max(1,Math.min(d,j.days)))} من ${num(j.days)}</span></div><div class="meter"><i style="width:${Math.min(100,d/j.days*100)}%"></i></div>
   <div class="fld"><span class="lb">المرحلة الحالية</span><select class="inp" data-act="jstage">${j.stages.map(x=>`<option value="${x.id}"${x.id===st.id?' selected':''}>${esc(x.name)} (${esc(x.kind)})</option>`).join('')}</select></div>
   <details class="dd"><summary>تعديل المراحل</summary><div class="row-in"><input class="inp" id="stageName" placeholder="اسم المرحلة"><select class="inp" id="stageKind" style="flex:0 0 110px">${STAGE_KINDS.map(x=>`<option${x===t.stageKind?' selected':''}>${x}</option>`).join('')}</select></div>
   <div class="row-in"><button class="btn ghost sm" data-act="stage-add">إضافة مرحلة</button><button class="btn ghost sm" data-act="stage-rename">تسمية</button></div></details></section>
   <section class="card"><h2>المسجد</h2>${cm?`<p><b>${esc(cm.name)}</b> <span class="small muted">من ${fmt(cm.start,{weekday:'long',day:'numeric',month:'long'})}</span></p>`:'<p class="lead">لم يُسجَّل المسجد بعد.</p>'}
   <div class="row-in"><input class="inp" id="mosqueName" placeholder="اسم المسجد"><button class="btn sm" data-act="mosque-add">${cm?'انتقلنا':'سجّل'}</button></div>${ms.length>1?`<p class="small muted">${ms.map(m=>esc(m.name)).join('، ')}</p>`:''}</section>
   <div class="sgrp"><button class="row srow" data-act="go" data-v="sched"><span class="ic">${ico('salah')}</span><span class="t"><b>جدول الخروج</b><span>${num(db.sched.items.length)} عملًا · ${db.sched.on?'يظهر في يومك':'مخفي'}</span></span>${ico('fwd')}</button><button class="row srow" data-act="p40-edit"><span class="ic">${ico('adab')}</span><span class="t"><b>خطة الخروج</b><span>${db.p40.length?num(db.p40.length)+' بنود يومية':'بنودك اليومية طوال الخروج'}</span></span>${ico('fwd')}</button></div>
   <button class="card journey" data-act="go" data-v="shura" style="text-align:start"><span class="ic">${ico('jamaai')}</span><span class="t"><b>المشورة</b><span class="small muted">تسميع الأحوال، والبنود الثلاثة، وتوزيع الأعمال</span></span>${ico('fwd')}</button>
   <section class="card"><h2>الحصيلة حتى الآن</h2><div class="stats"><div class="stat"><b>${num(s.qiyam)}</b><span>ليلة قيام</span></div><div class="stat"><b>${num(s.fajrM)}</b><span>فجر في المسجد</span></div><div class="stat"><b>${num(s.halaqa)}</b><span>حلقة تعليم</span></div><div class="stat"><b>${num(s.dawah)}</b><span>دعوة فردية</span></div><div class="stat"><b>${num(s.juz)}</b><span>صفحة قرآن</span></div><div class="stat"><b>${num(db.people.filter(p=>p.j===j.id).length)}</b><span>من الأحباب</span></div></div></section>`;
  const ppl=db.people.filter(p=>p.j===j.id);if(ppl.length)h+=`<section class="card"><h2>الأحباب</h2>${ppl.slice().reverse().map(p=>`<div class="check"><div class="t"><span>${esc(p.name)}</span><span class="small muted">${esc(p.mosque||'')} · <bdi dir="ltr">${esc(p.phone||'')}</bdi></span></div></div>`).join('')}</section>`;
  h+=`<section class="card"><h2>إنهاء الخروج</h2><p class="lead">يُؤرشف الخروج وتبقى تسجيلاتك في التقدّم.</p><button class="btn danger" data-act="jend">${view.endAsk?'اضغط مرة أخرى للتأكيد':'أنهِ الخروج'}</button></section>`;return h}
function shuraOf(j,k){j.shura=j.shura||{};return j.shura[k]||(j.shura[k]={ahwal:{},plans:{},assign:{}})}
function renderShura(){const j=activeJ();if(!j){view.sub='khuruj';return renderKhuruj()}
  const k=view.day,sh=(j.shura||{})[k]||{ahwal:{},plans:{},assign:{}},pv=(j.shura||{})[shift(k,-1)];
  const ta=(p,ph,v)=>`<textarea class="inp" data-act="shura" data-path="${p}" placeholder="${ph}">${esc(v||'')}</textarea>`;
  let h=backTop('المشورة',fmt(k,{weekday:'long',day:'numeric',month:'long'}),'go-khuruj');
  h+=`<section class="card"><h2>١. تسميع الأحوال</h2><div class="fld"><span class="lb">زرنا مين</span>${ta('ahwal.visited','أسماء البيوت أو الأشخاص',sh.ahwal.visited)}</div><div class="fld"><span class="lb">كلمنا مين</span>${ta('ahwal.talked','ومين مستعد لإيه',sh.ahwal.talked)}</div>
   <div class="fld"><span class="lb">أخدنا أرقام مين</span><div class="row-in"><input class="inp" id="pName" placeholder="الاسم"><input class="inp" type="tel" id="pPhone" placeholder="الرقم"></div><button class="btn ghost sm" data-act="person-add" style="align-self:flex-start">إضافة للأحباب</button></div>
   <div class="fld"><span class="lb">أحوال أخرى</span>${ta('ahwal.other','',sh.ahwal.other)}</div></section>`;
  h+=`<section class="card"><h2>٢. ماذا سنعمل اليوم، وكيف</h2>${PLANS.map(([id,q])=>`<div class="fld"><span class="lb">${q}</span>${pv&&pv.plans&&pv.plans[id]?`<span class="small muted">امبارح: ${esc(pv.plans[id])}</span>`:''}${ta('plans.'+id,'الخطة',sh.plans[id])}</div>`).join('')}</section>`;
  const row=([id,n])=>{const a=sh.assign[id]||{};return `<div class="check"><div class="t"><span>${n}</span></div><input class="inp" data-act="assign" data-v="${id}" value="${esc(a.who||'')}" placeholder="مين؟" style="flex:0 0 120px"><button class="chip" data-act="mine" data-v="${id}" aria-pressed="${!!a.mine}">عليّ</button></div>`};
  return h+`<section class="card"><h2>٣. توزيع الأعمال</h2><p class="lead">اضغط "عليّ" على ما يخصّك ليظهر في يومك.</p><span class="eyebrow">البيانات</span><div>${BAYANAT.map(row).join('')}</div><span class="eyebrow">الأعمال</span><div>${AMAL.map(row).join('')}</div></section>`}

/* ---------- progress ---------- */
function spark(vals,max){const h=56,pts=vals.map((v,i)=>v==null?null:[vals.length>1?i/(vals.length-1)*100:50,h-4-(Math.min(v,max)/max)*(h-10)]);
  const segs=[];let c=[];pts.forEach(p=>{if(p)c.push(p);else if(c.length){segs.push(c);c=[]}});if(c.length)segs.push(c);
  return `<svg class="spark" viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true"><line x1="0" x2="100" y1="${h-4}" y2="${h-4}" class="base"/>${segs.map(s=>{const q=s.length>1?s:[s[0],s[0]];return `${s.length>1?`<polygon class="area" points="${q[0][0]},${h-4} ${q.map(p=>p.join(',')).join(' ')} ${q[q.length-1][0]},${h-4}"/>`:''}<polyline points="${q.map(p=>p.join(',')).join(' ')}"/>`}).join('')}</svg>`}
/* ---------- حصاد اليوم ---------- */
function dScore(d,k){const e=(db.logs[k]||{})[d.id],s=stOf(d,k);
  const parts=d.cat==='adab'?d.perf.map(f=>score(f,ans(e,f.id))):[s?W(s):0,...(s&&s!=='miss'?(d.heart||[]).map(f=>score(f,ans(e,f.id))):[])];
  const v=avg(parts);return {s,v:v==null?(s?W(s):0):v}}
function harvest(k){const m=metrics(k),list=daily(k),cats=CATS.map(([c,n])=>{const ds=list.filter(d=>d.cat===c).map(d=>({d,...dScore(d,k)}));return {c,n,ds,v:ds.length?avg(ds.map(x=>x.v)):null}}).filter(x=>x.ds.length);
  return {m,cats}}

function summaryText(k,H){const {m,cats}=H,y=metrics(shift(k,-1)),S=[];const P=v=>`${Math.round(v*100)}%`;
  let s=m.mN?`أتممت ${m.mDone} من ${m.mN} من مسلّماتك`:`سجّلت ${m.rec} من الأعمال`;if(m.plus)s+=`، و${m.plus} زيادة خير`;if(y.rec&&m.pct-y.pct>=.03)s+='، وهو أفضل من أمس، الحمد لله';S.push(s+'.');
  const rk=cats.filter(c=>c.v!=null).sort((a,b)=>b.v-a.v);if(rk.length>1&&rk[0].v-rk[rk.length-1].v>.1)S.push(`أقوى أعمالك: ${rk[0].n}، ويحتاج «${rk[rk.length-1].n}» إلى عناية أكبر.`);
  const miss=cats.flatMap(c=>c.ds).filter(x=>x.d.must&&(!x.s||x.s==='miss')).map(x=>dname(x.d,k));if(miss.length)S.push(`ركّز غدًا على: ${miss.slice(0,4).join('، ')}${miss.length>4?`، و${miss.length-4} أخرى`:''}.`);else if(m.mN)S.push('ما شاء الله، مسلّماتك كاملة.');
  if(m.heart!=null){const c={};m.distract.forEach(x=>c[x]=(c[x]||0)+1);const tp=Object.entries(c).sort((a,b)=>b[1]-a[1])[0];S.push(`حضور قلبك في الصلاة ${P(m.heart)}${tp?`، وأكثر ما شغلك: ${tp[0]}`:''}.`)}
  const mr=n=>`${n} ${n>2&&n<11?'مرات':'مرة'}`;if(m.faults>0||m.wins>0){const tp=Object.entries(m.fc).sort((a,b)=>b[1]-a[1])[0],nm=tp&&Number(tp[1])&&(db.faults.find(f=>f.id===tp[0])||{}).name;S.push([m.faults?`جاهدت نفسك في العيوب، ووقعت ${mr(m.faults)}${nm?`، أكترها: ${nm}`:''}`:'',m.wins?`انتصرت على نفسك ${mr(m.wins)}`:''].filter(Boolean).join('، و')+'.')}
  if(m.pn)S.push(`نفّذت ${m.pd} من ${m.pn} من خطة اليوم.`);
  return S}
function renderHarvest(){const k=view.day,H=harvest(k),{m,cats}=H,y=metrics(shift(k,-1)),r=db.reviews[k]||{},j=jOn(k);
  const dl=(a,b)=>{if(a==null||b==null||!y.rec)return '';const d=Math.round((a-b)*100);return d>0?`<span class="dl up">↑ <bdi>${d}</bdi> عن أمس</span>`:''};
  const st=(v,l,yv)=>l==='من يومك'?`<div class="stat"><b>${m.mN?`${num(m.mDone)}/${num(m.mN)}`:num(m.rec)}</b><span>${m.mN?'من مسلّماتك':'عمل سجّلته'}</span>${m.plus?`<span class="small">⭐ ${num(m.plus)} زيادة خير</span>`:''}</div>`:`<div class="stat"><b>${v==null?'–':num(Math.round(v*100),'%')}</b><span>${l}</span>${dl(v,yv)}</div>`;
  const cls=v=>v<.5?'lo':v<.8?'md':'hi';
  let h=backTop('حصاد اليوم',fmt(k,{weekday:'long',day:'numeric',month:'long'}));
  h+=`<section class="sum rise"><span class="eyebrow">الخلاصة</span>${summaryText(k,H).map(s=>`<p>${esc(s)}</p>`).join('')}</section>`;
  h+=`<div class="stats s4 rise">${st(m.pct,'من يومك',y.pct)}${st(m.heart,'حضور القلب في الصلاة',y.heart)}${st(m.quality,'جودة الأعمال',y.quality)}${st(m.adab,'الآداب وأصول العمل',y.adab)}</div>`;
  h+=`<section class="card rise"><h2>أعمالك اليوم</h2><div class="cats">${cats.map(c=>`<div><div class="cat-h"><span>${esc(c.n)}</span></div>
     ${c.ds.map(x=>`<div class="drow"><span>${esc(dname(x.d,k))}</span>${dBadge(x.d,(db.logs[k]||{})[x.d.id],k)}</div>`).join('')}</div>`).join('')}</div></section>`;
  if(j){const n=Math.max(1,Math.min(jDay(j,k),j.days)),ks=Array.from({length:n},(_,i)=>shift(j.start,i)),A=avg(ks.map(x=>{const q=metrics(x);return q.rec?q.pct:null}));
    h+=`<section class="card rise"><div class="ch"><h2>الخروج</h2><span class="badge">اليوم ${num(n)} من ${num(j.days)}</span></div><div class="meter"><i style="width:${n/j.days*100}%"></i></div><p class="small muted">متوسط أيامك من أول الخروج: ${A==null?'–':num(Math.round(A*100),'%')}</p></section>`}
  const tp=plan(shift(k,1));if(tp.length)h+=`<section class="card rise"><h2>خطة الغد</h2>${tp.map(x=>`<p>• ${esc(x.t)}</p>`).join('')}</section>`;
  if((r.thanks||'').trim())h+=`<section class="card rise"><span class="eyebrow">الحمد لله على</span><p>${esc(r.thanks)}</p></section>`;
  return h+`<p class="ayah">﴿بَلِ الْإِنسَانُ عَلَىٰ نَفْسِهِ بَصِيرَةٌ﴾</p><div style="height:90px"></div>`}
/* ---------- أداء عمل واحد في فترة ---------- */
function openDeedHist(id){view.dhId=id;openSheet(()=>{const d=db.deeds.find(x=>x.id===id);if(!d){closeSheet();return {head:'',body:''}}
  const n=view.dhN||14,td=dayKey(),ks=Array.from({length:n},(_,i)=>shift(td,i-n+1)).filter(k=>fits(d,k)),S=ks.map(k=>({k,...dScore(d,k)})),v=avg(S.map(x=>x.v));
  const cnt={done:0,part:0,miss:0,none:0};S.forEach(x=>cnt[x.s||'none']++);
  const fields=[...(d.perf||[]),...(d.heart||[])].filter(f=>['one','many','num'].includes(f.type));
  const brk=f=>{const vals=ks.map(k=>ans((db.logs[k]||{})[d.id],f.id)).filter(x=>x!=null&&x!==''&&!(Array.isArray(x)&&!x.length));if(!vals.length)return '';
    if(f.type==='num')return `<div class="fld"><span class="lb">${esc(f.label)}</span><span>المتوسط <b><bdi>${Math.round(avg(vals.map(Number))*10)/10}</bdi></b>${f.unit?' '+esc(f.unit):''}</span></div>`;
    const c={};vals.flat().forEach(x=>c[x]=(c[x]||0)+1);const e=Object.entries(c).sort((a,b)=>b[1]-a[1]),mx=e[0][1];
    return `<div class="fld"><span class="lb">${esc(f.label)}</span>${e.map(([o,m])=>`<div class="bar-row"><span>${esc(o)}</span><div class="meter"><i style="width:${m/mx*100}%"></i></div><b>${num(m)}</b></div>`).join('')}</div>`};
  const notes=ks.slice().reverse().map(k=>{const e=(db.logs[k]||{})[d.id];if(!e||!e.a)return '';const tx=[...(d.perf||[]),...(d.heart||[]),...CLOSE].filter(f=>f.type==='text'&&!f.kb).map(f=>ans(e,f.id)).filter(x=>typeof x==='string'&&x.trim());return tx.length?`<div class="lgi"><span class="small muted">${fmt(k,{weekday:'short',day:'numeric',month:'short'})}</span>${tx.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`:''}).join('');
  return {head:`<span class="eyebrow">أداء العمل</span><h2 class="title">${esc(d.name)}</h2>`,
   body:`<div class="chips">${[[7,'أسبوع'],[14,'أسبوعين'],[30,'شهر'],[40,'٤٠']].map(([x,l])=>`<button class="chip" data-act="dh-n" data-v="${x}" aria-pressed="${n===x}">${l}</button>`).join('')}</div>
    <div class="prog"><div><b>${v==null?'–':num(Math.round(v*100),'%')}</b><span>الأداء</span></div><div><b>${num(cnt.done)}</b><span>تم</span></div><div><b>${num(cnt.part)}</b><span>جزئي</span></div><div><b>${num(cnt.miss+cnt.none)}</b><span>فاتني</span></div></div>
    <div class="dstrip">${S.map(x=>`<button class="ds ${x.s||'none'}" data-act="dh-day" data-k="${x.k}" title="${x.k}"><bdi>${Number(x.k.slice(8))}</bdi></button>`).join('')}</div>
    ${fields.map(brk).join('')}
    ${notes?`<section class="fold open"><div class="fold-h"><span>ملاحظاتك</span></div><div class="fold-b">${notes}</div></section>`:''}`,
   foot:'<button class="btn" data-act="close-sheet">تم</button>'}})}
function renderProgress(){const today=dayKey(),[y,mo]=view.month.split('-').map(Number),first=new Date(y,mo-1,1,12),days=new Date(y,mo,0).getDate(),off=(first.getDay()+1)%7;
  let h=top('التقدّم','تطوري',gearBtn);
  {const td=dayKey(),D=Array.from({length:7},(_,i)=>shift(td,i-6)),g=talkGoal();if(D.some(d=>talkN(d)))h+=`<section class="card rise"><h2>الكلام عن ربنا · آخر ٧ أيام</h2><div class="tk-wk">${D.map(d=>{const n=talkN(d);return `<div class="${n>=g?'ok':''}"><b>${num(n)}</b><span>${fmt(d,{weekday:'short'})}</span></div>`}).join('')}</div><p class="small muted">وصلت الهدف (${num(g)}) في ${num(D.filter(d=>talkN(d)>=g).length)} من ٧ أيام</p></section>`}
  h+=`<section class="card rise"><div class="ch"><button class="iconbtn" data-act="month" data-n="-1" aria-label="الشهر السابق">${ico('back')}</button><h2>${new Intl.DateTimeFormat('ar-EG-u-nu-latn',{month:'long',year:'numeric'}).format(first)}</h2><button class="iconbtn" data-act="month" data-n="1" aria-label="الشهر التالي" style="transform:scaleX(-1)">${ico('back')}</button></div>
   <div class="cal">${['س','ح','ن','ث','ر','خ','ج'].map(x=>`<span class="dn">${x}</span>`).join('')}${'<span></span>'.repeat(off)}${Array.from({length:days},(_,i)=>{const k=`${y}-${pad(mo)}-${pad(i+1)}`,m=k<=today?metrics(k):null,lv=!m||!m.rec?0:m.pct<.25?1:m.pct<.5?2:m.pct<.75?3:4;
     return `<button class="l${lv} ${k===today?'today':''} ${k>today?'fut':''}" data-act="open-day" data-k="${k}" ${k>today?'disabled':''}>${num(i+1)}</button>`}).join('')}</div>
   <p class="small muted">اضغط أي يوم لتفاصيله.</p></section>`;
  const n=view.range||14,ks=Array.from({length:n},(_,i)=>shift(today,i-n+1)),M=ks.map(metrics);
  const ch=(t,vals,max,fmtv,hint)=>{const last=[...vals].reverse().find(v=>v!=null);return `<div class="chart"><div class="ch"><span class="small muted">${t}</span><b>${last==null?'–':fmtv(last)}</b></div>${spark(vals,max)}${hint?`<span class="small muted">${hint}</span>`:''}</div>`};
  const pc=v=>num(Math.round(v*100),'%');
  h+=`<section class="card rise"><div class="ch"><h2>آخر ${num(n)} يوم</h2><div class="chips">${[[7,'أسبوع'],[14,'أسبوعين'],[40,'٤٠']].map(([v,t])=>`<button class="chip" data-act="range" data-v="${v}" aria-pressed="${n===v}">${t}</button>`).join('')}</div></div>
   ${ch('أعمال اليوم',M.map(m=>m.rec?m.pct:null),1,pc)}${ch('حضور القلب في الصلاة',M.map(m=>m.heart),1,pc)}${ch('جودة الأعمال',M.map(m=>m.quality),1,pc)}
   ${ch('الآداب وأصول العمل',M.map(m=>m.adab),1,pc)}${ch('تنفيذ خطة اليوم',M.map(m=>m.plan),1,pc)}${ch('مرات الوقوع في العيوب',M.map(m=>m.rec?m.faults:null),Math.max(3,...M.map(m=>m.faults)),v=>num(v),'الأقل أفضل')}</section>`;
  {const D=db.deeds.filter(d=>d.on&&!d.period).map(d=>{const v=avg(ks.filter(k=>fits(d,k)).map(k=>dScore(d,k).v));return {d,v}}).filter(x=>x.v!=null);
   h+=`<section class="card rise"><div class="ch"><h2>كل عمل</h2><span class="small muted">آخر <bdi>${n}</bdi> يوم</span></div><div class="list">${(view.allD?D:D.slice(0,8)).map(({d,v})=>`<button class="row dh" data-act="dhist" data-id="${d.id}"><span class="t"><b>${esc(d.name)}</b><div class="meter"><i style="width:${Math.round(v*100)}%"></i></div></span><b class="pc ${v<.5?'lo':v<.8?'md':'hi'}">${num(Math.round(v*100),'%')}</b></button>`).join('')}</div>${D.length>8?`<button class="link" data-act="allD" style="margin-top:10px">${view.allD?'عرض أقل':`عرض الكل (${num(D.length)})`}</button>`:''}</section>`}
  const dist={},fl={};M.forEach(m=>{m.distract.forEach(x=>dist[x]=(dist[x]||0)+1);Object.entries(m.fc).forEach(([id,c])=>fl[id]=(fl[id]||0)+Number(c||0))});
  const bars=(o,nameOf)=>{const e=Object.entries(o).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,5),mx=e.length?e[0][1]:1;return e.length?e.map(([k,v])=>`<div class="bar-row"><span>${esc(nameOf(k))}</span><div class="meter"><i style="width:${v/mx*100}%"></i></div><b>${num(v)}</b></div>`).join(''):'<p class="small muted">لا توجد بيانات كافية بعد.</p>'};
  h+=`<section class="card rise"><h2>أين أقع؟</h2><div class="insight"><span class="eyebrow">أكثر ما يشغلني في الصلاة</span>${bars(dist,x=>x)}</div><div class="insight"><span class="eyebrow">أكثر العيوب تكرارًا</span>${bars(fl,id=>(db.faults.find(f=>f.id===id)||{name:'عيب اتمسح'}).name)}</div></section>`;
  return h}

/* ---------- notes (طلعت بإيه) ---------- */
const noteMeta=n=>[...(n.topics||[])].filter(Boolean);
const noteCard=n=>`<button class="ncard" data-act="note-open" data-id="${n.id}">${n.ti?`<b class="kti">${esc(n.ti)}</b>`:''}<p>${esc(n.text)}</p><span class="nm">${n.star?'<span class="star">★</span>':''}${noteMeta(n).map(x=>`<span class="badge">${esc(x)}</span>`).join('')}${n.by?`<span class="small muted">— ${esc(n.by)}</span>`:''}</span></button>`;
/* ---------- علمي: الأحاديث والآيات والقصص + الفوايد + التصنيفات ---------- */
/* rich text: bold, highlight and colour, kept as clean HTML next to the plain text */
const RTC=[['#1b1b1b','أسود'],['#5a675e','رمادي'],['#1c9151','أخضر'],['#0a4f2c','أخضر غامق'],['#c8101b','أحمر'],['#b45309','برتقالي'],['#1d4ed8','أزرق'],['#7c3aed','بنفسجي']];
const RTH=[['#fbe7c2','أصفر'],['#d3ecdc','أخضر'],['#fde68a','ذهبي'],['#fecaca','وردي'],['#bfdbfe','أزرق'],['transparent','بدون']];
const RTB=[['undo','↶','تراجع'],['redo','↷','إعادة'],'|',['bold','<b>B</b>','عريض'],['italic','<i>I</i>','مائل'],['underline','<u>U</u>','تحته خط'],['strikeThrough','<s>S</s>','مشطوب'],'|',
  ['pal-c','<span class="a">A</span><i class="bar"></i>','لون الخط'],['pal-h','<span class="hl">ab</span>','تظليل'],['pal-t','Aa','الحجم والعنوان'],'|',
  ['insertUnorderedList','•≡','قائمة'],['insertOrderedList','1≡','قائمة مرقّمة'],['bq','❝','اقتباس'],'|',['ayah','<b style="color:#0a6b3a">﴿﴾</b>','تنسيق آية'],['hadith','<span style="color:#9a4f0a">«»</span>','تنسيق حديث'],['hr','<span class="hrb"></span>','خط فاصل'],'|',['justifyRight','⇥','يمين'],['justifyCenter','≡','نص'],['justifyLeft','⇤','شمال'],'|',['removeFormat','✕','بدون تنسيق']];
const rtBar=()=>{const p=view.rtPal;return `<div class="rtw"><div class="rtb">${RTB.map(x=>x==='|'?'<i class="sep"></i>':`<button data-act="rt" data-v="${x[0]}" aria-label="${x[2]}" ${p&&x[0]===p?'aria-pressed="true"':''}>${x[1]}</button>`).join('')}</div>
  ${p==='pal-c'?`<div class="rtp">${RTC.map(([c,n])=>`<button data-act="rt" data-v="fc:${c}" aria-label="${n}" style="background:${c}"></button>`).join('')}</div>`:''}
  ${p==='pal-h'?`<div class="rtp">${RTH.map(([c,n])=>`<button data-act="rt" data-v="hc:${c}" aria-label="${n}" style="background:${c==='transparent'?'var(--white)':c}">${c==='transparent'?'✕':''}</button>`).join('')}</div>`:''}
  ${p==='pal-t'?`<div class="rtp txt">${[['fb:h2','عنوان'],['fb:h3','عنوان فرعي'],['fb:p','عادي'],['fs:2','صغير'],['fs:5','كبير'],['fs:6','أكبر']].map(([v,l])=>`<button data-act="rt" data-v="${v}">${l}</button>`).join('')}</div>`:''}</div>`};
const kbnH=(s,tx)=>{const el=$('#kbnText');if(el&&el.tagName!=='TEXTAREA')return cleanHTML(el.innerHTML);return s.h&&tx===(s.t||'').trim()?s.h:''};
const kbnTxt=()=>{const el=$('#kbnText');return el?(el.tagName==='TEXTAREA'?el.value:(el.innerText??el.textContent)):''};
const richEd=(act,o,extra='')=>`<div class="inp rich" contenteditable="true" data-act="${act}" ${extra}>${o.h?o.h:esc(o.t||'').replace(/\n/g,'<br>')}</div>`;
const richBox=(act,o,extra='')=>(view.rt?rtBar():'')+richEd(act,o,extra);
function cleanHTML(html){const box=document.createElement('div');box.innerHTML=html;const out=document.createElement('div');
  const okC=v=>/^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%]+\)|transparent)$/i.test((v||'').trim());
  const SZ={'x-small':'.8em','small':'.9em','medium':'','large':'1.15em','x-large':'1.3em','xx-large':'1.5em','xxx-large':'1.7em'},FS={'1':'.8em','2':'.9em','3':'','4':'1.15em','5':'1.3em','6':'1.5em','7':'1.7em'};
  const KEEP={b:'b',strong:'b',i:'i',em:'i',u:'u',s:'s',strike:'s',del:'s',h1:'h2',h2:'h2',h3:'h3',h4:'h3',blockquote:'blockquote',ul:'ul',ol:'ol',li:'li',p:'div',div:'div'};
  const walk=(src,dst)=>src.childNodes.forEach(n=>{if(n.nodeType===3){dst.appendChild(document.createTextNode(n.textContent));return}if(n.nodeType!==1)return;
    const tag=n.tagName.toLowerCase();if(tag==='br'){dst.appendChild(document.createElement('br'));return}if(tag==='hr'){dst.appendChild(document.createElement('hr'));return}if(['script','style','img','iframe','object','svg','video','audio','input','button','a'].includes(tag)&&tag!=='a'){return}
    const st=n.style||{},sty={};
    if(okC(st.color)||(tag==='font'&&okC(n.getAttribute('color'))))sty.color=st.color||n.getAttribute('color');
    if(okC(st.backgroundColor)&&st.backgroundColor!=='transparent'&&!/rgba\(0, 0, 0, 0\)/.test(st.backgroundColor))sty.backgroundColor=st.backgroundColor;
    if(/^(bold|[6-9]00)$/.test(st.fontWeight||''))sty.fontWeight='700';if(st.fontStyle==='italic')sty.fontStyle='italic';
    const td=(st.textDecoration||st.textDecorationLine||'');if(/underline/.test(td))sty.textDecoration='underline';if(/line-through/.test(td))sty.textDecoration=(sty.textDecoration?sty.textDecoration+' ':'')+'line-through';
    const fz=SZ[(st.fontSize||'').trim()]??(/^(0?\.\d+|1(\.\d+)?)em$/.test((st.fontSize||'').trim())?st.fontSize.trim():undefined)??(tag==='font'?FS[n.getAttribute('size')]:undefined);if(fz)sty.fontSize=fz;
    const al=(st.textAlign||n.getAttribute('align')||'').trim();
    let el;if(KEEP[tag])el=document.createElement(KEEP[tag]);else if(Object.keys(sty).length)el=document.createElement('span');else{walk(n,dst);return}
    Object.assign(el.style,sty);if(['center','left','right','justify'].includes(al)&&['div','h2','h3','blockquote','li'].includes(el.tagName.toLowerCase()))el.style.textAlign=al;
    walk(n,el);dst.appendChild(el)});
  walk(box,out);return out.innerHTML.replace(/(<br>)+$/,'')}
let rtRange=null,rtT=0;document.addEventListener('selectionchange',()=>{const s=getSelection();if(s.rangeCount&&s.anchorNode&&s.anchorNode.parentElement&&s.anchorNode.parentElement.closest('.rich'))rtRange=s.getRangeAt(0).cloneRange()});
document.addEventListener('mousedown',e=>{if(e.target.closest('.rtw'))e.preventDefault()});
function rtApply(v){const rc=rtRange&&rtRange.startContainer,box=(rc&&(rc.nodeType===1?rc:rc.parentElement).closest('.rich'))||(document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.rich'))||document.querySelector('.rich');if(!box)return;
  if(v.startsWith('pal-')){view.rtPal=view.rtPal===v?'':v;const w=document.querySelector('.rtw');if(w)w.outerHTML=rtBar();return}
  box.focus();const s=getSelection();if(rtRange){s.removeAllRanges();s.addRange(rtRange)}
  try{document.execCommand('styleWithCSS',false,true)}catch(e){}
  const [k,arg]=v.split(':');
  if(k==='fc')document.execCommand('foreColor',false,arg);
  else if(k==='hc')document.execCommand('hiliteColor',false,arg);
  else if(k==='fb'){document.execCommand('formatBlock',false,arg==='p'?'div':arg);if(arg==='p'){const r=s.rangeCount?s.getRangeAt(0):null;box.querySelectorAll('*').forEach(n=>{if(r&&!r.intersectsNode(n))return;if(n.style){n.style.fontSize='';n.style.fontFamily='';n.style.lineHeight=''}if(n.tagName==='FONT')n.removeAttribute('size')});box.dispatchEvent(new Event('input',{bubbles:true}))}}
  else if(k==='fs'){try{document.execCommand('styleWithCSS',false,false)}catch(e){}document.execCommand('fontSize',false,arg)}
  else if(k==='bq'){const cur=s.anchorNode&&s.anchorNode.parentElement&&s.anchorNode.parentElement.closest('blockquote');document.execCommand('formatBlock',false,cur?'div':'blockquote')}
  else if(k==='ayah'){document.execCommand('foreColor',false,FC.ayah);document.execCommand('bold')}
  else if(k==='hadith'){document.execCommand('foreColor',false,FC.hadith)}
  else if(k==='hr'){document.execCommand('insertHTML',false,'<hr><div><br></div>')}
  else if(k==='removeFormat'){document.execCommand('removeFormat');document.execCommand('hiliteColor',false,'transparent');document.execCommand('formatBlock',false,'div')}
  else document.execCommand(k);
  if(k==='fc'||k==='hc'||k==='fb'||k==='fs'){view.rtPal='';const w=document.querySelector('.rtw');if(w)w.outerHTML=rtBar()}
  box.dispatchEvent(new Event('input',{bubbles:true}))}
const richView=x=>x.h?x.h:esc(x.text||x.t||'');
const kbCard=x=>`<button class="ncard" data-act="kb-open" ${kbAttr(x)}><span class="nm"><span class="badge done">${esc(x.type)}</span>${inHz(x)?'<span aria-label="في الحفظ">⭐</span>':''}<span class="small muted">${x.by?esc(x.by)+' · ':''}${kbNext(x)}</span></span>${x.ti?`<b class="kti">${esc(x.ti)}</b>`:''}<p>${esc(x.text)}</p>${x.tags.length?`<span class="tagrow">${x.tags.map(s=>`<span class="tg">${esc(s)}</span>`).join('')}</span>`:''}</button>`;
function allTags(){const kb=kbItems(),m=new Map();const add=(s,key)=>{if(!s)return;const o=m.get(s)||{kb:0,notes:0};if(key)o[key]++;m.set(s,o)};
  (db.tags||[]).forEach(s=>add(s));(db.noteCfg.topics||[]).forEach(s=>add(s));kb.forEach(x=>x.tags.forEach(s=>add(s,'kb')));db.notes.forEach(n=>(n.topics||[]).forEach(s=>add(s,'notes')));
  return [...m].map(([s,o])=>({s,...o})).sort((a,b)=>(b.kb+b.notes)-(a.kb+a.notes))}

/* ================= زاد ================= */

function memStats(){const all=kbItems(),hz=all.filter(inHz),R2=db.kbr||{},td=dayKey();let mast=0,learn=0,neu=0,due=0;
  hz.forEach(x=>{const r=R2[kbKey(x)];if(!r||!r.reps)neu++;else if(r.box>=4)mast++;else learn++;if(r&&r.due&&r.due<=td)due++});
  let streak=0;for(let k=td;streak<400;k=shift(k,-1)){const d=(db.kbDay||{})[k];if(d&&Object.keys(d.done||{}).length)streak++;else if(k!==td)break;else{}if(k<'2020')break}
  return {all,hz,mast,learn,neu,due,streak}}
const colOf=k=>{return kbItems().find(x=>kbKey(x)===k)};
const kbAttr=x=>x.nid?`data-n="${x.nid}"`:x.cid?`data-c="${x.cid}"`:x.sid?`data-s="${x.sid}"`:`data-k="${x.k}" data-id="${x.id}" data-f="${x.f}" data-e="${x.eid}"`;
function sessQueue(only){const td=dayKey(),R2=db.kbr||{};
  if(only==='lib'){const L=kbItems().filter(x=>!inHz(x)&&x.k<td).sort((a,b)=>((R2[kbKey(a)]||{}).last||'').localeCompare((R2[kbKey(b)]||{}).last||'')||Math.random()-.5);return {pin:[],due:L,neu:[],q:L.map(kbKey)}}
  const all=only?only:kbItems().filter(inHz);
  const due=all.filter(x=>{const r=R2[kbKey(x)];return r&&r.reps&&r.due<=td}).sort((a,b)=>R2[kbKey(a)].due.localeCompare(R2[kbKey(b)].due));
  const neu=all.filter(x=>!(R2[kbKey(x)]||{}).reps).reverse();
  const pin=only?[]:kbItems().filter(x=>x.pin===td),pk=new Set(pin.map(kbKey)),nd=due.filter(x=>!pk.has(kbKey(x))),nn=neu.filter(x=>!pk.has(kbKey(x)));
  return {pin,due:nd,neu:nn,q:[...pin,...nd,...(only?nn:[])].map(kbKey)}}
function startSess(only,label){if(!only){let ch=0;kbItems().forEach(x=>{if(x.pin===dayKey()&&!inHz(x)){setHz(kbKey(x),true);ch=1}});if(ch)save()}const Q=sessQueue(only);if(!Q.q.length){toast(only==='lib'?'كل عناصر المكتبة في الحفظ':only?'المجموعة فارغة':'لا توجد مراجعة الآن');return}
  view.sess={q:Q.q,i:0,open:false,t0:Date.now(),min:15,stats:{n:0,ok:0},again:{},label:label||(only==='lib'?'مراجعة المكتبة':''),lib:only==='lib'};view.sub='sess';render();scrollTo(0,0)}
function sessClock(){const S=view.sess;if(!S||!S.t0)return '0:00';const t=Math.max(0,Math.floor((Date.now()-S.t0)/1000));return `${Math.floor(t/60)}:${String(t%60).padStart(2,'0')}`}
setInterval(()=>{const el=document.getElementById('sessT');if(el){el.textContent=sessClock();const S=view.sess;if(S&&S.min&&!S.ovr&&Date.now()-S.t0>=S.min*60000){S.ovr=1;toast('خلص وقت المراجعة، تقدر تكمّل أو تنهي');el.style.color='var(--forest)'}}},1000);
function renderSess(){const S=view.sess;if(!S){view.sub=null;return renderZHome()}const map=new Map(kbItems().map(x=>[kbKey(x),x]));
  if(S.wird&&S.i>=S.q.length)return renderWDone();
  const el=Math.floor((Date.now()-S.t0)/60000),over=S.min&&el>=S.min;
  if(S.i>=S.q.length||S.done){const pct=S.stats.n?Math.round(S.stats.ok/S.stats.n*100):0;
    return backTop('انتهت الجلسة','مراجعة','sess-end')+`<section class="card rise sess-end"><div class="prog"><div><b>${num(S.stats.n)}</b><span>راجعت</span></div><div><b>${num(pct,'%')}</b><span>تذكّرت</span></div><div><b>${num(Math.max(1,el))}</b><span>دقيقة</span></div></div><p class="lead" style="text-align:center">${pct>=80?'ما شاء الله، حفظك قوي':'واصل، فالتكرار يثبّت الحفظ'}</p></section>
     <button class="btn block rise" data-act="sess-end">تم</button>${sessQueue().q.length?`<button class="link rise" data-act="sess-go" style="align-self:center">متابعة المراجعة</button>`:''}`}
  if(S.q[S.i].startsWith('N:'))return renderWNew(S);
  const key=S.q[S.i],x=map.get(key);if(!x){S.i++;return renderSess()}const r=(db.kbr||{})[key],isNew=!r||!r.reps;
  const words=x.text.split(/\s+/),hint=words.slice(0,Math.min(8,Math.ceil(words.length/4))).join(' ');
  const nx=[0,1,2,3].map(q=>ivLabel(srsNext(r,q).ivl));
  return `${S.wird?wTop():`<header class="sess-top rise"><button class="iconbtn" data-act="sess-end" aria-label="إنهاء">${ico('x')}</button><div class="meter"><i style="width:${Math.round(S.i/S.q.length*100)}%"></i></div><span class="small muted"><bdi>${S.i+1}</bdi> من <bdi>${S.q.length}</bdi>${S.min?` · ${ico('clock')}<bdi dir="ltr" id="sessT">${sessClock()}</bdi> من <bdi>${S.min}</bdi> د`:''}</span></header>`}
   ${over?'<p class="note-c">انتهى الوقت المحدد. يمكنك المتابعة أو الإنهاء.</p>':''}
   <section class="card sess-card rise"><div class="ch"><span class="badge done">${esc(x.type)}</span>${isNew?'<span class="badge">جديد</span>':''}${x.tags.length?`<span class="small muted">${esc(x.tags.slice(0,2).join(' · '))}</span>`:''}</div>
    ${x.ti?`<h2 class="sess-ti">${esc(x.ti)}</h2>`:''}${S.open?`<div class="rv sess-txt">${richView(x)}</div>${x.ti?'':`<input class="inp" data-act="sess-ti" data-key="${esc(key)}" placeholder="أضف عنوانًا يذكّرك به في المرة القادمة">`}`:x.ti?`<p class="small muted">استحضر النص كاملًا، ثم اضغط «إظهار».</p>`:`<p class="sess-hint">${esc(hint)} …</p><p class="small muted">استحضر النص كاملًا، ثم اضغط «إظهار».</p>`}</section>
   ${S.open?`<div class="rate4 rise">${[['نسيت',0],['صعب',1],['جيد',2],['سهل',3]].map(([l,q])=>`<button data-act="sess-rate" data-v="${q}" class="q${q}"><b>${l}</b><span>${nx[q]}</span></button>`).join('')}</div>`
     :`<button class="btn block rise" data-act="sess-open">إظهار</button>`}`}
const ZT=()=>db.zt||(db.zt={d:{},st:{},n:{},top:[]}),ZTS=['يقين','صلاة','علم وذكر','إكرام','إخلاص','دعوة','تشكيل','مسؤولية'];
let ZB=null,zbTry=false;try{ZB=JSON.parse(localStorage.getItem('zad.bank')||'null')}catch(e){}
async function zbLoad(){try{const r=await fetch('bank.json',{cache:'no-cache'});if(!r.ok)return;const j=await r.json();const ch=!ZB||ZB.v!==j.v||ZB.items.length!==j.items.length;ZB=j;try{localStorage.setItem('zad.bank',JSON.stringify(j))}catch(e){}if(ch&&!sheetEl)bgPaint()}catch(e){}finally{if(!zbTry){zbTry=true;if(!ZB)bgPaint()}}}
if(APP==='zad')setTimeout(zbLoad,300);
const ztSt=id=>(ZT().st[id]||{}).v,ztMap=()=>new Map(((ZB&&ZB.items)||[]).map(x=>[x.id,x]));
let ztDC={n:-1,s:new Set()};
function ztCore(x){const q=[...x.x.matchAll(/[«﴿]([^»﴾]+)[»﴾]/g)].map(m=>m[1]).sort((a,b)=>b.length-a.length)[0];return capWords(q||x.x.split(/\s+/).slice(0,40).join(' '))}
function ztDups(){const mine=new Set(Object.values(ZT().lib||{}).map(l=>l.id)),L=kbItems().filter(y=>!mine.has(y.sid)&&!mine.has(y.nid));if(ztDC.n===L.length)return ztDC.s;
  const W=L.map(y=>capWords((y.ti||'')+' '+y.text)),S=new Set();((ZB&&ZB.items)||[]).forEach(x=>{const A=ztCore(x);if(A.size<4)return;if(W.some(B=>{const m=Math.min(A.size,B.size);if(m<5)return false;let c=0;A.forEach(w=>{if(B.has(w))c++});return c/m>=.7}))S.add(x.id)});ztDC={n:L.length,s:S};return S}
/* ورد اليوم: هدف واحد (جديد + مراجعة). الجديد مزيج من المكتبة والمقترحات، ويُحفظ اختيار اليوم في zt.w[اليوم]={n,r,x,m,u}
   n: 'b:معرّف' من المقترحات أو 'k:مفتاح' من المكتبة · r: مفاتيح المراجعة · x: زيادة فوق الهدف · m: ما أصبح محفوظًا */
const wGoal=()=>({n:5,r:5,...(ZT().g||{})}),wDue=k=>{const R2=db.kbr||{};return kbItems().filter(x=>{const r=R2[kbKey(x)];return inHz(x)&&r&&r.reps&&r.due<=k}).sort((a,b)=>R2[kbKey(a)].due.localeCompare(R2[kbKey(b)].due))};
/* كلما تراكمت المراجعة زاد نصيبها وقلّ الجديد، حتى لا يخرج الورد عن الطاقة */
const wPlan=D=>{const g=wGoal();return {n:D>40?Math.min(1,g.n):D>25?Math.min(3,g.n):g.n,r:Math.min(D,Math.max(g.r,Math.min(g.r*2,Math.ceil(D/3))))}};
const WTOP={'يقين':/يقين/,'صلاة':/صلا/,'علم وذكر':/علم|ذكر/,'إكرام':/إكرام|خلق/,'إخلاص':/إخلاص|نية/,'دعوة':/دعوة/,'تشكيل':/تشكيل|جهاد|تضحية/,'مسؤولية':/مسؤول/};
const wHash=t=>{let h=7;for(let i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;return h};
function wCands(ex){const Z=ZT(),st=Z.st,R2=db.kbr||{},H=HZ(),top=Z.top||[],hit=t=>!top.length||top.some(p=>t.some(s=>s===p||(WTOP[p]&&WTOP[p].test(s)))),D=ztDups(),mine=new Set(Object.values(Z.lib||{}).map(l=>l.id));
  const L=kbItems().map(x=>({x,key:kbKey(x)})).filter(({x,key})=>!(R2[key]||{}).reps&&!ex.has('k:'+key)&&(inHz(key)||(!H[key]&&!['بيان','ملخص'].includes(x.type)&&x.text.length>25&&x.text.length<1200&&!mine.has(x.sid)&&!mine.has(x.nid)))).map(({x,key})=>({id:'k:'+key,t:x.type,s:(x.pin===dayKey()?-9:0)+(inHz(key)?-4:0)+(st['k:'+key]?6:0)+(x.type==='فائدة'?2:0)+(hit(x.tags)?0:1),h:wHash(key)}));
  const B=((ZB&&ZB.items)||[]).map((x,i)=>({x,i})).filter(({x})=>!['l','x'].includes(ztSt(x.id))&&!ex.has('b:'+x.id)&&!D.has(x.id)).map(({x,i})=>({id:'b:'+x.id,t:x.t,s:(ztSt(x.id)==='s'?6:0)+(hit([x.s])?0:1),h:i}));
  const f=(a,b)=>a.s-b.s||a.h-b.h;return {L:L.sort(f),B:B.sort(f)}}
/* يختار n عناصر: ثلاثة من كل خمسة من المكتبة والباقي مقترحات، مع تنويع الأنواع */
function wPick(n,have,ex){const C=wCands(ex),cnt={},out=[];const M=ztMap(),K=new Map(kbItems().map(x=>['k:'+kbKey(x),x.type])),ty=i=>i[0]==='b'?(M.get(i.slice(2))||{}).t:K.get(i);let b=0;have.forEach(i=>{cnt[ty(i)]=(cnt[ty(i)]||0)+1;if(i[0]==='b')b++});
  while(out.length<n){const tot=have.length+out.length,wantB=b<Math.round((tot+1)*.4),A=wantB&&C.B.length?C.B:C.L.length?C.L:C.B;if(!A.length)break;
    const s0=A[0].s,G=A.filter(c=>c.s<=s0+1).slice(0,60);let p=G[0],w=1e9;G.forEach(c=>{const v=(cnt[c.t]||0)*2+(c.s-s0);if(v<w){w=v;p=c}});A.splice(A.indexOf(p),1);out.push(p.id);cnt[p.t]=(cnt[p.t]||0)+1;if(p.id[0]==='b')b++}
  return out}
const wNewOk=(id,k)=>id[0]==='b'?ztSt(id.slice(2))==='l':(((db.kbDay||{})[k]||{}).done||{})[id.slice(2)]!=null,wRevOk=(key,k)=>(((db.kbDay||{})[k]||{}).done||{})[key]!=null;
function wird(){const k=dayKey();if(!ZB&&!zbTry)return null;const Z=ZT(),W=Z.w||(Z.w={}),K=new Set(kbItems().map(kbKey)),M=ztMap(),ok=i=>i[0]==='b'?M.has(i.slice(2)):K.has(i.slice(2));let w=W[k];
  if(!w){const due=wDue(k).map(kbKey),P=wPlan(due.length),pv=Object.keys(W).filter(d=>d<k).sort().pop();
    /* ما بدأ اليوم قبل هذا التحديث، ثم ما لم يكتمل من آخر ورد */
    const n=((Z.d||{})[k]||[]).filter(i=>ztSt(i)==='l').map(i=>'b:'+i).slice(0,P.n);if(pv)W[pv].n.forEach(i=>{if(n.length<P.n&&!n.includes(i)&&!wNewOk(i,pv)&&!(Z.st[i[0]==='b'?i.slice(2):i])&&ok(i)&&!(i[0]==='k'&&((db.kbr||{})[i.slice(2)]||{}).reps))n.push(i)});
    n.push(...wPick(P.n-n.length,n,new Set(n)));const done=Object.keys(((db.kbDay||{})[k]||{}).done||{}).filter(x=>K.has(x)&&(((db.kbr||{})[x]||{}).reps||0)>1);
    w=W[k]={n,r:[...done,...due].slice(0,Math.max(P.r,Math.min(done.length,wGoal().r))),x:[],m:0,u:Date.now()};Object.keys(W).filter(d=>d<shift(k,-120)).forEach(d=>delete W[d]);save();return w}
  const n=w.n.filter(ok),r=w.r.filter(i=>K.has(i));if(n.length!==w.n.length||r.length!==w.r.length){w.r=r;w.n=n.concat(wPick(w.n.length-n.length,n,new Set([...n,...(w.x||[])])));w.u=Date.now();save()}
  const pin=kbItems().filter(x=>x.pin===k).map(kbKey).filter(i=>!w.r.includes(i)&&!w.n.includes('k:'+i)&&!(w.x||[]).includes('k:'+i)&&!wRevOk(i,k));
  if(pin.length){pin.forEach(i=>{if(((db.kbr||{})[i]||{}).reps)w.r.unshift(i);else{const j=w.n.map(y=>!wNewOk(y,k)).lastIndexOf(true);if(j>=0)w.n.splice(j,1);w.n.unshift('k:'+i)}});w.u=Date.now();save()}
  return w}
function wFit(){const k=dayKey(),w=wird();if(!w)return;const P=wPlan(new Set([...w.r,...wDue(k).map(kbKey)]).size),fix=(L,n,ok)=>{const D=L.filter(ok);return D.concat(L.filter(i=>!ok(i))).slice(0,Math.max(n,D.length))};
  w.n=fix(w.n,P.n,i=>wNewOk(i,k));if(w.n.length<P.n)w.n.push(...wPick(P.n-w.n.length,w.n,new Set([...w.n,...(w.x||[])])));
  w.r=fix(w.r,P.r,i=>wRevOk(i,k));wDue(k).map(kbKey).forEach(i=>{if(w.r.length<P.r&&!w.r.includes(i))w.r.push(i)});w.u=Date.now();save()}
function wSt(k){const w=(ZT().w||{})[k];if(!w){const n=Object.keys(((db.kbDay||{})[k]||{}).done||{}).length;return {nd:0,nt:0,rd:n,rt:0,full:false,min:n>0}}
  const nd=w.n.filter(i=>wNewOk(i,k)).length,rd=w.r.filter(i=>wRevOk(i,k)).length,nt=w.n.length,rt=w.r.length;return {nd,nt,rd,rt,xd:(w.x||[]).filter(i=>wNewOk(i,k)).length,m:w.m||0,full:nt+rt>0&&nd>=nt&&rd>=rt,min:nt+rt>0&&(nd>0||!nt)&&(rd>0||!rt)}}
/* الحصيلة ومحطاتها */
const WMS=[10,25,50,100,150,200,300,500,750,1000,1500,2000],wGot=()=>Object.entries(db.kbr||{}).filter(([k,r])=>r.reps&&inHz(k)).length;
function wMile(){const t=wGot(),i=WMS.findIndex(x=>x>t),to=i<0?Math.ceil((t+1)/1000)*1000:WMS[i];return {t,to}}
function wWeek(){const td=dayKey(),s=periodStart(td,'week');let n=0;const D=[0,1,2,3,4,5,6].map(i=>{const k=shift(s,i),S=k<=td?wSt(k):{};if(S.min)n++;return `<div><span class="wd${S.full?' f':S.min?' h':''}${k===td?' n':''}">${S.min?ico('ok'):''}</span>${fmt(k,{weekday:'long'}).replace(/^ال/,'')}</div>`}).join('');
  return `<div class="wrow"><b>هذا الأسبوع</b><span class="small muted"><bdi dir="ltr">${num(n)}/${num(5)}</bdi> أيام</span></div><div class="wweek">${D}</div>`}
const wBar=(d,t)=>`<div class="wbar"><i style="width:${t?Math.min(100,d/t*100):100}%"></i></div>`;
function wirdHero(){const w=wird();if(!w)return '<section class="card whero rise" style="min-height:200px"></section>';const S=wSt(dayKey()),T=S.nt+S.rt,d=S.nd+S.rd,c=2*Math.PI*39,more=S.full?sessQueue().q.length:0;
  if(!T)return `<section class="card rise"><b>ابدأ قائمة حفظك</b><p class="small muted" style="margin:0">أضف ما تريد حفظه بزر +</p></section>`;
  return `<section class="card whero rise"><button class="wset" data-act="zt-set" aria-label="إعدادات الورد">${WSL}</button><div class="wtop"><svg class="wring" viewBox="0 0 92 92" role="img" aria-label="${d} من ${T}"><circle cx="46" cy="46" r="39"/><circle class="fg" cx="46" cy="46" r="39" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-d/T)}" ${d?'':'style="opacity:0"'}/>${S.full?`<path d="M31 47l10 10 20-22"/>`:`<text x="46" y="53" text-anchor="middle">${d}/${T}</text>`}</svg>
   <div class="wnum"><h2>${S.full?'تمّ ورد اليوم':'ورد اليوم'}</h2>${S.nt?`<div class="wrow"><span>جديد</span><bdi dir="ltr">${num(S.nd+S.xd)}/${num(S.nt)}</bdi></div>${wBar(S.nd,S.nt)}`:''}${S.rt?`<div class="wrow"><span>مراجعة</span><bdi dir="ltr">${num(S.rd)}/${num(S.rt)}</bdi></div>${wBar(S.rd,S.rt)}`:''}</div></div>
   ${S.full?`<div class="wmore"><button class="btn ghost" data-act="wd-more">+ جديد آخر</button>${more?`<button class="btn ghost" data-act="sess-go">مراجعة أخرى (${num(more)})</button>`:''}</div>`:`<button class="btn block" data-act="wd-go">${d?'متابعة':'ابدأ'}</button>`}</section>`}
const WSL='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/></svg>';
function wProg(){const M=wMile();return `<section class="card wprog rise">${wWeek()}<hr><div class="wrow"><b>حصيلتي</b><span class="small muted"><bdi dir="ltr">${num(M.t)}/${num(M.to)}</bdi></span></div>${wBar(M.t,M.to)}</section>`}
/* بلّغها اليوم: واحدة مما تعلّمه اليوم، وتُضاف إلى عدّاد الكلام عن الله في وقفة */
function wTell(){const k=dayKey(),w=(ZT().w||{})[k];if(!w)return '';const Z=ZT(),L=[...w.n,...(w.x||[])].filter(i=>wNewOk(i,k)).map(i=>{if(i[0]==='k')return i.slice(2);const l=(Z.lib||{})[i.slice(2)];return l?l.k+'|'+l.id:''}).filter(Boolean),K=new Map(kbItems().map(x=>[kbKey(x),x])),A=L.map(i=>K.get(i)).filter(Boolean),done=(Z.tb||{})[k]||{},left=A.filter(x=>!done[kbKey(x)]),n=Object.keys(done).length;if(!A.length)return '';
  const x=left[(view.wt||0)%Math.max(1,left.length)];
  return `<section class="card wtell rise"><div class="wrow"><span class="eyebrow">بلّغها اليوم</span>${n?`<span class="badge done">✓ ${num(n)}</span>`:''}</div>${x?`<button class="wtx" data-act="kb-open" ${kbAttr(x)}><b>${esc(x.ti||x.text.split(/\s+/).slice(0,9).join(' '))}</b></button><div class="wrow"><button class="btn sm" data-act="wd-told" data-v="${esc(kbKey(x))}">تمّ التبليغ</button>${left.length>1?'<button class="link" data-act="wd-tnext">اختيار غيرها</button>':''}</div>`:''}</section>`}
const wMin=was=>{const S=wSt(dayKey());if(!was&&S.min&&!S.full)toast('حُسب لك هذا اليوم ✓')};
function wTop(){const S=wSt(dayKey()),T=S.nt+S.rt,d=S.nd+S.rd;return `<header class="sess-top rise"><button class="iconbtn" data-act="sess-end" aria-label="إنهاء">${ico('x')}</button><div class="meter"><i style="width:${T?d/T*100:0}%"></i></div><span class="small muted"><bdi dir="ltr">${num(d)}/${num(T)}</bdi></span></header>`}
function startWird(){const k=dayKey(),w=wird();if(!w)return;const N=w.n.filter(i=>!wNewOk(i,k)).map(i=>'N:'+i),V=w.r.filter(i=>!wRevOk(i,k)),q=[];for(let i=0;i<Math.max(N.length,V.length);i++){if(N[i])q.push(N[i]);if(V[i])q.push(V[i])}
  view.sess={q,i:0,open:false,t0:Date.now(),min:0,stats:{n:0,ok:0},again:{},wird:true,was:wSt(k)};view.sub='sess';render();scrollTo(0,0)}
function wItem(id){if(id[0]==='b'){const x=ztMap().get(id.slice(2));return x&&{b:x,type:x.t,ti:x.ti,html:mdHTML(x.x,x.t)}}const x=colOf(id.slice(2));return x&&{x,type:x.type,ti:x.ti,html:richView(x)}}
function renderWNew(S){const id=S.q[S.i].slice(2),o=wItem(id);if(!o||wNewOk(id,dayKey())){S.i++;return renderSess()}const b=o.b;
  return wTop()+`<section class="card sess-card rise"><div class="ch"><span class="badge done">${esc(o.type)}</span><span class="badge">جديد</span>${b?'':`<span class="small muted">من مكتبتك</span>`}</div>${o.ti?`<h2 class="sess-ti">${esc(o.ti)}</h2>`:''}<div class="rv sess-txt">${o.html}</div>
    ${b?`${b.e?`<p class="zt-m"><b>المعنى:</b> ${esc(b.e)}</p>`:''}${b.n?`<p class="zt-m"><b>في المذاهب:</b> ${esc(b.n)}</p>`:''}${b.m?`<p class="zt-m"><b>الرسالة:</b> ${esc(b.m)}</p>`:''}<div class="zt-r">${b.r?`<span class="small muted">${esc(b.r)}</span>`:''}${ztLink(b)}</div>`:''}</section>
   <button class="btn block rise" data-act="wd-ok" data-v="${esc(id)}">حفظتها</button><div class="wskip rise"><button class="link" data-act="wd-skip" data-v="${esc(id)}">تغيير</button>${b?`<button class="link" data-act="wd-del" data-v="${esc(id)}">حذف</button>`:''}</div>`}
function renderWDone(){const k=dayKey(),w=wird(),S=wSt(k),V=view.sess,M=wMile(),got=S.nd+S.xd,hit=WMS.find(x=>x<=M.t&&x>M.t-Math.max(0,got-(V.was.nd+(V.was.xd||0))));
  return `<section class="card wdone rise"><svg viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="36"/><path d="M25 41l10 10 20-22"/></svg><h1 class="title">تمّ ورد اليوم</h1><p class="small muted">${[got&&`${num(got)} جديد`,S.rd&&`${num(S.rd)} مراجعة`,S.m&&`${num(S.m)} أصبح محفوظًا`].filter(Boolean).join(' · ')}</p>${hit?`<span class="badge done wmil">بلغت حصيلتك ${num(hit)}</span>`:''}</section>`+wTell()+wProg()+`<button class="btn block rise" data-act="sess-end">تم</button>`}
function ztLink(x){return x.u?`<a class="link" href="${esc(x.u)}" target="_blank" rel="noopener">${x.t==='قصة'?'اقرأ القصة في حياة الصحابة':x.t==='حديث'?'تحقّق من الحديث في الدرر السنية':'افتح الآية في المصحف'}</a>`:''}
function ztSheet(){openSheet(()=>{const Z=ZT(),M=ztMap(),g=wGoal(),C=wCands(new Set()),X=Object.entries(Z.st).filter(([,v])=>v.v==='x').map(([i])=>M.get(i)).filter(Boolean),st=(k,l)=>`<div class="pset"><span>${l}</span><div class="stp sm"><button class="btn ghost" data-act="wd-g" data-k="${k}" data-n="-1" aria-label="إنقاص">−</button><b>${num(g[k])}</b><button class="btn ghost" data-act="wd-g" data-k="${k}" data-n="1" aria-label="زيادة">+</button></div></div>`;
  return {head:'<h2 class="title">ورد اليوم</h2>',body:`${st('n','جديد')}${st('r','مراجعة')}<div class="fld"><span class="lb">مواضيع الجديد</span><div class="chips">${ZTS.map(t=>`<button class="chip" data-act="zt-top" data-v="${t}" aria-pressed="${(Z.top||[]).includes(t)}">${t}</button>`).join('')}</div></div>
   <div class="fld"><span class="lb">المتبقي</span><span class="small muted">من مكتبتي ${num(C.L.length)} · مقترحات ${num(C.B.length)}</span></div>
   ${X.length?`<div class="fld"><span class="lb">المحذوفة</span>${X.map(x=>`<div class="row-in"><span style="flex:1">${esc(x.t)} · ${esc(x.ti)}</span><button class="link" data-act="zt-undo" data-v="${x.id}">استعادة</button></div>`).join('')}</div>`:''}`,foot:'<button class="btn" data-act="close-sheet">تم</button>'}})}
/* يضيف المقترح إلى المكتبة والحفظ مرة واحدة ويعيد مفتاحه */
function ztLib(x){const Z=ZT(),L=Z.lib||(Z.lib={});if(L[x.id]&&colOf(L[x.id].k+'|'+L[x.id].id))return L[x.id].k+'|'+L[x.id].id;
  const T=allTags().map(t=>t.s).filter(Boolean),nz=t=>t.replace(/^ال/,'').replace(/\s+/g,''),tags=T.filter(t=>nz(t).includes(nz(x.s))||nz(x.s).includes(nz(t))),ex=[['المعنى',x.e],['في المذاهب',x.n],['الرسالة',x.m]].filter(z=>z[1]);
  const t=[mdClean(x.x),...ex.map(([l,v])=>l+': '+v),x.r||''].filter(Boolean).join('\n\n'),h=mdHTML(x.x,x.t)+ex.map(([l,v])=>`<div><br></div><div><b>${l}:</b> ${esc(v)}</div>`).join('')+(x.r?`<div><br></div><div><span style="font-size:.85em;color:#5a675e">${esc(x.r)}</span></div>`:''),o={ts:Date.now(),k:dayKey(),ti:x.ti,by:'',h,src:'',...(x.u?{url:x.u}:{})};
  if(x.t==='مسألة'){const id=uid('n');db.notes.push({id,mosque:curMosque(),text:t,topics:tags,...o});L[x.id]={k:'n',id}}else{db.kb=db.kb||[];const id=uid('kb');db.kb.push({id,type:x.t,t,tags,...o});L[x.id]={k:'s',id}}
  return L[x.id].k+'|'+L[x.id].id}
function pinCard(){const td=dayKey(),P=kbItems().filter(x=>x.pin===td);if(!P.length)return '';return `<section class="rise"><div class="ch"><span class="eyebrow">📌 متفق عليه اليوم</span></div><div class="slot">${P.map(kbCard).join('')}</div></section>`}
const hzSt=x=>{const r=(db.kbr||{})[kbKey(x)];return !r||!r.reps?'جديد':r.box>=4?'محفوظ':'قيد الحفظ'};
function hzList(){const S=memStats(),q=nzS((view.hzQ||'').trim()),qw=q.split(' ').filter(Boolean),
  L=S.hz.filter(x=>(!view.hzT||x.type===view.hzT)&&(!view.hzS||hzSt(x)===view.hzS)&&(!q||(z=>qw.every(w=>z.includes(w)))(nzS([x.ti,x.text,x.tags.join(' '),x.src,x.by].join(' ')))))
   .sort((a,b)=>(HZ()[kbKey(b)].d||'').localeCompare(HZ()[kbKey(a)].d||''));
  return L.length?L.map(kbCard).join(''):'<p class="empty">لا توجد نتائج.</p>'}
function renderZHome(){const S=memStats(),op=view.hzAll||view.hzS||view.hzT||view.hzQ,types=[...new Set(S.hz.map(x=>x.type))],pl=t=>t==='آية'?'آيات':t==='حديث'?'أحاديث':t==='قصة'?'قصص':t;
  return top(fmt(dayKey(),{weekday:'long',day:'numeric',month:'long'}),'الحفظ',gearBtn)+wirdHero()+wTell()+wProg()+pinCard()
   +(S.hz.length?`<section class="rise hzsec"><div class="wrow"><span class="eyebrow">محفوظاتي</span><button class="link" data-act="hz-all">${op?'إخفاء':'عرض الكل'}</button></div>
     <div class="tstrip">${[['محفوظ',S.mast],['قيد الحفظ',S.learn],['جديد',S.neu]].map(([k,n])=>`<button class="tpill" data-act="hz-s" data-v="${k}" aria-pressed="${view.hzS===k}"><b>${num(n)}</b>${k}</button>`).join('')}</div>
     ${op?`${types.length>1?`<div class="tgrid">${types.map(t=>`<button class="chip" data-act="hz-t" data-v="${esc(t)}" aria-pressed="${view.hzT===t}">${esc(pl(t))} · ${num(S.hz.filter(x=>x.type===t).length)}</button>`).join('')}</div>`:''}
     ${S.hz.length>6?`<input class="inp" type="search" data-act="hzq" value="${esc(view.hzQ||'')}" placeholder="ابحث في محفوظاتي">`:''}
     <div class="slot" id="hzlist">${hzList()}</div>`:''}</section>`
   :'')}
function renderCols(){const C=db.cols||[];
  return top(`${num(C.length)} مجموعة`,'المجموعات',gearBtn)+`<div class="list rise">${C.map(c=>`<button class="row" data-act="col-open" data-id="${c.id}"><span class="t"><b>${esc(c.name)}</b><span>${num(c.items.length)} عنصر</span></span>${ico('fwd')}</button>`).join('')||'<p class="empty">جمّع الأحاديث والآيات في مجموعات، زي "ثمرات محبة الله".</p>'}</div>
   <div class="row-in rise"><input class="inp" id="colNew" placeholder="مجموعة جديدة"><button class="btn ghost sm icon" data-act="col-add" aria-label="أضف">${ico('plus')}</button></div>`}
function renderCol(){const c=(db.cols||[]).find(x=>x.id===view.colId);if(!c){view.sub=null;return renderCols()}const O=view.colOrder;
  const its=c.items.map(k=>({k,x:colOf(k)})).filter(o=>o.x);
  return backTop(c.name,`${num(its.length)} عنصر`,'back')+(its.length?`<button class="btn block rise" data-act="col-rev">مراجعة المجموعة</button>`:'')+`<div class="ch rise"><button class="btn ghost sm" data-act="col-pick">${ico('plus')} من المكتبة</button><span class="hd-act">${its.length>1?`<button class="btn ghost sm" data-act="col-order">${O?'خلّصت':'رتّب'}</button>`:''}<button class="ib dz" data-act="col-del" aria-label="امسح المجموعة">${ico('trash')}</button></span></div>
   <div class="ncards rise">${its.map((o,i)=>O?`<div class="check"><div class="t"><span>${esc(o.x.text.slice(0,70))}…</span></div>${mvBtns('col-mv',`data-key="${esc(o.k)}"`,i,its.length)}</div>`:kbCard(o.x)).join('')||'<p class="empty">ضيف من المكتبة.</p>'}</div>`}
function openColPick(){openSheet(()=>{const c=db.cols.find(x=>x.id===view.colId),q=view.pq||'',all=kbItems().filter(x=>!q||x.text.includes(q));
  return {head:`<span class="eyebrow">${esc(c.name)}</span><h2 class="title">اختار من المكتبة</h2>`,body:`<input class="inp" data-act="cpq" placeholder="دوّر" value="${esc(q)}"><div class="list" id="cpl">${colPickList(all,c)}</div>`,foot:'<button class="btn" data-act="close-sheet">تم</button>'}})}
const colPickList=(all,c)=>all.map(x=>{const k=kbKey(x),on=c.items.includes(k);return `<button class="row pk ${on?'on':''}" data-act="col-tog" data-c="${c.id}" data-key="${esc(k)}"><span class="ck">${on?ico('ok'):''}</span><span class="t"><b>${esc(x.text.slice(0,90))}${x.text.length>90?'…':''}</b><span>${esc(x.type)}</span></span></button>`}).join('')||'<p class="empty">المكتبة فاضية.</p>';
/* quiz: hide some words, reveal by tapping, then rate */
function quizPick(){const R2=db.kbr||{},td=dayKey(),A=kbItems().filter(x=>x.text.split(/\s+/).length>5),H=A.filter(inHz),all=H.length?H:A;if(!all.length)return null;
  const sc=x=>{const r=R2[kbKey(x)];return !r?1:r.due<=td?0:2+(r.box||0)};const s=all.slice().sort((a,b)=>sc(a)-sc(b)||Math.random()-.5);return s[Math.floor(Math.random()*Math.min(4,s.length))]}
function openQuiz(key){const x=key?kbItems().find(y=>kbKey(y)===key):quizPick();if(!x){toast('أضف عناصر إلى الحفظ أولًا');return}
  const W=x.text.split(/(\s+)/);let n=0;const hide=W.map((w,i)=>/\S/.test(w)&&w.replace(/[^ء-ي]/g,'').length>3&&((i*7+x.text.length)%10)<3);
  view.qz={key:kbKey(x),W,hide,shown:{}};openSheet(()=>{const q=view.qz;if(!q)return {head:'',body:''};const left=q.hide.filter((h,i)=>h&&!q.shown[i]).length;
    return {head:`<span class="eyebrow">اختبار · ${esc(x.type)}</span><h2 class="title">كمّل من حفظك</h2>`,
     body:`${x.ti?`<b>${esc(x.ti)}</b>`:''}<p class="qz">${q.W.map((w,i)=>q.hide[i]&&!q.shown[i]?`<button class="qb" data-act="qz-rev" data-i="${i}">${'ـ'.repeat(Math.min(8,Math.max(3,w.length)))}</button>`:esc(w)).join('')}</p>
      ${left?`<button class="link" data-act="qz-all" style="align-self:center">إظهار الكل</button>`:`<span class="lb">إلى أي حد تتذكّره؟</span><div class="seg">${[['0','نسيت'],['1','بالعافية'],['2','فاكر كويس']].map(([v,l])=>`<button data-act="kb-rate" data-quiz="1" data-k="${esc(q.key)}" data-v="${v}">${l}</button>`).join('')}</div>`}`,
     foot:'<button class="btn" data-act="quiz" data-key="">آخر</button>'}})}

function renderIlm(){const v=view.ilm||'kb',n=kbItems().length+db.notes.length;
  return top(`${num(n)} عنصر`,APP==='zad'?'المكتبة':'علمي',gearBtn)+(APP==='zad'?renderKB():`<div class="seg-tabs">${[['kb','أحاديث وآيات'],['notes','الفوايد']].map(([x,l])=>`<button data-act="ilm" data-v="${x}" aria-pressed="${v===x}">${l}</button>`).join('')}</div>`+(v==='notes'?renderNotes():renderKB()))}
/* ---------- عنصر واحد من بنك المعرفة ---------- */
const KBT={hadith:'حديث',aya:'آية',qissa:'قصة',sum:'ملخص'},KBT_R={'حديث':'hadith','آية':'aya','قصة':'qissa','ملخص':'sum'},KBTITLE={'حديث':'الحديث','آية':'الآية','قصة':'القصة','ملخص':'الملخص'};
const ZTYPES=()=>db.kbTypes&&db.kbTypes.length?db.kbTypes:['فائدة','حديث','آية','قصة','بيان','ملخص'];
const addSeg=(act,cur)=>{if(APP!=='zad')return `<div class="chips tsel"><button class="chip" aria-pressed="true">خطوة</button><button class="chip" data-act="fq-open">عيب</button></div>`;const t=view.kbn?view.kbn.type:cur==='plan'?'':'';return `<div class="chips tsel">${ZTYPES().map(x=>`<button class="chip" data-act="kbn-type" data-v="${esc(x)}" aria-pressed="${t===x}">${esc(x)}</button>`).join('')}<button class="chip" data-act="kbt-mgr" aria-label="تعديل الأنواع" title="تعديل الأنواع">${ico('pen')}</button></div>`};
function kbRef(r){if(r.n){const n=db.notes.find(x=>x.id===r.n);const o=n&&{get t(){return n.text},set t(v){n.text=v},get h(){return n.h},set h(v){n.h=v},get ti(){return n.ti},set ti(v){n.ti=v},get tags(){return n.topics},set tags(v){n.topics=v},get k(){return n.k},get src(){return n.src},set src(v){n.src=v},get by(){return n.by},set by(v){n.by=v},get pin(){return n.pin},set pin(v){n.pin=v},type:'فائدة'};return {o,save:()=>save(),del:()=>{db.notes=db.notes.filter(x=>x.id!==r.n);save()}}}if(r.c){const o=(db.shared||{})[r.c];return {o,save:()=>{if(o){o._dirty=1;save()}},del:()=>{if(o){o.deleted=true;o._dirty=1;save()}}}}if(r.s){const o=(db.kb||[]).find(x=>x.id===r.s);return {o,save:()=>save(),del:()=>{db.kb=db.kb.filter(x=>x.id!==r.s);save()}}}
  const e=(db.logs[r.k]||{})[r.id];if(!e||!e.a)return {o:null,save(){},del(){}};const arr=kbArr(e.a[r.f]),o=arr.find(x=>x.id===r.e);
  return {o,save:()=>{e.a[r.f]=arr;e.t=Date.now();save()},del:()=>{e.a[r.f]=arr.filter(x=>x.id!==r.e);e.t=Date.now();save()}}}
function tagPick(tags,act,newAct,inputId){const all=[...new Set([...(db.tags||[]),...(db.noteCfg.topics||[]),...tags])];
  return `<div class="tagbox">${all.length?`<div class="tagrow">${all.map(x=>`<button class="chip" data-act="${act}" data-v="${esc(x)}" aria-pressed="${tags.includes(x)}">${esc(x)}</button>`).join('')}</div>`:''}
    <div class="row-in"><input class="inp" id="${inputId}" placeholder="تصنيف جديد، زي: الصبر"><button class="btn ghost sm" data-act="${newAct}">إضافة</button></div></div>`}
function openKBItem(r){view.nextK='kbi';view.kbi=r;view.fix=null;view.kbiTag=false;view.kbn=null;openSheet(()=>{const R2=kbRef(r),o=R2.o;if(!o){closeSheet();return {head:'',body:''}}
  const x=kbItems().find(y=>r.n?y.nid===r.n:r.c?y.cid===r.c:r.s?y.sid===r.s:(y.k===r.k&&y.id===r.id&&y.f===r.f&&y.eid===r.e))||{},type=x.type||o.type,tags=o.tags||[],dk=r.n||r.c||r.s?o.k:r.k;
  return {head:`<span class="eyebrow">${esc(type)} · ${fmt(dk,{weekday:'long',day:'numeric',month:'long'})}</span><h2 class="title">${KBTITLE[type]||esc(type)}</h2>`,
   body:`<div class="airow"><button class="tg add ${inHz(kbKey(x))?'on':''}" data-act="kbi-hz" data-v="${esc(kbKey(x))}">⭐ للحفظ</button><button class="tg add ${o.pin===dayKey()?'on':''}" data-act="kbi-pin">📌 متفق عليه اليوم</button></div><input class="inp ti" data-act="kbi-ti" value="${esc(tiOf(o))}" placeholder="العنوان: جملة تذكّرك بالموضوع">${o.url?`<a class="link" href="${esc(o.url)}" target="_blank" rel="noopener" style="align-self:flex-start">${type==='قصة'?'اقرأ القصة في حياة الصحابة':type==='حديث'?'تحقّق من الحديث في الدرر السنية':'افتح المصدر'}</a>`:''}${richBox('kbi-rich',o)}<div class="airow"><button class="tg add ${view.rt?'on':''}" data-act="rt-tog">${ico('pen')}تنسيق</button><button class="tg add" data-act="fix-run" data-v="kbi">${ico('spark')}تدقيق وإكمال</button><button class="tg add" data-act="rv-open" data-v="kbi">${ico('pen')}تعديل بطلب</button></div>${view.fix&&view.fix.where==='kbi'?'':rvRow('kbi')}${fixBox('kbi')}
    <div class="fld"><span class="lb">التصنيفات</span><div class="tagrow">${tags.map(s=>`<span class="tg">${esc(s)}</span>`).join('')}<button class="tg add" data-act="kbi-tagbox">${ico('tag')}${tags.length?'تعديل':'تصنيف'}</button></div>${view.kbiTag?tagPick(tags,'kbi-tag','kbi-tagnew','kbiTag'):''}</div>
    ${(db.cols||[]).length?`<div class="fld"><span class="lb">المجموعات</span><div class="tagrow">${db.cols.map(c=>`<button class="chip" data-act="col-tog" data-c="${c.id}" data-key="${esc(kbKey(x))}" aria-pressed="${c.items.includes(kbKey(x))}">${esc(c.name)}</button>`).join('')}</div></div>`:''}
    <div class="fld"><span class="lb">المراجعة</span><span class="small muted">${x.k?kbNext(x):''}</span></div>
    <div class="fld">${r.c?'':r.s||r.n?`${r.n||o.type==='فائدة'?`<span class="lb">القائل (اختياري)</span><input class="inp" data-act="kbi-by" value="${esc(o.by||'')}" placeholder="الاسم">`:''}`:`<button class="link" data-act="kbi-day" style="align-self:flex-start">التعليم الانفرادي · ${fmt(dk,{weekday:'long',day:'numeric',month:'long'})} ←</button>`}</div>`,
   foot:`<button class="btn danger icon" data-act="kbi-del" aria-label="امسح">${ico('trash')}</button><button class="btn" data-act="close-sheet">تم</button>`}})}
/* ===== ملاحظات: write fragments, AI completes them, you approve ===== */
const CCK='waqfa.capcur';let capCurV=(()=>{try{return localStorage.getItem(CCK)}catch(e){return null}})();
const setCapCur=v=>{capCurV=v;try{v?localStorage.setItem(CCK,v):localStorage.removeItem(CCK)}catch(e){}};
function capOf(){db.caps=db.caps||[];if(db.cap){const t=(db.cap.t||'').trim();if((t||db.cap.items)&&!(db.gone||{}).caplegacy&&!db.caps.some(x=>x.id==='caplegacy'||((x.t||'').trim()===t&&t))){db.cap.id='caplegacy';db.caps.push(db.cap);if(!db.caps.some(x=>x.id===capCurV))setCapCur('caplegacy')}db.cap=null}
  let c=db.caps.find(x=>x.id===capCurV);if(!c){db.caps=db.caps.filter(x=>(x.t||'').trim()||(x.items||[]).length);c={id:uid('cap'),t:'',src:db.noteCfg.srcs.includes(autoSrc())?autoSrc():'',k:dayKey(),items:null};db.caps.unshift(c);setCapCur(c.id)}return c}
const capList=c=>{const L=(db.caps||[]).filter(x=>x.id!==c.id&&(x.t||'').trim()&&!(x.added&&!(x.items||[]).length));if(!L.length)return '';
  return `<div class="fld"><span class="lb">دروس سابقة</span><div class="list">${L.slice(0,15).map(x=>`<div class="row"><button class="t" data-act="cap-pick" data-v="${x.id}" style="text-align:start"><b>${fmt(x.k,{weekday:'long',day:'numeric',month:'long'})}</b><span>${esc((x.t||'').trim().split('\n')[0].slice(0,60))}</span></button>${capRun_.has(x.id)?'<span class="badge">جارٍ الترتيب…</span>':x.added?`<span class="badge done">اتضاف ${num(x.added)}</span>`:(x.items||[]).length?'<span class="badge part">جاهز للمراجعة</span>':''}${xbtn('cap-del',`data-v="${x.id}"`)}</div>`).join('')}</div></div>`};
const tgtCap=()=>({key:'cap',kind:'ملاحظات من بيان',put:txt=>{const c=capOf();c.t=(c.t||'').trim()?c.t.trim()+'\n'+txt:txt;save();return '#capText'}});
const CONF={own:['done','كما كتبته'],high:['done','موثوق'],medium:['part','غالبًا'],low:['miss','للتحقق']};
/* keep the formatting bar visible above the keyboard */
function rtDock(){const b=document.querySelector('.rtstick'),vv=window.visualViewport,ed=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('.rich');if(!b)return;
  if(!ed||!vv||vv.height>=innerHeight-80){b.classList.remove('dock');b.style.top='';return}
  b.classList.add('dock');b.style.top=(vv.offsetTop+vv.height-b.offsetHeight)+'px'}
if(window.visualViewport){visualViewport.addEventListener('resize',rtDock);visualViewport.addEventListener('scroll',rtDock)}
document.addEventListener('focusin',()=>setTimeout(rtDock,60));document.addEventListener('focusout',()=>setTimeout(rtDock,60));
const capRun_=new Set(),PST={};
function jrnl(c){try{const J=JSON.parse(localStorage.getItem('waqfa.jrnl')||'{}');if((c.t||'').trim()){J[c.id]={t:c.t,src:c.src||'',k:c.k,at:Date.now()}}const ks=Object.keys(J).sort((a,b)=>J[b].at-J[a].at);ks.slice(40).forEach(k=>delete J[k]);localStorage.setItem('waqfa.jrnl',JSON.stringify(J))}catch(e){}}
function jrnlDel(id){try{const J=JSON.parse(localStorage.getItem('waqfa.jrnl')||'{}');delete J[id];localStorage.setItem('waqfa.jrnl',JSON.stringify(J))}catch(e){}}
function jrnlRestore(){try{const J=JSON.parse(localStorage.getItem('waqfa.jrnl')||'{}');let n=0;db.caps=db.caps||[];Object.entries(J).forEach(([id,v])=>{if((db.gone||{})[id])return;const c=db.caps.find(x=>x.id===id);if(!c){db.caps.push({id,t:v.t,src:v.src,k:v.k,items:null});n++}else if((v.t||'').length>(c.t||'').length+20&&!(c.items||[]).length){c.t=v.t;n++}});if(n)save();return n}catch(e){return 0}}
const ITYPES=()=>ZTYPES().filter(t=>!['بيان','ملخص'].includes(t));
const capWords=t=>new Set(nzS(mdClean(t)).replace(/[^\u0621-\u064A\s]/g,' ').split(/\s+/).map(x=>x.replace(/^(وال|بال|فال|كال|لل|ال|و|ف)/,'')).filter(x=>x.length>2));
const capKey=t=>nzS(mdClean(t)).replace(/[^\u0621-\u064A]/g,'').slice(0,28);
const capMap=(x,def)=>({...x,title:mdClean(x.title||''),h:mdHTML(x.text,ZTYPES().includes(x.type)?x.type:def),ah:1,text:mdClean(x.text),type:ZTYPES().includes(x.type)&&!['بيان','ملخص'].includes(x.type)?x.type:def,on:x.confidence!=='low'&&!dupOf(mdClean(x.text))});
function capFill(c){const d=(c.items||[]).find(x=>x.doc);if(!d)return 0;const ks=(c.items||[]).filter(x=>!x.doc&&!x.sum).map(x=>capKey(x.text)),W=(c.items||[]).filter(x=>!x.doc&&!x.sum).map(x=>capWords(x.text)),T=ITYPES();let n=0;
  docText(d).split('\n').map(l=>l.trim()).forEach(l=>{const m=l.match(/^(?:الدعاء\s*[:：]\s*)?([﴿«][^﴾»]{8,}[﴾»])/);if(!m)return;const k=capKey(m[1]);if(!k||ks.some(x=>x.includes(k.slice(0,20))||k.includes(x.slice(0,20))))return;const w=capWords(m[1]);if(w.size&&W.some(S=>{let h=0;w.forEach(t=>{if(S.has(t))h++});return h/w.size>=.6}))return;W.push(w);
    const ty=m[1][0]==='﴿'?'آية':/^«?\s*(اللهم|ربنا|رب )/.test(m[1])&&T.includes('دعاء')?'دعاء':'حديث';ks.push(k);n++;
    c.items.push({type:T.includes(ty)?ty:T[0],title:m[1].replace(/[﴿﴾«»]/g,'').split(/\s+/).slice(0,8).join(' '),text:l.replace(/^الدعاء\s*[:：]\s*/,''),h:mdHTML(l.replace(/^الدعاء\s*[:：]\s*/,'')),confidence:'medium',from:'من البيان المرتّب',on:!dupOf(l)})});return n}
const capMsg=(c,k,t)=>{if(c){c.msg={k,t};save()}if(sheetEl&&sheetRender===capR)paintSheet()};
const capMsgH=c=>c.msg?`<div class="notice ${c.msg.k==='err'?'err':''}"><span>${esc(c.msg.t)}</span><button class="ib" data-act="cap-msgx" aria-label="إخفاء">${ico('x')}</button></div>`:'';
const progD=x=>{x=Math.round(x);return x<60?`<bdi>${x}</bdi> ث`:`<bdi dir="ltr">${Math.floor(x/60)}:${String(x%60).padStart(2,'0')}</bdi> د`};
function prog(key,exp,steps,sm){if(!PST[key])PST[key]=Date.now();setTimeout(tickProg,0);return `<div class="prog ${sm?'sm':''}" data-pk="${key}" data-e="${exp}" data-st="${esc(steps.join('|'))}"><div class="pbar"><i></i></div><div class="pmeta"><span class="pst"></span><span class="ptm"></span></div></div>`}
function tickProg(){document.querySelectorAll('.prog').forEach(p=>{const t0=PST[p.dataset.pk];if(!t0)return;const el=(Date.now()-t0)/1000,e=+p.dataset.e,f=Math.min(.96,1-Math.exp(-el/(e*.5))),st=p.dataset.st.split('|');
  p.querySelector('.pbar i').style.width=(4+f*96).toFixed(1)+'%';p.querySelector('.pst').textContent=el>e*1.3?'يستغرق وقتًا أطول من المعتاد…':st[Math.min(st.length-1,Math.floor(f/.96*st.length))];
  p.querySelector('.ptm').innerHTML=p.classList.contains('sm')?progD(el):`${progD(el)} من حوالي ${progD(e)}`})}
setInterval(tickProg,500);
const capEst=t=>Math.max(30,Math.min(150,Math.round(25+(t||'').length/25)));
function openCap(){view.nextK='cap';(db.caps||[]).forEach(c=>(c.items||[]).forEach(x=>{if(x&&!x.doc&&!x.sum&&/\*\*|==|`/.test((x.text||'')+(x.title||''))){x.h=x.h&&!/\*\*|==/.test(x.h)?x.h:mdHTML(x.text);x.text=mdClean(x.text);x.title=mdClean(x.title||'')}}));view.kbn=null;view.nd=null;view.capEdit=false;openSheet(capR)}
function capR(){const c=capOf(),sum=c.mode==='sum';
  if(capRun_.has(c.id))return {head:`<span class="eyebrow">ملاحظات</span><h2 class="title">${sum?'بيلخّص':'بينظّم ويصحّح'}…</h2>`,body:`<p class="lead">${sum?'بيعمل ملخص مرتب للبيان':'يرتّب كلامك في أقسام، ويصحّح الإملاء، ويُكمل الآيات والأحاديث، دون حذف شيء'}، ويستخرج كل آية وحديث وقصة على حدة.</p>${prog('cap:'+c.id,capEst(c.t),sum?['بيقرأ ملاحظاتك','بيلخّص','بيستخرج الآيات والأحاديث','بيجهّز النتيجة']:['بيقرأ ملاحظاتك','بيرتّب الأقسام','بيصحّح ويكمّل الآيات والأحاديث','بيستخرج النصوص','بيجهّز النتيجة'])}<p class="small muted">يمكنك بدء درس جديد أو الإغلاق، وستظهر النتيجة عند الانتهاء.</p>`,foot:'<button class="btn ghost" data-act="close-sheet">إغلاق</button><button class="btn" data-act="cap-new">+ درس جديد</button>'};
  if(c.items&&c.items.length&&!view.capEdit)return {head:`<span class="eyebrow">راجع قبل الإضافة</span><h2 class="title">${num(c.items.length)} نتائج</h2>`,
    body:`${view.rt?`<div class="rtstick">${rtBar()}</div>`:''}${capMsgH(c)}<p class="small muted">حدّد ما تثق بصحته. وما عليه علامة «للتحقق» راجعه في مصدر موثوق أولًا.</p>${itBusy.has(c.id)?`<div class="notice pnote">${prog('it:'+c.id,40,['بيستخرج الآيات والأحاديث والقصص'])}<span class="small muted">يمكنك إضافة البيان الآن، وستظهر النصوص تحته عند الانتهاء.</span></div>`:c.items.some(x=>x.doc||x.sum)?`<button class="link" data-act="cap-items" style="align-self:flex-start">✦ ${c.items.every(x=>x.doc||x.sum)?'استخراج الآيات والأحاديث':'استخراج الناقص من البيان'}</button>`:''}${c.items.map((x,i)=>{const cf=CONF[x.confidence]||CONF.low;return `<section class="capi ${x.on?'on':''}">
      <div class="ch"><button class="pk-ck" data-act="cap-on" data-i="${i}" aria-label="اختار">${x.on?ico('ok'):''}</button><span class="badge ${x.sum||x.doc?'ink':cf[0]}">${x.sum?'الملخص':x.doc?'البيان مرتّب':cf[1]}</span>
       <select class="inp sm" data-act="cap-type" data-i="${i}">${[...new Set([...ZTYPES(),x.type])].map(o=>`<option ${o===x.type?'selected':''}>${esc(o)}</option>`).join('')}</select></div>
      <input class="inp ti" data-act="cap-ti" data-i="${i}" value="${esc(x.title||'')}" placeholder="العنوان">${view.rt||x.h?richEd('cap-rich',{t:x.text,h:x.h},`data-i="${i}"`):`<textarea class="inp" data-act="cap-txt" data-i="${i}">${esc(x.text||'')}</textarea>`}
      ${x.source?`<span class="small">${esc(x.source)}</span>`:''}${x.note?`<span class="small" style="color:var(--alert)">${esc(x.note)}</span>`:''}
      ${!x.doc&&!x.sum&&dupOf(x.text)?`<span class="small" style="color:var(--alert)">موجود قبل كده: «${esc(tiOf(dupOf(x.text))||'')}»</span>`:''}${x.from&&!x.doc&&!x.sum?`<span class="small muted">كتبت: ${esc(x.from)}</span>`:''}${keepTags(x.tags).length||view.capTagI===i?`<div class="ctags">${(view.capTagI===i?TOPS():keepTags(x.tags)).map(t=>`<button class="tg ${keepTags(x.tags).includes(t)?'on':''}" data-act="cap-tag" data-i="${i}" data-v="${esc(t)}">${esc(t)}</button>`).join('')}</div>`:''}
      <div class="cact"><div class="ctog"><button class="${x.hz||x.pin?'on':''}" data-act="cap-hz" data-i="${i}" aria-pressed="${!!(x.hz||x.pin)}">⭐ للحفظ</button><button class="${x.pin?'on':''}" data-act="cap-pin" data-i="${i}" aria-pressed="${!!x.pin}">📌 متفق عليه اليوم</button></div>
      <div class="ctool"><button data-act="cap-tags" data-i="${i}" class="${view.capTagI===i?'on':''}">${ico('tag')}${view.capTagI===i?'تم':'التصنيف'}</button><button data-act="rt-tog" class="${view.rt?'on':''}">${ico('pen')}تنسيق</button><button data-act="rv-open" data-v="cap:${i}">${ico('spark')}تعديل بطلب</button></div></div>${view.fix&&view.fix.where==='cap:'+i?'':rvRow('cap:'+i)}${fixBox('cap:'+i)}</section>`}).join('')}`,
    foot:`<button class="btn ghost" data-act="cap-drop">تجاهل</button><button class="btn ghost" data-act="cap-back">رجوع</button><button class="btn" data-act="cap-add">إضافة (${num(c.items.filter(x=>x.on).length)})</button>`};
  return {head:'<span class="eyebrow">ملاحظات</span><h2 class="title">دوّن ما تسمعه</h2>',
   body:`${capMsgH(c)}
    <div class="seg"><button data-act="cap-mode" data-v="tidy" aria-pressed="${!sum}">ترتيب كامل</button><button data-act="cap-mode" data-v="sum" aria-pressed="${sum}">تلخيص</button></div>
    <p class="small muted">${sum?'يكتب ملخصًا موجزًا للدرس، ويستخرج النصوص على حدة.':'يبقى كلامك كما هو، مرتّبًا ومصحّحًا، مع إكمال الآيات والأحاديث.'}</p>
    <textarea class="inp" id="capText" data-act="cap-text" style="min-height:220px" placeholder="اكتب زي ما تحب، من غير ترتيب&#10;نقط البيان، أو أطراف أحاديث وآيات&#10;مثلًا: إنما الأعمال&#10;ومن يتق الله يجعل له">${esc(c.t||'')}</textarea>
    <div class="kbt"><div class="airow"><button class="tg add" data-act="cap-ins">${ico('pen')}تعديل بطلب</button></div>${toolsHTML('cap','data-capm="1"')}</div>${view.capIns||c.ins?`<input class="inp" id="capIns" data-act="cap-ins-t" value="${esc(c.ins||'')}" placeholder="مثال: قسّمه حسب الصفات، أو اجعله نقاطًا قصيرة">`:''}
    ${(c.items||[]).length?`<div class="ch"><button class="link" data-act="cap-res">← ارجع للنتيجة (${num(c.items.length)})</button><button class="link danger" data-act="cap-drop">تجاهل النتيجة</button></div>`:''}${(c.t||'').trim()?'<div class="ch"><button class="link" data-act="cap-new">+ درس جديد</button><button class="link danger" data-act="cap-wipe">مسح هذا الدرس</button></div>':''}${capList(c)}`,
   foot:`${splitItems(c.t||'','فائدة').length>1?'<button class="btn ghost" data-act="cap-split">افصلها كما كتبتها</button>':''}<button class="btn" data-act="cap-run">${ico('spark')} ${sum?'لخّص':'ترتيب وتدقيق'}</button>`}}
async function capRun(){const c=capOf(),notes=(($('#capText')||{}).value||c.t||'').trim();c.t=notes;save();if(!notes){toast('اكتب شيئًا أولًا');return}
  if(!auth){toast('سجّل الدخول أولًا من الإعدادات');return}if(!navigator.onLine){toast('لا يوجد اتصال. ما كتبته محفوظ، وتستطيع المتابعة عند عودة الاتصال');return}
  delete c.msg;capRun_.add(c.id);view.capEdit=false;paintSheet();const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),150000);
  try{const r=await afetch(SB+'/functions/v1/ocr',{method:'POST',signal:ac.signal,headers:{},body:JSON.stringify({task:'organize',notes,mode:c.mode==='sum'?'sum':'tidy',topics:TOPS(),types:ITYPES(),ins:(c.ins||'').trim()})});
    const j=await r.json().catch(()=>({}));if(!r.ok||!j.items)throw new Error(r.status===401?'انتهت الجلسة. سجّل الدخول من ⚙︎':j.error==='rate'?'انتظر دقيقة ثم أعد المحاولة':j.error==='limit'?'وصلت إلى الحد اليومي للذكاء الاصطناعي، جرّب غدًا إن شاء الله':j.error==='login'?'سجّل الدخول أولًا لاستخدام الذكاء الاصطناعي':'خدمة الذكاء الاصطناعي مزدحمة حاليًا. ما كتبته محفوظ، حاول بعد قليل');
    if(j.docFailed&&c.mode!=='sum')toast('تعذّر الترتيب هذه المرة، واستُخرجت النصوص فقط. حاول بعد قليل');
    const sm=j.summary&&j.summary.sections&&j.summary.sections.length?[{type:'ملخص',sum:j.summary,title:j.summary.title||'ملخص البيان',text:'',confidence:'high',on:true,from:'كل ملاحظاتك'}]:[];if(sm.length)sm[0].text=capSumText(sm[0]);
    if(j.doc&&j.doc.sections&&j.doc.sections.length&&!((notes||'').trim().length<300&&(j.items||[]).length&&j.doc.sections.reduce((n,x)=>n+(x.lines||[]).length,0)<=3)){const dd={type:'بيان',doc:j.doc,title:j.doc.title||'البيان',confidence:'high',on:true,from:'كل ملاحظاتك'};dd.text=docText(dd);dd.h=docHTML(dd);sm.unshift(dd)}
    const cc=(db.caps||[]).find(x=>x.id===c.id);if(cc&&cc!==c){Object.assign(c,{...cc,items:c.items});db.caps[db.caps.indexOf(cc)]=c}else if(!cc){db.caps=db.caps||[];db.caps.unshift(c)}
    c.items=[...sm,...(j.items||[]).filter(x=>x&&x.text).map(x=>capMap(x,'فائدة'))];capFill(c);save();if(!c.items.length)toast('لم يُعثر على نص واضح');else if(j.itemsFailed)setTimeout(()=>capItems(c.id,notes),50)}
  catch(e){c.msg={k:'err',t:(e.name==='AbortError'?'الخدمة بطيئة حاليًا.':e.message)+' ملاحظاتك محفوظة.'};save()}finally{clearTimeout(tm);capRun_.delete(c.id);delete PST['cap:'+c.id];
    if(sheetEl&&sheetRender===capR){paintSheet();if(capCurV!==c.id&&(c.items||[]).length)toast('نتيجة الدرس السابق جاهزة في «دروس سابقة»')}else if((c.items||[]).length){if(!sheetEl){setCapCur(c.id);openCap()}else toast('اكتمل. افتح + ثم «تدوين درس»')}}}
const itBusy=new Set();
async function capItems(id,notes){const live=()=>(db.caps||[]).find(x=>x.id===id);let c=live();if(!c||itBusy.has(id))return;{const d0=(c.items||[]).find(x=>x.doc);notes=notes||(d0?docText(d0):c.t)}delete c.msg;itBusy.add(id);bgPaint();if(sheetEl&&sheetRender===capR)paintSheet();
  try{const r=await afetch(SB+'/functions/v1/ocr',{method:'POST',headers:{},body:JSON.stringify({task:'organize',part:'items',notes,topics:TOPS(),types:ITYPES()})});const j=await r.json().catch(()=>({}));c=live();if(!c)return;
    if(!r.ok||!j.items){capMsg(c,'err','تعذّر استخراج الآيات والأحاديث هذه المرة، غالبًا بسبب ضغط على خدمة الذكاء الاصطناعي. البيان محفوظ، اضغط «استخراج الآيات والأحاديث» بعد دقيقة.');return}
    const have=(c.items||[]).filter(x=>!x.doc&&!x.sum).map(x=>capKey(x.text));const add=j.items.filter(x=>{if(!x||!x.text)return false;const k=capKey(x.text);if(!k||have.some(h=>h.includes(k.slice(0,20))||k.includes(h.slice(0,20))))return false;have.push(k);return true}).map(x=>capMap(x,'قصة'));
    c.items=[...(c.items||[]),...add];const nn=add.length+capFill(c);capMsg(c,nn?'ok':'err',nn?`اتضاف ${nn} من الآيات والأحاديث والقصص تحت البيان.`:j.items.length?'كل الآيات والأحاديث موجودة بالفعل.':'لم يجد آيات أو أحاديث أو قصص واضحة في الملاحظات.')}
  catch(e){capMsg(live(),'err','تعذّر الاتصال أثناء الاستخراج. البيان محفوظ، اضغط «استخراج الآيات والأحاديث» بعد قليل.')}finally{itBusy.delete(id);delete PST['it:'+id];const x=live();if(x)delete x.itBusy;save();bgPaint();if(sheetEl&&sheetRender===capR)paintSheet()}}
/* ✦ صحّح وكمّل: one item, checked and completed by AI */
async function fixRun(where){const txt=where==='kbn'?(kbnTxt()||'').trim():((kbRef(view.kbi).o||{}).t||'').trim();
  if(!txt){toast('اكتب شيئًا أولًا');return}if(!auth){toast('سجّل الدخول أولًا من الإعدادات');return}if(!navigator.onLine){toast('لا يوجد اتصال بالإنترنت');return}
  if(where==='kbn')view.kbn.t=txt;delete PST.fix;view.fix={where,busy:true};paintSheet();const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),120000);
  try{const r=await afetch(SB+'/functions/v1/ocr',{method:'POST',signal:ac.signal,headers:{},body:JSON.stringify({task:'complete',notes:txt,topics:TOPS(),types:ITYPES()})});
    const j=await r.json().catch(()=>({}));if(!r.ok||!j.items||!j.items.length)throw new Error(r.status===401?'انتهت الجلسة. سجّل الدخول من ⚙︎':j.error==='rate'?'انتظر دقيقة ثم أعد المحاولة':j.error==='limit'?'وصلت إلى الحد اليومي للذكاء الاصطناعي، جرّب غدًا إن شاء الله':j.error==='login'?'سجّل الدخول أولًا لاستخدام الذكاء الاصطناعي':'تعذّر التعرّف عليه. حاول مرة أخرى');
    if(where==='kbn'&&j.items.length>1){const c={id:uid('cap'),t:txt,k:dayKey(),src:view.kbn.src||'',items:j.items.filter(x=>x&&x.text).map(x=>({...capMap(x,ZTYPES().includes(view.kbn.type)?view.kbn.type:'فائدة'),hz:!!view.kbn.hz,pin:!!view.kbn.pin}))};db.caps=[c,...(db.caps||[])];setCapCur(c.id);save();dropDraft();view.fix=null;view.capEdit=false;openCap();toast(`وُجدت ${num(j.items.length)} عناصر منفصلة. راجعها ثم أضفها`);return}
    view.fix={where,res:j.items[0]}}
  catch(e){view.fix=null;toast(e.name==='AbortError'?'الخدمة بطيئة حاليًا. حاول بعد قليل':e.message)}finally{clearTimeout(tm);if(sheetEl)paintSheet()}}
const rvRow=w=>view.rvOpen!==w?'':`<div class="row-in"><input class="inp" id="rvIns" placeholder="اكتب طلبك: اختصر، وسّع، رتّب في نقاط، غيّر العنوان…" enterkeyhint="send"><button class="btn sm" data-act="rv-send" data-v="${w}">إرسال</button></div>`;
function rvText(w){const F=view.fix;if(F&&F.where===w&&F.res)return {t:(F.res.text||'').trim(),ti:F.res.title||'',type:F.res.type||''};if(w==='kbn'){const s=view.kbn;return {t:(kbnTxt()||s.t||'').trim(),ti:(($('#kbnTi')||{}).value||s.ti||'').trim(),type:s.type}}if(w==='kbi'){const o=kbRef(view.kbi).o||{};return {t:(o.t||'').trim(),ti:tiOf(o),type:o.type||''}}const x=capOf().items[+w.slice(4)]||{};return {t:(x.text||'').trim(),ti:x.title||'',type:x.type||''}}
async function rvRun(w){const ins=(($('#rvIns')||{}).value||'').trim();if(!ins){toast('اكتب طلبك أولًا');return}const T=rvText(w);if(!T.t){toast('لا يوجد نص لتعديله');return}if(!auth){toast('سجّل الدخول أولًا من الإعدادات');return}if(!navigator.onLine){toast('لا يوجد اتصال بالإنترنت');return}
  if(w==='kbn')view.kbn.t=T.t;view.rvOpen=null;delete PST.fix;view.fix={where:w,busy:true};paintSheet();const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),120000);
  try{const r=await afetch(SB+'/functions/v1/revise',{method:'POST',signal:ac.signal,headers:{},body:JSON.stringify({text:T.t,title:T.ti,type:T.type,ins})});const j=await r.json().catch(()=>({}));
    if(!r.ok||!j.items||!j.items[0]||!j.items[0].text)throw new Error(r.status===401?'انتهت الجلسة. سجّل الدخول من ⚙︎':j.error==='rate'?'انتظر دقيقة ثم أعد المحاولة':j.error==='limit'?'وصلت إلى الحد اليومي للذكاء الاصطناعي، جرّب غدًا إن شاء الله':j.error==='login'?'سجّل الدخول أولًا لاستخدام الذكاء الاصطناعي':'تعذّر التعديل هذه المرة. حاول مرة أخرى');view.fix={where:w,res:{...j.items[0],type:T.type,source:''},rv:1}}
  catch(e){view.fix=null;toast(e.name==='AbortError'?'الخدمة بطيئة حاليًا. حاول بعد قليل':e.message)}finally{clearTimeout(tm);if(sheetEl)paintSheet()}}
const mdClean=t=>String(t||'').replace(/\*\*(.+?)\*\*/g,'$1').replace(/==(.+?)==/g,'$1').replace(/`([^`\n]+)`/g,'$1').replace(/^[ \t]*[*\-][ \t]+/gm,'• ').replace(/^#+[ \t]*/gm,'').replace(/\n{3,}/g,'\n\n').trim();
const FC={ayah:'#0a6b3a',hadith:'#9a4f0a',say:'#0f6670',src:'#5a675e',hl:'#fbe7c2',hd:'#1c9151'};
function fmtInline(l){let h=esc(String(l));
  h=h.replace(/`([^`\n]+)`/g,'<b>$1</b>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/==(.+?)==/g,`<span style="background-color:${FC.hl}">$1</span>`);h=h.replace(/==|\*\*|`/g,'');
  h=h.replace(/﴿[^﴾]*﴾/g,m=>`<span style="color:${FC.ayah};font-weight:700">${m}</span>`);
  h=h.replace(/«[^»]*»/g,m=>`<span style="color:${FC.hadith}">${m}</span>`);
  h=h.replace(/(&quot;|“)([^"“”<]{2,200}?)(&quot;|”)/g,(m,a,b,c)=>`<span style="color:${FC.say}">${a}${b}${c}</span>`);
  h=h.replace(/\((?:رواه|أخرجه|متفق عليه|صحيح|حسن|سورة|سنن|مسند)[^()]*\)/g,m=>`<span style="color:${FC.src};font-size:.85em">${m}</span>`);
  h=h.replace(/(صلى الله عليه وسلم|ﷺ|عليه السلام|رضي الله (?:عنهما|عنهم|عنها|عنه))/g,m=>`<span style="color:${FC.src}">${m}</span>`);
  return h}
const mdHTML0=t=>String(t||'').replace(/^[ \t]*[*\-][ \t]+/gm,'• ').replace(/^#+[ \t]*/gm,'').replace(/\n{3,}/g,'\n\n').trim().split('\n').map(l=>{const L=l.replace(/\*\*|==/g,'').trim();if(L&&!L.startsWith('•')&&L.length<70&&/[:：]$/.test(L))return `<b style="color:${FC.hd}">${esc(L)}</b>`;return fmtInline(l)}).join('<br>');
const mdHTML=(t,ty)=>{let h=mdHTML0(t);const T=String(t||'');if(ty==='آية'&&!/﴿/.test(T))h=h.split('<br>').map(l=>/^<b style|^\s*$|^<span style="color:#5a675e/.test(l)?l:`<span style="color:${FC.ayah};font-weight:700">${l}</span>`).join('<br>');
  else if((ty==='حديث'||ty==='دعاء')&&!/«/.test(T))h=h.split('<br>').map(l=>/^<b style|^\s*$|^<span style="color:#5a675e/.test(l)||/^\s*(عن|قال|وعن|حدثنا|أخبرنا)\s/.test(l)&&l.length<120?l:`<span style="color:${FC.hadith}">${l}</span>`).join('<br>');
  return h};
function fixBox(where){const F=view.fix;if(!F||F.where!==where)return '';if(F.busy)return prog('fix',25,['بيقرأ النص','بيدقّق','بيكمّل الناقص','بيجهّز النتيجة']);const x=F.res,cf=CONF[x.confidence]||CONF.low;
  return `<section class="capi on"><div class="ch"><span class="badge ${cf[0]}">${cf[1]}</span><span class="small muted">${esc(x.type||'')}</span></div>${x.title?`<b>${esc(x.title)}</b>`:''}<p class="rv">${mdHTML(x.text)}</p>
   ${x.source?`<span class="small">${esc(x.source)}</span>`:''}${x.note?`<span class="small" style="color:var(--alert)">${esc(x.note)}</span>`:''}
   ${rvRow(where)}<div class="ch"><button class="link" data-act="fix-x">تجاهل</button><span class="hd-act"><button class="link" data-act="rv-open" data-v="${where}">تعديل بطلب</button><button class="btn sm" data-act="fix-use">اعتماد</button></span></div></section>`}
function fixUse(){const F=view.fix,x=F&&F.res;if(!x)return;if(F.where.startsWith('cap:')){const it=capOf().items[+F.where.slice(4)];if(it){it.text=mdClean(x.text);it.h=it.doc&&!x.text?it.h:mdHTML(x.text);if(x.title)it.title=x.title;if(x.source&&!it.doc&&!it.sum)it.source=x.source;it.on=true;save()}view.fix=null;paintSheet();toast('تم التعديل');return}const body=mdClean(x.text),src=x.source?`\n(${x.source})`:'';
  const h=mdHTML(x.text)+(x.source?`<br><span style="color:${FC.src};font-size:.85em">(${esc(x.source)})</span>`:'');
  if(F.where==='kbn'){const s=view.kbn;s.t=body+src;s.h=h;if(x.title)s.ti=x.title;if(['حديث','آية','قصة','فائدة'].includes(x.type)&&['حديث','آية','قصة','فائدة'].includes(s.type)&&ZTYPES().includes(x.type))s.type=x.type;if(x.tags&&x.tags.length)s.tags=[...new Set([...(s.tags||[]),...keepTags(x.tags).slice(0,2)])];keepDraft()}
  else{const r=kbRef(view.kbi);if(r.o){r.o.t=body+src;r.o.h=h;if(x.title&&(!r.o.ti||F.rv))r.o.ti=x.title;r.save()}}
  view.fix=null;paintSheet();toast('تم التعديل')}
const docText=x=>mdClean(x.doc.sections.map(s=>(s.heading||'')+'\n'+(s.lines||[]).join('\n')).join('\n\n'));
const docHTML=x=>x.doc.sections.map(s=>{let h=`<h3 style="color:${FC.hd}">${esc(String(s.heading||'').replace(/\*\*|==/g,''))}</h3>`,ul=[];const fl=()=>{if(ul.length){h+='<ul>'+ul.map(l=>`<li>${fmtInline(l)}</li>`).join('')+'</ul>';ul=[]}};
  (s.lines||[]).forEach(l=>{l=String(l).trim();if(!l)return;if(/^[•\-–]\s*/.test(l)){ul.push(l.replace(/^[•\-–]\s*/,''));return}fl();h+=/^[﴿«]/.test(l)?`<blockquote>${fmtInline(l)}</blockquote>`:`<div>${fmtInline(l)}</div>`});fl();return h}).join('');
const capSumText=x=>x.sum.sections.map(s=>(s.heading||'')+'\n'+(s.points||[]).map(p=>'• '+p).join('\n')).join('\n\n');
const nzT=t=>String(t||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[^\u0621-\u064Aa-z0-9]+/gi,'');
const coreT=t=>{t=String(t||'');const m=t.match(/«([\s\S]*)»/)||t.match(/﴿([\s\S]*)﴾/);if(m)t=m[1];t=t.replace(/صلى الله عليه وسلم|رضي الله عنه(ما|ا)?|عليه السلام/g,'');return nzT(t).replace(/^(انما)/,'')};
function simT(a,b){if(!a||!b)return 0;if(a===b)return 1;const [s,l]=a.length<=b.length?[a,b]:[b,a];if(s.length<16)return 0;if(l.includes(s))return 1;let n=0,h=0;for(let i=0;i+10<=s.length;i+=4){n++;if(l.includes(s.slice(i,i+10)))h++}return n?h/n:0}
function dupOf(t,skip,extra,isDoc){const z=coreT(t);if(z.length<8)return null;for(const o of [...(db.kb||[]),...db.notes,...(extra||[])]){if(!o||o.id===skip||(['بيان','ملخص'].includes(o.type)||!!o.big)!==!!isDoc)continue;const y=coreT(o.t??o.text);if(!y)continue;if(y.slice(0,60)===z.slice(0,60)||simT(z,y)>=.6)return o}return null}
function dupAsk(b,t,skip,isDoc){if(b.dataset.dup)return false;const o=dupOf(t,skip,null,isDoc);if(!o)return false;b.dataset.dup=1;toast(`موجود مسبقًا: «${tiOf(o)||(o.text||"").slice(0,40)}». اضغط «حفظ» مرة أخرى للإضافة على أي حال`);return true}
function capAdd(){const c=capOf(),all=(c.items||[]).filter(x=>x.on);if(!all.length){toast('اختر عنصرًا واحدًا على الأقل');return}db.kb=db.kb||[];const k=dayKey();
  const took=[],sel=all.filter(x=>{if(x.doc||x.sum){if(dupOf(x.text,null,took,1))return false;took.push({t:x.text,big:1});return true}if(!(x.text||'').trim()||dupOf(x.text,null,took))return false;took.push({t:x.text});return true}),dup=all.length-sel.length;
  sel.forEach(x0=>{const a0=db.kb.length,b0=db.notes.length;(x=>{if(x.type&&db.kbTypes&&db.kbTypes.length&&!db.kbTypes.includes(x.type))db.kbTypes.push(x.type);
    if(x.doc&&x.text===docText(x)&&!x.h){db.kb.push({id:uid('kb'),ts:Date.now(),k,type:x.type||'بيان',ti:x.title,t:x.text,h:docHTML(x),tags:[],src:c.src||''});return}
    if(x.sum&&x.text===capSumText(x)){db.kb.push({id:uid('kb'),k,type:'ملخص',ti:x.title,t:x.text,h:x.sum.sections.map(s=>`<h3>${esc(s.heading||'')}</h3><ul>${(s.points||[]).map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`).join(''),tags:[],src:c.src||''});return}
    if(x.type==='فائدة'){db.notes.push({id:uid('n'),ts:Date.now(),h:x.h||mdHTML(x.text),k,mosque:curMosque(),text:(x.text||'').trim(),ti:(x.title||'').trim()||(x.text||'').trim().split(/\s+/).slice(0,6).join(' '),src:c.src||'',topics:keepTags(x.tags).slice(0,3)});return}
    const tx=(x.text||'').trim()+(x.source?`\n(${x.source})`:'');db.kb.push({id:uid('kb'),ts:Date.now(),k,type:x.type,ti:(x.title||'').trim()||(x.text||'').trim().split(/\s+/).slice(0,6).join(' '),t:tx,
    h:(x.h||mdHTML(x.text,x.type))+(x.source?`<br><span style="color:${FC.src};font-size:.85em">(${esc(x.source)})</span>`:''),tags:keepTags(x.tags).slice(0,3),src:c.src||''})})(x0);const isN=db.notes.length>b0,o=isN?db.notes[db.notes.length-1]:db.kb.length>a0?db.kb[db.kb.length-1]:null;if(o){if(x0.pin)o.pin=dayKey();if(x0.hz||x0.pin)setHz((isN?'n|':'s|')+o.id,true)}});
  c.items=null;c.added=(c.added||0)+sel.length;setCapCur(null);db.caps=(db.caps||[]).slice(0,30);save();closeSheet();toast(sel.length?`أُضيف ${num(sel.length)} إلى المكتبة${dup?` · ${num(dup)} موجود مسبقًا`:''}`:'كل العناصر موجودة مسبقًا، ولم يُكرَّر شيء')}
function splitItems(tx,def){const M=/^[ \t]*(حديث|قصة|قصه|آية|اية|فائدة)[ \t]*[:：][ \t]*/,fix={'قصه':'قصة','اية':'آية'},out=[];let cur=null;
  const TI=/^[ \t]*(?:ال)?عنوان[ \t]*[:：][ \t]*(.*)$/;let pend='';const empty=c=>c&&!c.lines.join('').trim();
  String(tx||'').split('\n').forEach(l=>{const t=l.match(TI);if(t){const v=t[1].trim();if(empty(cur)&&!cur.ti)cur.ti=v;else pend=v;return}
    const m=l.match(M);if(m){cur={type:fix[m[1]]||m[1],lines:[l.slice(m[0].length)],ti:pend};pend='';out.push(cur)}else{if(!cur||(pend&&!empty(cur))){cur={type:def,lines:[],ti:pend};pend='';out.push(cur)}cur.lines.push(l)}});
  return out.map(c=>{const text=c.lines.join('\n').trim();return {type:ZTYPES().includes(c.type)?c.type:def,text,ti:c.ti||'',title:c.ti||text.split('\n')[0].split(/\s+/).slice(0,8).join(' ')}}).filter(c=>c.text)}
function splitToReview(tx){const s=view.kbn,L=splitItems(tx,s.type);const c={id:uid('cap'),t:tx,k:dayKey(),src:s.src||'',items:L.map(x=>({...x,confidence:'own',from:'',on:!dupOf(x.text),hz:!!s.hz,pin:!!s.pin}))};
  db.caps=[c,...(db.caps||[])];setCapCur(c.id);save();dropDraft();view.capEdit=false;openCap();toast(`فُصلت إلى ${num(L.length)} عناصر كما كتبتها. راجع العناوين ثم أضفها`)}
const typeCount=t=>t==='فائدة'?db.notes.length:(db.kb||[]).filter(x=>x.type===t).length;
function openTypeMgr(){openSheet(()=>({head:'<span class="eyebrow">زاد</span><h2 class="title">الأنواع</h2>',
  body:`<p class="small muted">لا يُحذف نوع يحتوي على عناصر؛ انقلها أو غيّر اسمه أولًا.</p><div class="list">${ZTYPES().map(t=>`<div class="row"><span class="t"><b>${esc(t)}</b><span>${typeCount(t)?num(typeCount(t)):'فاضي'}</span></span>${t==='فائدة'?'':`<button class="link" data-act="ty-ren" data-v="${esc(t)}">اسم</button><button class="link" data-act="ty-del" data-v="${esc(t)}" style="color:var(--alert)">حذف</button>`}</div>`).join('')}</div>
  <div class="row-in"><input class="inp" id="tyNew" placeholder="نوع جديد، مثلًا: معجزات"><button class="btn ghost sm icon" data-act="ty-add" aria-label="أضف">${ico('plus')}</button></div>`,
  foot:'<button class="btn" data-act="ty-done">تم</button>'}))}
function openKBNew(type,text,prev){view.nextK='kbn';view.kbi=null;view.fix=null;view.nd=null;view.kbn=prev?{...prev,type}:{type,t:text||'',tags:[],src:db.noteCfg.srcs.includes(autoSrc())?autoSrc():''};view.kbiTag=false;keepDraft();
  openSheet(()=>{const s=view.kbn;if(!s)return {head:'',body:''};return {head:`<span class="eyebrow">إضافة إلى المكتبة</span><h2 class="title">${{'حديث':'حديث جديد','آية':'آية جديدة','قصة':'قصة جديدة','ملخص':'ملخص درس أو كتاب'}[s.type]||(s.type+' جديد')}</h2>`,
   body:`<button class="caprow" data-act="cap-open">${ico('pen')}<span><b>تدوين درس</b><small>اكتب ما تسمعه كما هو، ويُرتَّب وتُستخرج منه الآيات والأحاديث</small></span>${(db.caps||[]).some(x=>x.id===capCurV&&(x.t||'').trim())?'<span class="badge part">مسودة</span>':''}</button>${(db.caps||[]).filter(x=>(x.items||[]).length).slice(0,3).map(x=>`<button class="caprow pend" data-act="cap-resume" data-v="${x.id}">${ico('spark')}<span><b>نتيجة لم تُضَف بعد · ${num(x.items.length)}</b><small>${esc(((x.items[0]||{}).title||x.t||'').slice(0,60))}</small></span></button>`).join('')}${addSeg('kbn-mode',KBT_R[s.type])}<div class="airow"><button class="tg add ${s.hz?'on':''}" data-act="kbn-hz">⭐ للحفظ</button><button class="tg add ${s.pin?'on':''}" data-act="kbn-pin">📌 متفق عليه اليوم</button></div>${s.multi?`<section class="note-c"><b>النص فيه أكثر من عنصر</b><div class="airow" style="margin-top:8px"><button class="tg add on" data-act="kbn-split">✂ افصلها كما هي</button><button class="tg add" data-act="kbn-one">احفظها عنصرًا واحدًا</button></div><p class="small muted" style="margin:8px 0 0">اكتب «عنوان: …» قبل أي عنصر ليصبح عنوانه.</p></section>`:''}<input class="inp ti" id="kbnTi" data-act="kbn-ti" value="${esc(s.ti||'')}" placeholder="العنوان: جملة تذكّرك بالموضوع">${view.rt?richBox('kbn-rich',{t:s.t,h:s.h},'id="kbnText" style="min-height:140px"'):s.h?richEd('kbn-rich',{t:s.t,h:s.h},'id="kbnText" style="min-height:140px"'):`<textarea class="inp" id="kbnText" data-act="kbn-text" placeholder="${{'حديث':'نص الحديث، وراويه إن عرفته','آية':'الآية، واسم السورة ورقمها','قصة':'القصة باختصار، ومن أي كتاب','ملخص':'اسم الدرس أو الكتاب، وأهم النقاط'}[s.type]||''}" style="min-height:140px">${esc(s.t)}</textarea>`}
    <div class="kbt"><div class="airow"><button class="tg add ${view.rt?'on':''}" data-act="rt-tog">${ico('pen')}تنسيق</button><button class="tg add" data-act="fix-run" data-v="kbn">${ico('spark')}تدقيق وإكمال</button><button class="tg add" data-act="rv-open" data-v="kbn">${ico('pen')}تعديل بطلب</button></div>${toolsHTML('kbn','data-kbn="1"')}</div>${view.fix&&view.fix.where==='kbn'?'':rvRow('kbn')}${fixBox('kbn')}
    <div class="fld"><span class="lb">التصنيفات</span><div class="tagrow">${(s.tags||[]).map(x=>`<span class="tg">${esc(x)}</span>`).join('')}<button class="tg add" data-act="kbi-tagbox">${ico('tag')}${(s.tags||[]).length?'تعديل':'تصنيف'}</button></div>${view.kbiTag?tagPick(s.tags||[],'kbi-tag','kbi-tagnew','kbiTag'):''}</div>
    ${s.type==='فائدة'?`<div class="fld"><span class="lb">القائل (اختياري)</span><input class="inp" data-act="kbn-by" value="${esc(s.by||'')}" placeholder="الاسم"></div>`:''}`,
   foot:'<button class="btn" data-act="kbn-save">حفظ</button>'}});
  setTimeout(()=>{const el=$('#kbnText');el&&!el.value&&el.focus()},350)}
function renderNotes(){const v=view.nview||'days';
  return `
   <button class="btn block" data-act="note-new">+ فائدة جديدة</button><div class="ch"><button class="link" data-act="ncfg">المصادر</button><button class="link" data-act="tagmgr">المواضيع</button></div>
   <input class="inp" type="search" data-act="nsearch" value="${esc(view.nq)}" placeholder="دوّر في فوايدك">
   <div class="seg-tabs">${[['days','بالأيام'],['topic','بالموضوع'],['star','المميّزة']].map(([x,l])=>`<button data-act="nview" data-v="${x}" aria-pressed="${v===x}">${l}</button>`).join('')}</div>
   <div id="nlist">${notesList()}</div>`}
function notesList(){const q=view.nq.trim(),v=view.nview||'days',L=db.notes.filter(n=>!q||n.text.includes(q)||(n.by||'').includes(q)||noteMeta(n).some(x=>x.includes(q))).slice().reverse();
  if(!L.length)return `<p class="empty">${q?'لا توجد نتائج.':'لا توجد فوائد بعد. اضغط "فائدة جديدة"، أو + من تحت من أي شاشة.'}</p>`;
  const G=new Map(),add=(key,n)=>{if(!G.has(key))G.set(key,[]);G.get(key).push(n)};
  if(v==='days')L.forEach(n=>add(n.k||'',n));
  if(v==='topic')L.forEach(n=>((n.topics||[]).length?n.topics:['من غير موضوع']).forEach(x=>add(x,n)));
  if(v==='src')L.forEach(n=>add(n.src||'من غير مصدر',n));
  if(v==='star'){const s=L.filter(n=>n.star);if(!s.length)return '<p class="empty">ميّز فائدة لتظهر هنا.</p>';s.forEach(n=>add('',n))}
  let keys=[...G.keys()];if(v==='topic'||v==='src')keys.sort((x,y)=>G.get(y).length-G.get(x).length);
  return keys.map(key=>{const arr=G.get(key),lab=v==='days'?(key?fmt(key,{weekday:'long',day:'numeric',month:'long'}):'من غير تاريخ')+(arr[0].mosque?' · '+esc(arr[0].mosque):''):esc(key);
    return `<section class="slot">${key||v!=='star'?`<div class="slot-h"><span>${lab}</span><span class="tm">${num(arr.length)}</span></div>`:''}<div class="ncards">${arr.map(noteCard).join('')}</div></section>`}).join('')}
function autoSrc(){return ({fajr:'بيان الفجر',duha:'حلقة التعليم',dhuhr:'حديثين الظهر',asr:'بيان العصر',maghrib:'الترغيب',isha:'بيان العشاء',night:'خاطرة'})[windowNow().key]||''}
/* drafts: what you typed stays until you save it, even if the sheet closes by mistake */
const DRAFT='waqfa.draft';
const getDraft=()=>{try{return JSON.parse(localStorage.getItem(DRAFT)||'null')}catch(e){return null}};
function keepDraft(){try{const n=view.nd,k=view.kbn;
  if(n&&!n.id&&((n.text||'').trim()||(n.by||'').trim()))localStorage.setItem(DRAFT,JSON.stringify({kind:'nd',v:n}));
  else if(k&&(k.t||'').trim())localStorage.setItem(DRAFT,JSON.stringify({kind:'kbn',v:k}));
  else if((n&&!n.id)||k)localStorage.removeItem(DRAFT)}catch(e){}}
const dropDraft=()=>{try{localStorage.removeItem(DRAFT)}catch(e){}};
let ndT=0;function ndApply(){const s=view.nd;if(!s)return;if(!s.id)return keepDraft();const n=db.notes.find(x=>x.id===s.id);if(!n)return;
  const txt=(s.text||'').trim();if(!txt)return;clearTimeout(ndT);ndT=setTimeout(()=>{Object.assign(n,{text:txt,h:s.h||'',src:s.src,topics:s.topics,by:(s.by||'').trim(),star:s.star});save()},500)}
const draftNote=()=>{const d=getDraft();return d&&d.v?d:null};

function srcPick(v,set,reopen){if(v==='__new'){const n=(prompt('اسم المصدر، مثلًا: مذاكرة')||'').trim();if(n&&!db.noteCfg.srcs.includes(n))db.noteCfg.srcs.push(n);if(n)set(n);save();paintSheet();return true}
  if(v==='__edit'){view.cfgRet=reopen;openNoteCfg();return true}return false}
function openNote(id,quick){const n=id&&db.notes.find(x=>x.id===id);
  let dr=!n&&draftNote();if(dr&&dr.kind==='kbn'){if(APP==='zad')return openKBNew(dr.v.type,dr.v.t,dr.v);dr=null}
  view.nd=n?{id,text:n.text,h:n.h||'',src:n.src||'',topics:[...(n.topics||[])],by:n.by||'',star:!!n.star,mode:'note'}:dr?{...dr.v,quick:!!quick,restored:true}:{text:'',src:db.noteCfg.srcs.includes(autoSrc())?autoSrc():'',topics:[],by:'',star:false,mode:'note',quick:!!quick};if(APP!=='zad'&&!n)view.nd.mode='plan';view.ndTop=false;
  openSheet(()=>{const s=view.nd,cfg=db.noteCfg,chips=(arr,act,on)=>`<div class="chips">${arr.map(o=>`<button class="chip" data-act="${act}" data-v="${esc(o)}" aria-pressed="${on(o)}">${esc(o)}</button>`).join('')}</div>`;
    return {head:`<span class="eyebrow">${n?fmt(n.k,{weekday:'long',day:'numeric',month:'long'})+(n.mosque?' · '+esc(n.mosque):''):'إضافة'}</span><h2 class="title">${n?'الفائدة':s.mode==='plan'?'خطوة في خطة اليوم':'فائدة جديدة'}</h2>`,
     body:(s.quick?`${addSeg('nd-mode',s.mode)}`:'')
      +(s.id||APP!=='zad'?'':`<button class="caprow" data-act="cap-open">${ico('pen')}<span><b>تدوين درس</b><small>اكتب ما تسمعه كما هو، ويُرتَّب وتُستخرج منه الآيات والأحاديث</small></span>${(db.caps||[]).some(x=>x.id===capCurV&&(x.t||'').trim())?'<span class="badge part">مسودة</span>':''}</button>`)+(s.restored?`<div class="ch small"><span class="muted">استعدنا ما كنت تكتبه</span><button class="link" data-act="nd-clear">جديد</button></div>`:'')+(s.id?richBox('nd-rich',{t:s.text,h:s.h}):`<textarea class="inp" data-act="nd-text" id="ndText" placeholder="${s.mode==='plan'?'الخطوة':'الفائدة أو الرسالة'}" style="min-height:130px">${esc(s.text)}</textarea>`)
      +(s.mode==='note'?`
       <div class="fld"><span class="lb">الموضوع</span><div class="tagrow">${s.topics.map(o=>`<span class="tg">${esc(o)}</span>`).join('')}<button class="tg add" data-act="nd-topbox">${ico('tag')}${s.topics.length?'تعديل':'اختار موضوع'}</button></div>${view.ndTop?`<div class="tagbox">${chips(cfg.topics,'nd-top',o=>s.topics.includes(o))}</div>`:''}</div>
       <div class="fld"><span class="lb">القائل (اختياري)</span><input class="inp" data-act="nd-by" value="${esc(s.by)}" placeholder="الاسم"></div>
       <button class="chip" data-act="nd-star" aria-pressed="${s.star}" style="align-self:flex-start">${s.star?'★ مميّزة':'☆ ميّزها'}</button>
       <button class="link" data-act="ncfg" style="align-self:flex-start">+ مصدر أو موضوع</button>
       ${n?'<button class="btn ghost" data-act="nd-plan">+ خطة الغد</button>':''}`:''),
     foot:n?'<button class="btn danger icon" data-act="nd-del" aria-label="امسح">'+ico('trash')+'</button><button class="btn" data-act="nd-save">تم</button>':'<button class="btn" data-act="nd-save">حفظ</button>'}});
  if(!n)setTimeout(()=>{const x=$('#ndText');x&&x.focus()},350)}
function openTagMgr(){view.tagEdit='';openSheet(()=>{const T=allTags();
  return {head:'<span class="eyebrow">علمي</span><h2 class="title">المواضيع والتصنيفات</h2>',
   body:`<p class="small muted">اسم موجود = دمج.</p>
    <div class="list">${T.map(o=>view.tagEdit===o.s?`<div class="tagbox"><input class="inp" id="tagRen" value="${esc(o.s)}"><div class="row-in"><button class="btn sm" data-act="tag-ren" data-v="${esc(o.s)}">حفظ</button><button class="btn ghost sm" data-act="tag-edit" data-v="">إلغاء</button><button class="btn danger sm" data-act="tag-del" data-v="${esc(o.s)}">حذف</button></div></div>`
      :`<button class="row" data-act="tag-edit" data-v="${esc(o.s)}"><span class="t"><b>${esc(o.s)}</b><span>${o.notes?`${num(o.notes)} فائدة`:''}${o.notes&&o.kb?' · ':''}${o.kb?`${num(o.kb)} من الأحاديث والآيات`:''}${!o.notes&&!o.kb?'فاضي':''}</span></span><span class="small muted">تعديل</span></button>`).join('')}</div>
    <div class="row-in"><input class="inp" id="tagAdd" placeholder="موضوع جديد"><button class="btn ghost sm" data-act="tag-add">إضافة</button></div>`,
   foot:'<button class="btn" data-act="close-sheet">تم</button>'}})}
function openNoteCfg(){const back=view.nd&&sheetEl&&!view.cfgRet?view.nd:null;openSheet(()=>{const sec=(key,l)=>`<div class="fld"><span class="lb">${l}</span><div class="chips">${db.noteCfg[key].map((o,i)=>`<span class="tag">${esc(o)}${xbtn('cfg-del',`data-v="${key}" data-i="${i}"`)}</span>`).join('')}</div><div class="row-in"><input class="inp" id="cfg-${key}" placeholder="أضف"><button class="btn ghost sm" data-act="cfg-add" data-v="${key}">إضافة</button></div></div>`;
  return {head:'<span class="eyebrow">طلعت بإيه</span><h2 class="title">المواضيع</h2>',body:sec('topics','المواضيع')+(back?'':'<button class="btn ghost" data-act="tagmgr">دمج وتسمية</button>'),foot:`<button class="btn" data-act="${back||view.cfgRet?'cfg-back':'close-sheet'}">تم</button>`}})}


/* ---------- schedule (جدول اليوم) ---------- */
const an=a=>(ANCH.find(x=>x[0]===a)||['',''])[1];
const durTxt=m=>{const h=Math.floor(m/60),r=m%60;return h?`${num(h)} س${r?` و${num(r)} د`:''}`:`${num(r)} دقيقة`};
const schedStart=(it,P)=>it.anchor==='clock'?it.off:Math.round(P[it.anchor]+it.off);
const anchorText=it=>it.anchor==='clock'?'وقت ثابت':!it.off?`مع ${an(it.anchor)}`:`${it.off>0?'بعد':'قبل'} ${an(it.anchor)} بـ${durTxt(Math.abs(it.off))}`;
const WDS=[[6,'السبت'],[0,'الأحد'],[1,'الاثنين'],[2,'الثلاثاء'],[3,'الأربعاء'],[4,'الخميس'],[5,'الجمعة']],daysTxt=D=>D.length===1?(WDS.find(x=>x[0]===D[0])||[,''])[1]+' فقط':WDS.filter(x=>D.includes(x[0])).map(x=>x[1]).join('، ');
function schedList(k,all){const P=timesFor(k),w=wd(k),fr=w===5;return db.sched.items.map((it,i)=>({...it,...(fr&&it.link==='dhuhr'?{name:'صلاة الجمعة',link:'jumuah'}:{}),i,start:schedStart(it,P)})).filter(it=>all||!it.days||it.days.includes(w)).sort((a,b)=>a.start-b.start)}
function schedNow(){if(!db.sched.on||!db.sched.items.length)return null;const now=new Date(),k=keyOf(now),m=now.getHours()*60+now.getMinutes(),L=schedList(k);
  let cur=null,next=null;for(const it of L){if(it.start<=m)cur=it;else{next=it;break}}
  if(cur&&cur.dur&&m>=cur.start+cur.dur)cur=null;if(!next){for(let j=1;j<=7&&!next;j++){const f=schedList(shift(k,j))[0];if(f)next={...f,start:f.start+1440*j}}}if(!next&&!cur)return null;if(!next)next={name:'—',start:m};return {cur,next,m}}
function schedHero(){const s=activeJ()&&schedNow();if(!s)return '';
  return `<button class="sched" data-act="go" data-v="sched"><span><span class="eyebrow">الآن</span><b>${s.cur?esc(s.cur.name):'وقت حر'}</b>${s.cur&&s.cur.dur?`<span class="small" style="color:rgba(255,255,255,.55)">حتى ${hm(s.cur.start+s.cur.dur)}</span>`:''}</span><span><span class="eyebrow">التالي</span><b>${esc(s.next.name)}</b><span class="cd">بعد ${until(s.next.start-s.m)}</span></span></button>`}

function renderSched(){const k=keyOf(new Date()),s=schedNow(),w=wd(k),L=schedList(k,true);
  let h=backTop('جدول الخروج','الخروج','go-khuruj')+`<section class="card"><div class="fld"><span class="lb">يظهر فوق في يومك</span><div class="seg">${[['1','يظهر'],['0','مخفي']].map(([v,l])=>`<button data-act="sc-on" data-v="${v}" aria-pressed="${db.sched.on===(v==='1')}">${l}</button>`).join('')}</div></div>
   <p class="lead">اضغط أي عمل تعدّله.</p></section>`;
  h+=`<div class="list">${L.map(it=>`<button class="row ${s&&s.cur&&s.cur.i===it.i?'cur':''}${it.days&&!it.days.includes(w)?' na':''}" data-act="sc-open" data-i="${it.i}"><span class="tmc"><b>${hm(it.start)}</b>${it.dur?`<span>${hm(it.start+it.dur)}</span>`:''}</span><span class="t"><b>${esc(it.name)}</b><span>${it.days?esc(daysTxt(it.days))+' · ':''}${anchorText(it)}${it.link&&byId(it.link)?' · مربوط بـ'+esc(byId(it.link).name):''}</span></span>${s&&s.cur&&s.cur.i===it.i?'<span class="badge done">الآن</span>':''}</button>`).join('')}</div>
   <div class="row-in"><button class="btn" data-act="sc-add">+ إضافة عمل</button><button class="btn ghost" data-act="sc-reset">${view.scReset?'متأكد؟':'رجّع الأصلي'}</button></div>`;return h}
function openSchedItem(i){openSheet(()=>{const it=db.sched.items[i];if(!it){closeSheet();return {head:'',body:''}}const P=timesFor(keyOf(new Date())),st=schedStart(it,P),lk=it.link&&byId(it.link);
  return {head:`<span class="eyebrow">جدول الخروج${!it.days||it.days.includes(wd(keyOf(new Date())))?` · اليوم ${hm(st)}`:''}</span><h2 class="title">${esc(it.name)}</h2>`,
   body:`<div class="fld"><span class="lb">الاسم</span><input class="inp" data-act="sc-name" data-i="${i}" value="${esc(it.name)}"></div>
    <div class="fld"><span class="lb">الوقت مربوط بـ</span><select class="inp" data-act="sc-anchor" data-i="${i}">${ANCH.map(([v,l])=>`<option value="${v}"${it.anchor===v?' selected':''}>${l}</option>`).join('')}</select></div>
    ${it.anchor==='clock'?`<div class="fld"><span class="lb">الوقت</span><input class="inp" type="time" data-act="sc-time" data-i="${i}" value="${pad(Math.floor(it.off/60))}:${pad(it.off%60)}"></div>`
     :`<div class="fld"><span class="lb">${it.off<0?'قبل':'بعد'} ${an(it.anchor)} بكم دقيقة</span><div class="stepper"><button class="sb" data-act="sc-inc" data-i="${i}" data-n="-5">−</button><input type="number" inputmode="numeric" data-act="sc-off" data-i="${i}" value="${it.off}"><button class="sb" data-act="sc-inc" data-i="${i}" data-n="5">+</button></div></div>`}
    <div class="fld"><span class="lb">المدة بالدقائق</span><input class="inp" type="number" inputmode="numeric" data-act="sc-dur" data-i="${i}" value="${it.dur||''}" placeholder="حتى العمل التالي"></div>
    <div class="fld"><span class="lb">مربوط بعمل في يومك</span><select class="inp" data-act="sc-link" data-i="${i}"><option value="">لا يوجد</option>${db.deeds.map(d=>`<option value="${d.id}"${it.link===d.id?' selected':''}>${esc(d.name)}</option>`).join('')}</select></div>
    ${lk?`<button class="btn ghost" data-act="sc-deed" data-v="${it.link}">سجّل ${esc(lk.name)}</button>`:''}`,
   foot:`<button class="btn danger icon" data-act="sc-del" data-i="${i}" aria-label="حذف">${ico('trash')}</button><button class="btn" data-act="close-sheet">تم</button>`}})}

/* ---------- cloud sync (Supabase) ---------- */
let auth=null;try{auth=JSON.parse(localStorage.getItem(AK)||'null')}catch(e){}
const sync={state:'idle',msg:'',busy:false};
const saveAuth=()=>{try{auth?localStorage.setItem(AK,JSON.stringify(auth)):localStorage.removeItem(AK)}catch(e){}};
const errAr=m=>/Invalid login/i.test(m)?'الإيميل أو الباسورد غلط.':/not confirmed/i.test(m)?'لم يُؤكَّد البريد بعد. افتح الرسالة واضغط الرابط، ثم عُد واضغط «دخول».':/already registered|duplicate key|users_email/i.test(m)?'هذا البريد مسجّل بالفعل. اضغط "دخول".':/rate limit|too many/i.test(m)?'محاولات كثيرة. انتظر قليلًا ثم حاول مرة أخرى.':/password/i.test(m)?'الباسورد لازم ٦ حروف على الأقل.':/fetch|network/i.test(m)?'لا يوجد اتصال بالإنترنت.':'حصلت مشكلة: '+m;
async function sbAuth(path,body){const r=await fetch(SB+'/auth/v1/'+path,{method:'POST',headers:{apikey:SBK,'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));if(!r.ok)throw Object.assign(new Error(j.msg||j.error_description||j.message||('HTTP '+r.status)),{status:r.status});return j}
function setSession(j){auth={at:j.access_token,rt:j.refresh_token,exp:Date.now()+((j.expires_in||3600)-60)*1000,email:(j.user&&j.user.email)||(auth&&auth.email),uid:(j.user&&j.user.id)||(auth&&auth.uid)};saveAuth()}
const storedAuth=()=>{try{return JSON.parse(localStorage.getItem(AK)||'null')}catch(e){return null}};
async function token(force){if(!force&&Date.now()<auth.exp)return auth.at;const st=storedAuth();if(st&&st.at!==auth.at&&Date.now()<st.exp){auth=st;return auth.at}try{setSession(await sbAuth('token?grant_type=refresh_token',{refresh_token:auth.rt}))}catch(e){if(e.status===400||e.status===401){auth=null;saveAuth();sync.msg='انتهت الجلسة. ادخل تاني.'}throw e}return auth.at}
async function afetch(url,opt={}){const go=async f=>fetch(url,{...opt,headers:{apikey:SBK,Authorization:'Bearer '+(await token(f)),'Content-Type':'application/json',...(opt.headers||{})}});let r=await go();if(r.status===401&&auth)r=await go(true);return r}
async function rest(path,opt={}){const r=await afetch(SB+'/rest/v1/'+path,{...opt,headers:{...(opt.headers||{})}});
  if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error(j.message||('HTTP '+r.status))}return r.status===204?null:r.json().catch(()=>null)}
function mergeDB(a,b){const gone={...(b.gone||{}),...(a.gone||{})},cut=Date.now()-90*864e5;for(const k in gone)if(gone[k]<cut)delete gone[k];const ng=o=>!(o&&gone[o.id]);const m=cp(a),ua=(x=[],y=[])=>{const ids=new Set(x.map(o=>o&&o.id)),yb=new Map((y||[]).map(o=>[o&&o.id,o]));x=x.map(o=>{const r=o&&yb.get(o.id);if(!r)return o;if(o.u||r.u)return (o.u||0)>=(r.u||0)?o:r;const f={...o};for(const k in r)if(f[k]==null||f[k]==='')f[k]=r[k];return f});return x.concat((y||[]).filter(o=>o&&!ids.has(o.id)))};
  MKEYS.forEach(k=>m[k]=ua(a[k]||[],b[k]||[]).filter(ng));m.gone=gone;{const H={...(b.hifz||{})},A=a.hifz||{};for(const k in A){const y=H[k];if(!y||(A[k].t||0)>=(y.t||0))H[k]=A[k]}m.hifz=H}if((b.tagsV||0)>(a.tagsV||0)){m.tags=[...(b.tags||[])];m.noteCfg={...(m.noteCfg||{}),topics:[...((b.noteCfg||{}).topics||[])]};m.tagsV=b.tagsV}else if((a.tagsV||0)>(b.tagsV||0))m.tags=[...(a.tags||[])];else m.tags=[...new Set([...(a.tags||[]),...(b.tags||[])])];
  m.gsecs=ua(a.gsecs,b.gsecs).filter(ng).map(s=>{const o=(b.gsecs||[]).find(x=>x.id===s.id);return o?{...s,items:ua(s.items,o.items).filter(ng)}:s});
  for(const t2 in b.goals||{})m.goals[t2]=ua((a.goals||{})[t2],b.goals[t2]).filter(ng);
  if(b.vows&&(b.vows.u||0)>((a.vows||{}).u||0))m.vows=b.vows;
  if(a.zt||b.zt){const A=a.zt||{},B=b.zt||{},st={...(B.st||{})};for(const i in A.st||{})if(!st[i]||(A.st[i].t||0)>=(st[i].t||0))st[i]=A.st[i];m.zt={d:{...(B.d||{}),...(A.d||{})},st,lib:{...(B.lib||{}),...(A.lib||{})},n:{...(B.n||{}),...(A.n||{})},top:(A.tu||0)>=(B.tu||0)?(A.top||[]):(B.top||[]),tu:Math.max(A.tu||0,B.tu||0),g:((A.g||{}).u||0)>=((B.g||{}).u||0)?A.g:B.g,w:{...(B.w||{})},tb:{...(B.tb||{})}};for(const d in A.w||{}){const y=m.zt.w[d];if(!y||(A.w[d].u||0)>=(y.u||0))m.zt.w[d]=A.w[d]}for(const d in A.tb||{})m.zt.tb[d]={...(m.zt.tb[d]||{}),...A.tb[d]}}
  if(APP==='zad'){const r={...(b.kbr||{})},A=a.kbr||{};for(const k in A){const y=r[k];if(!y||(A[k].last||'')>(y.last||'')||((A[k].last||'')===(y.last||'')&&(A[k].reps||0)>=(y.reps||0)))r[k]=A[k]}m.kbr=r;const D={...(b.kbDay||{})};for(const d in a.kbDay||{}){const x=a.kbDay[d],y=D[d];D[d]=y?{...y,...x,done:{...(y.done||{}),...(x.done||{})}}:x}m.kbDay=D}
  {const T={...(b.talk||{})},A=a.talk||{};for(const d in A)if(!T[d]||(A[d].t||0)>=(T[d].t||0))T[d]=A[d];m.talk=T}if((b.talkGoalU||0)>(a.talkGoalU||0)){m.talkGoal=b.talkGoal;m.talkGoalU=b.talkGoalU}
  for(const k in b.plans||{})m.plans[k]=ua((a.plans||{})[k],b.plans[k]);for(const k in m.plans||{})m.plans[k]=(m.plans[k]||[]).filter(ng);
  for(const k in b.reviews||{})m.reviews[k]={...b.reviews[k],...((a.reviews||{})[k]||{})};
  for(const k in b.logs||{}){const la=m.logs[k]||(m.logs[k]={}),lb=b.logs[k];for(const id in lb){const A=la[id],B=lb[id];if(!A||!B)la[id]=A||B;else if(A.t||B.t){if((B.t||0)>(A.t||0))la[id]=B}else if(JSON.stringify(B).length>JSON.stringify(A).length)la[id]=B}}
  normNotes(m);return m}
const cloudState=()=>!auth?['miss','غير متزامن']:sync.busy?['busy','جارٍ الحفظ…']:!navigator.onLine?['part','دون اتصال']:sync.state==='error'?['miss','مشكلة في الحفظ']:db.meta.dirty?['part','لم يُحفظ بعد']:['done','✓ محفوظ'];
const cloudChip=()=>{const [c,l]=cloudState();return `<span class="badge ${c}" data-cloud>${l}</span>`};
const cloudDot=()=>{const [c,l]=cloudState();return `<i class="cdot ${c}" data-cloud="dot" title="${l}"></i>`};
function paintCloud(){document.querySelectorAll('[data-cloud]').forEach(el=>el.outerHTML=el.dataset.cloud==='dot'?cloudDot():cloudChip())}
function timeAgo(iso){const m=Math.round((Date.now()-Date.parse(iso))/60000);return m<1?'منذ قليل':m<60?`من ${num(m)} دقيقة`:m<1440?`من ${num(Math.round(m/60))} ساعة`:fmt(keyOf(new Date(iso)),{day:'numeric',month:'long'})}
const typing=()=>{const a=document.activeElement;return !!(a&&a.matches&&a.matches('input,textarea,select,[contenteditable="true"]'))};let bgPend=false;
function bgPaint(){if(typing()||sheetEl){bgPend=true;return}bgPend=false;render()}
document.addEventListener('focusout',()=>setTimeout(()=>{if(bgPend&&!typing())bgPaint()},350));
async function syncNow(force){if(!auth||sync.busy)return paintCloud();if(!navigator.onLine){sync.state='offline';return paintCloud()}
  sync.busy=true;paintCloud();let retry=false;
  try{const rows=await rest(`${TBL}?select=data,updated_at&user_id=eq.${auth.uid}`),r=rows&&rows[0];
    if(r&&r.updated_at!==db.meta.base){const rem=migrate(r.data);
      if(db.meta.dirty||!db.meta.base){markGone();db=mergeDB(db,rem);db.meta.dirty=true}else{db=rem;db.meta={...db.meta,dirty:false}}lastIds=idsOf(db);lastSig=sigAll(db);
      db.meta.base=r.updated_at;db.meta.syncedAt=r.updated_at;saveLocal();bgPaint()}
    if(!r||db.meta.dirty){const ed=db.meta.editAt;db.meta.cv=2;
      const out=await rest(TBL+'?on_conflict=user_id&select=updated_at',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=representation'},body:JSON.stringify({user_id:auth.uid,data:db,device:navigator.userAgent.slice(0,90)})});
      const u=out&&out[0]&&out[0].updated_at;if(u){db.meta.base=u;db.meta.syncedAt=u}if(db.meta.editAt===ed)db.meta.dirty=false;
      if(!db.meta.snapAt||Date.now()-db.meta.snapAt>30*60e3){await rest(STBL+'?on_conflict=user_id,day',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({user_id:auth.uid,day:dayKey(),data:db})});db.meta.snapAt=Date.now()}
      saveLocal()}
    sync.state='ok';sync.msg=''}
  catch(e){if(/stale/.test(e.message||'')&&!force){retry=true;db.meta.dirty=true}else{sync.state='error';if(!sync.msg)sync.msg=errAr(e.message)}}
  sync.busy=false;paintCloud();if(retry){setTimeout(()=>syncNow(true),400);return}circleSync();pushInfo();tellSync();if(/^set/.test(view.sub)&&!sheetEl&&!typing())render()}
/* ما بُلّغ من زاد يُضاف إلى عدّاد الكلام عن الله في يومه (z = ما أُضيف من قبل) */
async function tellSync(){if(APP==='zad'||!auth||!navigator.onLine)return;try{const r=await rest(`zad_data?select=tb:data->zt->tb&user_id=eq.${auth.uid}`),T=(r&&r[0]&&r[0].tb)||{},lo=shift(dayKey(),-7);let ch=0;
    for(const k in T){if(k<lo)continue;const n=Object.keys(T[k]||{}).length,o=(db.talk||(db.talk={}))[k]||{n:0},z=o.z||0;if(n!==z){db.talk[k]={...o,n:Math.max(0,(o.n||0)+n-z),z:n,t:Date.now()};ch=1}}if(ch){save();bgPaint()}}catch(e){}}
/* ===== الحلقة: library shared with friends; reviews stay personal ===== */
const myPre=()=>auth?auth.uid.slice(0,8)+':':'';
function myLibrary(){const out={},P=myPre();
  (db.kb||[]).forEach(x=>{if((x.t||'').trim())out[P+'s:'+x.id]={type:x.type,ti:x.ti||'',t:x.t,h:x.h||'',tags:x.tags||[],k:x.k,src:x.src||'',pin:x.pin||''}});
  (db.notes||[]).forEach(n=>{if((n.text||'').trim())out[P+'n:'+n.id]={type:'فائدة',ti:n.ti||'',t:n.text,h:n.h||'',tags:n.topics||[],k:n.k,src:n.src||'',pin:n.pin||''}});
  Object.entries(db.logs||{}).forEach(([k,l])=>Object.entries(l||{}).forEach(([id,e])=>{const d=db.deeds.find(x=>x.id===id);if(!d||!e||!e.a)return;
    fieldsOf(d).filter(f=>f.kb).forEach(f=>kbArr(e.a[f.id]).forEach(o=>{if((o.t||'').trim())out[P+'l:'+k+'|'+id+'|'+f.id+'|'+o.id]={type:f.kb,ti:o.ti||'',t:o.t,h:o.h||'',tags:o.tags||[],k,src:''}}))}));
  return out}
let cBusy=false;
async function circleSync(){if(!auth||!db.circle||cBusy||!navigator.onLine)return;cBusy=true;
  try{const C=db.circle,M=db.cmeta=db.cmeta||{pull:'1970-01-01T00:00:00Z',h:{}},mine=myLibrary(),rows=[],P=myPre();
    Object.entries(mine).forEach(([id,d])=>{const h=JSON.stringify(d);if(M.h[id]!==h){rows.push({circle_id:C.id,id,data:d,deleted:false,author_email:auth.email});M.h[id]=h}});
    Object.keys(M.h).forEach(id=>{if(!mine[id]){rows.push({circle_id:C.id,id,data:{},deleted:true,author_email:auth.email});delete M.h[id]}});
    Object.entries(db.shared||{}).forEach(([id,x])=>{if(x._dirty){const {_dirty,by,byId,...d}=x;rows.push({circle_id:C.id,id,data:d,deleted:!!x.deleted});delete x._dirty}});
    for(let i=0;i<rows.length;i+=200)await rest('circle_items?on_conflict=circle_id,id',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify(rows.slice(i,i+200))});
    const got=await rest(`circle_items?circle_id=eq.${C.id}&updated_at=gt.${encodeURIComponent(M.pull)}&select=id,author_id,author_email,data,deleted,updated_at&order=updated_at.asc&limit=2000`)||[];
    db.shared=db.shared||{};let ch=false;
    got.forEach(r=>{if(r.updated_at>M.pull)M.pull=r.updated_at;
      if(r.id.startsWith(P))return;
      if(r.deleted){if(db.shared[r.id]){delete db.shared[r.id];ch=true}}else{db.shared[r.id]={...r.data,by:(r.author_email||'').split('@')[0],byId:r.author_id};ch=true}});
    if(ch)save();else if(rows.length||got.length)saveLocal();if(ch&&!sheetEl&&!typing())render()}
  catch(e){console.warn('circle',e)}finally{cBusy=false}}
async function circleCall(fn,arg){const r=await afetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{},body:JSON.stringify(arg)});const j=await r.json().catch(()=>({}));if(!r.ok)throw new Error(j.message||'HTTP '+r.status);return j}
async function circleMembers(){if(!db.circle||!auth)return;try{view.cmem=await rest(`circle_members?circle_id=eq.${db.circle.id}&select=email,user_id,joined_at&order=joined_at`);if(view.sub==='settings')render()}catch(e){}}
function circleCard(){if(!auth)return `<section class="card"><h2>الحلقة</h2><p class="small muted">سجّل الدخول أولًا لتذاكر مع صاحبك.</p></section>`;
  const C=db.circle;if(!C)return `<section class="card"><h2>الحلقة</h2><p class="small muted">ما يضيفه أي عضو يظهر للجميع، والمراجعة لكلٍّ على حدة.</p>
   <div class="row-in"><input class="inp" id="cName" placeholder="اسم الحلقة"><button class="btn sm" data-act="c-new">إنشاء رفقة</button></div>
   <div class="row-in"><input class="inp" id="cCode" placeholder="كود من صاحبك" style="text-transform:uppercase" dir="ltr"><button class="btn ghost sm" data-act="c-join">دخول</button></div></section>`;
  if(!view.cmem)circleMembers();
  return `<section class="card"><div class="ch"><h2>${esc(C.name)}</h2><span class="badge done">حلقة</span></div>
   <div class="ch"><span class="small muted">الكود</span><b dir="ltr" style="font-size:22px;letter-spacing:3px">${esc(C.code)}</b><button class="btn ghost sm" data-act="c-share">إرسال</button></div>
   ${(view.cmem||[]).map(m=>`<div class="ch small"><span>${esc((m.email||'').split('@')[0])}${m.user_id===auth.uid?' (انت)':''}</span><span class="muted">${fmt(m.joined_at.slice(0,10),{day:'numeric',month:'short'})}</span></div>`).join('')}
   ${C.owner?`<button class="link danger" data-act="c-leave" style="align-self:flex-start">مغادرة الرفقة</button>`:''}</section>`}
async function doLogin(signup){const email=$('#acc-email').value.trim(),password=$('#acc-pass').value;view.accE=email;view.accP=password;if(!email||password.length<6){toast('أدخل البريد الإلكتروني وكلمة مرور من 6 أحرف على الأقل');return}
  sync.msg='';toast(signup?'بنعمل الحساب…':'بندخّلك…');
  try{let j=await sbAuth(signup?'signup?redirect_to='+encodeURIComponent(location.origin+location.pathname):'token?grant_type=password',{email,password});if(signup&&!j.access_token)j=await sbAuth('token?grant_type=password',{email,password}).catch(()=>j);
    if(j.access_token){view.accE=view.accP='';setSession(j);db.meta.syncedAt=null;db.meta.base=null;toast('أهلًا بك. جارٍ حفظ بياناتك…');await syncNow();toast('تم حفظ بياناتك على الإنترنت')}
    else sync.msg=`بعتنالك إيميل تأكيد على ${email}. افتح الرسالة واضغط الرابط (إن فتح صفحة لا تعمل فتجاهلها)، ثم عُد واضغط "دخول".`}
  catch(e){sync.msg=!signup&&/Invalid login/i.test(e.message)?'البريد أو كلمة المرور غير صحيحة. إن كانت هذه أول مرة، اضغط "حساب جديد".':errAr(e.message)}render()}
/* ================= إشعارات ================= */
const VAPID='BH2hurjoRjJEBmBnNgNNYheLB9QqemRsoqxqagL4MUA_p3WPzczpYxYtBqDQzIt8x1m3DYLoq9MfAIH1lDNngcE',NK='waqfa.ntf.'+APP;
const NDEF=APP==='zad'?{pin:true,zt:'09:00',zte:'02:00',ztr:2}:{wq:'21:30',aft:20,tn:'13:00',pl:'16:00',fd:'16:00',fn:'22:30',fs:45};
let NT=(()=>{try{return JSON.parse(localStorage.getItem(NK)||'null')||{}}catch(e){return {}}})();
const ntSave=()=>{try{localStorage.setItem(NK,JSON.stringify(NT))}catch(e){}};
const pushOK=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window;
const b64u=s=>{const p='='.repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(b,c=>c.charCodeAt(0))};
function pushInfoObj(){const td=dayKey();try{if(APP==='zad'){const S=wird()?wSt(td):null,dueBy={};for(let i=1;i<=7;i++){const d=shift(td,i);dueBy[d]=wPlan(wDue(d).length).r}
    return {zad:{day:td,left:S?S.rt-S.rd:null,dueBy,zt:S?S.nt-S.nd:null}}}
  const L=daily(td),P=timesFor(td),PS=['fajr','dhuhr','asr','maghrib','isha'],pt={},sl={};PS.forEach(x=>{pt[x]=Math.round(P[x]);sl[x]=L.filter(d=>d.slot===x&&!stOf(d,td)).map(d=>dname(d,td)).slice(0,4)});
  const RD=db.deeds.filter(d=>d.on&&d.rem&&d.rem.at),pDone=d=>{const ps=periodStart(td,d.period);for(let x=ps;x<=td;x=shift(x,1))if(stOf(d,x)==='done')return true;return false},rem={},remDays={};
  RD.forEach(d=>{const[h,m]=d.rem.at.split(':').map(Number);rem[d.id]={n:dname(d,td),at:h*60+m,rep:d.rem.rep||0}});
  for(let i=0;i<7;i++){const k=shift(td,i);remDays[k]=RD.filter(d=>d.period?fits(d,k)&&!(i===0?pDone(d):false):fits(d,k)).map(d=>d.id)}
  const fast={};for(let i=0;i<=40;i++){const k=shift(td,i),d=db.deeds.find(d=>d.on&&d.fast&&fits(d,k));if(d)fast[k]={n:dname(d,k),f:Math.round(timesFor(k).fajr)}}
  const pp=pplLeft(),ppl=pp?{v:pp.v.map(p=>p.name),c:pp.c.map(p=>p.name),th:pp.th}:null;
  return {waqfa:{fast,ppl,day:td,rec:L.filter(d=>stOf(d,td)).length,total:L.length,pt,sl,rv:!!(db.reviews[td]||{}).done,rem,remDays,dn:RD.filter(d=>d.period?pDone(d):stOf(d,td)).map(d=>d.id)}}}catch(e){return {}}}
let piLast='';async function pushInfo(){if(!NT.on||!NT.ep||!auth||!navigator.onLine)return;
  if(NT.prefs&&NT.prefs.aft===undefined&&APP!=='zad'){NT.prefs.aft=NDEF.aft;ntSave();try{await rest('push_subs?endpoint=eq.'+encodeURIComponent(NT.ep),{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({prefs:NT.prefs})})}catch(e){}}const info=pushInfoObj(),js=JSON.stringify(info);if(js===piLast)return;
  try{await rest('push_subs?endpoint=eq.'+encodeURIComponent(NT.ep),{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({info,updated_at:new Date().toISOString()})});piLast=js}catch(e){}}
async function ntfOn(){if(!auth){toast('سجّل الدخول الأول من فوق');return}if(!pushOK()){toast('الإشعارات غير متاحة هنا');return}
  let p;try{p=await Notification.requestPermission()}catch(e){p='denied'}if(p!=='granted'){toast('اسمح بالإشعارات أولًا');return render()}
  view.ntBusy=true;render();try{const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(VAPID)});
    const j=sub.toJSON();NT={on:true,ep:j.endpoint,prefs:{...NDEF,...(NT.prefs||{})}};
    await rest('push_subs?on_conflict=endpoint',{method:'POST',headers:{Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({endpoint:j.endpoint,app:APP,p256dh:j.keys.p256dh,auth:j.keys.auth,prefs:NT.prefs,info:pushInfoObj()})});
    ntSave();toast('الإشعارات اشتغلت')}catch(e){toast('تعذّر تشغيل الإشعارات: '+(e.message||e))}view.ntBusy=false;render()}
async function ntfOff(){try{const reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription();if(sub)await sub.unsubscribe()}catch(e){}
  try{if(NT.ep)await rest('push_subs?endpoint=eq.'+encodeURIComponent(NT.ep),{method:'DELETE'})}catch(e){}NT={prefs:NT.prefs};ntSave();render();toast('أُوقفت الإشعارات')}
async function ntfPrefs(){ntSave();render();if(!NT.ep)return;try{await rest('push_subs?endpoint=eq.'+encodeURIComponent(NT.ep),{method:'PATCH',headers:{Prefer:'return=minimal'},body:JSON.stringify({prefs:NT.prefs,sent:{}})})}catch(e){toast('تعذّر حفظ الإعداد، أعد المحاولة')}}
async function ntfTest(){try{const r=await afetch(SB+'/functions/v1/push',{method:'POST',body:JSON.stringify({test:true,app:APP})}),j=await r.json().catch(()=>({}));toast(j.sent?'أُرسل إشعار التجربة، يصل خلال ثوانٍ':'لم يصل. أوقف الإشعارات ثم فعّلها مرة أخرى')}catch(e){toast('تعذّر الإرسال')}}
function ntfCard(){const ios=/iphone|ipad/i.test(navigator.userAgent),standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone;
  if(!pushOK())return `<section class="card"><h2>الإشعارات</h2><p class="small muted">${ios&&!standalone?'افتح التطبيق من أيقونته على الشاشة الرئيسية (لا من سفاري) لتفعيل الإشعارات. يلزم iOS 16.4 أو أحدث.':'الإشعارات غير مدعومة في هذا المتصفح.'}</p></section>`;
  if(Notification.permission==='denied')return `<section class="card"><h2>الإشعارات</h2><p class="small muted">الإشعارات مغلقة من إعدادات الهاتف. افتح الإعدادات ← الإشعارات ← ${APP==='zad'?'زاد':'وقفة'} وفعّلها.</p></section>`;
  if(!NT.on)return `<section class="card"><h2>الإشعارات</h2><button class="btn" data-act="ntf-on" ${view.ntBusy?'disabled':''}>${view.ntBusy?'جارٍ التشغيل…':'تشغيل الإشعارات'}</button></section>`;
  const P={...NDEF,...(NT.prefs||{})},row=(k,lb,sub)=>`<div class="nrow"><span class="t"><b>${lb}</b>${sub?`<span class="small muted">${sub}</span>`:''}</span><span class="nctl">${P[k]?`<input type="time" class="inp sm" data-act="ntf-t" data-k="${k}" value="${esc(P[k])}">`:''}<button class="nsw ${P[k]?'on':''}" data-act="ntf-k" data-k="${k}" role="switch" aria-checked="${!!P[k]}" aria-label="${lb}"><i></i></button></span></div>`;
  return `<section class="card"><h2>الإشعارات</h2>${APP==='zad'?`<div class="nrow nz"><span class="t"><b>المذاكرة والمراجعة</b></span><button class="nsw ${P.zt?'on':''}" data-act="ntf-k" data-k="zt" role="switch" aria-checked="${!!P.zt}" aria-label="المذاكرة والمراجعة"><i></i></button>${P.zt?`<div class="nz3"><label>من<input type="time" class="inp sm" data-act="ntf-t" data-k="zt" value="${esc(P.zt)}"></label><label>إلى<input type="time" class="inp sm" data-act="ntf-t" data-k="zte" value="${esc(P.zte)}"></label><label>كل<select class="inp sm" data-act="ntf-aft" data-k="ztr">${[[1,'ساعة'],[2,'ساعتين'],[3,'3 ساعات'],[4,'4 ساعات']].map(([v,t])=>`<option value="${v}"${+P.ztr===v?' selected':''}>${t}</option>`).join('')}</select></label></div>`:''}</div>`+`<div class="nrow"><span class="t"><b>📌 متفق عليه اليوم</b><span class="small muted">عندما يثبّت أحد من مجموعتك شيئًا</span></span><span class="nctl"><button class="nsw ${P.pin!==false?'on':''}" data-act="ntf-pin" role="switch" aria-checked="${P.pin!==false}" aria-label="متفق عليه اليوم"><i></i></button></span></div>`:`<div class="nrow"><span class="t"><b>بعد كل صلاة</b><span class="small muted">تذكير بتسجيل الصلاة وأعمالها إن لم تُسجَّل</span></span><span class="nctl">${P.aft?`<select class="inp sm" data-act="ntf-aft">${[10,20,30,45,60].map(m=>`<option value="${m}"${+P.aft===m?' selected':''}>بعد ${num(m)} د</option>`).join('')}</select>`:''}<button class="nsw ${P.aft?'on':''}" data-act="ntf-k" data-k="aft" role="switch" aria-checked="${!!P.aft}" aria-label="بعد كل صلاة"><i></i></button></span></div>`+row('pl','الزيارات والاتصالات','كل ساعتين حتى تُتمّها')+row('tn','المهام بلا موعد','مهمة مختلفة كل مرة، مرتين في اليوم')+row('wq','وقفة اليوم','تذكير كل ساعة حتى تُكمل محاسبة الليلة')+(db.deeds.some(d=>d.fast&&d.on)?`<h3 class="nh">الصيام</h3>`+row('fd','قبلها بيوم','')+row('fn','قبل النوم','')+`<div class="nrow"><span class="t"><b>السحور</b></span><span class="nctl">${P.fs?`<select class="inp sm" data-act="ntf-aft" data-k="fs">${[20,30,45,60,90].map(m=>`<option value="${m}"${+P.fs===m?' selected':''}>قبل الفجر ${m} د</option>`).join('')}</select>`:''}<button class="nsw ${P.fs?'on':''}" data-act="ntf-k" data-k="fs" role="switch" aria-checked="${!!P.fs}" aria-label="السحور"><i></i></button></span></div>`:'')}
    <div class="ch"><button class="btn ghost sm" data-act="ntf-test">إرسال إشعار تجربة</button><button class="link danger" data-act="ntf-off">إيقاف الإشعارات</button></div></section>`}
function accountCard(){if(!auth)return `<section class="card"><h2>المزامنة</h2><p class="lead">سجّل الدخول لتُحفظ بياناتك وتجدها على أي جهاز.</p>
   <input class="inp" type="email" id="acc-email" placeholder="البريد الإلكتروني" autocomplete="email" dir="ltr" value="${esc(view.accE||'')}"><input class="inp" type="password" id="acc-pass" placeholder="كلمة المرور (٦ أحرف على الأقل)" autocomplete="current-password" dir="ltr" value="${esc(view.accP||'')}">
   ${sync.msg?`<div class="notice"><span>${esc(sync.msg)}</span></div>`:''}<div class="row-in"><button class="btn" data-act="acc-login">دخول</button><button class="btn ghost" data-act="acc-signup">إنشاء حساب</button></div></section>`;
  return `<section class="card"><div class="ch"><h2>المزامنة</h2>${cloudChip()}</div><p class="lead"><bdi dir="ltr">${esc(auth.email||'')}</bdi>${db.meta.syncedAt?` · آخر حفظ ${timeAgo(db.meta.syncedAt)}`:''}</p>
   <p class="small muted">يُحفظ تلقائيًا، مع نسخة كاملة كل نصف ساعة.</p>${sync.msg?`<div class="notice"><span>${esc(sync.msg)}</span></div>`:''}
   <div class="row-in"><button class="btn" data-act="acc-sync">حفظ الآن</button><button class="btn ghost" data-act="acc-logout">${view.logoutAsk?'متأكد؟':'خروج من الحساب'}</button></div></section>`}
function shrinkImage(file,max=1800,cr=null){return new Promise((res,rej)=>{const url=URL.createObjectURL(file),img=new Image();img.onload=()=>{const r=cr||{x:0,y:0,w:1,h:1},sx=r.x*img.width,sy=r.y*img.height,sw=r.w*img.width,sh=r.h*img.height,s=Math.min(1,max/Math.max(sw,sh)),c=document.createElement('canvas');
  c.width=Math.round(sw*s);c.height=Math.round(sh*s);c.getContext('2d').drawImage(img,sx,sy,sw,sh,0,0,c.width,c.height);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',0.85).split(',')[1])};img.onerror=rej;img.src=url})}
function toolsHTML(key,A){const busy=view.aiBusy&&view.aiBusy.key===key,isRec=rec&&rec.key===key;
  return `<span class="tools">${busy?prog('ai',view.aiBusy.e||20,[view.aiBusy.label],1):isRec?`<span class="busytxt rect" data-rect>0:00</span>`:''}
    <label class="tool ${busy||rec?'off':''}" aria-label="صوّر الصفحة" title="صوّر الصفحة">${ico('cam')}<input type="file" accept="image/*" data-act="ocr" ${A} hidden></label>
    <button class="tool ${isRec?'rec':''} ${busy||(rec&&!isRec)?'off':''}" data-act="mic" ${A} aria-label="${isRec?'وقّف التسجيل':'سجّل بصوتك'}" title="${isRec?'وقّف التسجيل':'سجّل بصوتك'}">${ico(isRec?'stop':'mic')}</button></span>`}
// where the text from a photo or voice goes
const tgtDeed=(d,f)=>({key:d.id+f.id,kind:f.kb,put:txt=>{const e=E(d.id);e.a=e.a||{};const arr=kbArr(e.a[f.id]).filter(o=>(o.t||'').trim()),nid=uid('e');arr.push({id:nid,t:txt});e.a[f.id]=arr;delete e.miss;save();return `[data-act="kbtext"][data-e="${nid}"]`}});
const tgtNew=()=>({key:'kbn',kind:(view.kbn||{}).type,put:txt=>{const s=view.kbn;s.t=(s.t||'').trim()?s.t.trim()+'\n\n'+txt:txt;s.h='';return '#kbnText'}});
let rec=null;
const paintKB=()=>{if(sheetEl)paintSheet();else render()};
const blobB64=blob=>new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(blob)});
async function toWav16k(ab){const AC=window.AudioContext||window.webkitAudioContext,OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;const ac=new AC();
  const audio=await new Promise((res,rej)=>ac.decodeAudioData(ab,res,rej));try{ac.close()}catch(e){}
  const sr=16000,len=Math.max(1,Math.ceil(audio.duration*sr)),off=new OC(1,len,sr),src=off.createBufferSource();src.buffer=audio;src.connect(off.destination);src.start(0);
  const r=await off.startRendering(),ch=r.getChannelData(0),buf=new ArrayBuffer(44+ch.length*2),v=new DataView(buf),ws=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))};
  ws(0,'RIFF');v.setUint32(4,36+ch.length*2,true);ws(8,'WAVE');ws(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);ws(36,'data');v.setUint32(40,ch.length*2,true);
  for(let i=0;i<ch.length;i++){const s=Math.max(-1,Math.min(1,ch[i]));v.setInt16(44+i*2,s<0?s*0x8000:s*0x7fff,true)}return new Blob([buf],{type:'audio/wav'})}
async function sendAI(payload,T,label){if(!auth){toast('سجّل الدخول أولًا من الإعدادات');return}if(!navigator.onLine){toast('لا يوجد اتصال بالإنترنت');return}
  delete PST.ai;view.aiBusy={key:T.key,label,e:payload&&payload.audio?35:20};paintKB();
  const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),130000);
  try{const r=await afetch(SB+'/functions/v1/ocr',{method:'POST',signal:ac.signal,headers:{},body:JSON.stringify({...payload,kind:T.kind})});
    const j=await r.json().catch(()=>({}));
    if(!r.ok)throw new Error(j.error==='no_key'?'مفتاح Gemini غير مضاف في Supabase':j.error==='rate'?'انتظر دقيقة ثم أعد المحاولة':j.error==='limit'?'وصلت إلى الحد اليومي للذكاء الاصطناعي، جرّب غدًا إن شاء الله':j.error==='login'?'سجّل الدخول أولًا لاستخدام الذكاء الاصطناعي':j.error==='key'?'مفتاح Gemini فيه مشكلة':j.error==='too_big'?'التسجيل طويل. اجعله أقل من دقيقتين':j.error==='model'?'الخدمة مزدحمة حاليًا. حاول بعد دقيقة':'حصلت مشكلة. جرّب تاني');
    const txt=(j.text||'').trim();if(!txt||txt==='لا يوجد نص')throw new Error(payload.image?'لم يُعثر على نص واضح. قرّب الكاميرا وحسّن الإضاءة':'لم يُسمع كلام واضح. أعد المحاولة');
    const sel=T.put(txt);view.aiBusy=null;paintKB();const el=document.querySelector(sel);if(el)el.scrollIntoView({block:'center'})
    toast('تم التفريغ. راجعه وعدّل ما يلزم')}
  catch(err){view.aiBusy=null;paintKB();toast(err.name==='AbortError'?'الخدمة بطيئة حاليًا. حاول بعد قليل':err.message||'حدث خطأ غير متوقع')}finally{clearTimeout(tm)}}
function cropPick(file){return new Promise(done=>{const url=URL.createObjectURL(file),ov=document.createElement('div');ov.className='crop';
  ov.innerHTML=`<div class="crop-top"><b>حدّد الجزء المطلوب</b><span>اسحب الأطراف أو حرّك المربع</span></div><div class="crop-stage"><div class="crop-wrap"><img alt=""><div class="crop-box"><i data-h="tl"></i><i data-h="tr"></i><i data-h="bl"></i><i data-h="br"></i></div></div></div><div class="crop-foot"><button class="btn ghost" data-c="x">إلغاء</button><button class="btn ghost" data-c="full">الصورة كاملة</button><button class="btn" data-c="ok">قص واستخراج</button></div>`;
  document.body.appendChild(ov);const img=ov.querySelector('img'),box=ov.querySelector('.crop-box'),wrap=ov.querySelector('.crop-wrap');let r={x:.06,y:.06,w:.88,h:.88},drag=null;
  const paint=()=>{Object.assign(box.style,{left:r.x*100+'%',top:r.y*100+'%',width:r.w*100+'%',height:r.h*100+'%'})};img.onload=paint;img.src=url;
  const fin=v=>{URL.revokeObjectURL(url);ov.remove();done(v)};
  ov.addEventListener('click',e=>{const c=e.target.closest('[data-c]');if(!c)return;const k=c.dataset.c;fin(k==='x'?null:k==='full'?{x:0,y:0,w:1,h:1}:{...r})});
  box.addEventListener('pointerdown',e=>{e.preventDefault();box.setPointerCapture(e.pointerId);drag={h:e.target.dataset.h||'m',sx:e.clientX,sy:e.clientY,r0:{...r},W:wrap.clientWidth,H:wrap.clientHeight}});
  box.addEventListener('pointermove',e=>{if(!drag)return;const dx=(e.clientX-drag.sx)/drag.W,dy=(e.clientY-drag.sy)/drag.H,o=drag.r0,M=.08,cl=(v,a,b)=>Math.max(a,Math.min(b,v));let{x,y,w,h}=o;
    if(drag.h==='m'){x=cl(o.x+dx,0,1-o.w);y=cl(o.y+dy,0,1-o.h)}else{if(drag.h[1]==='l'){x=cl(o.x+dx,0,o.x+o.w-M);w=o.x+o.w-x}if(drag.h[1]==='r')w=cl(o.w+dx,M,1-o.x);if(drag.h[0]==='t'){y=cl(o.y+dy,0,o.y+o.h-M);h=o.y+o.h-y}if(drag.h[0]==='b')h=cl(o.h+dy,M,1-o.y)}
    r={x,y,w,h};paint()});
  const up=()=>{drag=null};box.addEventListener('pointerup',up);box.addEventListener('pointercancel',up)})}
async function ocrImage(file,T){try{const cr=await cropPick(file);if(!cr)return;const image=await shrinkImage(file,1800,cr);await sendAI({image,mime:'image/jpeg'},T,'بيقرا الصفحة…')}catch(e){toast('تعذّر فتح الصورة')}}
async function toggleMic(T){const key=T.key;if(rec&&rec.key===key){rec.mr.stop();return}if(rec)return;
  if(!auth){toast('سجّل الدخول أولًا من الإعدادات');return}if(!navigator.onLine){toast('لا يوجد اتصال بالإنترنت');return}
  if(!navigator.mediaDevices||!window.MediaRecorder){toast('استخدم ميكروفون لوحة المفاتيح');return}
  let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){toast('اسمح باستخدام الميكروفون من الإعدادات');return}
  const mime=['audio/mp4','audio/webm','audio/ogg'].find(m=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||'';
  const mr=new MediaRecorder(stream,mime?{mimeType:mime}:undefined),chunks=[];mr.ondataavailable=ev=>{if(ev.data&&ev.data.size)chunks.push(ev.data)};
  rec={key,mr,start:Date.now()};buzz();
  rec.tick=setInterval(()=>{if(!rec)return;const s=Math.floor((Date.now()-rec.start)/1000),el=document.querySelector('[data-rect]');if(el)el.textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;if(s>=120)rec.mr.stop()},300);
  mr.onstop=async()=>{stream.getTracks().forEach(x=>x.stop());clearInterval(rec.tick);const dur=Date.now()-rec.start;rec=null;buzz();
    const blob=new Blob(chunks,{type:(mr.mimeType||mime||'audio/mp4').split(';')[0]});if(dur<1200||blob.size<1500){toast('التسجيل قصير جدًا');paintKB();return}
    let out=blob;try{out=await toWav16k(await blob.arrayBuffer())}catch(e){out=blob}
    await sendAI({audio:await blobB64(out),mime:out.type||'audio/mp4'},T,'بيكتب كلامك…')};
  mr.start(1000);paintKB()}
function useLocation(){if(!navigator.geolocation){toast('الموقع غير متاح هنا');return}toast('جارٍ تحديد موقعك…');
  navigator.geolocation.getCurrentPosition(p=>{db.settings.loc={lat:+p.coords.latitude.toFixed(4),lng:+p.coords.longitude.toFixed(4),at:dayKey()};db.settings.useLoc=true;save();render();toast('تم ضبط المواقيت على موقعك')},
   ()=>toast('اسمح بالوصول إلى الموقع من الإعدادات'),{timeout:15000,maximumAge:3600e3})}

/* ---------- zad ---------- */
function renderZad(){if(view.zad==='kb')view.zad='goals';const z=view.zad;let h=top('أهدافي',{goals:'الأهداف',duas:'الأدعية',faults:'التزكية'}[z],gearBtn)+`<div class="seg-tabs">${[['goals','الأهداف'],['duas','الأدعية'],['faults','التزكية']].map(([v,t])=>`<button data-act="zad" data-v="${v}" aria-pressed="${z===v}">${t}</button>`).join('')}</div>`;
  return h+(z==='goals'?renderGoals():z==='duas'?renderDuas():renderFaults())}
const metricVal=(m,j,s)=>m==='people'?db.people.filter(p=>p.j===j.id).length:s[m];
const mvBtns=(act,attrs,i,len)=>`<span class="mv"><button data-act="${act}" ${attrs} data-n="-1" ${i?'':'disabled'} aria-label="لفوق">${ico('up')}</button><button data-act="${act}" ${attrs} data-n="1" ${i<len-1?'':'disabled'} aria-label="لتحت">${ico('down')}</button></span>`;
function renderGoals(){const j=activeJ(),gt=view.gtype||(j?j.type:'d40'),s=j&&j.type===gt?jStats(j):null,G=db.goals[gt],O=view.gOrder;
  if(O)return `<div class="ordbar rise"><span>رتّب بالأسهم</span><button class="btn sm" data-act="g-order">انتهيت</button></div>`+db.gsecs.map((sec,si)=>`<section class="card rise"><div class="ch"><h2>${esc(sec.name)}</h2>${mvBtns('gsec-mv',`data-id="${sec.id}"`,si,db.gsecs.length)}</div>${sec.items.map((g,i)=>`<div class="check"><div class="t"><span>${esc(g.text)}</span></div>${mvBtns('goal-mv',`data-w="s:${sec.id}" data-id="${g.id}"`,i,sec.items.length)}</div>`).join('')}</section>`).join('')
    +`<section class="card rise"><div class="ch"><h2>أرقام الخروج</h2></div>${G.map((g,i)=>`<div class="check"><div class="t"><span>${esc(g.text)}</span></div>${mvBtns('goal-mv',`data-w="j:${gt}" data-id="${g.id}"`,i,G.length)}</div>`).join('')}</section>`;
  let h=`<div class="ordbar rise"><span class="small muted">تغيير الترتيب</span><button class="btn ghost sm" data-act="g-order">ترتيب</button></div><section class="card rise"><h2>أرقام الخروج</h2><div class="chips">${Object.entries(JTYPES).map(([id,t])=>`<button class="chip" data-act="gtype" data-v="${id}" aria-pressed="${gt===id}">${t.label}</button>`).join('')}</div>
   ${G.map(g=>{const v=s?metricVal(g.metric,j,s):null;return `<div class="check"><div class="t"><span>${esc(g.text)}</span>${v==null?'<span class="small muted">يُحسب عند بدء هذا الخروج</span>':`<span class="small muted">${num(v)} من ${num(g.target)}</span><div class="meter"><i style="width:${Math.min(100,v/g.target*100)}%"></i></div>`}</div>${xbtn('goal-del',`data-w="j:${gt}" data-id="${g.id}"`)}</div>`}).join('')}
   <div class="row-in"><input class="inp" id="gj-text" placeholder="هدف جديد"></div><div class="row-in"><select class="inp" id="gj-m">${METRICS.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select><input class="inp" type="number" inputmode="numeric" id="gj-t" placeholder="الرقم" style="flex:0 0 90px"><button class="btn sm" data-act="goal-add" data-w="j:${gt}">إضافة</button></div></section>`;
  db.gsecs.forEach(sec=>{const d=sec.items.filter(x=>x.done).length;h+=`<section class="card rise"><div class="ch"><h2>${esc(sec.name)}</h2>${xbtn('gsec-del',`data-id="${sec.id}"`,'حذف القسم')}</div>${sec.items.map(g=>`<div class="check ${g.done?'done':''}">${tick('goal-done',`data-w="s:${sec.id}" data-id="${g.id}"`,g.done)}<div class="t"><span>${esc(g.text)}</span></div>${xbtn('goal-del',`data-w="s:${sec.id}" data-id="${g.id}"`)}</div>`).join('')||'<p class="lead">فارغ.</p>'}
   <div class="row-in"><input class="inp" id="g-${sec.id}" placeholder="هدف جديد"><button class="btn sm" data-act="goal-add" data-w="s:${sec.id}">إضافة</button></div></section>`});
  return h+`<div class="row-in"><input class="inp" id="gsec-new" placeholder="قسم جديد"><button class="btn ghost sm" data-act="gsec-add">إضافة قسم</button></div>`}
/* tags, like Google Keep: several per entry, filter by any of them */
function tagRow(o,A,key){const tg=o.tags||[],open=view.tagFor===key;
  let h=`<div class="tagrow">${tg.map(x=>`<span class="tg">${esc(x)}</span>`).join('')}<button class="tg add" data-act="tag-open" data-key="${esc(key)}">${ico('tag')}${tg.length?'تعديل':'تصنيف'}</button></div>`;
  if(open){const all=[...new Set([...(db.tags||[]),...(db.noteCfg.topics||[]),...tg])];
    h+=`<div class="tagbox">${all.length?`<div class="tagrow">${all.map(x=>`<button class="chip" data-act="tag-tog" ${A} data-e="${o.id}" data-v="${esc(x)}" aria-pressed="${tg.includes(x)}">${esc(x)}</button>`).join('')}</div>`:'<p class="small muted">لا توجد تصنيفات بعد. أضف أول تصنيف.</p>'}
      <div class="row-in"><input class="inp" id="tagnew" placeholder="تصنيف جديد، زي: الصبر"><button class="btn ghost sm" data-act="tag-new" ${A} data-e="${o.id}">إضافة</button></div>
      <button class="link" data-act="tag-open" data-key="" style="align-self:flex-start">تم</button></div>`}
  return h}
function setTag(d,fid,eid,tag,on){const e=E(d.id);e.a=e.a||{};const arr=kbArr(e.a[fid]),o=arr.find(x=>x.id===eid);if(!o)return;
  o.tags=(o.tags||[]).filter(x=>x!==tag);if(on)o.tags.push(tag);db.tags=db.tags||[];if(!db.tags.includes(tag))db.tags.push(tag);e.a[fid]=arr;save()}
const tiOf=o=>{if(!o)return '';if(o.ti)return o.ti;const L=(o.t||'').trim().split('\n');return L.length>1&&L[0].length<=70?L[0].trim():''};
const TOPS=()=>[...new Set([...(db.tags||[]),...((db.noteCfg||{}).topics||[])])],tagNorm=t=>String(t||'').replace(/^[\d٠-٩]+\s*/,'').trim(),keepTags=a=>{const T=TOPS();return [...new Set((a||[]).map(tagNorm).filter(x=>T.includes(x)))]};
function kbItems(){const out=[];Object.keys(db.logs).sort().reverse().forEach(k=>{const l=db.logs[k];for(const id in l){const d=byId(id),e=l[id];if(!d||!e||!e.a)continue;
    fieldsOf(d).filter(f=>f.kb).forEach(f=>kbArr(e.a[f.id]).forEach(o=>{const v=(o.t||'').trim();if(v)out.push({k,id,f:f.id,eid:o.id,type:f.kb,ti:tiOf(o),text:v,h:o.h||'',tags:keepTags(o.tags)})}))}});
  Object.entries(db.shared||{}).forEach(([id,x])=>{if(!x.deleted&&(x.t||'').trim())out.push({k:x.k||'2000-01-01',cid:id,type:x.type,ti:tiOf(x),text:x.t.trim(),h:x.h||'',tags:keepTags(x.tags),src:x.src||'',by:x.by,pin:x.pin||''})});
  (db.notes||[]).forEach(n=>{if((n.text||'').trim())out.push({k:n.k||'2000-01-01',nid:n.id,type:'فائدة',ti:n.ti||'',text:n.text.trim(),h:n.h||'',tags:keepTags(n.topics),src:n.src||'',by:n.by||'',pin:n.pin||'',ts:n.ts||0})});
  (db.kb||[]).forEach(x=>{if((x.t||'').trim())out.push({k:x.k,sid:x.id,type:x.type,ti:tiOf(x),text:x.t.trim(),h:x.h||'',tags:keepTags(x.tags),src:x.src||'',by:x.by||'',pin:x.pin||'',ts:x.ts||0})});
  out.forEach((x,i)=>x._i=i);return out.sort((a,b)=>b.k.localeCompare(a.k)||(b.ts||0)-(a.ts||0)||b._i-a._i)}
/* spaced repetition (Leitner): remembered well -> longer gap, forgot -> back tomorrow */
const KB_INT=[1,1,3,7,14,30,60,120];
const HZ=()=>db.hifz||(db.hifz={}),inHz=x=>!!(HZ()[typeof x==='string'?x:kbKey(x)]||{}).on,setHz=(k,on)=>{HZ()[k]={on,t:Date.now(),d:dayKey()}};
const kbKey=x=>x.nid?`n|${x.nid}`:x.cid?`c|${x.cid}`:x.sid?`s|${x.sid}`:`${x.k}|${x.id}|${x.f}`+(x.eid&&x.eid!=='0'?'|'+x.eid:'');
/* SRS (SM-2 style): every item has its own ease. q: 0 نسيت · 1 صعب · 2 كويس · 3 سهل */
function srsNext(r,q){r=Object.assign({reps:0,ease:2.5,ivl:0,lapses:0},r||{});if(!r.ivl&&r.box)r.ivl=KB_INT[Math.min(r.box,KB_INT.length-1)]||1;
  let iv=r.ivl||0,e=r.ease||2.5;
  if(q===0){iv=1;e=Math.max(1.3,e-.2);r.lapses=(r.lapses||0)+1}
  else if(q===1){iv=Math.max(1,Math.round((iv||1)*1.2));e=Math.max(1.3,e-.15)}
  else if(q===2){iv=!r.reps||!iv?1:(iv<3?3:Math.round(iv*e))}
  else{iv=!r.reps||!iv?3:Math.round(Math.max(iv,2)*e*1.3);e+=.15}
  iv=Math.min(iv,365);return {...r,ivl:iv,ease:Math.round(e*100)/100,reps:(r.reps||0)+1,box:iv>=21?5:iv>=7?3:iv>=3?2:1}}
const ivLabel=n=>n<=1?'بكرة':n<30?`${num(n)} يوم`:n<365?`${num(Math.round(n/30))} شهر`:'سنة';
function srsRate(key,q){const td=dayKey();db.kbr=db.kbr||{};const r=srsNext(db.kbr[key],q);r.last=td;r.due=shift(td,r.ivl);db.kbr[key]=r;
  db.kbDay=db.kbDay||{};const d=db.kbDay[td]||(db.kbDay[td]={keys:[],done:{}});d.done=d.done||{};d.done[key]=q;save();return r}
const kbAdd=(k,n)=>shift(k,n);
function kbEligible(){const today=dayKey();db.kbr=db.kbr||{};return kbItems().filter(x=>x.k<today)}
function kbDueSort(arr){const st=x=>db.kbr[kbKey(x)]||{};return arr.slice().sort((a,b)=>(st(a).due||a.k).localeCompare(st(b).due||b.k))}
function kbToday(){const today=dayKey();db.kbr=db.kbr||{};db.kbDay=db.kbDay||{};if(db.kbDay[today])return db.kbDay[today];
  const due=kbDueSort(kbEligible().filter(x=>{const s=db.kbr[kbKey(x)];return !s||s.due<=today}));if(!due.length)return null;
  const pick=[];['حديث','آية','قصة'].forEach(ty=>{const x=due.find(y=>y.type===ty);if(x)pick.push(x)});due.forEach(x=>{if(pick.length<3&&!pick.includes(x))pick.push(x)});
  db.kbDay[today]={keys:pick.map(kbKey),done:{}};saveLocal();return db.kbDay[today]}

const kbNext=x=>{const s=(db.kbr||{})[kbKey(x)];if(!s)return 'لم يُراجَع بعد';const d=diffDays(dayKey(),s.due);return d<=0?'للمراجعة':`المراجعة التالية بعد ${num(d)} يوم`};
const nzS=t=>String(t||'').replace(/[\u064B-\u0652\u0670\u0640]/g,'').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/(^|\s)اب[ويا](?=\s|$)/g,'$1اب').replace(/\s+/g,' ').toLowerCase();
function kbList(){const all=kbItems(),q=nzS((view.kbq||'').trim()),qw=q.split(' ').filter(Boolean),sel=view.kbtags||[],L=all.filter(x=>(!view.kbHz||inHz(x))&&(!view.kbt||x.type===view.kbt)&&sel.every(s=>x.tags.includes(s))&&(!q||(z=>qw.every(w=>z.includes(w)))(nzS([x.ti,x.text,x.tags.join(' '),x.src,x.by,x.type].join(' ')))));
  if(!L.length)return `<p class="empty">${all.length?'لا توجد نتائج.':'المكتبة فارغة. أضف أول عنصر بزر +.'}</p>`;
  const G=new Map();L.forEach(x=>{if(!G.has(x.k))G.set(x.k,[]);G.get(x.k).push(x)});
  return [...G].map(([k,arr])=>`<section class="slot"><div class="slot-h"><span>${fmt(k,{weekday:'long',day:'numeric',month:'long'})}</span></div><div class="ncards">${arr.map(kbCard).join('')}</div></section>`).join('')}
function renderKB(){const all=kbItems(),types=[...new Set(ZTYPES().concat(all.map(x=>x.type)))],cnt=t2=>all.filter(x=>x.type===t2).length;
  let h=`
   <div class="tstrip"><button class="tpill" data-act="kb-hzf" aria-pressed="${!!view.kbHz}"><b>${num(all.filter(inHz).length)}</b>⭐ المحفوظات</button>${types.filter(t2=>cnt(t2)||view.kbt===t2).map(t2=>`<button class="tpill" data-act="kbt" data-v="${esc(t2)}" aria-pressed="${view.kbt===t2}"><b>${num(cnt(t2))}</b>${esc(t2==='آية'?'آيات':t2==='حديث'?'أحاديث':t2==='قصة'?'قصص':t2)}</button>`).join('')}</div>`;
  if(all.length&&APP==='zad')h+=`<button class="btn ghost block" data-act="sess-lib">${ico('spark')} مراجعة حرّة من المكتبة</button>`;
  return h+`<input class="inp" type="search" data-act="kbq" value="${esc(view.kbq||'')}" placeholder="ابحث في المكتبة">${(()=>{const u=new Set(all.flatMap(x=>x.tags)),ord=[...(db.tags||[]),...(db.noteCfg.topics||[])],used=[...new Set([...ord.filter(x=>u.has(x)),...u])];return used.length?`<div class="tagf"><div class="ch"><span class="small muted">التصنيفات</span><button class="link" data-act="tagmgr">تعديل</button></div><div class="tgrid ${view.tagsOpen?'open':''}">${used.map(s=>`<button class="chip" data-act="kbtag" data-v="${esc(s)}" aria-pressed="${(view.kbtags||[]).includes(s)}">${esc(s)}</button>`).join('')}</div><button class="link tmore" data-act="tags-tog">${view.tagsOpen?'إخفاء':'كل التصنيفات'}</button></div>`:''})()}<div id="kblist">${kbList()}</div>`}
function renderDuas(){const sec=(k,t)=>{const L=db.duas.filter(x=>x.k===k);return `<section class="slot rise"><div class="slot-h"><span>${t}${L.length?` · <bdi>${L.length}</bdi>`:''}</span></div>${L.length?`<div class="ncards">${L.map(x=>`<div class="ncard dcard"><p>${esc(x.text)}</p><div class="dc-f"><button class="ib dz sm" data-act="dua-del" data-id="${x.id}" aria-label="امسح">${ico('trash')}</button></div></div>`).join('')}</div>`:'<p class="empty">فارغة.</p>'}</section>`};
  return sec('mine','أدعيتي')+sec('mathur','أدعية مأثورة')+`<section class="card rise"><h2>دعاء جديد</h2><textarea class="inp" id="duaText" placeholder="اكتب الدعاء"></textarea><div class="seg" id="duaKind">${[['mine','من أدعيتي'],['mathur','مأثور']].map(([v,t],i)=>`<button data-act="dkind" data-v="${v}" aria-pressed="${(view.dkind||'mine')===v}">${t}</button>`).join('')}</div><button class="btn block" data-act="dua-add">إضافة الدعاء</button></section>`}
const fStage=f=>{const s=f.stg||[];return s.length?s[s.length-1][1]:0};
const fStageAt=f=>{const s=f.stg||[];return s.length?s[s.length-1][0]:null};
function fRange(id,from,to){let fa=0,wi=0;for(const k in db.logs){if(k<from||k>to)continue;const tz=db.logs[k].tazkiya;fa+=Number((ans(tz,'f')||{})[id]||0);wi+=Number((ans(tz,'fw')||{})[id]||0)}return {fa,wi}}
const fWeeks=(id,n=8)=>Array.from({length:n},(_,i)=>{const to=shift(dayKey(),-7*(n-1-i)),r=fRange(id,shift(to,-6),to);return r});
function wkBars(id,bare){const W8=fWeeks(id),mx=Math.max(1,...W8.map(r=>Math.max(r.fa,r.wi))),bw=14,gap=10,H=56;
  return `<svg viewBox="0 0 ${W8.length*(bw*2+gap)} ${H+14}" class="wk" preserveAspectRatio="none">${W8.map((r,i)=>{const x=i*(bw*2+gap),hf=r.fa/mx*H,hw=r.wi/mx*H;
    return `<rect x="${x}" y="${H-hf}" width="${bw-2}" height="${Math.max(hf,1)}" rx="3" fill="var(--alert)" opacity=".75"/><rect x="${x+bw}" y="${H-hw}" width="${bw-2}" height="${Math.max(hw,1)}" rx="3" fill="var(--forest)"/>`}).join('')}</svg>
    ${bare?'':`<div class="ch small muted"><span><i class="dot" style="background:var(--alert)"></i> وقعت <i class="dot" style="background:var(--forest)"></i> انتصرت</span><span>آخر ٨ أسابيع</span></div>`}`}
const stgDots=n=>`<span class="sdots">${FSTG.map((_,i)=>`<i class="${i<n?'on':''}"></i>`).join('')}</span>`;
function fGrad(f){const s=f.stg||[];if(fStage(f)<5)return false;let i=s.length-1;while(i>0&&s[i-1][1]===5)i--;return diffDays(s[i][0],dayKey())>=14}
function fStreak(id){const td=dayKey();let n=0;const ks=Object.keys(db.logs).filter(k=>db.logs[k].tazkiya).sort();if(!ks.length)return 0;
  for(let k=td;k>=ks[0]&&n<400;k=shift(k,-1)){if(Number((ans((db.logs[k]||{}).tazkiya,'f')||{})[id]||0)>0)break;n++}return n}
function fRel(f){const keys=[vName(f),f.name].filter(Boolean);return {kb:kbItems().filter(x=>x.tags.some(s=>keys.includes(s))),nt:db.notes.filter(n=>(n.topics||[]).some(s=>keys.includes(s))).slice().reverse()}}
async function suggestFault(id,auto){let f=db.faults.find(x=>x.id===id);if(!f)return;if(!auth){if(!auto)toast('سجّل الدخول أولًا من الإعدادات');return}if(!navigator.onLine){if(!auto)toast('لا يوجد اتصال بالإنترنت');return}
  view.fSug=id;if(sheetEl)paintSheet();const ac=new AbortController(),tm=setTimeout(()=>ac.abort(),100000);
  try{const r=await afetch(SB+'/functions/v1/ocr',{method:'POST',signal:ac.signal,headers:{},body:JSON.stringify({task:'tazkiya',virtue:f.virtue||'',fault:f.name||''})});
    const j=await r.json().catch(()=>({}));f=db.faults.find(x=>x.id===id)||f;if(!r.ok||!j.plan)throw new Error(r.status===401?'انتهت الجلسة. سجّل الدخول من ⚙︎':j.error==='rate'?'انتظر دقيقة ثم أعد المحاولة':j.error==='limit'?'وصلت إلى الحد اليومي للذكاء الاصطناعي، جرّب غدًا إن شاء الله':j.error==='login'?'سجّل الدخول أولًا لاستخدام الذكاء الاصطناعي':'الخدمة مزدحمة حاليًا. حاول بعد قليل');
    const P=j.plan,s=x=>String(x||'').trim();if(!f.virtue&&s(P.virtue))f.virtue=s(P.virtue);if(!f.name&&s(P.fault))f.name=s(P.fault);
    f.rules=f.rules||[];(P.rules||[]).forEach(x=>{const ra=s(x.if||x.a),rb=s(x.then||x.b);if(ra&&rb&&!f.rules.some(y=>y.a===ra))f.rules.push({id:uid('r'),a:ra,b:rb})});
    ['drill','signs','when','kaff'].forEach(k=>{if(!s(f[k])&&s(P[k]))f[k]=s(P[k])});save();toast('هذه مقترحات، عدّل ما لا يناسبك')}
  catch(e){toast(e.name==='AbortError'?'الخدمة بطيئة حاليًا. حاول بعد قليل':e.message||'حدث خطأ غير متوقع')}
  finally{clearTimeout(tm);view.fSug=null;if(sheetEl)paintSheet();else render()}}
function openFQ(){openSheet(()=>{const td=dayKey(),c=ans((db.logs[td]||{}).tazkiya,'f')||{},L=[...db.faults.filter(f=>f.mode==='focus'&&f.name),...db.faults.filter(f=>f.mode==='watch'&&f.name)];
  const W=!!view.fqWin,cw=ans((db.logs[td]||{}).tazkiya,'fw')||{};
  return {head:W?'غلبتُ عيبًا':'وقعتُ في عيب',body:`<div class="seg"><button data-act="fq-mode" data-v="" aria-pressed="${!W}">وقعتُ فيه</button><button data-act="fq-mode" data-v="1" aria-pressed="${W}">غلبتُه</button></div><p class="small muted">${W?'مثال: دافعتَ عن شخص اغتابه أحد. اختر العيب الذي غلبتَه.':'اختر العيب، وسيُحتسب في محاسبة اليوم تلقائيًا.'}</p><textarea class="inp" id="fqText" placeholder="${W?'ماذا فعلت؟ (اختياري)':'ماذا حدث؟ (اختياري)'}" style="min-height:70px"></textarea>
  <div class="list">${L.map(f=>{const n=Number((W?cw:c)[f.id]||0);return `<div class="row-in"><button class="row" style="flex:1" data-act="fq" data-id="${f.id}"><span class="t"><b>${esc(f.name)}</b>${W&&f.virtue?`<span>عملت ${esc(f.virtue)}</span>`:''}</span>${n?`<span class="badge ${W?'done':''}">${num(n)} النهارده</span>`:''}${ico('plus')}</button>${n?`<button class="btn ghost sm icon" data-act="fq-dec" data-id="${f.id}" aria-label="شيل مرة">−</button>`:''}</div>`}).join('')}</div>
  <div class="row-in"><input class="inp" id="fqNew" placeholder="عيب غير موجود في القائمة"><button class="btn ghost sm icon" data-act="fq-new" aria-label="أضف">${ico('plus')}</button></div>`}})}
function fqLog(f){const W=!!view.fqWin,K=W?'fw':'f',td=dayKey(),e=E('tazkiya',td),o=e.a[K]||(e.a[K]={});o[f.id]=Number(o[f.id]||0)+1;const tx=(($('#fqText')||{}).value||'').trim();if(tx){f.log=f.log||[];f.log.push({id:uid('l'),k:td,kind:W?'win':'',what:tx,felt:'',next:''})}buzz();save();closeSheet();render();toast(`${W?'بارك الله فيك · ':'تم التسجيل · '}${f.name} · ${num(o[f.id])} اليوم`)}
function renderFaults(){const td=dayKey(),foc=db.faults.filter(f=>f.mode==='focus');
  let h='';const due=foc.filter(f=>!fStageAt(f)||diffDays(fStageAt(f),td)>=7);
  if(due.length)h+=`<section class="note-c rise"><b>وقفة الأسبوع</b><span>حدّد مرحلتك في ${due.map(f=>`<button class="link" data-act="fault" data-id="${f.id}">${esc(vName(f))}</button>`).join('، ')}</span></section>`;
  foc.filter(fGrad).forEach(f=>{h+=`<section class="note-c rise"><b>${esc(vName(f))} ثابت معاك من أسبوعين</b><button class="link" data-act="f-mode" data-id="${f.id}" data-v="watch">استخراج</button></section>`});
  h+=`<section class="slot rise"><div class="slot-h"><span>تركيز</span></div>${foc.length?foc.map(f=>{const r=fRange(f.id,shift(td,-6),td),tot=r.fa+r.wi,st=fStage(f);
    return `<button class="card fcard2" data-act="fault" data-id="${f.id}"><div class="ch"><b class="vt">${esc(vName(f))}</b>${stgDots(st)}</div>${f.name&&f.virtue?`<span class="small muted">ضد ${esc(f.name)}</span>`:''}
      <div class="ch small"><span>✓ <bdi>${r.wi}</bdi>  ·  ✕ <bdi>${r.fa}</bdi></span>${tot?`<b class="pc ${r.wi/tot>=.7?'hi':r.wi/tot>=.4?'md':'lo'}">${num(Math.round(r.wi/tot*100),'%')}</b>`:''}</div>${wkBars(f.id,true)}</button>`}).join(''):'<p class="empty">اختار خُلق أو اتنين من تحت وخلّيهم تركيز.</p>'}</section>`;
  FGROUPS.forEach(([g,tt])=>{const fl=db.faults.filter(f=>f.g===g&&f.mode!=='focus');if(g==='other'&&!fl.length)return;
    h+=`<section class="slot rise"><div class="slot-h"><span>${tt}</span></div><div class="list">${fl.map(f=>`<button class="row" data-act="fault" data-id="${f.id}"><span class="t"><b>${esc(vName(f))}</b>${f.name&&f.virtue?`<span>ضد ${esc(f.name)}</span>`:''}</span>${stgDots(fStage(f))}</button>`).join('')}</div>
     <div class="row-in"><input class="inp" id="fn-${g}" placeholder="خُلق أو عيب جديد"><button class="btn ghost sm icon" data-act="f-add" data-v="${g}" aria-label="أضف">${ico('plus')}</button></div></section>`});
  return h}
function openFault(id){openSheet(()=>{const f=db.faults.find(x=>x.id===id);if(!f){closeSheet();return {head:'',body:''}}const st=fStage(f),v=vName(f),rl=fRel(f),td=dayKey(),r=fRange(f.id,shift(td,-6),td),tot=r.fa+r.wi,op=view.fOpen||{};
  const txt=(k,l,ph)=>`<div class="fld"><span class="lb">${l}</span><textarea class="inp" data-act="f-txt" data-id="${f.id}" data-k="${k}" placeholder="${esc(ph)}">${esc(f[k]??'')}</textarea></div>`;
  const fold=(k,l,body)=>`<section class="fold ${op[k]?'open':''}"><button class="fold-h" data-act="f-fold" data-v="${k}"><span>${l}</span>${ico(op[k]?'up':'down')}</button>${op[k]?`<div class="fold-b">${body}</div>`:''}</section>`;
  const lg=(f.log||[]).slice().reverse(),edit=view.fEditName;
  const items=[...rl.kb.map(x=>`<button class="tgb-i" data-act="kb-open" data-back="${f.id}" ${kbAttr(x)}><span class="badge">${esc(x.type)}</span><p>${esc(x.text)}</p>${x.text.length>140?'<span class="more">اقرا كله</span>':''}</button>`),
    ...rl.nt.map(n=>`<button class="tgb-i" data-act="note-open" data-back="${f.id}" data-id="${n.id}"><span class="badge">فائدة</span><p>${esc(n.text)}</p>${n.text.length>140?'<span class="more">اقرا كله</span>':''}</button>`)];
  return {head:`<div class="ch"><div><h2 class="title">${esc(v)}</h2>${f.name&&f.virtue?`<span class="small muted">ضد ${esc(f.name)}</span>`:''}</div><span class="hd-act">${stgDots(st)}<button class="ib" data-act="f-ename" aria-label="تعديل الاسم">${ico('pen')}</button><button class="ib dz" data-act="f-del" data-id="${f.id}" aria-label="امسح">${ico('trash')}</button></span></div>`,
   body:`${edit?`<div class="tagbox"><div class="fld"><span class="lb">الخُلق</span><input class="inp" data-act="f-txt" data-id="${f.id}" data-k="virtue" value="${esc(f.virtue||'')}" placeholder="التواضع"></div><div class="fld"><span class="lb">ضده</span><input class="inp" data-act="f-txt" data-id="${f.id}" data-k="name" value="${esc(f.name||'')}" placeholder="الكبر"></div></div>`:''}
    <section class="tgb"><div class="ch"><span class="eyebrow">ترغيب${items.length?` · <bdi>${items.length}</bdi>`:''}</span><span class="hd-act"><button class="ib lt" data-act="f-pick" data-id="${f.id}" aria-label="اختار من علمي">${ico('book')}</button><button class="ib lt" data-act="f-kb" data-id="${f.id}" data-v="حديث" aria-label="أضف جديد">${ico('plus')}</button></span></div>
      ${items.length?`<div class="tgb-l">${items.join('')}</div>`:`<p class="small" style="color:rgba(255,255,255,.7)">أضف أو اختر من علمي</p>`}</section>
    <div class="fld"><div class="ch"><span class="lb">لو… هعمل…</span><span class="hd-act">${view.fSug===f.id?'<span class="busytxt">بيفكّر…</span>':`<button class="ib" data-act="f-sug" data-id="${f.id}" aria-label="اقترح عليّ">${ico('spark')}</button>`}<button class="ib" data-act="fr-add" data-id="${f.id}" aria-label="قاعدة جديدة">${ico('plus')}</button></span></div>
      ${(f.rules||[]).map(x=>view.rEdit===x.id?`<div class="rule"><div class="rule-r"><span>لو</span><input class="inp" data-act="fr" data-id="${f.id}" data-r="${x.id}" data-k="a" value="${esc(x.a||'')}" placeholder="الموقف"></div><div class="rule-r"><span>←</span><input class="inp" data-act="fr" data-id="${f.id}" data-r="${x.id}" data-k="b" value="${esc(x.b||'')}" placeholder="هعمل إيه"></div><div class="ch"><button class="link danger" data-act="fr-del" data-id="${f.id}" data-r="${x.id}">حذف</button><button class="btn sm" data-act="r-edit" data-v="">تم</button></div></div>`
        :`<button class="rl" data-act="r-edit" data-v="${x.id}"><span class="if">لو ${esc(x.a||'…')}</span><span class="th">← ${esc(x.b||'…')}</span></button>`).join('')||'<p class="small muted">لا يوجد بعد. اضغط ✦ للاقتراح.</p>'}</div>
    <div class="fld"><span class="lb">تمرين كل يوم</span><input class="inp" data-act="f-txt" data-id="${f.id}" data-k="drill" value="${esc(f.drill||'')}" placeholder="${esc(DRILL[v]||'فعل صغير كل يوم')}"></div>
    <div class="prog"><div><b>${tot?num(Math.round(r.wi/tot*100),'%'):'–'}</b><span>انتصار</span></div><div><b>${num(fStreak(f.id))}</b><span>يوم سليم</span></div><div><b>${st?num(st):'–'}<small>/5</small></b><span>المرحلة</span></div></div>
    <div class="chart">${wkBars(f.id,true)}</div>
    ${fold('stage','المرحلة والمتابعة',`<div class="seg">${FMODES.map(([x,l])=>`<button data-act="f-mode" data-id="${f.id}" data-v="${x}" aria-pressed="${f.mode===x}">${l}</button>`).join('')}</div><div class="stages">${FSTG.map((l,i)=>`<button data-act="f-stage" data-id="${f.id}" data-v="${i+1}" aria-pressed="${st===i+1}"><i>${num(i+1)}</i>${l}</button>`).join('')}</div>`)}
    ${fold('log',`المواقف${lg.length?` · <bdi>${lg.length}</bdi>`:''}`,`${view.flog?`<div class="tagbox"><div class="seg">${[['win','انتصرت'],['fall','وقعت']].map(([x,l])=>`<button data-act="fl-kind" data-v="${x}" aria-pressed="${view.flog.kind===x}">${l}</button>`).join('')}</div><textarea class="inp" id="flWhat" placeholder="الموقف"></textarea><textarea class="inp" id="flFelt" placeholder="كنت حاسس بإيه؟"></textarea><textarea class="inp" id="flNext" placeholder="المرة القادمة؟"></textarea><div class="ch"><button class="link" data-act="fl-new" data-v="">إلغاء</button><button class="btn sm" data-act="fl-save" data-id="${f.id}">حفظ</button></div></div>`:`<button class="ib" data-act="fl-new" data-v="1" aria-label="موقف جديد" style="align-self:flex-start">${ico('plus')}</button>`}
      ${lg.map(x=>`<div class="lgi"><div class="ch"><span class="badge ${x.kind==='win'?'done':'miss'}">${x.kind==='win'?'انتصرت':'وقعت'}</span><span class="small muted">${fmt(x.k,{day:'numeric',month:'short'})}</span></div>${x.what?`<p>${esc(x.what)}</p>`:''}${x.felt?`<p class="small muted">${esc(x.felt)}</p>`:''}${x.next?`<p class="small">← ${esc(x.next)}</p>`:''}</div>`).join('')}`)}
    ${f.name?fold('more','عن العيب',txt('signs','كيف يظهر؟','تصرفات محددة')+txt('when','إمتى ومع مين؟','المواقف التي تُظهره')+txt('kaff','لو وقعت؟',(FCURE[f.name]||[])[1]||'استغفار، وحسنة تمحوها')):''}
    `,
   foot:'<button class="btn" data-act="close-sheet">تم</button>'}})}
/* choose items from علمي for a virtue: tapping adds or removes its tag */
function openKBPick(fid){view.kbiBack=fid;view.pq='';openSheet(()=>{const f=db.faults.find(x=>x.id===fid),v=vName(f),q=view.pq||'',all=kbItems().filter(x=>!q||x.text.includes(q));
  return {head:`<span class="eyebrow">اختار لـ ${esc(v)}</span><h2 class="title">من علمي</h2>`,
   body:`<input class="inp" data-act="pq" placeholder="دوّر" value="${esc(q)}"><div class="list" id="pkl">${pickList(all,v)}</div>`,foot:'<button class="btn" data-act="close-sheet">تم</button>'}})}
const pickList=(all,v)=>all.map(x=>{const on=x.tags.includes(v);return `<button class="row pk ${on?'on':''}" data-act="pk" ${kbAttr(x)}><span class="ck">${on?ico('ok'):''}</span><span class="t"><b>${esc(x.text.slice(0,90))}${x.text.length>90?'…':''}</b><span>${esc(x.type)}</span></span></button>`}).join('')||'<p class="empty">المكتبة فارغة.</p>';


/* ---------- settings & customize ---------- */
function renderSettings(){const s=db.settings;if(APP==='zad')return backTop('الإعدادات','زاد','back')+accountCard()+ntfCard()+circleCard()+`<a class="card journey" href="../" style="text-align:start;color:inherit;text-decoration:none"><span class="ic">${ico('nafs')}</span><span class="t"><b>وقفة</b><span class="small muted">محاسبة النفس</span></span>${ico('fwd')}</a>`;
  const j=activeJ(),M=db.deeds.filter(d=>d.on&&d.must),[,cl]=cloudState(),row=(act,v,ic,t,val)=>`<button class="row srow" data-act="${act}"${v?` data-v="${v}"`:''}><span class="ic">${ico(ic)}</span><span class="t"><b>${t}</b><span>${val}</span></span>${ico('fwd')}</button>`;
  return backTop('الإعدادات','وقفة','back')+`<div class="sgrp">${row('go','custom','ok','أعمالي',`${M.length?num(M.length)+' مسلّمات · ':''}${simple()?'تسجيل بسيط':'تسجيل مفصّل'}`)+row('go','set-ntf','dhikr','التنبيهات',NT.on?'مفعّلة':'غير مفعّلة')+row('go','set-pt','salah','مواقيت الصلاة',esc(s.useLoc?'موقعي':city()[1]))}</div>
  <div class="sgrp">${row('go','khuruj','map','الخروج',j?`${JTYPES[j.type].label} · اليوم ${num(Math.max(1,Math.min(jDay(j),j.days)))} من ${num(j.days)}`:'غير مفعّل')}</div>
  <div class="sgrp">${row('go','set-acc','jamaai','الحساب والحفظ',esc(auth?cl:'غير متصل'))}<a class="row srow" href="widget.html" style="color:inherit;text-decoration:none"><span class="ic">${ico('adab')}</span><span class="t"><b>ويدجت الشاشة الرئيسية</b><span>الصلاة القادمة على شاشة الآيفون</span></span>${ico('fwd')}</a></div>
  <p class="ayah">﴿بَلِ الْإِنسَانُ عَلَىٰ نَفْسِهِ بَصِيرَةٌ﴾</p>`}
function renderSetNtf(){return backTop('التنبيهات','الإعدادات','go-settings')+ntfCard()+tkCard()}
function renderSetPt(){const s=db.settings;return backTop('مواقيت الصلاة','الإعدادات','go-settings')+`
  <section class="card">
   <div class="seg">${[['0','المحافظة'],['1','موقعي الحالي']].map(([v,l])=>`<button data-act="loc-mode" data-v="${v}" aria-pressed="${!!s.useLoc===(v==='1')}">${l}</button>`).join('')}</div>
   ${s.useLoc?`<p class="small muted">${s.loc?`آخر تحديث للموقع: ${fmt(s.loc.at,{day:'numeric',month:'long'})}.`:'لم يُحدَّد موقعك بعد.'}</p><button class="btn ghost" data-act="loc-use">تحديث موقعي</button>`
    :`<select class="inp" data-act="city">${CITIES.map(c=>`<option value="${c[0]}"${c[0]===s.city?' selected':''}>${c[1]}</option>`).join('')}</select>`}
   <div class="fld"><span class="lb">بداية اليوم الجديد</span><input class="inp" type="time" value="${s.dayStart}" data-act="daystart"><span class="small muted">ما يُسجَّل قبلها يُحسب لليوم السابق.</span></div>
   <div class="fld"><span class="lb">التاريخ الهجري اليوم</span><div class="stp"><button class="btn ghost" data-act="hij-adj" data-n="-1" aria-label="يوم أقل">−</button><b style="font-size:17px">${esc(hijri(dayKey()))}</b><button class="btn ghost" data-act="hij-adj" data-n="1" aria-label="يوم أكثر">+</button></div></div></section>`}
function renderSetAcc(){return backTop('الحساب والحفظ','الإعدادات','go-settings')+accountCard()+`
  <section class="card"><h2>نسخة احتياطية</h2>
   <div class="row-in"><button class="btn ghost" data-act="backup">إرسال النسخة</button><button class="btn ghost" data-act="copy">نسخ</button></div>
   <details class="dd"><summary>استرجاع نسخة سابقة</summary><textarea class="inp" id="importBox" placeholder="الصق النسخة هنا"></textarea><button class="btn ghost" data-act="import">استرجاع</button></details></section>`}
function renderCustom(){return backTop('أعمالي','الإعدادات','go-settings')+mustCard()+`<div class="sgrp">${CATS.map(([id,n])=>`<button class="row srow" data-act="cat" data-v="${id}"><span class="ic">${ico(id)}</span><span class="t"><b>${n}</b><span>${num(db.deeds.filter(d=>d.cat===id).length)} عمل</span></span>${ico('fwd')}</button>`).join('')}</div>`}
function renderCat(){const c=view.cat,list=db.deeds.filter(d=>d.cat===c);
  return backTop((CATS.find(x=>x[0]===c)||[])[1],'أعمالي','go-custom')+`<div class="list">${list.map((d,i)=>`<div class="row"><span class="t"><b>${esc(d.name)}</b><span>${d.on?'ظاهر':'مقفول'}${d.modes?(d.modes[0]==='k'?' · في الخروج بس':' · في البيت بس'):''}${d.period?(d.period==='week'?' · أسبوعي':' · شهري'):''}</span></span>
    <button class="x" data-act="mv" data-id="${d.id}" data-n="-1" aria-label="لفوق">${ico('up')}</button><button class="x" data-act="mv" data-id="${d.id}" data-n="1" aria-label="لتحت">${ico('down')}</button><button class="btn ghost sm" data-act="edit-deed" data-id="${d.id}">تعديل</button></div>`).join('')}</div>
   <section class="card"><h2>عمل جديد</h2><input class="inp" id="nd-name" placeholder="اسم العمل"><div class="fld"><span class="lb">وقته في اليوم</span><select class="inp" id="nd-slot">${SLOTS.concat([['review','في محاسبة الليلة']]).map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></div><button class="btn block" data-act="d-add" data-v="${c}">إضافة العمل</button></section>`}
function mqEd(d){if(!d.must)return '';const st=d.st||{};
  if(isPrayer(d))return '<span class="small muted">المسلّم: تكبيرة الإحرام والسنن الرواتب.</span>';
  if(st.num){const f=findF(d,st.num)||{};return `<div class="row-in"><span class="small">الكمية المسلّمة</span><input class="inp" style="flex:0 0 90px" type="number" inputmode="numeric" min="1" data-act="d-mq" data-id="${d.id}" value="${d.mq||''}" placeholder="${f.goal||''}"><span class="small">${esc(f.unit||'')}</span></div>`}
  if(st.counts){const f=findF(d,st.counts)||{items:[]},M=d.mq&&typeof d.mq==='object'?d.mq:{};return `<span class="small muted">اكتب العدد المسلّم، واترك الباقي فارغًا إن كان زيادة خير:</span>${f.items.map(it=>`<div class="row-in"><span class="small" style="flex:1">${esc(it.n)}</span><input class="inp" style="flex:0 0 90px" type="number" inputmode="numeric" min="0" data-act="d-mqc" data-id="${d.id}" data-k="${esc(it.n)}" value="${M[it.n]||''}" placeholder="0"></div>`).join('')}`}
  if(st.many)return `<div class="row-in"><span class="small">أقل عدد اختيارات</span><input class="inp" style="flex:0 0 90px" type="number" inputmode="numeric" min="1" data-act="d-mq" data-id="${d.id}" value="${d.mq||''}" placeholder="1"></div>`;
  return '<span class="small muted">يُحسب عند تسجيله «تم».</span>'}
function mustLine(d){const st=d.st||{};if(isPrayer(d))return 'تكبيرة الإحرام والسنن';if(st.num&&d.mq){const f=findF(d,st.num)||{};return `${num(d.mq)} ${esc(f.unit||'')}`}
  if(st.counts&&d.mq&&typeof d.mq==='object')return Object.entries(d.mq).filter(([,g])=>+g>0).map(([n,g])=>`${esc(n)} ${num(+g)}`).join('، ');return ''}
function mustCard(){const M=db.deeds.filter(d=>d.on&&d.must);
  return `<div class="sgrp"><div class="srow"><span class="ic">${ico('fardi')}</span><span class="t"><b>طريقة التسجيل</b><span>${simple()?'أهم سؤالين لكل عمل':'كل الأسئلة'}</span></span><div class="seg sm"><button data-act="simple" data-v="1" aria-pressed="${simple()}">بسيط</button><button data-act="simple" data-v="0" aria-pressed="${!simple()}">مفصّل</button></div></div><button class="row srow" data-act="must-open"><span class="ic">${ico('ok')}</span><span class="t"><b>مسلّماتي</b><span>${M.length?`${num(M.length)} أعمال ثابتة في يومك`:'اختر الأعمال الثابتة في يومك'}</span></span>${ico('fwd')}</button></div>`}
function mustSheet(){openSheet(function mustR(){const L=db.deeds.filter(d=>d.on&&d.cat!=='adab'),G=[['يومي',L.filter(d=>!d.period&&!d.days&&!d.hij)],['أيام معيّنة',L.filter(d=>!d.period&&(d.days||d.hij))],['أسبوعي وشهري',L.filter(d=>d.period)]];
  return {head:'<span class="eyebrow">الأعمال الثابتة في يومك</span><h2 class="title">مسلّماتي</h2>',
   body:`<p class="small muted">إذا أتممت مسلّماتك فيومك تام، وما زاد فهو زيادة خير.</p>`+G.filter(g=>g[1].length).map(([t,a])=>`<h3 class="lb" style="margin-top:14px">${t}</h3><div class="list">${a.map(d=>`<div class="row"><button class="tick" data-act="d-must" data-id="${d.id}" data-v="${d.must?0:1}" aria-pressed="${!!d.must}" aria-label="مسلّم">${ico('ok')}</button><button class="t" data-act="edit-deed" data-id="${d.id}" style="text-align:start"><b>${esc(d.name)}</b><span>${d.must?(mustLine(d)||'مسلّم'):'زيادة خير'}</span></button></div>`).join('')}</div>`).join(''),
   foot:'<button class="btn" data-act="close-sheet">تم</button>'}})}
const remAt=d=>{const P=timesFor(dayKey()),sl=d.slot&&P[d.slot]!=null?Math.round(P[d.slot])+30:13*60;const m=Math.min(sl,22*60);return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
function openDeedEditor(id){view.edM=simple()?'s':'f';openSheet(()=>{const d=byId(id);if(!d){closeSheet();return {head:'',body:''}}
  const edM=view.edM||'s',SF=simpleFields(d),sid=new Set(SF.map(f=>f.id)),AV=[...(isPrayer(d)?[PQF]:[]),...(d.perf||[]).filter(f=>!(isPrayer(d)&&(f.id==='perf'||f.id==='idrak'))),...(d.cat==='adab'||d.noClose?[]:(d.heart||[]))].filter(f=>!sid.has(f.id));
  const fEd=(f,sec,n)=>`<div class="ed-f"><div class="row-in">${n?`<b class="sf-n">${num(n)}</b>`:''}<input class="inp" data-act="fl-label" data-id="${d.id}" data-s="${sec}" data-f="${f.id}" value="${esc(f.label)}"><span class="badge">${(FTYPES.find(x=>x[0]===f.type)||[0,f.type==='counts'?'أعداد':'عيوب'])[1]}</span>${n?xbtn('sf-del',`data-id="${d.id}" data-f="${f.id}"`,'إزالة من البسيط'):xbtn('fl-del',`data-id="${d.id}" data-s="${sec}" data-f="${f.id}"`,'حذف السؤال')}</div>
    ${f.opts?`<div class="chips">${f.opts.map((o,i)=>`<span class="tag">${esc(o)}${xbtn('op-del',`data-id="${d.id}" data-s="${sec}" data-f="${f.id}" data-i="${i}"`)}</span>`).join('')}</div><div class="row-in"><input class="inp" id="op-${sec}-${f.id}" placeholder="اختيار جديد"><button class="btn ghost sm" data-act="op-add" data-id="${d.id}" data-s="${sec}" data-f="${f.id}">إضافة</button></div>`:''}
    ${f.type==='num'?`<div class="row-in"><span class="small">الهدف</span><input class="inp" type="number" inputmode="numeric" data-act="fl-goal" data-id="${d.id}" data-s="${sec}" data-f="${f.id}" value="${f.goal||''}"><span class="small">الوحدة</span><input class="inp" data-act="fl-unit" data-id="${d.id}" data-s="${sec}" data-f="${f.id}" value="${esc(f.unit||'')}"></div>`:''}
    ${f.type==='counts'?`<div class="chips">${f.items.map((it,i)=>`<span class="tag">${esc(it.n)} · ${num(it.goal)}${xbtn('it-del',`data-id="${d.id}" data-s="${sec}" data-f="${f.id}" data-i="${i}"`)}</span>`).join('')}</div><div class="row-in"><input class="inp" id="it-${f.id}" placeholder="ذكر جديد"><input class="inp" type="number" id="itg-${f.id}" placeholder="الهدف" style="flex:0 0 80px"><button class="btn ghost sm" data-act="it-add" data-id="${d.id}" data-s="${sec}" data-f="${f.id}">إضافة</button></div>`:''}</div>`;
  const addF=sec=>`<div class="row-in"><input class="inp" id="nf-${sec}" placeholder="سؤال جديد"><select class="inp" id="nft-${sec}" style="flex:0 0 130px">${FTYPES.map(([v,t])=>`<option value="${v}">${t}</option>`).join('')}</select></div><button class="btn ghost sm" data-act="fl-add" data-id="${d.id}" data-s="${sec}" style="align-self:flex-start">إضافة السؤال</button>`;
  return {head:`<span class="eyebrow">تعديل العمل</span><h2 class="title">${esc(d.name)}</h2>`,
   body:`<div class="fld"><span class="lb">الاسم</span><input class="inp" data-act="d-name" data-id="${d.id}" value="${esc(d.name)}"></div>
    <div class="fld"><span class="lb">الظهور</span><div class="seg">${[['1','ظاهر'],['0','مقفول']].map(([v,t])=>`<button data-act="d-on" data-id="${d.id}" data-v="${v}" aria-pressed="${d.on===(v==='1')}">${t}</button>`).join('')}</div></div>
    <div class="fld"><span class="lb">من مسلّماتي؟</span><div class="seg"><button data-act="d-must" data-id="${d.id}" data-v="1" aria-pressed="${!!d.must}">نعم، من المسلّمات</button><button data-act="d-must" data-id="${d.id}" data-v="0" aria-pressed="${!d.must}">زيادة خير</button></div>${mqEd(d)}</div>
    ${d.hij?`<div class="fld"><span class="lb">التكرار</span><span class="small muted">${d.hij.join(' و')} من كل شهر هجري</span></div>`:`<div class="fld"><span class="lb">التكرار</span><div class="seg">${[['','يومي'],['week','أسبوعي'],['month','شهري']].map(([v,t])=>`<button data-act="d-per" data-id="${d.id}" data-v="${v}" aria-pressed="${(d.period||'')===v}">${t}</button>`).join('')}</div>
     ${d.period?`<span class="small muted">يبقى ظاهرًا حتى تؤديه ${d.period==='week'?'في الأسبوع':'في الشهر'}.</span>`:`<span class="small muted">${d.days?'يظهر في الأيام المحددة فقط:':'يظهر كل يوم. اختر يومًا إن أردته في أيام معيّنة:'}</span><div class="chips">${[[6,'السبت'],[0,'الأحد'],[1,'الاثنين'],[2,'الثلاثاء'],[3,'الأربعاء'],[4,'الخميس'],[5,'الجمعة']].map(([n,t])=>`<button class="chip" data-act="d-day" data-id="${d.id}" data-v="${n}" aria-pressed="${!!d.days&&d.days.includes(n)}">${t}</button>`).join('')}</div>`}</div>`}
    ${d.fast?`<div class="fld"><span class="lb">التذكير</span><button class="btn ghost" data-act="fast-ntf">مواعيد تنبيهات الصيام</button></div>`:`<div class="fld"><span class="lb">التذكير</span><div class="seg">${[['','بدون'],['0','مرة'],['2','كل ساعتين'],['1','كل ساعة']].map(([v,t])=>`<button data-act="d-rem" data-id="${d.id}" data-v="${v}" aria-pressed="${d.rem?String(d.rem.rep||0)===v:v===''}">${t}</button>`).join('')}</div>${d.rem?`<div class="row-in"><span class="small">من الساعة</span><input class="inp" type="time" data-act="d-remt" data-id="${d.id}" value="${esc(d.rem.at)}" style="flex:0 0 140px"></div>`:''}</div>`}
    <div class="fld"><span class="lb">وقته في اليوم</span><select class="inp" data-act="d-slot" data-id="${d.id}">${SLOTS.concat([['review','في محاسبة الليلة']]).map(([v,t])=>`<option value="${v}"${d.slot===v?' selected':''}>${t}</option>`).join('')}</select></div>
    <div class="fld"><span class="lb">الأسئلة</span><div class="seg">${[['s','في البسيط'],['f','في المفصّل']].map(([v,t])=>`<button data-act="ed-mode" data-v="${v}" aria-pressed="${edM===v}">${t}</button>`).join('')}</div></div>
    ${edM==='s'?`<div class="sec">${SF.map((f,i)=>f.id!=='pq'?fEd(f,(d.perf||[]).some(x=>x.id===f.id)?'perf':'heart',i+1):`<div class="ed-f"><div class="row-in"><b class="sf-n">${num(i+1)}</b><b style="flex:1">${esc(f.label)}</b>${xbtn('sf-del',`data-id="${d.id}" data-f="${f.id}"`,'إزالة من البسيط')}</div>${f.opts?`<div class="chips">${(f.id==='perf'&&isPrayer(d)?f.opts.filter(o=>o!=='فاتتني'):f.opts).map(o=>`<span class="tag">${esc(sl(o))}</span>`).join('')}</div>`:''}</div>`).join('')}
      ${AV.length?`<div class="chips">${AV.map(f=>`<button class="chip" data-act="sf-add" data-id="${d.id}" data-f="${f.id}">+ ${esc(f.label)}</button>`).join('')}</div>`:''}</div>`
    :`<div class="sec"><h3>${d.cat==='adab'?'النقط':'الأداء والتفاصيل'}</h3>${(d.perf||[]).map(f=>fEd(f,'perf')).join('')}${addF('perf')}</div>
    ${d.cat==='adab'||d.noClose?'':`<div class="sec"><h3>وقفة القلب</h3>${(d.heart||[]).map(f=>fEd(f,'heart')).join('')}${addF('heart')}</div>`}`}`,
   foot:`<button class="btn danger icon" data-act="d-del" data-id="${d.id}" aria-label="حذف">${ico('trash')}</button><button class="btn" data-act="close-sheet">تم</button>`}})}

/* ---------- quick add ---------- */


/* ================= import / backup ================= */
const curMosque=()=>{const j=activeJ(),m=j&&(j.mosques||[]).slice(-1)[0];return m?m.name:''};
const addNote=(text,tag)=>db.notes.push({id:uid('n'),ts:Date.now(),k:dayKey(),text,src:'',topics:tag?[tag]:[],mosque:curMosque()});
function doImport(txt){const d=JSON.parse(txt);
  if(d.waqfaImport){(d.notes||[]).forEach(n=>{if(!db.notes.some(x=>x.text===n.text))db.notes.push({id:uid('n'),ts:Date.now(),k:n.k||dayKey(),text:n.text,tag:n.tag||'',mosque:''})});
    (d.faults||[]).forEach(f=>{const ex=db.faults.find(x=>x.name===f.name);const o=ex||{id:uid('flt'),g:f.g||'other',name:f.name,on:true,detail:'',hist:[]};if(f.detail)o.detail=f.detail;if(f.pct!=null)o.hist.push([dayKey(),f.pct]);if(!ex)db.faults.push(o)});
    (d.duas||[]).forEach(t=>{if(!db.duas.some(x=>x.text===t))db.duas.push({id:uid('dua'),text:t,k:'mine'})});
    (d.gsecs||[]).forEach(s=>{if(!db.gsecs.some(x=>x.name===s.name))db.gsecs.push({id:uid('s'),name:s.name,items:s.items.map(t=>({id:uid('g'),text:t,done:false}))})});
    (d.p40||[]).forEach(p=>{const t=p.text||p;if(!db.p40.some(x=>x.text===t))db.p40.push({id:uid('p40'),text:t,link:p.link||null})});normNotes(db);return 'اتضافت بياناتك'}
  const d2=migrate(d);if(!d2.deeds)throw 0;db=d2;return 'اترجعت النسخة'}
const markBackup=()=>{db.settings.lastBackup=dayKey();save();render()};
function copyText(t){try{navigator.clipboard.writeText(t).then(()=>{toast('تم النسخ. الصقها حيث تريد');markBackup()},()=>toast('النسخ غير متاح هنا'))}catch(e){toast('النسخ غير متاح هنا')}}

/* ================= events ================= */
const toggle=(arr,v)=>{const i=arr.indexOf(v);i<0?arr.push(v):arr.splice(i,1);return arr};
function plCaret(el){const s=getSelection();if(!s.rangeCount)return el.textContent.length;const r=s.getRangeAt(0),pre=r.cloneRange();pre.selectNodeContents(el);pre.setEnd(r.startContainer,r.startOffset);return pre.toString().length}
function plFocus(k,i,pos){const el=document.querySelector(`.pl-t[data-k="${k}"][data-i="${i}"]`);if(!el)return;el.focus();const n=el.firstChild,s=getSelection(),r=document.createRange();if(n){r.setStart(n,Math.min(pos==null?n.length:pos,n.length))}else r.setStart(el,0);r.collapse(true);s.removeAllRanges();s.addRange(r);document.querySelectorAll('.pl-t[data-skip]').forEach(e=>delete e.dataset.skip)}
function plKey(ev){const el=ev.target,k=el.dataset.k,pl=plan(k),raw=el.textContent;let i=+el.dataset.i;const c=plCaret(el);
  if(el.dataset.new){if(ev.key==='Backspace')return false;ev.preventDefault();let A=raw.slice(0,c).replace(/\s+/g,' ').trim(),B=raw.slice(c).replace(/\s+/g,' ').trim();if(!A&&!B)return true;if(!A){A=B;B=''}pl.push({id:uid('p'),t:A,done:false},{id:uid('p'),t:B,done:false});el.dataset.skip=1;save();render();plFocus(k,pl.length-1,0);return true}
  const x=pl[i];if(!x)return false;
  if(ev.key==='Enter'){ev.preventDefault();const a=raw.slice(0,c).replace(/\s+/g,' ').trim(),b=raw.slice(c).replace(/\s+/g,' ').trim();
    if(!a&&!b){el.blur();return true}
    if(!a){pl.splice(i,0,{id:uid('p'),t:'',done:false});el.dataset.skip=1;save();render();plFocus(k,i,0);return true}
    if(a!==x.t){x.t=a;tkApply(x);x.u=Date.now()}pl.splice(i+1,0,{id:uid('p'),t:b,done:false});el.dataset.skip=1;save();render();plFocus(k,i+1,0);return true}
  if(ev.key==='Backspace'&&c===0&&i>0&&!getSelection().toString()){ev.preventDefault();const p=pl[i-1],pos=(p.t||'').length,cur=raw.replace(/\s+/g,' ').trim();if(cur){p.t=(p.t||'')+(p.t&&!/\s$/.test(p.t)?' ':'')+cur;p.u=Date.now()}const r=pl.splice(i,1)[0];if(r&&r.id)(db.gone||(db.gone={}))[r.id]=Date.now();el.dataset.skip=1;save();render();plFocus(k,i-1,pos+(cur&&pos?1:0));return true}
  return false}
/* drag to reorder plan steps */
(()=>{let D=null;const end=()=>{if(!D)return;const{row,list,k,raf}=D;cancelAnimationFrame(raf);row.classList.remove('drag');row.style.transform='';const order=[...list.querySelectorAll(':scope>.pl-row')].map(r=>+r.dataset.i),pl=plan(k);if(order.some((v,j)=>v!==j)){db.plans[k]=order.map(j=>pl[j]);save()}D=null;document.body.classList.remove('dragging');render()};
  const place=y=>{const{row,list}=D;const sib=[...list.querySelectorAll(':scope>.pl-row')].filter(r=>r!==row);let before=null;for(const r of sib){const b=r.getBoundingClientRect();if(y<b.top+b.height/2){before=r;break}}if(before?before!==row.nextElementSibling:list.lastElementChild!==row){const r0=row.getBoundingClientRect().top;list.insertBefore(row,before);D.oy+=row.getBoundingClientRect().top-r0}row.style.transform=`translateY(${y-D.oy}px)`};
  const loop=()=>{if(!D)return;const y=D.y,h=innerHeight,e=90;let v=0;if(y<e)v=-Math.ceil((e-y)/6);else if(y>h-e-70)v=Math.ceil((y-(h-e-70))/6);if(v){scrollBy(0,v);D.oy-=v;place(y)}D.raf=requestAnimationFrame(loop)};
  document.addEventListener('pointerdown',ev=>{const g=ev.target.closest&&ev.target.closest('.pl-grip');if(!g)return;ev.preventDefault();const row=g.closest('.pl-row'),list=row.parentElement;if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();D={row,list,k:g.dataset.k,y:ev.clientY,oy:ev.clientY,raf:0};try{g.setPointerCapture(ev.pointerId)}catch(e){}row.classList.add('drag');document.body.classList.add('dragging');buzz&&buzz();D.raf=requestAnimationFrame(loop)});
  document.addEventListener('pointerdown',ev=>{if(ev.target.closest&&ev.target.closest('.pl-row .x'))ev.preventDefault()});
  document.addEventListener('pointermove',ev=>{if(!D)return;ev.preventDefault();D.y=ev.clientY;place(ev.clientY)},{passive:false});
  document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end)})();
function upd(){save();render()}
function secArr(d,s){return d[s]||(d[s]=[])}
document.addEventListener('click',ev=>{
  const t=ev.target.closest('[data-tab]');if(t){view.tab=t.dataset.tab;view.sub=null;if(view.tab==='today')view.day=dayKey();closeSheet(true);render();scrollTo(0,0);return}
  const b=ev.target.closest('[data-act]');if(!b||['INPUT','TEXTAREA','SELECT'].includes(b.tagName))return;
  const a=b.dataset.act,id=b.dataset.id,d=id&&byId(id),k=view.day,fid=b.dataset.f,v=b.dataset.v;
  /* answers */
  if(a==='full'){view.full=!view.full;return paintSheet()}
  if(a==='pi-resume'){const pd=pendLoad();if(pd)pImport(null,pd);return}
  if(a==='pi-drop'){if(b.dataset.c!=='1'){b.dataset.c='1';b.textContent='اضغط للتأكيد';return}view.pimp=null;pendSave();return render()}
  if(a.startsWith('ppl-')||a.startsWith('np-')||a.startsWith('pi-')||a.startsWith('pt-')||a.startsWith('qs-')){const P=db.people||(db.people=[]),pp=id&&P.find(x=>x.id===id),td=dayKey();
    if(a==='ppl-open')return pOpen(id);if(a==='ppl-add')return pAdd();if(a==='ppl-types')return pTypes();
    if(a==='ppl-new'){view.npT=view.pt||'new';return pNew()}
    if(a==='ppl-m'){view.pm=v;view.pq='';render();return scrollTo(0,0)}if(a==='ppl-tf'){view.pt=v;return render()}
    if(a==='ppl-seli'){view.psel={};return render()}if(a==='ppl-selx'){view.psel=null;return render()}
    if(a==='ppl-sel'){const S=view.psel||(view.psel={});S[id]=!S[id];return render()}
    if(a==='ppl-selall'){const L=pplAll(),S=view.psel||(view.psel={}),all=L.every(p=>S[p.id]);L.forEach(p=>{if(all)delete S[p.id];else S[p.id]=true});return render()}
    if(a==='ppl-mv'){const S=view.psel||{},L=P.filter(p=>S[p.id]),was=L.map(p=>[p.id,p.t]);if(!L.length)return;L.forEach(p=>p.t=v);view.psel=null;save();render();return undoToast(`نُقل ${L.length} إلى ${(PTs().find(t=>t.id===v)||{}).name}`,()=>was.forEach(([i,t])=>{const p=(db.people||[]).find(x=>x.id===i);if(p)p.t=t}))}
    if(a==='ppl-sort'){const L=pplAll();view.qs={ids:L.map(p=>p.id),i:0,h:[]};return pSort()}
    if(a==='qs-t'||a==='qs-skip'||a==='qs-back'){const Q=view.qs;if(!Q)return;if(a==='qs-back'){const l=Q.h.pop();if(l){const p=P.find(x=>x.id===l.id);if(p)p.t=l.t;Q.i=l.i;save()}return paintSheet()}if(a==='qs-t'){const p=P.find(x=>x.id===Q.ids[Q.i]);if(p){Q.h.push({id:p.id,t:p.t,i:Q.i});p.t=v;save()}}Q.i++;if(Q.i>=Q.ids.length){closeSheet();view.qs=null;toast('انتهى التصنيف');return}return paintSheet()}
    if(a==='ppl-more'){const Q=db.settings.pplQ;if(Q&&Q.d===td){Q.x[v]=Math.max(Q.x[v]+1,Q[v].length+1-(v==='v'?db.settings.pplV||1:db.settings.pplC||3));save()}return render()}
    if(a==='ppl-n'){const k=b.dataset.k,d=k==='pplV'?1:3;db.settings[k]=Math.max(1,Math.min(20,(db.settings[k]||d)+(+b.dataset.n)));save();paintSheet();return render()}
    if(a==='ppl-th'&&pp){buzz();const o={lt:pp.lt,lc:pp.lc,log:(pp.log||[]).slice()};pp.lt=td;if(pp.lc!==td)pLog(pp,'c','تحصيل');save();render();return undoToast(`تم تحصيل ${pp.name}`,()=>{const p=(db.people||[]).find(x=>x.id===id);if(p){p.log=o.log;['lt','lc'].forEach(f=>{if(o[f])p[f]=o[f];else delete p[f]})}})}
    if(a==='ppl-thd'){const D=[...(db.settings.thD||[3,4])],n=+v,j=D.indexOf(n);j>=0?D.splice(j,1):D.push(n);db.settings.thD=D;save();return paintSheet()}
    if(a==='ppl-thall'){view.thAll=true;return render()}
    if((a==='ppl-v'||a==='ppl-c')&&pp){const k=a==='ppl-v'?'v':'c';buzz();if((k==='v'?pp.lv:pp.lc)===td)pUnlog(pp,k);else{pLog(pp,k);if(b.dataset.u){save();render();return undoToast(k==='v'?'سُجّلت الزيارة':'سُجّل الاتصال',()=>pUnlog(pp,k))}}save();return render()}
    if(a==='ppl-call'&&pp){if(pp.lc!==td){pLog(pp,'c');save();setTimeout(()=>{render();if(sheetEl)paintSheet()},300)}return}
    if(a==='ppl-log'&&pp){const x=(($('#plNote')||{}).value||'').trim();const l0=(pp.log||[]).find(l=>l.d===td&&l.k===v&&!l.x);if(l0&&x)l0.x=x;else pLog(pp,v,x);buzz();save();toast(v==='v'?'سُجّلت الزيارة':'سُجّل الاتصال');paintSheet();return render()}
    if(a==='ppl-type'&&pp){pp.t=v;save();paintSheet();return render()}
    if(a==='ppl-del'&&pp){if(!confirm(`حذف ${pp.name}؟`))return;db.people=P.filter(x=>x!==pp);save();closeSheet();return}
    if(a==='np-type'){view.npT=v;return paintSheet()}
    if(a==='np-save'){const n=($('#npName').value||'').trim(),ph=($('#npPhone').value||'').trim();if(!n){toast('اكتب الاسم');return}if(ph&&P.some(x=>phKey(x.phone)===phKey(ph))){toast('هذا الرقم موجود بالفعل',true);return}P.push({id:uid('pp'),name:n,phone:ph,t:view.npT||'new',date:td});save();closeSheet();toast('أُضيف');return}
    if(a==='ppl-cp'){(async()=>{try{const r=await navigator.contacts.select(['name','tel'],{multiple:true});const L=(r||[]).map(c=>({name:((c.name||[])[0]||'').trim(),phone:((c.tel||[])[0]||'').trim()})).filter(x=>x.name||x.phone).map(x=>({name:x.name||x.phone,phone:x.phone}));if(L.length){pImport(L);if(b.dataset.t&&view.pimp){view.pimp.t=b.dataset.t;pendSave();paintSheet()}}}catch(e){toast('تعذّر فتح جهات الاتصال',true)}})();return}
    if(a==='ppl-cphelp')return openSheet(()=>({head:'<span class="eyebrow">مرة واحدة فقط</span><h2 class="title">تفعيل اختيار جهات الاتصال</h2>',body:`<p class="lead">نظام آيفون يمنع المواقع والتطبيقات المثبتة من الويب من فتح جهات الاتصال إلا بعد تفعيل خيار في الإعدادات:</p><ol class="steps"><li>افتح <b>الإعدادات</b> ثم <b>التطبيقات</b> ثم <b>Safari</b>.</li><li>انزل إلى <b>متقدم</b> ثم <b>Feature Flags</b>.</li><li>فعّل <b>Contact Picker API</b>.</li><li>أغلق وقفة تمامًا وافتحه من جديد.</li></ol><p class="small muted">بعدها يفتح زر «اختيار من جهات الاتصال» قائمتك مباشرة، وتحدد كل من تريد مرة واحدة.</p><p class="small muted">إلى أن تفعّله: يمكنك أخذ لقطات شاشة لقائمة أعضاء مجموعة واتساب ورفعها، أو لصق قائمة.</p>`}));
    if(a==='ppl-paste')return openSheet(()=>({head:'<span class="eyebrow">استيراد</span><h2 class="title">لصق قائمة</h2>',body:'<p class="small muted">كل شخص في سطر: الاسم والرقم.</p><textarea class="inp" id="pasteT" style="min-height:220px" placeholder="أحمد علي 01012345678\nمحمد حسن 01198765432"></textarea>',foot:'<button class="btn" data-act="pi-parse">متابعة</button>'}));
    if(a==='pi-parse'){const L=listParse(($('#pasteT')||{}).value||'');if(!L.length){toast('لم أجد أسماء');return}return pImport(L)}
    const I=view.pimp;
    if(a==='pi-type'&&I){I.t=v;pendSave();return paintSheet()}if(a==='pi-all'&&I){I.items.forEach(x=>x.on=v==='1');pendSave();return paintSheet()}if(a==='pi-tog'&&I){const x=I.items[+v];x.on=!x.on;pendSave();return paintSheet()}
    if(a==='pi-save'&&I){const sel=I.items.filter(x=>x.on);sel.forEach(x=>P.push({id:uid('pp'),name:x.name,phone:x.phone,t:I.t,date:td}));view.pimp=null;pendSave();view.pm='all';view.pt=I.t;save();closeSheet();toast(`أُضيف ${pCount(sel.length).replace(/<[^>]*>/g,'')}`);return}
    if(a==='pt-add'){PTs().push({id:uid('t'),name:'نوع جديد',v:30,c:10});save();return paintSheet()}
    if(a==='pt-del'){const T=PTs(),t=T[+b.dataset.i];if(!t||!confirm(`حذف نوع «${t.name}»؟ من فيه سيصبح من «أحباب».`))return;T.splice(+b.dataset.i,1);save();paintSheet();return render()}
    return}
  if(a.startsWith('zt-')){const Z=ZT(),now=Date.now(),x=ztMap().get(v);
    if(a==='zt-set')return ztSheet();
    if(a==='zt-top'){const T=Z.top||(Z.top=[]),i=T.indexOf(v);if(i>=0)T.splice(i,1);else T.push(v);Z.tu=now;const w=wird(),k=dayKey();if(w){const D=w.n.filter(i=>wNewOk(i,k));w.n=D.concat(wPick(w.n.length-D.length,D,new Set([...D,...(w.x||[])])));w.u=now}save();return paintSheet()}
    if(a==='zt-undo'){Z.st[v]={v:'u',t:now};save();if(sheetEl)paintSheet();return render()}}
  if(a.startsWith('wd-')){const Z=ZT(),k=dayKey(),S=view.sess,w=wird();if(!w)return;
    if(a==='wd-go')return startWird();
    if(a==='wd-more'){const p=wPick(1,[...w.n,...(w.x||[])],new Set([...w.n,...(w.x||[])]))[0];if(!p){toast('لا يوجد جديد الآن');return}view.sess={q:['N:'+p],i:0,open:false,t0:Date.now(),min:0,stats:{n:0,ok:0},again:{},wird:true,was:wSt(k)};view.sub='sess';render();scrollTo(0,0);return}
    if(a==='wd-ok'){const m0=wSt(k).min,bk=v[0]==='b'?ztMap().get(v.slice(2)):null,key=bk?ztLib(bk):v.slice(2);if(!w.n.includes(v)&&!(w.x||[]).includes(v))(w.x||(w.x=[])).push(v);if(bk)Z.st[bk.id]={v:'l',t:Date.now()};setHz(key,true);w.u=Date.now();srsRate(key,2);buzz();S.i++;S.open=false;wMin(m0);render();scrollTo(0,0);return}
    if(a==='wd-skip'||a==='wd-del'){const id=v[0]==='b'?v.slice(2):v,old=Z.st[id],L=w.n.includes(v)?w.n:null,at=S.i,nx=wPick(1,w.n.filter(i=>i!==v),new Set([...w.n,...(w.x||[]),v]))[0];if(!nx&&a==='wd-skip'){toast('لا يوجد بديل الآن');return}
      Z.st[id]={v:a==='wd-del'?'x':'s',t:Date.now()};if(L){const j=L.indexOf(v);if(nx)L[j]=nx;else L.splice(j,1)}if(nx)S.q[at]='N:'+nx;else S.q.splice(at,1);w.u=Date.now();save();render();scrollTo(0,0);
      if(a==='wd-del')undoToast('حُذف',()=>{Z.st[id]=old?{...old,t:Date.now()}:{v:'u',t:Date.now()};if(L){const j=L.indexOf(nx);if(j>=0)L[j]=v;else L.push(v)}if(view.sess===S){if(nx)S.q[at]='N:'+v;else S.q.splice(at,0,'N:'+v)}w.u=Date.now()});return}
    if(a==='wd-told'){const T=Z.tb||(Z.tb={});(T[k]||(T[k]={}))[v]=Date.now();view.wt=0;buzz();save();render();return undoToast('أُضيفت إلى عدّاد وقفة',()=>{delete T[k][v]})}
    if(a==='wd-tnext'){view.wt=(view.wt||0)+1;return render()}
    if(a==='wd-g'){const g=wGoal(),n=b.dataset.k;Z.g={...g,[n]:Math.max(1,Math.min(n==='n'?10:20,g[n]+(+b.dataset.n))),u:Date.now()};wFit();return paintSheet()}}
  if(a==='hz-all'){if(view.hzAll||view.hzS||view.hzT||view.hzQ){view.hzAll=false;view.hzS=view.hzT=view.hzQ=''}else view.hzAll=true;return render()}
  if(a==='qdone'&&d){const k=view.day,L=logOf(k);buzz();if(stOf(d,k)){L[d.id]={a:{},t:Date.now()};save();return render()}
    const e=E(id);if(!qDef(d,e))return openDeed(id);delete e.miss;save();return render()}
  if(a==='simple'){db.settings.simple=v==='1';save();return render()}
  if(a==='must-open'){view.dhBack=null;return mustSheet()}
  if(a==='d-must'&&d){d.must=v==='1';if(d.must&&d.st&&d.st.num&&!d.mq){const x=(PRE[d.id]||[1])[0];d.mq=Array.isArray(x)?x[1]:x}save();if(sheetEl)paintSheet();return render()}
  if(a==='rv1'){const r=db.reviews[k]||(db.reviews[k]={});r[fid]=r[fid]===v?null:v;save();return render()}
  if(['one','many','inc','cinc','finc','miss','pq','nset'].includes(a)&&d){const e=E(id);e.a=e.a||{};buzz();
    if(a==='pq'){const cur=pqVal(e),inM=()=>{if(HOME.includes(e.a.place))e.a.place='في المسجد'};if(cur===v){e.a.perf=null;if(e.a.idrak==='تكبيرة الإحرام')e.a.idrak=null;if(v==='في البيت')e.a.place=null}else if(v==='تكبيرة الإحرام'){e.a.perf='في وقتها';e.a.idrak='تكبيرة الإحرام';inM()}else if(v==='أدركتها'){e.a.perf='في وقتها';if(e.a.idrak==='تكبيرة الإحرام')e.a.idrak=null;inM()}else if(v==='في البيت'){e.a.perf='في وقتها';if(!HOME.includes(e.a.place))e.a.place='منفرد';e.a.idrak=null}else e.a.perf=v;delete e.miss;
      if(d.must&&v==='أدركتها')toast('الحمد لله، أدركت الصلاة، وتكبيرة الإحرام في المرة القادمة إن شاء الله')}
    if(a==='nset'){e.a[fid]=Number(e.a[fid]||0)===+v?0:+v;delete e.miss}
    if(a==='one'){e.a[fid]=e.a[fid]===v?null:v;delete e.miss}
    if(a==='many'){e.a[fid]=toggle(e.a[fid]||[],v);delete e.miss}
    if(a==='inc'){e.a[fid]=Math.max(0,Number(e.a[fid]||0)+Number(b.dataset.n));delete e.miss}
    if(a==='cinc'||a==='finc'){const o=e.a[fid]||(e.a[fid]={});o[b.dataset.k]=Math.max(0,Number(o[b.dataset.k]||0)+Number(b.dataset.n))}
    if(a==='miss')e.miss=!e.miss;
    return upd()}
  if(a==='open')return openDeed(id);
  if(a==='exc-open'){const k=view.day;return openExc(b.dataset.id,k)}
  if(a==='exc-n'){view.exc.n=v;return paintSheet()}if(a==='exc-s'){view.exc.s[v]=!view.exc.s[v];return paintSheet()}
  if(a==='exc-ok'){const X=view.exc;if(!X)return;const k=X.k,z={f:k,t:X.n==='0'?EVER:shift(k,+X.n-1)},S=Object.keys(X.s).filter(i=>X.s[i]),bk=S.filter(i=>!i.startsWith('ppl:')).map(byId).filter(Boolean).map(d=>[d.id,cp(d.pz||[])]),bz=cp(db.settings.pplZ||{});
    S.forEach(i=>{if(i.startsWith('ppl:')){db.settings.pplZ={...(db.settings.pplZ||{}),[i.slice(4)]:z};return}const d=byId(i);if(d){excEnd(d,k);d.pz=[...(d.pz||[]).filter(o=>o.t<k),z]}});view.exc=null;save();closeSheet();
    return undoToast(z.t===EVER?'معذور':'معذور '+(k===dayKey()?pzTxt(z):'في هذا اليوم'),()=>{bk.forEach(([i,p])=>{const d=byId(i);if(d){if(p.length)d.pz=p;else delete d.pz}});db.settings.pplZ=bz})}
  if(a==='exc-end'){if(d)excEnd(d,view.day);save();return render()}
  if(a==='exc-pend'){const z={...(db.settings.pplZ||{})};delete z[v];db.settings.pplZ=z;save();return render()}
  if(a==='close-sheet'&&sheetEl&&sheetRender===capR&&APP==='zad'){const t=$('#capText');if(t)capOf().t=t.value;view.capEdit=false;save();closeSheet();const q=document.querySelector('[data-act=quick]');if(q)q.click();return}
  if(a==='close-sheet')return closeSheet();
  if(a==='cap-wipe'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='اضغط مرة أخرى للمسح';return}const id=capCurV;db.caps=(db.caps||[]).filter(x=>x.id!==id);(db.gone=db.gone||{})[id]=Date.now();jrnlDel(id);setCapCur(null);save();toast('اتمسح الدرس');return paintSheet()}
  if(a==='cap-split'){const c=capOf(),t=$('#capText');if(t)c.t=t.value;c.items=splitItems(c.t,'فائدة').map(x=>({...x,h:mdHTML(x.text,x.type),ah:1,confidence:'own',from:'',on:!dupOf(x.text)}));view.capEdit=false;save();return paintSheet()}
  if(a==='quick'){if(APP!=='zad')return openNote(null,true);const dr=draftNote();if(dr&&dr.kind==='kbn')return openKBNew(dr.v.type,dr.v.t,dr.v);if(dr&&dr.kind!=='kbn'&&dr.v&&dr.v.mode==='plan')return openNote(null,true);openKBNew(ZTYPES().includes(db.lastKbType)?db.lastKbType:'فائدة','');return}
  if(a==='nd-mode'&&KBT[v]){const tx=(($('#ndText')||{}).value||'');dropDraft();return openKBNew(KBT[v],tx)}
  if(a==='kbn-mode'){const tx=(kbnTxt()||'');if(KBT[v]){view.kbn.type=KBT[v];view.kbn.t=tx;keepDraft();return paintSheet()}view.kbn=null;dropDraft();openNote(null,true);view.nd.mode=v;view.nd.text=tx;keepDraft();return paintSheet()}
  /* notes */
  if(a==='note-new')return openNote(null);
  if((a==='kb-open'||a==='note-open'))view.kbiBack=b.dataset.back||null;
  if(a==='note-open')return APP==='zad'?openKBItem({n:id}):openNote(id);
  if(a==='nd-mode'){view.nd.mode=v;keepDraft();return paintSheet()}
  if(a==='nd-src'){view.nd.src=view.nd.src===v?'':v;ndApply();return paintSheet()}
  if(a==='nd-topbox'){view.ndTop=!view.ndTop;return paintSheet()}
  if(a==='nd-clear'){dropDraft();const q=view.nd.quick;view.nd={text:'',src:db.noteCfg.srcs.includes(autoSrc())?autoSrc():'',topics:[],by:'',star:false,mode:'note',quick:q};return paintSheet()}
  if(a==='nd-top'){toggle(view.nd.topics,v);ndApply();return paintSheet()}
  if(a==='nd-star'){view.nd.star=!view.nd.star;ndApply();return paintSheet()}
  if(a==='nd-save'){const s=view.nd,txt=(s.text||'').trim();if(!txt){toast('اكتب النص أولًا');return}
    if(s.mode==='plan'){plan(dayKey()).unshift(tkApply({id:uid('p'),t:txt,done:false}));dropDraft();save();closeSheet();toast('أُضيفت إلى خطة اليوم');return}
    if(!s.id&&dupAsk(b,txt))return;const o={text:txt,src:s.src,topics:s.topics,by:(s.by||'').trim(),star:s.star};if(s.id)o.h=s.h||'';if(s.id)Object.assign(db.notes.find(x=>x.id===s.id),o);else db.notes.push({id:uid('n'),ts:Date.now(),k:dayKey(),mosque:curMosque(),...o});
    if(!s.id)dropDraft();save();closeSheet();toast(s.id?'تم الحفظ':'تم حفظ الفائدة');return}
  if(a==='nd-del'){if(!b.dataset.sure){b.dataset.sure=1;b.classList.add('sure');b.textContent='متأكد؟';return}db.notes=db.notes.filter(x=>x.id!==view.nd.id);save();closeSheet();return}
  if(a==='nd-plan'){plan(shift(dayKey(),1)).push({id:uid('p'),t:(view.nd.text||'').trim(),done:false});save();toast('أُضيفت إلى خطة الغد');return}
  if(a==='nview'){view.nview=v;return render()}
  if(a==='ncfg')return openNoteCfg();
  if(a==='tagmgr')return openTagMgr();
  if(a==='tag-edit'){view.tagEdit=v;paintSheet();const x=$('#tagRen');if(x)x.focus();return}
  if(a==='tag-ren'){db.tagsV=Date.now();const to=(($('#tagRen')||{}).value||'').trim();if(!to||to===v){view.tagEdit='';return paintSheet()}const merge=allTags().some(o=>o.s===to);renameTagIn(db,v,to);save();view.tagEdit='';toast(merge?`اتدمج في "${to}"`:'اتغيّر الاسم');return paintSheet()}
  if(a==='tag-del'){db.tagsV=Date.now();if(!b.dataset.sure){b.dataset.sure=1;b.textContent='هل أنت متأكد؟ سيُزال من جميع العناصر';return}renameTagIn(db,v,'');save();view.tagEdit='';toast('تم الحذف');return paintSheet()}
  if(a==='tag-add'){db.tagsV=Date.now();const s=(($('#tagAdd')||{}).value||'').trim();if(!s)return;db.noteCfg.topics=db.noteCfg.topics||[];if(!db.noteCfg.topics.includes(s))db.noteCfg.topics.push(s);save();return paintSheet()}
  if(a==='cfg-back'&&view.cfgRet){const f=view.cfgRet;view.cfgRet=null;return f()}
  if(a==='cfg-back'){const n=view.nd;openNote(n.id||null,n.quick);Object.assign(view.nd,n);return paintSheet()}
  if(a==='cfg-add'){const inp=$('#cfg-'+v),val=inp.value.trim();if(!val)return;if(!db.noteCfg[v].includes(val))db.noteCfg[v].push(val);save();return paintSheet()}
  if(a==='cfg-del'){db.noteCfg[v].splice(Number(b.dataset.i),1);save();return paintSheet()}
  if(a==='fseed'){view.fseed=(view.fseed||0)+1;return render()}
  /* account & location */
  if(a==='acc-login')return doLogin(false);
  if(a==='acc-signup')return doLogin(true);
  if(a==='acc-sync'){sync.msg='';return syncNow()}
  if(a==='acc-logout'){if(!view.logoutAsk){view.logoutAsk=true;return render()}view.logoutAsk=false;auth=null;saveAuth();sync.msg='';render();toast('تم تسجيل الخروج. بياناتك محفوظة على هذا الجهاز');return}
  if(a==='loc-use')return useLocation();
  if(a==='loc-mode'){if(v==='1'){if(db.settings.loc){db.settings.useLoc=true;save();return render()}return useLocation()}db.settings.useLoc=false;save();return render()}
  /* schedule */
  if(a==='sc-open')return openSchedItem(Number(b.dataset.i));
  if(a==='sc-on'){db.sched.on=v==='1';save();return render()}
  if(a==='sc-add'){const P=timesFor(keyOf(new Date())),n=new Date(),m=n.getHours()*60+n.getMinutes();db.sched.items.push({id:uid('s'),name:'عمل جديد',anchor:'clock',off:Math.ceil(m/15)*15%1440,dur:30,link:''});save();render();return openSchedItem(db.sched.items.length-1)}
  if(a==='sc-del'){if(!b.dataset.sure){b.dataset.sure=1;b.classList.add('sure');b.textContent='متأكد؟';return}db.sched.items.splice(Number(b.dataset.i),1);save();closeSheet();return}
  if(a==='sc-reset'){if(!view.scReset){view.scReset=true;return render()}view.scReset=false;db.sched.items=defSched();save();render();toast('تمت استعادة الجدول الأصلي');return}
  if(a==='sc-day'){const it=db.sched.items[+b.dataset.i];if(v==='all')delete it.days;else{const n=+v,D=it.days?[...it.days]:[],j=D.indexOf(n);j>=0?D.splice(j,1):D.push(n);if(!D.length||D.length===7)delete it.days;else it.days=D.sort()}save();return paintSheet()}
  if(a==='sc-inc'){const it=db.sched.items[Number(b.dataset.i)];it.off+=Number(b.dataset.n);save();return paintSheet()}
  if(a==='sc-deed'){closeSheet(true);return openDeed(v,dayKey())}
  if(a==='qk'){view.qk=v;const t=$('#qText').value;paintSheet();$('#qText').value=t;return}
  if(a==='qk-save'){const t=$('#qText').value.trim();if(!t){toast('اكتب النص أولًا');return}if(view.qk==='note')addNote(t,NTAGS[0]);else plan(dayKey()).push({id:uid('p'),t,done:false});save();closeSheet();toast('تم الحفظ');return}
  /* plans */
  if(a==='tk-new')return tkSheet(b.dataset.k,null);if(a==='tk-open')return tkSheet(b.dataset.k,+b.dataset.i);
  if(a==='tk-p'){view.tk.at=v;view.tk.man=1;if(!v)view.tk.rg=false;return paintSheet()}
  if(a==='tk-ring'){const S=view.tk;if(!S.rg&&TC&&TC.ring===false){toast('فعّل الرنين أولًا من التنبيهات');return}S.rg=!S.rg;if(S.rg&&!S.at)S.at=TKP()[0][0];return paintSheet()}
  if(a==='tk-save'||a==='tk-done'){const S=view.tk,pl=plan(S.k);let t=(S.t||'').trim();if(!t){toast('اكتب المهمة أولًا');return}const r=tkRead(t);if(r.at){t=r.t;if(!S.man)S.at=r.at}
    const x=S.id&&pl.find(z=>z.id===S.id),y=x||{id:uid('p'),done:false};y.t=t;if(S.at)y.at=S.at;else delete y.at;if(S.rg&&S.at)y.rg=1;else delete y.rg;y.u=Date.now();if(a==='tk-done')y.done=true;if(!x)pl.unshift(y);buzz();save();closeSheet();if(y.at&&!y.done)toast(tkLabel(y.at,tkNow(),dsMin()));return render()}
  if(a==='ring-open')return ringSheet();if(a==='siri-open'){view.sk='';return siriSheet()}
  if(a==='ring-save'||a==='ring-off'){const t=a==='ring-off'?'':($('#rgT').value||'').trim(),k=a==='ring-off'?'':($('#rgK').value||'').trim();if(a==='ring-save'&&(!/^[A-Za-z0-9_-]{3,64}$/.test(t)||k.length<8)){toast('راجع اسم الموضوع والرمز');return}
    return circleCall('ring_set',{p_topic:t,p_token:k}).then(()=>{TC={...(TC||{}),ring:!!t};paintSheet();render();toast(t?'حُفظ. جرّب الرنين':'أُوقف الرنين')}).catch(()=>toast('تعذّر الحفظ'))}
  if(a==='ring-test')return afetch(SB+'/functions/v1/push',{method:'POST',body:JSON.stringify({ring:true})}).then(r=>r.json()).then(j=>toast(j.ok?'سيرن هاتفك خلال ثوانٍ':'لم يقبل التطبيق الطلب. راجع الموضوع والرمز')).catch(()=>toast('تعذّر الإرسال'));
  if(a==='siri-new')return circleCall('task_key_new',{}).then(k=>{view.sk=SB+'/functions/v1/task?k='+k;TC={...(TC||{}),key:true};paintSheet();render()}).catch(()=>toast('تعذّر الإنشاء'));
  if(a==='siri-copy')return navigator.clipboard.writeText(view.sk).then(()=>toast('نُسخ')).catch(()=>{const e=$('#skU');e.select();document.execCommand('copy')});
  if(a==='pl-tog'){const pl=plan(b.dataset.k),x=pl.splice(+b.dataset.i,1)[0];x.done=!x.done;x.u=Date.now();const f=pl.findIndex(z=>z.done);pl.splice(x.done||f<0?pl.length:f,0,x);buzz();return upd()}
  if(a==='pl-edit'){const x=plan(b.dataset.k)[b.dataset.i];if(!x)return;const t=prompt('تعديل الخطوة:',x.t);if(t!=null&&t.trim()){x.t=t.trim();x.u=Date.now();upd()}return}
  if(a==='pl-carry'){const k=b.dataset.k,pl=plan(k);(db.plans[shift(k,-1)]||[]).filter(x=>!x.done&&!pl.some(z=>z.t===x.t)).forEach(x=>pl.push({id:uid('p'),t:x.t,done:false,...(x.at?{at:x.at}:{}),...(x.rg?{rg:1}:{})}));buzz();toast('نُقلت الخطوات إلى اليوم');return upd()}
  if(a==='pl-del'){const x=plan(b.dataset.k).splice(b.dataset.i,1)[0];if(x&&x.id)(db.gone||(db.gone={}))[x.id]=Date.now();return upd()}
  if(a==='pl-add'){const inp=document.getElementById('pl-'+b.dataset.k),val=inp.value.trim();if(!val){toast('اكتب الخطوة أولًا');return}plan(b.dataset.k).push({id:uid('p'),t:val,done:false});upd();const n2=document.getElementById('pl-'+b.dataset.k);n2&&n2.focus();return}
  if(a==='mic'){if(b.dataset.capm)return toggleMic(tgtCap());if(b.dataset.kbn)return toggleMic(tgtNew());if(d){const f=findF(d,fid);if(f)toggleMic(tgtDeed(d,f))}return}
  if(a==='kbadd'&&d){const e=E(id);e.a=e.a||{};const arr=kbArr(e.a[fid]).filter(o=>(o.t||'').trim());const nid=uid('e');arr.push({id:nid,t:''});e.a[fid]=arr;save();if(sheetEl)paintSheet();else render();
    const el=document.querySelector(`[data-act="kbtext"][data-id="${id}"][data-f="${fid}"][data-e="${nid}"]`);if(el)el.focus();return}
  if(a==='kbdel'&&d){if(!b.dataset.sure){b.dataset.sure=1;b.style.color='var(--alert)';toast('اضغط مرة أخرى للحذف');return}const e=E(id);e.a[fid]=kbArr(e.a[fid]).filter(o=>o.id!==b.dataset.e);save();if(sheetEl)paintSheet();else render();return}
  if(a==='kb-reveal'){view.kbRev=b.dataset.k;return render()}
  if(a==='kb-rate'){const key=b.dataset.k,q2=Number(v);if(b.dataset.quiz){const r3=srsRate(key,q2);view.qz=null;closeSheet();toast(`يعود للمراجعة ${ivLabel(r3.ivl)}`);return}{const r3=srsRate(key,q2);const td=kbToday();if(td)td.done[key]=q2;view.kbRev=null;buzz();save();render();toast(`يعود للمراجعة ${ivLabel(r3.ivl)}`);return}
    if(q2===0){r.box=1;r.due=kbAdd(today,1)}else if(q2===1){r.box=Math.max(1,r.box);r.due=kbAdd(today,Math.max(1,Math.round(KB_INT[r.box]/2)))}else{r.box=Math.min(7,r.box+1);r.due=kbAdd(today,KB_INT[r.box])}
    r.last=today;r.reps++;db.kbr[key]=r;const td=kbToday();if(td)td.done[key]=q2;view.kbRev=null;buzz();save();render();toast(q2===0?'يعود للمراجعة غدًا':q2===1?`يعود للمراجعة بعد ${diffDays(today,r.due)} يوم`:`ممتاز. هيرجعلك بعد ${diffDays(today,r.due)} يوم`);return}
  if(a==='kb-more'){const td=kbToday();if(!td)return;const nx=kbDueSort(kbEligible().filter(x=>!td.keys.includes(kbKey(x))))[0];if(!nx){toast('أنهيت مراجعة اليوم');return}td.keys.push(kbKey(nx));save();return render()}
  if(a==='kbt'){view.kbt=view.kbt===v?'':v;return render()}
  if(a==='ilm'){view.ilm=v;view.itag='';render();scrollTo(0,0);return}
  if(a==='itag'){view.itag=v;render();scrollTo(0,0);return}
  if(a==='kbtag'){const s=view.kbtags||[];view.kbtags=s.includes(v)?s.filter(x=>x!==v):[...s,v];return render()}
  if(a==='tag-open'){view.tagFor=view.tagFor===b.dataset.key?'':b.dataset.key;return sheetEl?paintSheet():render()}
  if(a==='tag-tog'&&d){setTag(d,fid,b.dataset.e,v,b.getAttribute('aria-pressed')!=='true');return sheetEl?paintSheet():render()}
  if(a==='tag-new'&&d){const inp=$('#tagnew'),s=(inp&&inp.value||'').trim().replace(/^#/,'');if(!s)return;setTag(d,fid,b.dataset.e,s,true);return sheetEl?paintSheet():render()}
  if(a==='kb-rand'){const n=kbItems().length;if(n)view.kbPick=Math.floor(Math.random()*n);return render()}
  if(a==='kb-open'&&b.dataset.n)return APP==='zad'?openKBItem({n:b.dataset.n}):openNote(b.dataset.n);
  if(a==='kb-open')return openKBItem(b.dataset.c?{c:b.dataset.c}:b.dataset.s?{s:b.dataset.s}:{k:b.dataset.k,id,f:b.dataset.f,e:b.dataset.e});
  if(a==='kbi-day'){const r=view.kbi;closeSheet(true);return openDeed(r.id,r.k)}
  if(a==='kbi-tagbox'){view.kbiTag=!view.kbiTag;return paintSheet()}
  if(a==='kbi-tag'||a==='kbi-tagnew'){const s=a==='kbi-tag'?v:($('#kbiTag')||{}).value||'',x=s.trim().replace(/^#/,'');if(!x)return;const o=view.kbi?kbRef(view.kbi).o:view.kbn;if(!o)return;
    const on=a==='kbi-tagnew'||!(o.tags||[]).includes(x);o.tags=(o.tags||[]).filter(y=>y!==x);if(on)o.tags.push(x);db.tags=db.tags||[];if(!db.tags.includes(x))db.tags.push(x);if(view.kbi)kbRef(view.kbi).save();else keepDraft();return paintSheet()}
  if(a==='kbi-del'){if(!b.dataset.sure){b.dataset.sure=1;b.classList.add('sure');b.textContent='متأكد؟';return}kbRef(view.kbi).del();closeSheet();toast('تم الحذف');return}
  if(a==='kbn-type'){if(!view.kbn){const tx=(($('#ndText')||{}).value||'');dropDraft();return openKBNew(v,tx)}view.kbn.type=v;db.lastKbType=v;keepDraft();return paintSheet()}
  if(a==='kbn-plan'){const tx=(kbnTxt()||'');view.kbn=null;dropDraft();openNote(null,true);view.nd.mode='plan';view.nd.text=tx;keepDraft();return paintSheet()}
  if(a==='kbn-src'){view.kbn.src=view.kbn.src===v?'':v;return paintSheet()}
  if(a==='cap-resume'){setCapCur(v);view.capEdit=false;return openCap()}
  if(a==='kbn-split'){return splitToReview(kbnTxt()||view.kbn.t)}
  if(a==='kbn-one'){view.kbn.multiOk=true;view.kbn.multi=false;paintSheet();const sb=$('[data-act="kbn-save"]');sb&&sb.click();return}
  if(a==='kbn-pin'){view.kbn.pin=!view.kbn.pin;if(view.kbn.pin)view.kbn.hz=true;const ti=$('#kbnTi');if($('#kbnText'))view.kbn.t=kbnTxt();if(ti)view.kbn.ti=ti.value;return paintSheet()}
  if(a==='kbn-hz'){view.kbn.hz=!view.kbn.hz;const ti=$('#kbnTi');if($('#kbnText'))view.kbn.t=kbnTxt();if(ti)view.kbn.ti=ti.value;return paintSheet()}
  if(a==='kbn-save'){const s=view.kbn,tx0=(kbnTxt()||s.t||'').trim(),L0=['بيان','ملخص'].includes(s.type)?[]:splitItems(tx0,s.type),one=L0.length===1&&L0[0].ti?L0[0]:null,_t=one&&(s.type=one.type),tx=one?one.text:tx0,ti=(($('#kbnTi')||{}).value||s.ti||(one?one.ti:'')).trim();
    if(one){const el=$('#kbnText');if(el&&el.tagName!=='TEXTAREA'){el.innerHTML=el.innerHTML.replace(/^(\s*<div>)?\s*(?:ال)?عنوان\s*[:：][^<]*(<\/div>|<br>)?/,'');}s.t=tx;if(s.h)s.h=s.h.replace(/^(\s*<div>)?\s*(?:ال)?عنوان\s*[:：][^<]*(<\/div>|<br>)?/,'')}
    if(!tx){toast('اكتب النص أولًا');return}if(!ti&&L0.length<2){toast('أضف عنوانًا يذكّرك بالموضوع عند المراجعة');const t=$('#kbnTi');t&&t.focus();return}if(!['بيان','ملخص'].includes(s.type)&&!s.multiOk&&splitItems(tx,s.type).length>1){s.multi=true;s.t=tx;const ti0=$('#kbnTi');if(ti0)s.ti=ti0.value;keepDraft();return paintSheet()}if(dupAsk(b,tx,null,['بيان','ملخص'].includes(s.type)))return;
    if(s.type==='فائدة'){const nid=uid('n');if(s.hz)setHz('n|'+nid,true);db.notes.push({id:nid,ts:Date.now(),...(s.pin?{pin:dayKey()}:{}),k:dayKey(),mosque:curMosque(),text:tx,ti,by:s.by||'',...(kbnH(s,tx)?{h:kbnH(s,tx)}:{}),src:s.src||'',topics:s.tags||[],...(s.url?{url:s.url}:{})});dropDraft();save();view.kbn=null;closeSheet();toast('تمت الإضافة إلى المكتبة');return}db.kb=db.kb||[];const sid=uid('kb');if(s.hz)setHz('s|'+sid,true);db.kb.push({id:sid,ts:Date.now(),...(s.pin?{pin:dayKey()}:{}),k:dayKey(),type:s.type,ti,t:tx,by:s.by||'',...(kbnH(s,tx)?{h:kbnH(s,tx)}:{}),tags:s.tags||[],src:s.src||'',...(s.url?{url:s.url}:{})});dropDraft();save();view.kbn=null;closeSheet();toast(s.hz?'أُضيف إلى المكتبة والحفظ':'أُضيف إلى المكتبة');if(view.kbnBack){const fb=view.kbnBack;view.kbnBack=null;openFault(fb)}return}
  if(a==='p40-edit')return openP40();
  if(a==='p40-add'){const v2=$('#p40-new').value.trim();if(!v2){toast('اكتب البند أولًا');return}db.p40.push({id:uid('p40'),text:v2,link:$('#p40-newlink').value||null});save();paintSheet();render();toast('تمت الإضافة');return}
  if(a==='p40-del'){if(!b.dataset.sure){b.dataset.sure=1;b.style.color='var(--alert)';toast('اضغط مرة أخرى للحذف');return}db.p40=db.p40.filter(x=>x.id!==id);save();paintSheet();return render()}
  if(a==='p40-mv'){const i=db.p40.findIndex(x=>x.id===id),j=i+Number(b.dataset.n);if(j<0||j>=db.p40.length)return;[db.p40[i],db.p40[j]]=[db.p40[j],db.p40[i]];save();paintSheet();return render()}
  if(a==='p40'){const l=logOf(k);l._p40=toggle(l._p40||[],id);buzz();return upd()}
  /* navigation */
  if(a==='go'){view.sub=v;if(v==='review')view.step=0;view.endAsk=false;closeSheet(true);render();scrollTo(0,0);return}
  if(a==='back'){view.sub=null;render();scrollTo(0,0);return}
  if(a==='d-rem'){const d=byId(b.dataset.id);if(!d)return;if(v==='')delete d.rem;else{d.rem={at:(d.rem&&d.rem.at)||remAt(d),rep:+v};if(!NT.on)toast('فعّل الإشعارات من الإعدادات ← التنبيهات')}d.u=Date.now();return upd()}
  if(a==='fast-ntf'){closeSheet(true);view.sub='set-ntf';render();return scrollTo(0,0)}
  if(a==='hij-adj'){const r=hijRaw(dayKey()),o=db.settings.hijAdj,c=o&&o.ym===r.ym?o.n:0;db.settings.hijAdj={ym:r.ym,n:Math.max(-2,Math.min(2,c+(+b.dataset.n)))};save();return render()}
  if(a==='ed-mode'){view.edM=v;return paintSheet()}
  if(a==='sf-del'||a==='sf-add'){const d=byId(b.dataset.id);if(!d)return;const L=simpleFields(d).map(f=>f.id),f=b.dataset.f;if(a==='sf-del'){if(L.length<2)return toast('يبقى سؤال واحد على الأقل');L.splice(L.indexOf(f),1)}else L.push(f);d.sf=L;return upd()}
  if(a==='allD'){view.allD=!view.allD;return render()}
  if(a==='go-khuruj'){view.sub='khuruj';return render()}
  if(a==='go-settings'){view.sub='settings';return render()}
  if(a==='go-custom'){view.sub='custom';return render()}
  if(a==='settings'){view.sub='settings';render();scrollTo(0,0);return}
  if(a==='cat'){view.sub='cat';view.cat=v;render();scrollTo(0,0);return}
  if(a==='filter'){view.filter=v;return render()}
  if(a==='talk'){const k=view.day||dayKey();db.talk=db.talk||{};const n=Math.max(0,talkN(k)+(+b.dataset.n));db.talk[k]={...(db.talk[k]||{}),n,t:Date.now()};save();if(+b.dataset.n>0&&navigator.vibrate)navigator.vibrate(15);if(n===talkGoal()&&+b.dataset.n>0)toast('ما شاء الله، بلغت هدف اليوم');return sheetEl?upd():render()}
  if(a==='talk-g'){db.talkGoal=Math.max(1,talkGoal()+(+b.dataset.n));db.talkGoalU=Date.now();return upd()}
  if(a==='talk-goal')return openSheet(()=>{const k=view.day||dayKey(),st=(act,v,lab)=>`<div class="fld"><span class="lb">${lab}</span><div class="stp"><button class="btn ghost" data-act="${act}" data-n="-1" aria-label="إنقاص">−</button><b>${num(v)}</b><button class="btn ghost" data-act="${act}" data-n="1" aria-label="زيادة">+</button></div></div>`;return {head:'<h2 class="title">الكلام عن الله</h2>',body:st('talk',talkN(k),k===dayKey()?'عدد اليوم':'عدد هذا اليوم')+st('talk-g',talkGoal(),'الهدف اليومي')}});
  if(a==='vows-tog'){foldSet('vows',FOLD.vows===false);return render()}
  if(a==='plan-tog'){foldSet('plan',FOLD.plan===false);return render()}
  if(a==='vows-edit')return vowsSheet();
  if(a==='vows-save'){const items=(($('#vwItems')||{}).value||'').split('\n').map(x=>x.trim()).filter(Boolean);db.vows={head:(($('#vwHead')||{}).value||'').trim(),items,u:Date.now()};save();closeSheet();return render()}
  if(a==='go-today'){view.day=dayKey();return render()}
  if(a==='day-shift'){const t=dayKey(),n=shift(view.day,+b.dataset.n);view.day=n>t?t:n;render();scrollTo(0,0);return}
  if(a==='open-day'){view.day=b.dataset.k;view.tab='today';view.sub=null;render();scrollTo(0,0);return}
  if(a==='ready'){view.ready++;return render()}
  if(a==='wz'){view.step=Math.max(0,Math.min(STEPS.length-1,view.step+Number(b.dataset.n)));render();scrollTo(0,0);return}
  if(a==='rv-done'){(db.reviews[k]||(db.reviews[k]={})).done=true;save();view.sub='harvest';render();scrollTo(0,0);return}
  if(a==='month'){const [y,m]=view.month.split('-').map(Number),dt=new Date(y,m-1+Number(b.dataset.n),1);view.month=dt.getFullYear()+'-'+pad(dt.getMonth()+1);return render()}
  if(a==='range'){view.range=Number(v);return render()}
  /* customize */
  if(a==='edit-deed'){view.mustBack=sheetEl&&sheetRender&&sheetRender.name==='mustR';return openDeedEditor(id)}
  if(a==='mv'&&d){const i=db.deeds.indexOf(d),same=db.deeds.map((x,j)=>[x,j]).filter(([x])=>x.cat===d.cat),pos=same.findIndex(([x])=>x===d),to=same[pos+Number(b.dataset.n)];if(!to)return;db.deeds[i]=to[0];db.deeds[to[1]]=d;return upd()}
  if(a==='d-on'&&d){d.on=v==='1';return upd()}
  if(a==='d-per'&&d){if(v)d.period=v;else delete d.period;return upd()}
  if(a==='d-day'&&d){const n=+v;if(!d.days){d.days=[n];return upd()}const D=[...d.days],i=D.indexOf(n);if(i>=0){if(D.length===1)return toast('يجب اختيار يوم واحد على الأقل');D.splice(i,1)}else D.push(n);if(D.length===7)delete d.days;else d.days=D.sort();return upd()}
  if(a==='d-del'&&d){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='اضغط مرة أخرى للتأكيد';return}db.deeds=db.deeds.filter(x=>x!==d);(db.removed=db.removed||[]).push(d.id);db.p40.forEach(p=>{if(p.link===d.id)p.link=null});closeSheet();toast('تم حذف العمل');return}
  if(a==='d-add'){const name=$('#nd-name').value.trim();if(!name){toast('اكتب اسم العمل');return}
    const nd={id:uid('c'),name,cat:v,slot:$('#nd-slot').value,on:true,perf:[{id:'perf',label:'الأداء',type:'one',opts:['اتعمل','جزء منه','ما اتعملش']}],heart:H('heart'),st:{f:'perf',map:{'اتعمل':'done','جزء منه':'part','ما اتعملش':'miss'}}};
    if(v==='adab'){nd.perf=[];nd.heart=[];nd.noClose=true;nd.st={avg:true};nd.slot='review'}
    db.deeds.push(nd);save();render();openDeedEditor(nd.id);return}
  const F=d&&b.dataset.s?(secArr(d,b.dataset.s).find(f=>f.id===fid)):null;
  if(a==='fl-del'&&d){if(!b.dataset.sure){b.dataset.sure=1;b.style.color='var(--alert)';toast('اضغط مرة أخرى للحذف');return}d[b.dataset.s]=secArr(d,b.dataset.s).filter(f=>f.id!==fid);if(d.st&&(d.st.f===fid||d.st.num===fid))d.st={any:true};return upd()}
  if(a==='op-del'&&F){F.opts.splice(Number(b.dataset.i),1);return upd()}
  if(a==='op-add'&&F){const inp=document.getElementById(`op-${b.dataset.s}-${fid}`),val=inp.value.trim();if(!val)return;F.opts.push(val);return upd()}
  if(a==='it-del'&&F){F.items.splice(Number(b.dataset.i),1);return upd()}
  if(a==='it-add'&&F){const val=document.getElementById('it-'+fid).value.trim();if(!val)return;F.items.push({n:val,goal:Number(document.getElementById('itg-'+fid).value||100)});return upd()}
  if(a==='fl-add'&&d){const s=b.dataset.s,lab=document.getElementById('nf-'+s).value.trim(),ty=document.getElementById('nft-'+s).value;if(!lab){toast('اكتب السؤال');return}
    const f={id:uid('q'),label:lab,type:ty};if(ty==='one'||ty==='many')f.opts=d.cat==='adab'?['قصّرت','إلى حدٍّ ما','التزمت']:[];if(ty==='num'){f.goal=10;f.unit=''}if(d.cat==='adab'&&ty==='one')f.cmt=true;
    secArr(d,s).push(f);upd();toast(f.opts?'أضف الاختيارات بالأسفل':'تمت إضافة السؤال');return}
  /* zad */
  if(a==='zad'){view.zad=v;return render()}
  if(a==='zad-go'){closeSheet(true);if(v==='kb'){if(APP!=='zad'){location.href='zad/';return}view.tab='lib';view.ilm='kb';view.sub=null;render();scrollTo(0,0);return}view.tab='zad';view.zad=v;view.sub=null;render();scrollTo(0,0);return}
  if(a==='gtype'){view.gtype=v;return render()}
  const WL=w=>{const [t2,x]=w.split(':');return t2==='j'?db.goals[x]:(db.gsecs.find(s=>s.id===x)||{items:[]}).items};
  if(a==='goal-add'){const w=b.dataset.w,isJ=w[0]==='j',el=isJ?$('#gj-text'):document.getElementById('g-'+w.slice(2)),text=el.value.trim();if(!text){toast('اكتب الهدف أولًا');return}
    const g={id:uid('g'),text,done:false};if(isJ){g.metric=$('#gj-m').value;g.target=Number($('#gj-t').value||0);if(!g.target){toast('اكتب الرقم');return}}WL(w).push(g);return upd()}
  if(a==='goal-done'){const g=WL(b.dataset.w).find(x=>x.id===id);if(g){g.done=!g.done;buzz()}return upd()}
  if(a==='goal-del'){const arr=WL(b.dataset.w),i=arr.findIndex(x=>x.id===id);if(i>=0)arr.splice(i,1);return upd()}
  if(a==='g-order'){view.gOrder=!view.gOrder;render();scrollTo(0,0);return}
  if(a==='goal-mv'||a==='gsec-mv'){const arr=a==='goal-mv'?WL(b.dataset.w):db.gsecs,i=arr.findIndex(x=>x.id===id),k=i+Number(b.dataset.n);if(i<0||k<0||k>=arr.length)return;[arr[i],arr[k]]=[arr[k],arr[i]];buzz();save();render();
    const el=document.querySelector(`[data-act="${a}"][data-id="${id}"]`);if(el)el.closest(a==='goal-mv'?'.check':'section').animate([{background:'var(--lime)'},{background:'transparent'}],{duration:600});return}
  if(a==='gsec-add'){const val=$('#gsec-new').value.trim();if(!val)return;db.gsecs.push({id:uid('s'),name:val,items:[]});return upd()}
  if(a==='gsec-del'){const s=db.gsecs.find(x=>x.id===id);if(s&&s.items.length&&!b.dataset.sure){b.dataset.sure=1;toast('القسم يحتوي على أهداف. اضغط مرة أخرى للحذف');return}db.gsecs=db.gsecs.filter(x=>x.id!==id);return upd()}
  if(a==='dkind'){view.dkind=v;const t2=$('#duaText').value;render();$('#duaText').value=t2;return}
  if(a==='dua-add'){const val=$('#duaText').value.trim();if(!val){toast('اكتب الدعاء أولًا');return}db.duas.push({id:uid('dua'),text:val,k:view.dkind||'mine'});upd();toast('تم حفظ الدعاء');return}
  if(a==='dua-del'){if(!b.dataset.sure){b.dataset.sure=1;toast('اضغط مرة أخرى للحذف');return}db.duas=db.duas.filter(x=>x.id!==id);return upd()}
  if(a==='fq-open'){view.kbn=null;view.nd=null;view.fqWin=false;return openFQ()}
  if(a==='fq-mode'){view.fqWin=!!v;return paintSheet()}
  if(a==='fq-dec'){const W=!!view.fqWin,td=dayKey(),e=E('tazkiya',td),o=e.a[W?'fw':'f']||{},f=db.faults.find(x=>x.id===id);if(o[id]>0)o[id]--;if(f&&f.log&&f.log.length){const L=f.log[f.log.length-1];if(L.k===td&&(L.kind||'')===(W?'win':'')&&!L.felt&&!L.next&&f.log.filter(x=>x.k===td&&(x.kind||'')===(W?'win':'')).length>o[id])f.log.pop()}buzz();save();render();paintSheet();toast(`أُزيلت مرة · ${f?f.name:''}: ${num(o[id]||0)} اليوم`);return}
  if(a==='fq'){const f=db.faults.find(x=>x.id===id);return f&&fqLog(f)}
  if(a==='fq-new'){const val=(($('#fqNew')||{}).value||'').trim();if(!val){toast('اكتب العيب أولًا');return}let f=db.faults.find(x=>x.name===val);if(!f){f={id:uid('flt'),g:'other',name:val,virtue:'',mode:'watch',on:true,detail:'',hist:[],stg:[],rules:[],log:[]};db.faults.push(f);suggestFault(f.id,true)}return fqLog(f)}
  if(a==='fault'){view.fOpen={};view.flog=null;view.fEditName=false;view.rEdit='';return openFault(id)}
  if(a==='f-add'){const val=$('#fn-'+v).value.trim();if(!val){toast('اكتب الخُلق أولًا');return}const nf={id:uid('flt'),g:v,name:'',virtue:val,mode:'watch',on:true,detail:'',hist:[],stg:[],rules:[],log:[]};db.faults.push(nf);save();render();view.fOpen={};view.flog=null;openFault(nf.id);suggestFault(nf.id,true);return}
  if(a==='f-on'){const f=db.faults.find(x=>x.id===id);if(f)f.on=v==='1';return upd()}
  if(a==='f-mode'){const f=db.faults.find(x=>x.id===id);if(!f)return;if(v==='focus'&&f.mode!=='focus'&&db.faults.filter(x=>x.mode==='focus').length>=2)toast('يُفضّل ألا تزيد عيوب التركيز عن اثنين');f.mode=v;f.on=v!=='off';return upd()}
  if(a==='f-stage'){const f=db.faults.find(x=>x.id===id);if(!f)return;f.stg=f.stg||[];const k=dayKey(),last=f.stg[f.stg.length-1];if(last&&last[0]===k)last[1]=Number(v);else f.stg.push([k,Number(v)]);buzz();return upd()}
  if(a==='f-fold'){view.fOpen=view.fOpen||{};view.fOpen[v]=!view.fOpen[v];return paintSheet()}
  if(a==='f-kb'){const f=db.faults.find(x=>x.id===id);if(!f)return;view.kbnBack=f.id;return openKBNew(v,'',{type:v,t:'',tags:[vName(f)],src:''})}
  if(a==='dhist'){view.dhN=view.range||14;return openDeedHist(id)}
  if(a==='dh-n'){view.dhN=Number(v);return paintSheet()}
  if(a==='dh-day'){const k=b.dataset.k,i2=view.dhId;view.kbiBack=null;closeSheet(true);view.dhBack=i2;return openDeed(i2,k)}
  if(a==='rt')return rtApply(v);
  if(a==='go-zad'){location.href='zad/';return}
  if(a==='go-waqfa'){location.href='../';return}
  if(a==='sess-go'){closeSheet(true);return startSess()}
  if(a==='sess-lib'){closeSheet(true);return startSess('lib')}
  if(a==='sess-hz'){const k=v;setHz(k,!inHz(k));save();toast(inHz(k)?'أُضيف إلى الحفظ':'أُزيل من الحفظ');return render()}
  if(a==='sess-open'){view.sess.open=true;return render()}
  if(a==='sess-rate'){const S=view.sess,key=S.q[S.i],q=Number(v);S.seen=S.seen||{};const m0=S.wird&&wSt(dayKey()).min,bx=((db.kbr||{})[key]||{}).box||0;if(!S.seen[key]){const r=srsRate(key,q);S.seen[key]=1;const w=(ZT().w||{})[dayKey()];if(w){if(r.box>=4&&bx<4)w.m=(w.m||0)+1;w.u=Date.now()}}buzz();if(S.wird)wMin(m0);S.stats.n++;if(q>=2)S.stats.ok++;if(q===0&&!S.again[key]){S.again[key]=1;S.q.push(key)}S.i++;S.open=false;render();scrollTo(0,0);return}
  if(a==='sess-end'){if(view.sess&&!view.sess.wird&&!view.sess.done&&view.sess.i<view.sess.q.length&&view.sess.stats.n){view.sess.done=true;return render()}view.sess=null;view.sub=null;render();scrollTo(0,0);return}
  if(a==='col-rev'){const c=db.cols.find(x=>x.id===view.colId);return startSess(c.items.map(colOf).filter(Boolean),c.name)}
  if(a==='kbt-mgr'){view.kbnBack2={...view.kbn};return openTypeMgr()}
  if(a==='ty-add'){const n2=(($('#tyNew')||{}).value||'').trim();if(!n2)return;db.kbTypes=[...ZTYPES()];if(!db.kbTypes.includes(n2))db.kbTypes.push(n2);save();return paintSheet()}
  if(a==='ty-del'){const n=typeCount(v);if(n){toast(`يحتوي هذا النوع على ${n} عنصر. انقلها أو غيّر اسم النوع أولًا`);return}if(!b.dataset.sure){b.dataset.sure=1;b.textContent='متأكد؟';return}db.kbTypes=ZTYPES().filter(x=>x!==v);if(db.lastKbType===v)db.lastKbType='';save();return paintSheet()}
  if(a==='ty-ren'){const n2=(prompt('الاسم الجديد',v)||'').trim();if(!n2||n2===v)return;const T=ZTYPES();db.kbTypes=T.includes(n2)?T.filter(x=>x!==v):T.map(x=>x===v?n2:x);(db.kb||[]).forEach(x=>{if(x.type===v)x.type=n2});save();return paintSheet()}
  if(a==='ty-done'){const k=view.kbnBack2;view.kbnBack2=null;if(k){const t=ZTYPES().includes(k.type)?k.type:ZTYPES()[0];return openKBNew(t,k.t,{...k,type:t})}return closeSheet()}
  if(a==='kbt-new'){const n2=prompt('اسم النوع الجديد');const s2=(n2||'').trim();if(!s2)return;db.kbTypes=[...ZTYPES()];if(!db.kbTypes.includes(s2))db.kbTypes.push(s2);if(view.kbn)view.kbn.type=s2;save();return paintSheet()}
  if(a==='c-new'||a==='c-join'){const val=(($(a==='c-new'?'#cName':'#cCode')||{}).value||'').trim();if(a==='c-join'&&!val){toast('اكتب الرمز');return}
    (async()=>{try{const j=await circleCall(a==='c-new'?'create_circle':'join_circle',a==='c-new'?{cname:val}:{ccode:val});if(j.error){toast('الرمز غير صحيح');return}
      db.circle={id:j.id,name:j.name,code:j.code,owner:a==='c-new'};db.cmeta={pull:'1970-01-01T00:00:00Z',h:{}};save();view.cmem=null;render();toast(a==='c-new'?'تم الإنشاء. أرسل الرمز لصاحبك':'دخلت الحلقة ✓');await circleSync();render()}catch(e){toast('لا يوجد اتصال، حاول مرة أخرى')}})();return}
  if(a==='c-share'){const C=db.circle,msg=`تعالى نذاكر مع بعض على زاد\nالكود: ${C.code}\nhttps://designpple2-wq.github.io/waqfa-/zad/`;if(navigator.share)navigator.share({text:msg}).catch(()=>{});else{navigator.clipboard&&navigator.clipboard.writeText(msg);toast('تم النسخ')}return}
  if(a==='c-leave'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='هل أنت متأكد؟ ستختفي عناصر الآخرين من جهازك';return}(async()=>{try{await rest(`circle_members?circle_id=eq.${db.circle.id}&user_id=eq.${auth.uid}`,{method:'DELETE'})}catch(e){}db.circle=null;db.shared={};db.cmeta=null;save();render()})();return}
  if(a==='cap-open'){dropDraft();return openCap()}
  if(a==='cap-run')return capRun();
  if(a==='cap-ins'){view.capIns=!view.capIns;const t=$('#capText');if(t)capOf().t=t.value;paintSheet();const i=$('#capIns');i&&i.focus();return}
  if(a==='cap-items')return capItems(capOf().id);
  if(a==='ntf-on')return ntfOn();if(a==='ntf-off')return ntfOff();if(a==='ntf-test')return ntfTest();
  if(a==='ntf-k'){const k=b.dataset.k;NT.prefs={...NDEF,...(NT.prefs||{})};NT.prefs[k]=NT.prefs[k]?'':NDEF[k];return ntfPrefs()}
  if(a==='ntf-pin'){NT.prefs={...NDEF,...(NT.prefs||{})};NT.prefs.pin=NT.prefs.pin===false;return ntfPrefs()}
  if(a==='cap-msgx'){delete capOf().msg;save();return paintSheet()}
  if(a==='cap-new'){view.capEdit=false;const t=$('#capText');if(t)capOf().t=t.value;setCapCur(null);capOf();save();return paintSheet()}
  if(a==='cap-pick'){view.capEdit=false;const t=$('#capText');if(t)capOf().t=t.value;setCapCur(b.dataset.v);save();return paintSheet()}
  if(a==='cap-del'){if(!b.dataset.sure){b.dataset.sure=1;b.style.color='var(--alert)';toast('اضغط مرة أخرى للحذف');return}db.caps=db.caps.filter(x=>x.id!==b.dataset.v);(db.gone=db.gone||{})[b.dataset.v]=Date.now();jrnlDel(b.dataset.v);save();return paintSheet()}
  if(a==='cap-mode'){const c=capOf(),t=$('#capText');if(t)c.t=t.value;c.mode=b.dataset.v;save();return paintSheet()}
  if(a==='kbi-hz'){if(!v||v==='undefined|undefined|undefined')return;setHz(v,!inHz(v));save();buzz();toast(inHz(v)?'أُضيف إلى الحفظ وسيظهر في مراجعتك اليومية':'أُزيل من الحفظ، وما زال في المكتبة');return paintSheet()}
  if(a==='hz-s'){view.hzS=view.hzS===v?'':v;return render()}
  if(a==='hz-t'){view.hzT=view.hzT===v?'':v;return render()}
  if(a==='kb-hzf'){view.kbHz=!view.kbHz;return render()}
  if(a==='tags-tog'){view.tagsOpen=!view.tagsOpen;return render()}
  if(a==='rt-tog'){if(view.kbn&&$('#kbnText')){view.kbn.t=kbnTxt();const ti=$('#kbnTi');if(ti)view.kbn.ti=ti.value}view.rt=!view.rt;return paintSheet()}
  if(a==='kbi-pin'){const r=kbRef(view.kbi);if(!r.o)return;r.o.pin=r.o.pin===dayKey()?'':dayKey();if(r.o.pin){const x=kbItems().find(y=>y.nid===view.kbi.n||y.cid===view.kbi.c||y.sid===view.kbi.s);if(x&&!inHz(x))setHz(kbKey(x),true)}r.save();buzz();toast(r.o.pin?'متفق عليه اليوم، ويظهر أول المراجعة':'أُزيل من المتفق عليه اليوم');return paintSheet()}
  if(a==='fix-run')return fixRun(v);
  if(a==='rv-open'){view.rvOpen=view.rvOpen===v?null:v;paintSheet();const i=$('#rvIns');i&&i.focus();return}
  if(a==='rv-send')return rvRun(v);
  if(a==='fix-use')return fixUse();
  if(a==='fix-x'){view.fix=null;return paintSheet()}
  if(a==='cap-on'){const x=capOf().items[b.dataset.i];x.on=!x.on;save();return paintSheet()}
  if(a==='cap-back'){view.capEdit=true;return paintSheet()}
  if(a==='cap-tags'){const i=+b.dataset.i;view.capTagI=view.capTagI===i?null:i;return paintSheet()}
  if(a==='cap-tag'){const it=(capOf().items||[])[+b.dataset.i];if(!it)return;const T=keepTags(it.tags);it.tags=T.includes(v)?T.filter(x=>x!==v):[...T,v];save();return paintSheet()}
  if(a==='cap-hz'||a==='cap-pin'){const it=(capOf().items||[])[+b.dataset.i];if(!it)return;if(a==='cap-pin'){it.pin=!it.pin;if(it.pin)it.hz=true}else{it.hz=!it.hz;if(!it.hz)it.pin=false}it.on=true;save();return paintSheet()}
  if(a==='cap-drop'){if(!b.dataset.sure){b.dataset.sure=1;b.textContent='متأكد؟';return}const c=capOf();c.items=null;view.capEdit=true;view.fix=null;save();toast('تم تجاهل النتيجة، وملاحظاتك كما هي');return paintSheet()}
  if(a==='cap-res'){view.capEdit=false;return paintSheet()}
  if(a==='cap-add')return capAdd();
  if(a==='quiz'){closeSheet(true);return openQuiz(b.dataset.key||'')}
  if(a==='qz-rev'){view.qz.shown[b.dataset.i]=1;return paintSheet()}
  if(a==='qz-all'){view.qz.hide.forEach((h,i)=>{if(h)view.qz.shown[i]=1});return paintSheet()}
  if(a==='col-add'){const v2=(($('#colNew')||{}).value||'').trim();if(!v2)return;db.cols=db.cols||[];db.cols.push({id:uid('c'),name:v2,items:[]});save();return render()}
  if(a==='col-open'){view.colId=id;view.colOrder=false;view.sub='col';render();scrollTo(0,0);return}
  if(a==='col-pick'){view.pq='';return openColPick()}
  if(a==='col-order'){view.colOrder=!view.colOrder;return render()}
  if(a==='col-del'){if(!b.dataset.sure){b.dataset.sure=1;b.classList.add('sure');b.textContent='متأكد؟';return}db.cols=db.cols.filter(c=>c.id!==view.colId);view.sub=null;save();return render()}
  if(a==='col-mv'){const c=db.cols.find(x=>x.id===view.colId),i=c.items.indexOf(b.dataset.key),k2=i+Number(b.dataset.n);if(i<0||k2<0||k2>=c.items.length)return;[c.items[i],c.items[k2]]=[c.items[k2],c.items[i]];save();return render()}
  if(a==='col-tog'){const c=(db.cols||[]).find(x=>x.id===b.dataset.c),k2=b.dataset.key;if(!c)return;c.items=c.items.includes(k2)?c.items.filter(y=>y!==k2):[...c.items,k2];save();buzz();if(sheetEl){paintSheet()}if(view.sub==='col')render();return}
  if(a==='f-sug')return suggestFault(id);
  if(a==='f-ename'){view.fEditName=!view.fEditName;return paintSheet()}
  if(a==='r-edit'){view.rEdit=v;return paintSheet()}
  if(a==='f-pick')return openKBPick(id);
  if(a==='pk'){const f=db.faults.find(x=>x.id===view.kbiBack),vv=vName(f),R2=kbRef(b.dataset.n?{n:b.dataset.n}:b.dataset.c?{c:b.dataset.c}:b.dataset.s?{s:b.dataset.s}:{k:b.dataset.k,id:b.dataset.id,f:b.dataset.f,e:b.dataset.e});if(!R2.o)return;
    const tg=R2.o.tags||[];R2.o.tags=tg.includes(vv)?tg.filter(x=>x!==vv):[...tg,vv];db.tags=db.tags||[];if(!db.tags.includes(vv))db.tags.push(vv);R2.save();buzz();return paintSheet()}
  if(a==='fr-add'){const f=db.faults.find(x=>x.id===id);f.rules=f.rules||[];const nr={id:uid('r'),a:'',b:''};f.rules.push(nr);view.rEdit=nr.id;save();paintSheet();const ins=sheetEl.querySelectorAll('[data-act=fr][data-k=a]');ins.length&&ins[ins.length-1].focus();return}
  if(a==='fr-del'){const f=db.faults.find(x=>x.id===id);f.rules=(f.rules||[]).filter(x=>x.id!==b.dataset.r);save();return paintSheet()}
  if(a==='fl-new'){view.flog=v?{kind:'win'}:null;return paintSheet()}
  if(a==='fl-kind'){view.flog.kind=v;const keep=['flWhat','flFelt','flNext'].map(i=>($('#'+i)||{}).value||'');paintSheet();['flWhat','flFelt','flNext'].forEach((i,j)=>{const x=$('#'+i);if(x)x.value=keep[j]});return}
  if(a==='fl-save'){const f=db.faults.find(x=>x.id===id),g=i=>(($('#'+i)||{}).value||'').trim(),o={id:uid('l'),k:dayKey(),kind:view.flog.kind,what:g('flWhat'),felt:g('flFelt'),next:g('flNext')};if(!o.what&&!o.next){toast('اكتب الموقف أولًا');return}f.log=f.log||[];f.log.push(o);save();view.flog=null;toast('تم التسجيل');return paintSheet()}
  if(a==='fdrill'&&d){const e=E(d.id);e.a=e.a||{};const m={...(e.a.fd||{})};if(m[b.dataset.k])delete m[b.dataset.k];else m[b.dataset.k]=true;e.a.fd=m;save();buzz();return sheetEl?paintSheet():render()}
  if(a==='fmore'){view.fmore=true;return sheetEl?paintSheet():render()}
  if(a==='f-del'){if(!b.dataset.sure){b.dataset.sure=1;b.classList.add('sure');b.textContent='متأكد؟';return}db.faults=db.faults.filter(x=>x.id!==id);closeSheet();return}
  /* notes */
  if(a==='ntag'){view.newTag=v;const t2=$('#nText').value;render();$('#nText').value=t2;return}
  if(a==='nfilter'){view.ntag=v;return render()}
  if(a==='note-add'){const val=$('#nText').value.trim();if(!val){toast('اكتب النقطة أولًا');return}addNote(val,view.newTag||NTAGS[0]);upd();toast('تم الحفظ');return}
  if(a==='note-del'){if(!b.dataset.sure){b.dataset.sure=1;toast('اضغط مرة أخرى للحذف');return}db.notes=db.notes.filter(x=>x.id!==id);return upd()}
  /* journey */
  if(a==='jtype'){view.jtype=v;return render()}
  if(a==='jbegin'){const ty=view.jtype||'d40',t2=JTYPES[ty],start=($('#jstart')||{}).value||dayKey(),jid='j'+Date.now(),stages=t2.stages.map((n,i)=>({id:jid+'s'+i,name:n,kind:t2.stageKind}));
    db.journeys.push({id:jid,type:ty,days:t2.days,start,status:'active',stages,curStage:stages[0].id,mosques:[],shura:{}});upd();toast('بدأ الخروج، تقبّل الله');return}
  const j=activeJ();
  if(a==='stage-add'&&j){const n=$('#stageName').value.trim();if(!n){toast('اكتب اسم المرحلة');return}const st={id:j.id+'s'+Date.now(),name:n,kind:$('#stageKind').value};j.stages.push(st);j.curStage=st.id;return upd()}
  if(a==='stage-rename'&&j){const n=$('#stageName').value.trim();if(!n){toast('اكتب الاسم');return}const st=j.stages.find(x=>x.id===j.curStage);st.name=n;st.kind=$('#stageKind').value;return upd()}
  if(a==='mosque-add'&&j){const n=$('#mosqueName').value.trim();if(!n){toast('اكتب اسم المسجد');return}j.mosques.push({id:'m'+Date.now(),name:n,stage:j.curStage,start:dayKey()});upd();toast('تم تسجيل المسجد');return}
  if(a==='jend'&&j){if(!view.endAsk){view.endAsk=true;return render()}j.status='archived';j.end=dayKey();view.endAsk=false;upd();toast('تمت أرشفة الخروج');return}
  if(a==='person-add'&&j){const n=$('#pName').value.trim(),p=$('#pPhone').value.trim();if(!n){toast('اكتب الاسم');return}db.people.push({id:'p'+Date.now(),name:n,phone:p,date:k,j:j.id,mosque:curMosque()});upd();toast('أُضيف إلى الأحباب');return}
  if(a==='mine'&&j){const sh=shuraOf(j,k),x=sh.assign[v]||(sh.assign[v]={});x.mine=!x.mine;return upd()}
  /* backup */
  if(a==='backup'){const txt=JSON.stringify(db);if(navigator.share)navigator.share({title:'نسخة وقفة '+dayKey(),text:txt}).then(markBackup,()=>{});else copyText(txt);return}
  if(a==='copy')return copyText(JSON.stringify(db));
  if(a==='import'){try{toast(doImport($('#importBox').value));save();render()}catch(e){toast('هذا النص ليس نسخة صالحة')}return}
});
document.addEventListener('change',ev=>{const el=ev.target,a=el.dataset.act;if(!a)return;if(a==='d-remt'){const d=byId(el.dataset.id);if(d&&d.rem&&/^\d{2}:\d{2}$/.test(el.value)){d.rem.at=el.value;d.u=Date.now();save()}return}if(a==='ntf-aft'){NT.prefs={...NDEF,...(NT.prefs||{})};NT.prefs[el.dataset.k||'aft']=+el.value;ntfPrefs();return}if(a==='ntf-t'){if(/^\d{2}:\d{2}$/.test(el.value)){NT.prefs={...NDEF,...(NT.prefs||{})};NT.prefs[el.dataset.k]=el.value;ntfPrefs()}return}const id=el.dataset.id,d=id&&byId(id),fid=el.dataset.f,v=el.value;
  if(a==='ppl-f'){const p=(db.people||[]).find(x=>x.id===id);if(p){p[fid]=v.trim();save();render()}return}
  if(a==='pt-f'){const t=PTs()[+el.dataset.i];if(t){t[fid]=fid==='name'?(v.trim()||t.name):Math.max(1,Math.round(+v||1));t.ed=1;save();render()}return}
  if(a==='ppl-vcf'){const f=el.files&&el.files[0];if(f)f.text().then(t=>{const L=vcfParse(t);if(L.length)pImport(L);else toast('لم أجد جهات اتصال في الملف',true)});el.value='';return}
  if(a==='ppl-img'){const fs=[...(el.files||[])];if(fs.length)pImgs(fs);el.value='';return}
  if(a==='d-mq'&&d){const n=Math.max(0,Math.round(+v||0));if(n)d.mq=n;else delete d.mq;save();return render()}
  if(a==='d-mqc'&&d){const M=d.mq&&typeof d.mq==='object'?{...d.mq}:{},n=Math.max(0,Math.round(+v||0));if(n)M[el.dataset.k]=n;else delete M[el.dataset.k];d.mq=M;save();return render()}
  if(a==='ocr'){const file=el.files&&el.files[0];el.value='';if(!file)return;if(el.dataset.capm)return ocrImage(file,tgtCap());if(el.dataset.kbn)return ocrImage(file,tgtNew());const f=d&&findF(d,fid);if(f)ocrImage(file,tgtDeed(d,f));return}
  if(a==='kbtext'&&d){const e=E(id);e.a=e.a||{};const arr=kbArr(e.a[fid]),eid=el.dataset.e,o=arr.find(x=>x.id===eid);
    if(o)o.t=v.trim();else if(v.trim()){const nid=uid('e');arr.push({id:nid,t:v.trim()});el.dataset.e=nid}e.a[fid]=arr;delete e.miss;save();
    if(sheetEl){const hh=sheetEl.querySelector('.hh');if(hh)hh.innerHTML=sheetRender().head}return}
  if(['numin','text','cmt','cnt','fcnt'].includes(a)&&d){const e=E(id);e.a=e.a||{};
    if(a==='numin')e.a[fid]=Math.max(0,Number(v||0));if(a==='text')e.a[fid]=v.trim();if(a==='cmt')(e.c||(e.c={}))[fid]=v.trim();
    if(a==='cnt'||a==='fcnt')(e.a[fid]||(e.a[fid]={}))[el.dataset.k]=Math.max(0,Number(v||0));
    save();if(a!=='text'&&a!=='cmt')upd();else if(sheetEl){const hh=sheetEl.querySelector('.hh');if(hh)hh.innerHTML=sheetRender().head}return}
  const SI=el.dataset.i!=null?db.sched.items[Number(el.dataset.i)]:null;
  if(SI&&a.startsWith('sc-')){const P=timesFor(keyOf(new Date()));
    if(a==='sc-name')SI.name=v.trim()||SI.name;
    if(a==='sc-anchor'){const st=schedStart(SI,P);SI.anchor=v;SI.off=v==='clock'?((st%1440)+1440)%1440:Math.round(st-P[v])}
    if(a==='sc-time'){const [hh,mm]=v.split(':').map(Number);if(!isNaN(hh))SI.off=hh*60+mm}
    if(a==='sc-off')SI.off=Number(v||0);if(a==='sc-dur')SI.dur=Math.max(0,Number(v||0));if(a==='sc-link')SI.link=v;
    save();paintSheet();return}
  if(a==='p40-text'||a==='p40-link'){const it=db.p40.find(x=>x.id===id);if(!it)return;if(a==='p40-text')it.text=v.trim()||it.text;else it.link=v||null;save();return render()}
  if(a==='rv'){(db.reviews[view.day]||(db.reviews[view.day]={}))[el.dataset.f]=v.trim();save();return}
  const F=d&&el.dataset.s?secArr(d,el.dataset.s).find(f=>f.id===fid):null;
  if(a==='fl-label'&&F){F.label=v.trim()||F.label;return upd()}
  if(a==='fl-goal'&&F){F.goal=Math.max(1,Number(v||1));return upd()}
  if(a==='fl-unit'&&F){F.unit=v.trim();return upd()}
  if(a==='d-name'&&d){d.name=v.trim()||d.name;delete d.nameK;return upd()}
  if(a==='d-slot'&&d){d.slot=v;return upd()}
  const f=db.faults.find(x=>x.id===id);
  if(a==='f-name'&&f){f.name=v.trim()||f.name;return upd()}
  if(a==='f-detail'&&f){f.detail=v.trim();save();return}
  if(a==='cap-src'){if(srcPick(v,v=>{capOf().src=v},()=>openCap()))return;capOf().src=v;save();return}
  if(a==='cap-type'){const it=capOf().items[el.dataset.i];it.type=v;if(it.ah||!it.h){it.h=mdHTML(it.text,v);it.ah=1}save();return paintSheet()}
  if(a==='cap-ti'){capOf().items[el.dataset.i].title=v.trim();save();return}
  if(a==='cap-txt'){const it=capOf().items[el.dataset.i];it.text=v;it.h='';save();return}
  if(a==='nd-srcsel'&&view.nd){if(srcPick(v,v=>{view.nd.src=v;ndApply()},null))return;view.nd.src=v;ndApply();return}
  if(a==='kbn-srcsel'&&view.kbn){if(srcPick(v,v=>{view.kbn.src=v;keepDraft()},(k=>()=>{openKBNew(k.type,k.t,k)})({...view.kbn})))return;view.kbn.src=v;keepDraft();return}
  if(a==='kbi-text'){const r=kbRef(view.kbi);if(r.o){r.o.t=v.trim();r.save()}return}
  if(a==='kbn-text'){view.kbn.t=v;view.kbn.h='';return}
  if(a==='kbn-by'&&view.kbn){view.kbn.by=v.trim();keepDraft();return}
  if(a==='kbn-ti'&&view.kbn){view.kbn.ti=v.trim();keepDraft();return}
  if(a==='kbi-src'){const r=kbRef(view.kbi);if(!r.o)return;if(srcPick(v,x=>{r.o.src=x;r.save()},()=>openKBItem(view.kbi)))return;r.o.src=v;r.save();return}
  if(a==='kbi-by'){const r=kbRef(view.kbi);if(r.o){r.o.by=v.trim();r.save()}return}
  if(a==='kbi-ti'){const r=kbRef(view.kbi);if(r.o){r.o.ti=v.trim();r.save()}return}
  if(a==='sess-ti'){const x=kbItems().find(y=>kbKey(y)===el.dataset.key),r=x&&kbRef(x.nid?{n:x.nid}:x.cid?{c:x.cid}:x.sid?{s:x.sid}:{k:x.k,id:x.id,f:x.f,e:x.eid});if(r&&r.o){r.o.ti=v.trim();r.save();toast('تم حفظ العنوان')}return}
  if(a==='kbti'&&d){const e=E(id),o=kbArr((e.a||{})[fid]).find(x=>x.id===el.dataset.e);if(o){o.ti=v.trim();save()}return}
  if(a==='f-txt'&&f){f[el.dataset.k]=v.trim();save();return}
  if(a==='fr'&&f){const r=(f.rules||[]).find(x=>x.id===el.dataset.r);if(r){r[el.dataset.k]=v.trim();save()}return}
  if(a==='f-pct'&&f){const k=dayKey(),last=f.hist[f.hist.length-1];if(last&&last[0]===k)last[1]=Number(v);else f.hist.push([k,Number(v)]);return upd()}
  if(a==='daystart'){db.settings.dayStart=v||'03:30';save();toast('تم الحفظ');return}
  if(a==='city'){db.settings.city=v;save();toast('تم حفظ المحافظة');return}
  const j=activeJ();if(!j)return;
  if(a==='jstage'){j.curStage=v;save();return}
  if(a==='shura'){const sh=shuraOf(j,view.day),[g,ff]=el.dataset.path.split('.');(sh[g]||(sh[g]={}))[ff]=v.trim();save();return}
  if(a==='assign'){const sh=shuraOf(j,view.day),x=sh.assign[el.dataset.v]||(sh.assign[el.dataset.v]={});x.who=v.trim();save();return}
});
document.addEventListener('paste',ev=>{const el=ev.target.closest&&ev.target.closest('.rich');if(!el)return;const t=(ev.clipboardData||window.clipboardData).getData('text/plain');if(t==null)return;ev.preventDefault();
  const clean=t.replace(/\r/g,'').replace(/[\u00A0\u2000-\u200B\u202F\u3000]/g,' ').replace(/[ \t]{2,}/g,' ').replace(/\n{3,}/g,'\n\n').trim();document.execCommand('insertText',false,clean)});
document.addEventListener('input',ev=>{const a=ev.target.dataset.act;if(a==='tk-text'&&view.tk){const S=view.tk;S.t=ev.target.value;if(!S.man&&!S.id){const r=tkRead(S.t);if(r.at!==S.at){S.at=r.at;const e=$('#tkAt');if(e)e.value=S.at;document.querySelectorAll('[data-act="tk-p"]').forEach(c=>c.setAttribute('aria-pressed',c.dataset.v===S.at))}}return}if(a==='tk-at'&&view.tk){view.tk.at=ev.target.value;view.tk.man=1;document.querySelectorAll('[data-act="tk-p"]').forEach(c=>c.setAttribute('aria-pressed',c.dataset.v===view.tk.at));return}if((a==='kbn-ti'||a==='kbn-by')&&view.kbn){view.kbn[a==='kbn-ti'?'ti':'by']=ev.target.value;keepDraft()}if((a==='cap-ti'||a==='cap-txt')&&ev.target.dataset.i!=null){const it=(capOf().items||[])[+ev.target.dataset.i];if(it){if(a==='cap-ti')it.title=ev.target.value;else{it.text=ev.target.value;it.h=''}clearTimeout(rtT);rtT=setTimeout(save,600)}}if(ev.target.matches('textarea.inp'))fitTA(ev.target.parentNode);if(a==='kbq'){view.kbq=ev.target.value;const el=$('#kblist');if(el)el.innerHTML=kbList()}if(a==='hzq'){view.hzQ=ev.target.value;const el=$('#hzlist');if(el)el.innerHTML=hzList()}if(a==='nsearch'){view.nq=ev.target.value;$('#nlist').innerHTML=notesList()}if(a==='kbn-rich'&&view.kbn){const el=ev.target.closest('.rich');view.kbn.h=cleanHTML(el.innerHTML);view.kbn.t=(el.innerText??el.textContent).trim();clearTimeout(rtT);rtT=setTimeout(keepDraft,500);return}if(a==='cap-rich'){const el=ev.target.closest('.rich'),it=(capOf().items||[])[+el.dataset.i];if(it){it.ah=0;it.h=cleanHTML(el.innerHTML);it.text=(el.innerText??el.textContent).trim();clearTimeout(rtT);rtT=setTimeout(save,500)}return}if(a==='kbi-rich'||a==='nd-rich'){const el=ev.target.closest('.rich'),h=cleanHTML(el.innerHTML),tx=(el.innerText??el.textContent).trim();if(a==='nd-rich'&&view.nd){view.nd.text=tx;view.nd.h=h;ndApply()}else if(view.kbi){const r=kbRef(view.kbi);if(r.o){r.o.t=tx;r.o.h=h;clearTimeout(rtT);rtT=setTimeout(()=>r.save(),500)}}return}if(a==='cpq'){view.pq=ev.target.value;const el=$('#cpl'),c=(db.cols||[]).find(x=>x.id===view.colId);if(el&&c)el.innerHTML=colPickList(kbItems().filter(x=>!view.pq||x.text.includes(view.pq)),c)}if(a==='cap-text'){const c=capOf();c.t=ev.target.value;clearTimeout(rtT);rtT=setTimeout(()=>{save();jrnl(c)},600)}if(a==='cap-ins-t'){capOf().ins=ev.target.value;clearTimeout(rtT);rtT=setTimeout(save,600)}if(a==='pq'){view.pq=ev.target.value;const el=$('#pkl'),f=db.faults.find(x=>x.id===view.kbiBack);if(el&&f)el.innerHTML=pickList(kbItems().filter(x=>!view.pq||x.text.includes(view.pq)),vName(f))}if(a==='nd-text'&&view.nd){view.nd.text=ev.target.value;ndApply()}if(a==='nd-by'&&view.nd){view.nd.by=ev.target.value;ndApply()}if(a==='kbn-text'&&view.kbn){view.kbn.t=ev.target.value;keepDraft()}});
document.addEventListener('input',ev=>{if(ev.target.id==='ppq'){view.pq=ev.target.value;const L=$('#pplList');if(L)morph(L,pplLists())}});
document.addEventListener('focusout',ev=>{const el=ev.target;if(!el||!el.dataset||el.dataset.act!=='pl-txt'||el.dataset.skip)return;const pl=plan(el.dataset.k),t=el.textContent.replace(/\s+/g,' ').trim();if(el.dataset.new){if(t){pl.push(tkApply({id:uid('p'),t,done:false}));save();render()}return}const x=pl[el.dataset.i];if(!x)return;
  if(!t){const r=pl.splice(el.dataset.i,1)[0];if(r&&r.id)(db.gone||(db.gone={}))[r.id]=Date.now();save();return render()}if(t!==x.t){x.t=t;const a0=x.at;tkApply(x);x.u=Date.now();save();if(x.at!==a0)render()}});
document.addEventListener('keydown',ev=>{if((ev.key==='Enter'||ev.key==='Backspace')&&ev.target.dataset&&ev.target.dataset.act==='pl-txt'&&!ev.isComposing){if(plKey(ev))return}if(ev.key==='Enter'&&ev.target.id==='rvIns'){ev.preventDefault();const b=document.querySelector('[data-act="rv-send"]');b&&b.click();return}if(ev.key==='Enter'&&ev.target.id==='kbiTag'){ev.preventDefault();const b=document.querySelector('[data-act="kbi-tagnew"]');if(b)b.click();return}if(ev.key==='Enter'&&ev.target.id==='tagnew'){ev.preventDefault();const b=document.querySelector('[data-act="tag-new"]');if(b)b.click();return}if(ev.key==='Enter'&&ev.target.id&&ev.target.id.startsWith('pl-')){ev.preventDefault();const b=document.querySelector(`[data-act="pl-add"][data-k="${ev.target.id.slice(3)}"]`);b&&b.click()}});
['gesturestart','gesturechange'].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));
let lastTouch=0;document.addEventListener('touchend',e=>{const n=Date.now();if(n-lastTouch<300&&!e.target.closest('input,textarea,select'))e.preventDefault();lastTouch=n},{passive:false});
window.addEventListener('online',syncNow);window.addEventListener('offline',paintCloud);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'){if(lsAbsorb()){saveLocal();bgPaint()}syncNow()}});addEventListener('storage',ev=>{if(ev.key===LWK&&lsAbsorb())bgPaint()});
setInterval(()=>{if(auth&&db.meta.dirty)syncNow()},120000);
setInterval(()=>{if(view.tab==='today'&&!view.sub&&!sheetEl&&!document.activeElement.matches('input,textarea,select')){const k=dayKey();if(view.day!==k&&view.day===shift(k,-1))view.day=k;bgPaint()}},60000);
if(APP==='zad')jrnlRestore();render();if(APP==='zad')restoreOpen();
if(auth)syncNow();
setInterval(()=>{if(!document.hidden)circleSync()},45000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)circleSync()});
})();
