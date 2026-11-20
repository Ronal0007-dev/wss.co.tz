/* Admin pages: confirm before destructive actions (inline handlers are blocked by CSP). */
document.addEventListener('submit', function (e) {
  var msg = e.target.getAttribute('data-confirm');
  if (msg && !window.confirm(msg)) e.preventDefault();
});
