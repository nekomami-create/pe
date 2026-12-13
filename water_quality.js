(() => {
  "use strict";

  const THEME_KEY = "pe_water_flashcards_theme_v1";
  const STORAGE_KEY = "pe_water_quality_quiz_v1";

  const items = Array.isArray(window.PE_WATER_QUALITY_STANDARDS)
    ? window.PE_WATER_QUALITY_STANDARDS
    : [];
  const byNo = new Map(items.map((it) => [it.no, it]));

  const el = {
    wqThemeToggleBtn: document.getElementById("wqThemeToggleBtn"),
    wqCountMastered: document.getElementById("wqCountMastered"),
    wqCountWrong: document.getElementById("wqCountWrong"),
    wqCountUnseen: document.getElementById("wqCountUnseen"),
    wqScoreStat: document.getElementById("wqScoreStat"),
    wqBarMastered: document.getElementById("wqBarMastered"),
    wqBarWrong: document.getElementById("wqBarWrong"),
    wqModeTabs: document.getElementById("wqModeTabs"),
    wqTabValue: document.getElementById("wqTabValue"),
    wqTabGroup: document.getElementById("wqTabGroup"),
    wqTabClue: document.getElementById("wqTabClue"),
    wqTabTable: document.getElementById("wqTabTable"),
    wqQuizControls: document.getElementById("wqQuizControls"),
    wqScopeSelect: document.getElementById("wqScopeSelect"),
    wqCountSelect: document.getElementById("wqCountSelect"),
    wqStartBtn: document.getElementById("wqStartBtn"),
    wqResetBtn: document.getElementById("wqResetBtn"),
    wqQuizSection: document.getElementById("wqQuizSection"),
    wqEmptyBox: document.getElementById("wqEmptyBox"),
    wqEmptyMsg: document.getElementById("wqEmptyMsg"),
    wqFallbackAllBtn: document.getElementById("wqFallbackAllBtn"),
    wqQuestionCard: document.getElementById("wqQuestionCard"),
    wqProgressLabel: document.getElementById("wqProgressLabel"),
    wqItemNoBadge: document.getElementById("wqItemNoBadge"),
    wqSubGroupBadge: document.getElementById("wqSubGroupBadge"),
    wqHighFreqBadge: document.getElementById("wqHighFreqBadge"),
    wqPromptInstruction: document.getElementById("wqPromptInstruction"),
    wqQuestionMain: document.getElementById("wqQuestionMain"),
    wqQuestionHint: document.getElementById("wqQuestionHint"),
    wqChoicesGrid: document.getElementById("wqChoicesGrid"),
    wqFeedbackBox: document.getElementById("wqFeedbackBox"),
    wqFeedbackVerdict: document.getElementById("wqFeedbackVerdict"),
    wqRevisionPill: document.getElementById("wqRevisionPill"),
    wqOfficialValue: document.getElementById("wqOfficialValue"),
    wqFeedbackClue: document.getElementById("wqFeedbackClue"),
    wqFeedbackPeNote: document.getElementById("wqFeedbackPeNote"),
    wqRelatedCardLink: document.getElementById("wqRelatedCardLink"),
    wqNextBtn: document.getElementById("wqNextBtn"),
    wqResultBox: document.getElementById("wqResultBox"),
    wqResultBigScore: document.getElementById("wqResultBigScore"),
    wqResultPct: document.getElementById("wqResultPct"),
    wqMissedSection: document.getElementById("wqMissedSection"),
    wqMissedList: document.getElementById("wqMissedList"),
    wqRetryMissedBtn: document.getElementById("wqRetryMissedBtn"),
    wqRestartSameBtn: document.getElementById("wqRestartSameBtn"),
    wqGoTableBtn: document.getElementById("wqGoTableBtn"),
    wqTableSection: document.getElementById("wqTableSection"),
    wqTableCountBadge: document.getElementById("wqTableCountBadge"),
    wqTableSearch: document.getElementById("wqTableSearch"),
    wqTableFilter: document.getElementById("wqTableFilter"),
    wqMaskToggleBtn: document.getElementById("wqMaskToggleBtn"),
    wqTableBody: document.getElementById("wqTableBody")
  };

  let state = {
    mode: "value",     // "value" | "group" | "clue" | "table"
    scope: "high",     // "high" | "all" | "health" | "seikatsu" | "dbp" | "revised" | "weak"
    count: "10",
    records: {},       // { [no]: "correct" | "wrong" }
    deck: [],          // list of item numbers
    currentIdx: 0,
    answered: false,
    choices: [],       // [{ label, isCorrect }]
    correctCount: 0,
    answeredCount: 0,
    missedNos: [],
    maskValues: false,
    tableSearch: "",
    tableFilter: "all"
  };

  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    el.wqThemeToggleBtn.textContent = theme === "dark" ? "☀️ ライト" : "🌙 ダーク";
  }

  function loadPersisted() {
    applyTheme(localStorage.getItem(THEME_KEY) || "light");
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed.records === "object") {
          state.records = parsed.records;
        }
      }
    } catch (_) {
      // Ignore storage errors
    }
  }

  function savePersisted() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ records: state.records }));
    } catch (_) {
      // Ignore storage errors
    }
  }

  function getStatus(no) {
    return state.records[String(no)] || "unseen";
  }

  function renderProgress() {
    let mastered = 0;
    let wrong = 0;
    let unseen = 0;
    for (const it of items) {
      const st = getStatus(it.no);
      if (st === "correct") mastered++;
      else if (st === "wrong") wrong++;
      else unseen++;
    }
    const total = items.length || 1;
    el.wqCountMastered.textContent = mastered;
    el.wqCountWrong.textContent = wrong;
    el.wqCountUnseen.textContent = unseen;
    el.wqBarMastered.style.width = `${(mastered / total) * 100}%`;
    el.wqBarWrong.style.width = `${(wrong / total) * 100}%`;

    if (state.answeredCount > 0) {
      const pct = Math.round((state.correctCount / state.answeredCount) * 100);
      el.wqScoreStat.textContent = `${state.correctCount}/${state.answeredCount}（${pct}%）`;
    } else {
      el.wqScoreStat.textContent = "-";
    }
  }

  function matchesFilter(it, scopeKey) {
    if (scopeKey === "high") return Boolean(it.highFreq);
    if (scopeKey === "health") return it.group === "健康";
    if (scopeKey === "seikatsu") return it.group === "生活上支障";
    if (scopeKey === "dbp") return it.subGroup.includes("消毒副生成物");
    if (scopeKey === "revised") return Boolean(it.revisionNote && !it.revisionNote.startsWith("快適") && !it.revisionNote.startsWith("水質管理") && !it.revisionNote.startsWith("クリプト"));
    if (scopeKey === "weak") return getStatus(it.no) !== "correct";
    return true;
  }

  function startQuiz(customNos = null) {
    const pool = Array.isArray(customNos)
      ? customNos.map((n) => byNo.get(n)).filter(Boolean)
      : items.filter((it) => matchesFilter(it, state.scope));

    const shuffled = shuffle(pool);
    const limit = state.count === "all" || Array.isArray(customNos)
      ? shuffled.length
      : Math.min(Number(state.count) || 10, shuffled.length);

    state.deck = shuffled.slice(0, limit).map((it) => it.no);
    state.currentIdx = 0;
    state.answered = false;
    state.correctCount = 0;
    state.answeredCount = 0;
    state.missedNos = [];

    render();
  }

  function buildChoices(item) {
    if (state.mode === "value") {
      const raw = [
        { label: item.shortValue, isCorrect: true },
        ...item.distractors.map((d) => ({ label: d, isCorrect: false }))
      ];
      return shuffle(raw);
    }
    if (state.mode === "group") {
      return [
        { label: "🩺 健康に関する項目（No.1〜32：毒性・感染症等）", isCorrect: item.group === "健康" },
        { label: "🚰 生活上支障に関する項目（No.33〜52：味・着色・性状）", isCorrect: item.group === "生活上支障" }
      ];
    }
    // "clue" mode: pick 3 distractors prioritizing same subGroup or same group
    const sameSub = items.filter((o) => o.no !== item.no && o.subGroup === item.subGroup);
    const sameGroup = items.filter((o) => o.no !== item.no && o.group === item.group && o.subGroup !== item.subGroup);
    const others = items.filter((o) => o.no !== item.no && o.group !== item.group);
    const decoyPool = [...shuffle(sameSub), ...shuffle(sameGroup), ...shuffle(others)].slice(0, 3);
    const raw = [
      { label: `${item.name}（No.${item.no}）`, isCorrect: true },
      ...decoyPool.map((d) => ({ label: `${d.name}（No.${d.no}）`, isCorrect: false }))
    ];
    return shuffle(raw);
  }

  function renderQuestion() {
    if (state.deck.length === 0) {
      el.wqEmptyBox.hidden = false;
      el.wqQuestionCard.hidden = true;
      el.wqResultBox.hidden = true;
      el.wqEmptyMsg.textContent = state.scope === "weak"
        ? "未正解・要復習の項目はありません（すべて正解済みです！）。"
        : "該当する項目がありません。";
      return;
    }

    if (state.currentIdx >= state.deck.length) {
      renderResult();
      return;
    }

    el.wqEmptyBox.hidden = true;
    el.wqResultBox.hidden = true;
    el.wqQuestionCard.hidden = false;

    const item = byNo.get(state.deck[state.currentIdx]);
    if (!state.answered) {
      state.choices = buildChoices(item);
    }

    el.wqProgressLabel.textContent = `問 ${state.currentIdx + 1} / ${state.deck.length}`;
    el.wqHighFreqBadge.hidden = !item.highFreq;

    if (state.mode === "clue") {
      el.wqItemNoBadge.textContent = item.group === "健康" ? "健康項目" : "生活上支障";
      el.wqSubGroupBadge.textContent = item.subGroup;
      el.wqPromptInstruction.textContent = "次の特徴・汚染機構に該当する水質基準項目を選んでください。";
      el.wqQuestionMain.textContent = item.clue;
      el.wqQuestionMain.classList.add("is-clue");
      el.wqQuestionHint.textContent = `基準値ヒント：${item.shortValue}`;
      el.wqQuestionHint.hidden = false;
    } else if (state.mode === "group") {
      el.wqItemNoBadge.textContent = `全52項目`;
      el.wqSubGroupBadge.textContent = `基準値: ${item.shortValue}`;
      el.wqPromptInstruction.textContent = "この項目は「健康」「生活上支障」のどちらに分類されますか？";
      el.wqQuestionMain.textContent = item.name;
      el.wqQuestionMain.classList.remove("is-clue");
      el.wqQuestionHint.hidden = true;
    } else {
      el.wqItemNoBadge.textContent = `基準 No.${item.no}`;
      el.wqSubGroupBadge.textContent = `${item.group}｜${item.subGroup}`;
      el.wqPromptInstruction.textContent = "次の水質基準項目の法定基準値（令和8年4月施行）を選んでください。";
      el.wqQuestionMain.textContent = item.name;
      el.wqQuestionMain.classList.remove("is-clue");
      el.wqQuestionHint.hidden = true;
    }

    el.wqChoicesGrid.innerHTML = "";
    el.wqChoicesGrid.classList.toggle("is-two-col", state.mode === "group");
    state.choices.forEach((choice, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "wq-choice-btn";
      btn.disabled = state.answered;

      const keyTag = document.createElement("kbd");
      keyTag.textContent = String(idx + 1);
      const txtSpan = document.createElement("span");
      txtSpan.textContent = choice.label;
      btn.appendChild(keyTag);
      btn.appendChild(txtSpan);

      if (state.answered) {
        if (choice.isCorrect) btn.classList.add("is-correct");
        else if (choice.selected) btn.classList.add("is-wrong");
      }

      btn.addEventListener("click", () => handleAnswer(idx));
      el.wqChoicesGrid.appendChild(btn);
    });

    if (state.answered) {
      el.wqFeedbackBox.hidden = false;
    } else {
      el.wqFeedbackBox.hidden = true;
    }
  }

  function handleAnswer(choiceIdx) {
    if (state.answered) return;
    const item = byNo.get(state.deck[state.currentIdx]);
    const choice = state.choices[choiceIdx];
    if (!choice) return;

    state.answered = true;
    state.choices.forEach((c, i) => {
      c.selected = i === choiceIdx;
    });

    const ok = Boolean(choice.isCorrect);
    state.answeredCount++;
    if (ok) {
      state.correctCount++;
      state.records[String(item.no)] = "correct";
    } else {
      state.records[String(item.no)] = "wrong";
      if (!state.missedNos.includes(item.no)) {
        state.missedNos.push(item.no);
      }
    }
    savePersisted();

    el.wqFeedbackVerdict.textContent = ok ? "⭕ 正解！" : "❌ 不正解… ここで覚えよう！";
    el.wqFeedbackBox.classList.toggle("is-correct", ok);
    el.wqFeedbackBox.classList.toggle("is-wrong", !ok);

    if (item.revisionNote) {
      el.wqRevisionPill.textContent = item.revisionNote;
      el.wqRevisionPill.hidden = false;
    } else {
      el.wqRevisionPill.hidden = true;
    }

    el.wqOfficialValue.textContent = `No.${item.no} ${item.name}：${item.standard}（${item.group}に関する項目）`;
    el.wqFeedbackClue.textContent = item.clue;
    el.wqFeedbackPeNote.textContent = item.peNote;

    if (item.relatedCardId) {
      el.wqRelatedCardLink.href = `index.html?card=${item.relatedCardId}`;
      el.wqRelatedCardLink.textContent = `🗂 関連カード No.${item.relatedCardId} で復習`;
      el.wqRelatedCardLink.hidden = false;
    } else {
      el.wqRelatedCardLink.hidden = true;
    }

    el.wqNextBtn.textContent = state.currentIdx + 1 >= state.deck.length
      ? "結果を見る →"
      : "次の問題へ →";

    renderProgress();
    renderQuestion();
  }

  function renderResult() {
    el.wqQuestionCard.hidden = true;
    el.wqEmptyBox.hidden = true;
    el.wqResultBox.hidden = false;

    const total = state.deck.length || 1;
    const pct = Math.round((state.correctCount / total) * 100);
    el.wqResultBigScore.textContent = `${state.correctCount} / ${total}`;
    el.wqResultPct.textContent = `正答率 ${pct}%`;

    el.wqMissedList.innerHTML = "";
    if (state.missedNos.length > 0) {
      el.wqMissedSection.hidden = false;
      el.wqRetryMissedBtn.hidden = false;
      for (const no of state.missedNos) {
        const it = byNo.get(no);
        if (!it) continue;
        const li = document.createElement("li");
        li.textContent = `No.${it.no} ${it.name} — ${it.shortValue}（${it.group}）`;
        el.wqMissedList.appendChild(li);
      }
    } else {
      el.wqMissedSection.hidden = true;
      el.wqRetryMissedBtn.hidden = true;
    }
  }

  function renderTable() {
    const q = state.tableSearch.trim().toLowerCase();
    const filtered = items.filter((it) => {
      if (!matchesFilter(it, state.tableFilter)) return false;
      if (q) {
        const hay = [
          `no.${it.no}`,
          String(it.no),
          it.name,
          it.shortName,
          it.group,
          it.subGroup,
          it.standard,
          it.shortValue,
          it.revisionNote,
          it.clue,
          it.peNote
        ].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    el.wqTableCountBadge.textContent = `${filtered.length} / ${items.length} 項目表示中`;
    el.wqMaskToggleBtn.textContent = state.maskValues
      ? "👁 基準値をすべて表示する"
      : "🟥 基準値を隠す（暗記シート）";

    el.wqTableBody.innerHTML = "";
    for (const it of filtered) {
      const tr = document.createElement("tr");

      const tdNo = document.createElement("td");
      tdNo.textContent = String(it.no);
      tr.appendChild(tdNo);

      const tdName = document.createElement("td");
      const strong = document.createElement("strong");
      strong.textContent = it.name;
      tdName.appendChild(strong);
      if (it.highFreq) {
        const badge = document.createElement("span");
        badge.className = "badge badge-chars wq-mini-badge";
        badge.textContent = "頻出";
        tdName.appendChild(badge);
      }
      if (it.revisionNote) {
        const rev = document.createElement("div");
        rev.className = "wq-table-rev";
        rev.textContent = it.revisionNote;
        tdName.appendChild(rev);
      }
      tr.appendChild(tdName);

      const tdGroup = document.createElement("td");
      const gBadge = document.createElement("span");
      gBadge.className = it.group === "健康" ? "badge badge-cat" : "badge badge-paper";
      gBadge.textContent = it.group;
      tdGroup.appendChild(gBadge);
      tr.appendChild(tdGroup);

      const tdVal = document.createElement("td");
      const valSpan = document.createElement("span");
      valSpan.className = "wq-val-cell" + (state.maskValues ? " is-masked" : "");
      valSpan.textContent = it.shortValue;
      valSpan.title = state.maskValues ? "クリックして表示切替" : it.standard;
      valSpan.addEventListener("click", () => {
        valSpan.classList.toggle("is-masked");
      });
      tdVal.appendChild(valSpan);
      tr.appendChild(tdVal);

      const tdNote = document.createElement("td");
      const noteP = document.createElement("div");
      noteP.className = "wq-table-note";
      noteP.textContent = it.peNote;
      tdNote.appendChild(noteP);
      if (it.relatedCardId) {
        const link = document.createElement("a");
        link.href = `index.html?card=${it.relatedCardId}`;
        link.className = "wq-inline-link";
        link.textContent = `→ 単語カード No.${it.relatedCardId}`;
        tdNote.appendChild(link);
      }
      tr.appendChild(tdNote);

      el.wqTableBody.appendChild(tr);
    }
  }

  function updateModeTabs() {
    el.wqModeTabs.querySelectorAll("button").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === state.mode);
    });
  }

  function render() {
    renderProgress();
    updateModeTabs();
    const isTable = state.mode === "table";
    el.wqQuizControls.hidden = isTable;
    el.wqQuizSection.hidden = isTable;
    el.wqTableSection.hidden = !isTable;

    if (isTable) {
      renderTable();
    } else {
      renderQuestion();
    }
  }

  // Event listeners
  el.wqThemeToggleBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  el.wqModeTabs.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-mode]");
    if (!btn) return;
    const newMode = btn.dataset.mode;
    if (newMode === state.mode) return;
    state.mode = newMode;
    if (newMode === "table") {
      render();
    } else {
      startQuiz();
    }
  });

  el.wqScopeSelect.addEventListener("change", (e) => {
    state.scope = e.target.value;
    startQuiz();
  });

  el.wqCountSelect.addEventListener("change", (e) => {
    state.count = e.target.value;
    startQuiz();
  });

  el.wqStartBtn.addEventListener("click", () => startQuiz());
  el.wqRestartSameBtn.addEventListener("click", () => startQuiz());

  el.wqFallbackAllBtn.addEventListener("click", () => {
    state.scope = "high";
    el.wqScopeSelect.value = "high";
    startQuiz();
  });

  el.wqResetBtn.addEventListener("click", () => {
    if (!confirm("水質基準クイズの正解記録をすべてリセットしますか？")) return;
    state.records = {};
    savePersisted();
    startQuiz();
  });

  el.wqNextBtn.addEventListener("click", () => {
    state.currentIdx++;
    state.answered = false;
    renderQuestion();
  });

  el.wqRetryMissedBtn.addEventListener("click", () => {
    if (state.missedNos.length === 0) return;
    startQuiz(state.missedNos);
  });

  el.wqGoTableBtn.addEventListener("click", () => {
    state.mode = "table";
    render();
  });

  el.wqTableSearch.addEventListener("input", (e) => {
    state.tableSearch = e.target.value;
    renderTable();
  });

  el.wqTableFilter.addEventListener("change", (e) => {
    state.tableFilter = e.target.value;
    renderTable();
  });

  el.wqMaskToggleBtn.addEventListener("click", () => {
    state.maskValues = !state.maskValues;
    renderTable();
  });

  document.addEventListener("keydown", (e) => {
    if (state.mode === "table") return;
    const active = document.activeElement;
    if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.tagName === "SELECT")) {
      return;
    }
    if (el.wqQuestionCard.hidden) return;

    if (!state.answered && ["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (idx < state.choices.length) {
        e.preventDefault();
        handleAnswer(idx);
      }
    } else if (state.answered && (e.key === "Enter" || e.code === "Space")) {
      e.preventDefault();
      state.currentIdx++;
      state.answered = false;
      renderQuestion();
    }
  });

  loadPersisted();
  startQuiz();
})();
