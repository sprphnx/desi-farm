const options = farmAudioOptions();
const modes=document.querySelectorAll('input[name=mode]');
let selected='classic';
function modeLink(mode){
  const params=new URLSearchParams(options.debug?location.search:'');
  params.delete('challenge');
  params.delete('mode');
  if(mode==='survival')params.set('mode',mode);
  return 'games/anda-pakdo/index.html'+(params.toString()?'?'+params:'')+'#play';
}
function displayMode(mode){
  selected=mode;
  const survival=mode==='survival';
  for(const input of modes)input.checked=input.value===mode;
  for(const link of document.querySelectorAll('a.play:not(#accept):not(#sendGame)'))link.href=modeLink(mode);
  document.querySelector('#normal').href=modeLink(mode);
  document.querySelector('#rule').textContent=survival?'Three lives. Stay alive!':'One miss. Game over!';
  document.querySelector('#instructions').textContent=survival?'How to Play · Survival':'How to Play · Classic';
  document.querySelector('#missRule').textContent=survival?
    'Start with three hearts. A miss costs one heart and clears the ramps. After two seconds, play resumes at the same speed. Lose all three and the run ends.':'One cracked egg ends your run!';
  let best=0;
  try{best=Number(localStorage.getItem(survival?'anda.best.survival':'anda.best'))||0}catch{}
  document.querySelector('#best').textContent=best;
}
function refreshMode(){
  try{selected=localStorage.getItem('anda.mode')==='survival'?'survival':'classic'}catch{}
  displayMode(selected);
}
for(const input of modes)input.onchange=()=>{
  displayMode(input.value);
  try{localStorage.setItem('anda.mode',selected)}catch{}
};
refreshMode();
farmAudio(document.querySelector('#sound'), options.loops ? {
 theme:new Audio('assets/sounds/theme.mp3'),
 courtyard:new Audio('assets/sounds/courtyard.mp3')
} : {});
const guide=document.querySelector('dialog');
document.querySelector('#help').onclick=()=>guide.showModal();
document.querySelector('#close').onclick=()=>guide.close();
window.addEventListener('pageshow',()=>{
 guide.close();
 refreshMode();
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
  const mode=gameMode(location.search);
  document.querySelector('#inviteTitle').textContent=mode==='survival'?'Survival Challenge':'Classic Challenge';
  document.querySelector('#accept').href='games/anda-pakdo/index.html?mode='+mode+'&challenge='+target+'#play';
  document.querySelector('#normal').onclick = () => invitation.close();
  invitation.showModal();
}
