/* Provence — концепт лендинга (демо), v3 «Бьюти-журнал». Без зависимостей. */
(function () {
  "use strict";

  /* Телефон администратора для Telegram / WhatsApp (настоящий, с pmr.md). */
  var PHONE = "37377937038";
  var TZ = "Europe/Chisinau";
  var OPEN_H = 9, CLOSE_H = 19;

  /* Салоны: адреса настоящие, афиши — ПРИМЕРЫ. */
  var BRANCHES = {
    bendery: {
      city: "Бендеры", short: "Бендеры, Московская, 49",
      addr: "ул. Московская, 49, угол ул. Дворянской",
      query: "Бендеры, ул. Московская 49",
      poster: {
        tag: "только в Бендерах",
        title: "Шугаринг и маникюр за один визит",
        text: "Два мастера работают одновременно: полтора часа вместо трёх.",
        book: "Записаться в Бендерах"
      }
    },
    tiraspol: {
      city: "Тирасполь", short: "Тирасполь, К. Либкнехта, 377",
      addr: "ул. К. Либкнехта, 377",
      query: "Тирасполь, ул. Карла Либкнехта 377",
      poster: {
        tag: "только в Тирасполе",
        title: "Перманентный макияж бровей",
        text: "Эскиз до процедуры, коррекция через месяц.",
        book: "Записаться в Тирасполе"
      }
    }
  };

  /* Направления. Услуги — из описания салона; ЦЕНЫ, длительность, показания — ПРИМЕРЫ
     (руб. ПМР, «от»). Заменить настоящими, когда салон пришлёт прайс. */
  var DIRECTIONS = [
    { id: "hair", name: "Волосы", img: "img/dir-hair.jpg", ind: "Стрижки, укладки, причёски, окрашивание", dur: "45–180 мин", master: "стилист-колорист", groups: [
      { name: "Стрижки и укладки", items: [["Женская стрижка", "с мытьём и укладкой", 150], ["Мужская стрижка", "", 100], ["Укладка феном", "", 120]] },
      { name: "Причёски", items: [["Вечерняя причёска", "", 300], ["Свадебная причёска", "с пробной причёской", 600]] },
      { name: "Окрашивание", items: [["Окрашивание в один тон", "", 400], ["Тонирование", "", 300], ["Мелирование", "", 500], ["Сложное окрашивание", "балаяж, шатуш, растяжка цвета", 900]] }
    ] },
    { id: "nails", name: "Ногти", img: "img/dir-nails.jpg", ind: "Маникюр, покрытие гель-лаком, аппаратный педикюр", dur: "60–120 мин", master: "мастер маникюра", groups: [
      { name: "", items: [["Маникюр", "без покрытия", 120], ["Маникюр с покрытием", "гель-лак", 220], ["Аппаратный педикюр", "", 250], ["Педикюр с покрытием", "", 320]] }
    ] },
    { id: "face", name: "Косметология", img: "img/dir-face.jpg", ind: "Чистка, массаж, программы ухода на косметике PELART", dur: "60–90 мин", master: "косметолог", groups: [
      { name: "", items: [["Чистка лица", "", 300], ["Массаж лица", "", 200], ["Программа ухода", "подбирает косметолог", 350]] }
    ] },
    { id: "elos", name: "Лазер «Элос»", img: "img/poster-elos.jpg", ind: "Удаление волос, ровный тон кожи", dur: "15–60 мин", master: "косметолог", groups: [
      { name: "", items: [["Консультация по лазеру «Элос»", "", 0], ["Малая зона", "верхняя губа, подбородок", 150], ["Подмышечные впадины", "", 300], ["Голени", "", 600]] }
    ] },
    { id: "pm", name: "Перманент и брови", img: "img/poster-tiraspol.jpg", ind: "Татуаж бровей и губ, межресничка, биотату хной", dur: "30–150 мин", master: "мастер перманента", groups: [
      { name: "", items: [["Перманентный макияж бровей", "с коррекцией", 1200], ["Перманентный макияж губ", "", 1500], ["Межресничная стрелка", "", 1000], ["Биотату бровей хной", "", 150]] }
    ] },
    { id: "sugar", name: "Шугаринг и воск", img: "img/dir-sugar.jpg", ind: "Удаление волос сахарной пастой и воском", dur: "15–60 мин", master: "мастер депиляции", groups: [
      { name: "", items: [["Шугаринг: бикини", "", 200], ["Шугаринг: ноги полностью", "", 300], ["Воск: голени", "", 120], ["Воск: подмышечные впадины", "", 60]] }
    ] }
  ];

  /* «Элос»: шаги процедуры и результат — ПРИМЕР. */
  var STEPS = [
    { name: "Консультация", dur: "15 мин", text: "Косметолог смотрит кожу и волосы, подбирает режим и считает курс. Консультация бесплатная." },
    { name: "Тест-вспышка", dur: "5 мин", text: "Одна вспышка на небольшом участке, чтобы проверить, как кожа реагирует." },
    { name: "Процедура", dur: "15–60 мин", text: "Охлаждающий гель и серия вспышек. Ощущается как тёплое покалывание, обезболивание обычно не нужно." },
    { name: "Уход", dur: "после", text: "Успокаивающий крем, затем SPF 50 на две недели. Следующая процедура — через 4–6 недель." }
  ];
  var RESULT = {
    one: ["−20–30%", "волос в зоне после первой процедуры. Кожа выглядит ровнее, покраснение проходит за день."],
    course: ["до 90%", "волос уходит после полного курса из шести процедур. Кожа гладкая, без раздражения от бритья."]
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function priceText(p) { return p === 0 ? "бесплатно" : "от " + p + " руб."; }
  function wa(text) { return "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text); }
  function reduced() { return window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches; }
  function minPrice(d) {
    var m = Infinity;
    d.groups.forEach(function (g) { g.items.forEach(function (it) { if (it[2] > 0 && it[2] < m) m = it[2]; }); });
    return m;
  }

  /* Радиогруппа-сегмент: стрелки переключают, Tab заходит только на выбранную кнопку. */
  function segment(root, attr, onChange) {
    var btns = $$("[" + attr + "]", root);
    function set(btn, focus) {
      btns.forEach(function (b) { var on = b === btn; b.setAttribute("aria-checked", on); b.tabIndex = on ? 0 : -1; });
      if (focus) btn.focus();
      onChange(btn.getAttribute(attr));
    }
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { set(b); });
      b.addEventListener("keydown", function (e) {
        var k = e.key, n = btns.length, t = null;
        if (k === "ArrowRight" || k === "ArrowDown") t = (i + 1) % n;
        if (k === "ArrowLeft" || k === "ArrowUp") t = (i - 1 + n) % n;
        if (t !== null) { e.preventDefault(); set(btns[t], true); }
      });
    });
    return { select: function (val) { var b = btns.filter(function (x) { return x.getAttribute(attr) === val; })[0]; if (b) set(b); } };
  }

  /* Вкладки (role=tablist). */
  function tabs(list, onSelect) {
    var btns = $$("[role=tab]", list);
    function select(i, focus) {
      btns.forEach(function (b, j) { var on = i === j; b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1; });
      if (focus) btns[i].focus();
      onSelect(i, btns[i]);
    }
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { select(i); });
      b.addEventListener("keydown", function (e) {
        var k = e.key, n = btns.length, t = null;
        if (k === "ArrowDown" || k === "ArrowRight") t = (i + 1) % n;
        if (k === "ArrowUp" || k === "ArrowLeft") t = (i - 1 + n) % n;
        if (k === "Home") t = 0;
        if (k === "End") t = n - 1;
        if (t !== null) { e.preventDefault(); select(t, true); }
      });
    });
    select(0);
  }

  /* ---------- время в ПМР ---------- */
  function nowParts() {
    var f = new Intl.DateTimeFormat("en-GB", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false });
    var o = {};
    f.formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
    return { y: +o.year, m: +o.month, d: +o.day, h: +o.hour % 24, min: +o.minute };
  }
  function renderStatus() {
    var p = nowParts(), open = p.h >= OPEN_H && p.h < CLOSE_H;
    $$("[data-open]").forEach(function (el) {
      el.classList.toggle("is-closed", !open);
      var t = $("[data-open-text]", el);
      if (t) t.textContent = open ? "открыто до 19:00" : "закрыто, откроемся в 9:00";
    });
  }

  /* ---------- салон ---------- */
  var branch = "bendery", branchSeg = null;
  function mapsSearch(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }
  function applyBranch(id, animate) {
    var changed = id !== branch;
    branch = id;
    var b = BRANCHES[id];
    $$('[data-b="city"]').forEach(function (el) { el.textContent = b.city; });
    var addr = $('[data-b="addr"]'); if (addr) addr.textContent = b.addr;
    $$("[data-b-route]").forEach(function (a) { a.href = mapsSearch(b.query); });

    var p = $("[data-branch-poster]");
    if (p) {
      $('[data-bp="tag"]', p).textContent = b.poster.tag;
      $('[data-bp="title"]', p).textContent = b.poster.title;
      $('[data-bp="text"]', p).textContent = b.poster.text;
      $("[data-bp-book]", p).textContent = b.poster.book;
      p.classList.toggle("is-tiraspol", id === "tiraspol");
    }
    $$("[data-salon]").forEach(function (s) {
      var on = s.getAttribute("data-salon") === id;
      s.classList.toggle("is-active", on);
      var pick = $("[data-pick-branch]", s);
      if (pick) { pick.textContent = on ? "Этот салон выбран" : "Выбрать этот салон"; pick.setAttribute("aria-pressed", on); }
    });
    var r = $('input[name="branch"][value="' + id + '"]');
    if (r && !r.checked) { r.checked = true; updateMessage(); }

    if (animate && changed && !reduced()) {
      $$("[data-stamp]").forEach(function (s) {
        s.classList.remove("is-flip"); void s.offsetWidth; s.classList.add("is-flip");
      });
    }
  }
  function initBranches() {
    var sw = $("[data-branch-switch]");
    branchSeg = segment(sw, "data-branch", function (id) { applyBranch(id, true); });
    $$("[data-pick-branch]").forEach(function (b) {
      b.addEventListener("click", function () { branchSeg.select(b.getAttribute("data-pick-branch")); });
    });
    var bpBook = $("[data-bp-book]");
    if (bpBook) bpBook.addEventListener("click", function () {
      var svc = branch === "bendery" ? "Шугаринг и маникюр за один визит" : "Перманентный макияж бровей";
      setService(svc);
    });
    applyBranch("bendery", false);
  }

  /* ---------- направления: список строками + панель с фото ---------- */
  function renderCabinet() {
    var list = $("[data-tabs]"), panels = $("[data-panels]");
    if (!list || !panels) return;
    list.innerHTML = DIRECTIONS.map(function (d) {
      return '<button type="button" role="tab" id="tab-' + d.id + '" aria-controls="panel-' + d.id + '">' +
        "<span>" + esc(d.name) + '</span><small class="num">от ' + minPrice(d) + " руб.</small></button>";
    }).join("");
    panels.innerHTML = DIRECTIONS.map(function (d) {
      var h = '<div class="dir" role="tabpanel" id="panel-' + d.id + '" aria-labelledby="tab-' + d.id + '" tabindex="0" hidden>';
      h += '<figure class="dir__photo"><img src="' + d.img + '" alt="" width="900" height="1100" loading="lazy"><figcaption class="photo-note">фото — пример</figcaption></figure>';
      h += '<div class="dir__body"><h3>' + esc(d.name) + '</h3><p class="muted">' + esc(d.ind) + "</p>";
      h += '<dl class="dir__facts"><div><dt>Длительность</dt><dd class="num">' + esc(d.dur) + "</dd></div>" +
        "<div><dt>Мастер</dt><dd>" + esc(d.master) + "</dd></div></dl>";
      d.groups.forEach(function (g) {
        if (g.name) h += '<p class="dir__group">' + esc(g.name) + "</p>";
        h += '<ul class="dir__rows">' + g.items.map(function (it) {
          return '<li><span class="dir__name">' + esc(it[0]) + (it[1] ? "<small>" + esc(it[1]) + "</small>" : "") + "</span>" +
            '<span class="dir__price num">' + priceText(it[2]) + "</span>" +
            '<button type="button" class="dir__book" data-pick="' + esc(it[0]) + '" aria-label="Записаться: ' + esc(it[0]) + '">Записаться</button></li>';
        }).join("") + "</ul>";
      });
      h += '<p class="sample">Цены — пример</p></div>';
      return h + "</div>";
    }).join("");
    tabs(list, function (i) {
      $$(".dir", panels).forEach(function (p, j) { p.hidden = i !== j; });
    });
  }

  /* ---------- бланк записи ---------- */
  var MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
  var WD = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];
  var days = [];
  var form = null;

  function slotsFor(today) {
    var out = [], p = nowParts(), nowMin = p.h * 60 + p.min + 60;
    for (var m = OPEN_H * 60; m <= (CLOSE_H - 1) * 60; m += 30) {
      if (today && m < nowMin) continue;
      out.push(Math.floor(m / 60) + ":" + (m % 60 ? "30" : "00"));
    }
    return out;
  }
  function buildDays() {
    var p = nowParts(), base = new Date(Date.UTC(p.y, p.m - 1, p.d));
    days = [];
    for (var i = 0; i < 5; i++) {
      var d = new Date(base.getTime() + i * 864e5);
      days.push({
        label: i === 0 ? "Сегодня" : i === 1 ? "Завтра" : WD[d.getUTCDay()] + ", " + d.getUTCDate(),
        spoken: (i === 0 ? "сегодня, " : i === 1 ? "завтра, " : "") + d.getUTCDate() + " " + MONTHS[d.getUTCMonth()],
        today: i === 0
      });
    }
    var todayLeft = slotsFor(true).length > 0;
    $("[data-days]").innerHTML = days.map(function (d, i) {
      var checked = todayLeft ? i === 0 : i === 1;
      return '<label class="chip"><input type="radio" name="day" value="' + i + '"' + (checked ? " checked" : "") +
        (d.today && !todayLeft ? " disabled" : "") + "><span>" + d.label + "</span></label>";
    }).join("");
  }
  function fillTimes() {
    var sel = $("[data-time-select]"), di = +((form.querySelector('input[name="day"]:checked') || {}).value || 0);
    var prev = sel.value, list = slotsFor(days[di] && days[di].today);
    sel.innerHTML = '<option value="">Любое время</option>' + list.map(function (t) { return "<option>" + t + "</option>"; }).join("");
    if (list.indexOf(prev) >= 0) sel.value = prev;
  }
  function fillServices() {
    $("[data-service-select]").innerHTML = '<option value="">Выберите процедуру</option>' + DIRECTIONS.map(function (d) {
      var o = [];
      d.groups.forEach(function (g) { g.items.forEach(function (it) { o.push("<option>" + esc(it[0]) + "</option>"); }); });
      return '<optgroup label="' + esc(d.name) + '">' + o.join("") + "</optgroup>";
    }).join("") + '<optgroup label="Акции и другое"><option>Шугаринг и маникюр за один визит</option><option>Подарочный сертификат</option><option>Консультация, подскажите сами</option></optgroup>';
  }
  function message() {
    var b = BRANCHES[(form.querySelector('input[name="branch"]:checked') || {}).value || "bendery"];
    var svc = form.elements.service.value || "консультация";
    var di = +((form.querySelector('input[name="day"]:checked') || {}).value || 0);
    var t = form.elements.time.value ? "в " + form.elements.time.value : "в любое время";
    var name = form.elements["name"].value.trim();
    return "Здравствуйте! Хочу записаться в Provence (" + b.short + "): " + svc.charAt(0).toLowerCase() + svc.slice(1) +
      ", " + (days[di] ? days[di].spoken : "") + ", " + t + "." + (name ? " Меня зовут " + name + "." : "");
  }
  function updateMessage() {
    if (!form) return;
    var text = message();
    $("[data-preview]").textContent = text;
    $('[data-send="wa"]').href = wa(text);
  }
  function setService(name) {
    if (!form) return;
    var sel = form.elements.service;
    sel.value = name;
    if (sel.value !== name) sel.value = "";
    updateMessage();
  }
  function initBooking() {
    form = $("[data-book-form]");
    if (!form) return;
    fillServices(); buildDays(); fillTimes();
    form.addEventListener("change", function (e) {
      if (e.target.name === "day") fillTimes();
      if (e.target.name === "branch" && branchSeg) branchSeg.select(e.target.value);
      updateMessage();
    });
    form.addEventListener("input", updateMessage);
    form.addEventListener("submit", function (e) { e.preventDefault(); });

    var hint = $("[data-hint]");
    $('[data-send="tg"]').addEventListener("click", function () {
      var text = message();
      function fallback() { hint.textContent = "Скопируйте текст сообщения выше и отправьте его в чат."; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          hint.textContent = "Текст скопирован. Вставьте его в чат с администратором.";
        }, fallback);
      } else fallback();
    });

    /* «Записаться» в прайсе и на афише подставляет услугу */
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-pick]");
      if (!btn) return;
      if (btn.tagName === "A") e.preventDefault();
      setService(btn.getAttribute("data-pick"));
      document.getElementById("book").scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
      form.elements.service.focus({ preventScroll: true });
    });
    updateMessage();
  }

  /* ---------- «Элос» ---------- */
  function initElos() {
    var list = $("[data-steps]"), panel = $("[data-step-panel]");
    if (list && panel) {
      list.innerHTML = STEPS.map(function (s, i) {
        return (i ? '<span class="arrow" role="presentation"></span>' : "") +
          '<button type="button" role="tab" id="step-' + i + '" aria-controls="stepPanel">' + esc(s.name) + "</button>";
      }).join("");
      panel.id = "stepPanel";
      tabs(list, function (i) {
        var s = STEPS[i];
        panel.setAttribute("aria-labelledby", "step-" + i);
        panel.innerHTML = "<h3>" + esc(s.name) + '</h3><p class="num muted">' + esc(s.dur) + "</p><p>" + esc(s.text) + '</p><p class="sample">Пример, уточнить у салона</p>';
      });
    }
    var sw = $("[data-result-switch]");
    if (sw) segment(sw, "data-result", function (k) {
      $("[data-result-big]").textContent = RESULT[k][0];
      $("[data-result-text]").textContent = RESULT[k][1];
    });
  }

  /* ---------- PELART ---------- */
  function initPelart() {
    var sw = $("[data-aud-switch]");
    if (sw) segment(sw, "data-aud", function (k) {
      $$("[data-aud-panel]").forEach(function (p) { p.hidden = p.getAttribute("data-aud-panel") !== k; });
    });
    var c = $("[data-pelart-client]"), p = $("[data-pelart-pro]");
    if (c) c.href = wa("Здравствуйте! Подскажите, есть ли в салоне косметика PELART для домашнего ухода?");
    if (p) p.href = wa("Здравствуйте! Я косметолог, хочу узнать оптовые условия на косметику PELART.");
  }

  /* ---------- сертификат и подбор ---------- */
  function initGift() {
    var box = $("[data-amounts]"), val = $("[data-cert-value]"), link = $("[data-gift]");
    if (!box) return;
    function upd() {
      var v = (box.querySelector("input:checked") || {}).value || "500";
      var label = v === "service" ? "на процедуру" : v + " руб.";
      val.textContent = v === "service" ? "на процедуру" : v + " руб.";
      val.classList.toggle("is-text", v === "service");
      link.href = wa("Здравствуйте! Хочу подарочный сертификат Provence " + label + ". Подскажите, как его забрать?");
    }
    box.addEventListener("change", upd);
    upd();

    var answers = {};
    var IDEAS = {
      rest: { s: "Массаж лица", m: "Чистка и массаж лица", l: "Программа ухода и маникюр" },
      look: { s: "Укладка феном", m: "Окрашивание в один тон", l: "Сложное окрашивание" },
      skin: { s: "Массаж лица", m: "Чистка лица", l: "Курс ухода с косметологом" }
    };
    var MAN = { rest: "Массаж лица", look: "Мужская стрижка", skin: "Чистка лица" };
    var AMOUNT = { s: "300", m: "500", l: "1000" };
    var out = $("[data-finder-out]");
    $$(".finder__q").forEach(function (q) {
      var key = q.getAttribute("data-q");
      $$(".chip-btn", q).forEach(function (b) {
        b.addEventListener("click", function () {
          $$(".chip-btn", q).forEach(function (x) { x.setAttribute("aria-pressed", x === b); });
          answers[key] = b.getAttribute("data-a");
          if (answers.who && answers.mood && answers.budget) {
            var idea = answers.who === "man" ? MAN[answers.mood] : IDEAS[answers.mood][answers.budget];
            var amt = AMOUNT[answers.budget];
            out.innerHTML = "Подойдёт: <b>" + esc(idea) + "</b>. Сертификат на " + amt + " руб. или на эту процедуру.";
            var r = box.querySelector('input[value="' + amt + '"]');
            if (r) { r.checked = true; upd(); }
          } else {
            out.textContent = "Осталось вопросов: " + (3 - Object.keys(answers).length) + ".";
          }
        });
      });
    });
  }

  renderStatus();
  setInterval(renderStatus, 60000);
  renderCabinet();
  initBooking();
  initBranches();
  initElos();
  initPelart();
  initGift();
})();
