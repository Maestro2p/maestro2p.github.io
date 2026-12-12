/* D’LUX — концепт лендинга (демо), v3 «Жидкая сирень».
   1) статус «открыто сейчас» по времени Тирасполя;
   2) вкладки прайса;
   3) шапка меняет цвет над чёрными и светлыми секциями, полоса карусели, ползунок «до / после»;
   4) запись: форма заполняет карточку, кнопки карточек выбирают направление и услугу. */
(function () {
  "use strict";

  var TZ = "Europe/Chisinau";       // у Тирасполя то же время
  var OPEN = 9, CLOSE = 20;          // 9:00–20:00, без выходных (pmr.md)
  // ПРИМЕР: свободные окна для записи. На рабочем сайте — расписание салона или убрать выбор времени.
  var SLOTS = ["9:30", "11:00", "12:30", "14:00", "15:30", "17:00", "18:30"];

  /* ---------- время в Тирасполе ---------- */
  function localNow() {
    var parts = {};
    try {
      new Intl.DateTimeFormat("en-GB", {
        timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; });
      return { y: +parts.year, m: +parts.month, d: +parts.day, h: +parts.hour, min: +parts.minute };
    } catch (e) {
      var n = new Date();
      return { y: n.getFullYear(), m: n.getMonth() + 1, d: n.getDate(), h: n.getHours(), min: n.getMinutes() };
    }
  }

  function renderStatus() {
    var t = localNow();
    var mins = t.h * 60 + t.min;
    var open = mins >= OPEN * 60 && mins < CLOSE * 60;
    var text = open ? "сейчас открыто, до " + CLOSE + ":00" : "сейчас закрыто, откроемся в " + OPEN + ":00";
    document.querySelectorAll("[data-status]").forEach(function (el) {
      el.classList.toggle("is-open", open);
      el.querySelector("[data-status-text]").textContent = text;
    });
  }
  renderStatus();
  setInterval(renderStatus, 60 * 1000);

  /* ---------- вкладки прайса (без JS видны все разделы) ---------- */
  var tablist = document.querySelector("[data-tabs]");
  if (tablist) {
    var tabs = Array.prototype.slice.call(tablist.querySelectorAll("[role=tab]"));
    var toc = document.querySelector(".toc");
    tablist.hidden = false;
    toc.classList.add("is-tabbed");
    var select = function (tab, focus) {
      tabs.forEach(function (t) {
        var on = t === tab;
        t.setAttribute("aria-selected", on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
      });
      if (focus) tab.focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(t); });
      t.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        if (k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === "Home") n = tabs[0];
        if (k === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    select(tabs[0]);
  }

  /* ---------- шапка: над чёрными секциями чернеет, над светлыми светлеет ---------- */
  var header = document.querySelector("[data-header]");
  var themed = Array.prototype.slice.call(document.querySelectorAll("[data-theme]"));
  function paintHeader() {
    if (!header) return;
    var y = header.getBoundingClientRect().bottom - 1, on = "lilac";
    for (var i = 0; i < themed.length; i++) {
      var r = themed[i].getBoundingClientRect();
      if (r.top <= y && r.bottom > y) { on = themed[i].dataset.theme; break; }
    }
    if (header.dataset.on !== on) header.dataset.on = on;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  /* ---------- полоса прокрутки под каруселью ---------- */
  var rails = Array.prototype.map.call(document.querySelectorAll("[data-rail]"), function (rail) {
    var bar = rail.parentNode.querySelector("[data-rail-bar]");
    var update = function () {
      if (!bar) return;
      var max = rail.scrollWidth - rail.clientWidth;
      bar.classList.toggle("is-static", max < 2);
      var w = rail.clientWidth / rail.scrollWidth * 100;
      bar.style.setProperty("--w", w + "%");
      bar.style.setProperty("--x", (max < 2 ? 0 : rail.scrollLeft / max * (100 - w)) + "%");
    };
    rail.addEventListener("scroll", update, { passive: true });
    return update;
  });

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { paintHeader(); ticking = false; });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", function () { paintHeader(); rails.forEach(function (u) { u(); }); });
  paintHeader();
  rails.forEach(function (u) { u(); });

  /* ---------- до / после ---------- */
  var ba = document.querySelector("[data-ba]");
  if (ba) {
    var fig = ba.closest(".ba");
    ba.addEventListener("input", function () { fig.style.setProperty("--pos", ba.value + "%"); });
  }

  /* ---------- запись ---------- */
  var form = document.getElementById("book-form");
  if (form) initBooking();

  function initBooking() {
    var DIR_NAMES = { hair: "волосы", nails: "ногти", podo: "подолог", cosmo: "косметолог" };
    var MONTHS = ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"];
    var WEEK = ["вс", "пн", "вт", "ср", "чт", "пт", "сб"];

    // услуги и мастера берём из разметки страницы — один источник данных
    var services = {};
    document.querySelectorAll(".toc [data-dir]").forEach(function (block) {
      services[block.dataset.dir] = Array.prototype.map.call(block.querySelectorAll("li"), function (li) {
        return { name: li.querySelector(".toc__name").textContent, price: li.querySelector("b").textContent + " руб." };
      });
    });
    var masters = Array.prototype.map.call(document.querySelectorAll(".masters [data-master]"), function (el) {
      return { name: el.dataset.master, dirs: el.dataset.dir.split(" ") };
    });

    var selService = form.querySelector("#f-service");
    var selMaster = form.querySelector("#f-master");
    var daysBox = form.querySelector("[data-days]");
    var timesBox = form.querySelector("[data-times]");
    var nameIn = form.querySelector("#f-name");
    var phoneIn = form.querySelector("#f-phone");
    var ticket = document.querySelector("[data-ticket]");
    var ready = document.querySelector("[data-ready]");
    var note = document.querySelector("[data-demo-note]");

    function el(tag, attrs, html) {
      var e = document.createElement(tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (html != null) e.innerHTML = html;
      return e;
    }
    function dir() { return form.querySelector("input[name=dir]:checked").value; }

    function fillServices() {
      selService.innerHTML = "";
      services[dir()].forEach(function (s, i) {
        selService.appendChild(el("option", { value: i }, s.name + " — " + s.price));
      });
      selMaster.innerHTML = "";
      selMaster.appendChild(el("option", { value: "" }, "Любой мастер"));
      masters.filter(function (m) { return m.dirs.indexOf(dir()) > -1; }).forEach(function (m) {
        selMaster.appendChild(el("option", { value: m.name }, m.name));
      });
    }

    // 7 дней вперёд по календарю Тирасполя
    var now = localNow();
    var base = new Date(Date.UTC(now.y, now.m - 1, now.d));
    var nowMins = now.h * 60 + now.min;
    var lastSlot = SLOTS[SLOTS.length - 1].split(":");
    var todayOver = nowMins + 30 > (+lastSlot[0]) * 60 + (+lastSlot[1]);

    for (var i = 0; i < 7; i++) {
      var d = new Date(base.getTime() + i * 864e5);
      var date = d.getUTCDate() + " " + MONTHS[d.getUTCMonth()];
      var title = i === 0 ? "Сегодня" : i === 1 ? "Завтра" : WEEK[d.getUTCDay()];
      var label = el("label");
      var input = el("input", { type: "radio", name: "day", value: i, "data-label": (i < 2 ? title.toLowerCase() : WEEK[d.getUTCDay()]) + ", " + date });
      if (i === 0 && todayOver) input.disabled = true;
      if ((i === 0 && !todayOver) || (i === 1 && todayOver)) input.checked = true;
      label.appendChild(input);
      label.appendChild(el("span", {}, title + " <small>" + date + "</small>"));
      daysBox.appendChild(label);
    }

    function fillTimes() {
      var day = +form.querySelector("input[name=day]:checked").value;
      var prev = form.querySelector("input[name=time]:checked");
      prev = prev ? prev.value : null;
      timesBox.innerHTML = "";
      SLOTS.forEach(function (t, j) {
        var hm = t.split(":");
        var past = day === 0 && (+hm[0]) * 60 + (+hm[1]) < nowMins + 30;
        var busy = (day * 3 + j * 2) % 5 === 0;          // ПРИМЕР «занятых» окон
        var label = el("label");
        var input = el("input", { type: "radio", name: "time", value: t });
        if (past || busy) input.disabled = true;
        if (!input.disabled && t === prev) input.checked = true;
        label.appendChild(input);
        label.appendChild(el("span", {}, t));
        timesBox.appendChild(label);
      });
    }

    function out(key, text, empty) {
      var dd = ticket.querySelector('[data-out="' + key + '"]');
      dd.textContent = text || empty;
      dd.classList.toggle("is-empty", !text);
    }

    function state() {
      var s = services[dir()][+selService.value];
      var t = form.querySelector("input[name=time]:checked");
      var day = form.querySelector("input[name=day]:checked");
      return {
        dir: DIR_NAMES[dir()],
        service: s ? s.name : "",
        master: selMaster.value || "любой свободный",
        day: day ? day.dataset.label : "",
        time: t ? t.value : "",
        name: nameIn.value.trim(),
        phone: phoneIn.value.trim()
      };
    }
    function phoneOk(p) { return p.replace(/\D/g, "").length >= 8; }

    function render() {
      var st = state();
      out("service", st.service, "не выбрано");
      out("master", st.master, "");
      out("day", st.day, "не выбран");
      out("time", st.time, "не выбрано");
      out("name", st.name, "не указано");
      ready.hidden = !(st.service && st.day && st.time && st.name && phoneOk(st.phone));
    }

    function showErr(key, show, input) {
      form.querySelector('[data-err="' + key + '"]').hidden = !show;
      if (!input) return;
      if (show) { input.setAttribute("aria-invalid", "true"); input.setAttribute("aria-describedby", "err-" + key); }
      else { input.removeAttribute("aria-invalid"); input.removeAttribute("aria-describedby"); }
    }

    form.addEventListener("change", function (e) {
      if (e.target.name === "dir") fillServices();
      if (e.target.name === "day") fillTimes();
      if (e.target.name === "time") showErr("time", false);
      render();
    });
    form.addEventListener("input", function (e) {
      if (e.target === nameIn && nameIn.value.trim()) showErr("name", false, nameIn);
      if (e.target === phoneIn && phoneOk(phoneIn.value)) showErr("phone", false, phoneIn);
      render();
    });
    phoneIn.addEventListener("blur", function () { if (phoneIn.value && !phoneOk(phoneIn.value)) showErr("phone", true, phoneIn); });
    form.addEventListener("submit", function (e) { e.preventDefault(); });

    // кнопки афиш заранее выбирают направление и услугу
    document.querySelectorAll("[data-book]").forEach(function (a) {
      a.addEventListener("click", function () {
        var r = form.querySelector('input[name=dir][value="' + a.dataset.book + '"]');
        if (!r) return;
        r.checked = true;
        fillServices();
        var want = a.dataset.bookService;
        if (want) services[dir()].forEach(function (s, i) { if (s.name === want) selService.value = i; });
        render();
      });
    });

    document.querySelectorAll("[data-send]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var st = state();
        var errTime = !st.time, errName = !st.name, errPhone = !phoneOk(st.phone);
        showErr("time", errTime);
        showErr("name", errName, nameIn);
        showErr("phone", errPhone, phoneIn);
        if (errTime || errName || errPhone) {
          note.hidden = true;
          var first = errTime ? timesBox.querySelector("input:not(:disabled)") : errName ? nameIn : phoneIn;
          if (first) first.focus();
          return;
        }
        var text =
          "Здравствуйте! Хочу записаться в D’LUX.\n" +
          "Услуга: " + st.service + " (" + st.dir + ")\n" +
          "Мастер: " + st.master + "\n" +
          "Когда: " + st.day + ", " + st.time + "\n" +
          "Имя: " + st.name + "\n" +
          "Телефон: " + st.phone;
        // ДЕМО: ничего не отправляем. На рабочем сайте:
        //   WhatsApp — "https://wa.me/37377729092?text=" + encodeURIComponent(text)
        //   Telegram — ссылка на аккаунт салона t.me/<логин> (текст вставить нельзя, только скопировать)
        note.querySelector("[data-demo-app]").textContent = btn.dataset.send === "telegram" ? "Telegram" : "WhatsApp";
        note.querySelector("[data-demo-text]").textContent = text;
        note.hidden = false;
      });
    });

    fillServices();
    fillTimes();
    render();
  }

  /* ---------- активный раздел в шапке ---------- */
  var links = document.querySelectorAll(".nav a");
  if ("IntersectionObserver" in window && links.length) {
    var map = {};
    links.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = map[en.target.id];
        if (a && en.isIntersecting) {
          links.forEach(function (l) { l.classList.remove("is-active"); });
          a.classList.add("is-active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) io.observe(s); });
  }
})();
