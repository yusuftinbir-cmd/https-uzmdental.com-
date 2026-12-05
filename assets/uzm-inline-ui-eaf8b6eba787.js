
(function(){
  /* 1. Mobil Üst Menü Soldan Sağa Çekmece (#uzmMobileDrawer) */
  var mDrawer = document.getElementById('uzmMobileDrawer');
  var mBackdrop = document.getElementById('uzmMobileDrawerBackdrop');
  /* V16.4 INTERAKTIF GORSEL YAKINLASTIRMA JS */
  (function initUzmZoomLightbox() {
    var uzmLang = (document.documentElement.lang || '').toLowerCase();
    var isZh = uzmLang.indexOf('zh') === 0 || location.pathname.indexOf('/zh/') === 0;
    var isEn = !isZh && (uzmLang === 'en' || location.pathname.indexOf('/en/') === 0);
    var zoomLabel = isZh ? '🔍 点击放大' : (isEn ? '🔍 Tap to Zoom / Enlarge' : '🔍 Yakınlaştır / Büyüt');
    var closeLabel = isZh ? '✕ 关闭' : (isEn ? '✕ Close' : '✕ Kapat');
    var zoomInLabel = isZh ? '＋ 放大' : (isEn ? '＋ Zoom In' : '＋ Yakınlaştır');
    var zoomOutLabel = isZh ? '－ 缩小' : (isEn ? '－ Zoom Out' : '－ Uzaklaştır');

    var figs = document.querySelectorAll('.uzm-part-figure, .uzm-fullwidth-scale-figure, .uzm-tab-panel figure, .uzm-detail-hero-img-wrap');
    figs.forEach(function(fig) {
      if (fig.querySelector('.uzm-zoom-hint-badge')) return;
      var img = fig.querySelector('img');
      if (!img) return;
      var badge = document.createElement('button');
      badge.type = 'button';
      badge.className = 'uzm-zoom-hint-badge';
      badge.textContent = zoomLabel;
      fig.appendChild(badge);
    });

    var lb = document.getElementById('uzmZoomLightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'uzmZoomLightbox';
      lb.className = 'uzm-zoom-lightbox';
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.innerHTML =
        '<div class="uzm-zoom-topbar">' +
          '<div class="uzm-zoom-title" id="uzmZoomTitle"></div>' +
          '<button type="button" class="uzm-zoom-close-btn" id="uzmZoomCloseBtn">' + closeLabel + '</button>' +
        '</div>' +
        '<div class="uzm-zoom-stage" id="uzmZoomStage">' +
          '<img id="uzmZoomImg" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt=""  width="800" height="800" />' +
        '</div>' +
        '<div class="uzm-zoom-bottombar">' +
          '<button type="button" class="uzm-zoom-ctrl-btn is-secondary" id="uzmZoomOutBtn">' + zoomOutLabel + '</button>' +
          '<button type="button" class="uzm-zoom-ctrl-btn is-secondary" id="uzmZoomResetBtn">100%</button>' +
          '<button type="button" class="uzm-zoom-ctrl-btn" id="uzmZoomInBtn">' + zoomInLabel + '</button>' +
        '</div>';
      document.body.appendChild(lb);
    }

    var stage = document.getElementById('uzmZoomStage');
    var zImg = document.getElementById('uzmZoomImg');
    var zTitle = document.getElementById('uzmZoomTitle');
    var btnIn = document.getElementById('uzmZoomInBtn');
    var btnOut = document.getElementById('uzmZoomOutBtn');
    var btnReset = document.getElementById('uzmZoomResetBtn');
    var btnClose = document.getElementById('uzmZoomCloseBtn');
    var currentScale = 100;

    function applyZoom(scale) {
      currentScale = Math.max(100, Math.min(350, scale));
      btnReset.textContent = currentScale + '%';
      if (currentScale > 100) {
        stage.classList.add('is-zoomed');
        zImg.style.setProperty('transform', 'scale(1)', 'important');
        zImg.style.setProperty('width', currentScale + '%', 'important');
        zImg.style.setProperty('max-width', 'none', 'important');
        zImg.style.setProperty('max-height', 'none', 'important');
      } else {
        stage.classList.remove('is-zoomed');
        zImg.style.setProperty('transform', 'scale(1)', 'important');
        zImg.style.setProperty('width', 'auto', 'important');
        zImg.style.setProperty('max-width', '100%', 'important');
        zImg.style.setProperty('max-height', '82vh', 'important');
        zImg.style.setProperty('object-fit', 'contain', 'important');
        zImg.style.setProperty('overflow', 'hidden', 'important');
        stage.scrollTop = 0;
        stage.scrollLeft = 0;
      }
    }

    function openZoom(src, title) {
      zImg.src = src;
      zImg.alt = title || '';
      zTitle.textContent = title || (isZh ? '技术示意图' : (isEn ? 'Technical Diagram' : 'Teknik Şema & Görsel'));
      lb.classList.add('is-open');
      document.body.classList.add('uzm-drawer-lock');
      applyZoom(100);
    }

    function closeZoom() {
      lb.classList.remove('is-open');
      document.body.classList.remove('uzm-drawer-lock');
      applyZoom(100);
    }

    btnIn.addEventListener('click', function() { applyZoom(currentScale === 100 ? 180 : currentScale + 60); });
    btnOut.addEventListener('click', function() { applyZoom(currentScale === 180 ? 100 : currentScale - 60); });
    btnReset.addEventListener('click', function() { applyZoom(currentScale === 100 ? 180 : 100); });
    btnClose.addEventListener('click', closeZoom);
    document.addEventListener('keydown', function(ev) { if (ev.key === 'Escape' && lb && lb.classList.contains('is-open')) closeZoom(); });
    stage.addEventListener('click', function(e) {
      if (e.target === stage) closeZoom();
    });
    zImg.addEventListener('dblclick', function() {
      applyZoom(currentScale > 100 ? 100 : 220);
    });

    document.addEventListener('click', function(e) {
      var badge = e.target.closest('.uzm-zoom-hint-badge');
      var clickedImg = e.target.closest('.uzm-part-img, .uzm-fullwidth-scale-figure img, .uzm-tab-panel img, .uzm-detail-hero-img-wrap img, .uzm-case-card img');
      if (!badge && !clickedImg) return;
      var container = (badge ? badge.parentElement : null) || e.target.closest('.uzm-part-figure, .uzm-fullwidth-scale-figure, .uzm-tab-panel figure, .uzm-detail-hero-img-wrap, .uzm-case-card');
      var img = clickedImg || (container ? container.querySelector('img') : null);
      if (!img || !img.getAttribute('src')) return;
      e.preventDefault();
      var cap = container ? container.querySelector('.uzm-part-caption span, figcaption, h4') : null;
      var title = cap ? cap.textContent.trim() : (img.getAttribute('alt') || '');
      openZoom(img.getAttribute('src'), title);
    });
  })();

  var mBtn = document.getElementById('uzmMobileMenuBtn');
  var mClose = document.getElementById('uzmMobileDrawerClose');
  function openMobileMenu() {
    if (!mDrawer) return;
    mDrawer.classList.add('is-open');
    mDrawer.setAttribute('aria-hidden', 'false');
    if (mBackdrop) {
      mBackdrop.hidden = false;
      requestAnimationFrame(function(){ mBackdrop.classList.add('is-open'); });
    }
    if (mBtn) mBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('uzm-drawer-lock');
  }
  function closeMobileMenu() {
    if (!mDrawer) return;
    mDrawer.classList.remove('is-open');
    mDrawer.setAttribute('aria-hidden', 'true');
    if (mBackdrop) {
      mBackdrop.classList.remove('is-open');
      setTimeout(function(){ mBackdrop.hidden = true; }, 260);
    }
    if (mBtn) mBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('uzm-drawer-lock');
  }
  if (mBtn) {
    mBtn.addEventListener('click', function(){
      if (mDrawer && mDrawer.classList.contains('is-open')) closeMobileMenu();
      else openMobileMenu();
    });
  }
  if (mClose) mClose.addEventListener('click', closeMobileMenu);
  if (mBackdrop) mBackdrop.addEventListener('click', closeMobileMenu);

  /* 2. Kategori Sayfası Sol Çekmece (#uzmCatDrawer) */
  var drawer = document.getElementById('uzmCatDrawer');
  var backdrop = document.getElementById('uzmCatDrawerBackdrop');
  var closeBtn = document.getElementById('uzmCatDrawerClose');
  var toggles = document.querySelectorAll('.uzm-cat-drawer-toggle');
  if (drawer && toggles.length) {
    var lastTrigger = null;
    function openDrawer(trigger) {
      lastTrigger = trigger || toggles[0];
      drawer.classList.add('is-open');
      if (backdrop) {
        backdrop.hidden = false;
        requestAnimationFrame(function(){ backdrop.classList.add('is-open'); });
      }
      document.body.classList.add('uzm-drawer-lock');
      toggles.forEach(function(btn){ btn.setAttribute('aria-expanded', 'true'); });
      if (closeBtn) closeBtn.focus();
    }
    function closeDrawer() {
      drawer.classList.remove('is-open');
      if (backdrop) {
        backdrop.classList.remove('is-open');
        setTimeout(function(){ backdrop.hidden = true; }, 260);
      }
      document.body.classList.remove('uzm-drawer-lock');
      toggles.forEach(function(btn){ btn.setAttribute('aria-expanded', 'false'); });
      if (lastTrigger) lastTrigger.focus();
    }
    toggles.forEach(function(btn){
      btn.addEventListener('click', function(){
        if (drawer.classList.contains('is-open')) closeDrawer();
        else openDrawer(btn);
      });
    });
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
  }

  /* 3. Ürün Detay Pencereli Sekmeler (role="tablist" -> .uzm-tab-panel.is-active) */
  var tabBtns = document.querySelectorAll('.uzm-tab-btn[data-tab-target]');
  var tabPanels = document.querySelectorAll('.uzm-tab-panel');
  if (tabBtns.length && tabPanels.length) {
    tabBtns.forEach(function(btn){
      btn.addEventListener('click', function(){
        var targetId = btn.getAttribute('data-tab-target');
        tabBtns.forEach(function(b){
          var active = (b === btn);
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-selected', active ? 'true' : 'false');
        });
        tabPanels.forEach(function(p){
          var match = (p.id === targetId);
          p.classList.toggle('is-active', match);
          p.hidden = !match;
        });
      });
    });
  }

  /* 4. Anasayfa Yatay Kayar Ürün Ailesi Sekme Seçici (.uzm-showcase-tab) */
  var famTabs = document.querySelectorAll('.uzm-showcase-tab[data-family-filter]');
  var famGroups = document.querySelectorAll('.uzm-family-swipe-block[data-family-group]');
  if (famTabs.length && famGroups.length) {
    famTabs.forEach(function(tab){
      tab.addEventListener('click', function(){
        var flt = tab.getAttribute('data-family-filter');
        famTabs.forEach(function(t){
          var act = (t === tab);
          t.classList.toggle('is-active', act);
          t.setAttribute('aria-selected', act ? 'true' : 'false');
        });
        famGroups.forEach(function(g){
          var grp = g.getAttribute('data-family-group');
          var show = (flt === 'all' || grp === flt);
          g.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  document.addEventListener('keydown', function(e){
    if (e.key === 'Escape') {
      if (mDrawer && mDrawer.classList.contains('is-open')) closeMobileMenu();
      if (drawer && drawer.classList.contains('is-open')) {
        drawer.classList.remove('is-open');
        document.body.classList.remove('uzm-drawer-lock');
      }
    }
  });
})();
