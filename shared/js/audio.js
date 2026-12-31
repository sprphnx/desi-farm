// Both pages use the same preference and resume the loops across navigation.
function farmAudio(button, tracks, onMute = () => {}) {
  let muted = false;
  let blocked = false;
  let revision = 0;
  const key = 'anda.mute';
  const loops = Object.entries(tracks);
  for (const [name, audio] of loops) {
    audio.loop = true;
    audio.volume = name === 'theme' ? .32 : .36;
  }

  function render() {
    const off = muted || blocked;
    button.title = blocked ? 'Start sound' : muted ? 'Unmute sound' : 'Mute sound';
    button.setAttribute('aria-label', button.title);
    button.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M2 9h4l6-5v16l-6-5H2z"/><path stroke="currentColor" stroke-width="2.5" stroke-linecap="round" fill="none" d="'+
      (off ? 'M16 9l6 6m0-6l-6 6' : 'M15 8q4 4 0 8M18 5q7 7 0 14')+'"/></svg>';
  }

  function sync() {
    const attempt = ++revision;
    blocked = false;
    render();
    for (const [,audio] of loops) {
      if (muted) audio.pause();
      else if (audio.paused) audio.play().catch(() => {
        if (revision === attempt) { blocked = true; render(); }
      });
    }
    if (muted) onMute();
  }
  function toggle() {
    muted = !blocked && !muted;
    try { localStorage.setItem(key, String(muted)); } catch {}
    sync();
  }
  function restore() {
    try { muted = localStorage.getItem(key) === 'true'; } catch {}
    for (const [name,audio] of loops) {
      try { audio.currentTime = Number(sessionStorage.getItem('anda.time.'+name)) || 0; } catch {}
    }
    sync();
  }
  window.addEventListener('pagehide', () => {
    revision++;
    for (const [name,audio] of loops) {
      try { sessionStorage.setItem('anda.time.'+name, String(audio.currentTime)); } catch {}
      audio.pause();
    }
  });
  window.addEventListener('pageshow', e => { if (e.persisted) restore(); });
  window.addEventListener('storage', e => {
    if (e.key === key) { muted = e.newValue === 'true'; sync(); }
  });
  button.onclick = toggle;
  for (const event of ['pointerdown','pointerup','click','keydown']) {
    document.addEventListener(event, e => {
      if (button.contains(e.target)) return;
      if (event === 'keydown' && e.key.toLowerCase() === 'm' && !e.ctrlKey && !e.metaKey && !e.altKey) {
        if (!e.repeat) toggle();
      } else if (!muted && loops.some(([,a]) => a.paused)) sync();
    }, true);
  }
  restore();
  return {get muted(){return muted;}};
}
