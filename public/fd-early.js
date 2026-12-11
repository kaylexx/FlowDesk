/*
 * FlowDesk early guard (classic script in <head>; CSP script-src 'self'). Runs before first paint.
 * 1. Pre-states that avoid a flash before the deferred module runs:
 *    - fd-nav-pending: < 1024 the header shows the menu bar (trigger) instead of the wrapped no-JS links;
 *    - fd-s02-intro:   the S02 preview starts hidden for its one-shot reveal (INT-S02-01).
 *    Both are removed by the module when it takes over, and by the fail-safe below if it never does.
 * 2. F-9 (ACCESSIBILITY §11.6): if a waitlist form has not been initialised (`data-fd-ready`) 2 s after DOMContentLoaded,
 *    reveal its init-failure notice. The controls stay inert.
 * Nothing here reads, stores or sends anything.
 */
(function () {
  var root = document.documentElement;
  try {
    var motionOk = window.matchMedia && window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    root.classList.add('fd-nav-pending');
    if (motionOk && 'IntersectionObserver' in window) root.classList.add('fd-s02-intro');
  } catch (e) { /* stay static */ }

  // Fail-safe: whatever happens to the module, nothing stays hidden or half-enhanced.
  setTimeout(function () {
    root.classList.remove('fd-s02-intro');
    if (!root.classList.contains('fd-nav-ready')) root.classList.remove('fd-nav-pending');
  }, 2500);

  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
      var forms = document.querySelectorAll('.fd-form');
      for (var i = 0; i < forms.length; i++) {
        if (!forms[i].hasAttribute('data-fd-ready')) {
          var n = forms[i].querySelector('[data-fd-init-notice]');
          if (n) n.hidden = false;
        }
      }
    }, 2000);
  });
})();
