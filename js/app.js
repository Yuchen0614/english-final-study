/* ============================================================
   進階英文期末衝刺站 — app.js (classic script, no build step)
   ============================================================ */
(function () {
  'use strict';

  var AE = window.AE;
  var V = document.getElementById('view');
  var KEY = 'ae78_v1';
  var THEME_KEY = 'ae78_theme';
  var INTERVALS = [2 * 60e3, 15 * 60e3, 12 * 3600e3, 2 * 86400e3, 5 * 86400e3];
  var BOX_LABEL = ['新卡', '不熟', '看過', '熟悉', '已掌握'];
  var CAT_LABEL = AE.cats;

  /* ---------------- state ---------------- */
  function defaultState() {
    return { cards: {}, wrong: {}, stats: { answered: 0, correct: 0, byCat: {} }, sessions: [], exam: [], read: {}, bestStreak: 0 };
  }
  var S = defaultState();
  try {
    var raw = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (raw && typeof raw === 'object') {
      S = Object.assign(defaultState(), raw);
      S.stats = Object.assign({ answered: 0, correct: 0, byCat: {} }, raw.stats || {});
    }
  } catch (e) { S = defaultState(); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

  /* ---------------- helpers ---------------- */
  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function fmtClock(sec) {
    sec = Math.max(0, Math.round(sec));
    var m = Math.floor(sec / 60), s = sec % 60;
    return pad(m) + ':' + pad(s);
  }
  function shuffle(a) {
    var r = a.slice();
    for (var i = r.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = r[i]; r[i] = r[j]; r[j] = t; }
    return r;
  }
  function blankHtml(text) {
    return esc(text).replace(/___/g, '<span class="blank" aria-label="空格"></span>');
  }
  function filledHtml(text, answer) {
    var parts = esc(text).split('___');
    return parts.join('<b class="fill">' + esc(answer) + '</b>');
  }
  var toastTimer = null;
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2200);
  }
  var timers = [];
  function clearTimers() { timers.forEach(function (id) { clearInterval(id); clearTimeout(id); }); timers = []; }
  function speak(text) {
    if (!('speechSynthesis' in window)) { toast('這個瀏覽器不支援語音朗讀'); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US'; u.rate = 0.92;
      window.speechSynthesis.speak(u);
    } catch (e) { toast('無法播放語音'); }
  }
  function quizById(id) { return AE.quiz[id]; }
  function catOf(q) { return CAT_LABEL[q.cat] || q.cat; }
  function unitTag(q) { return q.unit === '7' ? 'Unit 7' : (q.unit === '8' ? 'Unit 8' : 'Unit 7·8'); }

  function accuracy() {
    if (!S.stats.answered) return null;
    return Math.round(100 * S.stats.correct / S.stats.answered);
  }
  function cardStats() {
    var total = AE.vocab.length, seen = 0, mastered = 0;
    AE.vocab.forEach(function (v) {
      var c = S.cards[v.id];
      if (c && c.seen) { seen++; if ((c.box || 0) >= 3) mastered++; }
    });
    return { total: total, seen: seen, mastered: mastered };
  }
  function wrongCount() { return Object.keys(S.wrong).length; }
  function bestExam() {
    if (!S.exam.length) return null;
    var best = 0;
    S.exam.forEach(function (e) { if (e.total) best = Math.max(best, Math.round(100 * e.score / e.total)); });
    return best;
  }

  /* ============================================================
     LEARNING PATH（學習路徑）
     ============================================================ */
  function readState(ids) {
    var n = 0;
    ids.forEach(function (id) { if (S.read[id]) n++; });
    return { done: n === ids.length, txt: n === ids.length ? '已讀完' : '已讀 ' + n + ' / ' + ids.length + ' 頁' };
  }
  function bestSession(fn) {
    var best = null;
    S.sessions.forEach(function (s) {
      if (!s.total || s.total < 8 || !fn(s)) return;
      var pct = Math.round(100 * s.correct / s.total);
      if (!best || pct > best.pct) best = { pct: pct, correct: s.correct, total: s.total };
    });
    return best;
  }
  function sessionState(fn) {
    var b = bestSession(fn);
    if (!b) return { done: false, txt: '還沒刷過' };
    return { done: b.pct >= 80, txt: '最佳 ' + b.pct + '%（' + b.correct + '/' + b.total + '）' + (b.pct >= 80 ? '' : ' · 再刷一次，目標 80%') };
  }

  var PHASES = {
    1: ['PHASE 01', '暖身：先看老師洩題', '不用先讀完課本，先把老師念過的 16 組選項弄懂。'],
    2: ['PHASE 02', 'Unit 7：Cities and Communities', '城市字彙 → 片語動詞兩頁 → 課文 → 刷 Unit 7 題庫。'],
    3: ['PHASE 03', 'Unit 8：Lifestyle Choices', '食物字彙 → will 預測＋第一條件句 → 課文 → 刷 Unit 8 題庫。'],
    4: ['PHASE 04', '總複習：單字、模考、錯題', '單字卡衝到 60 張、做一回 40 題模考、把錯題本清到 0。']
  };

  var PATH = [
    { phase: 1, title: '讀「老師 12/19 洩題：16 組選項全解析」', note: '先知道考卷長什麼樣：16 組選項、每組在考什麼、哪幾個是陷阱。', href: '#/learn/teacher',
      state: function () { return readState(['teacher']); } },
    { phase: 1, title: '刷 ★ 老師洩題 20 題（目標 80%）', note: '答錯馬上看中文解析；答錯的會自動進錯題本。', href: '#/quiz/star',
      state: function () { return sessionState(function (s) { return s.cat === 'star'; }); } },
    { phase: 2, title: '讀 7A 城市字彙', note: 'residential area／bustling／serene 這組字與形容詞。', href: '#/learn/s7a',
      state: function () { return readState(['s7a']); } },
    { phase: 2, title: '讀 7B 片語動詞：非可分離 ＋ 可分離', note: '兩頁一起讀：fit in／grow up；turn it down 代名詞放中間。', href: '#/learn/s7b1',
      state: function () { return readState(['s7b1', 's7b2']); } },
    { phase: 2, title: '讀 7C–7F ＋ Career Skills 3', note: '城市問題、Planting Seeds、創意解方、城市指南、批判性思考。', href: '#/learn/s7c',
      state: function () { return readState(['s7c', 's7d', 's7ef', 'cs3']); } },
    { phase: 2, title: '刷 Unit 7 題庫 20 題（目標 80%）', note: '把 7A–7F 的字彙、片語與課文理解跑一遍。', href: '#/quiz/unit7',
      state: function () { return sessionState(function (s) { return s.unit === '7' && s.cat !== 'star'; }); } },
    { phase: 3, title: '讀 8A 食物字彙', note: 'dairy／grain／salty／balanced／steam／boil／bake／fry。', href: '#/learn/s8a',
      state: function () { return readState(['s8a']); } },
    { phase: 3, title: '讀 8B will 預測 ＋ 第一條件句', note: '老師洩題的 will ease／launches／will cancel 都在這兩頁。', href: '#/learn/s8b1',
      state: function () { return readState(['s8b1', 's8b2']); } },
    { phase: 3, title: '讀 8C–8F', note: '氣候行動（冰箱風水）、昆蟲蛋白、碳足跡、正式郵件。', href: '#/learn/s8c',
      state: function () { return readState(['s8c', 's8d', 's8e', 's8f']); } },
    { phase: 3, title: '刷 Unit 8 題庫 20 題（目標 80%）', note: '字彙、條件句、字族與課文理解。', href: '#/quiz/unit8',
      state: function () { return sessionState(function (s) { return s.unit === '8' && s.cat !== 'star'; }); } },
    { phase: 4, title: '單字卡看過 60 張', note: '用「全部」牌堆翻，忘了按忘了，隔天它會再出現。', href: '#/cards',
      state: function () { var cs = cardStats(); return { done: cs.seen >= 60, txt: '已看過 ' + cs.seen + ' / ' + cs.total + ' 張' }; } },
    { phase: 4, title: '完成一回 40 題模考（25 分鐘）', note: '交卷才看得到分數與全題解析。', href: '#/exam',
      state: function () {
        if (!S.exam.length) return { done: false, txt: '還沒考過' };
        return { done: true, txt: '已考 ' + S.exam.length + ' 次 · 最佳 ' + bestExam() + '%' };
      } },
    { phase: 4, title: '清空錯題本', note: '答對兩次會自動移除；最後剩 0 題就代表你準備好了。', href: '#/me/wrong',
      state: function () {
        var n = wrongCount();
        if (S.stats.answered < 20) return { done: false, txt: '先答至少 20 題才有意義' };
        return { done: n === 0, txt: n === 0 ? '錯題 0 題' : '待處理 ' + n + ' 題' };
      } }
  ];

  function pathStatus() {
    var steps = PATH.map(function (st, i) {
      var s = st.state();
      return { i: i, done: !!s.done, txt: s.txt, st: st };
    });
    var done = steps.filter(function (x) { return x.done; }).length;
    var next = steps.filter(function (x) { return !x.done; })[0] || null;
    return { steps: steps, done: done, total: PATH.length, next: next, pct: Math.round(100 * done / PATH.length) };
  }

  function pathHeadHtml(p, title) {
    var n = p.next;
    var nextHtml;
    if (n) {
      nextHtml = '<div class="path-next">' +
        '<div class="next-body"><div class="next-kicker">下一步 · STEP ' + pad(n.i + 1) + ' / ' + p.total + '</div>' +
        '<div class="next-title">' + esc(n.st.title) + '</div>' +
        '<div class="next-desc">' + esc(n.st.note) + '</div></div>' +
        '<a class="btn primary lg" href="' + n.st.href + '">' + (n.i === 0 ? '開始第一步 →' : '繼續 →') + '</a>' +
      '</div>';
    } else {
      nextHtml = '<div class="path-next all-done">' +
        '<div class="next-body"><div class="next-kicker">ALL DONE</div>' +
        '<div class="next-title">' + p.total + ' 步全部完成，可以去考試了。</div>' +
        '<div class="next-desc">考前再做一回模考或把錯題本翻一遍，維持手感就好。</div></div>' +
        '<a class="btn primary lg" href="#/exam">再模考一次 →</a></div>';
    }
    return '<div class="path-home-head"><div><div class="kicker mono">YOUR STUDY PATH</div><h2>' + (title || '學習路徑') + '</h2></div>' +
        '<div class="path-count"><b>' + p.done + '</b> / ' + p.total + ' 步</div></div>' +
      '<div class="prog big"><div class="prog-bar" style="width:' + p.pct + '%"></div></div>' +
      nextHtml;
  }

  function pathSummaryHtml() {
    var p = pathStatus();
    var phases = [1, 2, 3, 4].map(function (ph) {
      var arr = p.steps.filter(function (x) { return x.st.phase === ph; });
      var d = arr.filter(function (x) { return x.done; }).length;
      var cls = d === arr.length ? ' done' : (p.next && p.next.st.phase === ph ? ' cur' : '');
      return '<a class="pm-phase' + cls + '" href="#/path"><span class="pm-k">P' + ph + '</span>' +
        '<span class="pm-t">' + esc(PHASES[ph][1]) + '</span><b>' + d + '/' + arr.length + '</b></a>';
    }).join('');
    return '<section class="panel path-home">' +
      pathHeadHtml(p) +
      '<div class="pm-list">' + phases + '</div>' +
      '<div class="path-more"><a class="btn" href="#/path">看完整 ' + p.total + ' 步路徑 →</a></div>' +
      '</section>';
  }

  function renderPath() {
    var p = pathStatus();
    var blocks = [1, 2, 3, 4].map(function (ph) {
      var arr = p.steps.filter(function (x) { return x.st.phase === ph; });
      var d = arr.filter(function (x) { return x.done; }).length;
      var rows = arr.map(function (x) {
        var cls = 'step' + (x.done ? ' done' : (p.next && p.next.i === x.i ? ' next' : ''));
        return '<div class="' + cls + '">' +
          '<span class="step-num">' + (x.done ? '✓' : pad(x.i + 1)) + '</span>' +
          '<div class="step-body"><div class="step-title">' + esc(x.st.title) + '</div>' +
          '<div class="step-note">' + esc(x.st.note) + '</div>' +
          '<div class="step-state">' + esc(x.txt) + '</div></div>' +
          '<a class="btn sm' + (x.done ? '' : (p.next && p.next.i === x.i ? ' primary' : '')) + '" href="' + x.st.href + '">' + (x.done ? '複習' : (p.next && p.next.i === x.i ? '開始 →' : '先做前面的')) + '</a>' +
          '</div>';
      }).join('');
      return '<section class="phase' + (d === arr.length ? ' done' : '') + '">' +
        '<div class="phase-head"><span class="phase-num">' + PHASES[ph][0] + '</span>' +
        '<div><h3>' + esc(PHASES[ph][1]) + '</h3><p>' + esc(PHASES[ph][2]) + '</p></div>' +
        '<span class="phase-count">' + d + ' / ' + arr.length + '</span></div>' +
        '<div class="steps">' + rows + '</div></section>';
    }).join('');

    V.innerHTML =
      '<div class="block-title" style="margin-top:0"><span class="kicker">STUDY PATH</span><h2>學習路徑</h2><span class="rule"></span></div>' +
      '<p class="lede">照順序做，每一步會自動打勾：<b>讀完教材</b>、<b>刷題正確率 ≥ 80%</b>、<b>單字卡看過 60 張</b>、<b>模考交卷</b>、<b>錯題清到 0</b>。不用想現在該做什麼，看「下一步」就好。</p>' +
      '<div class="panel path-home">' + pathHeadHtml(p, '目前進度') + '</div>' +
      '<div class="path-phases">' + blocks + '</div>' +
      '<div class="lesson-nav"><a class="btn" href="#/">← 回首頁</a><span class="mono" style="font-size:11.5px;color:var(--muted)">進度存在這台裝置 · 做完一步回首頁就會看到下一步</span><a class="btn accent" href="#/quiz/star">直接刷 ★ 老師洩題 →</a></div>';
  }

  /* ---------------- countdown ---------------- */
  function countdownParts() {
    var now = Date.now();
    var start = new Date(AE.meta.examDate).getTime();
    var end = new Date(AE.meta.examEnd).getTime();
    if (now >= end) return { state: 'over', text: '考試已結束' };
    if (now >= start) return { state: 'now', text: '考試進行中 · 加油' };
    var d = start - now;
    var days = Math.floor(d / 86400e3);
    var hrs = Math.floor((d % 86400e3) / 3600e3);
    var mins = Math.floor((d % 3600e3) / 60e3);
    return { state: 'before', days: days, hrs: hrs, mins: mins };
  }

  /* ============================================================
     HOME
     ============================================================ */
  function renderHome() {
    var cd = countdownParts();
    var acc = accuracy();
    var cs = cardStats();
    var be = bestExam();
    var countHtml = '';
    if (cd.state === 'before') {
      countHtml = '<span class="count-num">' + (cd.days > 0 ? cd.days + ' 天 ' + cd.hrs + ' 小時' : cd.hrs + ' 小時 ' + cd.mins + ' 分') + '</span><span class="count-label">距考試開始</span>';
    } else {
      countHtml = '<span class="count-num">' + cd.text + '</span>';
    }

    var groups = [
      ['turn down / fit in / call off / grow up', '四個 7B 片語動詞'],
      ['absorptions / Emissions / Consumptions / Reduction', 'emission 排放 vs absorption 吸收'],
      ['cut down of → cut down on', '老師標「必考片語」'],
      ['Collect / Organize / Decorate / Demolish', '社區整理動詞'],
      ['Permit / Profit / Impact / Access', '名詞辨析'],
      ['Sustainable / Accessible / Temporary / Predictable', '形容詞辨析'],
      ['Complaint / Signature / Destination / Replacement', '名詞辨析'],
      ['Lead to / Turn off / Fill out / Pick up', '片語動詞'],
      ['Investigate / Contribute / Advertise / Postpone', '動詞辨析'],
      ['Pick up / Call off / Check out / Bring about', '片語動詞'],
      ['notify / Resolve / Consume / Expand', '動詞辨析'],
      ['Down them / Down it / Them down / It down', '可分離片語代名詞位置'],
      ['Will ease / Eases / Worsening / Will worsen', 'ease vs worsen'],
      ['hang up on / Hang out with / Hang back from / Hang on to', '四個 hang 片語'],
      ['unless / So / Although / Since', '連接詞'],
      ['At / On / For / In', '介系詞'],
      ['Launches / Launching / Will cancel / Cancels', '第一條件句']
    ];
    var groupChips = groups.map(function (g) {
      return '<div class="panel" style="padding:13px 15px;box-shadow:none;border-color:var(--line-soft)"><div class="mono" style="font-size:11px;color:var(--accent);letter-spacing:.04em">' + esc(g[0]) + '</div><div style="font-size:13px;color:var(--muted);margin-top:3px">' + esc(g[1]) + '</div></div>';
    }).join('');

    V.innerHTML =
      '<section class="hero">' +
        '<div class="hero-copy">' +
          '<p class="eyebrow">ADVANCED ENGLISH · FINAL EXAM · 2026 FALL</p>' +
          '<h1 class="hero-title">Unit <span class="serif-num">7·8</span>' +
            '<span class="cn"><span class="hl">滿分衝刺</span>站</span>' +
          '</h1>' +
          '<p class="hero-lede">範圍就這兩個單元：<b>Unit 7 Cities and Communities</b>、<b>Unit 8 Lifestyle Choices</b>。先把老師上課念的 <b>16 組選項</b>讀熟（那幾乎就是考卷），再用單字卡、刷題、40 題模考把錯的補到零。</p>' +
          '<div class="cta-row">' +
            '<a class="btn primary lg" href="#/path">從學習路徑開始 →</a>' +
            '<button class="btn lg" data-go="#/quiz/star">★ 先刷老師洩題</button>' +
            '<a class="btn lg" href="#/learn/teacher">讀 16 組選項解析</a>' +
          '</div>' +
        '</div>' +
        '<aside class="hero-side">' +
          '<div class="ticket">' +
            '<div class="ticket-top"><b>ADMISSION TICKET</b><span>期末考 · 准考證</span></div>' +
            '<div class="ticket-row"><span class="ticket-k">DATE</span><span class="ticket-v">12 / 21 週一</span></div>' +
            '<div class="ticket-row"><span class="ticket-k">TIME</span><span class="ticket-v">16:10 – 17:20<small>70 分鐘</small></span></div>' +
            '<div class="ticket-row"><span class="ticket-k">ROOM</span><span class="ticket-v">上課教室</span></div>' +
            '<div class="ticket-row"><span class="ticket-k">SCOPE</span><span class="ticket-v">Unit 7 · Unit 8</span></div>' +
            '<div class="ticket-row"><span class="ticket-k">BRING</span><span class="ticket-v">2B 鉛筆</span></div>' +
            '<div class="ticket-count" id="countBox">' + countHtml + '</div>' +
            '<div class="barcode"></div>' +
          '</div>' +
        '</aside>' +
      '</section>' +

      pathSummaryHtml() +

      '<section class="stats">' +
        '<div class="stat"><div class="stat-num">' + (acc === null ? '—' : acc + '<small>%</small>') + '</div><div class="stat-label">刷題正確率</div></div>' +
        '<div class="stat"><div class="stat-num">' + S.stats.answered + '</div><div class="stat-label">累計答題數</div></div>' +
        '<div class="stat"><div class="stat-num">' + cs.mastered + '<small>/' + cs.total + '</small></div><div class="stat-label">單字已掌握</div></div>' +
        '<div class="stat"><div class="stat-num">' + (be === null ? '—' : be + '<small>%</small>') + '</div><div class="stat-label">模考最佳成績</div></div>' +
      '</section>' +

      '<div class="block-title"><span class="kicker">THE TEACHER\'S LIST</span><h2>老師 12/19 念的 16 組選項</h2><span class="rule"></span></div>' +
      '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;margin-bottom:16px">' + groupChips + '</div>' +
      '<p class="mono" style="font-size:11.5px;color:var(--muted)">※ 老師把「cut down on」寫成「cut down of」，正確介系詞是 <b>on</b>；課本 8B 圖表題第 2 題你圈錯（答案應為 amount of fat）、7B 第 2 題也圈錯（Tokyo 是 less attractive）——解析頁有說明。</p>' +

      '<div class="block-title"><span class="kicker">GAME PLAN</span><h2>考前 72 小時怎麼讀</h2><span class="rule"></span></div>' +
      '<div class="two-col">' +
        '<div class="panel">' +
          '<h3>倒數衝刺表</h3>' +
          '<ul class="plan">' +
            '<li><span class="when">12/19 今晚</span><div><b>教材 14 頁掃一遍（約 40 分）。</b>先讀「老師洩題 16 組」，把不會的選項組記在紙上；接著刷 ★ 老師洩題 68 題，錯的看解析。</div></li>' +
            '<li><span class="when">12/20 上午</span><div><b>單字卡全部翻一輪。</b>7B 片語動詞兩頁＋8B 條件句兩頁必須熟的；刷 Unit 7／Unit 8 題庫各 30 題。</div></li>' +
            '<li><span class="when">12/20 下午</span><div><b>做一回 40 題模考（計時 25 分）。</b>交卷後把每一題的解析讀完，錯的題目按「重練答錯的」。</div></li>' +
            '<li><span class="when">12/20 晚上</span><div><b>只看錯題本。</b>錯題本清空才算過關；再看一次「可分離片語代名詞位置」和「if 子句現在式」兩個必考點。</div></li>' +
            '<li><span class="when">12/21 考前</span><div><b>只看兩樣：</b>老師 16 組選項表＋錯題本；做 10 題★熱身。16:10 考試，記得帶 <b>2B 鉛筆</b>。</div></li>' +
          '</ul>' +
        '</div>' +
        '<div class="panel">' +
          '<h3>考場檢查表</h3>' +
          '<ul class="checklist">' +
            '<li>2B 鉛筆（劃卡用，記得帶橡皮擦）</li>' +
            '<li>12/21（一）16:10–17:20，上課教室</li>' +
            '<li>12/28 全校教室不開放，當天不上課</li>' +
            '<li>範圍 Unit 7、Unit 8</li>' +
            '<li>題目是選擇題：先看空格前後的字（介系詞、時態、主詞單複數）</li>' +
            '<li>片語動詞看到代名詞 it / them → 一定放中間（turn it down）</li>' +
            '<li>if 子句用現在式、主要子句用 will + 原形</li>' +
            '<li>時間分配：70 分鐘，一題不要超過 1 分鐘，不確定的先做記號</li>' +
          '</ul>' +
        '</div>' +
      '</div>' +

      '<div class="block-title"><span class="kicker">QUICK STATS</span><h2>網站裡有什麼</h2><span class="rule"></span></div>' +
      '<div class="two-panel">' +
        '<div class="panel"><h3>內容一覽</h3><ul class="mini-list">' +
          '<li><span>教材講義</span><b>' + AE.sections.length + ' 頁</b></li>' +
          '<li><span>單字卡（含老師補充）</span><b>' + AE.vocab.length + ' 張</b></li>' +
          '<li><span>選擇題題庫</span><b>' + AE.quiz.length + ' 題</b></li>' +
          '<li><span>其中 ★ 老師洩題</span><b>' + AE.quiz.filter(function (q) { return q.star; }).length + ' 題</b></li>' +
          '<li><span>模考（25 分鐘）</span><b>40 題</b></li>' +
          '<li><span>詞族表</span><b>' + AE.families.length + ' 族</b></li>' +
        '</ul></div>' +
        '<div class="panel"><h3>你的進度</h3><ul class="mini-list">' +
          '<li><span>答對率</span><b>' + (acc === null ? '—' : acc + '%') + '</b></li>' +
          '<li><span>答題數</span><b>' + S.stats.answered + ' 題</b></li>' +
          '<li><span>單字看過</span><b>' + cs.seen + ' / ' + cs.total + '</b></li>' +
          '<li><span>單字已掌握</span><b>' + cs.mastered + ' / ' + cs.total + '</b></li>' +
          '<li><span>錯題本待處理</span><b>' + wrongCount() + ' 題</b></li>' +
          '<li><span>模考次數</span><b>' + S.exam.length + ' 次</b></li>' +
        '</ul><div style="margin-top:14px"><a class="btn sm" href="#/me">打開我的學習紀錄 →</a></div></div>' +
      '</div>';
  }

  /* ============================================================
     LEARN
     ============================================================ */
  function renderLearn(arg) {
    var idx = 0;
    for (var i = 0; i < AE.sections.length; i++) if (AE.sections[i].id === arg) idx = i;
    var sec = AE.sections[idx];

    var side = AE.sections.map(function (s, i) {
      return '<a class="side-item' + (i === idx ? ' on' : '') + (S.read[s.id] ? ' done' : '') + '" href="#/learn/' + s.id + '">' +
        '<span class="side-num">' + esc(s.num) + '</span>' +
        '<span class="side-name">' + esc(s.title) + (s.star ? ' <span class="mini-star">★</span>' : '') + '</span></a>';
    }).join('');

    V.innerHTML =
      '<div class="learn-wrap">' +
        '<aside class="side"><p class="side-title">SYLLABUS · ' + AE.sections.length + ' LESSONS</p><nav class="side-list">' + side + '</nav></aside>' +
        '<article class="lesson">' +
          '<header class="lesson-head">' +
            '<div class="lesson-meta"><span class="lesson-num">' + esc(sec.num) + '</span>' +
              (sec.star ? '<span class="star-badge">★ 老師洩題重點</span>' : '') +
              '<span class="chip" style="cursor:default;pointer-events:none">' + (sec.unit === 'both' ? 'Unit 7 · 8' : 'Unit ' + sec.unit) + '</span>' +
              (S.read[sec.id] ? '<span class="readmark">已讀 ✓</span>' : '<span class="readmark">讀完自動打勾</span>') +
            '</div>' +
            '<h1 class="lesson-title">' + esc(sec.title) + '</h1>' +
            '<p class="lesson-sub">' + esc(sec.sub) + '</p>' +
            '<div class="aim"><b>考試重點</b>' + esc(sec.aim) + '</div>' +
          '</header>' +
          '<div class="prose">' + renderBlocks(sec.blocks) + '</div>' +
          '<div class="lesson-nav">' +
            (idx > 0 ? '<a class="btn" href="#/learn/' + AE.sections[idx - 1].id + '">← ' + esc(AE.sections[idx - 1].num) + ' ' + esc(AE.sections[idx - 1].title) + '</a>' : '<span></span>') +
            '<div style="display:flex;gap:10px;flex-wrap:wrap">' +
              '<a class="btn accent" href="#/quiz/' + (sec.id === 'teacher' ? 'star' : (sec.unit === '7' ? 'unit7' : (sec.unit === '8' ? 'unit8' : 'all'))) + '">測驗這個單元 →</a>' +
              (idx < AE.sections.length - 1 ? '<a class="btn primary" href="#/learn/' + AE.sections[idx + 1].id + '">下一頁 →</a>' : '') +
            '</div>' +
          '</div>' +
        '</article>' +
      '</div>';

    if (!S.read[sec.id]) { S.read[sec.id] = Date.now(); save(); }
  }

  function renderBlocks(blocks) {
    var out = '';
    blocks.forEach(function (b) {
      if (b.t === 'p') out += '<p>' + b.x + '</p>';
      else if (b.t === 'h') out += '<h3>' + esc(b.x) + '</h3>';
      else if (b.t === 'list') out += '<ul>' + b.items.map(function (it) { return '<li>' + it + '</li>'; }).join('') + '</ul>';
      else if (b.t === 'ex') {
        out += '<div class="ex">' + b.items.map(function (it) {
          return '<div class="ex-item"><div class="ex-en">' + it[0] + '</div><div class="ex-zh">' + it[1] + '</div></div>';
        }).join('') + '</div>';
      }
      else if (b.t === 'trap') out += '<div class="trap">' + b.x + '</div>';
      else if (b.t === 'note') out += '<div class="note">' + b.x + '</div>';
      else if (b.t === 'table') {
        out += '<div class="tbl-wrap"><table class="tbl"><thead><tr>' +
          b.head.map(function (h) { return '<th>' + h + '</th>'; }).join('') +
          '</tr></thead><tbody>' +
          b.rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') +
          '</tbody></table></div>';
      }
      else if (b.t === 'vocab') {
        b.secs.forEach(function (secName) {
          var list = AE.vocab.filter(function (v) { return v.sec === secName; });
          if (!list.length) return;
          out += '<div class="tbl-wrap"><table class="tbl vocab"><thead><tr><th>字</th><th>中文</th><th>例句</th><th>出處</th></tr></thead><tbody>' +
            list.map(function (v) {
              return '<tr>' +
                '<td>' + esc(v.en) + (v.star ? ' <span class="star-badge">★</span>' : '') + '</td>' +
                '<td>' + esc(v.zh) + ' <span class="pos">' + esc(v.pos) + '</span></td>' +
                '<td>' + esc(v.ex) + '<span class="vex">' + esc(v.exzh) + '</span></td>' +
                '<td><span class="opt">' + esc(v.sec) + '</span></td></tr>';
            }).join('') + '</tbody></table></div>';
        });
      }
    });
    return out;
  }

  /* ============================================================
     CARDS
     ============================================================ */
  var cardMode = 'all';
  var deck = [];
  var deckIdx = 0;
  var cardFlipped = false;

  function buildDeck() {
    var list = AE.vocab.filter(cardFilterFor);
    function dueOf(v) { var c = S.cards[v.id]; return c && c.due ? c.due : 0; }
    function boxOf(v) { var c = S.cards[v.id]; return c ? (c.box || 0) : -1; }
    list.sort(function (a, b) {
      var da = dueOf(a), db = dueOf(b);
      var ua = da === 0 ? 0 : 1, ub = db === 0 ? 0 : 1;
      if (ua !== ub) return ua - ub;
      if (ua === 1 && da !== db) return da - db;
      return boxOf(a) - boxOf(b);
    });
    deck = list; deckIdx = 0; cardFlipped = false;
  }

  function cardFilterFor(v) {
    if (cardMode === 'u7') return /^7/.test(v.sec) || v.sec === 'CS3';
    if (cardMode === 'u8') return /^8/.test(v.sec);
    if (cardMode === 'star') return v.star;
    if (cardMode === 'weak') { var c = S.cards[v.id]; return !c || !c.seen || (c.box || 0) < 2; }
    return true;
  }

  function renderCards() {
    V.innerHTML =
      '<div class="cards-page">' +
        '<div class="block-title" style="margin-top:0"><span class="kicker">FLASHCARDS</span><h2>單字卡</h2><span class="rule"></span></div>' +
        '<div class="deck-bar">' +
          '<div class="chips" id="deckChips">' +
            '<button class="chip' + (cardMode === 'all' ? ' on' : '') + '" data-deck="all">全部 ' + AE.vocab.length + '</button>' +
            '<button class="chip' + (cardMode === 'u7' ? ' on' : '') + '" data-deck="u7">Unit 7</button>' +
            '<button class="chip' + (cardMode === 'u8' ? ' on' : '') + '" data-deck="u8">Unit 8</button>' +
            '<button class="chip star' + (cardMode === 'star' ? ' on' : '') + '" data-deck="star">老師洩題</button>' +
            '<button class="chip' + (cardMode === 'weak' ? ' on' : '') + '" data-deck="weak">不熟的</button>' +
          '</div>' +
        '</div>' +
        '<div id="deckHost"></div>' +
      '</div>';
    buildDeck();
    paintDeck();
  }

  function paintDeck() {
    var host = document.getElementById('deckHost');
    if (!host) return;
    if (!deck.length) {
      host.innerHTML = '<div class="empty"><h3>這個牌堆現在是空的</h3><p>切換上面的分類，或先把「不熟的」以外的卡片練過一輪。</p><button class="btn primary" data-deck="all">看全部單字卡</button></div>';
      return;
    }
    if (deckIdx >= deck.length) {
      var cs = cardStats();
      host.innerHTML = '<div class="empty"><h3>這一輪翻完了 🎉</h3><p>已掌握 ' + cs.mastered + ' / ' + cs.total + ' 張 · 已看過 ' + cs.seen + ' 張</p>' +
        '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><button class="btn primary" data-deck="again">再練一輪</button><a class="btn" href="#/quiz/vocab">去刷單字題 →</a></div></div>';
      return;
    }
    var v = deck[deckIdx];
    var c = S.cards[v.id] || { box: 0, seen: 0 };
    var pct = Math.round(100 * deckIdx / deck.length);
    host.innerHTML =
      '<div class="deck-info" style="margin-bottom:6px;display:flex;justify-content:space-between"><span>第 ' + (deckIdx + 1) + ' / ' + deck.length + ' 張</span><span>' + (BOX_LABEL[c.box || 0] || '新卡') + ' · ' + esc(v.sec) + '</span></div>' +
      '<div class="prog"><div class="prog-bar" style="width:' + pct + '%"></div></div>' +
      '<div class="flash' + (cardFlipped ? ' flipped' : '') + '" id="flashCard" tabindex="0" role="button" aria-label="翻面">' +
        '<div class="flash-inner">' +
          '<div class="flash-face flash-front">' +
            '<div class="flash-top"><span class="flash-pos">' + esc(v.pos) + '</span>' + (v.star ? '<span class="star-badge">★ 老師洩題</span>' : '<span class="flash-sec">' + esc(v.sec) + '</span>') + '</div>' +
            '<div class="flash-en">' + esc(v.en) + '</div>' +
            '<button class="speak" data-say="' + esc(v.en) + '" type="button">🔊 聽發音</button>' +
            '<div class="flash-hint">點卡片看中文 &amp; 例句 · 空白鍵翻面</div>' +
          '</div>' +
          '<div class="flash-face flash-back">' +
            '<div class="flash-top"><span class="flash-pos">' + esc(v.en) + '</span><span class="flash-sec">' + esc(v.sec) + '</span></div>' +
            '<div class="flash-zh">' + esc(v.zh) + '</div>' +
            '<div class="flash-ex">' + esc(v.ex) + '</div>' +
            '<div class="flash-exzh">' + esc(v.exzh) + '</div>' +
            '<div class="flash-hint">你剛剛是「忘了」「還好」還是「記住了」？</div>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="card-ctrl">' +
        '<button class="srs-btn b0" data-srs="0" type="button">忘了<small>1 · 等等再出現</small></button>' +
        '<button class="srs-btn b1" data-srs="1" type="button">還好<small>2 · 15 分鐘後</small></button>' +
        '<button class="srs-btn b2" data-srs="2" type="button">記住了<small>3 · 明天再複習</small></button>' +
      '</div>';
  }

  function gradeCard(kind) {
    if (!deck.length || deckIdx >= deck.length) return;
    var v = deck[deckIdx];
    var c = S.cards[v.id] || { box: 0, seen: 0, due: 0 };
    c.seen = (c.seen || 0) + 1;
    if (kind === 0) { c.box = 0; c.due = Date.now() + INTERVALS[0]; }
    else if (kind === 1) { c.box = Math.min(4, (c.box || 0) + 1); c.due = Date.now() + INTERVALS[c.box]; }
    else { c.box = Math.min(4, (c.box || 0) + 2); c.due = Date.now() + INTERVALS[c.box]; }
    c.t = Date.now();
    S.cards[v.id] = c;
    save();
    deckIdx++; cardFlipped = false;
    paintDeck();
  }

  /* ============================================================
     QUIZ
     ============================================================ */
  var QCFG = { cat: 'all', unit: 'all', count: 20 };
  var QS = null;

  function filterQuiz(cat, unit) {
    return AE.quiz.filter(function (q) {
      if (cat === 'star' && !q.star) return false;
      if (cat === 'wrong') { if (!S.wrong[q.id]) return false; }
      if (cat !== 'all' && cat !== 'star' && cat !== 'wrong' && q.cat !== cat) return false;
      if (unit === '7' && q.unit !== '7' && q.unit !== 'both') return false;
      if (unit === '8' && q.unit !== '8' && q.unit !== 'both') return false;
      return true;
    });
  }

  function renderQuizSetup(arg) {
    if (arg) {
      if (arg === 'star' || arg === 'wrong' || CAT_LABEL[arg]) QCFG.cat = arg;
      if (arg === 'unit7') { QCFG.unit = '7'; QCFG.cat = 'all'; }
      if (arg === 'unit8') { QCFG.unit = '8'; QCFG.cat = 'all'; }
    }
    var pool = filterQuiz(QCFG.cat, QCFG.unit);
    var wrongN = wrongCount();

    var cats = [
      ['all', '全部題庫'], ['star', '★ 老師洩題'], ['wrong', '錯題本 (' + wrongN + ')'],
      ['vocab', '單字'], ['phrase', '片語'], ['grammar', '文法'], ['wordform', '字族'], ['reading', '課文理解']
    ];
    var units = [['all', 'Unit 7 + 8'], ['7', '只練 Unit 7'], ['8', '只練 Unit 8']];
    var counts = [[10, '10 題'], [20, '20 題'], [30, '30 題'], [999, '全部 (' + pool.length + ')']];

    V.innerHTML =
      '<div class="quiz-setup">' +
        '<div class="block-title" style="margin-top:0"><span class="kicker">DRILL</span><h2>刷題</h2><span class="rule"></span></div>' +
        '<p>選範圍與題數，答完一題立刻看解析；答錯的會自動收進「錯題本」，答對兩次才會自動移除。鍵盤 <span class="kbd">1</span>–<span class="kbd">4</span> 選答案、<span class="kbd">Enter</span> 下一題。</p>' +
        '<div class="panel">' +
          '<div class="setup-row"><div class="setup-label"><span>CATEGORY · 題型</span></div><div class="chips" id="catChips">' +
            cats.map(function (c) { return '<button class="chip' + (QCFG.cat === c[0] ? ' on' : '') + (c[0] === 'star' ? ' star' : '') + '" data-cat="' + c[0] + '">' + esc(c[1]) + '</button>'; }).join('') +
          '</div></div>' +
          '<div class="setup-row"><div class="setup-label"><span>UNIT · 單元</span></div><div class="chips" id="unitChips">' +
            units.map(function (u) { return '<button class="chip' + (QCFG.unit === u[0] ? ' on' : '') + '" data-unit="' + u[0] + '">' + u[1] + '</button>'; }).join('') +
          '</div></div>' +
          '<div class="setup-row"><div class="setup-label"><span>LENGTH · 題數</span></div><div class="chips" id="countChips">' +
            counts.map(function (c) { return '<button class="chip' + (QCFG.count === c[0] ? ' on' : '') + '" data-count="' + c[0] + '">' + (c[0] === 999 ? '全部' : c[1]) + '</button>'; }).join('') +
          '</div></div>' +
          '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;border-top:1.5px dashed var(--line);padding-top:16px">' +
            '<div class="mono" style="font-size:12px;color:var(--muted)">目前篩選出 <b style="color:var(--ink)">' + pool.length + '</b> 題' + (pool.length === 0 ? '（這個條件下沒有題目）' : '') + '</div>' +
            '<button class="btn primary lg" id="startQuiz"' + (pool.length ? '' : ' disabled') + '>開始刷題 →</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    // attach
    document.getElementById('catChips').addEventListener('click', function (e) {
      var b = e.target.closest('[data-cat]'); if (!b) return;
      QCFG.cat = b.getAttribute('data-cat'); renderQuizSetup();
    });
    document.getElementById('unitChips').addEventListener('click', function (e) {
      var b = e.target.closest('[data-unit]'); if (!b) return;
      QCFG.unit = b.getAttribute('data-unit'); renderQuizSetup();
    });
    document.getElementById('countChips').addEventListener('click', function (e) {
      var b = e.target.closest('[data-count]'); if (!b) return;
      QCFG.count = parseInt(b.getAttribute('data-count'), 10); renderQuizSetup();
    });
    document.getElementById('startQuiz').addEventListener('click', function () {
      startQuiz(filterQuiz(QCFG.cat, QCFG.unit), QCFG.count);
    });
  }

  function startQuiz(list, count, opts) {
    opts = opts || {};
    if (!list.length) { toast('沒有符合的題目'); return; }
    var qs = shuffle(list);
    if (count && count < qs.length) qs = qs.slice(0, count);
    QS = { list: qs, idx: 0, answers: new Array(qs.length).fill(null), correct: 0, streak: 0, mode: opts.mode || 'quiz' };
    if (location.hash.indexOf('#/quiz') !== 0) history.replaceState(null, '', '#/quiz');
    setNav('quiz');
    renderQuizPlay();
  }

  function renderQuizPlay() {
    if (!QS) { location.hash = '#/quiz'; return; }
    if (QS.idx >= QS.list.length) { renderQuizResult(); return; }
    var q = QS.list[QS.idx];
    var given = QS.answers[QS.idx];
    var answered = given !== null;
    var letters = ['A', 'B', 'C', 'D'];
    var optsHtml = q.o.map(function (o, i) {
      var cls = 'opt';
      if (answered) {
        if (i === q.a) cls += ' correct';
        else if (i === given) cls += ' wrong';
        else cls += ' dim';
      }
      return '<button class="' + cls + '" data-opt="' + i + '"' + (answered ? ' disabled' : '') + '>' +
        '<span class="opt-key">' + letters[i] + '</span><span class="opt-txt">' + esc(o) + '</span>' +
        (answered && i === q.a ? '<span class="mark">✓ 正解</span>' : '') +
        (answered && i === given && i !== q.a ? '<span class="mark">✗</span>' : '') +
        '</button>';
    }).join('');

    var explainHtml = '';
    if (answered) {
      var ok = given === q.a;
      explainHtml = '<div class="explain ' + (ok ? 'ok' : 'bad') + '">' +
        '<div class="explain-h">' + (ok ? '✓ 答對了' : '✗ 答錯了 · 正解 ' + letters[q.a] + '. ' + esc(q.o[q.a])) + '</div>' +
        '<div class="explain-body">' + esc(q.e) + '</div></div>';
    }

    V.innerHTML =
      '<div class="qcard" id="qcard">' +
        '<div class="qtop">' +
          '<div class="qmeta">' +
            (q.star ? '<span class="star-badge">★ 老師洩題</span>' : '') +
            '<span class="chip" style="cursor:default;pointer-events:none">' + esc(catOf(q)) + '</span>' +
            '<span class="chip" style="cursor:default;pointer-events:none">' + unitTag(q) + '</span>' +
          '</div>' +
          '<span class="qcount">' + pad(QS.idx + 1) + ' / ' + pad(QS.list.length) + ' · 已對 ' + QS.correct + '</span>' +
          '<button class="btn ghost sm" id="quitQuiz" type="button" style="padding:2px 8px;font-size:11px">退出</button>' +
        '</div>' +
        '<div class="qtext">' + blankHtml(q.q) + '</div>' +
        '<div class="opts" id="opts">' + optsHtml + '</div>' +
        explainHtml +
        '<div class="qfoot">' +
          '<span class="qstreak">連對 <b>' + QS.streak + '</b> 題</span>' +
          (answered ? '<button class="btn primary" id="nextQ">' + (QS.idx === QS.list.length - 1 ? '看成績 →' : '下一題 →') + '</button>' : '<span class="mono" style="font-size:11px;color:var(--muted)">點選或按 1–4 作答</span>') +
        '</div>' +
      '</div>';

    var host = document.getElementById('opts');
    if (!answered) {
      host.addEventListener('click', function (e) {
        var b = e.target.closest('[data-opt]'); if (!b) return;
        answerQuiz(parseInt(b.getAttribute('data-opt'), 10));
      });
    }
    var nx = document.getElementById('nextQ');
    if (nx) nx.addEventListener('click', nextQuiz);
    var qt = document.getElementById('quitQuiz');
    if (qt) qt.addEventListener('click', function () {
      if (!window.confirm('要退出這一輪嗎？目前的作答進度不會被儲存（已答的統計與錯題已記錄）。')) return;
      QS = null; history.replaceState(null, '', '#/quiz'); renderQuizSetup();
    });
    var card = document.getElementById('qcard');
    if (card && !answered) card.scrollIntoView({ block: 'start', behavior: 'instant' });
  }

  function answerQuiz(choice) {
    if (!QS) return;
    if (QS.answers[QS.idx] !== null) return;
    var q = QS.list[QS.idx];
    QS.answers[QS.idx] = choice;
    var ok = choice === q.a;
    S.stats.answered++;
    if (!S.stats.byCat[q.cat]) S.stats.byCat[q.cat] = { n: 0, c: 0 };
    S.stats.byCat[q.cat].n++;
    if (ok) {
      S.stats.correct++; S.stats.byCat[q.cat].c++;
      QS.correct++; QS.streak++;
      S.bestStreak = Math.max(S.bestStreak || 0, QS.streak);
      if (S.wrong[q.id]) {
        var w = S.wrong[q.id];
        w.ok = (w.ok || 0) + 1;
        if (w.ok >= 2) { delete S.wrong[q.id]; toast('已答對兩次，從錯題本移除'); }
      }
    } else {
      QS.streak = 0;
      var w2 = S.wrong[q.id] || { n: 0, ok: 0 };
      w2.n = (w2.n || 0) + 1; w2.ok = 0; w2.last = choice; w2.t = Date.now();
      S.wrong[q.id] = w2;
    }
    save();
    renderQuizPlay();
  }

  function nextQuiz() {
    if (!QS) return;
    QS.idx++;
    if (QS.idx >= QS.list.length) renderQuizResult();
    else renderQuizPlay();
  }

  function renderQuizResult() {
    var total = QS.list.length;
    var correct = QS.correct;
    var pct = total ? Math.round(100 * correct / total) : 0;
    // breakdown
    var by = {};
    QS.list.forEach(function (q, i) {
      var k = catOf(q);
      if (!by[k]) by[k] = { n: 0, c: 0 };
      by[k].n++;
      if (QS.answers[i] === q.a) by[k].c++;
    });
    var bdHtml = Object.keys(by).map(function (k) {
      var p = Math.round(100 * by[k].c / by[k].n);
      return '<div class="bd-row"><span class="bd-name">' + esc(k) + '</span><div class="bd-bar"><i style="width:' + p + '%"></i></div><span class="bd-num">' + by[k].c + '/' + by[k].n + '</span></div>';
    }).join('');

    var wrongItems = [];
    QS.list.forEach(function (q, i) { if (QS.answers[i] !== q.a) wrongItems.push({ q: q, given: QS.answers[i] }); });
    var letters = ['A', 'B', 'C', 'D'];
    var wlHtml = wrongItems.length ? wrongItems.map(function (it) {
      var q = it.q;
      return '<div class="wq"><div class="wq-q">' + filledHtml(q.q, q.o[q.a]) + '</div>' +
        '<div class="wq-a">' +
        (it.given === null || it.given === undefined ? '<span class="bad">未作答</span>' : '你的答案：<span class="bad">' + letters[it.given] + '. ' + esc(q.o[it.given]) + '</span>') +
        ' ／ 正解：<span class="good">' + letters[q.a] + '. ' + esc(q.o[q.a]) + '</span>' +
        '<span class="exp">' + esc(q.e) + '</span></div></div>';
    }).join('') : '<div class="empty" style="padding:28px 16px"><h3>零錯誤，漂亮。</h3><p>這輪全部答對。要不要直接做一回模考？</p></div>';

    S.sessions.unshift({ t: Date.now(), total: total, correct: correct, mode: 'quiz', cat: QCFG.cat, unit: QCFG.unit });
    if (S.sessions.length > 40) S.sessions = S.sessions.slice(0, 40);
    save();

    var verdict = pct >= 95 ? '滿分等級，可以去考試了。' : (pct >= 85 ? '很穩，把錯的再看一遍就夠了。' : (pct >= 70 ? '還行，錯題按下去重練到零為止。' : '先回去讀教材的重點頁，再回來刷。'));
    V.innerHTML =
      '<div class="result">' +
        '<div class="result-top">' +
          '<div class="score-big">' + pct + '<small>%</small></div>' +
          '<div class="score-sub"><h3>' + correct + ' / ' + total + ' 題' + '</h3><p>' + verdict + '</p>' +
            '<div style="margin-top:12px" class="res-actions">' +
              (wrongItems.length ? '<button class="btn primary sm" id="redoWrong">重練答錯的 ' + wrongItems.length + ' 題</button>' : '') +
              '<button class="btn sm" id="againBtn">用同樣條件再一輪</button>' +
              '<button class="btn sm" id="toSetup">換範圍</button>' +
              '<a class="btn sm accent" href="#/path">學習路徑 →</a>' +
              '<a class="btn sm" href="#/exam">去模考 →</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="panel breakdown"><h3>各題型表現</h3>' + bdHtml + '</div>' +
        '<div class="block-title"><span class="kicker">REVIEW</span><h2>' + (wrongItems.length ? '答錯的 ' + wrongItems.length + ' 題' : '全部答對') + '</h2><span class="rule"></span></div>' +
        '<div class="wrong-list">' + wlHtml + '</div>' +
      '</div>';

    var rw = document.getElementById('redoWrong');
    if (rw) rw.addEventListener('click', function () { startQuiz(wrongItems.map(function (it) { return it.q; }), 999); });
    document.getElementById('againBtn').addEventListener('click', function () {
      startQuiz(filterQuiz(QCFG.cat, QCFG.unit), QCFG.count);
    });
    document.getElementById('toSetup').addEventListener('click', function () {
      QS = null; history.replaceState(null, '', '#/quiz'); renderQuizSetup();
    });
  }

  /* ============================================================
     EXAM
     ============================================================ */
  var EX = null;

  function renderExamSetup() {
    var starN = AE.quiz.filter(function (q) { return q.star; }).length;
    var best = bestExam();
    V.innerHTML =
      '<div class="quiz-setup">' +
        '<div class="block-title" style="margin-top:0"><span class="kicker">MOCK EXAM</span><h2>模擬考</h2><span class="rule"></span></div>' +
        '<p>40 題、25 分鐘，交卷前看不到對錯，交卷後才有分數、各題型分析與每一題的解析。題目從老師洩題（14 題）＋兩個單元題庫（26 題）隨機抽出，每次都不一樣。</p>' +
        '<div class="two-panel">' +
          '<div class="panel"><h3>規則</h3><ul class="mini-list">' +
            '<li><span>題數</span><b>40 題</b></li>' +
            '<li><span>時間</span><b>25 分鐘</b></li>' +
            '<li><span>★ 老師洩題</span><b>14 題</b></li>' +
            '<li><span>Unit 7 / Unit 8</span><b>26 題</b></li>' +
            '<li><span>交卷</span><b>未答視為錯</b></li>' +
            '<li><span>歷史最佳</span><b>' + (best === null ? '—' : best + '%') + '</b></li>' +
          '</ul></div>' +
          '<div class="panel"><h3>考前提醒</h3>' +
            '<p style="margin:0 0 12px;font-size:14px;color:var(--ink-2)">正式考試 70 分鐘，這裡只給 25 分鐘練「看到題目马上判斷」的速度。卡住超過 45 秒的先選一個、做記號，最後再回來。</p>' +
            '<p style="margin:0 0 16px;font-size:14px;color:var(--ink-2)">交卷後按「重練這 40 題」可以把整份再刷一次，錯的會自動進錯題本。</p>' +
            '<button class="btn primary lg" id="startExam">開始模考 →</button>' +
          '</div>' +
        '</div>' +
        (S.exam.length ? '<div class="panel" style="margin-top:18px"><h3>做過的模考</h3>' + S.exam.slice(0, 5).map(function (e) { return '<div class="exam-row"><span class="mono">' + new Date(e.ts).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) + '</span><span class="mono">' + e.secs + ' 秒</span><b>' + e.score + '/' + e.total + '</b></div>'; }).join('') + '</div>' : '') +
      '</div>';
    document.getElementById('startExam').addEventListener('click', startExam);
  }

  function startExam() {
    var stars = shuffle(AE.quiz.filter(function (q) { return q.star; })).slice(0, 14);
    var rest = shuffle(AE.quiz.filter(function (q) { return !q.star; })).slice(0, 26);
    var list = shuffle(stars.concat(rest));
    EX = {
      list: list, idx: 0, answers: new Array(list.length).fill(null),
      startTs: Date.now(), limit: 25 * 60, remaining: 25 * 60, submitted: false, wrap: 0
    };
    renderExamPlay();
    EX.timerId = setInterval(function () {
      if (!EX || EX.submitted) return;
      EX.remaining--;
      var t = document.getElementById('timer');
      if (t) {
        t.textContent = fmtClock(EX.remaining);
        if (EX.remaining <= 300) t.classList.add('warn');
      }
      if (EX.remaining <= 0) { toast('時間到，自動交卷'); submitExam(true); }
    }, 1000);
    timers.push(EX.timerId);
  }

  function renderExamPlay() {
    if (!EX || EX.submitted) return;
    var q = EX.list[EX.idx];
    var given = EX.answers[EX.idx];
    var letters = ['A', 'B', 'C', 'D'];
    var answeredN = EX.answers.filter(function (x) { return x !== null; }).length;

    var qnav = EX.list.map(function (qq, i) {
      var cls = EX.answers[i] !== null ? 'done' : '';
      if (i === EX.idx) cls += ' cur';
      return '<button class="' + cls + '" data-jump="' + i + '">' + (i + 1) + '</button>';
    }).join('');

    var optsHtml = q.o.map(function (o, i) {
      var cls = 'opt' + (given === i ? ' sel' : '');
      return '<button class="' + cls + '" data-eopt="' + i + '"><span class="opt-key">' + letters[i] + '</span><span class="opt-txt">' + esc(o) + '</span></button>';
    }).join('');

    V.innerHTML =
      '<div class="exam-bar">' +
        '<div><div class="timer" id="timer">' + fmtClock(EX.remaining) + '</div><div class="exam-info">TIME LEFT · 25 MIN MOCK</div></div>' +
        '<div class="exam-info">已回答 ' + answeredN + ' / ' + EX.list.length + ' · 第 ' + (EX.idx + 1) + ' 題</div>' +
        '<button class="btn sm accent" id="submitExam" style="box-shadow:none">交卷</button>' +
      '</div>' +
      '<div class="qnav" id="qnav">' + qnav + '</div>' +
      '<div class="qcard">' +
        '<div class="qtop"><div class="qmeta">' +
          (q.star ? '<span class="star-badge">★ 老師洩題</span>' : '') +
          '<span class="chip" style="cursor:default;pointer-events:none">' + esc(catOf(q)) + '</span>' +
          '<span class="chip" style="cursor:default;pointer-events:none">' + unitTag(q) + '</span>' +
        '</div><span class="qcount">' + pad(EX.idx + 1) + ' / ' + pad(EX.list.length) + '</span></div>' +
        '<div class="qtext">' + blankHtml(q.q) + '</div>' +
        '<div class="opts" id="eopts">' + optsHtml + '</div>' +
        '<div class="exam-foot">' +
          '<button class="btn" id="prevQ"' + (EX.idx === 0 ? ' disabled' : '') + '>← 上一題</button>' +
          (EX.idx < EX.list.length - 1 ? '<button class="btn primary" id="nextQ">下一題 →</button>' : '<button class="btn accent" id="finishQ">檢查 / 交卷 →</button>') +
        '</div>' +
      '</div>';

    document.getElementById('eopts').addEventListener('click', function (e) {
      var b = e.target.closest('[data-eopt]'); if (!b) return;
      EX.answers[EX.idx] = parseInt(b.getAttribute('data-eopt'), 10);
      renderExamPlay();
    });
    document.getElementById('qnav').addEventListener('click', function (e) {
      var b = e.target.closest('[data-jump]'); if (!b) return;
      EX.idx = parseInt(b.getAttribute('data-jump'), 10); renderExamPlay();
    });
    var pv = document.getElementById('prevQ'); if (pv) pv.addEventListener('click', function () { if (EX.idx > 0) { EX.idx--; renderExamPlay(); } });
    var nx = document.getElementById('nextQ'); if (nx) nx.addEventListener('click', function () { if (EX.idx < EX.list.length - 1) { EX.idx++; renderExamPlay(); } });
    var fq = document.getElementById('finishQ'); if (fq) fq.addEventListener('click', function () { submitExam(false); });
    document.getElementById('submitExam').addEventListener('click', function () { submitExam(false); });
  }

  function submitExam(auto) {
    if (!EX || EX.submitted) return;
    if (!auto) {
      var blank = EX.answers.filter(function (x) { return x === null; }).length;
      var msg = blank > 0 ? ('還有 ' + blank + ' 題沒答，確定要交卷嗎？') : '確定交卷？交卷後就看不到題目了。';
      if (!window.confirm(msg)) return;
    }
    EX.submitted = true;
    if (EX.timerId) clearInterval(EX.timerId);
    var secs = Math.round((Date.now() - EX.startTs) / 1000);
    var correct = 0;
    EX.list.forEach(function (q, i) { if (EX.answers[i] === q.a) correct++; });
    EX.correct = correct; EX.secs = secs;
    S.exam.unshift({ ts: Date.now(), total: EX.list.length, score: correct, secs: secs });
    if (S.exam.length > 30) S.exam = S.exam.slice(0, 30);
    save();
    renderExamResult();
  }

  function renderExamResult() {
    if (!EX) { location.hash = '#/exam'; return; }
    var total = EX.list.length, correct = EX.correct, pct = Math.round(100 * correct / total);
    var letters = ['A', 'B', 'C', 'D'];
    var byCat = {}, byUnit = {};
    EX.list.forEach(function (q, i) {
      var k = catOf(q); byCat[k] = byCat[k] || { n: 0, c: 0 }; byCat[k].n++; if (EX.answers[i] === q.a) byCat[k].c++;
      var u = unitTag(q); byUnit[u] = byUnit[u] || { n: 0, c: 0 }; byUnit[u].n++; if (EX.answers[i] === q.a) byUnit[u].c++;
    });
    function bd(obj) {
      return Object.keys(obj).map(function (k) {
        var p = Math.round(100 * obj[k].c / obj[k].n);
        return '<div class="bd-row"><span class="bd-name">' + esc(k) + '</span><div class="bd-bar"><i style="width:' + p + '%"></i></div><span class="bd-num">' + obj[k].c + '/' + obj[k].n + '</span></div>';
      }).join('');
    }
    var review = EX.list.map(function (q, i) {
      var given = EX.answers[i], ok = given === q.a;
      return '<div class="wq" style="' + (ok ? '' : 'border-left:6px solid var(--red)') + '">' +
        '<div class="wq-q">' + (i + 1) + '. ' + filledHtml(q.q, q.o[q.a]) + (q.star ? ' <span class="star-badge">★</span>' : '') + '</div>' +
        '<div class="wq-a">' +
        (ok ? '<span class="good">✓ 你答對了：' + letters[q.a] + '. ' + esc(q.o[q.a]) + '</span>' :
          (given === null ? '<span class="bad">未作答</span>' : '<span class="bad">' + letters[given] + '. ' + esc(q.o[given]) + '</span>') + ' → 正解：<span class="good">' + letters[q.a] + '. ' + esc(q.o[q.a]) + '</span>') +
        '<span class="exp">' + esc(q.e) + '</span></div></div>';
    }).join('');

    var verdict = pct >= 90 ? '這個分數去考正式考試很穩。' : (pct >= 75 ? '中上，把下面紅線的題目看完再刷一輪。' : (pct >= 60 ? '及格邊緣，回去讀 ★ 老師洩題那一頁。' : '先別做模考了，把教材 14 頁讀完再來。'));

    V.innerHTML =
      '<div class="result">' +
        '<div class="result-top">' +
          '<div class="score-big">' + pct + '<small>%</small></div>' +
          '<div class="score-sub"><h3>' + correct + ' / ' + total + ' 題 · 用時 ' + fmtClock(EX.secs) + '</h3><p>' + verdict + '</p>' +
            '<div style="margin-top:12px" class="res-actions">' +
              '<button class="btn primary sm" id="examAgain">再考一次</button>' +
              '<button class="btn sm" id="retryWrong">重練錯的 ' + (total - correct) + ' 題</button>' +
              '<a class="btn sm accent" href="#/path">回學習路徑 →</a>' +
              '<a class="btn sm" href="#/me">看模考紀錄</a>' +
            '</div>' +
          '</div>' +
        '</div>' +
        '<div class="two-panel" style="margin-bottom:18px">' +
          '<div class="panel"><h3>各題型</h3>' + bd(byCat) + '</div>' +
          '<div class="panel"><h3>各單元</h3>' + bd(byUnit) + '</div>' +
        '</div>' +
        '<div class="block-title"><span class="kicker">REVIEW</span><h2>全部 40 題解析</h2><span class="rule"></span></div>' +
        '<div class="wrong-list">' + review + '</div>' +
      '</div>';

    document.getElementById('examAgain').addEventListener('click', function () { EX = null; startExam(); });
    document.getElementById('retryWrong').addEventListener('click', function () {
      var qs = EX.list.filter(function (q, i) { return EX.answers[i] !== q.a; });
      var saved = EX; EX = null;
      startQuiz(qs, 999);
      window.__fromExam = saved;
    });
  }

  /* ============================================================
     ME
     ============================================================ */
  var meTab = 'wrong';

  function renderMe(arg) {
    if (arg) meTab = arg;
    var cs = cardStats();
    var tabs = [['wrong', '錯題本 (' + wrongCount() + ')'], ['exam', '模考紀錄'], ['cards', '單字進度'], ['set', '設定 / 資料']];
    var body = '';
    var letters = ['A', 'B', 'C', 'D'];

    if (meTab === 'wrong') {
      var ids = Object.keys(S.wrong).map(Number).filter(function (id) { return AE.quiz[id]; });
      ids.sort(function (a, b) { return (S.wrong[b].t || 0) - (S.wrong[a].t || 0); });
      if (!ids.length) {
        body = '<div class="empty"><h3>錯題本是空的</h3><p>去刷題吧，答錯的題目會自動收進來；答對兩次才會自動移除。</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap"><a class="btn primary" href="#/quiz/star">刷 ★ 老師洩題</a><a class="btn" href="#/quiz">選其他範圍</a></div></div>';
      } else {
        body = '<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:12px">' +
          '<span class="mono" style="font-size:12px;color:var(--muted)">共 ' + ids.length + ' 題 · 答對 2 次會自動移除</span>' +
          '<button class="btn primary sm" id="drillWrong">一次練完這 ' + ids.length + ' 題 →</button></div>' +
          ids.map(function (id) {
            var q = quizById(id), w = S.wrong[id];
            return '<div class="wrong-item"><div>' +
              '<div class="wrong-q">' + filledHtml(q.q, q.o[q.a]) + '</div>' +
              '<div class="wrong-meta">' + catOf(q) + ' · ' + unitTag(q) + ' · 答錯 ' + (w.n || 1) + ' 次' + (q.star ? ' · ★ 老師洩題' : '') +
              (w.last !== undefined ? '<br>上次選：' + letters[w.last] + '. ' + esc(q.o[w.last]) : '') +
              '<br><span class="good">正解：' + letters[q.a] + '. ' + esc(q.o[q.a]) + '</span><br>' + esc(q.e) + '</div>' +
              '</div><div class="wrong-ans">' +
              '<button class="btn sm" data-remove="' + id + '">已掌握 ✓</button>' +
              '</div></div>';
          }).join('');
      }
    } else if (meTab === 'exam') {
      if (!S.exam.length) {
        body = '<div class="empty"><h3>還沒有模考紀錄</h3><p>40 題、25 分鐘，做完才知道自己哪裡不穩。</p><a class="btn primary" href="#/exam">開始模考 →</a></div>';
      } else {
        body = '<div class="panel"><h3>模考紀錄（最近 ' + S.exam.length + ' 次）</h3>' +
          S.exam.map(function (e) {
            var pct = Math.round(100 * e.score / e.total);
            return '<div class="exam-row"><span class="mono">' + new Date(e.ts).toLocaleString('zh-TW', { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) + ' · ' + e.secs + ' 秒</span><span class="mono">' + pct + '%</span><b>' + e.score + '/' + e.total + '</b></div>';
          }).join('') + '</div>';
      }
    } else if (meTab === 'cards') {
      var secs = {};
      AE.vocab.forEach(function (v) { secs[v.sec] = secs[v.sec] || { n: 0, seen: 0, m: 0 }; secs[v.sec].n++; var c = S.cards[v.id]; if (c && c.seen) { secs[v.sec].seen++; if ((c.box || 0) >= 3) secs[v.sec].m++; } });
      body = '<div class="two-panel">' +
        '<div class="panel"><h3>總覽</h3><ul class="mini-list">' +
          '<li><span>總卡片數</span><b>' + cs.total + '</b></li>' +
          '<li><span>看過</span><b>' + cs.seen + ' / ' + cs.total + '</b></li>' +
          '<li><span>已掌握（熟悉以上）</span><b>' + cs.mastered + ' / ' + cs.total + '</b></li>' +
          '<li><span>答題正確率</span><b>' + (accuracy() === null ? '—' : accuracy() + '%') + '</b></li>' +
          '<li><span>最佳連對</span><b>' + (S.bestStreak || 0) + '</b></li>' +
        '</ul><div style="margin-top:14px"><a class="btn primary" href="#/cards">繼續練單字卡 →</a></div></div>' +
        '<div class="panel"><h3>各單元進度</h3>' +
          Object.keys(secs).map(function (k) {
            var s = secs[k], p = Math.round(100 * s.m / s.n);
            return '<div class="bd-row"><span class="bd-name">' + esc(k) + '</span><div class="bd-bar"><i style="width:' + p + '%"></i></div><span class="bd-num">' + s.m + '/' + s.n + '</span></div>';
          }).join('') + '</div></div>';
    } else {
      body = '<div class="two-panel">' +
        '<div class="panel"><h3>資料存在哪裡</h3>' +
          '<p style="font-size:14px;color:var(--ink-2);margin:0 0 12px">所有進度（單字卡盒、錯題本、模考紀錄、答題統計）都存在這台裝置的 <code>localStorage</code>，不會上傳到任何地方。換裝置或清瀏覽器資料就會消失。</p>' +
          '<p style="font-size:14px;color:var(--ink-2);margin:0 0 12px">如果你要備份或搬到手機，按下面複製 JSON，再到手機同一個網頁的「匯入」貼上即可。</p>' +
          '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn sm" id="copyData">複製我的資料</button><button class="btn sm danger" id="resetData">清除全部進度</button></div>' +
        '</div>' +
        '<div class="panel"><h3>關於這個網站</h3>' +
          '<p style="font-size:14px;color:var(--ink-2);margin:0 0 10px">範圍：Advanced English Unit 7 <i>Cities and Communities</i>、Unit 8 <i>Lifestyle Choices</i>，以及老師 2026/12/19 上課念的單字與選項。</p>' +
          '<p style="font-size:14px;color:var(--ink-2);margin:0 0 10px">最後更新：' + esc(AE.meta.built) + '。沒有後端、沒有追蹤，整站是純 HTML/CSS/JS，可以離線使用（第一次開要載入字型）。</p>' +
          '<p style="font-size:13px;color:var(--muted);margin:0">教材中的「cut down on」「8B 圖表 amount of fat」「7B Tokyo = less」是老師提示與課本照片核對後的正確寫法，不是照抄筆誤。</p>' +
        '</div></div>';
    }

    V.innerHTML =
      '<div class="block-title" style="margin-top:0"><span class="kicker">MY PROGRESS</span><h2>我的學習紀錄</h2><span class="rule"></span></div>' +
      '<div class="tabs">' + tabs.map(function (t) { return '<button class="tab' + (meTab === t[0] ? ' on' : '') + '" data-tab="' + t[0] + '">' + esc(t[1]) + '</button>'; }).join('') + '</div>' +
      '<div>' + body + '</div>';

    var tabHost = V.querySelector('.tabs');
    tabHost.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tab]'); if (!b) return;
      meTab = b.getAttribute('data-tab');
      if (location.hash !== '#/me/' + meTab) history.replaceState(null, '', '#/me/' + meTab);
      renderMe();
    });
    var dw = document.getElementById('drillWrong');
    if (dw) dw.addEventListener('click', function () { startQuiz(Object.keys(S.wrong).map(Number).filter(function (id) { return AE.quiz[id]; }), 999); });
    V.querySelectorAll('[data-remove]').forEach(function (b) {
      b.addEventListener('click', function () {
        delete S.wrong[b.getAttribute('data-remove')]; save(); renderMe();
      });
    });
    var cp = document.getElementById('copyData');
    if (cp) cp.addEventListener('click', function () {
      var txt = JSON.stringify(S);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { toast('已複製進度 JSON'); }, function () { window.prompt('複製這段 JSON：', txt); });
      } else { window.prompt('複製這段 JSON：', txt); }
    });
    var rs = document.getElementById('resetData');
    if (rs) rs.addEventListener('click', function () {
      if (!window.confirm('確定要清除全部進度（單字卡、錯題本、模考紀錄、統計）嗎？這不能復原。')) return;
      S = defaultState(); save(); S.read = {}; renderMe(); toast('已清除全部進度');
    });
  }

  /* ============================================================
     ROUTER
     ============================================================ */
  function route() {
    var h = location.hash.replace(/^#\/?/, '');
    var parts = h.split('/').filter(Boolean);
    return { name: parts[0] || 'home', arg: parts[1] || '' };
  }

  function setNav(name) {
    document.querySelectorAll('#nav a').forEach(function (a) {
      a.classList.toggle('on', a.getAttribute('data-r') === name);
    });
  }

  function render() {
    clearTimers();
    var r = route();
    window.scrollTo({ top: 0, behavior: 'instant' });
    if (r.name === 'path') { setNav('path'); renderPath(); }
    else if (r.name === 'learn') { setNav('learn'); renderLearn(r.arg || 'teacher'); }
    else if (r.name === 'cards') { setNav('cards'); renderCards(); }
    else if (r.name === 'quiz') {
      setNav('quiz');
      if (QS) renderQuizPlay(); else renderQuizSetup(r.arg);
    }
    else if (r.name === 'exam') {
      setNav('exam');
      if (EX) { if (EX.submitted) renderExamResult(); else renderExamPlay(); }
      else renderExamSetup();
    }
    else if (r.name === 'me') { setNav('me'); renderMe(r.arg); }
    else { setNav('home'); renderHome(); startHomeClock(); }
  }

  window.addEventListener('hashchange', function () {
    var r = route();
    if (r.name !== 'quiz') QS = null;
    else if (r.arg) QS = null;
    if (r.name !== 'exam') EX = null;
    render();
  });

  /* ---------------- global delegated events ---------------- */
  document.addEventListener('click', function (e) {
    // home CTA buttons with data-go
    var go = e.target.closest('[data-go]');
    if (go) {
      var target = go.getAttribute('data-go');
      if (target === '#/quiz/star') { QCFG.cat = 'star'; QCFG.unit = 'all'; QCFG.count = 20; }
      QS = null;
      if (location.hash === target) { render(); } else { location.hash = target; }
      return;
    }

    // cards: deck chips / again / flip / speak / srs
    var dk = e.target.closest('[data-deck]');
    if (dk) {
      var d = dk.getAttribute('data-deck');
      if (d === 'again') { buildDeck(); paintDeck(); return; }
      cardMode = d; cardFlipped = false;
      document.querySelectorAll('#deckChips .chip, .empty [data-deck]').forEach(function (c) { if (c.getAttribute('data-deck') === d) c.classList.add('on'); else if (c.classList.contains('chip')) c.classList.remove('on'); });
      buildDeck(); paintDeck(); return;
    }
    var sp = e.target.closest('[data-say]');
    if (sp) { e.stopPropagation(); speak(sp.getAttribute('data-say')); return; }
    var srs = e.target.closest('[data-srs]');
    if (srs) { gradeCard(parseInt(srs.getAttribute('data-srs'), 10)); return; }
    var fc = e.target.closest('#flashCard');
    if (fc) { cardFlipped = !cardFlipped; fc.classList.toggle('flipped', cardFlipped); return; }
  });

  /* keyboard */
  document.addEventListener('keydown', function (e) {
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    var r = route();
    if (r.name === 'quiz' && QS) {
      if (/^[1-4]$/.test(e.key) && QS.answers[QS.idx] === null) { answerQuiz(parseInt(e.key, 10) - 1); }
      else if ((e.key === 'Enter' || e.key === ' ') && QS.answers[QS.idx] !== null) { e.preventDefault(); nextQuiz(); }
    } else if (r.name === 'cards') {
      if (e.key === ' ' || e.key === 'Enter') {
        if (document.activeElement && document.activeElement.closest('button')) return;
        e.preventDefault(); cardFlipped = !cardFlipped;
        var f = document.getElementById('flashCard'); if (f) f.classList.toggle('flipped', cardFlipped);
      } else if (e.key === '1') gradeCard(0);
      else if (e.key === '2') gradeCard(1);
      else if (e.key === '3') gradeCard(2);
    }
  });

  /* 固定淺色（使用者偏好米色紙張版面，不跟隨系統深色） */
  document.documentElement.setAttribute('data-theme', 'light');

  /* ticker */
  (function () {
    var items = [
      'ADVANCED ENGLISH · FINAL EXAM',
      '12/21 (MON) 16:10–17:20 · 70 MINUTES',
      'SCOPE: UNIT 7 CITIES & COMMUNITIES · UNIT 8 LIFESTYLE CHOICES',
      '記得帶 2B 鉛筆',
      '12/28 全校教室不開放，當天不上課',
      "★ 老師 12/19 洩題：" + AE.quiz.filter(function (q) { return q.star; }).length + ' 題已收錄',
      'cut down ON（不是 of）',
      '代名詞放中間：turn it down'
    ];
    var html = items.map(function (s) { return '<b>' + esc(s) + '</b><i>✳</i>'; }).join('');
    document.getElementById('tickerTrack').innerHTML = html + html;
  })();

  /* home live countdown */
  function startHomeClock() {
    var box = document.getElementById('countBox');
    if (!box) return;
    var id = setInterval(function () {
      var b = document.getElementById('countBox');
      if (!b) { clearInterval(id); return; }
      var cd = countdownParts();
      if (cd.state === 'before') {
        b.innerHTML = '<span class="count-num">' + (cd.days > 0 ? cd.days + ' 天 ' + cd.hrs + ' 小時' : cd.hrs + ' 小時 ' + cd.mins + ' 分') + '</span><span class="count-label">距考試開始</span>';
      } else {
        b.innerHTML = '<span class="count-num">' + cd.text + '</span>';
      }
    }, 30000);
    timers.push(id);
  }

  // initial
  if (!location.hash) history.replaceState(null, '', '#/');
  render();

  // expose minimal debug API
  window.__AE = {
    state: function () { return S; },
    quiz: function () { return QS; },
    exam: function () { return EX; },
    reset: function () { S = defaultState(); save(); render(); }
  };
})();
