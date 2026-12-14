/* 3D effects: no libraries. Does nothing when the visitor asks for reduced motion. */
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var mouse = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var each = function (s, fn) { Array.prototype.forEach.call(document.querySelectorAll(s), fn); };
  var clamp = function (n) { return Math.max(-1, Math.min(1, n)); };

  /* Flip-up: only cards still below the screen are hidden, so nothing blinks */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.remove('fx-wait');
        e.target.classList.add('fx-rise');
        io.unobserve(e.target);
      });
    }, { threshold: 0.12 });
    each('.tiles, .steps, .rate-cards', function (group) {
      Array.prototype.forEach.call(group.children, function (card, i) {
        if (card.getBoundingClientRect().top < innerHeight) return;
        card.style.setProperty('--i', i % 4);
        card.classList.add('fx-wait');
        card.addEventListener('animationend', function () { card.classList.remove('fx-rise'); });
        io.observe(card);
      });
    });
  }

  /* Hero photo: eases toward a target angle, so it feels springy and can be interrupted */
  var hero = document.querySelector('.hero'), photo = hero && hero.querySelector('.hero-photo');
  if (photo) {
    var cur = { x: 6, y: -16 }, to = { x: 0, y: 0 }, running = false;
    var frame = function () {
      cur.x += (to.x - cur.x) * 0.08;
      cur.y += (to.y - cur.y) * 0.08;
      photo.style.transform = 'rotateX(' + cur.x.toFixed(2) + 'deg) rotateY(' + cur.y.toFixed(2) + 'deg)';
      running = Math.abs(to.x - cur.x) > 0.02 || Math.abs(to.y - cur.y) > 0.02;
      if (running) requestAnimationFrame(frame);
    };
    var go = function () { if (!running) { running = true; requestAnimationFrame(frame); } };

    if (mouse) {
      hero.addEventListener('pointermove', function (e) {
        var r = hero.getBoundingClientRect();
        to.y = clamp((e.clientX - r.left) / r.width * 2 - 1) * 10;
        to.x = clamp((e.clientY - r.top) / r.height * 2 - 1) * -7;
        go();
      });
      hero.addEventListener('pointerleave', function () { to.x = to.y = 0; go(); });
    } else {
      /* Phones have no mouse, so the photo turns as you scroll past it */
      var onScroll = function () {
        var r = photo.getBoundingClientRect();
        var p = clamp((r.top + r.height / 2 - innerHeight / 2) / (innerHeight / 2));
        to.x = p * 9;
        to.y = p * -11;
        go();
      };
      addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }
    go();
  }

  /* Card tilt, mouse only */
  if (!mouse) return;
  each('.tile, .rate-card', function (card) {
    var reset = function () { card.classList.remove('fx-tilt'); card.style.transform = ''; };
    card.addEventListener('pointermove', function (e) {
      if (card.open) { reset(); return; }
      var r = card.getBoundingClientRect();
      var x = clamp((e.clientX - r.left) / r.width * 2 - 1);
      var y = clamp((e.clientY - r.top) / r.height * 2 - 1);
      card.classList.add('fx-tilt');
      card.style.transform = 'perspective(800px) translateY(-4px) rotateX(' + (y * -6).toFixed(2) + 'deg) rotateY(' + (x * 6).toFixed(2) + 'deg)';
    });
    card.addEventListener('pointerleave', reset);
    card.addEventListener('click', reset);
  });
})();
