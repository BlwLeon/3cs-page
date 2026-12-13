// Click an image to see it larger; click, Esc or any key to close.
(function () {
  var lb = document.getElementById('lb');
  var big = lb.querySelector('img');
  var cap = lb.querySelector('p');
  function close() { lb.hidden = true; big.removeAttribute('src'); }
  document.querySelectorAll('main img').forEach(function (img) {
    img.addEventListener('click', function () {
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      cap.textContent = img.alt;
      lb.hidden = false;
    });
  });
  lb.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (!lb.hidden) close(); });
})();
