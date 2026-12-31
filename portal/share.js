// A static entry page gives game invitations their own social preview.
(()=>{
  const url='https://sprphnx.github.io/desi-farm/portal/play.html';
  const text='🐔 Anda Pakdo! · DESI Farm\n\nChaar murgiyan, ek kisaan aur dher saare ande! 🥚\nDekhte hain kitne ande pakad paate ho! 😎\n\n👇 Tap to play';
  const byId=id=>document.getElementById(id);
  const menu=byId('gameShare'), notice=byId('shareNotice');
  const link=byId('gameLink'), code=byId('gameCode'), toggle=byId('showCode');
  const native=byId('otherApps');

  function showCode(visible){
    if(visible && !code.hasAttribute('src'))code.src='assets/images/play-qr.png';
    code.hidden=!visible;
    toggle.setAttribute('aria-expanded',String(visible));
    toggle.textContent=visible?'Hide QR code':'Show QR code';
    if(visible)code.scrollIntoView({block:'nearest'});
  }

  byId('shareGame').onclick=()=>{
    notice.textContent='';
    link.hidden=true;
    showCode(false);
    menu.showModal();
  };
  byId('closeShare').onclick=()=>menu.close();
  byId('sendGame').href='https://wa.me/?text='+encodeURIComponent(text+'\n'+url);
  native.hidden=!navigator.share;
  native.onclick=async()=>{
    try{
      await navigator.share({title:'Anda Pakdo! · DESI Farm',text,url});
    }catch(error){
      if(error.name!=='AbortError')notice.textContent='Try WhatsApp or copy the game link.';
    }
  };
  byId('copyGame').onclick=async()=>{
    try{
      await navigator.clipboard.writeText(url);
      notice.textContent='Game link copied!';
    }catch{
      link.value=url;
      link.hidden=false;
      link.focus();
      link.select();
      notice.textContent='Select and copy the game link.';
    }
  };
  toggle.onclick=()=>showCode(code.hidden);
})();
