/* Right Man — концепт лендинга (демо), v3.
   Статус «открыто», лента афиш (полоски-прогресс), прайс по уровню мастера, выбор мастера,
   записка мастеру → WhatsApp / Telegram / звонок. Онлайн-оплаты нет. */
(function () {
  "use strict";

  /* ---- настройки: заменить настоящими данными ---- */
  var PHONE = "37377744629";          // номер для WhatsApp и Telegram (уточнить, есть ли там мессенджеры)
  var OPEN_FROM = 8, OPEN_TO = 20;    // часы работы, каждый день
  var FIRST_SLOT = 8, LAST_SLOT = 19; // окна записи: каждый час
  var DAYS_AHEAD = 6;

  /* Мастера — ПРИМЕР: имена, уровни, тексты вымышлены */
  var MASTERS = {
    artem:  { name: "Артём",  dat: "Артёму",  acc: "Артёма",  level: "top", text: "Фейды и текстура. Восемь лет за креслом, подскажет длину под ваш тип волос.", days: "понедельник — пятница" },
    vlad:   { name: "Влад",   dat: "Владу",   acc: "Влада",   level: "m",   text: "Классика ножницами и детские стрижки. Спокойно стрижёт тех, кто вертится.", days: "среда — воскресенье" },
    maxim:  { name: "Максим", dat: "Максиму", acc: "Максима", level: "m",   text: "Удлинённые стрижки и укладки. Покажет, как уложить волосы дома за пять минут.", days: "пятница — вторник" },
    igor:   { name: "Игорь",  dat: "Игорю",   acc: "Игоря",   level: "top", text: "Бороды и королевское бритьё опасной бритвой с горячим полотенцем.", days: "каждый день, кроме четверга" },
    ruslan: { name: "Руслан", dat: "Руслану", acc: "Руслана", level: "m",   text: "Густые и кудрявые волосы: убирает объём так, чтобы стрижка держала форму.", days: "понедельник — суббота" },
    oleg:   { name: "Олег",   dat: "Олегу",   acc: "Олега",   level: "m",   text: "Короткие стрижки машинкой — быстро, если нужно успеть до работы.", days: "с утра, каждый день" }
  };
  var LEVEL_NAME = { m: "Барбер", top: "Топ-барбер" };

  function $(s, root) { return (root || document).querySelector(s); }
  function $$(s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); }
  var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Время Тирасполя (Europe/Chisinau) */
  function nowHere() {
    var d = new Date(), o = {};
    try {
      new Intl.DateTimeFormat("en-GB", {
        timeZone: "Europe/Chisinau", year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit", hourCycle: "h23"
      }).formatToParts(d).forEach(function (p) { o[p.type] = Number(p.value); });
      return { y: o.year, mo: o.month - 1, d: o.day, h: o.hour % 24, m: o.minute };
    } catch (e) {
      return { y: d.getFullYear(), mo: d.getMonth(), d: d.getDate(), h: d.getHours(), m: d.getMinutes() };
    }
  }

  /* ---------- статус «открыто сейчас» ---------- */
  function renderStatus() {
    var n = nowHere(), t = n.h * 60 + n.m;
    var open = t >= OPEN_FROM * 60 && t < OPEN_TO * 60;
    $$("[data-status]").forEach(function (el) {
      el.classList.toggle("is-open", open);
      $("[data-status-text]", el).textContent = open ? "Открыто до " + OPEN_TO + ":00" : "Закрыто, откроемся в " + OPEN_FROM + ":00";
    });
  }

  /* ---------- лента карточек: полоски-прогресс ---------- */
  var list = $(".posters__list");
  var bars = $$(".posters__progress i");
  if (list && bars.length) {
    var onScroll = function () {
      var cards = $$(".poster", list);
      var max = list.scrollWidth - list.clientWidth;
      var idx = max > 0 ? Math.round(list.scrollLeft / max * (cards.length - 1)) : 0;
      bars.forEach(function (b, i) { b.classList.toggle("is-on", i <= idx); });
    };
    list.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* ---------- прайс: вкладки-пилюли по разделам ---------- */
  var cats = $$(".cats button");
  var groups = $$(".menu__group");
  cats.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var cat = btn.getAttribute("data-cat");
      cats.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      groups.forEach(function (g) { g.hidden = cat !== "all" && g.getAttribute("data-cat") !== cat; });
    });
  });

  /* ---------- мастера ---------- */
  var chairs = $$(".team__list [role='tab']");
  var panel = $("#mp");
  var about = $(".team__about");
  var currentMaster = "artem";
  function showMaster(btn, focus) {
    var id = btn.getAttribute("data-master"), m = MASTERS[id];
    currentMaster = id;
    chairs.forEach(function (b) {
      var on = b === btn;
      b.setAttribute("aria-selected", on ? "true" : "false");
      b.tabIndex = on ? 0 : -1;
    });
    panel.setAttribute("aria-labelledby", btn.id);
    var img = $("[data-f='photo']", panel);
    img.src = "img/m-" + id + ".jpg";
    img.alt = m.name + ", " + LEVEL_NAME[m.level].toLowerCase() + " (фото — пример)";
    $("[data-f='name']", about).textContent = m.name;
    $("[data-f='text']", about).textContent = m.text;
    $("[data-f='days']", about).textContent = "Работает: " + m.days;
    $("[data-book-master]", about).textContent = "Записаться к " + m.dat;
    $("[data-call-master]", about).textContent = "Позвонить, спросить " + m.acc;
    if (focus) btn.focus();
  }
  chairs.forEach(function (b, i) {
    b.addEventListener("click", function () { showMaster(b); });
    b.addEventListener("keydown", function (e) {
      var j = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") j = (i + 1) % chairs.length;
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") j = (i - 1 + chairs.length) % chairs.length;
      if (e.key === "Home") j = 0;
      if (e.key === "End") j = chairs.length - 1;
      if (j !== null) { e.preventDefault(); showMaster(chairs[j], true); }
    });
  });
  if (chairs.length) showMaster(chairs[0]);

  /* ---------- записка мастеру ---------- */
  var form = $("#bookingForm");
  var serviceSel = $("#f-service");
  var masterSel = $("#f-master");
  var daysBox = $("#f-days");
  var timesBox = $("#f-times");
  var nameInput = $("#f-name");
  var waBtn = $("#sendWa");
  var tgBtn = $("#sendTg");
  var note = $("#sendNote");
  var noteDefault = note.textContent;

  // услуги и цены берутся из прайса: править только в index.html
  var services = {};
  $$(".menu__group").forEach(function (group) {
    var og = document.createElement("optgroup");
    og.label = $("h3", group).textContent;
    $$(".menu__row", group).forEach(function (row) {
      var id = row.getAttribute("data-service");
      services[id] = { name: row.getAttribute("data-name"), m: row.getAttribute("data-m"), top: row.getAttribute("data-top") };
      var opt = document.createElement("option");
      opt.value = id;
      opt.textContent = services[id].name + " — от " + services[id].m + " руб.";
      og.appendChild(opt);
    });
    serviceSel.appendChild(og);
  });

  function chip(name, value, label, opts) {
    var l = document.createElement("label");
    l.className = "chip" + (opts && opts.today ? " chip--today" : "");
    var i = document.createElement("input");
    i.type = "radio"; i.name = name; i.value = value; i.disabled = !!(opts && opts.disabled);
    var s = document.createElement("span");
    s.textContent = label;
    l.appendChild(i); l.appendChild(s);
    return l;
  }

  var dayInfo = {};
  function buildDays() {
    var n = nowHere(), nowMin = n.h * 60 + n.m;
    var todayOk = nowMin + 30 < LAST_SLOT * 60;
    daysBox.innerHTML = "";
    dayInfo = {};
    for (var i = todayOk ? 0 : 1, shown = 0; shown < DAYS_AHEAD; i++, shown++) {
      var date = new Date(Date.UTC(n.y, n.mo, n.d + i));
      var key = date.toISOString().slice(0, 10);
      var fmt = function (o) { o.timeZone = "UTC"; return date.toLocaleDateString("ru-RU", o); };
      var label = i === 0 ? "Сегодня" : i === 1 ? "Завтра" : fmt({ weekday: "short", day: "numeric" }).replace(", ", " ");
      dayInfo[key] = {
        today: i === 0,
        long: fmt({ weekday: "long", day: "numeric", month: "long" }),
        short: i <= 1 ? label.toLowerCase() + ", " + fmt({ day: "numeric", month: "long" }) : fmt({ weekday: "long", day: "numeric", month: "long" })
      };
      daysBox.appendChild(chip("day", key, label, { today: i === 0 }));
    }
    $("input", daysBox).checked = true;
  }

  function buildTimes() {
    var n = nowHere(), nowMin = n.h * 60 + n.m;
    var day = dayInfo[radioValue("day")];
    var prev = radioValue("time");
    timesBox.innerHTML = "";
    for (var h = FIRST_SLOT; h <= LAST_SLOT; h++) {
      var past = day && day.today && h * 60 <= nowMin + 30;
      timesBox.appendChild(chip("time", h + ":00", h + ":00", { disabled: past }));
    }
    var keep = $('input[value="' + prev + '"]:not(:disabled)', timesBox);
    if (keep) keep.checked = true;
  }

  function radioValue(name) {
    var el = $('input[name="' + name + '"]:checked', form);
    return el ? el.value : "";
  }

  function state() {
    var s = services[serviceSel.value];
    var mid = masterSel.value, m = MASTERS[mid];
    var price = m ? (m.level === "top" ? s.top : s.m) : s.m;
    return {
      service: s.name,
      price: m ? price + " руб." : "от " + price + " руб.",
      master: m ? m.name + " (" + LEVEL_NAME[m.level].toLowerCase() + ")" : "любой свободный",
      day: dayInfo[radioValue("day")],
      time: radioValue("time"),
      name: nameInput.value.trim()
    };
  }

  function message(st) {
    var when = (st.day ? st.day.long : "") + (st.time ? ", " + st.time : " (время подскажите, пожалуйста)");
    var lines = [
      "Здравствуйте! Хочу записаться в Right Man.",
      "Услуга: " + st.service + " (" + st.price + ")",
      "Мастер: " + st.master,
      "Когда: " + when
    ];
    if (st.name) lines.push("Имя: " + st.name);
    return lines.join("\n");
  }

  var sum = $("[data-sum]");
  function render() {
    var st = state();
    var when = st.day ? st.day.short : "";
    sum.innerHTML = "";
    sum.appendChild(document.createTextNode(st.service + " — " + st.price + " Мастер: " + st.master + ". "));
    if (st.time) {
      sum.appendChild(document.createTextNode(when.charAt(0).toUpperCase() + when.slice(1) + ", " + st.time + "."));
    } else {
      var em = document.createElement("span");
      em.className = "is-empty";
      em.textContent = "Выберите время.";
      sum.appendChild(em);
    }
    waBtn.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(message(st));
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", "");
    ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }
  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }, function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }

  tgBtn.addEventListener("click", function () {
    // У Telegram нет ссылки с готовым текстом для чата по номеру: копируем записку, чат открывается по ссылке
    copy(message(state())).then(function (ok) {
      note.textContent = ok
        ? "Текст записки скопирован. Вставьте его в чат Telegram и отправьте."
        : "Не удалось скопировать текст. Напишите в Telegram услугу, мастера и время.";
      clearTimeout(tgBtn._t);
      tgBtn._t = setTimeout(function () { note.textContent = noteDefault; }, 8000);
    });
  });

  form.addEventListener("change", function (e) {
    if (e.target.name === "day") buildTimes();
    render();
  });
  nameInput.addEventListener("input", render);
  form.addEventListener("submit", function (e) { e.preventDefault(); });

  // «Записаться к …» в карточке мастера
  $("[data-book-master]", about).addEventListener("click", function () {
    masterSel.value = currentMaster;
    render();
    var title = $("#bookingTitle");
    title.setAttribute("tabindex", "-1");
    $("#booking").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    title.focus({ preventScroll: true });
  });

  buildDays();
  buildTimes();
  render();
  renderStatus();
  setInterval(renderStatus, 60 * 1000);
})();
