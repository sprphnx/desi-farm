const options = farmAudioOptions();
if (options.debug) {
  for (const link of document.querySelectorAll('a.play')) {
    link.search = location.search;
  }
}
farmAudio(document.querySelector('#sound'), options.loops ? {
 theme:new Audio('assets/sounds/theme.mp3'),
 courtyard:new Audio('assets/sounds/courtyard.mp3')
} : {});
const guide=document.querySelector('dialog');
document.querySelector('#help').onclick=()=>guide.showModal();
document.querySelector('#close').onclick=()=>guide.close();
window.addEventListener('pageshow',()=>{
 guide.close();
 try{document.querySelector('#best').textContent=Number(localStorage.getItem('anda.best'))||0}catch{}
});
