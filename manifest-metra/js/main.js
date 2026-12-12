// Manifest Metra — статус «открыто» по времени Тирасполя и стрелки полок. Без библиотек.
(function () {
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // Видео столба: при «уменьшить движение» стоит на первом кадре
  var pv = document.getElementById('poleVideo');
  function motion() { if (!pv) return; if (reduce.matches) { pv.pause(); pv.removeAttribute('autoplay'); } else { var pr = pv.play(); if (pr && pr.catch) pr.catch(function () {}); } }
  motion(); if (reduce.addEventListener) reduce.addEventListener('change', motion);

  // Статус по времени Тирасполя (Europe/Chisinau), часы 9:00–20:00
  var st = document.getElementById('status');
  function tick() {
    var mins;
    try {
      var p = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Chisinau', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var g = function (t) { return +p.find(function (x) { return x.type === t; }).value; };
      mins = (g('hour') % 24) * 60 + g('minute');
    } catch (e) { var d = new Date(); mins = d.getHours() * 60 + d.getMinutes(); }
    var open = mins >= 540 && mins < 1200;
    st.classList.toggle('is-open', open);
    st.querySelector('span').textContent = open ? 'Открыто до 20:00' : 'Закрыто · откроемся в 9:00';
  }
  if (st) { tick(); setInterval(tick, 60000); }

  // Стрелки полок
  document.querySelectorAll('.arrow').forEach(function (b) {
    b.addEventListener('click', function () {
      var row = document.getElementById(b.dataset.for);
      var card = row.querySelector('.item');
      var step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap || 20) : 300;
      row.scrollBy({ left: step * +b.dataset.dir, behavior: reduce.matches ? 'auto' : 'smooth' });
    });
  });
})();
