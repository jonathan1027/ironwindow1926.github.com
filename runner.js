(()=>{
 const canvas=$('field'), ctx=canvas.getContext('2d'), ground=174, birdX=102;
 const cards=[
  ['看守喊「二號批來」，「批」是什麼？',['書信','判決','畫紙'],0,'二月二十三日，他記下兩位弟弟寄來的信。'],
  ['他抄下弟弟的信，想留著做什麼？',['寄給法院','時常讀它','換取文具'],1,'他在二月二十三日寫下「時常之吟味」。'],
  ['〈原泉混混〉裡可以看見什麼？',['海船','榕樹下的家人','山石和流水'],2,'日記裡的山水圖與同頁寫獄床的詩相互映照。'],
  ['出獄後，家人在哪裡拍了全家福？',['臺中公園','家中大榕樹下','法院門前'],1,'十月二十六日的攝影行程先到墓前，再回家合照。'],
  ['七月五日寫下擁擠的拘留處，是在記什麼？',['回顧被捕後的經歷','預想出獄旅程','記下當天的夢'],0,'這天的文字屬於六月底開始的回憶。']
 ];
 let phase='ready',score=0,life=3,count=0,height=0,speedY=0,travel=0,spawn=0,nextLetter=true,objects=[],frame=0,last=0;
 function hud(){ $('score').textContent='得分 '+score+'　｜　家書 '+count+' / 5';$('lives').textContent='機會 '+life+' / 3';
 $('jump').disabled=phase!=='run';$('pause').disabled=!['run','pause'].includes(phase);$('pause').textContent=phase==='pause'?'繼續':'暫停';$('run').textContent=phase==='ready'?'開始送信':'重新開始';}
 function rect(x,y,w,h,color){ctx.fillStyle=color;ctx.fillRect(x,y,w,h);}
 function draw(){
  ctx.clearRect(0,0,800,220);rect(0,0,800,220,'#efe9d7');
  ctx.fillStyle='#d6b885';ctx.beginPath();ctx.arc(675,43,23,0,Math.PI*2);ctx.fill();
  for(let layer=0;layer<2;layer++){ctx.fillStyle=layer?'#bbcbba':'#d1d7c5';ctx.beginPath();ctx.moveTo(0,ground);
   for(let x=0;x<=800;x+=5){let shift=travel*(layer?.15:.07);ctx.lineTo(x,104+layer*28+19*Math.sin((x+shift)/86)+9*Math.sin((x+shift)/41));}
   ctx.lineTo(800,ground);ctx.fill();}
  rect(0,ground,800,3,'#496958');
  for(let x=-(travel%44);x<800;x+=44)rect(x,ground+12,15,2,'#a89e85');
  const y=ground-27-height;
  rect(birdX-12,y+6,13,8,'#204b43');rect(birdX-17,y+1,7,8,'#204b43');
  rect(birdX,y+5,25,18,'#244b42');rect(birdX+16,y,14,16,'#244b42');rect(birdX+25,y+3,3,3,'#fff4d2');
  rect(birdX+30,y+8,7,4,'#ba633c');rect(birdX+3,y+(Math.sin(travel/17)>0?5:11),13,7,'#799888');rect(birdX+9,y+23,3,4,'#8b583a');
  objects.forEach(o=>{if(o.letter){rect(o.x,ground-75,28,19,'#b65039');ctx.strokeStyle='#ffedca';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(o.x+2,ground-72);ctx.lineTo(o.x+14,ground-64);ctx.lineTo(o.x+26,ground-72);ctx.stroke();}else{rect(o.x+4,ground-24,14,7,'#976c50');rect(o.x,ground-17,23,17,'#293e38');rect(o.x+4,ground-13,14,7,'#d5c6a4');}});
 }
 function stop(){cancelAnimationFrame(frame);last=0;}
 function resume(){phase='run';$('quiz').replaceChildren();hud();stop();frame=requestAnimationFrame(loop);canvas.focus({preventScroll:true});}
 function finish(){stop();phase='end';hud();$('quiz').textContent=(life?'家書送達！':'這趟送信結束。')+' 收集 '+count+' 封，共 '+score+' 分。';}
 function ask(){
  stop();phase='question';const card=cards[count-1];hud();const panel=$('quiz');panel.innerHTML='<h3>第 '+count+' 封家書｜'+card[0]+'</h3><div class="opts"></div>';
  const opts=panel.querySelector('.opts');
  card[1].forEach((option,i)=>{const b=document.createElement('button');b.textContent=option;opts.append(b);
   b.onclick=()=>{if(phase!=='question')return;phase='feedback';const ok=i===card[2];if(ok)score+=30;hud();Array.from(opts.children).forEach(btn=>btn.disabled=true);
    const p=document.createElement('p');p.textContent=(ok?'答對了，獲得 30 分！':'答案是「'+card[1][card[2]]+'」。')+card[3];panel.append(p);
    const next=document.createElement('button');next.className='next';next.textContent=count===cards.length?'查看成績':'繼續送信';next.onclick=count===cards.length?finish:resume;panel.append(next);next.focus({preventScroll:true});};});
  opts.firstChild.focus({preventScroll:true});
 }
 function loop(t){
  if(phase!=='run')return;
  const dt=last?Math.min((t-last)/1000,.035):0;last=t;
  const dx=(230+count*9)*dt;travel+=dx;spawn-=dx;
  if(spawn<=0){objects.push({x:775,letter:nextLetter});nextLetter=!nextLetter;spawn=320;}
  speedY-=1250*dt;height=Math.max(0,height+speedY*dt);if(height===0)speedY=0;
  for(const o of objects){o.x-=dx;if(o.done)continue;
   const width=o.letter?28:23,top=o.letter?75:24,bottom=o.letter?56:0;
   if(o.x<birdX+29&&o.x+width>birdX&&height<top&&height+26>bottom){
    o.done=true;if(o.letter){count++;score+=10;}else life--;
    objects=objects.filter(item=>!item.done);draw();hud();if(o.letter){ask();return;}if(life===0){finish();return;}
   }}
  objects=objects.filter(o=>o.x>-40);draw();frame=requestAnimationFrame(loop);
 }
 function jump(){if(phase==='run'&&height===0){speedY=475;height=.01;}}
 function pause(){if(phase==='pause'){resume();return;}if(phase==='run'){phase='pause';stop();hud();$('quiz').textContent='送信已暫停。';}}
 $('run').onclick=()=>{stop();score=0;life=3;count=0;height=0;speedY=0;travel=0;spawn=0;objects=[];nextLetter=true;resume();};
 $('jump').onclick=jump;canvas.addEventListener('pointerdown',jump);$('pause').onclick=pause;
 $('game').addEventListener('keydown',e=>{if(phase==='run'&&['Space','ArrowUp'].includes(e.code)&&(e.target===canvas||e.target===$('jump'))){e.preventDefault();if(!e.repeat)jump();}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&phase==='run')pause();});
 hud();draw();
})();
