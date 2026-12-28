(function () {
  var stage = document.getElementById('stage');
  var ch = document.getElementById('char');
  var glow = document.getElementById('glow');
  if (!stage || !ch) return;

  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var target = { x: 0, y: 0 }, cur = { x: 0, y: 0 }, idle = 0;

  function aim(px, py) {
    var r = stage.getBoundingClientRect();
    var cx = r.left + r.width / 2, cy = r.top + r.height * 0.4;
    target.x = Math.max(-1, Math.min(1, (px - cx) / (r.width * 0.9)));
    target.y = Math.max(-1, Math.min(1, (py - cy) / (r.height * 0.9)));
    idle = 0;
  }
  window.addEventListener('pointermove', function (e) { aim(e.clientX, e.clientY); }, { passive: true });
  window.addEventListener('touchmove', function (e) {
    if (e.touches[0]) aim(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  function wander() {
    if (idle > 2600) { target.x = (Math.random() * 2 - 1) * 0.6; target.y = (Math.random() * 2 - 1) * 0.4; idle = 0; }
    setTimeout(wander, 1600 + Math.random() * 1600);
  }
  if (!reduce) wander();

  var last = performance.now(), t0 = last;
  function loop(now) {
    var dt = now - last; last = now; idle += dt;
    cur.x += (target.x - cur.x) * 0.08;
    cur.y += (target.y - cur.y) * 0.08;
    var float = Math.sin((now - t0) / 1800) * 6; // gentle breathing
    ch.style.transform = 'perspective(1200px) translateY(' + float.toFixed(1) +
      'px) rotateX(' + (-cur.y * 4).toFixed(2) + 'deg) rotateY(' + (cur.x * 7).toFixed(2) + 'deg)';
    if (glow) glow.style.transform = 'translate(' + (cur.x * 22).toFixed(1) + 'px,' + (cur.y * 16).toFixed(1) + 'px)';
    requestAnimationFrame(loop);
  }
  if (reduce) { ch.style.transform = 'none'; } else { requestAnimationFrame(loop); }
})();
