(() => {
  "use strict";

  const STORAGE_KEY = "pe_water_flashcards_state_v1";
  const THEME_KEY = "pe_water_flashcards_theme_v1";
  const PROFILE_KEY = "pe_water_flashcards_profile_v1";

  const cards = Array.isArray(window.PE_WATER_CARDS) ? window.PE_WATER_CARDS : [];
  const outlines = window.PE_WATER_OUTLINES && typeof window.PE_WATER_OUTLINES === "object"
    ? window.PE_WATER_OUTLINES
    : {};
  const diagrams = window.PE_WATER_DIAGRAMS && typeof window.PE_WATER_DIAGRAMS === "object"
    ? window.PE_WATER_DIAGRAMS
    : {};
  const glossary = Array.isArray(window.PE_WATER_GLOSSARY) ? window.PE_WATER_GLOSSARY : [];
  const cardTitleById = new Map(cards.map((c) => [c.id, c.keyword]));
  const OUTLINE_PAPER_ORDER = ["必須Ⅰ", "Ⅱ-1", "Ⅱ-2", "Ⅲ"];

  const STATUS_LABELS = {
    unseen: "未学習",
    weak: "要強化",
    review: "復習中",
    mastered: "書ける"
  };

  let state = {
    progress: {},   // { [cardId]: "weak" | "review" | "mastered" }
    memos: {},      // { [cardId]: string }
    category: "all",
    paper: "all",
    mastery: "all",
    search: "",
    reverseMode: false, // false: keyword->essay, true: hint->keyword
    autoAdvance: true,
    viewMode: "study",  // "study" | "list"
    profile: "general", // "general" | "sewerage"
    orderIds: cards.map((c) => c.id),
    currentIndex: 0
  };

  // DOM Elements
  const el = {
    profileGeneralBtn: document.getElementById("profileGeneralBtn"),
    profileSewerageBtn: document.getElementById("profileSewerageBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    glossaryBtn: document.getElementById("glossaryBtn"),
    viewModeBtn: document.getElementById("viewModeBtn"),
    countMastered: document.getElementById("countMastered"),
    countReview: document.getElementById("countReview"),
    countWeak: document.getElementById("countWeak"),
    countUnseen: document.getElementById("countUnseen"),
    countTotal: document.getElementById("countTotal"),
    countFiltered: document.getElementById("countFiltered"),
    barMastered: document.getElementById("barMastered"),
    barReview: document.getElementById("barReview"),
    barWeak: document.getElementById("barWeak"),
    searchInput: document.getElementById("searchInput"),
    paperFilter: document.getElementById("paperFilter"),
    masteryFilter: document.getElementById("masteryFilter"),
    categoryChips: document.getElementById("categoryChips"),
    directionToggleBtn: document.getElementById("directionToggleBtn"),
    shuffleBtn: document.getElementById("shuffleBtn"),
    autoAdvanceChk: document.getElementById("autoAdvanceChk"),
    exportProgressBtn: document.getElementById("exportProgressBtn"),
    importProgressInput: document.getElementById("importProgressInput"),
    resetProgressBtn: document.getElementById("resetProgressBtn"),
    studyView: document.getElementById("studyView"),
    emptyState: document.getElementById("emptyState"),
    clearFiltersBtn: document.getElementById("clearFiltersBtn"),
    cardStage: document.getElementById("cardStage"),
    cardCounter: document.getElementById("cardCounter"),
    cardRegimeBadge: document.getElementById("cardRegimeBadge"),
    flashcard: document.getElementById("flashcard"),
    frontCategory: document.getElementById("frontCategory"),
    frontPaperTypes: document.getElementById("frontPaperTypes"),
    frontMastery: document.getElementById("frontMastery"),
    frontDirectionLabel: document.getElementById("frontDirectionLabel"),
    frontPromptText: document.getElementById("frontPromptText"),
    frontExamRefs: document.getElementById("frontExamRefs"),
    backCategory: document.getElementById("backCategory"),
    backCharCount: document.getElementById("backCharCount"),
    backMastery: document.getElementById("backMastery"),
    backKeyword: document.getElementById("backKeyword"),
    backExamRefs: document.getElementById("backExamRefs"),
    backExplanation: document.getElementById("backExplanation"),
    backAngles: document.getElementById("backAngles"),
    backCalloutBox: document.getElementById("backCalloutBox"),
    backCalloutTitle: document.getElementById("backCalloutTitle"),
    backBridge: document.getElementById("backBridge"),
    cardMemoInput: document.getElementById("cardMemoInput"),
    backDiagramCol: document.getElementById("backDiagramCol"),
    backDiagramType: document.getElementById("backDiagramType"),
    backDiagramTitle: document.getElementById("backDiagramTitle"),
    diagramZoomBtn: document.getElementById("diagramZoomBtn"),
    backDiagramCanvas: document.getElementById("backDiagramCanvas"),
    backDiagramCaption: document.getElementById("backDiagramCaption"),
    backDiagramPlaceholder: document.getElementById("backDiagramPlaceholder"),
    diagramProtoLinks: document.getElementById("diagramProtoLinks"),
    prevBtn: document.getElementById("prevBtn"),
    flipBtn: document.getElementById("flipBtn"),
    outlineBtn: document.getElementById("outlineBtn"),
    nextBtn: document.getElementById("nextBtn"),
    rateWeakBtn: document.getElementById("rateWeakBtn"),
    rateReviewBtn: document.getElementById("rateReviewBtn"),
    rateMasteredBtn: document.getElementById("rateMasteredBtn"),
    outlineModal: document.getElementById("outlineModal"),
    outlineModalCategory: document.getElementById("outlineModalCategory"),
    outlineModalTitle: document.getElementById("outlineModalTitle"),
    outlineModalCloseBtn: document.getElementById("outlineModalCloseBtn"),
    outlineModalAnalysis: document.getElementById("outlineModalAnalysis"),
    outlineModalTabs: document.getElementById("outlineModalTabs"),
    outlineModalPanel: document.getElementById("outlineModalPanel"),
    outlineModalDiagramWrap: document.getElementById("outlineModalDiagramWrap"),
    outlineModalGuideLink: document.getElementById("outlineModalGuideLink"),
    diagramModal: document.getElementById("diagramModal"),
    diagramModalType: document.getElementById("diagramModalType"),
    diagramModalTitle: document.getElementById("diagramModalTitle"),
    diagramModalCloseBtn: document.getElementById("diagramModalCloseBtn"),
    diagramModalCanvas: document.getElementById("diagramModalCanvas"),
    diagramModalCaption: document.getElementById("diagramModalCaption"),
    glossaryModal: document.getElementById("glossaryModal"),
    glossaryModalCloseBtn: document.getElementById("glossaryModalCloseBtn"),
    glossarySearchInput: document.getElementById("glossarySearchInput"),
    glossaryCategoryBar: document.getElementById("glossaryCategoryBar"),
    glossaryAlphaBar: document.getElementById("glossaryAlphaBar"),
    glossaryContextBtn: document.getElementById("glossaryContextBtn"),
    glossaryCount: document.getElementById("glossaryCount"),
    glossaryList: document.getElementById("glossaryList"),
    listView: document.getElementById("listView"),
    listGrid: document.getElementById("listGrid")
  };

  function loadPersisted() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw);
        if (saved && typeof saved === "object") {
          if (saved.progress && typeof saved.progress === "object") state.progress = saved.progress;
          if (saved.memos && typeof saved.memos === "object") state.memos = saved.memos;
          if (typeof saved.autoAdvance === "boolean") state.autoAdvance = saved.autoAdvance;
        }
      }
    } catch (_) {
      // Ignore storage errors
    }

    const theme = localStorage.getItem(THEME_KEY) || "light";
    document.documentElement.setAttribute("data-theme", theme);
    updateThemeButton(theme);
    el.autoAdvanceChk.checked = state.autoAdvance;

    const urlProfile = new URLSearchParams(window.location.search).get("profile");
    const savedProfile = localStorage.getItem(PROFILE_KEY);
    if (urlProfile === "general" || urlProfile === "sewerage") {
      state.profile = urlProfile;
    } else if (savedProfile === "general" || savedProfile === "sewerage") {
      state.profile = savedProfile;
    }
    updateProfileButtons();

    const urlPaper = new URLSearchParams(window.location.search).get("paper");
    if (urlPaper && ["Ⅱ-1", "Ⅱ-2", "Ⅲ", "必須Ⅰ"].includes(urlPaper)) {
      state.paper = urlPaper;
      el.paperFilter.value = urlPaper;
    }

    const urlCardId = Number(new URLSearchParams(window.location.search).get("card"));
    if (Number.isInteger(urlCardId) && urlCardId >= 1) {
      const idx = state.orderIds.indexOf(urlCardId);
      if (idx >= 0) state.currentIndex = idx;
    }
  }

  function updateProfileButtons() {
    el.profileGeneralBtn.classList.toggle("active", state.profile === "general");
    el.profileSewerageBtn.classList.toggle("active", state.profile === "sewerage");
  }

  function setProfile(profile) {
    if (profile !== "general" && profile !== "sewerage") return;
    state.profile = profile;
    try {
      localStorage.setItem(PROFILE_KEY, profile);
    } catch (_) {
      // Ignore storage errors
    }
    updateProfileButtons();
    render();
  }

  function savePersisted() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          progress: state.progress,
          memos: state.memos,
          autoAdvance: state.autoAdvance
        })
      );
    } catch (_) {
      // Ignore storage errors
    }
  }

  function updateThemeButton(theme) {
    el.themeToggleBtn.textContent = theme === "dark" ? "☀️ ライト" : "🌙 ダーク";
  }

  function getStatus(cardId) {
    return state.progress[String(cardId)] || "unseen";
  }

  function getFilteredCards() {
    const byId = new Map(cards.map((c) => [c.id, c]));
    const q = state.search.trim().toLowerCase();

    return state.orderIds
      .map((id) => byId.get(id))
      .filter((card) => {
        if (!card) return false;
        if (state.category !== "all" && card.category !== state.category) return false;
        if (state.paper !== "all" && !card.paperTypes.includes(state.paper)) return false;

        const st = getStatus(card.id);
        if (state.mastery === "priority" && st === "mastered") return false;
        if (state.mastery === "weak" && st !== "weak") return false;
        if (state.mastery === "review" && st !== "review") return false;
        if (state.mastery === "mastered" && st !== "mastered") return false;

        if (q) {
          const hay = [
            card.keyword,
            card.category,
            card.hintPrompt,
            card.essayExplanation,
            card.examTip,
            card.sewerageBridge,
            ...(card.essayAngles || []),
            ...(card.examRefs || [])
          ]
            .join(" ")
            .toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
  }

  function renderProgressStats(filteredCount) {
    let mastered = 0;
    let review = 0;
    let weak = 0;
    let unseen = 0;
    for (const c of cards) {
      const st = getStatus(c.id);
      if (st === "mastered") mastered++;
      else if (st === "review") review++;
      else if (st === "weak") weak++;
      else unseen++;
    }
    const total = cards.length || 1;
    el.countMastered.textContent = mastered;
    el.countReview.textContent = review;
    el.countWeak.textContent = weak;
    el.countUnseen.textContent = unseen;
    el.countTotal.textContent = cards.length;
    el.countFiltered.textContent = filteredCount;

    el.barMastered.style.width = `${(mastered / total) * 100}%`;
    el.barReview.style.width = `${(review / total) * 100}%`;
    el.barWeak.style.width = `${(weak / total) * 100}%`;
  }

  function renderCategoryChips() {
    const counts = new Map();
    for (const c of cards) {
      counts.set(c.category, (counts.get(c.category) || 0) + 1);
    }
    const categories = ["all", ...counts.keys()];
    el.categoryChips.innerHTML = "";
    for (const cat of categories) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn" + (state.category === cat ? " active" : "");
      btn.textContent = cat === "all" ? `すべて (${cards.length})` : `${cat} (${counts.get(cat)})`;
      btn.addEventListener("click", () => {
        state.category = cat;
        state.currentIndex = 0;
        setFlipped(false);
        render();
      });
      el.categoryChips.appendChild(btn);
    }
  }

  function formatEssayHtml(text) {
    const escapeHtml = (s) =>
      s
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    let escaped = escapeHtml(text);
    escaped = escaped
      .replace(/【本質】/g, '<span class="essay-tag tag-essence">【本質】</span>')
      .replace(/【課題・留意点】/g, '<br><span class="essay-tag tag-issue">【課題・留意点】</span>')
      .replace(/【解決策・リスク】/g, '<br><span class="essay-tag tag-solution">【解決策・リスク】</span>');
    return escaped.replace(/^<br>/, "");
  }

  function setFlipped(flipped) {
    el.flashcard.classList.toggle("is-flipped", flipped);
  }

  function renderExamRefs(container, refs) {
    container.innerHTML = "";
    for (const r of refs || []) {
      const span = document.createElement("span");
      span.className = "ref-pill";
      span.textContent = r;
      container.appendChild(span);
    }
  }

  function renderFrontKeyword(container, keyword) {
    container.innerHTML = "";
    const parens = keyword.match(/（[^）]+）/g);
    const mainText = keyword.replace(/（[^）]+）/g, "").replace(/\s+/g, " ").trim();

    const mainSpan = document.createElement("span");
    mainSpan.className = "keyword-main";
    mainSpan.textContent = mainText || keyword;
    container.appendChild(mainSpan);

    if (parens && parens.length > 0 && mainText) {
      const subSpan = document.createElement("span");
      subSpan.className = "keyword-sub";
      subSpan.textContent = parens.join(" ");
      container.appendChild(subSpan);
    }
  }

  function renderStudyCard(filtered) {
    if (filtered.length === 0) {
      el.emptyState.hidden = false;
      el.cardStage.hidden = true;
      return;
    }
    el.emptyState.hidden = true;
    el.cardStage.hidden = false;

    if (state.currentIndex >= filtered.length) state.currentIndex = 0;
    if (state.currentIndex < 0) state.currentIndex = filtered.length - 1;

    const card = filtered[state.currentIndex];
    const st = getStatus(card.id);

    el.cardCounter.textContent = `${state.currentIndex + 1} / ${filtered.length}（No.${card.id}）`;
    el.cardRegimeBadge.textContent = card.regime;

    el.frontCategory.textContent = card.category;
    el.frontPaperTypes.innerHTML = "";
    for (const pt of card.paperTypes || []) {
      const span = document.createElement("span");
      span.className = "badge-paper";
      span.textContent = pt;
      el.frontPaperTypes.appendChild(span);
    }

    el.frontMastery.textContent = STATUS_LABELS[st];
    el.frontMastery.setAttribute("data-status", st);
    el.backMastery.textContent = STATUS_LABELS[st];
    el.backMastery.setAttribute("data-status", st);

    if (state.reverseMode) {
      el.frontDirectionLabel.textContent = "逆引きヒント（キーワードを想起せよ）";
      el.frontPromptText.textContent = card.hintPrompt;
      el.frontPromptText.classList.add("is-hint");
    } else {
      el.frontDirectionLabel.textContent = "キーワード（論文切り口を30秒で想起）";
      renderFrontKeyword(el.frontPromptText, card.keyword);
      el.frontPromptText.classList.remove("is-hint");
    }
    renderExamRefs(el.frontExamRefs, card.examRefs);

    el.backCategory.textContent = card.category;
    el.backCharCount.textContent = `${card.essayExplanation.length}字`;
    el.backKeyword.textContent = card.keyword;
    renderExamRefs(el.backExamRefs, card.examRefs);
    el.backExplanation.innerHTML = formatEssayHtml(card.essayExplanation);

    el.backAngles.innerHTML = "";
    for (const angle of card.essayAngles || []) {
      const chip = document.createElement("span");
      chip.className = "angle-chip";
      chip.textContent = angle;
      el.backAngles.appendChild(chip);
    }

    if (state.profile === "sewerage") {
      el.backCalloutTitle.textContent = "💧 下水道技術者向けの着眼点・対比";
      el.backCalloutBox.classList.remove("is-general");
      el.backCalloutBox.classList.add("is-sewerage");
      el.backBridge.textContent = card.sewerageBridge || card.examTip || "";
    } else {
      el.backCalloutTitle.textContent = "🎯 合格答案の着眼点（一般受験者向け）";
      el.backCalloutBox.classList.remove("is-sewerage");
      el.backCalloutBox.classList.add("is-general");
      el.backBridge.textContent = card.examTip || card.sewerageBridge || "";
    }
    el.cardMemoInput.value = state.memos[String(card.id)] || "";

    const diag = diagrams[String(card.id)];
    if (diag) {
      el.backDiagramType.textContent = diag.type;
      el.backDiagramTitle.textContent = diag.title;
      el.backDiagramCanvas.innerHTML = diag.svg;
      el.backDiagramCanvas.hidden = false;
      el.backDiagramCaption.textContent = diag.caption;
      el.backDiagramCaption.hidden = false;
      el.diagramZoomBtn.hidden = false;
      el.backDiagramPlaceholder.hidden = true;
    } else {
      el.backDiagramType.textContent = "図解準備中";
      el.backDiagramTitle.textContent = card.keyword.replace(/（[^）]+）/g, "").trim();
      el.backDiagramCanvas.innerHTML = "";
      el.backDiagramCanvas.hidden = true;
      el.backDiagramCaption.hidden = true;
      el.diagramZoomBtn.hidden = true;
      el.backDiagramPlaceholder.hidden = false;
      renderProtoDiagramLinks();
    }

    el.rateWeakBtn.classList.toggle("active", st === "weak");
    el.rateReviewBtn.classList.toggle("active", st === "review");
    el.rateMasteredBtn.classList.toggle("active", st === "mastered");
  }

  function renderListView(filtered) {
    el.listGrid.innerHTML = "";
    if (filtered.length === 0) {
      const msg = document.createElement("p");
      msg.textContent = "条件に一致するカードがありません。";
      el.listGrid.appendChild(msg);
      return;
    }

    filtered.forEach((card, idx) => {
      const st = getStatus(card.id);
      const item = document.createElement("article");
      item.className = "list-card card-surface";
      item.innerHTML = `
        <div class="list-card-top">
          <span class="badge badge-cat">No.${card.id} ${card.category}</span>
          <span class="badge badge-mastery" data-status="${st}">${STATUS_LABELS[st]}</span>
        </div>
        <h3></h3>
        <div class="exam-refs"></div>
        <p class="list-card-excerpt"></p>
      `;
      item.querySelector("h3").textContent = card.keyword;
      item.querySelector(".list-card-excerpt").textContent = card.essayExplanation;
      renderExamRefs(item.querySelector(".exam-refs"), card.examRefs);
      item.addEventListener("click", () => {
        state.currentIndex = idx;
        state.viewMode = "study";
        setFlipped(false);
        render();
      });
      el.listGrid.appendChild(item);
    });
  }

  function render() {
    const filtered = getFilteredCards();
    renderProgressStats(filtered.length);
    renderCategoryChips();

    el.directionToggleBtn.textContent = state.reverseMode
      ? "🔄 出題方向: ヒント → キーワード当て"
      : "🔄 出題方向: キーワード → 論文切り口";

    if (state.viewMode === "list") {
      el.studyView.hidden = true;
      el.listView.hidden = false;
      el.viewModeBtn.textContent = "🗂 カード学習に戻る";
      renderListView(filtered);
    } else {
      el.studyView.hidden = false;
      el.listView.hidden = true;
      el.viewModeBtn.textContent = "📋 一覧ビュー";
      renderStudyCard(filtered);
    }
  }

  function moveCard(delta) {
    const filtered = getFilteredCards();
    if (filtered.length === 0) return;
    state.currentIndex = (state.currentIndex + delta + filtered.length) % filtered.length;
    setFlipped(false);
    render();
  }

  function rateCurrent(rating) {
    const filtered = getFilteredCards();
    if (filtered.length === 0) return;
    const current = filtered[state.currentIndex];
    state.progress[String(current.id)] = rating;
    savePersisted();

    if (state.autoAdvance) {
      const updated = getFilteredCards();
      if (updated.length > 0) {
        if (updated.length === filtered.length) {
          state.currentIndex = (state.currentIndex + 1) % updated.length;
        } else if (state.currentIndex >= updated.length) {
          state.currentIndex = 0;
        }
        setFlipped(false);
      }
    }
    render();
  }

  function shuffleCards() {
    const arr = [...state.orderIds];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    state.orderIds = arr;
    state.currentIndex = 0;
    setFlipped(false);
    render();
  }

  function clearFilters() {
    state.category = "all";
    state.paper = "all";
    state.mastery = "all";
    state.search = "";
    el.paperFilter.value = "all";
    el.masteryFilter.value = "all";
    el.searchInput.value = "";
    state.currentIndex = 0;
    setFlipped(false);
    render();
  }

  // Event Listeners
  el.profileGeneralBtn.addEventListener("click", () => setProfile("general"));
  el.profileSewerageBtn.addEventListener("click", () => setProfile("sewerage"));

  el.themeToggleBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", cur);
    localStorage.setItem(THEME_KEY, cur);
    updateThemeButton(cur);
  });

  el.viewModeBtn.addEventListener("click", () => {
    state.viewMode = state.viewMode === "study" ? "list" : "study";
    render();
  });

  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    state.currentIndex = 0;
    setFlipped(false);
    render();
  });

  el.paperFilter.addEventListener("change", (e) => {
    state.paper = e.target.value;
    state.currentIndex = 0;
    setFlipped(false);
    render();
  });

  el.masteryFilter.addEventListener("change", (e) => {
    state.mastery = e.target.value;
    state.currentIndex = 0;
    setFlipped(false);
    render();
  });

  el.directionToggleBtn.addEventListener("click", () => {
    state.reverseMode = !state.reverseMode;
    setFlipped(false);
    render();
  });

  el.shuffleBtn.addEventListener("click", shuffleCards);

  el.autoAdvanceChk.addEventListener("change", (e) => {
    state.autoAdvance = e.target.checked;
    savePersisted();
  });

  el.clearFiltersBtn.addEventListener("click", clearFilters);

  el.flashcard.addEventListener("click", (e) => {
    if (e.target.closest("textarea, input, button, a, label, .back-diagram-col")) return;
    el.flashcard.classList.toggle("is-flipped");
  });

  function jumpToCardId(targetId) {
    clearFilters();
    const filtered = getFilteredCards();
    const idx = filtered.findIndex((c) => c.id === targetId);
    if (idx >= 0) {
      state.currentIndex = idx;
      state.viewMode = "study";
      setFlipped(true);
      render();
    }
  }

  function renderProtoDiagramLinks() {
    el.diagramProtoLinks.innerHTML = "";
    const protoIds = Object.keys(diagrams).map(Number).sort((a, b) => a - b);
    for (const pid of protoIds) {
      const d = diagrams[String(pid)];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn";
      btn.textContent = `No.${pid} ${d.title.slice(0, 14)}${d.title.length > 14 ? "…" : ""}`;
      btn.title = `No.${pid} ${d.title}`;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        jumpToCardId(pid);
      });
      el.diagramProtoLinks.appendChild(btn);
    }
  }

  function openDiagramModal(cardId) {
    const diag = diagrams[String(cardId)];
    if (!diag) return;
    el.diagramModalType.textContent = diag.type;
    el.diagramModalTitle.textContent = `No.${cardId} ${diag.title}`;
    el.diagramModalCanvas.innerHTML = diag.svg;
    el.diagramModalCaption.textContent = diag.caption;
    el.diagramModal.hidden = false;
  }

  function closeDiagramModal() {
    el.diagramModal.hidden = true;
  }

  el.diagramZoomBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const filtered = getFilteredCards();
    if (filtered.length === 0) return;
    openDiagramModal(filtered[state.currentIndex].id);
  });

  el.backDiagramCanvas.addEventListener("click", (e) => {
    e.stopPropagation();
    const filtered = getFilteredCards();
    if (filtered.length === 0) return;
    openDiagramModal(filtered[state.currentIndex].id);
  });

  el.backDiagramCanvas.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.code === "Space") {
      e.preventDefault();
      e.stopPropagation();
      const filtered = getFilteredCards();
      if (filtered.length > 0) openDiagramModal(filtered[state.currentIndex].id);
    }
  });

  el.diagramModalCloseBtn.addEventListener("click", closeDiagramModal);
  el.diagramModal.addEventListener("click", (e) => {
    if (e.target === el.diagramModal) closeDiagramModal();
  });

  function formatOutlineItem(text) {
    const m = text.match(/^([^：:]+[：:])(.*)$/);
    if (!m) {
      const span = document.createElement("span");
      span.textContent = text;
      return span;
    }
    const frag = document.createDocumentFragment();
    const head = document.createElement("strong");
    head.className = "outline-step-head";
    head.textContent = m[1];
    const body = document.createElement("span");
    body.textContent = m[2];
    frag.appendChild(head);
    frag.appendChild(body);
    return frag;
  }

  function renderModalOutlinePanel(entry, pt) {
    el.outlineModalTabs.querySelectorAll("button").forEach((b) => {
      b.classList.toggle("active", b.dataset.paper === pt);
    });
    const pdata = entry && entry.patterns ? entry.patterns[pt] : null;
    el.outlineModalPanel.innerHTML = "";
    if (!pdata) return;

    const promptBox = document.createElement("div");
    promptBox.className = "prompt-pattern-box";
    const promptLabel = document.createElement("span");
    promptLabel.className = "prompt-pattern-label";
    promptLabel.textContent = `${pt} 想定設問パターン`;
    const promptText = document.createElement("p");
    promptText.className = "prompt-pattern-text";
    promptText.textContent = pdata.promptPattern;
    promptBox.appendChild(promptLabel);
    promptBox.appendChild(promptText);
    el.outlineModalPanel.appendChild(promptBox);

    const ul = document.createElement("ul");
    ul.className = "outline-step-list";
    for (const step of pdata.outline || []) {
      const li = document.createElement("li");
      li.appendChild(formatOutlineItem(step));
      ul.appendChild(li);
    }
    el.outlineModalPanel.appendChild(ul);
  }

  function openOutlineModal() {
    const filtered = getFilteredCards();
    if (filtered.length === 0) return;
    const card = filtered[state.currentIndex];
    const entry = outlines[String(card.id)];

    el.outlineModalCategory.textContent = `No.${card.id} ${card.category}`;
    el.outlineModalTitle.textContent = card.keyword;
    el.outlineModalAnalysis.textContent = entry ? entry.patternAnalysis : "骨子データがありません。";
    el.outlineModalGuideLink.href = `guide.html#theme-${card.id}`;

    el.outlineModalTabs.innerHTML = "";
    el.outlineModalPanel.innerHTML = "";
    if (entry && entry.patterns) {
      const availableTabs = OUTLINE_PAPER_ORDER.filter((pt) => entry.patterns[pt]);
      const defaultTab = state.paper !== "all" && availableTabs.includes(state.paper)
        ? state.paper
        : availableTabs[0];

      for (const pt of availableTabs) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "outline-tab-btn" + (pt === defaultTab ? " active" : "");
        btn.dataset.paper = pt;
        btn.textContent = `${pt} の骨子`;
        btn.addEventListener("click", () => renderModalOutlinePanel(entry, pt));
        el.outlineModalTabs.appendChild(btn);
      }
      if (defaultTab) renderModalOutlinePanel(entry, defaultTab);
    }

    const diag = diagrams[String(card.id)];
    el.outlineModalDiagramWrap.innerHTML = "";
    if (diag) {
      el.outlineModalDiagramWrap.hidden = false;
      const head = document.createElement("div");
      head.className = "outline-diagram-head";
      head.textContent = `📐 関連図解（${diag.type}）：${diag.title}（クリックで拡大）`;
      const canvas = document.createElement("div");
      canvas.className = "diagram-canvas outline-diagram-canvas";
      canvas.innerHTML = diag.svg;
      canvas.addEventListener("click", () => openDiagramModal(card.id));
      el.outlineModalDiagramWrap.appendChild(head);
      el.outlineModalDiagramWrap.appendChild(canvas);
    } else {
      el.outlineModalDiagramWrap.hidden = true;
    }

    el.outlineModal.hidden = false;
  }

  function closeOutlineModal() {
    el.outlineModal.hidden = true;
  }

  // --- Technical Glossary Modal ---
  const GLOSSARY_ALPHA_GROUPS = [
    { key: "all", label: "すべて" },
    { key: "英数", label: "英数" },
    { key: "あ", label: "あ", chars: "あいうえお" },
    { key: "か", label: "か", chars: "かきくけこがぎぐげご" },
    { key: "さ", label: "さ", chars: "さしすせそざじずぜぞ" },
    { key: "た", label: "た", chars: "たちつてとだぢづでど" },
    { key: "な", label: "な", chars: "なにぬねの" },
    { key: "は", label: "は", chars: "はひふへほばびぶべぼぱぴぷぺぽ" },
    { key: "ま", label: "ま", chars: "まみむめも" },
    { key: "や", label: "や", chars: "やゆよ" },
    { key: "ら", label: "ら", chars: "らりるれろ" },
    { key: "わ", label: "わ", chars: "わをん" }
  ];

  const glossaryState = {
    search: "",
    category: "all",
    alpha: "all",
    contextOnly: false
  };

  function getCurrentCardId() {
    const filtered = getFilteredCards();
    if (filtered.length === 0) return null;
    const card = filtered[state.currentIndex];
    return card ? card.id : null;
  }

  function jumpToCard(cardId) {
    closeGlossaryModal();
    closeOutlineModal();
    closeDiagramModal();

    let filtered = getFilteredCards();
    let idx = filtered.findIndex((c) => c.id === cardId);
    if (idx === -1) {
      state.category = "all";
      state.paper = "all";
      state.mastery = "all";
      state.search = "";
      el.paperFilter.value = "all";
      el.masteryFilter.value = "all";
      el.searchInput.value = "";
      filtered = getFilteredCards();
      idx = filtered.findIndex((c) => c.id === cardId);
    }
    if (idx === -1) return;

    state.viewMode = "study";
    state.currentIndex = idx;
    setFlipped(false);
    render();
    el.cardStage.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function matchesGlossaryAlpha(item, alphaKey) {
    if (alphaKey === "all") return true;
    if (alphaKey === "英数") {
      return /^[A-Za-z0-9]/.test(item.term || "") || /^[a-z0-9]/i.test(item.reading || "");
    }
    const group = GLOSSARY_ALPHA_GROUPS.find((g) => g.key === alphaKey);
    if (!group || !group.chars) return true;
    const first = (item.reading || "").trim().charAt(0);
    return group.chars.includes(first);
  }

  function renderGlossaryCategories() {
    const counts = {};
    for (const g of glossary) {
      counts[g.category] = (counts[g.category] || 0) + 1;
    }
    const cats = ["all", ...Object.keys(counts)];
    el.glossaryCategoryBar.innerHTML = "";
    for (const cat of cats) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn" + (glossaryState.category === cat ? " active" : "");
      const cnt = cat === "all" ? glossary.length : counts[cat];
      btn.textContent = `${cat === "all" ? "すべて" : cat} (${cnt})`;
      btn.addEventListener("click", () => {
        glossaryState.category = cat;
        renderGlossaryCategories();
        renderGlossaryList();
      });
      el.glossaryCategoryBar.appendChild(btn);
    }
  }

  function renderGlossaryAlphaBar() {
    el.glossaryAlphaBar.innerHTML = "";
    for (const grp of GLOSSARY_ALPHA_GROUPS) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "glossary-alpha-btn" + (glossaryState.alpha === grp.key ? " active" : "");
      btn.textContent = grp.label;
      btn.addEventListener("click", () => {
        glossaryState.alpha = grp.key;
        renderGlossaryAlphaBar();
        renderGlossaryList();
      });
      el.glossaryAlphaBar.appendChild(btn);
    }
  }

  function renderGlossaryList() {
    const q = glossaryState.search.trim().toLowerCase();
    const curId = getCurrentCardId();

    el.glossaryContextBtn.classList.toggle("active", glossaryState.contextOnly);
    el.glossaryContextBtn.disabled = curId === null;

    const items = glossary.filter((item) => {
      if (glossaryState.contextOnly && curId !== null) {
        if (!Array.isArray(item.relatedCards) || !item.relatedCards.includes(curId)) return false;
      }
      if (glossaryState.category !== "all" && item.category !== glossaryState.category) return false;
      if (!matchesGlossaryAlpha(item, glossaryState.alpha)) return false;
      if (q) {
        const hay = `${item.term} ${item.reading} ${item.en || ""} ${item.shortDef} ${item.detail} ${item.keyNumbers || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    el.glossaryCount.textContent = `${items.length} / ${glossary.length} 語`;
    el.glossaryList.innerHTML = "";

    if (items.length === 0) {
      const empty = document.createElement("div");
      empty.className = "glossary-empty";
      empty.textContent = "一致する用語が見つかりません。検索語やフィルタを緩めてお試しください。";
      el.glossaryList.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    for (const item of items) {
      const cardEl = document.createElement("article");
      cardEl.className = "glossary-item";

      const head = document.createElement("div");
      head.className = "glossary-item-head";

      const titleWrap = document.createElement("div");
      titleWrap.className = "glossary-title-wrap";
      const termEl = document.createElement("h3");
      termEl.className = "glossary-term";
      termEl.textContent = item.term;
      titleWrap.appendChild(termEl);

      const metaSub = document.createElement("span");
      metaSub.className = "glossary-reading";
      metaSub.textContent = item.en ? `${item.reading} ／ ${item.en}` : item.reading;
      titleWrap.appendChild(metaSub);

      const catBadge = document.createElement("span");
      catBadge.className = "badge badge-cat";
      catBadge.textContent = item.category;

      head.appendChild(titleWrap);
      head.appendChild(catBadge);
      cardEl.appendChild(head);

      const shortEl = document.createElement("p");
      shortEl.className = "glossary-short";
      shortEl.textContent = item.shortDef;
      cardEl.appendChild(shortEl);

      const detailEl = document.createElement("p");
      detailEl.className = "glossary-detail";
      detailEl.textContent = item.detail;
      cardEl.appendChild(detailEl);

      const foot = document.createElement("div");
      foot.className = "glossary-item-foot";

      if (item.keyNumbers) {
        const numBadge = document.createElement("span");
        numBadge.className = "glossary-numbers";
        numBadge.textContent = `🔢 ${item.keyNumbers}`;
        foot.appendChild(numBadge);
      }

      if (Array.isArray(item.relatedCards) && item.relatedCards.length > 0) {
        const linksWrap = document.createElement("div");
        linksWrap.className = "glossary-card-links";
        for (const cid of item.relatedCards) {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "glossary-card-pill" + (cid === curId ? " is-current" : "");
          btn.title = cardTitleById.get(cid) || `Card #${cid}`;
          btn.textContent = `Card #${cid}`;
          btn.addEventListener("click", () => jumpToCard(cid));
          linksWrap.appendChild(btn);
        }
        foot.appendChild(linksWrap);
      }

      if (foot.childElementCount > 0) {
        cardEl.appendChild(foot);
      }
      frag.appendChild(cardEl);
    }
    el.glossaryList.appendChild(frag);
  }

  function openGlossaryModal(contextOnly = false) {
    glossaryState.contextOnly = Boolean(contextOnly);
    renderGlossaryCategories();
    renderGlossaryAlphaBar();
    renderGlossaryList();
    el.glossaryModal.hidden = false;
    setTimeout(() => el.glossarySearchInput.focus(), 20);
  }

  function closeGlossaryModal() {
    el.glossaryModal.hidden = true;
  }

  el.glossaryBtn.addEventListener("click", () => openGlossaryModal(false));
  el.glossaryModalCloseBtn.addEventListener("click", closeGlossaryModal);
  el.glossaryModal.addEventListener("click", (e) => {
    if (e.target === el.glossaryModal) closeGlossaryModal();
  });
  el.glossarySearchInput.addEventListener("input", (e) => {
    glossaryState.search = e.target.value;
    renderGlossaryList();
  });
  el.glossaryContextBtn.addEventListener("click", () => {
    glossaryState.contextOnly = !glossaryState.contextOnly;
    renderGlossaryList();
  });

  el.flipBtn.addEventListener("click", () => {
    el.flashcard.classList.toggle("is-flipped");
  });

  el.outlineBtn.addEventListener("click", openOutlineModal);
  el.outlineModalCloseBtn.addEventListener("click", closeOutlineModal);
  el.outlineModal.addEventListener("click", (e) => {
    if (e.target === el.outlineModal) closeOutlineModal();
  });

  el.prevBtn.addEventListener("click", () => moveCard(-1));
  el.nextBtn.addEventListener("click", () => moveCard(1));

  el.rateWeakBtn.addEventListener("click", () => rateCurrent("weak"));
  el.rateReviewBtn.addEventListener("click", () => rateCurrent("review"));
  el.rateMasteredBtn.addEventListener("click", () => rateCurrent("mastered"));

  el.cardMemoInput.addEventListener("input", (e) => {
    const filtered = getFilteredCards();
    if (filtered.length === 0) return;
    const card = filtered[state.currentIndex];
    state.memos[String(card.id)] = e.target.value;
    savePersisted();
  });

  el.exportProgressBtn.addEventListener("click", () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      progress: state.progress,
      memos: state.memos
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "pe_water_flashcards_progress.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  el.importProgressInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (imported.progress && typeof imported.progress === "object") {
          state.progress = imported.progress;
        }
        if (imported.memos && typeof imported.memos === "object") {
          state.memos = imported.memos;
        }
        savePersisted();
        render();
      } catch (err) {
        alert("JSONファイルの読み込みに失敗しました: " + err.message);
      }
    };
    reader.readAsText(file, "utf-8");
    e.target.value = "";
  });

  el.resetProgressBtn.addEventListener("click", () => {
    if (!confirm("習得記録とメモをすべてリセットしますか？")) return;
    state.progress = {};
    state.memos = {};
    savePersisted();
    render();
  });

  document.addEventListener("keydown", (e) => {
    if (!el.diagramModal.hidden) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeDiagramModal();
      }
      return;
    }
    if (!el.glossaryModal.hidden) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeGlossaryModal();
      }
      return;
    }
    if (!el.outlineModal.hidden) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeOutlineModal();
      }
      return;
    }

    const active = document.activeElement;
    if (active && (active.tagName === "INPUT" || active.tagName === "TEXTAREA" || active.tagName === "SELECT")) {
      return;
    }
    if (state.viewMode !== "study") return;

    if (e.code === "Space") {
      e.preventDefault();
      el.flashcard.classList.toggle("is-flipped");
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      moveCard(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      moveCard(1);
    } else if (e.key === "1") {
      rateCurrent("weak");
    } else if (e.key === "2") {
      rateCurrent("review");
    } else if (e.key === "3") {
      rateCurrent("mastered");
    } else if (e.key === "o" || e.key === "O") {
      openOutlineModal();
    } else if (e.key === "d" || e.key === "D") {
      openGlossaryModal(false);
    } else if (e.key === "s" || e.key === "S") {
      shuffleCards();
    }
  });

  loadPersisted();
  render();
})();
