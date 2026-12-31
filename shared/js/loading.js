// Reveal the decoded scene and its controls together, without a minimum wait.
async function revealFarm(images) {
  const loader = document.getElementById('loading');
  const message = loader.querySelector('span');
  const retry = loader.querySelector('a');
  const artwork = [document.getElementById('scene'), ...images];
  for (;;) {
    try {
      await Promise.all(artwork.map(image => image.decode()));
      break;
    } catch {
      message.textContent = 'The artwork couldn’t load.';
      retry.hidden = false;
      await new Promise(resolve => {
        retry.onclick = event => {
          event.preventDefault();
          resolve();
        };
      });
      retry.hidden = true;
      message.textContent = 'Getting the farm ready…';
      // WebKit can reuse a failed image request even after a page reload.
      for (const image of artwork) {
        if (image.naturalWidth || image.src.startsWith('data:')) continue;
        const url = new URL(image.src);
        url.searchParams.set('retry', Date.now());
        image.src = url.href;
      }
    }
  }
  await new Promise(resolve => requestAnimationFrame(resolve));
  document.body.classList.remove('loading');
  loader.remove();
}
