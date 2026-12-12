/* Столовка СССР — концепт лендинга (демо), v4. Без зависимостей. */
(function () {
  "use strict";

  /* Примерный курс для подсказки туристам (рублей ПМР за 1 USD).
     Заглушка: перед запуском сверить с курсом ПРБ или убрать. */
  var USD_RATE = 16.1;

  var T = {
    ru: {
      "meta.title": "Столовка СССР, Бендеры — концепт сайта (демо)",
      "skip": "Перейти к содержанию",
      "demo.bar": "Демо-концепт сайта. Меню, цены и отзывы — примеры. Это не официальный сайт заведения.",
      "name": "Столовка СССР",
      "nav.label": "Разделы", "dock.label": "Быстрые действия",
      "nav.menu": "Меню", "nav.visitors": "Туристам", "nav.reviews": "Отзывы", "nav.visit": "Как найти",
      "btn.call": "Позвонить", "btn.route": "Как добраться", "dock.route": "Маршрут",
      "hero.title": "Советская столовая в&nbsp;центре Бендер",
      "hero.lead": "Борщ, котлеты, пюре и компот, как в столовых семидесятых. Берёте поднос, выбираете на раздаче и через пять минут обедаете.",
      "tag.a": "Чай в подстаканнике", "tag.av": "5 руб.", "tag.b": "Борщ со сметаной", "tag.bv": "20 руб.",
      "f.addr": "Адрес", "f.addrV": "ул. Советская, 29, напротив здания телекома", "f.hours": "Часы", "f.phone": "Телефон",
      "status.open": "сейчас открыто", "status.closed": "сейчас закрыто",

      "about.title": "Первое, второе и&nbsp;компот",
      "about.p1": "Каждое утро готовим супы, вторые блюда и выпечку. Без сетов и сложных названий: суп, котлета, гарнир и компот.",
      "about.p2": "Заходят жители Бендер, водители и студенты, а летом — туристы по дороге к крепости.",
      "about.sample": "Текст и цифры в этом блоке — пример.",
      "l1.t": "Комплексный обед", "l1.v": "65 руб.",
      "l2.t": "Горячее на раздаче", "l2.v": "с 8:00",
      "l3.t": "Меню на английском", "l3.v": "на этом сайте",

      "menu.title": "Меню",
      "menu.text": "Супы и вторые блюда меняются каждый день. Что сегодня на раздаче, проще всего узнать по телефону.",
      "menu.note": "Позиции и цены — примеры для макета, в рублях ПМР.",
      "menu.tabs": "Разделы меню",
      "combo": "Комплексный обед", "combo.sub": "суп, второе, гарнир, компот и хлеб", "cur": "руб.",

      "v.title": "Если вы в&nbsp;Бендерах на&nbsp;один день",
      "v.p": "Столовка в центре города, недалеко от Бендерской крепости: удобно зайти после прогулки. Покажите блюдо в английском меню на телефоне — на раздаче поймут.",
      "v.n1": "Возьмите наличные: иностранные карты в Приднестровье обычно не работают.",
      "v.n2": "Обед занимает 20–30 минут, бронировать не нужно.",
      "v.sample": "Маршрут и советы — пример, уточним перед запуском.",
      "route.label": "Маршрут дня",
      "r1": "Кишинёв", "r1h": "маршрутка до Бендер, около часа",
      "r2": "Бендерская крепость", "r2h": "крепость и набережная Днестра",
      "r3": "Обед в Столовке СССР", "r3h": "ул. Советская, 29",
      "r4": "Тирасполь", "r4h": "троллейбус №19 из центра Бендер",

      "rev.title": "Отзывы",
      "rev.note": "Отзывы придуманы для макета. На сайте будут настоящие — из Google и Instagram.",
      "q1": "«Как у бабушки в детстве: борщ, котлета, компот. Порции большие, всё горячее».", "q1a": "Ирина, Тирасполь",
      "q2": "«Самое атмосферное место за всю поездку по Приднестровью. Недорого и очень вкусно».", "q2a": "Том, Великобритания",
      "q3": "«Приехали ради крепости, а запомнили пельмени. Гид сказал, что обедает здесь сам».", "q3a": "Марек, Польша",

      "visit.title": "Как нас найти",
      "visit.addr": "Бендеры, ул. Советская, 29, напротив здания телекома",
      "visit.gmaps": "Открыть в Google Картах", "visit.ymaps": "Яндекс Карты",
      "map.title": "Карта: Столовка СССР, Бендеры, ул. Советская, 29", "map.tag": "ул. Советская, 29",
      "closing.text": "Хотите узнать, что сегодня на раздаче? Позвоните.",
      "footer.addr": "Бендеры, ул. Советская, 29. Открыто с 8:00 до 18:00.",
      "footer.demoT": "Концепт сайта — демо.",
      "footer.demo": "Неофициальный макет для презентации владельцу. Настоящие данные: адрес, телефон, часы работы и Instagram. Меню, цены, отзывы и тексты — примеры; фотографии заведения не использовались."
    },
    en: {
      "meta.title": "Stolovka SSSR, Bender — website concept (demo)",
      "skip": "Skip to content",
      "demo.bar": "Website concept demo. The menu, prices and reviews are samples. This is not the venue's official site.",
      "name": "Stolovka SSSR",
      "nav.label": "Sections", "dock.label": "Quick actions",
      "nav.menu": "Menu", "nav.visitors": "Visitors", "nav.reviews": "Reviews", "nav.visit": "Find us",
      "btn.call": "Call", "btn.route": "Get directions", "dock.route": "Directions",
      "hero.title": "A Soviet canteen in&nbsp;central Bender",
      "hero.lead": "Borscht, cutlets, mash and kompot, the way canteens served them in the seventies. Take a tray, pick at the counter and sit down to eat five minutes later.",
      "tag.a": "Tea in a glass holder", "tag.av": "5 rub", "tag.b": "Borscht with sour cream", "tag.bv": "20 rub",
      "f.addr": "Address", "f.addrV": "29 Sovetskaya St, opposite the Telecom building", "f.hours": "Hours", "f.phone": "Phone",
      "status.open": "open now", "status.closed": "closed now",

      "about.title": "Soup, a&nbsp;main and&nbsp;kompot",
      "about.p1": "Every morning we cook soups, mains and pastries. No set menus or fancy names: soup, a cutlet, a side and kompot.",
      "about.p2": "Locals, drivers and students come in for lunch, and in summer so do travellers on their way to the fortress.",
      "about.sample": "Copy and figures in this block are samples.",
      "l1.t": "Set lunch", "l1.v": "65 rub",
      "l2.t": "Hot food from", "l2.v": "8 am",
      "l3.t": "English menu", "l3.v": "on this page",

      "menu.title": "Menu",
      "menu.text": "Soups and mains change every day. The easiest way to find out what's on the counter today is to call.",
      "menu.note": "Dishes and prices are samples, in Transnistrian rubles; dollars are a rough guide.",
      "menu.tabs": "Menu sections",
      "combo": "Set lunch", "combo.sub": "soup, main, side, kompot and bread", "cur": "rub",

      "v.title": "In Bender for a&nbsp;day?",
      "v.p": "Stolovka is in the town centre, not far from Bender Fortress, so it's an easy stop after your walk. Show the dish in the English menu on your phone and the staff will understand.",
      "v.n1": "Bring cash: foreign bank cards usually don't work in Transnistria.",
      "v.n2": "Lunch takes 20 to 30 minutes, no booking needed.",
      "v.sample": "The route and tips are samples, to be checked before launch.",
      "route.label": "A day route",
      "r1": "Chișinău", "r1h": "minibus to Bender, about an hour",
      "r2": "Bender Fortress", "r2h": "the fortress and the Dniester riverside",
      "r3": "Lunch at Stolovka SSSR", "r3h": "29 Sovetskaya St",
      "r4": "Tiraspol", "r4h": "trolleybus 19 from central Bender",

      "rev.title": "Reviews",
      "rev.note": "These reviews are made up for the mockup. The live site will show real ones from Google and Instagram.",
      "q1": "“Just like at grandma's: borscht, a cutlet, kompot. Big portions, everything hot.”", "q1a": "Irina, Tiraspol",
      "q2": "“The most atmospheric place of our whole Transnistria trip. Cheap and very tasty.”", "q2a": "Tom, United Kingdom",
      "q3": "“We came for the fortress and remembered the pelmeni. Our guide eats here himself.”", "q3a": "Marek, Poland",

      "visit.title": "How to find us",
      "visit.addr": "Bender, 29 Sovetskaya St, opposite the Telecom building",
      "visit.gmaps": "Open in Google Maps", "visit.ymaps": "Yandex Maps",
      "map.title": "Map: Stolovka SSSR, 29 Sovetskaya St, Bender", "map.tag": "29 Sovetskaya St",
      "closing.text": "Want to know what's on the counter today? Give us a call.",
      "footer.addr": "Bender, 29 Sovetskaya St. Open 8 am to 6 pm.",
      "footer.demoT": "Website concept, demo.",
      "footer.demo": "An unofficial mockup made to show the owner. Real data: address, phone, opening hours and Instagram. The menu, prices, reviews and copy are samples; no photos of the venue were used."
    }
  };

  /* Меню — ДЕМО: позиции и цены заглушки. [ru, en, описание ru, описание en, цена в руб.] */
  var MENU = [
    { id: "soup", ru: "Первые блюда", en: "Soups", items: [
      ["Борщ со сметаной", "Borscht", "свёкла, капуста, сметана", "beetroot & cabbage soup with sour cream", 20],
      ["Солянка мясная", "Solyanka", "копчёности, огурцы, лимон", "hearty meat soup with pickles and lemon", 26],
      ["Куриный суп с лапшой", "Chicken noodle soup", "домашняя лапша", "with homemade noodles", 16]
    ]},
    { id: "main", ru: "Вторые блюда", en: "Mains", items: [
      ["Котлета по-киевски", "Chicken Kiev", "куриное филе со сливочным маслом", "breaded chicken filled with butter", 38],
      ["Котлета домашняя", "Homestyle cutlet", "свинина и говядина", "pork & beef patty", 22],
      ["Пельмени со сметаной", "Pelmeni", "ручная лепка", "meat dumplings with sour cream", 30],
      ["Голубцы", "Golubtsy", "мясо, рис, томатный соус", "cabbage rolls with meat and rice", 28]
    ]},
    { id: "side", ru: "Гарниры", en: "Sides", items: [
      ["Картофельное пюре", "Mashed potatoes", "", "", 10],
      ["Гречка с маслом", "Buckwheat", "", "with butter", 9],
      ["Макароны по-флотски", "Navy-style pasta", "с мясным фаршем", "pasta with fried minced meat", 18]
    ]},
    { id: "salad", ru: "Салаты", en: "Salads", items: [
      ["Оливье", "Olivier salad", "", "potato, egg, pickles, peas, mayo", 18],
      ["Винегрет", "Vinegret", "", "beetroot, potato & pickle salad", 12],
      ["Селёдка под шубой", "Herring under a fur coat", "", "layered herring & beetroot salad", 20]
    ]},
    { id: "drink", ru: "Напитки", en: "Drinks", items: [
      ["Компот из сухофруктов", "Kompot", "", "sweet dried-fruit drink", 6],
      ["Кисель", "Kissel", "", "thick berry drink", 7],
      ["Чай в подстаканнике", "Tea in a glass holder", "", "black tea, Soviet style", 5]
    ]},
    { id: "bake", ru: "Выпечка", en: "Bakes", items: [
      ["Пирожок с капустой", "Cabbage pirozhok", "", "baked bun with cabbage", 7],
      ["Пирожок с картошкой", "Potato pirozhok", "", "baked bun with potato", 7],
      ["Сочник с творогом", "Sochnik", "", "pastry with sweet curd", 9]
    ]}
  ];

  var lang = "ru";
  var activeCat = "soup";
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function rub(n) { return n + " " + T[lang].cur; }
  function usd(n) { return "≈ $" + (n / USD_RATE).toFixed(2); }

  function renderMenu() {
    $("[data-menu]").innerHTML = MENU.map(function (c) {
      return '<div class="cat' + (c.id === activeCat ? " is-active" : "") + '" id="cat-' + c.id + '">' +
        '<h3 class="cat__title">' + esc(c[lang]) + "</h3>" +
        c.items.map(function (it) {
          var name = lang === "en" ? it[1] : it[0];
          /* в EN под названием — русское: его можно показать на раздаче */
          var desc = lang === "en" ? it[0] : it[2];
          var sub = (desc ? "<span>" + esc(desc) + "</span>" : "<span></span>") +
            (lang === "en" ? '<span class="usd">' + usd(it[4]) + "</span>" : "");
          return '<div class="dish"><div class="row"><span>' + esc(name) + '</span><span class="dots" aria-hidden="true"></span>' +
            '<span class="price">' + rub(it[4]) + "</span></div>" +
            (desc || lang === "en" ? '<p class="dish__sub">' + sub + "</p>" : "") + "</div>";
        }).join("") + "</div>";
    }).join("");

    $("[data-tabs]").innerHTML = MENU.map(function (c) {
      return '<button type="button" aria-controls="cat-' + c.id + '" aria-pressed="' + (c.id === activeCat) + '" data-cat="' + c.id + '">' + esc(c[lang]) + "</button>";
    }).join("");

    $$("[data-price]").forEach(function (el) {
      var n = Number(el.getAttribute("data-price"));
      el.textContent = rub(n);
    });
    $$("[data-usd]").forEach(function (el) {
      el.textContent = lang === "en" ? usd(Number(el.getAttribute("data-usd"))) : "";
    });
  }

  function selectCat(id, focus) {
    activeCat = id;
    $$("[data-tabs] button").forEach(function (b) {
      var on = b.getAttribute("data-cat") === id;
      b.setAttribute("aria-pressed", String(on));
      if (on) {
        if (focus) b.focus();
        b.scrollIntoView({ block: "nearest", inline: "nearest" });
      }
    });
    $$(".cat").forEach(function (x) { x.classList.toggle("is-active", x.id === "cat-" + id); });
  }

  $("[data-tabs]").addEventListener("click", function (e) {
    var b = e.target.closest("[data-cat]");
    if (b) selectCat(b.getAttribute("data-cat"));
  });
  /* стрелки влево/вправо переключают разделы */
  $("[data-tabs]").addEventListener("keydown", function (e) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    var ids = MENU.map(function (c) { return c.id; });
    var i = ids.indexOf(activeCat) + (e.key === "ArrowRight" ? 1 : -1);
    selectCat(ids[(i + ids.length) % ids.length], true);
    e.preventDefault();
  });

  /* «Открыто сейчас» — по времени Бендер (Europe/Chisinau), 8:00–18:00.
     Дни работы неизвестны — уточнить у владельца и добавить выходные. */
  function renderStatus() {
    var h, m;
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Chisinau", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
      parts.forEach(function (p) {
        if (p.type === "hour") h = Number(p.value) % 24;
        if (p.type === "minute") m = Number(p.value);
      });
    } catch (e) {
      var d = new Date(); h = d.getHours(); m = d.getMinutes();
    }
    var t = h * 60 + m;
    var open = t >= 8 * 60 && t < 18 * 60;
    $$("[data-status]").forEach(function (el) {
      el.classList.toggle("is-open", open);
      $("[data-status-text]", el).textContent = T[lang][open ? "status.open" : "status.closed"];
    });
  }

  function setLang(next) {
    lang = T[next] ? next : "ru";
    var d = T[lang];
    document.documentElement.lang = lang;
    document.title = d["meta.title"];
    $$("[data-i18n]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n")];
      if (typeof v === "string") el.innerHTML = v;
    });
    $$("[data-i18n-aria]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n-aria")];
      if (v) el.setAttribute("aria-label", v);
    });
    $$("[data-i18n-title]").forEach(function (el) {
      var v = d[el.getAttribute("data-i18n-title")];
      if (v) el.setAttribute("title", v);
    });
    $$(".lang button").forEach(function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang)); });
    renderMenu();
    renderStatus();
    try { localStorage.setItem("stolovka-lang", lang); } catch (e) {}
  }

  $$(".lang button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  /* язык: ?lang=en → сохранённый → язык браузера */
  var q = (location.search.match(/[?&]lang=(ru|en)/) || [])[1];
  var saved = null;
  try { saved = localStorage.getItem("stolovka-lang"); } catch (e) {}
  var browserEn = navigator.language && !/^(ru|uk|be|ro|mo)/i.test(navigator.language);
  setLang(q || saved || (browserEn ? "en" : "ru"));
  setInterval(renderStatus, 60000);

  /* подсветка текущего раздела в шапке */
  if ("IntersectionObserver" in window) {
    var links = {};
    $$(".nav a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        Object.keys(links).forEach(function (k) { links[k].classList.remove("is-active"); });
        if (links[e.target.id]) links[e.target.id].classList.add("is-active");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach(function (s) { io.observe(s); });
  }
})();
