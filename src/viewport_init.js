(function lockMobileViewportAndSelection() {
  document.addEventListener('touchstart', function (e) {
    if (e.touches && e.touches.length > 1) e.preventDefault();
  }, { passive: false });
  document.addEventListener('touchmove', function (e) {
    if (e.touches && e.touches.length > 1) e.preventDefault();
  }, { passive: false });
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(function (evt) {
    document.addEventListener(evt, function (e) { e.preventDefault(); }, { passive: false });
  });
  var lastTouchEnd = 0;
  document.addEventListener('touchend', function (e) {
    var now = Date.now();
    if (now - lastTouchEnd <= 300) {
      var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      if (tag !== 'input' && tag !== 'textarea' && tag !== 'button') e.preventDefault();
    }
    lastTouchEnd = now;
  }, { passive: false });
  document.addEventListener('contextmenu', function (e) {
    var tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag !== 'input' && tag !== 'textarea') e.preventDefault();
  });
  document.addEventListener('dragstart', function (e) {
    if (e.target && e.target.tagName && e.target.tagName.toLowerCase() === 'img') e.preventDefault();
  });
  document.addEventListener('wheel', function (e) {
    if (e.ctrlKey) e.preventDefault();
  }, { passive: false });
})();

(function syncRealAppViewportHeight() {
  function applyRealHeight() {
    try {
      var vv = window.visualViewport;
      var h = (vv && vv.height) ? vv.height : window.innerHeight;
      if (h && h > 200) {
        document.documentElement.style.setProperty('--app-real-vh', h + 'px');
      }
      window.scrollTo(0, 0);
    } catch (_) {}
  }
  applyRealHeight();
  window.addEventListener('resize', applyRealHeight, { passive: true });
  window.addEventListener('orientationchange', function() {
    setTimeout(applyRealHeight, 80);
    setTimeout(applyRealHeight, 300);
  }, { passive: true });
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', applyRealHeight, { passive: true });
    window.visualViewport.addEventListener('scroll', applyRealHeight, { passive: true });
  }
})();
