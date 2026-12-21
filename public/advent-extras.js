"use strict";
(() => {
  const el = (tag, cls = "", text) => {
    const node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  };

  function makeDetails(title, cls = "") {
    const d = el("details", cls);
    d.append(el("summary", "", title));
    return d;
  }

  const rodionTopics = [
    ["Выгорание и восстановление", [
      ["Можно ли оценивать себя по числу уроков?", "У одинаковой нагрузки бывает разная цена. Посмотрите, остаются ли силы после занятий и получается ли восстанавливаться. Подумайте, что для вас значит хорошо провести урок и при каком темпе получается сохранять внимание к ученику."]
    ]],
    ["Отношение к себе", [
      ["Почему проще поддержать другого, чем себя?", "Фраза «не драматизируй» могла когда-то помогать собраться. Попробуйте заметить, в какой момент она появляется, что помогает выдержать и какие чувства из-за неё остаются без внимания."],
      ["Почему радость от результата быстро проходит?", "Когда среда постоянно подталкивает к следующей цели, остановиться бывает трудно. Дайте себе время заметить, что получилось, и, если хочется, поделиться этим с кем-то."],
      ["Как ослабить требование делать всё идеально?", "Понаблюдайте, как вы разговариваете с собой, когда устали или ошиблись. Попробуйте сделать небольшое дело достаточно хорошо и заметить свою реакцию. Даже с перфекционизмом можно разбираться постепенно."]
    ]],
    ["Границы на занятиях", [
      ["Как сопереживать ученику и сохранять силы?", "Обратите внимание, в какой момент переживание ученика становится тяжело уже вам. Можно оставаться внимательным к другому человеку и при этом замечать собственные чувства и границы."],
      ["Что сказать, если ученик поделился тяжёлой новостью?", "Можно выразить сочувствие простыми словами и спросить, готов ли ученик продолжать занятие. Иногда такого внимания достаточно."],
      ["Как попросить ученика обращаться на «вы»?", "Спокойно скажите, как вам комфортно общаться. Форму обращения можно обсудить так же, как другие договоренности на занятии."],
      ["Как напомнить об оплате, если неловко?", "Опирайтесь на то, о чём уже договорились. Неловкость может оставаться, даже когда вы спокойно и ясно напоминаете о договоренности."]
    ]],
    ["Деньги и самоценность", [
      ["Почему доход влияет на отношение к себе?", "Деньги могут быть связаны с ощущением устойчивости, свободы или признания. Стоит заметить, что именно меняется для вас, когда доход снижается."],
      ["Что делать, когда завидуешь чужому отдыху?", "Спросите себя, чему именно вы завидуете. Возможно, за этим чувством стоит желание больше отдыхать, свободнее распоряжаться временем или чувствовать себя спокойнее."],
      ["Что стоит за неудобством от чаевых?", "В реакции могут быть вопросы о достоинстве профессии и отношениях с учениками. Полезно разделить свои чувства и вопросы к самому формату, а последние обсудить с теми, кто его развивает."]
    ]],
    ["Профессиональная уверенность", [
      ["Что, если на уроке не удалось сразу вспомнить слово?", "Попробуйте отделить конкретную заминку от оценки всего своего опыта. Слово может быть «на кончике языка» и у опытного преподавателя. Заметьте, какое чувство возникает в этот момент и чего вы от себя ждете."]
    ]],
    ["Сотрудничество и опора", [
      ["Что делать, если кажется, что ваш вклад не замечают?", "Отметьте, в каких ситуациях возникает это ощущение. Возможно, вам не хватает диалога, признания вклада или уважения к вашим ограничениям. Даже если менять формат сотрудничества сейчас сложно, можно искать поддержку и обсуждать конкретные ситуации."]
    ]],
    ["Отношения с близкими", [
      ["Где граница между помощью и ответственностью?", "Подумайте, какую поддержку вы готовы дать и какие решения остаются за другим взрослым человеком. Можно выслушать близкого и при этом обозначить, чем вы сейчас можете помочь."],
      ["Как пережить обиду и решить, стоит ли продолжать разговор?", "Дайте себе время понять, что именно задело. Если общение важно для обоих, можно сказать о своих чувствах и посмотреть, готов ли другой человек вас услышать."],
      ["Почему иногда проще промолчать?", "Пауза может помочь собраться. Попробуйте заметить, что вы хотели сказать, какой реакции ждёте и что происходит с переживанием, если разговор так и не состоялся."]
    ]]
  ];

  const yearReview = [
    ["1. Подготовьтесь к обсуждению итогов года с учеником", [
      ["p", "Подводите итоги за тот период, в течение которого вы занимались с учеником."],
      ["p", "Если вы занимаетесь вместе весь год, посмотрите историю занятий за год."],
      ["p", "Если ученик присоединился к вам недавно, подведите итоги обучения за этот период:"],
      ["list", [
        "посмотрите, какие курсы, модули и темы вы прошли;",
        "вспомните, с какими целями, знаниями, навыками и трудностями ученик начинал занятия или учебный год;",
        "подберите примеры, которые помогут показать его прогресс: выполненные задания, проекты, скриншоты с результатами тестирования и домашней работы."
      ]]
    ]],
    ["2. Подведите итоги обучения", [
      ["p", "Помогите ученику увидеть, чего он достиг за время занятий. Покажите прогресс по четырём направлениям:"],
      ["directions", [
        "Знания. Что нового ученик узнал? Какие темы, правила и понятия освоил?",
        "Навыки. Что ученик теперь умеет делать? Что у него стало получаться лучше?",
        "Самостоятельность. Что раньше ученик делал с вашей помощью, а теперь может делать сам?",
        "Применение. Как ученик может использовать полученные знания и навыки на практике или в реальной жизни?"
      ]],
      ["examples", ["Примеры для разных предметов", [
        ["Английский язык", ["1) знания: знает Present Simple и Present Continuous;", "2) навыки: умеет рассказывать о привычках и описывать происходящее сейчас;", "3) самостоятельность: может поддерживать диалог без опоры на образец;", "4) применение: может рассказать о себе при знакомстве с иностранцем."]],
        ["Физика", ["1) знания: знает закон Ома;", "2) навыки: умеет рассчитывать силу тока, напряжение и сопротивление;", "3) самостоятельность: самостоятельно выбирает формулу для решения задачи;", "4) применение: может рассчитать энергопотребление бытового прибора, используя изученные формулы мощности и энергии."]],
        ["Итальянский язык", ["1) знания: знает правила употребления Passato Prossimo, понимает, когда использовать essere и avere;", "2) навыки: умеет рассказывать о прошедших событиях и путешествиях;", "3) самостоятельность: может рассказать о выходных без опоры на образец;", "4) применение: может поделиться впечатлениями о поездке в разговоре с итальянцем."]],
        ["Компьютерный курс Python", ["1) знания: знает типы данных, принципы работы условных операторов и циклов;", "2) навыки: умеет писать программы с условиями и циклами, тестировать код;", "3) самостоятельность: может самостоятельно продумать алгоритм без готового шаблона;", "4) применение: может создать программу для подсчёта расходов или текстовую игру."]],
        ["Математика, 8 класс", ["1) знания: знает свойства квадратных корней, формулу дискриминанта и теорему Виета;", "2) навыки: умеет упрощать выражения и решать квадратные уравнения разными способами;", "3) самостоятельность: сам выбирает способ решения, проверяет ответ и исправляет ошибки;", "4) применение: может решить практическую задачу через квадратное уравнение."]]
      ]]]
    ]],
    ["3. Вспомните яркие моменты года", [
      ["p", "Предложите ученику подвести итоги в игровом формате. Например, устройте вместе «Премию года»:"],
      ["lines", [
        "— Главное достижение года.",
        "— Самая сложная тема года.",
        "— Любимое задание года.",
        "— Слово или термин года.",
        "— Главное открытие года.",
        "— Самый смешной момент года.",
        "— Самый интересный урок.",
        "— Момент, которым я горжусь.",
        "— Приятная неожиданность года."
      ]],
      ["p", "Предложите ученику выбрать картинку, которая лучше всего отражает его ощущение от обучения в этом году."]
    ]],
    ["4. Обсудите цели на следующий год", [
      ["p", "Предложите ученику сформулировать учебные цели и обещания самому себе на следующий год. Обсудите вместе:"],
      ["lines", [
        "— Чему ты хочешь научиться в следующем году?",
        "— Что ты хотел бы улучшить?",
        "— Какие новые темы тебе было бы интересно изучить?",
        "— Какие полезные учебные привычки ты хотел бы сформировать?",
        "— Что мы можем делать на уроках, чтобы помочь тебе достичь этих целей?"
      ]],
      ["p", "Помогите ученику выбрать одну-две конкретные и реалистичные цели и обсудите, как вы вместе будете к ним двигаться."]
    ]],
    ["5. Создайте капсулу времени", [
      ["p", "Предложите ученику написать небольшое послание себе в будущее, которое вы откроете в конце следующего года."],
      ["letter", [
        "Письмо себе в 2027 год",
        "— Сегодня я горжусь тем, что…",
        "— Через год я хочу уметь…",
        "— В следующем году я обещаю себе…",
        "— Я хочу пожелать себе…",
        "Открыть в декабре 2027 года."
      ]],
      ["p", "Вы тоже можете добавить в капсулу персональное пожелание ученику. Сохраните послание на доске или в чате и завершите год на тёплой ноте."]
    ]]
  ];

  const lessonDigest = [
    ["Компьютерные курсы", [
      ["heading", "«Снежный код»: новогодний творческий челлендж"],
      ["p", "10 декабря в SkyHub стартует челлендж «Снежный код: новогодняя мастерская». Ученики смогут создавать цифровые проекты на новогоднюю тематику, публиковать их в SkyHub и побороться за призы."],
      ["deadline", "Приём проектов — до 10 января 2027 года включительно."],
      ["p", "Для подготовки к челленджу создан специальный урок по направлениям: Scratch, Minecraft, Roblox, веб-разработка, Python, «Блоксели» и Unity. Участвовать могут ученики любых направлений."],
      ["path", "Компьютерные курсы → Фундамент для будущего → Снежный код 2026 → Новогодний челлендж «Снежный код»."],
      ["link", ["Подробнее о SkyHub и публикации проектов", "https://helpcenter.skyeng.ru/article/2504"]],
      ["heading", "Новогодний квиз «Дед Мороз и нейросетевой переполох»"],
      ["p", "С 11 декабря будет доступен квиз, в котором ученикам предстоит устранить последствия сбоя нейросети в мастерской Деда Мороза."],
      ["list", [["Продолжительность — 10–15 минут."], ["Возрастные группы — 6–8, 9–12 и 13+ лет."], ["Подходит для преподавателей всех направлений."]]],
      ["path", "Компьютерные курсы → Фундамент для будущего → Новогодний квиз: Дед Мороз и нейросетевой переполох."]
    ]],
    ["Русский язык и математика", [
      ["p", "В каталогах появился раздел «Тематическое» с дополнительными материалами:"],
      ["list", [["новогодние загадки и задания на внимательность;"], ["праздничные рефлексии для начальной школы и подростков;"], ["подарки для учеников 1–5 классов — 3D-распечатки."]]],
      ["p", "В течение декабря добавятся задания на внимательность, детские комиксы, пазлы и новые подарки."],
      ["path", "Русский язык / Математика → Тематическое."]
    ]],
    ["Английский язык", [
      ["p", "Подготовили 8 новых уроков для уровней Elementary — Upper-Intermediate: разговорная практика, необычные истории и творческие задания."],
      ["heading", "Новогодние уроки"],
      ["list", [
        ["Elementary — The Party Went Wrong!", "Спасаем вечеринку, практикуем Past Simple и учимся решать проблемы."],
        ["Pre-Intermediate — The Best Party I Almost Missed.", "Обсуждаем личный опыт и придумываем альтернативный финал истории."],
        ["Intermediate — Plot Twist: This Year Might Be Amazing!", "Делимся историями о приятных сюрпризах и придумываем позитивные сценарии."],
        ["Upper-Intermediate — What If Your Best Year Is the One You Never Planned?", "Обсуждаем спонтанность, планы и неожиданные возможности."]
      ]],
      ["heading", "Рождественские уроки"],
      ["list", [
        ["Elementary — Where Is Santa?", "Ищем Санту, практикуем описание людей и мест."],
        ["Pre-Intermediate — Santa Needs a Day Off!", "Придумываем отдых для Санты и обсуждаем любимые способы отдыха."],
        ["Intermediate — Christmas at Grandma's: Cozy or Crazy?", "Обсуждаем семейные традиции и неловкие праздничные ситуации."],
        ["Upper-Intermediate — The Christmas We See Online vs. The One We Actually Have.", "Сравниваем ожидания с реальностью и создаём антирекламу идеального праздника."]
      ]],
      ["path", "Holidays → нужный уровень."]
    ]],
    ["Испанский язык", [
      ["p", "Для уровней A1–B2 доступны уроки о новогодних и рождественских традициях:"],
      ["list", [["Navidad y Nochevieja;"], ["Nochebuena y Navidad;"], ["Lotería de Navidad."]]],
      ["p", "Для разминок подготовили адвент-календарь La caja mágica de Navidad y Año Nuevo."],
      ["path", "разделы «Праздники» и «Разминки» → нужный уровень."]
    ]],
    ["Французский язык", [
      ["p", "Для уровней A1–B2 доступны уроки о праздничных традициях Франции, России и других стран:"],
      ["list", [["Noël en France;"], ["Traditions de Noël;"], ["Nouvel An 2026;"], ["Noël et Nouvel An en France et en Russie."]]],
      ["p", "Для уровней A1–A2 и B1–B2 подготовили подборки разминок Recueil d’échauffements pour le Nouvel An."],
      ["path", "Fêtes → нужный уровень."]
    ]],
    ["Немецкий язык", [
      ["p", "Для уровней A1–B2 подготовили новые уроки о Рождестве, Сочельнике и новогодней ночи:"],
      ["list", [["Weihnachten;"], ["Silvester;"], ["Heiligabend und Weihnachten;"], ["Silvesternacht."]]],
      ["p", "Для разминок доступны адвент-календари Adventskalender: Aufwärmbox, а в каталоге есть уроки о подготовке, подарках и психологии праздника."],
      ["path", "раздел «Праздники» → нужный уровень."]
    ]],
    ["Итальянский язык", [
      ["p", "Для уровней A1–B2 доступны праздничные уроки:"],
      ["list", [["Capodanno;"], ["Capodanno e Natale;"], ["Capodanno e Natale in Italia."]]],
      ["p", "Для разминок — подборки Capodanno Warm-Up Box и Raccolta di attività di riscaldamento di Capodanno."],
      ["path", "разделы «Праздники» и «Разминки» → нужный уровень."]
    ]],
    ["Японский язык", [
      ["p", "Праздничные материалы доступны для уровней:"],
      ["list", [["Beginner и A1 (N5) — уроки о Рождестве и Новом годе;"], ["A2 (N4), B1 (N3) и B2 (N2) — о японских новогодних традициях и песнях."]]],
      ["p", "Для A2 (N4) и B1 (N3) доступны адвент-подборки New Year Advent box."],
      ["path", "Holidays → нужный уровень."]
    ]],
    ["Китайский язык", [
      ["p", "Для уровней Beginner, Elementary и Intermediate подготовили праздничные уроки 新年快乐！ («С Новым годом!») — от HSK 1–2 до HSK 5–6."],
      ["p", "На всех трёх уровнях доступен адвент-календарь 中文新年倒计时日历 с тематическими заданиями."],
      ["path", "节日 («Праздники») → нужный уровень."]
    ]],
    ["Португальский, турецкий и греческий языки", [
      ["p", "Можно использовать праздничные уроки и карточки для разминок, подготовленные в прошлом году."]
    ]]
  ];
  const lessonDigestClosing = [
    "Выбирайте материалы с учётом возраста, уровня и интересов учеников — для тематических уроков или отдельных этапов занятия.",
    "Интересных вам уроков! 🎄"
  ];

  const wishGroups = [
    ["Серьёзные и материальные цели", 30],
    ["Только про меня", 30],
    ["Впечатления", 30],
    ["На удачу", 10]
  ];

  const wishInstructions = `
    <div class="wish-meta"><span>~2 часа</span><span>тетрадь и ручка</span><span>можно с друзьями</span></div>
    <h3>Главное правило — КИДЗО</h3>
    <p>Каждое желание формулируем по SMART, только по-русски:</p>
    <div class="wish-smart"><span><b>К</b>онкретное</span><span><b>И</b>змеримое</span><span><b>Д</b>остижимое</span><span><b>З</b>начимое</span><span><b>О</b>граниченное во времени</span></div>
    <p>Не «больше путешествовать», а «съездить на море в сентябре на 10 дней». Не «читать», а «прочитать 12 книг к декабрю».</p>
    <h3>Как выполнять</h3>
    <p>Возьмите тетрадь на 4 страницы. Сначала на каждой напишите заголовок и пронумеруйте строки — только цифры:</p>
    <div class="wish-groups">
      <div><strong>30</strong><span>серьёзные и материальные цели</span></div>
      <div><strong>30</strong><span>только про вас: привычки и обучение</span></div>
      <div><strong>30</strong><span>впечатления</span></div>
      <div><strong>10</strong><span>на удачу — самые смелые и безумные</span></div>
    </div>
    <ol>
      <li>Начните с первой страницы. Первые 8–10 пойдут легко, дальше придётся подумать.</li>
      <li>Мозг «заскрипел» — переходите на следующую страницу. Так по кругу, пока все четыре не заполнятся.</li>
      <li>Последняя страница — «на удачу»: хоть полёт на Марс. Ограничений нет.</li>
      <li>Закройте тетрадь и уберите на полку.</li>
      <li>Через месяц откройте: часть желаний уже сбудется — вычеркните их и впишите новые.</li>
    </ol>
    <blockquote>Так у вас всегда будет нескончаемый вишлист и ориентир, чего вы на самом деле хотите.</blockquote>
    <div class="wish-tip"><b>Совет.</b> Соберите друзей, сделайте бутерброды и чай — вместе пишется веселее, а чужие идеи подсказывают свои.</div>
  `;

  const CHECKS_KEY = "mdd-advent-2026-review-checks";
  const checks = new Set();
  try {
    for (const s of JSON.parse(localStorage.getItem(CHECKS_KEY) || "[]")) {
      if (Number.isInteger(s) && s >= 1 && s <= 5) checks.add(s);
    }
  } catch {}

  window.MinistryExtras = {
    renderRodion() {
      const panel = el("section", "rodion-panel");
      panel.append(
        el("h3", "", "Вопросы преподавателей"),
        el("p", "rodion-credit", "Родион Жуков — корпоративный психолог и руководитель психологической службы Skyeng.")
      );
      for (const [heading, questions] of rodionTopics) {
        const topic = el("details", "rodion-topic");
        topic.append(el("summary", "", heading));
        for (const [q, a] of questions) {
          const pair = el("div", "rodion-pair");
          pair.append(el("h4", "", q), el("p", "", a));
          topic.append(pair);
        }
        panel.append(topic);
      }
      const warmup = el("details", "rodion-topic");
      warmup.append(
        el("summary", "", "Зимняя разминка для урока"),
        el("p", "", "Попросите ученика описать зимний предмет тремя подсказками, а сами попробуйте его угадать. Потом поменяйтесь ролями.")
      );
      panel.append(warmup);
      return panel;
    },

    renderYearReview() {
      const list = el("div", "year-review");
      yearReview.forEach((step, idx) => {
        const num = idx + 1;
        const block = el("section", "review-step");
        const check = el("input");
        check.type = "checkbox";
        check.checked = checks.has(num);
        check.setAttribute("aria-label", "Отметить шаг " + num);
        check.addEventListener("change", () => {
          if (check.checked) checks.add(num);
          else checks.delete(num);
          try { localStorage.setItem(CHECKS_KEY, JSON.stringify([...checks])); } catch {}
        });
        const details = makeDetails(step[0], "review-details");
        const content = el("div", "review-content");
        for (const [type, val] of step[1]) {
          if (type === "p") content.append(el("p", "", val));
          else if (type === "list") {
            const ul = el("ul", "review-list");
            for (const item of val) ul.append(el("li", "", item));
            content.append(ul);
          } else if (type === "lines" || type === "directions") {
            const box = el("div", "review-" + type);
            for (const line of val) box.append(el("p", "", line));
            content.append(box);
          } else if (type === "examples") {
            const ex = makeDetails(val[0], "review-examples");
            for (const [subj, pts] of val[1]) {
              const item = makeDetails(subj);
              for (const pt of pts) item.append(el("p", "", pt));
              ex.append(item);
            }
            content.append(ex);
          } else if (type === "letter") {
            const letter = el("div", "review-letter");
            letter.append(el("h3", "", val[0]));
            for (const line of val.slice(1)) letter.append(el("p", "", line));
            content.append(letter);
          }
        }
        details.append(content);
        block.append(check, details);
        list.append(block);
      });
      return list;
    },

    renderLessonDigest() {
      const panel = el("div", "lesson-digest");
      for (const [subject, blocks] of lessonDigest) {
        const details = makeDetails(subject);
        const body = el("div", "lesson-body");
        for (const [kind, value] of blocks) {
          if (kind === "list") {
            const ul = el("ul");
            for (const [title, desc] of value) {
              const li = el("li");
              if (desc) li.append(el("strong", "", title), document.createTextNode(" " + desc));
              else li.textContent = title;
              ul.append(li);
            }
            body.append(ul);
          } else if (kind === "link") {
            const a = el("a", "", value[0] + " ↗");
            a.href = value[1];
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            body.append(a);
          } else {
            const line = el(kind === "heading" ? "h3" : "p");
            if (kind === "path") {
              line.className = "lesson-path";
              line.append(el("strong", "", "Где найти:"), document.createTextNode(" " + value));
            } else if (kind === "deadline") {
              line.className = "lesson-deadline";
              line.append(el("strong", "", value));
            } else line.textContent = value;
            body.append(line);
          }
        }
        details.append(body);
        panel.append(details);
      }
      for (const line of lessonDigestClosing) panel.append(el("p", "", line));
      return panel;
    },

    renderWishPractice() {
      const panel = el("div", "wish-practice");
      panel.innerHTML = wishInstructions;
      const list = makeDetails("Открыть мой список 100 желаний", "wish-list");
      const storageKey = "mdd-advent-2026-wishes";
      let saved;
      try { saved = JSON.parse(localStorage.getItem(storageKey) || "[]"); } catch {}
      const values = Array.from({ length: 100 }, (_, i) => {
        const item = Array.isArray(saved) && saved[i];
        return { text: typeof item?.text === "string" ? item.text : "", done: item?.done === true };
      });
      const status = el("p", "note", "Список сохраняется в этом браузере.");
      status.setAttribute("role", "status");
      const update = () => {
        try { localStorage.setItem(storageKey, JSON.stringify(values)); }
        catch { status.textContent = "Браузер не даёт сохранить список. Скопируйте его перед уходом."; }
      };
      const exportText = el("textarea");
      exportText.setAttribute("aria-label", "Текст списка желаний");
      exportText.readOnly = true;
      exportText.hidden = true;

      const copyBtn = el("button", "button secondary", "Скопировать список");
      copyBtn.type = "button";
      copyBtn.addEventListener("click", async () => {
        let idx = 0;
        const sections = wishGroups.map(([title, count]) => {
          const lines = values.slice(idx, idx + count).map(({ text, done }, row) =>
            `${row + 1}. ${done ? "✓ " : ""}${text}`
          );
          idx += count;
          return [title, ...lines].join("\n");
        });
        const text = sections.join("\n\n");
        try {
          await navigator.clipboard.writeText(text);
          exportText.hidden = true;
          status.textContent = "Список скопирован!";
        } catch {
          exportText.value = text;
          exportText.hidden = false;
          exportText.focus();
          exportText.select();
          status.textContent = "Выделили текст ниже — скопируйте вручную.";
        }
      });

      list.append(status, copyBtn, exportText);
      let idx = 0;
      for (const [title, count] of wishGroups) {
        const group = makeDetails(title);
        for (let row = 1; row <= count; row++) {
          const rec = values[idx++];
          const item = el("div", "wish-item");
          const field = el("input");
          field.type = "text";
          field.autocomplete = "off";
          field.value = rec.text;
          field.placeholder = "Желание " + row;
          field.setAttribute("aria-label", `${title}, желание ${row}`);
          field.addEventListener("input", () => { rec.text = field.value; update(); });
          const done = el("input");
          done.type = "checkbox";
          done.checked = rec.done;
          done.setAttribute("aria-label", `${title}, желание ${row} сбылось`);
          done.addEventListener("change", () => { rec.done = done.checked; update(); });
          item.append(el("span", "", String(row)), field, done);
          group.append(item);
        }
        list.append(group);
      }
      panel.append(list);
      return panel;
    },

    renderRetrospective() {
      const retrospectiveGzip = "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";
      const wrap = el("div");
      const status = el("p", "note");
      status.setAttribute("role", "status");
      const btn = el("button", "button red", "✨ Открыть практики (7 способов)");
      btn.type = "button";
      btn.style.marginTop = "10px";
      btn.addEventListener("click", async () => {
        btn.disabled = true;
        btn.textContent = "Распаковываем…";
        try {
          const bytes = Uint8Array.from(atob(retrospectiveGzip), c => c.charCodeAt(0));
          const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
          const html = await new Response(stream).text();
          const frame = el("iframe", "retrospective-frame");
          frame.title = "Итоги года и планы на 2027";
          frame.setAttribute("allow", "clipboard-write");
          frame.srcdoc = html;
          wrap.replaceChildren(frame);
        } catch {
          status.textContent = "Не удалось открыть практики. Попробуйте в другом браузере.";
          btn.disabled = false;
          btn.textContent = "✨ Открыть практики (7 способов)";
        }
      });
     wrap.append(btn, status);
      return wrap;
    },

    renderMatinee(url) {
      const agenda = [
        ["🎁", "Розыгрыши призов", "Вдруг именно вам улыбнётся новогодняя удача!"],
        ["🎉", "Викторины", "Проверим, насколько хорошо мы знаем друг друга и помним, что происходило в этом году."],
        ["✨", "Итоги года", "Вспомним, что нам удалось, чем можно гордиться и за что хочется сказать друг другу спасибо."],
        ["🥳", "Праздничное настроение", "Будем общаться, смеяться и знакомиться поближе."]
      ];
      const panel = el("div", "matinee");
      const invitation = el("div", "matinee-invitation");
      const time = el("time", "matinee-time", "22 декабря в 12:00 по Москве");
      time.dateTime = "2026-12-22T12:00:00+03:00";
      const enter = el("a", "button matinee-enter", "Вход на утренник ↗");
      enter.href = url;
      enter.target = "_blank";
      enter.rel = "noopener noreferrer";
      invitation.append(time, el("p", "", "Новогодний утренник для преподавателей · 1 час 30 минут"), enter);
      panel.append(invitation, el("h3", "", "Что вас ждёт"));
      for (const [emoji, title, desc] of agenda) {
        const d = makeDetails(emoji + " " + title, "matinee-item");
        d.append(el("p", "", desc));
        panel.append(d);
      }
      panel.append(el("p", "matinee-note", "Будем рады увидеться и провести это время вместе. Если хочется, наряжайтесь к встрече и приходите с праздничным настроением! 🎄"));
      return panel;
    }
  };
})();
