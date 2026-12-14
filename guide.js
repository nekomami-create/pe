(() => {
  "use strict";

  const THEME_KEY = "pe_water_flashcards_theme_v1";
  const cards = Array.isArray(window.PE_WATER_CARDS) ? window.PE_WATER_CARDS : [];
  const outlines = window.PE_WATER_OUTLINES && typeof window.PE_WATER_OUTLINES === "object"
    ? window.PE_WATER_OUTLINES
    : {};
  const diagrams = window.PE_WATER_DIAGRAMS && typeof window.PE_WATER_DIAGRAMS === "object"
    ? window.PE_WATER_DIAGRAMS
    : {};

  const PAPER_ORDER = ["必須Ⅰ", "Ⅱ-1", "Ⅱ-2", "Ⅲ"];
  const PAPER_LABELS = {
    all: "すべて",
    "必須Ⅰ": "必須科目Ⅰ（3枚）",
    "Ⅱ-1": "選択科目Ⅱ-1（緑1枚）",
    "Ⅱ-2": "選択科目Ⅱ-2（青2枚）",
    "Ⅲ": "選択科目Ⅲ（赤3枚）"
  };

  let state = {
    paper: "all",
    category: "all",
    search: "",
    activeTabById: {}
  };

  const el = {
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    paperTabs: document.getElementById("guidePaperTabs"),
    categoryFilter: document.getElementById("guideCategoryFilter"),
    searchInput: document.getElementById("guideSearchInput"),
    resultCount: document.getElementById("guideResultCount"),
    outlineList: document.getElementById("guideOutlineList"),
    diagramModal: document.getElementById("guideDiagramModal"),
    diagramModalType: document.getElementById("guideDiagramModalType"),
    diagramModalTitle: document.getElementById("guideDiagramModalTitle"),
    diagramModalCloseBtn: document.getElementById("guideDiagramModalCloseBtn"),
    diagramModalCanvas: document.getElementById("guideDiagramModalCanvas"),
    diagramModalCaption: document.getElementById("guideDiagramModalCaption")
  };

  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    el.themeToggleBtn.textContent = t === "dark" ? "☀️ ライト" : "🌙 ダーク";
  }

  function initFiltersFromUrl() {
    const p = new URLSearchParams(window.location.search).get("paper");
    if (p && PAPER_ORDER.includes(p)) {
      state.paper = p;
    }
    const cats = [...new Set(cards.map((c) => c.category))];
    el.categoryFilter.innerHTML = '<option value="all">全カテゴリ (' + cards.length + ')</option>';
    for (const cat of cats) {
      const cnt = cards.filter((c) => c.category === cat).length;
      const opt = document.createElement("option");
      opt.value = cat;
      opt.textContent = `${cat} (${cnt})`;
      el.categoryFilter.appendChild(opt);
    }
  }

  function renderPaperTabs() {
    const keys = ["all", ...PAPER_ORDER];
    el.paperTabs.innerHTML = "";
    for (const k of keys) {
      const cnt = k === "all"
        ? cards.length
        : cards.filter((c) => c.paperTypes.includes(k)).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "chip-btn" + (state.paper === k ? " active" : "");
      btn.textContent = `${PAPER_LABELS[k]} (${cnt})`;
      btn.addEventListener("click", () => {
        state.paper = k;
        render();
      });
      el.paperTabs.appendChild(btn);
    }
  }

  function getFiltered() {
    const q = state.search.trim().toLowerCase();
    return cards.filter((card) => {
      if (state.paper !== "all" && !card.paperTypes.includes(state.paper)) return false;
      if (state.category !== "all" && card.category !== state.category) return false;
      if (q) {
        const entry = outlines[String(card.id)] || {};
        const patternBlob = JSON.stringify(entry.patterns || {});
        const hay = [
          `no.${card.id}`,
          card.keyword,
          card.category,
          ...(card.examRefs || []),
          entry.patternAnalysis || "",
          patternBlob
        ]
          .join(" ")
          .toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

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

  function renderOutlineCard(card) {
    const entry = outlines[String(card.id)];
    const article = document.createElement("article");
    article.className = "guide-item-card";
    article.id = `theme-${card.id}`;

    const head = document.createElement("div");
    head.className = "guide-item-head";

    const titleWrap = document.createElement("div");
    const metaRow = document.createElement("div");
    metaRow.className = "guide-item-meta";

    const idBadge = document.createElement("span");
    idBadge.className = "badge badge-cat";
    idBadge.textContent = `No.${card.id} ${card.category}`;
    metaRow.appendChild(idBadge);

    for (const ref of card.examRefs || []) {
      const rSpan = document.createElement("span");
      rSpan.className = "ref-pill";
      rSpan.textContent = ref;
      metaRow.appendChild(rSpan);
    }

    const h3 = document.createElement("h3");
    h3.className = "guide-item-title";
    h3.textContent = card.keyword;

    titleWrap.appendChild(metaRow);
    titleWrap.appendChild(h3);

    const actionGroup = document.createElement("div");
    actionGroup.className = "guide-item-actions";

    const diag = diagrams[String(card.id)];
    if (diag) {
      const diagBtn = document.createElement("button");
      diagBtn.type = "button";
      diagBtn.className = "btn btn-outline btn-sm";
      diagBtn.textContent = "📐 図解";
      diagBtn.title = diag.title;
      diagBtn.addEventListener("click", () => openGuideDiagramModal(card.id));
      actionGroup.appendChild(diagBtn);
    }

    const cardLink = document.createElement("a");
    cardLink.href = `index.html?card=${card.id}`;
    cardLink.className = "btn btn-outline btn-sm";
    cardLink.textContent = "🗂 単語カードで復習";
    actionGroup.appendChild(cardLink);

    head.appendChild(titleWrap);
    head.appendChild(actionGroup);
    article.appendChild(head);

    if (!entry) {
      const p = document.createElement("p");
      p.textContent = "骨子データが見つかりません。";
      article.appendChild(p);
      return article;
    }

    const analysisBox = document.createElement("div");
    analysisBox.className = "pattern-analysis-box";
    const paTitle = document.createElement("span");
    paTitle.className = "pa-label";
    paTitle.textContent = "出題パターン分析";
    const paBody = document.createElement("span");
    paBody.textContent = entry.patternAnalysis || "";
    analysisBox.appendChild(paTitle);
    analysisBox.appendChild(paBody);
    article.appendChild(analysisBox);

    const availableTabs = PAPER_ORDER.filter((pt) => entry.patterns && entry.patterns[pt]);
    let activeTab = state.activeTabById[card.id];
    if (!activeTab || !availableTabs.includes(activeTab)) {
      activeTab = state.paper !== "all" && availableTabs.includes(state.paper)
        ? state.paper
        : availableTabs[0];
    }

    const tabBar = document.createElement("div");
    tabBar.className = "outline-tab-bar";
    tabBar.setAttribute("role", "tablist");

    const panel = document.createElement("div");
    panel.className = "outline-panel";

    function renderPanel(pt) {
      tabBar.querySelectorAll("button").forEach((b) => {
        b.classList.toggle("active", b.dataset.paper === pt);
      });
      const pdata = entry.patterns[pt];
      panel.innerHTML = "";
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
      panel.appendChild(promptBox);

      const ul = document.createElement("ul");
      ul.className = "outline-step-list";
      for (const step of pdata.outline || []) {
        const li = document.createElement("li");
        li.appendChild(formatOutlineItem(step));
        ul.appendChild(li);
      }
      panel.appendChild(ul);
    }

    for (const pt of availableTabs) {
      const tbtn = document.createElement("button");
      tbtn.type = "button";
      tbtn.className = "outline-tab-btn" + (pt === activeTab ? " active" : "");
      tbtn.dataset.paper = pt;
      tbtn.textContent = `${pt} の骨子`;
      tbtn.addEventListener("click", () => {
        state.activeTabById[card.id] = pt;
        renderPanel(pt);
      });
      tabBar.appendChild(tbtn);
    }

    article.appendChild(tabBar);
    renderPanel(activeTab);
    article.appendChild(panel);
    return article;
  }

  function render() {
    renderPaperTabs();
    const filtered = getFiltered();
    el.resultCount.textContent = `${filtered.length} / ${cards.length} テーマ表示中`;
    el.outlineList.innerHTML = "";
    if (filtered.length === 0) {
      const p = document.createElement("p");
      p.className = "guide-note";
      p.textContent = "条件に一致するテーマがありません。検索語またはフィルタを変更してください。";
      el.outlineList.appendChild(p);
      return;
    }
    const frag = document.createDocumentFragment();
    for (const card of filtered) {
      frag.appendChild(renderOutlineCard(card));
    }
    el.outlineList.appendChild(frag);
  }

  applyTheme(localStorage.getItem(THEME_KEY) || "light");
  el.themeToggleBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem(THEME_KEY, next);
    applyTheme(next);
  });

  el.categoryFilter.addEventListener("change", (e) => {
    state.category = e.target.value;
    render();
  });

  el.searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    render();
  });

  function openGuideDiagramModal(cardId) {
    const diag = diagrams[String(cardId)];
    if (!diag) return;
    el.diagramModalType.textContent = diag.type;
    el.diagramModalTitle.textContent = `No.${cardId} ${diag.title}`;
    el.diagramModalCanvas.innerHTML = diag.svg;
    el.diagramModalCaption.textContent = diag.caption;
    el.diagramModal.hidden = false;
  }

  function closeGuideDiagramModal() {
    el.diagramModal.hidden = true;
  }

  el.diagramModalCloseBtn.addEventListener("click", closeGuideDiagramModal);
  el.diagramModal.addEventListener("click", (e) => {
    if (e.target === el.diagramModal) closeGuideDiagramModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!el.diagramModal.hidden && e.key === "Escape") {
      e.preventDefault();
      closeGuideDiagramModal();
    }
  });

  initFiltersFromUrl();
  render();
})();
