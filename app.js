const entries = [
['01.12','誰種出了桌上的飯？',0,'劉崧甫讀《實業之世界》，想到有人嫌棄農民衣著破舊，卻天天吃著農民種出的食物。','他把餐桌上的一頓飯，和田間看不見的勞動連起來。這也提供一條線索，讓我們理解他為何參與蔗農運動。'],
['01.21','夢裡去賞梅',0,'夢中，他和朋友在臺中公園賞梅、飲酒、吟詩。等他醒來，身體仍躺在獄床上。','先讀夢裡的地名和活動，再讀醒來的位置。兩個場景相接，才讓人感到他失去的自由有多具體。'],
['02.23','二號，家書到了',0,'看守以編號喚他，弟弟寄來的家書終於到了。他在短短幾行裡記下寄信人、信件日期和自己伸手接信的動作。','「批」在臺語裡指信，「早速」是日語的「立刻」。循著這兩個詞，可以讀到百年前臺灣人怎麼把不同語言寫進同一段話。'],
['03.05','牢房裡的一筆怪帳',0,'隔壁獄友算起被關幾個月，大家一共少了多少次與妻子親近的機會。劉崧甫把這套逗趣的算法記了下來。','把夫妻離別算成一筆集體損失，是獄友說笑的方式。這段談話也留下了拘留如何打亂家庭生活的線索。'],
['03.14','在獄床上寫詩',0,'這天他修訂五首詩。有一首寫到司法與人權，另一首把年節的爆竹聲和回不了家的心情放在一起。頁中還收有山水插圖〈原泉混混〉。','他一面寫下「人權正義」，一面借讀者熟悉的包公來追問公道。這些修訂過的詩句也留下作者試圖整理苦悶與不滿的方式。'],
['03.25','風雨中聽鳥',0,'聽見鳥在風雨中鳴叫，他想到牠們能往哪裡避雨，又想到沒有房屋可以遮風避雨的人。','把這篇和一月十二日並讀，會發現他看見社會差距的兩個起點，一個是餐桌上的食物，一個是風雨中的棲身處。'],
['04.22','日記也有人檢查',0,'這一天，他談交友與品德，也記下管理人員來到牢房檢查日記。','這個細節改變了我們讀前面幾篇的方式。他知道這些字可能被別人看見。至於哪些話因此被省略，現存文字無法回答。'],
['07.05','回憶擠滿人的拘留處',0,'他追述被捕後的擁擠處境，有時連躺下睡覺的位置也沒有，接著記下移入刑務所的程序。','六月三十日至七月五日是事後回顧。把回憶寫下的日期與被捕的日期分開，才能讀懂這段敘事的時間順序。'],
['07.16','走出牢門的那一天',1,'下午收到拘留停止的消息。離開監獄後，他才得知父親與三弟已經過世，晚上吃不下飯，也難以入睡。','這一天值得連同十月二十六日的家族攝影一起讀。前一篇寫他如何得知噩耗，後一篇則記錄一家人帶著相機走到墓前。'],
['10.12','一張法院通知',1,'收到法院的控訴通知書後，他將內容抄進日記，也留下自己對檢察官的評語。','同一頁裡可以讀到兩種聲音。通知書記錄案件的程序，他的評語則留下收到通知的人的反應。書中標記十月十三日至二十三日缺，事件週年當天的心情無從得知。'],
['10.25','巡查說哪一種話？',1,'他記下一段巡查與吳清波的對話。巡查起初使用日語，吳清波表示聽不懂，巡查於是換了語言。','當時「國語」指日語。留意是誰必須換一種話說，便能從一段短對話看見語言和身分的關係。'],
['10.26','榕樹下的合照',1,'家人到父母墓前攝影，又在大榕樹下拍全家合照。同日，巡查表示願意出錢邀他旅行，讓他心生疑慮。','一篇日記把家庭紀念和警民接觸留在同一頁。他懷疑對方想要收買人心，這是他的判斷，巡查的動機仍待其他史料說明。'],
['11.18','一起在田裡吃飯',1,'他到應公廟附近的田地分粟，和兄弟姊妹在田間用餐，下午坐牛車回家。','在一月的獄中日記，他聽見外面的聲音、夢見外面的地方。現在他用幾個簡單的動作，就把自己走過的路寫了下來。']
];
const previous = new Map(entries.map(e=>[e[0],e]));
const sourceByDate = new Map(transcripts.map(t=>[t.date,t]));
const missing = [
['02.07','獄中日常（待補書頁）'],['02.10','獄中日常（待補書頁）'],['03.01','獄中記錄（待補書頁）'],['03.09','獄中記錄（待補書頁）'],['05.11','獄中記錄（待補書頁）']
];
entries.splice(0,entries.length,...transcripts.map(t=>previous.get(t.date)||[t.date,t.title,t.date>='07.16'?1:0,t.summary,'與同主題日期並讀，可觀察生活與思想的變化。']),...missing.map(([date,title])=>[date,title,0,'尚未取得該日期的正文。','這個日期是先前推薦的研究線索，待補拍完整書頁後才能進行分析。']));
entries.sort((a,b)=>a[0].localeCompare(b[0]));
const $ = id => document.getElementById(id);
let period = -1, selected = entries.findIndex(e=>e[0]==="01.21");
function renderReader() {
  $('filters').replaceChildren();
  ['全部','獄中','出獄當日及以後'].forEach((label,i) => {
    const button = document.createElement('button');
    button.textContent = label;
    button.setAttribute('aria-pressed',period === i-1);
    button.onclick = () => {period=i-1; if(period!==-1 && entries[selected][2]!==period) selected=entries.findIndex(e=>e[2]===period); renderReader(); $('filters').children[i].focus();};
    $('filters').append(button);
  });
  $('dates').replaceChildren();
  const search=$('entrySearch').value.trim().toLowerCase();
  const visible=entries.map((e,i)=>({e,i})).filter(({e})=>
    (period===-1||period===e[2]) && (!search||[...e,sourceByDate.get(e[0])?.text||''].join(' ').toLowerCase().includes(search)));
  if(!visible.length){$('entry').textContent='查無符合的日期或關鍵字。';return;}
  if(!visible.some(v=>v.i===selected))selected=visible[0].i;
  visible.forEach(({e:[date,title],i})=>{
    const b=document.createElement('button');
    const day=document.createElement('span');day.textContent=date;
    b.append(day,title);
    b.setAttribute('aria-pressed',i===selected);
    b.onclick=()=>{selected=i;renderReader();$('dates').querySelector('[aria-pressed=true]').focus({preventScroll:true});};
    $('dates').append(b);
  });
  const [date,title,,story,reading]=entries[selected], t=sourceByDate.get(date);
  const box=$('entry');box.replaceChildren();
  function add(tag,content,cls){const el=document.createElement(tag);el.textContent=content;if(cls)el.className=cls;box.append(el);return el;}
  add('small','1926 ／ '+date+(t?'　｜　頁碼 '+t.page:''));
  add('h3',title);
  if(t){
    add('strong',t.kind+'｜'+(t.partial?'照片內可見文字（缺後文）':'現有照片正文完整轉錄'));
    if(t.note)add('p',t.note,'note');
    add('div',t.text,'diary-text');
    add('p','依照片轉錄，歷史語彙與日語原句保留；◇及括號所示疑字依書頁或待校。','note');
  }else add('p','這個日期尚無可供轉錄的書頁。','note');
  add('strong','白話導讀');add('p',story);
  add('strong','讀這一頁');add('p',reading);
  if(t){
    const related=transcripts.filter(x=>x.date!==date&&x.tags.some(tag=>t.tags.includes(tag))).slice(0,5);
    add('strong','相關日期');
    const links=document.createElement('div');links.className='date-links';
    related.forEach(x=>{const b=document.createElement('button');b.textContent=x.date+' '+x.title;b.onclick=()=>openEntry(x.date);links.append(b);});
    box.append(links);
  }
}
function openEntry(date) {
  const index=entries.findIndex(entry=>entry[0]===date);
  if(index<0) return;
  selected=index;
  $('entrySearch').value='';
  period=-1;
  renderReader();
  $('entry').scrollIntoView({block:'center'});
  $('entry').focus({preventScroll:true});
}
document.querySelectorAll('[data-entry]').forEach(b=>b.onclick=()=>openEntry(b.dataset.entry));


$('entrySearch').addEventListener('input',renderReader);
const complete=transcripts.filter(x=>!x.partial);
$('coverage').textContent='已收錄 '+transcripts.length+' 個日期（'+complete.length+' 篇照片正文完整，'+(transcripts.length-complete.length)+' 篇缺文），另有 '+missing.length+' 個推薦日期待補書頁。';
renderReader();
function makeBars(id,items){
 const target=$(id);const max=Math.max(...items.map(x=>x[1]),1);
 for(const [label,value] of items){
  const row=document.createElement('div');row.className='stat-row';
  const text=document.createElement('span');text.textContent=label;
  const bar=document.createElement('div');bar.className='stat-track';const fill=document.createElement('i');fill.style.width=(100*value/max)+'%';bar.append(fill);
  const count=document.createElement('b');count.textContent=value;
  row.append(text,bar,count);target.append(row);
 }
}
function tally(values){
 const counts=new Map();for(const value of values)counts.set(value,(counts.get(value)||0)+1);
 return [...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
}
$('stat-summary').textContent=transcripts.length+' 個日期　·　'+complete.length+' 篇完整轉錄　·　'+(transcripts.length-complete.length)+' 篇部分轉錄';
makeBars('topic-bars',tally(transcripts.flatMap(x=>x.tags)));
makeBars('month-bars',Array.from({length:12},(_,i)=>[(i+1)+' 月',transcripts.filter(t=>Number(t.date.split('.')[0])===i+1).length]));
makeBars('mood-bars',tally(transcripts.map(x=>x.mood)));
for(const [label,test] of [['獄中',t=>t.date<'07.16'],['出獄當日及之後',t=>t.date>='07.16']]){
 const group=complete.filter(test);const count=group.reduce((n,t)=>n+t.text.replace(/\s/g,'').length,0);
 const el=document.createElement('p');el.textContent=label+'：'+group.length+' 篇，平均 '+Math.round(count/group.length)+' 字元';$('length-stats').append(el);
}
