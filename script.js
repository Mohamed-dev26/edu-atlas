document.addEventListener("DOMContentLoaded", function () {
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = [];
  navLinks.forEach(function (link) {
    var target = document.querySelector(link.getAttribute("href"));
    if (target) {
      sections.push({ id: link.getAttribute("href"), el: target, link: link });
    }
  });
  function onScroll() {
    var scrollPos = window.scrollY + 100;
    var current = null;
    sections.forEach(function (s) {
      var rect = s.el.getBoundingClientRect();
      var top = rect.top + window.scrollY;
      if (scrollPos >= top) {
        current = s;
      }
    });
    if (current) {
      navLinks.forEach(function (link) {
        link.classList.remove("active");
      });
      current.link.classList.add("active");
    }
  }
  window.addEventListener("scroll", onScroll);
  onScroll();
  function smoothScrollTo(targetId) {
    var target = document.querySelector(targetId);
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        smoothScrollTo(href);
      }
    });
  });
  var stepList = document.getElementById("lesson-steps-list");
  var exampleContainer = document.getElementById("lesson-example");
  var courseTabs = document.querySelectorAll(".course-tab");
  var videoLabel = document.getElementById("lesson-video-label");
  var videoTitle = document.getElementById("lesson-video-title");
  var videoIframe = document.getElementById("lesson-video-iframe");
  var goalTitle = document.getElementById("lesson-goal-title");
  var goalText = document.getElementById("lesson-goal-text");
  var prevBtn = document.getElementById("prev-step");
  var nextBtn = document.getElementById("next-step");
  var lessonProgressLabel = document.getElementById("lesson-course-progress");
  var quizList = document.getElementById("quiz-questions-list");
  var quizSubmit = document.getElementById("quiz-submit");
  var quizResult = document.getElementById("quiz-result");
  var quizTimerLabel = document.getElementById("quiz-timer");
  var quizPassed = false;
  var quizTimerId = null;
  var quizSeconds = 600;
  var currentIndex = 0;
  var currentCourseKey = "scratch";
  var lessonConfigs = {
    scratch: {
      videoLabel: "فيديو تمهيدي من دورة Scratch",
      videoTitle: "اجعل الشخصية تتحرك عند النقر على العلم الأخضر",
      videoSrc: "https://www.youtube.com/embed/4juyNYarlwQ",
      goalTitle: "هدف الدرس",
      goalText:
        "في هذا الدرس ستتعلم كيف تجعل شخصية اللعبة تتحرك عندما تضغط على العلم الأخضر باستخدام لبنات Scratch.",
      steps: [
        'اسحب لبنة "عند النقر على العلم الأخضر" إلى منطقة السكربت.',
        'أضف لبنة "تحرك ١٠ خطوات" تحتها مباشرة.',
        "اضغط على العلم الأخضر وشاهد الشخصية تتحرك."
      ],
      exampleHtml:
        '<div class="scratch-header">بيئة تفاعلية شبيهة بـ Scratch</div>' +
        '<div class="scratch-body">' +
        '<div class="scratch-column blocks-column">' +
        '<div class="scratch-block">عند النقر على العلم الأخضر</div>' +
        '<div class="scratch-block">تحرك ١٠ خطوات</div>' +
        '<div class="scratch-block muted">كرر ١٠ مرات</div>' +
        "</div>" +
        '<div class="scratch-column stage-column">' +
        '<div class="scratch-stage" id="scratch-stage">' +
        '<div class="sprite" id="scratch-sprite"></div>' +
        '<div class="flag">🏳️‍🌈</div>' +
        "</div>" +
        '<button class="btn secondary-btn full-width" id="scratch-run">تشغيل المشروع</button>' +
        "</div>" +
        "</div>"
    },
    python: {
      videoLabel: "مقتطف من دورة بايثون للمبتدئين",
      videoTitle: "اكتب أول برنامج لك بلغة بايثون",
      videoSrc: "https://www.youtube.com/embed/ij6qQQlGKtE",
      goalTitle: "هدف الدرس",
      goalText:
        "في هذا المثال ستتعلم كيف تطبع رسالة بسيطة للمستخدم، وتستقبل منه إدخالًا، ثم تعرض النتيجة.",
      steps: [
        "افتح محرر الكود واكتب السطر الذي يطبع رسالة ترحيب.",
        "أضف سطرًا يستقبل اسم المستخدم من لوحة المفاتيح.",
        "استخدم الاسم لطباعة رسالة شخصية للمستخدم."
      ],
      exampleHtml:
        '<div class="scratch-header">مثال كود بايثون</div>' +
        '<div class="code-block"><code>' +
        'name = input("ما اسمك؟ ")\\n' +
        'print("مرحبًا، " + name + "!")\\n' +
        'age = int(input("كم عمرك؟ "))\\n' +
        'print("بعد 5 سنوات سيكون عمرك", age + 5)' +
        "</code></div>"
    },
    web: {
      videoLabel: "مقتطف من دورة تطوير الويب",
      videoTitle: "إنشاء زر يغير لون الخلفية",
      videoSrc: "https://www.youtube.com/embed/VzAxCThj_5k",
      goalTitle: "هدف الدرس",
      goalText:
        "في هذا المثال ستتعلم كيف تربط زرًا في صفحة HTML بكود JavaScript بسيط يغير لون الخلفية.",
      steps: [
        "أنشئ صفحة HTML تحتوي على زر واحد داخل <body>.",
        "أضف ملف JavaScript أو وسم <script> في نهاية الصفحة.",
        "اكتب كودًا يلتقط حدث النقر على الزر ويغير لون الخلفية."
      ],
      exampleHtml:
        '<div class="scratch-header">مثال HTML/CSS/JS مبسط</div>' +
        '<div class="code-block"><code>' +
        '&lt;button id="magic-btn"&gt;غيّر لون الخلفية&lt;/button&gt;\\n\\n' +
        "&lt;script&gt;\\n" +
        "  const btn = document.getElementById('magic-btn');\\n" +
        "  btn.addEventListener('click', function () {\\n" +
        "    document.body.style.backgroundColor = '#020617';\\n" +
        "  });\\n" +
        "&lt;/script&gt;" +
        "</code></div>"
    },
    languages: {
      videoLabel: "مقتطف من قسم اللغات",
      videoTitle: "حوار بسيط للتعريف بالنفس",
      videoSrc: "https://www.youtube.com/embed/videoseries?list=PLp22-4PivYmIFAnru_L7fnMhSV5YffLTZ",
      goalTitle: "هدف الدرس",
      goalText:
        "استمع إلى حوار قصير للتعريف بالنفس، ثم كرّر الجمل وحاول صياغة جملة تعريفية خاصة بك.",
      steps: [
        "استمع للحوار كاملًا",
        "كرّر الجمل بصوت عالٍ",
        "اكتب جملة تعريفية بك مستخدمًا كلمات من الحوار"
      ],
      exampleHtml:
        '<div class="scratch-header">تمرين مفردات وجمل</div>' +
        '<div class="code-block"><code>' +
        "&lt;ul&gt;\\n" +
        "&lt;li&gt;مرحبا، اسمي أحمد&lt;/li&gt;\\n" +
        "&lt;li&gt;أنا من القاهرة&lt;/li&gt;\\n" +
        "&lt;li&gt;أحب تعلم اللغات&lt;/li&gt;\\n" +
        "&lt;/ul&gt;" +
        "</code></div>"
    },
    sciences: {
      videoLabel: "مقتطف من العلوم الدقيقة",
      videoTitle: "مقدمة في الجمع والطرح والفيزياء الأساسية",
      videoSrc: "https://www.youtube.com/embed/videoseries?list=PLAWgtgLrR_Zif_z5k_Y2gNNRtJyItfrjE",
      goalTitle: "هدف الدرس",
      goalText:
        "تعرف على مفاهيم أساسية في الرياضيات مثل الجمع والطرح، ثم فكرة القوانين الفيزيائية البسيطة.",
      steps: ["شاهد الفيديو", "طبّق مثال حسابي", "اختبر فهمك بسؤال بسيط"],
      exampleHtml:
        '<div class="scratch-header">تمرين رياضيات/فيزياء</div>' +
        '<div class="code-block"><code>' +
        "&lt;p&gt;5 + 7 = 12&lt;/p&gt;\\n" +
        "&lt;p&gt;قانون نيوتن الأول: الجسم الساكن يبقى ساكنًا&lt;/p&gt;" +
        "</code></div>"
    }
  };
  var courseNames = { scratch: "Scratch", python: "بايثون", web: "HTML/CSS/JS", languages: "اللغات", sciences: "علوم دقيقة" };
  function formatTime(total) {
    var m = Math.floor(total / 60);
    var s = total % 60;
    var mm = m < 10 ? "0" + m : String(m);
    var ss = s < 10 ? "0" + s : String(s);
    return mm + ":" + ss;
  }
  function stopQuizTimer() {
    if (quizTimerId) {
      clearInterval(quizTimerId);
      quizTimerId = null;
    }
  }
  function startQuizTimer() {
    stopQuizTimer();
    quizSeconds = 600;
    if (quizTimerLabel) {
      quizTimerLabel.textContent = formatTime(quizSeconds);
    }
    quizTimerId = setInterval(function () {
      quizSeconds -= 1;
      if (quizTimerLabel) {
        quizTimerLabel.textContent = formatTime(Math.max(0, quizSeconds));
      }
      if (quizSeconds <= 0) {
        stopQuizTimer();
        if (quizSubmit) {
          quizSubmit.disabled = true;
        }
        if (quizResult) {
          quizResult.textContent = "انتهى الوقت. أعد المحاولة بعد اختيار تمرين آخر أو إعادة التمرين.";
        }
      }
    }, 1000);
  }
  function buildQuizQuestions(courseKey, lessonIndex, config) {
    var techOptions = ["Scratch", "بايثون", "HTML/CSS/JS", "اللغات", "علوم دقيقة"];
    var correctTechIndex = techOptions.indexOf(courseNames[courseKey]);
    var goalShort = (config.goalText || "").length > 60 ? (config.goalText || "").slice(0, 57) + "..." : (config.goalText || "");
    var base = [];
    base.push({
      id: "tech",
      text: "أي تقنية يتعلق بها هذا التمرين؟",
      options: techOptions,
      correctIndex: correctTechIndex >= 0 ? correctTechIndex : 0
    });
    var videoBank = {
      scratch: [
        { id: "video_scratch_0", text: "ما اللبنة التي تبدأ التنفيذ عند العلم؟", options: ["عند النقر على العلم الأخضر", "عند الضغط على مفتاح المسافة", "عند بدء البرنامج"], correctIndex: 0 },
        { id: "video_scratch_1", text: "أي رمز يشير إلى بدء البرنامج؟", options: ["العلم الأخضر", "القلب الأحمر", "السهم الأزرق"], correctIndex: 0 }
      ],
      python: [
        { id: "video_python_0", text: "ما الدالة التي تطبع نصًا؟", options: ["print", "input", "len"], correctIndex: 0 },
        { id: "video_python_1", text: "ما الدالة التي تستقبل إدخالًا؟", options: ["input", "print", "range"], correctIndex: 0 }
      ],
      web: [
        { id: "video_web_0", text: "ما العنصر الذي يرتبط بحدث النقر؟", options: ["زر بآيدي magic-btn", "div رئيسي", "وسم head"], correctIndex: 0 },
        { id: "video_web_1", text: "أين يُكتب كود JavaScript في المثال؟", options: ["داخل وسم script", "داخل وسم style", "داخل head بدون script"], correctIndex: 0 }
      ],
      languages: [
        { id: "video_lang_0", text: "ما الجملة الصحيحة للتعريف بالنفس؟", options: ["مرحبا، اسمي ...", "أنا أنام الآن", "الطقس جميل"], correctIndex: 0 }
      ],
      sciences: [
        { id: "video_sci_0", text: "ما نتيجة 3 + 4؟", options: ["7", "6", "8"], correctIndex: 0 }
      ]
    };
    var videoQ = videoBank[courseKey] && videoBank[courseKey][0] ? videoBank[courseKey][0] : null;
    if (videoQ) {
      base.push(videoQ);
    } else {
      base.push({
        id: "video_fallback",
        text: "ما عنوان الفيديو لهذا التمرين؟",
        options: [config.videoTitle, "مقدمة عامة", "تجربة مختلفة"],
        correctIndex: 0
      });
    }
    var stepFirst = (config.steps && config.steps.length) ? config.steps[0] : "ابدأ بقراءة الهدف";
    var stepSecond = (config.steps && config.steps.length > 1) ? config.steps[1] : "اكتب الكود";
    var stepThird = (config.steps && config.steps.length > 2) ? config.steps[2] : "اختبر النتيجة";
    base.push({
      id: "step_first",
      text: "ما هي أول خطوة صحيحة في هذا التمرين؟",
      options: [stepFirst, stepSecond, stepThird],
      correctIndex: 0
    });
    if (config.quizMeta && config.quizMeta.type === "blocksCount") {
      var v = config.quizMeta.value;
      base.push({
        id: "meta_blocksCount_" + String(v),
        text: "كم عدد اللبنات الظاهرة في المثال؟",
        options: [String(v), String(v - 1), String(v + 1)],
        correctIndex: 0
      });
    } else if (config.quizMeta && config.quizMeta.type === "codeLength") {
      var lv = config.quizMeta.value;
      base.push({
        id: "meta_codeLength_" + String(lv),
        text: "أي طول تقريبي للكود في المثال؟",
        options: [String(lv), String(lv + 5), String(lv - 5)],
        correctIndex: 0
      });
    } else if (config.quizMeta && config.quizMeta.type === "tagCount") {
      var tv = config.quizMeta.value;
      base.push({
        id: "meta_tagCount_" + String(tv),
        text: "كم عدد الوسوم/العناصر في المثال؟",
        options: [String(tv), String(tv - 1), String(tv + 2)],
        correctIndex: 0
      });
    } else {
      base.push({
        id: "goal",
        text: "ما الهدف لهذا التمرين؟",
        options: [goalShort || "تعزيز الفهم", "لا هدف محدد", "الترفيه فقط"],
        correctIndex: 0
      });
    }
    return base;
  }
  function loadQuizSeen(courseKey) {
    var k = "rp_quiz_seen_" + courseKey;
    try {
      var v = window.localStorage.getItem(k);
      return v ? JSON.parse(v) : [];
    } catch (e) {
      return [];
    }
  }
  function saveQuizSeen(courseKey, ids) {
    var k = "rp_quiz_seen_" + courseKey;
    try {
      window.localStorage.setItem(k, JSON.stringify(ids));
    } catch (e) {}
  }
  function selectNonRepeatingQuestions(courseKey, base, count) {
    var seen = loadQuizSeen(courseKey);
    var picked = [];
    for (var i = 0; i < base.length && picked.length < count; i++) {
      var q = base[i];
      var qid = q.id || ("q" + i);
      if (seen.indexOf(qid) === -1) {
        picked.push(q);
        seen.push(qid);
      }
    }
    if (picked.length < count) {
      seen = [];
      for (var j = 0; j < base.length && picked.length < count; j++) {
        var qq = base[j];
        picked.push(qq);
        seen.push(qq.id || ("q" + j));
      }
    }
    saveQuizSeen(courseKey, seen);
    return picked.slice(0, count);
  }
  function renderQuiz(courseKey, lessonIndex, config) {
    quizPassed = false;
    if (quizResult) {
      quizResult.textContent = "";
    }
    if (!quizList) return;
    var base = buildQuizQuestions(courseKey, lessonIndex, config);
    var qs = selectNonRepeatingQuestions(courseKey, base, 3);
    quizList.innerHTML = "";
    qs.forEach(function (q, qi) {
      var li = document.createElement("li");
      var title = document.createElement("div");
      title.textContent = q.text;
      li.appendChild(title);
      q.options.forEach(function (opt, oi) {
        var label = document.createElement("label");
        var input = document.createElement("input");
        input.type = "radio";
        input.name = "q" + qi;
        input.value = String(oi);
        label.appendChild(input);
        var span = document.createElement("span");
        span.textContent = " " + opt;
        label.appendChild(span);
        li.appendChild(label);
      });
      quizList.appendChild(li);
    });
    if (quizSubmit) {
      quizSubmit.disabled = false;
    }
    startQuizTimer();
  }
  function computeCodeLength(s) {
    return (s || "").length;
  }
  function computeTagCount(s) {
    var c = 0;
    if (!s) return 0;
    for (var i = 0; i < s.length; i++) {
      if (s[i] === "<") c++;
    }
    return c;
  }
  function generateScratchTrack(base) {
    var topics = [
      "تحريك قطتين في نفس الوقت",
      "تدوير الشخصية 15 درجة",
      "القفز عند النقر",
      "تغيير الأزياء عند الحدث",
      "إضافة صوت عند الاصطدام",
      "تتبع النقاط",
      "التحكم بلوحة المفاتيح",
      "حركة عشوائية",
      "تغيير الحجم تدريجيًا",
      "إخفاء وإظهار الشخصية",
      "استخدام المتغيرات",
      "مؤقت اللعبة",
      "تكرار بشرط",
      "التصادم مع الحدود",
      "مستويات اللعبة",
      "سرعة متزايدة",
      "مزامنة الأصوات",
      "إعادة التعيين",
      "قائمة اختيارات",
      "نقاط الفوز",
      "الخسارة عند الخطأ",
      "التنقل بين المشاهد",
      "توليد نسخ",
      "ذكاء الخصم البسيط"
    ];
    var list = [];
    list.push({
      videoLabel: base.videoLabel,
      videoTitle: base.videoTitle,
      videoSrc: base.videoSrc,
      goalTitle: base.goalTitle,
      goalText: base.goalText,
      steps: base.steps,
      exampleHtml: base.exampleHtml,
      quizMeta: { type: "blocksCount", value: 3 }
    });
    for (var i = 0; i < topics.length; i++) {
      var blocks = 3 + ((i % 4) + 1);
      var blocksHtml = "";
      for (var b = 0; b < blocks; b++) {
        blocksHtml += '<div class="scratch-block' + (b % 3 === 2 ? " muted" : "") + '">لبنة ' + (b + 1) + "</div>";
      }
      var ex =
        '<div class="scratch-header">بيئة تمرين: ' +
        topics[i] +
        "</div><div class=\"scratch-body\"><div class=\"scratch-column blocks-column\">" +
        blocksHtml +
        "</div><div class=\"scratch-column stage-column\"><div class=\"scratch-stage\"><div class=\"sprite\"></div><div class=\"flag\">🏁</div></div><button class=\"btn secondary-btn full-width\">تشغيل المشروع</button></div></div>";
      list.push({
        videoLabel: base.videoLabel,
        videoTitle: "تمرين: " + topics[i],
        videoSrc: base.videoSrc,
        goalTitle: "هدف الدرس",
        goalText: "طبّق فكرة: " + topics[i] + " باستخدام اللبنات المناسبة",
        steps: ["اقرأ هدف التمرين", "رتّب اللبنات لتحقيق الهدف", "اختبر وراجع النتيجة"],
        exampleHtml: ex,
        quizMeta: { type: "blocksCount", value: blocks }
      });
    }
    return list;
  }
  function generatePythonTrack(base) {
    var list = [];
    var baseCode =
      'name = input("ما اسمك؟ ")\\n' +
      'print("مرحبًا، " + name + "!")\\n' +
      'age = int(input("كم عمرك؟ "))\\n' +
      'print("بعد 5 سنوات سيكون عمرك", age + 5)';
    list.push({
      videoLabel: base.videoLabel,
      videoTitle: base.videoTitle,
      videoSrc: base.videoSrc,
      goalTitle: base.goalTitle,
      goalText: base.goalText,
      steps: base.steps,
      exampleHtml: '<div class="scratch-header">مثال كود بايثون</div><div class="code-block"><code>' + baseCode + "</code></div>",
      codeSample: baseCode,
      quizMeta: { type: "codeLength", value: computeCodeLength(baseCode) }
    });
    for (var i = 2; i <= 25; i++) {
      var v = i * 3;
      var t = i % 5;
      var code = "";
      var title = "";
      var goal = "";
      if (t === 0) {
        title = "حساب طول نص";
        goal = "احسب طول النص وأعرض النتيجة";
        code = 's = "تمرين_' + i + '"\\nprint(len(s))';
      } else if (t === 1) {
        title = "جمع أرقام بمُدخلات";
        goal = "اجمع رقمين من المستخدم واعرض الناتج";
        code = "a = int(input())\\nb = int(input())\\nprint(a + b)";
      } else if (t === 2) {
        title = "التكرار وحساب مجموع";
        goal = "احسب مجموع الأعداد من 1 إلى " + v;
        code = "s = 0\\nfor x in range(1, " + (v + 1) + ")\\n    s += x\\nprint(s)";
        code = code.replace("\\n    ", "\\n    ");
      } else if (t === 3) {
        title = "شرط وطباعة نتيجة";
        goal = "اطبع إن كان الرقم زوجيًا أو فرديًا";
        code = "n = int(input())\\nprint('زوجي' if n % 2 == 0 else 'فردي')";
      } else {
        title = "تعريف دالة بسيطة";
        goal = "اكتب دالة تُرجع مربع العدد";
        code = "def sq(x):\\n    return x * x\\nprint(sq(" + v + "))";
      }
      var example = '<div class="scratch-header">كود بايثون</div><div class="code-block"><code>' + code + "</code></div>";
      list.push({
        videoLabel: base.videoLabel,
        videoTitle: "تمرين: " + title,
        videoSrc: base.videoSrc,
        goalTitle: "هدف الدرس",
        goalText: goal,
        steps: ["اقرأ الهدف", "اكتب الكود المطلوب", "نفّذ وتحقّق من النتيجة"],
        exampleHtml: example,
        codeSample: code,
        quizMeta: { type: "codeLength", value: computeCodeLength(code) }
      });
    }
    return list;
  }
  function generateWebTrack(base) {
    var list = [];
    var baseCode = `<button id="magic-btn">غيّر لون الخلفية</button>\n\n<script>\n  const btn = document.getElementById('magic-btn');\n  btn.addEventListener('click', function () {\n    document.body.style.backgroundColor = '#020617';\n  });\n</script>`;
    list.push({
      videoLabel: base.videoLabel,
      videoTitle: base.videoTitle,
      videoSrc: base.videoSrc,
      goalTitle: base.goalTitle,
      goalText: base.goalText,
      steps: base.steps,
      exampleHtml: '<div class="scratch-header">مثال HTML/CSS/JS مبسط</div><div class="code-block"><code>' + baseCode + "</code></div>",
      codeSample: baseCode,
      quizMeta: { type: "tagCount", value: computeTagCount(baseCode) }
    });
    for (var i = 2; i <= 25; i++) {
      var btns = (i % 3) + 1;
      var title = "أحداث على " + btns + " زر";
      var goal = "أنشئ " + btns + " زر وربط كل زر بحدث يغيّر نصًا مختلفًا";
      var html = "";
      for (var b = 1; b <= btns; b++) {
        html += '<button id="btn' + b + '">زر ' + b + "</button>\\n";
      }
      var js = "";
      for (var b2 = 1; b2 <= btns; b2++) {
        js += "document.getElementById('btn" + b2 + "').addEventListener('click', function(){ document.title = 'تم الضغط على " + b2 + "'; });\\n";
      }
      var code = html + "\\n<script>\\n" + js + "</script>";
      var example = '<div class="scratch-header">مثال واجهة تفاعلية</div><div class="code-block"><code>' + code + "</code></div>";
      list.push({
        videoLabel: base.videoLabel,
        videoTitle: "تمرين: " + title,
        videoSrc: base.videoSrc,
        goalTitle: "هدف الدرس",
        goalText: goal,
        steps: ["أضف العناصر", "اربط الأحداث", "اختبر النتيجة"],
        exampleHtml: example,
        codeSample: code,
        quizMeta: { type: "tagCount", value: computeTagCount(code) }
      });
    }
    return list;
  }
  function generateLanguagesTrack(base) {
    var topics = ["تحية", "تعريف", "الأرقام", "الألوان", "الأيام", "الوقت", "الأسرة", "الهوايات", "الطعام", "المكان", "الاتجاهات", "الأسئلة", "الجمل الاسمية", "الجمل الفعلية", "المفردات اليومية", "الضمائر", "الأفعال الأساسية", "الصفات", "المقارنات", "المحادثة القصيرة", "التكرار", "الاستماع", "القراءة", "الكتابة"];
    var list = [];
    list.push({
      videoLabel: base.videoLabel,
      videoTitle: base.videoTitle,
      videoSrc: base.videoSrc,
      goalTitle: base.goalTitle,
      goalText: base.goalText,
      steps: base.steps,
      exampleHtml: base.exampleHtml,
      quizMeta: { type: "tagCount", value: computeTagCount(base.exampleHtml) }
    });
    for (var i = 0; i < topics.length; i++) {
      var words = (i % 3) + 3;
      var html = "<ul>";
      for (var w = 1; w <= words; w++) {
        html += "<li>كلمة " + w + "</li>";
      }
      html += "</ul>";
      var example = '<div class="scratch-header">مفردات: ' + topics[i] + '</div><div class="code-block"><code>' + html + "</code></div>";
      list.push({
        videoLabel: base.videoLabel,
        videoTitle: "تمرين: " + topics[i],
        videoSrc: base.videoSrc,
        goalTitle: "هدف الدرس",
        goalText: "تعلّم مفردات عن: " + topics[i],
        steps: ["اقرأ الكلمات", "استخدمها في جملة", "كرّر بصوت عالٍ"],
        exampleHtml: example,
        quizMeta: { type: "tagCount", value: computeTagCount(html) }
      });
    }
    return list;
  }
  function generateSciencesTrack(base) {
    var topics = ["الجمع", "الطرح", "الضرب", "القسمة", "الكسور", "النسب", "المعادلات", "المتتاليات", "المثلثات", "الزوايا", "السرعة", "القوة", "قانون نيوتن الأول", "قانون نيوتن الثاني", "الطاقة", "الشغل", "الضغط", "الكثافة", "الموجات", "الكهرباء", "المغناطيسية", "الجاذبية", "الحركة الدائرية", "الحرارة"];
    var list = [];
    list.push({
      videoLabel: base.videoLabel,
      videoTitle: base.videoTitle,
      videoSrc: base.videoSrc,
      goalTitle: base.goalTitle,
      goalText: base.goalText,
      steps: base.steps,
      exampleHtml: base.exampleHtml,
      quizMeta: { type: "tagCount", value: computeTagCount(base.exampleHtml) }
    });
    for (var i = 0; i < topics.length; i++) {
      var p = "<p>مثال: " + topics[i] + "</p>";
      var example = '<div class="scratch-header">تمرين علوم: ' + topics[i] + '</div><div class="code-block"><code>' + p + "</code></div>";
      list.push({
        videoLabel: base.videoLabel,
        videoTitle: "تمرين: " + topics[i],
        videoSrc: base.videoSrc,
        goalTitle: "هدف الدرس",
        goalText: "تطبيق مفهوم: " + topics[i],
        steps: ["اقرأ الفكرة", "حل مثالًا بسيطًا", "تحقق من النتيجة"],
        exampleHtml: example,
        quizMeta: { type: "tagCount", value: computeTagCount(p) }
      });
    }
    return list;
  }
  var courseTracks = {
    scratch: generateScratchTrack(lessonConfigs.scratch),
    python: generatePythonTrack(lessonConfigs.python),
    web: generateWebTrack(lessonConfigs.web),
    languages: generateLanguagesTrack(lessonConfigs.languages),
    sciences: generateSciencesTrack(lessonConfigs.sciences)
  };
  function getProgressKey(courseKey) {
    return "rp_course_progress_" + courseKey;
  }
  function getProgress(courseKey) {
    var v = window.localStorage.getItem(getProgressKey(courseKey));
    var n = v ? parseInt(v, 10) : 0;
    if (isNaN(n) || n < 0) n = 0;
    if (n > 24) n = 24;
    return n;
  }
  function setProgress(courseKey, index) {
    var idx = index;
    if (idx < 0) idx = 0;
    if (idx > 24) idx = 24;
    window.localStorage.setItem(getProgressKey(courseKey), String(idx));
  }
  function renderLesson(courseKey, lessonIndex) {
    var track = courseTracks[courseKey];
    if (!track || !stepList || !exampleContainer) return;
    currentCourseKey = courseKey;
    var idx = typeof lessonIndex === "number" ? lessonIndex : getProgress(courseKey);
    var config = track[idx];
    stepList.innerHTML = "";
    config.steps.forEach(function (text, index) {
      var li = document.createElement("li");
      li.textContent = text;
      if (index === 0) {
        li.classList.add("active-step");
      }
      stepList.appendChild(li);
    });
    currentIndex = 0;
    if (prevBtn) {
      prevBtn.disabled = true;
    }
    if (nextBtn) {
      nextBtn.disabled = false;
    }
    exampleContainer.innerHTML = config.exampleHtml;
    if (courseKey === "scratch") {
      var runBtn = exampleContainer.querySelector("#scratch-run");
      var sprite = exampleContainer.querySelector("#scratch-sprite");
      var stage = exampleContainer.querySelector("#scratch-stage");
      if (runBtn && sprite && stage) {
        runBtn.addEventListener("click", function () {
          var w = stage.clientWidth;
          var step = Math.max(10, Math.floor(w / 12));
          var left = 10;
          var id = setInterval(function () {
            left += step;
            sprite.style.transform = "translateX(" + left + "px)";
            if (left >= w - 60) {
              clearInterval(id);
              sprite.style.transform = "translateX(0)";
            }
          }, 80);
        });
      }
    }
    if (videoLabel) {
      videoLabel.textContent = config.videoLabel;
    }
    if (videoTitle) {
      videoTitle.textContent = config.videoTitle;
    }
    if (goalTitle) {
      goalTitle.textContent = config.goalTitle;
    }
    if (goalText) {
      goalText.textContent = config.goalText;
    }
    if (videoIframe && config.videoSrc) {
      videoIframe.src = config.videoSrc;
    }
    if (lessonProgressLabel) {
      lessonProgressLabel.textContent = "التمرين " + (idx + 1) + " من 25 في دورة " + courseNames[courseKey];
    }
    renderQuiz(courseKey, idx, config);
    courseTabs.forEach(function (tab) {
      var key = tab.getAttribute("data-course");
      if (key === courseKey) {
        tab.classList.add("active");
      } else {
        tab.classList.remove("active");
      }
    });
  }
  if (quizSubmit && quizList) {
    quizSubmit.addEventListener("click", function () {
      var qs = quizList.querySelectorAll("li");
      var total = qs.length;
      var score = 0;
      var idx = getProgress(currentCourseKey);
      var cfg = courseTracks[currentCourseKey][idx];
      var answers = buildQuizQuestions(currentCourseKey, idx, cfg).map(function (q) {
        return q.correctIndex;
      });
      qs.forEach(function (li, qi) {
        var selected = li.querySelector("input[type=radio]:checked");
        var val = selected ? parseInt(selected.value, 10) : -1;
        if (val === answers[qi]) {
          score += 1;
        }
      });
      if (quizResult) {
        quizResult.textContent = "نتيجتك: " + score + " من " + total;
      }
      if (score >= Math.ceil(total * 0.66)) {
        quizPassed = true;
        stopQuizTimer();
        if (quizResult) {
          quizResult.textContent += " تم اجتياز الاختبار، يمكنك الانتقال للتمرين التالي.";
        }
      } else {
        quizPassed = false;
        if (quizResult) {
          quizResult.textContent += " لم تجتز الاختبار، حاول مرة أخرى.";
        }
      }
    });
  }
  if (stepList && prevBtn && nextBtn && exampleContainer) {
    prevBtn.addEventListener("click", function () {
      var idx = getProgress(currentCourseKey);
      var config = courseTracks[currentCourseKey][idx];
      if (!config) return;
      if (currentIndex > 0) {
        currentIndex -= 1;
        var items = stepList.querySelectorAll("li");
        items.forEach(function (li, index) {
          if (index === currentIndex) {
            li.classList.add("active-step");
          } else {
            li.classList.remove("active-step");
          }
        });
        prevBtn.disabled = currentIndex === 0;
        if (nextBtn) {
          nextBtn.disabled = false;
        }
      }
    });
    nextBtn.addEventListener("click", function () {
      var idx = getProgress(currentCourseKey);
      var config = courseTracks[currentCourseKey][idx];
      if (!config) return;
      var items = stepList.querySelectorAll("li");
      if (currentIndex < items.length - 1) {
        currentIndex += 1;
        items.forEach(function (li, index) {
          if (index === currentIndex) {
            li.classList.add("active-step");
          } else {
            li.classList.remove("active-step");
          }
        });
        prevBtn.disabled = currentIndex === 0;
      } else {
        if (quizPassed) {
          var nextLesson = idx + 1;
          if (nextLesson <= 24) {
            setProgress(currentCourseKey, nextLesson);
            renderLesson(currentCourseKey, nextLesson);
          } else {
            setProgress(currentCourseKey, 24);
            renderLesson(currentCourseKey, 24);
          }
        } else {
          if (quizResult) {
            quizResult.textContent = "أكمل واجتز الاختبار قبل الانتقال للتمرين التالي.";
          }
        }
      }
    });
    courseTabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var key = tab.getAttribute("data-course");
        if (key && courseTracks[key]) {
          renderLesson(key, getProgress(key));
        }
      });
    });
    var starters = document.querySelectorAll(".start-course-btn, .course-view");
    starters.forEach(function (btn) {
      btn.addEventListener("click", function (e) {
        var key = btn.getAttribute("data-course");
        if (key && courseTracks[key]) {
          e.preventDefault();
          renderLesson(key, getProgress(key));
          var target = document.querySelector("#lesson-player");
          if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
          }
          if (key === "languages" || key === "sciences") {
            openCoursesModal(key);
          }
        }
      });
    });
    renderLesson("scratch", getProgress("scratch"));
  }
  var loginButton = document.getElementById("login-button");
  var startButton = document.getElementById("start-button");
  var loginModal = document.getElementById("login-modal");
  var loginClose = document.getElementById("login-close");
  var loginCancel = document.getElementById("login-cancel");
  var loginSubmit = document.getElementById("login-submit");
  var loginName = document.getElementById("login-name");
  var loginEmail = document.getElementById("login-email");
  var loginPassword = document.getElementById("login-password");
  var loginError = document.getElementById("login-error");
  var coursesModal = document.getElementById("courses-modal");
  var coursesClose = document.getElementById("courses-close");
  var coursesList = document.getElementById("courses-list");
  var courseDetailModal = document.getElementById("course-detail-modal");
  var courseDetailClose = document.getElementById("course-detail-close");
  var courseDetailBack = document.getElementById("course-detail-back");
  var detailPrev = document.getElementById("detail-prev");
  var detailNext = document.getElementById("detail-next");
  var courseDetailTitle = document.getElementById("course-detail-title");
  var courseDetailVideoWrap = document.getElementById("course-detail-video-wrap");
  var courseDetailVideo = document.getElementById("course-detail-video");
  var courseDetailGoalTitle = document.getElementById("course-detail-goal-title");
  var courseDetailGoalText = document.getElementById("course-detail-goal-text");
  var courseDetailSteps = document.getElementById("course-detail-steps");
  var courseDetailExample = document.getElementById("course-detail-example");
  var courseDetailLinks = document.getElementById("course-detail-links");
  var musicSelect = document.getElementById("music-select");
  var ambientProfile = window.localStorage.getItem("rp_music_profile") || "calm";
  var detailQuizList = document.getElementById("course-detail-quiz-list");
  var detailQuizSubmit = document.getElementById("course-detail-quiz-submit");
  var detailQuizResult = document.getElementById("course-detail-quiz-result");
  var detailQuizTimerLabel = document.getElementById("course-detail-quiz-timer");
  var detailQuizSeconds = 300;
  var detailQuizTimerId = null;
  var detailQuizPassed = false;
  function openCoursesModal(category) {
    if (!coursesModal || !coursesList) return;
    var html = "";
    if (category === "languages") {
      html =
        '<div class="horizontal-courses">' +
        '<article class="card"><h3>الإنجليزية</h3><p>أساسيات السماع والمحادثة.</p><button class="btn ghost-btn open-subcourse" data-subcourse="english">افتح</button></article>' +
        '<article class="card"><h3>الفرنسية</h3><p>نطق ومفردات وبناء الجمل.</p><button class="btn ghost-btn open-subcourse" data-subcourse="french">افتح</button></article>' +
        '<article class="card"><h3>اليابانية</h3><p>مقدمة في الهيراغانا والمفردات.</p><button class="btn ghost-btn open-subcourse" data-subcourse="japanese">افتح</button></article>' +
        "</div>";
    } else if (category === "sciences") {
      html =
        '<div class="horizontal-courses">' +
        '<article class="card"><h3>الفيزياء</h3><p>قوانين أساسية وتمارين مبسطة.</p><button class="btn ghost-btn open-subcourse" data-subcourse="physics">افتح</button></article>' +
        '<article class="card"><h3>الرياضيات</h3><p>أساسيات حسابية وتمهيد للمفاهيم.</p><ul class="course-meta-list"><li>جبر</li><li>هندسة</li></ul><button class="btn ghost-btn open-subcourse" data-subcourse="math">افتح</button></article>' +
        "</div>";
    } else {
      html = "";
    }
    coursesList.innerHTML = html;
    var modalBtns = coursesList.querySelectorAll(".open-subcourse");
    modalBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var key = btn.getAttribute("data-subcourse");
        if (key) {
          openCourseDetail(key);
          closeCoursesModal();
        }
      });
    });
    coursesModal.classList.add("visible");
  }
  function closeCoursesModal() {
    if (coursesModal) {
      coursesModal.classList.remove("visible");
    }
  }
  var subcourseConfigs = {
    english: {
      title: "الإنجليزية للمبتدئين",
      videoSrc: lessonConfigs.languages.videoSrc,
      goalTitle: lessonConfigs.languages.goalTitle,
      goalText: lessonConfigs.languages.goalText,
      steps: lessonConfigs.languages.steps,
      exampleHtml: lessonConfigs.languages.exampleHtml
    },
    french: {
      title: "الفرنسية للمبتدئين",
      videoSrc: "",
      goalTitle: "هدف الدرس",
      goalText: "تعلّم تحيات وجمل تعريف بسيطة باللغة الفرنسية.",
      steps: ["اقرأ التحيات", "كرّر الجمل بصوت عالٍ", "اكتب تعريفًا قصيرًا بنفسك"],
      exampleHtml:
        '<div class="scratch-header">مفردات أساسية (فرنسية)</div><div class="code-block"><code>' +
        "<ul><li>Bonjour، je m’appelle Ahmed</li><li>Je suis du Caire</li><li>J’aime apprendre les langues</li></ul>" +
        "</code></div>"
    },
    japanese: {
      title: "اليابانية للمبتدئين",
      videoSrc: "",
      goalTitle: "هدف الدرس",
      goalText: "التعرف على تحيات وجمل تعريف بسيطة مع مفردات أساسية.",
      steps: ["اقرأ الكلمات", "استخدمها في جملة", "كرّر بصوت عالٍ"],
      exampleHtml:
        '<div class="scratch-header">مفردات أساسية (يابانية)</div><div class="code-block"><code>' +
        "<ul><li>こんにちは、わたしはアハメドです</li><li>わたしはカイロから来ました</li><li>わたしは言語を学ぶことが好きです</li></ul>" +
        "</code></div>"
    },
    physics: {
      title: "مقدمة في الفيزياء",
      videoSrc: lessonConfigs.sciences.videoSrc,
      goalTitle: "هدف الدرس",
      goalText: "فهم فكرة القوانين الأساسية مثل قوانين نيوتن بصورة مبسطة.",
      steps: ["شاهد الفيديو", "اقرأ مثال قانون بسيط", "اختبر فهمك بسؤال صغير"],
      exampleHtml: lessonConfigs.sciences.exampleHtml
    },
    math: {
      title: "أساسيات الرياضيات",
      videoSrc: "",
      goalTitle: "هدف الدرس",
      goalText: "مراجعة مفاهيم حسابية أساسية، ثم مقدمة سريعة في الجبر والهندسة.",
      steps: ["اقرأ مثال حسابي", "جرّب مسألة جبرية بسيطة", "تعرّف على زاوية مثلث"],
      exampleHtml:
        '<div class="scratch-header">رياضيات: جبر وهندسة</div><div class="code-block"><code>' +
        "<p>حساب: 8 + 4 = 12</p>" +
        "<p>جبر: حل x + 3 = 7 → x = 4</p>" +
        "<p>هندسة: مجموع زوايا المثلث = 180°</p>" +
        "</code></div>",
      links: [
        { label: "قائمة تشغيل الجبر", href: "https://www.youtube.com/watch?v=d047LNFYjvI&list=PLD4J5AlHoCpjsZBtrzc6PnIsBszpuncB3" },
        { label: "قائمة تشغيل الهندسة", href: "https://www.youtube.com/watch?v=rX4RB_RIe4M&list=PLD4J5AlHoCpgLIfsmtO9LyciFU4X3r2UU" }
      ]
    }
  };
  function openCourseDetail(key) {
    var cfg = subcourseConfigs[key];
    if (!cfg || !courseDetailModal) return;
    if (courseDetailTitle) courseDetailTitle.textContent = cfg.title;
    if (courseDetailGoalTitle) courseDetailGoalTitle.textContent = cfg.goalTitle || "هدف الدرس";
    if (courseDetailGoalText) courseDetailGoalText.textContent = cfg.goalText || "";
    if (courseDetailSteps) {
      courseDetailSteps.innerHTML = "";
      (cfg.steps || []).forEach(function (s) {
        var li = document.createElement("li");
        li.textContent = s;
        courseDetailSteps.appendChild(li);
      });
    }
    if (courseDetailExample) {
      courseDetailExample.innerHTML = cfg.exampleHtml || "";
    }
    if (courseDetailVideoWrap && courseDetailVideo) {
      if (cfg.videoSrc) {
        courseDetailVideoWrap.style.display = "";
        courseDetailVideo.src = cfg.videoSrc;
      } else {
        courseDetailVideo.src = "";
        courseDetailVideoWrap.style.display = "none";
      }
    }
    if (courseDetailLinks) {
      courseDetailLinks.innerHTML = "";
      if (cfg.links && cfg.links.length) {
        cfg.links.forEach(function (lnk) {
          var a = document.createElement("a");
          a.href = lnk.href;
          a.target = "_blank";
          a.rel = "noopener";
          a.className = "text-link";
          a.textContent = lnk.label;
          courseDetailLinks.appendChild(a);
        });
      }
    }
    courseDetailModal.classList.add("visible");
    renderDetailQuiz(cfg);
  }
  function closeCourseDetail() {
    if (courseDetailModal) {
      courseDetailModal.classList.remove("visible");
    }
  }
  var userPill = document.getElementById("user-pill");
  var userNameSpan = document.getElementById("user-name");
  function openLoginModal() {
    if (loginModal) {
      loginModal.classList.add("visible");
      loginError.classList.remove("visible");
    }
  }
  function closeLoginModal() {
    if (loginModal) {
      loginModal.classList.remove("visible");
    }
  }
  function applyUserSession(name) {
    if (userPill && userNameSpan && loginButton) {
      userNameSpan.textContent = name;
      userPill.hidden = false;
      loginButton.textContent = "تسجيل الخروج";
    }
  }
  var storedName = window.localStorage.getItem("rp_user_name");
  if (storedName) {
    applyUserSession(storedName);
  }
  if (loginButton) {
    loginButton.addEventListener("click", function () {
      var loggedIn = !!window.localStorage.getItem("rp_user_name");
      if (loggedIn) {
        window.localStorage.removeItem("rp_user_name");
        if (userPill) {
          userPill.hidden = true;
        }
        loginButton.textContent = "تسجيل الدخول";
      } else {
        openLoginModal();
      }
    });
  }
  if (startButton) {
    startButton.addEventListener("click", function (e) {
      e.preventDefault();
      smoothScrollTo("#scratch-course");
    });
  }
  if (loginClose) {
    loginClose.addEventListener("click", closeLoginModal);
  }
  if (loginCancel) {
    loginCancel.addEventListener("click", closeLoginModal);
  }
  if (loginModal) {
    loginModal.addEventListener("click", function (e) {
      if (e.target === loginModal) {
        closeLoginModal();
      }
    });
  }
  if (loginSubmit) {
    loginSubmit.addEventListener("click", function () {
      var name = loginName ? loginName.value.trim() : "";
      var email = loginEmail ? loginEmail.value.trim() : "";
      var password = loginPassword ? loginPassword.value.trim() : "";
      var valid = name.length >= 2 && email.indexOf("@") > 0 && password.length >= 6;
      if (!valid) {
        if (loginError) {
          loginError.classList.add("visible");
        }
        return;
      }
      window.localStorage.setItem("rp_user_name", name);
      applyUserSession(name);
      closeLoginModal();
    });
  }
  if (coursesClose) {
    coursesClose.addEventListener("click", closeCoursesModal);
  }
  if (coursesModal) {
    coursesModal.addEventListener("click", function (e) {
      if (e.target === coursesModal) {
        closeCoursesModal();
      }
    });
  }
  if (courseDetailClose) {
    courseDetailClose.addEventListener("click", closeCourseDetail);
  }
  if (courseDetailBack) {
    courseDetailBack.addEventListener("click", function () {
      closeCourseDetail();
      var home = document.querySelector("#home");
      if (home) {
        home.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  }
  function scrollDetail(direction) {
    var row = document.querySelector("#course-detail-modal .detail-row");
    if (!row) return;
    var panel = row.querySelector(".detail-panel");
    var w = panel ? panel.offsetWidth : 420;
    var gap = 16;
    var dx = (w + gap) * (direction === "next" ? 1 : -1);
    row.scrollBy({ left: dx, behavior: "smooth" });
  }
  if (detailPrev) {
    detailPrev.addEventListener("click", function () {
      scrollDetail("prev");
    });
  }
  if (detailNext) {
    detailNext.addEventListener("click", function () {
      scrollDetail("next");
    });
  }
  document.addEventListener("keydown", function (e) {
    if (!courseDetailModal || !courseDetailModal.classList.contains("visible")) return;
    if (e.key === "ArrowLeft") {
      scrollDetail("prev");
    } else if (e.key === "ArrowRight") {
      scrollDetail("next");
    }
  });
  var openSubcourseBtns = document.querySelectorAll(".open-subcourse");
  openSubcourseBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var key = btn.getAttribute("data-subcourse");
      if (key) {
        openCourseDetail(key);
      }
    });
  });
  function startDetailQuizTimer() {
    if (detailQuizTimerId) {
      clearInterval(detailQuizTimerId);
      detailQuizTimerId = null;
    }
    detailQuizSeconds = 300;
    if (detailQuizTimerLabel) {
      var m = Math.floor(detailQuizSeconds / 60);
      var s = detailQuizSeconds % 60;
      detailQuizTimerLabel.textContent = (m < 10 ? "0" + m : String(m)) + ":" + (s < 10 ? "0" + s : String(s));
    }
    detailQuizTimerId = setInterval(function () {
      detailQuizSeconds -= 1;
      if (detailQuizTimerLabel) {
        var mm = Math.floor(Math.max(0, detailQuizSeconds) / 60);
        var ss = Math.max(0, detailQuizSeconds) % 60;
        detailQuizTimerLabel.textContent = (mm < 10 ? "0" + mm : String(mm)) + ":" + (ss < 10 ? "0" + ss : String(ss));
      }
      if (detailQuizSeconds <= 0) {
        clearInterval(detailQuizTimerId);
        detailQuizTimerId = null;
        if (detailQuizSubmit) {
          detailQuizSubmit.disabled = true;
        }
        if (detailQuizResult) {
          detailQuizResult.textContent = "انتهى الوقت. أعد المحاولة.";
        }
      }
    }, 1000);
  }
  function buildDetailQuizQuestions(cfg, key) {
    var base = [];
    var stepFirst = (cfg.steps && cfg.steps.length) ? cfg.steps[0] : "اقرأ الهدف";
    var stepSecond = (cfg.steps && cfg.steps.length > 1) ? cfg.steps[1] : "اكتب مثالًا";
    var stepThird = (cfg.steps && cfg.steps.length > 2) ? cfg.steps[2] : "اختبر النتيجة";
    var goalShort = (cfg.goalText || "").length > 60 ? (cfg.goalText || "").slice(0, 57) + "..." : (cfg.goalText || "");
    base.push({ id: "d_step_first", text: "ما أول خطوة صحيحة؟", options: [stepFirst, stepSecond, stepThird], correctIndex: 0 });
    base.push({ id: "d_goal", text: "ما الهدف لهذا التمرين؟", options: [goalShort || "تعزيز الفهم", "لا هدف محدد", "الترفيه فقط"], correctIndex: 0 });
    var ex = cfg.exampleHtml || "";
    var tagCount = computeTagCount(ex);
    base.push({ id: "d_tag_count", text: "كم عدد الوسوم/العناصر تقريبًا في المثال؟", options: [String(tagCount), String(Math.max(0, tagCount - 1)), String(tagCount + 2)], correctIndex: 0 });
    if (key === "math") {
      base.push({ id: "d_math_add", text: "ما نتيجة 2 + 3؟", options: ["5", "6", "4"], correctIndex: 0 });
      base.push({ id: "d_math_eq", text: "حل x + 5 = 9", options: ["x = 4", "x = 5", "x = 3"], correctIndex: 0 });
      base.push({ id: "d_math_geo", text: "مجموع زوايا المثلث يساوي", options: ["180°", "90°", "270°"], correctIndex: 0 });
      base.push({ id: "d_math_mul", text: "ما نتيجة 3 × 4؟", options: ["12", "10", "14"], correctIndex: 0 });
      base.push({ id: "d_math_div", text: "ما نتيجة 12 ÷ 3؟", options: ["4", "3", "6"], correctIndex: 0 });
      base.push({ id: "d_math_frac", text: "أي كسر أكبر؟", options: ["3/4", "1/2", "2/5"], correctIndex: 0 });
    } else if (key === "physics") {
      base.push({ id: "d_physics", text: "أي عبارة تصف قانون نيوتن الأول؟", options: ["الجسم الساكن يبقى ساكنًا", "الضوء ينحني دائمًا", "الضغط يقل بالارتفاع"], correctIndex: 0 });
      base.push({ id: "d_physics_force", text: "القوة تساوي", options: ["الكتلة × التسارع", "السرعة × الزمن", "المسافة ÷ الزمن"], correctIndex: 0 });
      base.push({ id: "d_physics_energy", text: "الطاقة تقاس بوحدة", options: ["جول", "نيوتن", "وات"], correctIndex: 0 });
      base.push({ id: "d_physics_speed", text: "السرعة هي", options: ["المسافة/الزمن", "القوة/الكتلة", "العمل/الزمن"], correctIndex: 0 });
      base.push({ id: "d_physics_density", text: "الكثافة هي", options: ["الكتلة/الحجم", "القوة/المسافة", "الطاقة/الوقت"], correctIndex: 0 });
    } else if (key === "english") {
      base.push({ id: "d_english_greet", text: "اختر تحية صحيحة", options: ["Hello", "Hollo", "Hallu"], correctIndex: 0 });
      base.push({ id: "d_english_intro", text: "جملة تعريف صحيحة", options: ["My name is Ahmed", "Me name Ahmed", "Name my Ahmed"], correctIndex: 0 });
      base.push({ id: "d_english_color", text: "لون صحيح", options: ["Blue", "Bleu", "Bluo"], correctIndex: 0 });
      base.push({ id: "d_english_num", text: "رقم عشرة بالإنجليزية", options: ["Ten", "Tin", "Tan"], correctIndex: 0 });
      base.push({ id: "d_english_day", text: "يوم الإثنين بالإنجليزية", options: ["Monday", "Mondey", "Modnay"], correctIndex: 0 });
    } else if (key === "french") {
      base.push({ id: "d_french_greet", text: "اختر تحية صحيحة", options: ["Bonjour", "Bonjor", "Gonjour"], correctIndex: 0 });
      base.push({ id: "d_french_intro", text: "جملة تعريف صحيحة", options: ["Je m’appelle Ahmed", "Je m’appelle Ahmede", "Je m’appele Ahmed"], correctIndex: 0 });
      base.push({ id: "d_french_color", text: "لون صحيح", options: ["Rouge", "Roige", "Rauge"], correctIndex: 0 });
      base.push({ id: "d_french_num", text: "رقم خمسة بالفرنسية", options: ["Cinq", "Sink", "Sank"], correctIndex: 0 });
      base.push({ id: "d_french_day", text: "يوم الجمعة بالفرنسية", options: ["Vendredi", "Vendrei", "Vendredy"], correctIndex: 0 });
    } else if (key === "japanese") {
      base.push({ id: "d_japanese_greet", text: "اختر تحية صحيحة", options: ["こんにちは", "こにちは", "こちには"], correctIndex: 0 });
      base.push({ id: "d_japanese_intro", text: "جملة تعريف صحيحة", options: ["わたしはアハメドです", "わたしアハメドです", "アハメドわたしです"], correctIndex: 0 });
      base.push({ id: "d_japanese_color", text: "لون صحيح", options: ["あお", "あおう", "あおお"], correctIndex: 0 });
      base.push({ id: "d_japanese_num", text: "رقم ثلاثة باليابانية", options: ["さん", "いち", "よん"], correctIndex: 0 });
      base.push({ id: "d_japanese_day", text: "يوم الأحد باليابانية", options: ["にちようび", "かようび", "もくようび"], correctIndex: 0 });
    }
    return base;
  }
  var detailQuizCurrent = [];
  function loadDetailSeen(key) {
    try {
      var v = window.localStorage.getItem("rp_detail_seen_" + key);
      return v ? JSON.parse(v) : [];
    } catch (e) {
      return [];
    }
  }
  function saveDetailSeen(key, ids) {
    try {
      window.localStorage.setItem("rp_detail_seen_" + key, JSON.stringify(ids));
    } catch (e) {}
  }
  function selectNonRepeatingDetail(key, base, count) {
    var seen = loadDetailSeen(key);
    var picked = [];
    for (var i = 0; i < base.length && picked.length < count; i++) {
      var q = base[i];
      var qid = q.id || ("dq" + i);
      if (seen.indexOf(qid) === -1) {
        picked.push(q);
        seen.push(qid);
      }
    }
    if (picked.length < count) {
      seen = [];
      for (var j = 0; j < base.length && picked.length < count; j++) {
        var qq = base[j];
        picked.push(qq);
        seen.push(qq.id || ("dq" + j));
      }
    }
    saveDetailSeen(key, seen);
    return picked.slice(0, count);
  }
  function renderDetailQuiz(cfg) {
    detailQuizPassed = false;
    if (!detailQuizList) return;
    if (detailQuizResult) detailQuizResult.textContent = "";
    var key = null;
    for (var k in subcourseConfigs) {
      if (subcourseConfigs[k] === cfg) {
        key = k;
        break;
      }
    }
    var base = buildDetailQuizQuestions(cfg, key);
    var qs = selectNonRepeatingDetail(key || "detail", base, 6);
    detailQuizCurrent = qs;
    detailQuizList.innerHTML = "";
    qs.forEach(function (q, qi) {
      var li = document.createElement("li");
      var title = document.createElement("div");
      title.textContent = q.text;
      li.appendChild(title);
      q.options.forEach(function (opt, oi) {
        var label = document.createElement("label");
        var input = document.createElement("input");
        input.type = "radio";
        input.name = "dq" + qi;
        input.value = String(oi);
        label.appendChild(input);
        var span = document.createElement("span");
        span.textContent = " " + opt;
        label.appendChild(span);
        li.appendChild(label);
      });
      detailQuizList.appendChild(li);
    });
    if (detailQuizSubmit) {
      detailQuizSubmit.disabled = false;
    }
    startDetailQuizTimer();
  }
  if (detailQuizSubmit && detailQuizList) {
    detailQuizSubmit.addEventListener("click", function () {
      var qs = detailQuizList.querySelectorAll("li");
      var total = qs.length;
      var score = 0;
      var key = null;
      var cfg = null;
      var currentTitle = courseDetailTitle ? courseDetailTitle.textContent : "";
      for (var sk in subcourseConfigs) {
        if (subcourseConfigs[sk].title === currentTitle) {
          key = sk;
          cfg = subcourseConfigs[sk];
        }
      }
      var answers = detailQuizCurrent.map(function (q) { return q.correctIndex; });
      qs.forEach(function (li, qi) {
        var selected = li.querySelector("input[type=radio]:checked");
        var val = selected ? parseInt(selected.value, 10) : -1;
        if (val === answers[qi]) {
          score += 1;
        }
      });
      if (detailQuizResult) {
        detailQuizResult.textContent = "نتيجتك: " + score + " من " + total;
      }
      if (score >= Math.ceil(total * 0.66)) {
        detailQuizPassed = true;
        if (detailQuizTimerId) {
          clearInterval(detailQuizTimerId);
          detailQuizTimerId = null;
        }
        if (detailQuizResult) {
          detailQuizResult.textContent += " تم الاجتياز.";
        }
      } else {
        detailQuizPassed = false;
        if (detailQuizResult) {
          detailQuizResult.textContent += " لم تجتز الاختبار، حاول مرة أخرى.";
        }
      }
    });
  }
  var heroBrowseButton = document.querySelector(".hero-actions .secondary-btn");
  var musicAudio = document.getElementById("bg-music");
  var musicToggle = document.getElementById("music-toggle");
  if (heroBrowseButton) {
    heroBrowseButton.addEventListener("click", function () {
      smoothScrollTo("#courses");
    });
  }
  var audioAvailable = !!(musicAudio && musicAudio.getAttribute("src"));
  var ambientCtx = null;
  var ambientNodes = [];
  var ambientPlaying = false;
  var ambientInterval = null;
  function startAmbient(profile) {
    if (!ambientCtx) {
      ambientCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    var gain = ambientCtx.createGain();
    gain.gain.value = 0.06;
    gain.connect(ambientCtx.destination);
    var o = ambientCtx.createOscillator();
    o.type = "sine";
    o.frequency.value = 240;
    o.connect(gain);
    o.start();
    ambientNodes.push(o);
    var seq = ["تو","تو","تو","تو","تي","تا","تو","تو","تو","تو","تا","تي"];
    if (profile === "focus") {
      seq = ["تو","تو","تي","تو","تو","تي","تو","تو","تي","تو","تو","تي"];
      gain.gain.value = 0.05;
    } else if (profile === "upbeat") {
      seq = ["تا","تي","تا","تي","تو","تي","تا","تي","تو","تي","تا","تي"];
      gain.gain.value = 0.08;
    }
    function f(s) {
      if (s === "تي") return 360;
      if (s === "تا") return 200;
      return 240;
    }
    var i = 0;
    var d = 350;
    ambientInterval = setInterval(function () {
      var s = seq[i % seq.length];
      var freq = f(s);
      try {
        o.frequency.setValueAtTime(freq, ambientCtx.currentTime);
      } catch (e) {
        o.frequency.value = freq;
      }
      i += 1;
    }, d);
    ambientPlaying = true;
  }
  function stopAmbient() {
    ambientNodes.forEach(function (o) {
      try {
        o.stop();
      } catch (e) {}
    });
    ambientNodes = [];
    if (ambientInterval) {
      try {
        clearInterval(ambientInterval);
      } catch (e) {}
      ambientInterval = null;
    }
    ambientPlaying = false;
  }
  if (musicToggle) {
    if (musicAudio) {
      musicAudio.addEventListener("error", function () {
        audioAvailable = false;
      });
    }
    musicToggle.addEventListener("click", function () {
      if (audioAvailable && musicAudio) {
        if (musicAudio.paused) {
          var playPromise = musicAudio.play();
          if (playPromise && typeof playPromise.then === "function") {
            playPromise.catch(function () {});
          }
          musicToggle.textContent = "إيقاف الموسيقى";
        } else {
          musicAudio.pause();
          musicToggle.textContent = "تشغيل موسيقى هادئة";
        }
      } else {
        if (!ambientPlaying) {
          startAmbient(ambientProfile);
          musicToggle.textContent = "إيقاف الموسيقى";
        } else {
          stopAmbient();
          musicToggle.textContent = "تشغيل موسيقى هادئة";
        }
      }
    });
  }
  if (musicSelect) {
    musicSelect.value = ambientProfile;
    musicSelect.addEventListener("change", function () {
      ambientProfile = musicSelect.value || "calm";
      window.localStorage.setItem("rp_music_profile", ambientProfile);
      if (ambientPlaying) {
        stopAmbient();
        startAmbient(ambientProfile);
        if (musicToggle) {
          musicToggle.textContent = "إيقاف الموسيقى";
        }
      }
    });
  }
  var courseViewLinks = document.querySelectorAll(".course-view");
  courseViewLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        e.preventDefault();
        smoothScrollTo(href);
      }
    });
  });
  var startCourseButtons = document.querySelectorAll(".start-course-btn");
  startCourseButtons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      var courseKey = btn.getAttribute("data-course");
      if (courseKey && courseTracks[courseKey]) {
        renderLesson(courseKey, getProgress(courseKey));
        smoothScrollTo("#lesson-player");
        if (courseKey === "languages" || courseKey === "sciences") {
          openCoursesModal(courseKey);
        }
      } else {
        smoothScrollTo("#lesson-player");
      }
    });
  });
});
