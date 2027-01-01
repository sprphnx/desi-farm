'use strict';
const $=id=>document.getElementById(id);
const game=$('game'), canvas=document.querySelector('canvas'), ctx=canvas.getContext('2d');
const sprites=new Image();
sprites.src='assets/sprites/sprites.webp';
function read(key){try{return localStorage.getItem('anda.'+key)}catch{return null}}
function save(key,value){try{localStorage.setItem('anda.'+key,value)}catch{}}
const survival=gameMode(location.search)==='survival';
const modeName=survival?'Survival':'Classic';
const bestKey=survival?'best.survival':'best';
let lives=3,missTime=0;
let best=Number(read(bestKey))||0, score=0, record=false;
let catches=0, goldCaught=0, goldSlot=-1, laid=0;
const options=farmAudioOptions();
const tutorial=createTutorial(read,save,options.debug);
const volumes={hen:1,goldLay:1,goldCatch:.42,catch:.86,crack:.8,tap:.7,record:.55};
if(survival)volumes.life=.68;
const soundURLs=Object.fromEntries(['theme','courtyard',...Object.keys(volumes)].map(name=>[
  name, (['theme','courtyard'].includes(name)?'../../assets/sounds/':'assets/sounds/')+name+(name==='life'?'.wav':'.mp3')
]));
const effects=farmEffects(soundURLs,volumes,options.engine,options.effects);
const loops=options.loops?{theme:new Audio(soundURLs.theme),courtyard:new Audio(soundURLs.courtyard)}:{};
function play(name,rate=1){
  if(!background.muted)effects.play(name,rate);
}
let page='home', phase='idle', started=0, frozen=0, choice=-1;
let eggs=[], feedback=null, missed=null, nextWarning=0, pausedTime=0;
function clock(){return performance.now()-pausedTime}
const background=farmAudio($('sound'),loops,stopEffects);
function stopEffects(){effects.stop()}
const meter=options.debug?frameMeter(game,()=>{
  const state=background.muted?'muted':options.mode==='off'?'off':
    options.mode==='music'?'music':options.mode+' / '+effects.status();
  return 'TEST · '+state+' · pace '+(options.startAt+catches);
}):null;
let target = location.hash==='#play' ? challengeTarget(location.search) : 0;
function updateGoal(){
  $('goal').hidden=!target || page!=='play';
  if(target){
    $('goal').textContent=score>target?'Challenge won!':'Beat '+target;
    $('goal').classList.toggle('won',score>target);
  }
}
function showLives(){
  $('hearts').hidden=!survival||page!=='play';
  $('loss').hidden=!survival||page!=='play'||phase!=='broken';
  if(!survival)return;
  $('hearts').innerHTML=[0,1,2].map(i=>i<lives?'<span>♥</span>':'<span class="empty">♡</span>').join('');
  $('hearts').setAttribute('aria-label',lives+' of 3 lives remaining');
  if(!$('loss').hidden){
    $('reaction').textContent=lives ? lives+(lives===1?' life left':' lives left') : 'Out of lives!';
  }
}
function display(next){
  $('shareScore').hidden=next!=='result'||!score||options.debug;
  page=game.dataset.page=next;
  updateGoal();
  showLives();
  $('skip').hidden=page!=='play'||!tutorial.active;
  $('home').hidden=page!=='home';
  $('targets').hidden=$('pause').hidden=page!=='play';
  $('points').hidden=page==='home';
  $('best').textContent=best;
  $('points').firstElementChild.textContent=score;
  $('overlay').hidden=['home','play'].includes(page);
  if(page==='play')meter?.reset();
  if(page==='home'){ctx.clearRect(0,0,canvas.width,canvas.height);effects.stop('record')}
  if(['pause','quit'].includes(page))stopEffects();
}
function dialog(name,title,body,yes,action,no,back){
  display(name);
  $('heading').textContent=title;
  $('content').innerHTML=body;
  for(const [id,label,fn] of [['primary',yes,action],['secondary',no,back]]){
    $(id).hidden=!label;
    $(id).textContent=label||'';
    $(id).onclick=()=>{play('tap');fn()};
  }
}
function home(){
  if(target){
    target=0;
    history.replaceState(null,'',location.pathname+(survival?'?mode=survival':''));
  }
  phase='idle';
  display('home');
}
$('changeMode').textContent=modeName+' · Switch mode';
$('changeMode').onclick=()=>{
  const mode=survival?'classic':'survival';
  save('mode',mode);
  location.search='?mode='+mode;
};
function help(){
  play('tap');
  if(survival){
    dialog('help','Survival','<p>Tap the laying hen. Catch regular eggs for 1 point and golden eggs for 5. Follow the teal ring when eggs overlap.</p><p>Each miss costs a heart. After two seconds, play resumes at the same speed. Three misses end the run.</p>','Play',start,'Home',home);
    return;
  }
  dialog('help','How to Play','<p>① Tap the hen that lays the egg.</p><p>② After 20 catches, follow the teal ring.<br>Switch only after the catch!</p><p>③ Regular +1 · Golden +5<br>After 5 catches, one in every 20 is golden.<br>One crack ends the run.</p><small>Top hens　 Q ・ P　　Bottom hens　 A ・ L<br>Esc to pause　 M for sound</small>','Play',start,'Home',home)
}
function resume(){pausedTime+=clock()-frozen;display('play')}
function paused(){
  dialog('pause','Paused','','Resume',resume,'Home',()=>dialog('quit','End this run?','Your best score will stay saved.','Keep playing',resume,'End run',home))
}
function pause(){
  if(page!=='play')return;
  frozen=clock();paused();
}
$('pause').onclick=pause;
document.querySelector('.play').onclick=()=>{play('tap');start()};
document.querySelector('.help').onclick=help;
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()});
// [catches, travel ms, release interval ms, capacity including the warning]
const stages=[
  [0,2500,0,1], [10,2000,0,1], [20,1800,1400,2], [40,1600,1000,2],
  [60,1500,700,3], [80,1400,600,3], [100,1400,450,4]
];
function stage(){
  for(let i=stages.length-1;i>=0;i--)if(catches+options.startAt>=stages[i][0])return stages[i];
}
function setPhase(name,now){phase=name;started=now}
function nextEgg(now){
  if(tutorial.active){
    const item=tutorial.guide(now,catches);
    eggs.push(item);
    laid++;
    nextWarning=Infinity;
    play('hen',[1.1,.93,.82,1.2][item.lane]);
    return;
  }
  const [,duration,interval,capacity]=stage();
  const free=[0,1,2,3].filter(i=>!eggs.some(e=>e.lane===i));
  const lane=free[Math.floor(Math.random()*free.length)];
  // Assign bonuses by release order, even when earlier eggs are still rolling.
  const slot=(laid-5)%20;
  if(slot===0)goldSlot=Math.floor(Math.random()*20);
  const golden=laid>=5 && slot===goldSlot;
  laid++;
  // Fit the cue into the free lane window even at the four-egg limit.
  const warning=interval?Math.min(400,capacity*interval-duration):400;
  const previous=eggs[eggs.length-1];
  const arrival=Math.max(now+warning+duration,previous?previous.arrival+450:0);
  eggs.push({lane,golden,duration,release:arrival-duration,arrival});
  nextWarning=interval?now+interval:Infinity;
  if(golden)play('goldLay');
  else play('hen',[1.1,.93,.82,1.2][lane]);
}
function start(){
  lives=3;
  effects.stop('record');
  score=catches=goldCaught=laid=pausedTime=0;
  goldSlot=choice=-1;
  eggs=[];feedback=missed=null;record=false;
  if(tutorial.begin()){
    setPhase('running',clock());
    nextEgg(started);
  }else{
    setPhase('ready',clock());
    nextWarning=started+1150;
  }
  display('play');
}
$('skip').onclick=()=>{
  if(page!=='play'||!tutorial.active)return;
  tutorial.finish();
  $('skip').hidden=true;
  // A stationary egg hasn't been earned. Keep a catch already in flight.
  if(eggs[0]?.release===Infinity){
    eggs=[];laid=catches;
    nextWarning=clock()+380;
  }
  play('tap');
};
function advance(now){
  const elapsed=now-started;
  if(phase==='ready'&&now>=nextWarning)setPhase('running',now);
  if(phase==='running'){
    const first=eggs[0];
    if(first&&now>=first.arrival){
      eggs.shift();
      if(choice!==first.lane){
        if(survival){
          lives--;
          missTime=now;
          feedback=null;
          choice=-1;
          showLives();
        }
        if(!survival||lives===0)tutorial.result(score);
        missed=first;
        eggs=[];
        setPhase('fall',now);
        return;
      }
      feedback={...first,time:now};
      catches++;
      if(first.guided&&catches===3){
        tutorial.finish();
        $('skip').hidden=true;
      }
      if(first.golden)goldCaught++;
      score=catches+4*goldCaught;
      if(target)updateGoal();
      play(first.golden?'goldCatch':'catch');
      if(!options.debug && score>best){record=true;best=score;save(bestKey,best)}
      $('points').firstElementChild.textContent=score;
      $('best').textContent=best;
      if(!eggs.length)nextWarning=now+380;
    }
    if(now>=nextWarning&&eggs.length<stage()[3])nextEgg(Math.max(nextWarning,now-50));
  }else if(phase==='fall'&&elapsed>=310){
    setPhase('broken',now);
    play(survival?'life':'crack');
    showLives();
  }else if(phase==='broken'&&survival&&lives>0){
    if(now-missTime<2000)return;
    // Cleared warnings keep their laid slots. Never reroll a discarded bonus.
    missed=null;
    setPhase('running',now);
    showLives();
    nextEgg(now);
  }else if(phase==='broken'&&elapsed>=750){
    const summary=`
      <div class="totals">${modeName} · Score ${score} · Best ${best}</div>
      <div class="counts"><span>Regular eggs</span><b>${catches-goldCaught}</b>
      <span>Golden eggs</span><b>${goldCaught}</b></div>
      ${record?'<small>Wah! New record!</small>':''}`;
    const title=!target?'Anda toot gaya!':score>target?'Challenge won!':score===target?'It’s a tie!':'Beat '+target+' to win';
    dialog('result',title,summary,'Play Again',start,'Home',home);
    $('shareScore').onclick=()=>openScorecard({mode:modeName,score,regular:catches-goldCaught,golden:goldCaught});
    if(record)play('record');
  }
}
function select(i){
  if(page!=='play'||phase!=='running')return;
  // Resolve a due catch before applying input between animation frames.
  const now=clock();
  advance(now);
  if(phase!=='running')return;
  const item=eggs[0];
  if(item?.guided){
    if(item.release!==Infinity)return;
    if(i!==item.lane){
      if(!item.wrongAt||now-item.wrongAt>450){
        item.wrongAt=now;
        play('hen',[1.1,.93,.82,1.2][item.lane]);
      }
      return;
    }
    item.release=now;
    item.arrival=now+item.duration;
  }else if(tutorial.active)return;
  choice=i;
}
document.querySelectorAll('#targets button').forEach((button,i)=>{
  button.onpointerdown=e=>{if(e.button===0)select(i)};
  button.onclick=e=>{if(!e.detail)select(i)};
});
document.addEventListener('keydown',e=>{
  if($('sharePanel').open || (e.key===' ' && e.target.closest?.('button:focus-visible')))return;
  if(document.body.classList.contains('loading')||e.repeat||e.metaKey||e.ctrlKey||e.altKey)return;
  const k=e.key.toLowerCase(),i=['q','p','a','l'].indexOf(k);
  if(i>=0)select(i);

  if(k==='escape'){
    if(page==='play')pause();
    else if(page==='pause'||page==='quit')resume();
    else if(page==='help')home();
  }
  if(k===' '){
    e.preventDefault();
    if(['home','result','help'].includes(page))start();
    else if(page==='pause')resume();
  }
});
$('best').textContent=best;


// All coordinates use a 900-unit high playfield. Resizing never changes the clock.
let W=1600;
new ResizeObserver(()=>{
  const d=Math.min(devicePixelRatio,2);
  canvas.width=Math.round(game.clientWidth*d);
  canvas.height=Math.round(game.clientHeight*d);
  W=900*canvas.width/canvas.height;
  ctx.setTransform(canvas.height/900,0,0,canvas.height/900,0,0);
  if(page!=='home')draw(page==='play'?clock():frozen);
}).observe(game);
function oval(x,y,w,h,color){
  ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
}
function wood(x,y,end,bottom,thickness){
  ctx.save();ctx.translate(x,y);ctx.rotate(Math.atan2(bottom-y,end-x));
  const length=Math.hypot(end-x,bottom-y);
  const fill=ctx.createLinearGradient(0,0,0,thickness);
  ['#fff0a1','#f7b65a','#c56a29','#793209'].forEach((v,i)=>fill.addColorStop(i/3,v));
  ctx.fillStyle=fill;ctx.strokeStyle='#522409';ctx.lineWidth=4;
  ctx.beginPath();ctx.roundRect(0,0,length,thickness,4);ctx.fill();ctx.stroke();
  ctx.fillStyle='#682e1155';
  for(let j=0;j<3;j++)oval(length*(.25+j*.24),thickness*(.3+j*.18),length*.176,1.5,'#82300988');
  for(const u of [10,length-10])oval(u,thickness/2,3,3,'#653315');
  ctx.restore();
}
function label(text,x,y,size,color='#fff8cd'){
  ctx.save();ctx.textAlign='center';ctx.font='900 '+size+'px system-ui';ctx.lineJoin='round';
  ctx.lineWidth=size*.18;ctx.strokeStyle='#123832';ctx.strokeText(text,x,y);
  ctx.fillStyle=color;ctx.fillText(text,x,y);ctx.restore();
}
function sparkle(x,y,size){
  ctx.save();ctx.translate(x,y);ctx.beginPath();
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4, radius=i%2?size*.3:size;
    ctx.lineTo(Math.cos(a)*radius,Math.sin(a)*radius);
  }
  ctx.closePath();ctx.strokeStyle='#bd6900';ctx.lineWidth=2;ctx.stroke();
  ctx.fillStyle='#fff8a8';ctx.fill();ctx.restore();
}
function egg(x,y,r,angle,golden){
  if(golden){
    for(let i=0;i<5;i++){
      const a=angle*.32+i*Math.PI*.4;
      sparkle(x+Math.cos(a)*r*1.7,y+Math.sin(a)*r*1.7,r*(.32+.14*Math.sin(a*4)));
    }
  }
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);
  const g=ctx.createRadialGradient(-r*.35,-r*.55,0,0,0,r*1.3);
  if(golden){
    ctx.shadowColor='#fff632';ctx.shadowBlur=18;
    ['#fffec1','#ffed38','#ffb600','#db6900','#ffda23'].forEach((color,i)=>g.addColorStop(i/4,color));
  }else{
  g.addColorStop(0,'white');g.addColorStop(.6,'#fff7da');g.addColorStop(1,'#e29a58');
  }
  oval(0,0,r,r*1.25,g);ctx.lineWidth=3;ctx.strokeStyle='#582d11';ctx.stroke();
  oval(-r*.36,-r*.6,r*.21,r*.3,'white');ctx.restore();
}
function draw(now){
  const t=Math.max(0,now-started),mobile=W<900;
  const h=mobile?Math.min(137,W*.20):181, r=mobile?Math.min(29,W*.042):34;
  const end=W*(mobile?.35:.375),startX=h*.87, center=h*.66;
  const lanes=[mobile?302:320,mobile?611:608],ends=[mobile?458:450,mobile?706:711];
  ctx.clearRect(0,0,W,900);
  const waiting=eggs[0]?.release===Infinity?eggs[0]:null;
  const hint=waiting&&now>=waiting.hintAt?waiting:null;
  const warning=eggs.find(e=>!e.guided&&now<e.release);
  for(let i=0;i<4;i++){
    const right=i%2,low=i>>1,y=lanes[low];
    ctx.save();
    if(right){ctx.translate(W,0);ctx.scale(-1,1)}
    if(!low)wood(center+14,y,center+14,806,30);
    wood(startX,y,end,ends[low],mobile?19:34);
    wood(h*.05,y,h*1.18,y,mobile?18:35);
    const laying=i===warning?.lane, selected=i===choice;
    const guiding=hint?.lane===i;
    if(guiding){
      ctx.shadowColor='#ffbf00';ctx.shadowBlur=18;
      oval(center,y-h*.48,h*(.55+.04*Math.sin(now/160)),h*.56,'#ffe627cc');
    }
    if(selected){
      ctx.shadowColor='#fff326';ctx.shadowBlur=22;
      oval(center,y-h*.45,h*.57,h*.55,'#ffdc48cc');
    }
    const bounce=guiding?Math.sin(now/135)*h*.035:laying?Math.abs(Math.sin(t/90))*h*.14:Math.sin(now/320+i)*3;
    if(right){ctx.translate(center*2,0);ctx.scale(-1,1)}
    ctx.drawImage(sprites,right?576:54,low?1068:600,390,390,center-h*.5,y-h-bounce,h,h);
    ctx.shadowBlur=0;
    if(laying)label('!',center,y-h*1.14,h*.38,'#ffdf18');
    if(!mobile)label(['Q','P','A','L'][i],center,y+29,28,selected?'#ffed43':'white');
    if(selected&&!laying)label('✓',center,y-h*1.07,h*.3,'#9fff57');
    ctx.restore();
  }
  const upper=choice>=0&&choice<2,flip=choice>=0&&choice%2===0;
  const scale=mobile?Math.min(.87,W*.00130): .91;
  const bx=choice<0?W/2+86*scale:W-end+(mobile?-15:-34);
  const by=choice<0?790:ends[upper?0:1]+(mobile?32:42);
  const fy=by+(upper?434:130)*scale;
  ctx.save();
  if(flip){ctx.translate(W,0);ctx.scale(-1,1)}
  if(!(survival&&phase==='broken')){
    oval(bx-150*scale,fy,164*scale,17*scale,'#64340b55');
    ctx.drawImage(sprites,upper?0:512,0,512,558,bx-(upper?370:376)*scale,fy-539*scale,512*scale,558*scale);
  }
  ctx.restore();
  if(waiting){
    const left=waiting.lane%2===0;
    const pos=center+h*.41;
    egg(left?pos:W-pos,lanes[waiting.lane>>1]-r*1.23,r,0,false);
    if(hint)drawTutorialHint(ctx,hint,now,W,center,lanes[hint.lane>>1],h,mobile);
  }
  if(phase==='ready')label('Tap the hen that lays the egg!',W/2,147,mobile?W*.056:46);
  if(eggs[0]?.golden)label('Golden egg  +5',W/2,mobile?132:154,mobile?W*.061:47,'#ffe440');
  for(const item of eggs){
    if(now<item.release)continue;
    const {lane,golden,duration,release}=item;
    const low=lane>>1,sign=lane%2?-1:1;
    const p=Math.min((now-release)/duration,1),u=p*(.65+.35*p);
    const offset=startX+(end-startX)*u;
    const x=sign===1?offset:W-offset,y=lanes[low]+(ends[low]-lanes[low])*u-r*1.2;
    if(item===eggs[0]&&eggs.length>1){
      oval(x,y,r*1.55,r*1.55,'#05bca535');
      ctx.strokeStyle='#06493f';ctx.lineWidth=7;ctx.stroke();
      ctx.strokeStyle='#92fff2';ctx.lineWidth=4;ctx.stroke();
    }
    egg(x,y,r,sign*p*10,golden);
  }
  if(feedback&&now-feedback.time<380){
    const {lane,golden,time}=feedback;
    const t=Math.max(0,now-time),low=lane>>1,sign=lane%2?-1:1,edge=sign===1?end:W-end;
    if(feedback.guided)label('Shabaash!',W/2,145,mobile?W*.068:52,'#ffeb55');
    if(t<125)egg(edge+sign*t*.22,ends[low]-r+t*.42,r*(1-t/140),t*.03,golden);
    if(golden)for(let i=0;i<12;i++){
      const a=i*Math.PI/6, distance=r*(1+t/85);
      sparkle(edge+Math.cos(a)*distance,ends[low]-t*.16+Math.sin(a)*distance,r*.5*(1-t/380));
    }
    label(golden?'+5':'+1',edge,ends[low]-35-t*.22,r*2,'#ffed53');
  }
  if(!missed)return;
  const {lane,golden}=missed;
  const low=lane>>1,sign=lane%2?-1:1,edge=sign===1?end:W-end;
  const drop=edge+sign*r*1.2;
  if(phase==='fall'){
    const p=Math.min(t/310,1);
    egg(edge+sign*r*1.2*p,ends[low]-r+(854-ends[low])*p*p,r,p*5,golden);
  }
  if(phase==='broken'){
    oval(drop,854,r*2,r*.48,'#fff9df');oval(drop,848,r*.81,r*.46,'#ffad00');
    for(let j=0;j<8;j++){
      const p=Math.min(1,t/330);
      oval(drop+Math.cos(j*4)*r*p*2.4,847-r*Math.sin(p*Math.PI)*(1+j%3),r*.24,r*.19,'#fffbe3');
    }
  }
}
function frame(timestamp){
  const now=clock();
  if(page==='play'){advance(now);draw(now);meter?.tick(timestamp)}
  requestAnimationFrame(frame);
}
const directPlay=location.hash==='#play';
if(survival){
  game.classList.add('survival');
  const reaction=new Image();
  reaction.alt='';
  reaction.fetchPriority='low';
  document.querySelector('.sad').append(reaction);
  reaction.src='assets/images/landscape.webp';
}

// The farm's Play Now link bypasses the standalone title screen.
if(directPlay){
  const farm=document.createElement('a');
  farm.href='../../index.html'+(options.debug?location.search:'');
  farm.textContent='‹ DESI Farm';
  farm.className='farm-link';
  game.append(farm);
}

// Keep the title artwork out of direct launches, including first paint.
const required=[sprites];
if(!directPlay){
  $('home').hidden=false;
  const cover=new Image();
  cover.src=matchMedia('(max-aspect-ratio:1/1)').matches
    ? 'assets/images/mobile.webp' : 'assets/images/landscape.webp';
  cover.addEventListener('load',()=>{
    // A retry can have a fresh URL while the CSS still points at a failed request.
    if(cover.src.includes('?retry=')){
      $('home').style.backgroundImage='url("'+cover.src+'")';
      matchMedia('(max-aspect-ratio:1/1)').addEventListener('change',()=>{
        $('home').style.removeProperty('background-image');
      },{once:true});
    }
  });
  required.push(cover);
}
revealFarm(required).then(()=>{
  if(directPlay)start();
  requestAnimationFrame(frame);
});
