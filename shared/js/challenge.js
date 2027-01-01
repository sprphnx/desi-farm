// Missing mode means Classic, including links shared before Survival shipped.
function gameMode(search){
  const params=new URLSearchParams(search);
  return params.getAll('mode').length===1 && params.get('mode')==='survival'?'survival':'classic';
}
function challengeTarget(search) {
  const params = new URLSearchParams(search);
  const value = params.get('challenge');
  if (params.getAll('challenge').length !== 1 || !/^[1-9][0-9]{0,8}$/.test(value)) return 0;
  if(params.has('game') && (params.getAll('game').length!==1 || params.get('game')!=='anda-pakdo'))return 0;
  if(params.has('mode') && (params.getAll('mode').length!==1 || params.get('mode')!==gameMode(search)))return 0;
  return Number(value);
}
