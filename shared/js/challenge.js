// Public, editable targets for friendly play. Only Classic is available today.
function challengeTarget(search) {
  const params = new URLSearchParams(search);
  const value = params.get('challenge');
  if (params.getAll('challenge').length !== 1 || !/^[1-9][0-9]{0,8}$/.test(value)) return 0;
  for (const [key, expected] of [['game','anda-pakdo'], ['mode','classic']]) {
    if (params.has(key) && (params.getAll(key).length !== 1 || params.get(key) !== expected)) return 0;
  }
  return Number(value);
}
