// Guided eggs use the game's pause-aware clock. Only the first three releases
// are special, so normal scoring and the golden egg schedule stay intact.
function createTutorial(read, save, debug) {
  // Existing players may have a best from before tutorial tracking existed.
  const stored = read('tutorialSeen');
  let seen = stored === '1' || (stored === null && Number(read('best')) > 0);
  let zeros = Number(read('zeroRuns')) || 0;
  let active = false;
  let lanes = [];

  function begin() {
    active = !debug && (!seen || zeros >= 2);
    if (active) save('tutorialSeen', 0);
    lanes = [0, 1, 2, 3];
    return active;
  }

  function finish() {
    if (!active) return;
    active = false;
    seen = true;
    zeros = 0;
    save('tutorialSeen', 1);
    save('zeroRuns', 0);
  }

  function guide(now, step) {
    const lane = lanes.splice(Math.floor(Math.random() * lanes.length), 1)[0];
    return {
      lane, step, guided:true, golden:false, duration:900,
      hintAt:now + (step === 2 ? 2000 : 0),
      release:Infinity, arrival:Infinity
    };
  }

  function result(score) {
    if (debug) return;
    zeros = score ? 0 : zeros + 1;
    save('zeroRuns', zeros);
  }

  return {begin, finish, guide, result, get active(){return active;}};
}

const handPath = new Path2D(
  'M -9 46 L -9 10 Q -9 -2 0 0 Q 9 0 9 10 L 9 34 '+
  'Q 19 26 25 37 Q 36 31 41 43 Q 55 39 54 57 L 53 72 '+
  'Q 52 86 43 97 L -2 97 Q -6 85 -19 73 L -32 58 '+
  'Q -38 48 -30 44 Q -24 41 -9 53 Z'
);
function drawTutorialHint(ctx, item, now, width, center, y, size, mobile) {
  const right = item.lane%2;
  const dir = right ? -1 : 1;
  const x = right ? width-center : center;
  const message = ['Tap me!', 'Now me!', 'Over here!'][item.step];
  const pulse = (1+Math.cos((now-item.hintAt)*.007))/2;
  ctx.save();
  ctx.lineJoin='round';
  ctx.lineCap='round';
  const fontSize = mobile ? size*.42 : size*.31;
  ctx.font='900 '+fontSize+'px system-ui';
  const bw=ctx.measureText(message).width+fontSize*1.25, bh=fontSize*1.85;
  const bx=x+dir*(mobile ? size*.94 : size*.63+bw/2);
  const by=y-size*(mobile ? 1.58 : .82)-pulse*5;
  const color='#063e39';
  // A single contour keeps the tail clear of the text on both sides.
  ctx.save();ctx.translate(bx,by);ctx.scale(dir,1);
  const angle=mobile?2.0:2.85;
  ctx.beginPath();
  ctx.ellipse(0,0,bw/2,bh/2,0,angle+.2,angle-.2+2*Math.PI);
  ctx.lineTo((x-bx)*dir+size*.46,y-size*.65-by);
  ctx.closePath();
  ctx.fillStyle='#fff9de';ctx.strokeStyle=color;ctx.lineWidth=fontSize*.1;
  ctx.fill();ctx.stroke();
  ctx.restore();
  ctx.fillStyle=color;ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.fillText(message,bx,by-fontSize*.03);

  // Finger contact stays on the wing, clear of the egg and the beak.
  ctx.translate(x-dir*size*.05,y-size*.34);
  ctx.scale(-dir*size/137,size/137);
  ctx.strokeStyle='#fffde5';ctx.lineWidth=3;
  for(const radius of [14,24]){
    ctx.beginPath();ctx.arc(0,0,radius+5*pulse,0,2*Math.PI);ctx.stroke();
  }
  ctx.translate(4*pulse,10*pulse);
  ctx.rotate(-.48);ctx.scale(.72,.72);
  ctx.strokeStyle='#122c35';ctx.lineWidth=4;
  ctx.fillStyle='white';ctx.fill(handPath);ctx.stroke(handPath);
  ctx.beginPath();ctx.roundRect(-8,88,57,18,8);
  ctx.fillStyle='#d9eaff';ctx.fill();ctx.stroke();
  ctx.restore();
}
