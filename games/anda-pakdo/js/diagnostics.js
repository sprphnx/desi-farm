// Report observed frame intervals without touching the game clock or storing results.
function frameMeter(container, status) {
  const panel = document.createElement('output');
  panel.className = 'diagnostics';
  container.append(panel);
  let last, since, count, worst, slow;
  function reset() {
    last = since = 0;
    count = worst = slow = 0;
    panel.textContent = status();
  }
  function tick(now) {
    if (!last) last = since = now;
    else {
      const gap = now - last;
      worst = Math.max(gap, worst);
      if (gap > 25) slow++;
      count++;
      last = now;
    }
    if (now - since < 1000) return;
    const fps = Math.round(count * 1000 / (now - since));
    panel.textContent = status() + '\n' + fps + ' fps · max ' + Math.round(worst) + ' ms · >25 ms ' + slow;
    since = now;
    count = worst = slow = 0;
  }
  reset();
  return {reset, tick};
}
