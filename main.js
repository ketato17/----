(function () {
  "use strict";

  var regions = {
    imereti: {
      name: "იმერეთი",
      kicker: "კილო · ქუთაისი",
      note: "იმერული კილოს მოკლე ნიმუშებია. ერთი და იგივე სიტყვაც კი სოფლების მიხედვით იცვლება.",
      words: [
        ["ჩქიმი", "ჩემი"],
        ["ჩქვენი", "თქვენი"],
        ["რაგა", "რა"],
        ["მანდ", "იქ"]
      ],
      phrase: "ჩქიმი საქმე რაგაა?",
      std: "ჩემი საქმე რა არის?"
    },
    kakheti: {
      name: "კახეთი",
      kicker: "კილო · თელავი",
      note: "კახური მეტყველების ნიმუშებია. „კაი“ აღმოსავლურ ყოფით მეტყველებაში ფართოდ ისმის და აქ კახურ ნიმუშად დგას.",
      words: [
        ["რაიღა", "რაღა"],
        ["მაგრა", "ძალიან"],
        ["კაი", "კარგი"],
        ["ვაიმე", "გაოცების ძახილი"]
      ],
      phrase: "ვაიმე, რა კაი ღვინოა!",
      std: "რა კარგი ღვინოა! „ვაიმე“ ძახილად რჩება."
    },
    samegrelo: {
      name: "სამეგრელო",
      kicker: "მეგრული · ზუგდიდი",
      note: "მეგრული ცალკე ქართველური ენაა, არა ქართულის კილო. აქ მხოლოდ ფართოდ ცნობილი სიტყვებია.",
      words: [
        ["კომორძგუა", "გამარჯობა"],
        ["ბოში", "ბიჭი"],
        ["ძღაბი", "გოგო"],
        ["ბჟა", "მზე"]
      ],
      phrase: "კომორძგუა, ბოში!",
      std: "გამარჯობა, ბიჭო!"
    },
    svaneti: {
      name: "სვანეთი",
      kicker: "სვანური · მესტია",
      note: "სვანური ცალკე ქართველური ენაა. ნიმუშები მოკლეა და სალექსიკონო ცხრილს არ ცვლის.",
      words: [
        ["მიშგუ ლიხ", "გამარჯობა"],
        ["ეშხუ", "ერთი"],
        ["მი", "მე"]
      ],
      phrase: "მიშგუ ლიხ!",
      std: "გამარჯობა!"
    }
  };

  var reels = [
    {
      title: "5 სიტყვა, რომელსაც ყოველდღე არასწორად ვიყენებთ",
      kicker: "არ თქვა ასე",
      theme: "",
      frames: [
        ["5 სიტყვა", "რომელსაც ყოველდღე არასწორად ვიყენებთ"],
        ["განვაახლე", "არა „დავააფდეითე“. პროგრამაც და ტექსტიც განახლდება."],
        ["ეკრანის ანაბეჭდი", "„დამისქრინე“ ნაცვლად: ეკრანის ანაბეჭდი გადაუღე."],
        ["უხერხული", "„ქრინჯი“ უხერხულობაა. თქვი: რა უხერხულია."],
        ["ვსხედვართ", "ჯდომის აწმყოა ვსხედვართ. „ვზივართ“ ნორმაში არ დგას."],
        ["ბოდიში", "მოკლე ბოდიში ასე ჟღერს. „ბოდიშით“ ამ როლში ზედმეტია."],
        ["ხუთივე ერთად", "განვაახლე · ეკრანის ანაბეჭდი · უხერხული · ვსხედვართ · ბოდიში"],
        ["ქართულად", "ისაუბრე თანამედროვედ, იფიქრე ქართულად!"]
      ]
    },
    {
      title: "ლათინიცა: ქართული სიტყვა უცხო ასოთი",
      kicker: "მინი-კვლევა",
      theme: "theme-latin",
      frames: [
        ["gamarjoba?", "ეს ქართული სიტყვაა, ლათინური ასოებით."],
        ["ლათინიცა", "სწრაფი ჩათიდან იწყება და მთელ აბზაცამდე იზრდება."],
        ["ჩ და ჭ", "ლათინურ ჩანაცვლებაში ასოების სხვაობა იშლება."],
        ["ქართული ასო", "თანამედროვე აზრს ქართული ასოც ჰყოფნის."],
        ["დასკვნა", "მოკლე ვიდეოც შეიძლება ქართულად ეწეროს."]
      ]
    },
    {
      title: "ქუჩის აბრა, რომელიც გტყუის",
      kicker: "ენობრივი დეტექტივი",
      theme: "theme-street",
      frames: [
        ["სვეჟი პური", "რუსული ჩანართია. აბრაზე უნდა ეწეროს: ახალი პური."],
        ["ევრო რემონტი", "ერთი ცნებაა. ერთად იწერება: ევრორემონტი."],
        ["უკლადკა", "სალონის კარზე ქართულად: დავარცხნა."],
        ["შენი ქუჩა", "შემდეგ აბრას უკვე დეტექტივის თვალით წაიკითხავ."]
      ]
    }
  ];

  var quiz = [
    {
      q: "მეგობარი გთხოვს: „დამისქრინე“. როგორ ჟღერს ეს თხოვნა ნორმით?",
      options: ["ეკრანის ანაბეჭდი გადაუღე", "სურათი დამისქრინე", "ეკრანი ჩამომიწერე"],
      answer: 0,
      why: "ეკრანის სურათი ეკრანის ანაბეჭდია. ზმნაც ქართულია: გადაუღე."
    },
    {
      q: "რომელი ფორმაა გამართული?",
      options: ["ვზივართ მაგიდასთან", "ვსხედვართ მაგიდასთან", "ვსხედებით მაგიდასთან"],
      answer: 1,
      why: "ჯდომის აწმყოა ვსხედვარ, ვსხედვართ. „ვზივართ“ არანორმატიული ანალოგია."
    },
    {
      q: "ჰეშთეგის ქართული შესატყვისი ამ პლატფორმაზე რომელია?",
      options: ["თავსართავი", "თემსაკვეთი", "თვითფოტო"],
      answer: 1,
      why: "თემსაკვეთი თემს კვეთს და პოსტს საძიებოდ აქცევს. თავსართავი ტოპინგია, თვითფოტო — სელფი."
    },
    {
      q: "საცხობის აბრაზე წერია „სვეჟი პური“. რა უნდა ეწეროს?",
      options: ["ტკბილი პური", "ახალი პური", "თეთრი პური"],
      answer: 1,
      why: "„სვეჟი“ რუსული свежий-ის გადმოტანილი ფორმაა. ქართულად: ახალი პური."
    },
    {
      q: "სალონის კარზე წერია „უკლადკა“. რა სიტყვა დგას მის ნაცვლად?",
      options: ["დავარცხნა", "თმის შეღებვა", "სარკე"],
      answer: 0,
      why: "укладка-ს ქართული შესატყვისი აქ დავარცხნაა."
    },
    {
      q: "ხელოვნურ ინტელექტს რას ვაძლევთ, როცა „პრომპტს“ ქართულად ვამბობთ?",
      options: ["თემსაკვეთს", "მითითებას", "თავსართავს"],
      answer: 1,
      why: "პრომპტი მოკლე დავალებაა. ლაბორატორიის შესატყვისია მითითება."
    }
  ];

  var pool = [
    ["დავააფდეითე", "განვაახლე", ["გადავწერე", "წავშალე"]],
    ["დედლაინი", "ბოლო ვადა", ["ბოლო ხაზი", "პირველი დღე"]],
    ["ქრინჯი", "უხერხული", ["მხიარული", "სწრაფი"]],
    ["ვიზიტკა", "სავიზიტო ბარათი", ["საფოსტო ბარათი", "პასპორტი"]],
    ["ბოდიშით", "ბოდიში", ["უკაცრავად რომ", "ბოდიშობა"]],
    ["ლინკი", "ბმული", ["ფანჯარა", "ღილაკი"]],
    ["სელფი", "თვითფოტო", ["სარკე", "პორტრეტისტი"]],
    ["ტოპინგი", "თავსართავი", ["თეფში", "რეცეპტი"]],
    ["პრივეტი", "გამარჯობა", ["ნახვამდის", "გმადლობთ"]],
    ["ჰიპერმარკეტი", "დიდმაღაზია", ["ბაზრობა", "საწყობი"]],
    ["სკროლი", "გადახვევა", ["გადაწერა", "გამორთვა"]],
    ["ევრო რემონტი", "ევრორემონტი", ["ევრო და რემონტი", "რემონტევრო"]],
    ["ფოლოუერი", "მიმდევარი", ["მეგობარი", "მკითხველი"]],
    ["ლაიქი", "მოწონება", ["გაზიარება", "კომენტარი"]],
    ["შეარე", "გააზიარე", ["წაშალე", "დამალე"]],
    ["მესიჯი", "შეტყობინება", ["ზარი", "ფოსტა"]]
  ];

  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.querySelectorAll(".polaroid").forEach(function (tab) {
    tab.addEventListener("click", function () {
      document.querySelectorAll(".polaroid").forEach(function (el) {
        el.classList.remove("is-active");
        el.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      document.querySelectorAll(".case").forEach(function (panel) {
        var open = panel.id === tab.getAttribute("aria-controls");
        panel.classList.toggle("is-open", open);
        panel.hidden = !open;
      });
    });
  });

  var currentRegion = "imereti";

  function renderRegion(id) {
    currentRegion = id;
    var data = regions[id];
    document.getElementById("region-kicker").textContent = data.kicker;
    document.getElementById("region-name").textContent = data.name;
    document.getElementById("region-note").textContent = data.note;
    document.getElementById("region-phrase").textContent = "„" + data.phrase + "“";
    document.getElementById("region-std").textContent = data.std;
    var list = document.getElementById("region-words");
    list.innerHTML = "";
    data.words.forEach(function (pair) {
      var li = document.createElement("li");
      li.innerHTML = "<b></b><span>➔</span><b></b>";
      li.children[0].textContent = pair[0];
      li.children[2].textContent = pair[1];
      list.appendChild(li);
    });
    document.querySelectorAll(".pin").forEach(function (pin) {
      var on = pin.getAttribute("data-region") === id;
      pin.classList.toggle("is-active", on);
      pin.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  document.querySelectorAll(".pin").forEach(function (pin) {
    pin.addEventListener("click", function () {
      renderRegion(pin.getAttribute("data-region"));
    });
  });
  renderRegion("imereti");

  var reelIndex = 0;
  var frameIndex = 0;
  var playing = false;
  var timer = null;
  var startedAt = 0;
  var frameMs = 4500;

  var screen = document.getElementById("screen");
  var playBtn = document.getElementById("play-reel");
  var playlist = document.getElementById("playlist");

  function stopReel() {
    playing = false;
    if (timer) clearInterval(timer);
    timer = null;
    playBtn.hidden = false;
    playBtn.textContent = frameIndex > 0 ? "თავიდან" : "ჩართე რგოლი";
  }

  function showFrame() {
    var reel = reels[reelIndex];
    var frame = reel.frames[frameIndex];
    document.getElementById("frame-kicker").textContent = reel.kicker;
    document.getElementById("frame-big").textContent = frame[0];
    document.getElementById("frame-sub").textContent = frame[1];
    document.getElementById("reel-count").textContent = (frameIndex + 1) + "/" + reel.frames.length;
    var elapsed = playing ? (Date.now() - startedAt) / 1000 : frameIndex * (frameMs / 1000);
    var total = reel.frames.length * (frameMs / 1000);
    var shown = Math.min(total, elapsed);
    document.getElementById("reel-time").textContent = formatTime(shown);
    document.getElementById("reel-bar").style.width = Math.min(100, (shown / total) * 100) + "%";
    screen.classList.remove("theme-latin", "theme-street");
    if (reel.theme) screen.classList.add(reel.theme);
  }

  function formatTime(seconds) {
    var s = Math.floor(seconds);
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }

  function playReel() {
    if (frameIndex >= reels[reelIndex].frames.length - 1 && !playing) frameIndex = 0;
    playing = true;
    startedAt = Date.now() - frameIndex * frameMs;
    playBtn.hidden = true;
    showFrame();
    if (timer) clearInterval(timer);
    timer = setInterval(function () {
      if (frameIndex >= reels[reelIndex].frames.length - 1) {
        showFrame();
        stopReel();
        playBtn.textContent = "კიდევ ერთხელ";
        return;
      }
      frameIndex += 1;
      showFrame();
    }, frameMs);
  }

  reels.forEach(function (reel, index) {
    var button = document.createElement("button");
    button.type = "button";
    button.className = "reel-btn" + (index === 0 ? " is-active" : "");
    button.setAttribute("role", "option");
    button.setAttribute("aria-selected", index === 0 ? "true" : "false");
    var seconds = Math.round(reel.frames.length * frameMs / 1000);
    button.innerHTML = "<span></span><small></small>";
    button.children[0].textContent = reel.title;
    button.children[1].textContent = formatTime(seconds) + " · ქართული სუბტიტრი";
    button.addEventListener("click", function () {
      reelIndex = index;
      frameIndex = 0;
      stopReel();
      playBtn.textContent = "ჩართე რგოლი";
      showFrame();
      document.querySelectorAll(".reel-btn").forEach(function (el, i) {
        el.classList.toggle("is-active", i === index);
        el.setAttribute("aria-selected", i === index ? "true" : "false");
      });
    });
    playlist.appendChild(button);
  });

  playBtn.addEventListener("click", playReel);
  showFrame();

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (err) { return null; }
  }
  function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (err) { /* ignore */ }
  }

  var quizBox = document.getElementById("quiz-board");
  var gameBox = document.getElementById("game-board");
  var quizStep = 0;
  var quizScore = 0;
  var quizMisses = [];
  var quizLocked = false;

  function renderQuiz() {
    quizBox.innerHTML = "";
    if (quizStep >= quiz.length) {
      var best = Number(storageGet("ena-ge-quiz-best") || 0);
      if (quizScore > best) storageSet("ena-ge-quiz-best", String(quizScore));
      best = Math.max(best, quizScore);
      var seal = document.createElement("div");
      seal.className = "score-seal";
      seal.textContent = quizScore + " / " + quiz.length;
      var title = document.createElement("h3");
      title.className = "q-title";
      title.style.textAlign = "center";
      title.textContent = quizScore === quiz.length ? "სრული ნორმა" : (quizScore >= 4 ? "კარგი ყური" : "კიდევ ერთი წრე");
      var text = document.createElement("p");
      text.textContent = "შენი შედეგია " + quizScore + " სწორი პასუხი ექვსიდან. საუკეთესო შედეგი ამ ბრაუზერში: " + best + ".";
      var again = document.createElement("button");
      again.type = "button";
      again.className = "btn";
      again.textContent = "თავიდან";
      again.addEventListener("click", function () {
        quizStep = 0;
        quizScore = 0;
        quizMisses = [];
        renderQuiz();
      });
      quizBox.appendChild(seal);
      quizBox.appendChild(title);
      quizBox.appendChild(text);
      if (quizMisses.length) {
        var ul = document.createElement("ul");
        ul.className = "misses";
        quizMisses.forEach(function (item) {
          var li = document.createElement("li");
          li.textContent = item;
          ul.appendChild(li);
        });
        quizBox.appendChild(ul);
      }
      quizBox.appendChild(again);
      return;
    }

    var item = quiz[quizStep];
    var top = document.createElement("div");
    top.className = "quiz-top";
    top.innerHTML = "<span></span><span></span>";
    top.children[0].textContent = "კითხვა " + (quizStep + 1) + " / " + quiz.length;
    top.children[1].textContent = "ქულა " + quizScore;
    var title = document.createElement("h3");
    title.className = "q-title";
    title.textContent = item.q;
    var options = document.createElement("div");
    options.className = "options";
    item.options.forEach(function (label, index) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "option";
      button.textContent = label;
      button.addEventListener("click", function () { chooseQuiz(index, options); });
      options.appendChild(button);
    });
    quizBox.appendChild(top);
    quizBox.appendChild(title);
    quizBox.appendChild(options);
  }

  function chooseQuiz(index, options) {
    if (quizLocked) return;
    quizLocked = true;
    var item = quiz[quizStep];
    var buttons = options.querySelectorAll("button");
    buttons.forEach(function (button, i) {
      button.disabled = true;
      if (i === item.answer) button.classList.add("is-correct");
      if (i === index && i !== item.answer) button.classList.add("is-wrong");
    });
    if (index === item.answer) quizScore += 1;
    else quizMisses.push(item.q + " — " + item.options[item.answer]);
    var note = document.createElement("p");
    note.className = "explain";
    note.textContent = (index === item.answer ? "სწორია. " : "სწორი პასუხია: " + item.options[item.answer] + ". ") + item.why;
    var next = document.createElement("button");
    next.type = "button";
    next.className = "btn";
    next.textContent = quizStep === quiz.length - 1 ? "შედეგი" : "შემდეგი";
    next.addEventListener("click", function () {
      quizLocked = false;
      quizStep += 1;
      renderQuiz();
    });
    quizBox.appendChild(note);
    quizBox.appendChild(next);
  }

  var gameTimer = null;
  var gameLeft = 45;
  var gameScore = 0;
  var gameStreak = 0;
  var gameBestStreak = 0;
  var gameLast = -1;
  var gameRunning = false;

  function renderGameHome() {
    gameBox.innerHTML = "";
    var best = storageGet("ena-ge-game-best");
    var title = document.createElement("h3");
    title.className = "q-title";
    title.textContent = "45 წამი. რაც უფრო სწრაფად იტყვი სწორ ფორმას, მით მეტი ქულა.";
    var text = document.createElement("p");
    text.textContent = "ეკრანზე არასწორი ფორმაა. სამი ვარიანტიდან სწორი აირჩიე. ზედიზედ სწორი პასუხი სერიას ზრდის.";
    var start = document.createElement("button");
    start.type = "button";
    start.className = "btn";
    start.textContent = "დაიწყე თამაში";
    start.addEventListener("click", startGame);
    gameBox.appendChild(title);
    gameBox.appendChild(text);
    if (best !== null) {
      var bestLine = document.createElement("p");
      bestLine.textContent = "საუკეთესო ქულა ამ ბრაუზერში: " + best + ".";
      gameBox.appendChild(bestLine);
    }
    gameBox.appendChild(start);
  }

  function startGame() {
    gameLeft = 45;
    gameScore = 0;
    gameStreak = 0;
    gameBestStreak = 0;
    gameLast = -1;
    gameRunning = true;
    if (gameTimer) clearInterval(gameTimer);
    gameTimer = setInterval(function () {
      gameLeft -= 1;
      var label = document.getElementById("game-left");
      var bar = document.getElementById("game-bar");
      if (label) label.textContent = gameLeft + " წმ";
      if (bar) bar.style.width = (gameLeft / 45) * 100 + "%";
      if (gameLeft <= 0) finishGame();
    }, 1000);
    nextRound();
  }

  function nextRound() {
    if (!gameRunning) return;
    var index = Math.floor(Math.random() * pool.length);
    if (index === gameLast) index = (index + 1) % pool.length;
    gameLast = index;
    var item = pool[index];
    var choices = shuffle([item[1]].concat(item[2]));
    gameBox.innerHTML = "";
    var top = document.createElement("div");
    top.className = "game-top";
    top.innerHTML = "<span></span><span id='game-left'></span>";
    top.children[0].textContent = "ქულა " + gameScore + " · სერია " + gameStreak;
    top.children[1].textContent = gameLeft + " წმ";
    var barWrap = document.createElement("div");
    barWrap.className = "timer-bar";
    barWrap.innerHTML = "<span id='game-bar'></span>";
    barWrap.firstChild.style.width = (gameLeft / 45) * 100 + "%";
    var word = document.createElement("p");
    word.className = "game-word";
    word.textContent = item[0];
    var box = document.createElement("div");
    box.className = "choices";
    choices.forEach(function (label) {
      var button = document.createElement("button");
      button.type = "button";
      button.className = "choice";
      button.textContent = label;
      button.addEventListener("click", function () {
        if (!gameRunning) return;
        var good = label === item[1];
        button.classList.add(good ? "is-correct" : "is-wrong");
        if (good) {
          gameStreak += 1;
          gameBestStreak = Math.max(gameBestStreak, gameStreak);
          gameScore += 1 + (gameStreak > 1 ? 1 : 0);
        } else {
          gameStreak = 0;
          box.querySelectorAll("button").forEach(function (el) {
            if (el.textContent === item[1]) el.classList.add("is-correct");
          });
        }
        box.querySelectorAll("button").forEach(function (el) { el.disabled = true; });
        setTimeout(nextRound, good ? 280 : 650);
      });
      box.appendChild(button);
    });
    gameBox.appendChild(top);
    gameBox.appendChild(barWrap);
    gameBox.appendChild(word);
    gameBox.appendChild(box);
  }

  function finishGame() {
    gameRunning = false;
    if (gameTimer) clearInterval(gameTimer);
    var best = Number(storageGet("ena-ge-game-best") || 0);
    if (gameScore > best) storageSet("ena-ge-game-best", String(gameScore));
    best = Math.max(best, gameScore);
    var rank = "დამწყები მთქმელი";
    if (gameScore >= 14) rank = "ნორმის მცველი";
    else if (gameScore >= 8) rank = "ენის დეტექტივი";
    else if (gameScore >= 4) rank = "ყურადღებიანი მსმენელი";
    gameBox.innerHTML = "";
    var seal = document.createElement("div");
    seal.className = "score-seal";
    seal.textContent = String(gameScore);
    var title = document.createElement("h3");
    title.className = "q-title";
    title.style.textAlign = "center";
    title.textContent = rank;
    var text = document.createElement("p");
    text.textContent = "ქულა: " + gameScore + ". საუკეთესო სერია: " + gameBestStreak + ". შენი რეკორდი: " + best + ".";
    var again = document.createElement("button");
    again.type = "button";
    again.className = "btn";
    again.textContent = "კიდევ ვითამაშო";
    again.addEventListener("click", startGame);
    gameBox.appendChild(seal);
    gameBox.appendChild(title);
    gameBox.appendChild(text);
    gameBox.appendChild(again);
  }

  function shuffle(list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function showMode(which) {
    var quizOn = which === "quiz";
    document.getElementById("panel-quiz").hidden = !quizOn;
    document.getElementById("panel-game").hidden = quizOn;
    document.getElementById("mode-quiz").classList.toggle("is-active", quizOn);
    document.getElementById("mode-game").classList.toggle("is-active", !quizOn);
    document.getElementById("mode-quiz").setAttribute("aria-selected", quizOn ? "true" : "false");
    document.getElementById("mode-game").setAttribute("aria-selected", quizOn ? "false" : "true");
    if (quizOn && gameRunning) {
      gameRunning = false;
      if (gameTimer) clearInterval(gameTimer);
      renderGameHome();
    }
  }

  document.getElementById("mode-quiz").addEventListener("click", function () { showMode("quiz"); });
  document.getElementById("mode-game").addEventListener("click", function () { showMode("game"); });

  renderQuiz();
  renderGameHome();
})();
