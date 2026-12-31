// One bank per game. Reuse decoded samples, but each playback needs a fresh source.
function farmEffects(urls, volumes, engine, enabled) {
  const legacy = new Map();
  const active = new Map();
  const buffers = new Map();
  let context;
  let mode = enabled ? engine : 'off';
  const names = Object.keys(volumes);

  function media(name) {
    if (!legacy.has(name)) {
      const audio = new Audio(urls[name]);
      audio.volume = volumes[name];
      legacy.set(name, audio);
    }
    return legacy.get(name);
  }

  function stop(name) {
    for (const [key, audio] of legacy) {
      if (!name || name === key) audio.pause();
    }
    for (const [source, key] of active) {
      if (!name || name === key) {
        source.stop();
        active.delete(source);
      }
    }
  }

  function fallback() {
    if (mode === 'fallback') return;
    mode = 'fallback';
    stop();
    buffers.clear();
    if (context && context.state !== 'closed') context.close().catch(() => {});
    names.forEach(media);
  }

  async function prepare() {
    try {
      context = new AudioContext();
      const clips = await Promise.all(names.map(async name => {
        const response = await fetch(urls[name]);
        if (!response.ok) throw Error(name);
        return context.decodeAudioData(await response.arrayBuffer());
      }));
      if (mode === 'web') names.forEach((name, i) => buffers.set(name, clips[i]));
    } catch {
      fallback();
    }
  }

  function unlock() {
    if (mode !== 'web' || document.hidden) return;
    if (context.state === 'closed') return fallback();
    if (context.state !== 'running') context.resume().catch(fallback);
  }

  if (mode === 'legacy') names.forEach(media);
  if (mode === 'web') {
    // Local source files may disallow fetch. The standalone export uses data URLs.
    if (location.protocol === 'file:' && !urls[names[0]].startsWith('data:')) fallback();
    else prepare();
    for (const event of ['pointerdown', 'touchend', 'click', 'keydown', 'pageshow']) {
      window.addEventListener(event, unlock, {capture:true, passive:true});
    }
    document.addEventListener('visibilitychange', () => document.hidden ? stop() : unlock());
  }
  window.addEventListener('pagehide', () => stop());

  function play(name, rate = 1) {
    if (!enabled || document.hidden) return;
    if (mode === 'web' && context.state === 'running' && buffers.has(name)) {
      try {
        const source = context.createBufferSource();
        const gain = context.createGain();
        source.buffer = buffers.get(name);
        source.playbackRate.value = rate;
        gain.gain.value = volumes[name];
        source.connect(gain).connect(context.destination);
        source.onended = () => {
          active.delete(source);
          source.disconnect();
          gain.disconnect();
        };
        source.start();
        active.set(source, name);
        return;
      } catch {
        fallback();
      }
    }
    // A first gesture can arrive while decoding or resuming the context.
    const audio = media(name);
    audio.currentTime = 0;
    audio.playbackRate = rate;
    audio.preservesPitch = false;
    audio.play().catch(() => {});
  }

  function status() {
    if (mode !== 'web') return mode;
    if (!buffers.size) return 'loading';
    return context.state === 'running' ? 'web' : 'waiting for audio';
  }
  return {play, stop, status};
}
