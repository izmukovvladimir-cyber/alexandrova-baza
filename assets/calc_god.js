/* Калькулятор «Какой для вас будет 2027 год»: дополнительные числа даты против чисел 2027 года (11.2.7.7).
   Тексты: work/kb_site/calc_god_texts.md (Наталья 10629, 10632, 10634). Расчёт даты берём из PM.matrix. */
(function () {
  "use strict";
  var PM = window.PM;

  // The full reading opens after the registration form (Наталья 12232). Texts: calc_god_free_part.md.
  var EFIR = { title: "Прогноз на 2027 год", when: "23 декабря в 19:00 МСК", start: "2026-12-23T19:00:00+03:00" };
  var EFIR_URL = "https://alexandrova-numerology.com/inst_web?utm_source=instagram&utm_medium=calculator&utm_campaign=calc_god";
  // GetCourse widget: after a registration it must send the visitor back to this page with ?reg=ok.
  var GC_HOST = "https://aleksandrovanumerology.com";
  var GC_WIDGET_ID = "1700069";
  var GATE_T = "Полный разбор вашего 2027 года";
  var GATE_P = "В нём подробно, что значит ваш год, и шаг на январь в трёх сферах: работа и деньги, отношения и семья, вы сами. Оставьте имя и контакт, и разбор откроется сразу. Вместе с ним вы записываетесь на эфир «" + EFIR.title + "» " + EFIR.when + ": там покажем, как посчитать все 12 месяцев и в какие из них начинать важное.";
  var KEY_DATE = "god_date", KEY_OPEN = "god_open";

  var FREE = {
    ЦЕЛИ: ["2027 ваш год", "Год покажет итоги", "Во втором числе вашей даты стоит 2, как и у 2027 года. Такой год показательный: он покажет итог того, что вы делали раньше."],
    ОСНОВА: ["2027 ваш год", "Удача, если вы заняты своим", "В четвёртом числе вашей даты стоит 7, как и у 2027 года. Такой год показательный: он покажет, насколько вам по-настоящему интересно то, чем вы заняты."],
    ПЕРЕКРЁСТ_А: ["2027 ваш год", "Год выбора", "У вас двойка стоит на четвёртом месте, а у 2027 года на втором. Такой год ответственный: многое в нём зависит от ваших решений."],
    ПЕРЕКРЁСТ_Б: ["2027 ваш год", "Год выбора", "У вас семёрка стоит на втором месте, а у 2027 года на четвёртом. Такой год ответственный: многое в нём зависит от ваших решений."],
    НЕЙТРАЛЬНЫЙ: ["2027 свободный год", "Полная свобода действий", "Цифры 2027 года с вашими не совпали, поэтому год вас не подталкивает и итогов не подводит. Всё зависит от того, куда вы направите силы."]
  };

  var YEAR = "11.2.7.7";
  var SPHERES = ["Работа и деньги", "Отношения и семья", "Для себя"];
  var MULTI = "У вас совпало несколько чисел, ниже главное";
  var HOW = "Год считаем так же, как дату рождения. Первое число: сумма цифр 2027, это 11. Второе: 1+1 = 2. Третье: 11 минус удвоенная первая цифра года (2×2), получается 7. Четвёртое повторяет 7. Из вашей даты получаются свои четыре числа. Важны второе и четвёртое: второе показывает, к чему человек идёт, четвёртое показывает, на что он опирается. Мы смотрим, стоит ли у вас та же цифра, что у года, на том же месте или на другом.";
  var MORE_T = "Калькулятор показал, каким будет для вас 2027 год. А как прожить его так, чтобы сбылось задуманное в новогоднюю ночь, в любви, в работе и в деньгах, зависит от того, как вы используете свои сильные стороны.";
  var MORE_P = "23 декабря в 19:00 на прямом эфире «Прогноз на 2027 год» разберём, какие возможности открывает наступающий год для отношений, дела и дохода и что из этого подходит именно вам по дате рождения. Вы уже записаны на эфир.";

  var CROSS_COMMON = "Простыми словами: 2027 год открывает вам дверь для перемен. Ничего не решено заранее. Если захотите сменить работу, начать своё дело или по-новому выстроить отношения, у вас будет для этого возможность. Получится, если действовать по плану и учитывать близких. Если думать только о своей выгоде, год может пройти впустую.";
  var CROSS_STEPS = [
    "Перемену в работе, о которой думаете дольше года, начните с разговора в январе: с руководителем о новой роли или с теми, кто мог бы стать вашими клиентами.",
    "Назовите близкому человеку одну вещь, которую вы хотите поменять в отношениях. Спокойно и в начале года.",
    "Решите в январе, какое одно новое дело входит в ваш 2027 год, и сделайте первый шаг до конца месяца."
  ];

  var OUT = {
    ЦЕЛИ: {
      title: "2027 для вас год итогов",
      paras: ["Ваша дата рождения и 2027 год совпали по цифре 2.", "Простыми словами: в 2027 году вы увидите результат того, что делали последние годы. Что вы строили с душой и во что вкладывали силы, начнёт отдавать. А если где-то пойдут сбои, это подсказка: в этом деле вы шли не туда, и его стоит пересмотреть."],
      steps: [
        "Спросите себя: «Если бы можно было уйти без потерь, захотелось бы мне здесь работать дальше?» Если ответ «нет», подумайте, что в работе можно поменять уже сейчас, пока год не напомнил об этом сам.",
        "Вспомните, куда в отношениях уходили ваши силы в 2026 году и что вы получили в ответ. Если чего-то не хватает, скажите об этом близкому в начале года, спокойно и одной фразой.",
        "Возьмите дело, которое вы откладывали «на потом» больше года. Решите в январе: делаете или отпускаете."
      ]
    },
    ОСНОВА: {
      title: "2027 для вас год удачи в своём деле",
      paras: ["Ваша дата рождения и 2027 год совпали по цифре 7, а семёрка отвечает за везение.", "Простыми словами: в 2027 году удача будет на вашей стороне, если вы заняты тем, что вам по-настоящему интересно. Если же вы тянете нелюбимую работу или дело «потому что надо», неудачи пойдут одна за другой. Это знак, что занятие пора менять."],
      steps: [
        "Вспомните задачу на работе, от которой вы не устаёте и время за ней пролетает. Возьмите в январе больше таких задач, а скучные, где можно, передайте другим.",
        "Вспомните дело, которое вам по-настоящему интересно, и расскажите о нём близким. Пусть в 2027 году у него будет своё время в семейном расписании.",
        "Вспомните занятие, от которого вам не хочется отрываться. Поставьте его в календарь на ближайшую неделю. Если вы давно его забросили, вернитесь к нему в январе."
      ]
    },
    ПЕРЕКРЁСТ_А: {
      title: "2027 для вас год перемен",
      paras: ["Цифра 2 есть и в вашей дате рождения, и в 2027 году, только стоит на другом месте.", CROSS_COMMON],
      steps: CROSS_STEPS
    },
    ПЕРЕКРЁСТ_Б: {
      title: "2027 для вас год перемен",
      paras: ["Цифра 7 есть и в вашей дате рождения, и в 2027 году, только стоит на другом месте.", CROSS_COMMON],
      steps: CROSS_STEPS
    },
    НЕЙТРАЛЬНЫЙ: {
      title: "2027 для вас свободный год",
      paras: ["Цифры вашей даты рождения и 2027 года не совпали.", "Простыми словами: 2027 год не будет вас ни проверять, ни подталкивать. Он не подведёт итог прошлым годам и не заставит ничего менять. Каким он получится, зависит только от вас: что начнёте сами, то и будет расти, в своём темпе и без давления со стороны. Это хорошее время для того, что давно откладывали. Только само ничего не случится, если не начать."],
      steps: [
        "Выберите одну денежную цель на год, например подработку или пересмотр цены, и назначьте дату первого шага в январе.",
        "Выберите одну семейную традицию, которой вам не хватало, и начните её в январе.",
        "Начните в январе то, что давно хотели попробовать для себя. Темп выбираете вы."
      ]
    }
  };

  /* Исход сверху вниз: первое сработавшее условие. n2 и n4 это второе и четвёртое число даты. */
  function outcome(n2, n4) {
    var hits = [n2 === 2, n4 === 7, n4 === 2, n2 === 7];
    var names = ["ЦЕЛИ", "ОСНОВА", "ПЕРЕКРЁСТ_А", "ПЕРЕКРЁСТ_Б"];
    var count = hits.filter(Boolean).length;
    var i = hits.indexOf(true);
    return { key: i >= 0 ? names[i] : "НЕЙТРАЛЬНЫЙ", multi: count > 1 };
  }

  var form = document.getElementById("god-form");
  var check = PM.dateField(document.getElementById("date-a"));
  var res = document.getElementById("god-result");
  var stepsBox = document.getElementById("god-steps");
  var dateInput = document.getElementById("date-a");
  var gate = document.getElementById("god-gate");
  var full = document.getElementById("god-full");
  var frameBox = document.getElementById("god-form-box");
  var spare = document.getElementById("god-spare");
  var frame = null;
  var opened = false;
  // The broadcast has begun: no form, no invitation.
  function over() { return Date.now() >= new Date(EFIR.start).getTime(); }

  // Storage can be closed in an in-app browser: the page still works, only the date is typed again.
  function save(key, value) { try { window.localStorage.setItem(key, value); } catch (e) { /* closed */ } }
  function load(key) { try { return window.localStorage.getItem(key) || ""; } catch (e) { return ""; } }

  // The registration address: our labels, then the campaign rules of app.js applied to the same link.
  function regLink() {
    var a = document.createElement("a");
    a.href = EFIR_URL;
    if (window.KB_UTM) window.KB_UTM(a);
    return a.href;
  }

  function showForm() {
    if (frame) return;
    spare.href = regLink();
    frame = document.createElement("iframe");
    frame.title = GATE_T;
    frame.src = GC_HOST + "/pl/lite/widget/widget" + new URL(spare.href).search + "&id=" + GC_WIDGET_ID +
      "&ref=" + encodeURIComponent(document.referrer) + "&loc=" + encodeURIComponent(window.location.href);
    frameBox.appendChild(frame);
    // No form in 8 seconds: show the plain link to the registration page.
    window.setTimeout(function () { if (!frame.offsetHeight) spare.hidden = false; }, 8000);
  }
  window.addEventListener("message", function (e) {
    if (!frame || e.source !== frame.contentWindow || !e.data) return;
    var h = Number(e.data.height);
    if (h > 0 && h < 5000) { frame.style.height = h + "px"; spare.hidden = true; }
  });

  function openFull() {
    gate.hidden = true;
    document.getElementById("god-more-p").hidden = over();
    full.hidden = false;
  }

  document.getElementById("god-gate-t").textContent = GATE_T;
  document.getElementById("god-gate-p").textContent = GATE_P;
  document.getElementById("god-how").textContent = HOW;
  document.getElementById("god-more-t").textContent = MORE_T;
  document.getElementById("god-more-p").textContent = MORE_P;

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var p = check();
    if (!p) { res.hidden = true; return; }
    var d = PM.matrix(p.d, p.m, p.y).dops;
    var o = outcome(d[1], d[3]);
    var data = OUT[o.key];
    var free = FREE[o.key];
    save(KEY_DATE, dateInput.value);

    document.getElementById("god-nums").textContent = "Ваши четыре числа: " + d.join(".") + " · Числа 2027 года: " + YEAR;
    var multi = document.getElementById("god-multi");
    multi.textContent = MULTI;
    multi.hidden = !o.multi;
    document.getElementById("god-free-k").textContent = free[0];
    document.getElementById("god-free-t").textContent = free[1];
    document.getElementById("god-free-p").textContent = free[2];
    document.getElementById("god-title").textContent = data.title;
    var text = document.getElementById("god-text");
    text.innerHTML = "";
    data.paras.forEach(function (t) { text.appendChild(PM.el("p", null, t)); });

    stepsBox.innerHTML = "";
    SPHERES.forEach(function (name, idx) {
      var p = PM.el("p", null, "");
      p.appendChild(PM.el("b", null, name + ". "));
      p.appendChild(document.createTextNode(data.steps[idx]));
      stepsBox.appendChild(p);
    });

    res.hidden = false;
    if (opened || over()) openFull(); else { gate.hidden = false; full.hidden = true; showForm(); }
    (opened && ev.reopen ? full : res).scrollIntoView({ behavior: "smooth", block: "start" });
  });

  // A page left open through the start of the broadcast: the form gives way to the full reading.
  window.setInterval(function () { if (!gate.hidden && over()) openFull(); }, 30000);

  // Back from the form (?reg=ok) or a repeat visit after it: the reading is open, the date is restored.
  opened = new URLSearchParams(window.location.search).get("reg") === "ok" || load(KEY_OPEN) === "1";
  if (opened) {
    save(KEY_OPEN, "1");
    if (load(KEY_DATE)) {
      dateInput.value = load(KEY_DATE);
      var again = new Event("submit", { cancelable: true });
      again.reopen = true;
      form.dispatchEvent(again);
    }
  }
})();
