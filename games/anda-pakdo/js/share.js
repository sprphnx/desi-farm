'use strict';

// Keep the QR encoder off the play path. Offline exports already include it.
function loadEncoder(){
  if(typeof qrcode==='function')return Promise.resolve();
  return new Promise((resolve,reject)=>{
    const script=document.createElement('script');
    script.src='../../shared/vendor/qrcode.js';
    script.onload=resolve;
    script.onerror=reject;
    document.head.append(script);
  });
}

// Build only on demand. The game and offline export both share public links.
async function renderCard({score,regular,golden,mode},url){
  await loadEncoder();
  const card=document.createElement('canvas');
  card.width=1080;
  card.height=1350;
  const c=card.getContext('2d');
  const teal='#054539',cream='#fff6ce',gold='#ffcf38';
  function box(x,y,w,h,r,color){
    c.fillStyle=color;
    c.beginPath();
    c.roundRect(x,y,w,h,r);
    c.fill();
  }
  function text(value,x,y,size,color,width=960,stroke=0){
    c.font='900 '+size+'px "Arial Rounded MT Bold",system-ui,sans-serif';
    c.textAlign='center';
    c.lineJoin='round';
    if(stroke){
      c.lineWidth=stroke;
      c.strokeStyle=teal;
      c.strokeText(value,x,y,width);
    }
    c.fillStyle=color;
    c.fillText(value,x,y,width);
  }
  box(0,0,1080,1350,0,teal);
  const champion=score>=50;
  let cover;
  if(champion){
    cover=new Image();
    cover.src='../../assets/images/farm.webp';
    try{await cover.decode()}catch{cover=null}
  }
  if(cover){
    c.drawImage(cover,0,0,1080,610);
  }else{
    c.drawImage($('scene'),0,0,1080,610);
    c.drawImage(sprites,score>=20?0:512,0,512,558,500,28,536,584);
    c.drawImage(sprites,54,600,390,390,309,383,216,216);
  }
  box(53,55,325,76,38,teal);
  text('DESI Farm',215,109,48,cream);
  c.save();
  c.translate(276,269);
  c.rotate(-.085);
  text('Anda',0,0,119,gold,420,25);
  text('Pakdo!',0,106,115,cream,445,25);
  c.restore();
  if(score>=20){
    for(const [x,y] of [[494,85],[983,135],[424,473],[78,492],[959,517]]){
      text('✦',x,y,champion?68:48,gold,90,6);
    }
  }
  box(0,600,1080,12,0,gold);
  box(57,548,440,95,48,gold);
  text(champion?'Kamaal!':score>=20?'Shabaash!':'Wah ji wah!',277,614,56,teal);
  text(mode.toUpperCase(),836,680,38,cream);
  text(score,270,838,216,gold,440);
  text('POINTS',270,912,54,cream);
  for(const [label,count,y] of [['Regular',regular,781],['Golden',golden,888]]){
    c.fillStyle=label==='Golden'?gold:cream;
    c.beginPath();
    c.ellipse(584,y-20,25,35,.32,0,Math.PI*2);
    c.fill();
    text(label,738,y,48,cream,215);
    text(count,943,y,53,gold,140);
  }
  box(32,966,1016,352,48,cream);
  text('Dum hai toh',367,1086,66,teal,600);
  text('beat karo!',367,1171,78,teal,600);
  text('Scan to play  →',367,1261,45,'#874110');
  const qr=qrcode(0,'M');
  qr.addData(url);
  qr.make();
  const n=qr.getModuleCount(),unit=Math.floor(338/(n+8));
  const offset=Math.floor(n*unit/2);
  box(692,973,338,338,22,'white');
  c.fillStyle='#002f29';
  for(let r=0;r<n;r++)for(let col=0;col<n;col++){
    if(qr.isDark(r,col))c.fillRect(861-offset+col*unit,1142-offset+r*unit,unit,unit);
  }
  return new Promise((resolve,reject)=>card.toBlob(blob=>blob?resolve(blob):reject(),'image/png'));
}

async function openScorecard(run){
  const url='https://sprphnx.github.io/desi-farm/?'+(run.mode==='Survival'?'mode=survival&':'')+'challenge='+run.score;
  const caption='🐔 Anda Pakdo! · DESI Farm · '+run.mode+'\nMaine '+run.score+' points banaye! 😎\n🥚 '+run.regular+' regular · 🌟 '+run.golden+' golden\nDum hai toh mera score beat karo!\n\n👇 Tap here to accept my challenge';
  const message=caption+'\n'+url;
  const panel=$('sharePanel'),status=$('shareStatus'),preview=$('preview');
  const session=new AbortController();
  let objectURL,file;
  $('whatsapp').href='https://wa.me/?text='+encodeURIComponent(message);
  $('manual').value=url;
  $('manual').hidden=preview.hidden=$('download').hidden=true;
  $('native').hidden=true;
  $('native').onclick=async()=>{
    const data=file?{files:[file],text:message}:{text:caption,url};
    try{
      await navigator.share(data);
    }catch(error){
      if(error.name!=='AbortError')status.textContent='Try WhatsApp or copy the link.';
    }
  };
  $('copyLink').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(url);
      status.textContent='Challenge link copied!';
    }catch{
      $('manual').hidden=false;
      $('manual').select();
      status.textContent='Select and copy the link.';
    }
  };
  $('back').onclick=()=>panel.close();
  panel.onclose=()=>{
    session.abort();
    if(objectURL)URL.revokeObjectURL(objectURL);
    preview.removeAttribute('src');
    file=null;
  };
  panel.showModal();
  status.textContent='Making scorecard…';
  try{
    const blob=await renderCard(run,url);
    if(session.signal.aborted)return;
    objectURL=URL.createObjectURL(blob);
    $('download').download='Anda-Pakdo-'+run.score+'.png';
    preview.src=$('download').href=objectURL;
    preview.hidden=$('download').hidden=false;
    status.textContent='';
    const png=new File([blob],$('download').download,{type:'image/png'});
    if(navigator.canShare?.({files:[png],text:message}))file=png;
  }catch{
    if(!session.signal.aborted)status.textContent='Card unavailable. Share the link instead.';
  }finally{
    if(!session.signal.aborted){
      $('native').textContent=file?'Share scorecard':'Share link…';
      $('native').hidden=!navigator.share;
    }
  }
}
