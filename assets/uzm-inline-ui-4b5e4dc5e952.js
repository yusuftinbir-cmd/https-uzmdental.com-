
  (function initUzmSinterGallery() {
    var grid = document.getElementById('uzmGaleriGrid');
    var lb = document.getElementById('uzmGaleriLightbox');
    if (!grid || !lb) return;
    var cards = Array.prototype.slice.call(grid.querySelectorAll('.uzm-galeri-card'));
    var btns = Array.prototype.slice.call(document.querySelectorAll('[data-galeri-filter]'));
    var imgEl = document.getElementById('uzmGaleriLbImg');
    var titleEl = document.getElementById('uzmGaleriLbTitle');
    var descEl = document.getElementById('uzmGaleriLbDesc');
    var activeVisible = cards.slice();
    var currentPos = 0;

    btns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var f = btn.getAttribute('data-galeri-filter') || 'all';
        btns.forEach(function(b) { b.classList.toggle('is-active', b === btn); });
        activeVisible = [];
        cards.forEach(function(c) {
          var cats = (c.getAttribute('data-galeri-cats') || '').split(/\s+/);
          var show = f === 'all' || cats.indexOf(f) !== -1;
          c.classList.toggle('is-hidden', !show);
          if (show) activeVisible.push(c);
        });
      });
    });

    function openAt(pos) {
      if (!activeVisible.length) return;
      currentPos = (pos + activeVisible.length) % activeVisible.length;
      var card = activeVisible[currentPos];
      var im = card.querySelector('img');
      var h3 = card.querySelector('h3');
      var p = card.querySelector('p');
      imgEl.src = im ? im.getAttribute('src') : '';
      imgEl.alt = h3 ? h3.textContent : '';
      titleEl.textContent = h3 ? h3.textContent : '';
      descEl.textContent = p ? p.textContent : '';
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
    }
    function closeLb() {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
    }
    cards.forEach(function(card) {
      card.addEventListener('click', function() {
        var pos = activeVisible.indexOf(card);
        openAt(pos >= 0 ? pos : 0);
      });
      card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          var pos = activeVisible.indexOf(card);
          openAt(pos >= 0 ? pos : 0);
        }
      });
    });
    document.getElementById('uzmGaleriLbClose').addEventListener('click', closeLb);
    document.getElementById('uzmGaleriLbPrev').addEventListener('click', function() { openAt(currentPos - 1); });
    document.getElementById('uzmGaleriLbNext').addEventListener('click', function() { openAt(currentPos + 1); });
    lb.addEventListener('click', function(e) { if (e.target === lb) closeLb(); });
    document.addEventListener('keydown', function(e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') openAt(currentPos - 1);
      if (e.key === 'ArrowRight') openAt(currentPos + 1);
    });
  })();
