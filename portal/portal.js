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

// Warm only the two assets required for direct play, after the cover is ready.
revealFarm([]).then(()=>{
  if (navigator.connection?.saveData) return;
  for (const asset of ['images/farm.webp','sprites/sprites.webp']) {
    const image = new Image();
    image.fetchPriority = 'low';
    image.src = 'games/anda-pakdo/assets/'+asset;
  }
});

const target = challengeTarget(location.search);
if (target) {
  const invitation = document.querySelector('#invitation');
  document.querySelector('#targetScore').textContent = target;
  document.querySelector('#accept').href = 'games/anda-pakdo/index.html?challenge='+target+'#play';
  document.querySelector('#normal').onclick = () => invitation.close();
  invitation.showModal();
}
