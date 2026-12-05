/* uzm-lang-dropdown.js — acilir dil menusu: tikla / hover (ince imlec) / Escape / dis tik / ok tuslari */
(function () {
  'use strict';
  var dds = Array.prototype.slice.call(document.querySelectorAll('details.uzm-langdd'));
  if (!dds.length) return;
  var fine = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  function setOpen(dd, on) {
    if (on) dd.setAttribute('open', ''); else dd.removeAttribute('open');
    var s = dd.querySelector('summary');
    if (s) s.setAttribute('aria-expanded', on ? 'true' : 'false');
    if (on && dd.closest && dd.closest('.uzm-mobile-drawer')) {
      var m = dd.querySelector('.uzm-langdd-menu');
      if (m && m.scrollIntoView) setTimeout(function () { m.scrollIntoView({ block: 'nearest' }); }, 30);
    }
  }
  function closeAll(except) {
    dds.forEach(function (d) { if (d !== except) { d._pinned = false; setOpen(d, false); } });
  }
  dds.forEach(function (dd) {
    var sum = dd.querySelector('summary');
    var links = Array.prototype.slice.call(dd.querySelectorAll('.uzm-langdd-menu a'));
    dd._pinned = false; dd._hover = false;
    setOpen(dd, false);
    sum.addEventListener('click', function (e) {
      e.preventDefault();
      if (dd._esc) { dd._esc = false; }
      dd._pinned = !(dd.hasAttribute('open') && (dd._pinned || !dd._hover));
      if (dd._hover && dd.hasAttribute('open') && !dd._pinned) { dd._pinned = true; }
      closeAll(dd);
      setOpen(dd, dd._pinned);
    });
    if (fine) {
      dd.addEventListener('mouseenter', function () { dd._hover = true; if (!dd._esc) setOpen(dd, true); });
      dd.addEventListener('mouseleave', function () { dd._hover = false; dd._esc = false; if (!dd._pinned) setOpen(dd, false); });
    }
    dd.addEventListener('keydown', function (e) {
      var i = links.indexOf(document.activeElement);
      if (e.key === 'ArrowDown') {
        e.preventDefault(); dd._pinned = true; setOpen(dd, true);
        links[(i + 1) % links.length].focus();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault(); dd._pinned = true; setOpen(dd, true);
        links[(i - 1 + links.length) % links.length].focus();
      }
    });
  });
  document.addEventListener('click', function (e) {
    dds.forEach(function (d) { if (!d.contains(e.target)) { d._pinned = false; setOpen(d, false); } });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    dds.forEach(function (d) {
      if (!d.hasAttribute('open')) return;
      var had = d.contains(document.activeElement);
      d._pinned = false; d._esc = true; setOpen(d, false);
      if (had) d.querySelector('summary').focus();
    });
  });
})();
