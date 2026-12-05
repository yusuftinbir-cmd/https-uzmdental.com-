/* UZM Dental Luxury Interactive Shade, Thickness & WhatsApp Engine (Zero inline style) · TR / EN / zh-Hans */
(function () {
  'use strict';
  function initUzmLuxuryEngine() {
    var selectedShade = 'A2';
    var selectedThickness = '14 mm';
    var lang = (document.documentElement.lang || 'tr').toLowerCase();
    var isZh = lang.indexOf('zh') === 0;
    var isEn = !isZh && lang.indexOf('en') === 0;
    var waBtn = document.querySelector('[data-uzm-wa-btn]');
    var productTitleEl = document.querySelector('.uzm-detail-hero-title');
    var fallbackTitle = isZh ? 'UZM Dental 产品' : (isEn ? 'UZM Dental product' : 'UZM Dental Ürün');
    var productTitle = productTitleEl ? productTitleEl.textContent.trim() : fallbackTitle;

    function buildMessage() {
      var spec = productTitle + ' (' + selectedShade + ' / ' + selectedThickness + ')';
      if (isZh) return '您好 UZM Dental，我想了解 ' + spec + ' 的技术资料和报价。';
      if (isEn) return 'Hello UZM Dental, I would like technical information and a price quote for ' + spec + '.';
      return 'Merhaba UZM Dental, ' + spec + ' için teknik bilgi ve fiyat almak istiyorum.';
    }

    function updateWhatsAppHref() {
      if (!waBtn) return;
      waBtn.setAttribute('href', 'https://wa.me/905426460220?text=' + encodeURIComponent(buildMessage()));
    }

    var swatches = document.querySelectorAll('.uzm-tooth-swatch');
    swatches.forEach(function (sw) {
      sw.addEventListener('click', function () {
        swatches.forEach(function (s) { s.classList.remove('is-selected'); });
        sw.classList.add('is-selected');
        var codeEl = sw.querySelector('.uzm-tooth-code');
        if (codeEl) selectedShade = codeEl.textContent.trim();
        updateWhatsAppHref();
      });
    });

    var pills = document.querySelectorAll('.uzm-thick-pill');
    pills.forEach(function (pl) {
      pl.addEventListener('click', function () {
        pills.forEach(function (p) { p.classList.remove('is-selected'); });
        pl.classList.add('is-selected');
        selectedThickness = pl.textContent.trim();
        updateWhatsAppHref();
      });
    });

    updateWhatsAppHref();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUzmLuxuryEngine);
  } else {
    initUzmLuxuryEngine();
  }
})();
