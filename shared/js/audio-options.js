// Diagnostic links must explicitly opt in. Unknown options have no effect.
function farmAudioOptions() {
  const params = new URLSearchParams(location.search);
  const debug = params.get('debug') === 'true';
  const mode = debug && ['music','effects','off'].includes(params.get('audio'))
    ? params.get('audio') : 'all';
  const engine = debug && params.get('engine') === 'legacy' ? 'legacy' : 'web';
  const startAt = debug && /^\d{1,3}$/.test(params.get('startAt'))
    ? Math.min(100, Number(params.get('startAt'))) : 0;
  return {debug, mode, engine, startAt,
    loops: mode === 'all' || mode === 'music',
    effects: mode === 'all' || mode === 'effects'};
}
