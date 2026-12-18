(function () {
  const dataset = window.LAB_PAPERS_BUNDLE;
  const directionIndex = new Map();
  const directionHint = "点击名称筛选论文，点击箭头展开或收起。括号内为该方向的论文总数。";

  const tiers = ["T1", "T2", "T3"];
  const zones = ["1区", "2区", "3区", "4区"];
  const rankings = [
    { key: "caai", name: "CAAI", options: tiers, style: "caai", note: "2026 公示稿" },
    { key: "cie", name: "CIE", options: tiers, style: "cie" },
    { key: "casZone", name: "中科院", options: zones, style: "cas", note: "2025 大类" },
    { key: "xrZone", name: "新锐", options: zones, style: "xr", note: "2026 大类" },
    { key: "jcrQuartiles", name: "JCR", options: ["Q1", "Q2", "Q3", "Q4"], style: "jcr", note: "2026 发布 · 2025 JIF" },
  ];

  function rankValues(paper, key) {
    if (key === "jcrQuartiles") {
      return [...new Set(Object.values(paper.jcrQuartiles))].sort();
    }
    const value = paper[key];
    return value && value !== "N" && value !== "NONE" ? [value] : [];
  }

  const state = {
    ...Object.fromEntries(rankings.map(({ key }) => [key, "ALL"])),
    selectedCCF: "ALL",
    selectedCORE: "ALL",
    selectedTHCPL: "ALL",
    selectedNCS: "ALL",
    selectedSCI: "ALL",
    selectedField: "ALL",
    selectedDirection: "ALL",
    selectedYear: "ALL",
    selectedType: "ALL",
    yearSortOrder: "DESC",
    searchQuery: "",
  };

  const CCF_COLORS = {
    A: "#c52b2b",
    B: "#e88b25",
    C: "#159a53",
    N: "#94a3b8",
  };

  const CHIP_TONES = {
    ccf: {
      ALL: "chip--blue",
      A: "chip--red",
      B: "chip--orange",
      C: "chip--green",
      N: "chip--slate",
    },
    core: {
      ALL: "chip--blue",
      "A*": "chip--purple",
      A: "chip--indigo",
      B: "chip--sky",
      C: "chip--teal",
      N: "chip--slate",
    },
    thcpl: {
      ALL: "chip--blue",
      A: "chip--rose",
      B: "chip--amber",
      N: "chip--slate",
    },
    ncs: {
      ALL: "chip--blue",
      NCS: "chip--purple",
      NCS_SUB: "chip--indigo",
    },
    sci: {
      ALL: "chip--blue",
      SCI1: "chip--teal",
      SCI2: "chip--sky",
      SCI3: "chip--slate",
      SCI4: "chip--orange",
    },
    field: "chip--blue",
    direction: "chip--indigo",
    year: "chip--blue",
    type: "chip--indigo",
  };

  const BADGE_CLASSES = {
    ccf: {
      A: "badge--ccf-a",
      B: "badge--ccf-b",
      C: "badge--ccf-c",
      N: "badge--ccf-none",
    },
    core: {
      "A*": "badge--core-star",
      A: "badge--core-a",
      B: "badge--core-b",
      C: "badge--core-c",
      N: "badge--ccf-none",
    },
    thcpl: {
      A: "badge--thcpl-a",
      B: "badge--thcpl-b",
      N: "badge--ccf-none",
    },
    ncs: {
      NCS: "badge--ncs-main",
      NCS_SUB: "badge--ncs-sub",
    },
    sci: {
      SCI1: "badge--sci-1",
      SCI2: "badge--sci-2",
      SCI3: "badge--sci-3",
      SCI4: "badge--sci-4",
    },
  };

  const DIRECTION_BADGES = {
    "量子科技": "badge--direction-cyan",
    "先进计算与网络": "badge--direction-blue",
    "人工智能": "badge--direction-violet",
    "交叉科学与智能应用": "badge--direction-lime",
    "软件工程": "badge--direction-amber",
    "网络空间安全": "badge--direction-rose",
  };

  const elements = {
    summaryStats: document.getElementById("summaryStats"),
    yearChart: document.getElementById("yearChart"),
    ccfChart: document.getElementById("ccfChart"),
    searchInput: document.getElementById("searchInput"),
    filterRows: document.getElementById("filterRows"),
    clearFiltersBtn: document.getElementById("clearFiltersBtn"),
    resultsCount: document.getElementById("resultsCount"),
    activeSummary: document.getElementById("activeSummary"),
    sortControls: document.getElementById("sortControls"),
    papersList: document.getElementById("papersList"),
    emptyResults: document.getElementById("emptyResults"),
  };

  let papers = [];
  let years = [];
  let searchTimer;

  try {
    if (!dataset || !dataset.papers?.length || !Array.isArray(dataset.directionTree)) {
      throw new Error("请运行 python scripts/build_papers_bundle.py 生成论文数据和研究方向树。");
    }

    indexDirections(dataset.directionTree, []);
    papers = dataset.papers.map(function (raw) {
      const paper = normalizePaper(raw, raw.id || raw.title || "paper");
      // A paper with several tags in one branch contributes only once to each ancestor.
      paper.directionLabels = new Set(paper.researchDirections.flatMap(tag => directionIndex.get(tag).path));
      paper.directionLabels.forEach(label => directionIndex.get(label).count++);
      paper.searchText = [
        paper.title, paper.authors, paper.venue, paper.abstract, paper.issn,
        paper.casCategory, paper.xrCategory, ...Object.keys(paper.jcrQuartiles),
        ...rankings.flatMap(({ key, name }) => rankValues(paper, key).map(value => name + " " + value)),
        [...paper.directionLabels].join(" "), getNCSLabel(paper.ncsCategory), getSCILabel(paper.sciZone),
      ].join("\n").toLowerCase();
      return paper;
    });
    years = Array.from(new Set(papers.map(paper => paper.year))).sort((a, b) => b - a);

    bindMainEvents();
    renderStats();
    renderFilters();
    sortPapers();
    // Keep each card and its lazy-loaded image alive across filter changes.
    elements.papersList.innerHTML = papers.map(renderPaperCard).join("");
    papers.forEach((paper, index) => {
      paper.card = elements.papersList.children[index];
    });
    renderResults();
  } catch (error) {
    console.error(error);
    renderFatalState(error);
  }

  function bindMainEvents() {
    function scheduleSearch(event) {
      clearTimeout(searchTimer);
      if (event.isComposing) return;
      state.searchQuery = event.target.value;
      searchTimer = setTimeout(renderResults, 120);
    }

    elements.searchInput.addEventListener("input", scheduleSearch);
    elements.searchInput.addEventListener("compositionend", scheduleSearch);

    elements.filterRows.addEventListener("click", function (event) {
      const toggle = event.target.closest(".direction-toggle");
      if (toggle) {
        const children = document.getElementById(toggle.getAttribute("aria-controls"));
        children.hidden = !children.hidden;
        toggle.setAttribute("aria-expanded", String(!children.hidden));
        return;
      }

      const button = event.target.closest("[data-filter]");

      if (!button) {
        return;
      }

      const key = button.dataset.filter;
      const rawValue = button.dataset.value;

      if (String(state[key]) === rawValue) {
        return;
      }

      state[key] = key === "selectedYear" && rawValue !== "ALL" ? Number(rawValue) : rawValue;
      syncFilterButtons();
      renderResults();
    });

    elements.clearFiltersBtn.addEventListener("click", function () {
      resetState();
      syncFilterButtons();
      renderResults();
    });

    elements.sortControls.addEventListener("click", function (event) {
      const button = event.target.closest("[data-sort-order]");

      if (!button || button.dataset.sortOrder === state.yearSortOrder) {
        return;
      }

      state.yearSortOrder = button.dataset.sortOrder === "ASC" ? "ASC" : "DESC";
      sortPapers();
      elements.papersList.replaceChildren(...papers.map(paper => paper.card));
      renderResults();
    });

    elements.papersList.addEventListener("error", function (event) {
      const image = event.target;

      if (!(image instanceof HTMLImageElement)) {
        return;
      }

      const figure = image.closest(".paper-card__figure");
      const media = figure ? figure.querySelector(".paper-card__figure-media") : null;

      if (!figure || !media || figure.classList.contains("is-missing")) {
        return;
      }

      figure.classList.add("is-missing");
      media.innerHTML =
        '<div class="paper-card__figure-placeholder">' +
        "<strong>本地 PNG 未找到</strong>" +
        "</div>";
    }, true);
  }

  function resetState() {
    rankings.forEach(({ key }) => { state[key] = "ALL"; });
    state.selectedCCF = "ALL";
    state.selectedCORE = "ALL";
    state.selectedTHCPL = "ALL";
    state.selectedNCS = "ALL";
    state.selectedSCI = "ALL";
    state.selectedField = "ALL";
    state.selectedDirection = "ALL";
    state.selectedYear = "ALL";
    state.selectedType = "ALL";
    state.searchQuery = "";
    elements.searchInput.value = "";
  }

  function renderStats() {
    const totalCount = papers.length;
    const ccfACount = papers.filter(function (paper) { return paper.ccf === "A"; }).length;
    const coreACount = papers.filter(function (paper) { return paper.core === "A*" || paper.core === "A"; }).length;
    const thcplACount = papers.filter(function (paper) { return paper.thcpl === "A"; }).length;
    const ncsCount = papers.filter(function (paper) { return paper.ncsCategory === "NCS"; }).length;
    const ncsSubCount = papers.filter(function (paper) { return paper.ncsCategory === "NCS_SUB"; }).length;
    const sci1Count = papers.filter(function (paper) { return paper.sciZone === "SCI1"; }).length;
    const sci2Count = papers.filter(function (paper) { return paper.sciZone === "SCI2"; }).length;
    const rankCount = (key, value) => papers.filter(paper => rankValues(paper, key).includes(value)).length;

    const cards = [
      { label: "总论文数", value: totalCount, tone: "blue" },
      { label: "CCF A 类", value: ccfACount, tone: "red" },
      { label: "CORE A / A*", value: coreACount, tone: "gold" },
      { label: "THCPL A 类", value: thcplACount, tone: "rose" },
      { label: "NCS", note: "(nature, cell, science)", value: ncsCount, tone: "violet" },
      { label: "NCS子刊", value: ncsSubCount, tone: "indigo" },
      { label: "SCI 1区 / 2区", note: "原始标注", value: sci1Count + " / " + sci2Count, tone: "sky" },
      { label: "CAAI T1", value: rankCount("caai", "T1"), tone: "teal" },
      { label: "CIE T1", value: rankCount("cie", "T1"), tone: "blue" },
      { label: "中科院 1区", note: "2025 大类", value: rankCount("casZone", "1区"), tone: "green" },
      { label: "新锐 1区", note: "2026 大类", value: rankCount("xrZone", "1区"), tone: "indigo" },
      { label: "JCR Q1", note: "至少一个学科", value: rankCount("jcrQuartiles", "Q1"), tone: "violet" },
    ];

    elements.summaryStats.innerHTML = cards
      .map(function (card) {
        return (
          '<article class="stat-card stat-card--' +
          card.tone +
          '">' +
          '<span class="stat-card__value">' +
          card.value +
          "</span>" +
          '<span class="stat-card__label">' +
          escapeHtml(card.label) +
          (card.note ? '<small class="stat-card__note">' + escapeHtml(card.note) + "</small>" : "") +
          "</span>" +
          "</article>"
        );
      })
      .join("");

    renderYearChart();
    renderCCFChart();
  }

  function renderYearChart() {
    const yearMap = new Map();

    papers.forEach(function (paper) {
      yearMap.set(paper.year, (yearMap.get(paper.year) || 0) + 1);
    });

    const chartData = Array.from(yearMap.entries())
      .sort(function (left, right) {
        return left[0] - right[0];
      })
      .map(function (entry) {
        return { year: entry[0], count: entry[1] };
      });

    const maxCount = Math.max.apply(
      null,
      chartData.map(function (item) {
        return item.count;
      }),
    );

    const yearRow = chartData
      .map(function (item) {
        return '<td class="year-chart__year-cell">' + item.year + "</td>";
      })
      .join("");

    const barRow = chartData
      .map(function (item) {
        const height = maxCount ? Math.max(10, Math.round((item.count / maxCount) * 100)) : 0;

        return (
          '<td class="year-chart__bar-cell">' +
          '<div class="year-chart__bar-track">' +
          '<div class="year-chart__bar-fill" style="--bar-height:' +
          height +
          '%;"></div>' +
          "</div>" +
          "</td>"
        );
      })
      .join("");

    const countRow = chartData
      .map(function (item) {
        return '<td class="year-chart__count">' + item.count + "</td>";
      })
      .join("");

    elements.yearChart.innerHTML =
      '<table class="year-chart__table">' +
      "<tbody>" +
      '<tr><th class="year-chart__label" scope="row">年份</th>' +
      yearRow +
      "</tr>" +
      '<tr><th class="year-chart__label" scope="row">趋势</th>' +
      barRow +
      "</tr>" +
      '<tr><th class="year-chart__label" scope="row">篇数</th>' +
      countRow +
      "</tr>" +
      "</tbody>" +
      "</table>";
  }

  function renderCCFChart() {
    const order = ["A", "B", "C", "N"];
    const totals = { A: 0, B: 0, C: 0, N: 0 };

    papers.forEach(function (paper) {
      totals[paper.ccf] = (totals[paper.ccf] || 0) + 1;
    });

    const totalCount = papers.length;
    const radius = 54;
    const circumference = 2 * Math.PI * radius;
    let offset = 0;

    const segments = order
      .map(function (grade) {
        const value = totals[grade];
        const length = totalCount ? (value / totalCount) * circumference : 0;
        const circle =
          '<circle class="ccf-chart__segment" cx="70" cy="70" r="' +
          radius +
          '" stroke="' +
          CCF_COLORS[grade] +
          '" stroke-dasharray="' +
          length.toFixed(3) +
          " " +
          circumference.toFixed(3) +
          '" stroke-dashoffset="' +
          (-offset).toFixed(3) +
          '"></circle>';

        offset += length;
        return circle;
      })
      .join("");

    const legend = order
      .map(function (grade) {
        return (
          '<div class="legend-item">' +
          '<span class="legend-item__dot" style="background:' +
          CCF_COLORS[grade] +
          ';"></span>' +
          '<span class="legend-item__name">' +
          escapeHtml(grade === "N" ? "非 CCF" : "CCF " + grade) +
          "</span>" +
          '<span class="legend-item__value">' +
          totals[grade] +
          "</span>" +
          "</div>"
        );
      })
      .join("");

    elements.ccfChart.innerHTML =
      '<div class="ccf-chart__wrap">' +
      '<div class="ccf-chart__donut">' +
      '<svg viewBox="0 0 140 140" role="img" aria-hidden="true">' +
      '<circle class="ccf-chart__ring-bg" cx="70" cy="70" r="' +
      radius +
      '"></circle>' +
      segments +
      "</svg>" +
      '<div class="ccf-chart__center"><div><strong>' +
      totalCount +
      '</strong><span>篇论文</span></div></div>' +
      "</div>" +
      '<div class="ccf-chart__legend"><div class="legend-list">' +
      legend +
      "</div></div>" +
      "</div>";
  }

  function renderFilters() {
    elements.filterRows.innerHTML = [
      createFilterRow(
        "CCF 等级",
        createOptionButtons(
          ["ALL", "A", "B", "C", "N"],
          "selectedCCF",
          function (value) {
            if (value === "ALL") {
              return "全部";
            }

            return value === "N" ? "非 CCF" : "CCF " + value;
          },
          function (value) {
            return value === "ALL" ? papers.length : papers.filter(function (paper) { return paper.ccf === value; }).length;
          },
          function (value) {
            return CHIP_TONES.ccf[value];
          },
        ),
      ),
      createFilterRow(
        "CORE 等级",
        createOptionButtons(
          ["ALL", "A*", "A", "B", "C", "N"],
          "selectedCORE",
          function (value) {
            if (value === "ALL") {
              return "全部";
            }

            return value === "N" ? "非 CORE" : "CORE " + value;
          },
          function (value) {
            return value === "ALL" ? papers.length : papers.filter(function (paper) { return paper.core === value; }).length;
          },
          function (value) {
            return CHIP_TONES.core[value];
          },
        ),
      ),
      createFilterRow(
        "THCPL 等级",
        createOptionButtons(
          ["ALL", "A", "B", "N"],
          "selectedTHCPL",
          function (value) {
            if (value === "ALL") {
              return "全部";
            }

            return value === "N" ? "非 THCPL" : "THCPL " + value;
          },
          function (value) {
            return value === "ALL" ? papers.length : papers.filter(function (paper) { return paper.thcpl === value; }).length;
          },
          function (value) {
            return CHIP_TONES.thcpl[value];
          },
        ),
      ),
      createFilterRow(
        "NCS 标签",
        createOptionButtons(
          ["ALL"].concat(dataset.ncsCategories),
          "selectedNCS",
          function (value) {
            return value === "ALL" ? "全部" : getNCSLabel(value);
          },
          function (value) {
            return value === "ALL" ? papers.length : papers.filter(function (paper) { return paper.ncsCategory === value; }).length;
          },
          function (value) {
            return CHIP_TONES.ncs[value];
          },
        ),
      ),
      createFilterRow(
        "SCI 原标",
        createOptionButtons(
          ["ALL"].concat(dataset.sciZones),
          "selectedSCI",
          function (value) {
            return value === "ALL" ? "全部" : getSCILabel(value);
          },
          function (value) {
            return value === "ALL" ? papers.length : papers.filter(function (paper) { return paper.sciZone === value; }).length;
          },
          function (value) {
            return CHIP_TONES.sci[value];
          },
        ),
      ),
      ...rankings.map(({ key, name, options }) => createFilterRow(
        name + (options === tiers ? " 等级" : " 分区"),
        createOptionButtons(
          ["ALL", ...options], key,
          value => value === "ALL" ? "全部" : name + " " + value,
          value => value === "ALL" ? papers.length : papers.filter(paper => rankValues(paper, key).includes(value)).length,
          value => value === "ALL" ? "chip--blue" : ["chip--teal", "chip--sky", "chip--indigo", "chip--slate"][options.indexOf(value)],
        ),
      )),
      createFilterRow(
        "研究领域",
        createOptionButtons(
          ["ALL"].concat(dataset.ccfFields),
          "selectedField",
          function (value) {
            return value === "ALL" ? "全部" : value;
          },
          null,
          function () {
            return CHIP_TONES.field;
          },
        ),
      ),
      createFilterRow("研究方向", createDirectionTree()),
      createFilterRow(
        "年份 / 类型",
        createOptionButtons(
          ["ALL"].concat(years),
          "selectedYear",
          function (value) {
            return value === "ALL" ? "全部年份" : String(value);
          },
          null,
          function () {
            return CHIP_TONES.year;
          },
        ) +
          createOptionButtons(
            ["ALL", "journal", "conference"],
            "selectedType",
            function (value) {
              if (value === "ALL") {
                return "全部类型";
              }

              return value === "journal" ? "期刊" : "会议";
            },
            null,
            function () {
              return CHIP_TONES.type;
            },
          ),
      ),
    ].join("");
  }

  function createFilterRow(label, chips) {
    return (
      '<div class="filter-row">' +
      '<div class="filter-row__label">' +
      escapeHtml(label) +
      "</div>" +
      '<div class="filter-row__chips">' +
      chips +
      "</div>" +
      "</div>"
    );
  }

  function createOptionButtons(options, key, labelResolver, countResolver, toneResolver) {
    return options.map(function (value) {
      const count = countResolver ? countResolver(value) : null;
      return createChip(key, value, labelResolver(value), toneResolver(value), count);
    }).join("");
  }

  function createChip(key, value, label, tone, count = null) {
    const active = String(state[key]) === String(value);
    return `<button type="button" class="chip ${tone}${active ? " is-active" : ""}"
      data-filter="${key}" data-value="${escapeAttribute(value)}" aria-pressed="${active}">
      <span>${escapeHtml(label)}</span>
      ${count === null ? "" : '<span class="chip__count">(' + count + ")</span>"}
    </button>`;
  }

  function indexDirections(nodes, parents) {
    for (const node of nodes) {
      const label = typeof node === "string" ? node : node.label;
      const path = [...parents, label];
      directionIndex.set(label, { path, count: 0 });
      if (node.children) indexDirections(node.children, path);
    }
  }

  function createDirectionTree() {
    let nextId = 0;
    function renderNode(node) {
      const label = typeof node === "string" ? node : node.label;
      const { path, count } = directionIndex.get(label);
      const button = createChip("selectedDirection", label, label, CHIP_TONES.direction, count);
      if (typeof node === "string") return button;

      const expanded = path.length === 1;
      const id = `direction-children-${nextId++}`;
      return `<div class="direction-group">
        <div class="direction-heading">
          <button type="button" class="direction-toggle" aria-controls="${id}"
            aria-expanded="${expanded}" aria-label="展开或收起${escapeAttribute(label)}"></button>
          ${button}
        </div>
        <div class="direction-children" id="${id}"${expanded ? "" : " hidden"}>
          ${node.children.map(renderNode).join("")}
        </div>
      </div>`;
    }

    return `<div class="direction-filter">
      <div class="direction-toolbar">
        ${createChip("selectedDirection", "ALL", "全部", CHIP_TONES.direction, papers.length)}
        <span id="directionHint">${directionHint}</span>
      </div>
      <div class="direction-tree" role="group" aria-label="研究方向">
        ${dataset.directionTree.map(renderNode).join("")}
      </div>
    </div>`;
  }

  function syncFilterButtons() {
    elements.filterRows.querySelectorAll("[data-filter]").forEach(function (button) {
      const active = button.dataset.value === String(state[button.dataset.filter]);
      if (active !== button.classList.contains("is-active")) {
        button.classList.toggle("is-active", active);
        button.setAttribute("aria-pressed", String(active));
      }
    });

    document.getElementById("directionHint").textContent = directionIndex.get(state.selectedDirection)?.path.join(" / ") || directionHint;
  }

  function renderResults() {
    clearTimeout(searchTimer);
    const query = state.searchQuery.trim().toLowerCase();
    let count = 0;
    for (const paper of papers) {
      const hidden = !matchesFilters(paper, query);
      if (!hidden) count++;
      if (paper.card.hidden !== hidden) {
        paper.card.hidden = hidden;
      }
    }

    elements.resultsCount.innerHTML =
      '显示 <strong>' + count + "</strong> / " + papers.length + " 篇论文";
    elements.activeSummary.textContent = buildActiveSummary(count);
    elements.clearFiltersBtn.hidden = !hasActiveCriteria();
    elements.emptyResults.hidden = count !== 0;
  }

  function sortPapers() {
    renderSortControls();
    papers.sort(function (left, right) {
      if (left.year !== right.year) {
        return state.yearSortOrder === "ASC" ? left.year - right.year : right.year - left.year;
      }

      return left.title.localeCompare(right.title);
    });
  }

  function matchesFilters(paper, query) {
    if (state.selectedCCF !== "ALL" && paper.ccf !== state.selectedCCF) {
      return false;
    }

    if (state.selectedCORE !== "ALL" && paper.core !== state.selectedCORE) {
      return false;
    }

    if (state.selectedTHCPL !== "ALL" && paper.thcpl !== state.selectedTHCPL) {
      return false;
    }

    if (state.selectedNCS !== "ALL" && paper.ncsCategory !== state.selectedNCS) {
      return false;
    }

    if (state.selectedSCI !== "ALL" && paper.sciZone !== state.selectedSCI) {
      return false;
    }

    if (rankings.some(({ key }) => state[key] !== "ALL" && !rankValues(paper, key).includes(state[key]))) {
      return false;
    }

    if (state.selectedField !== "ALL" && !paper.fields.includes(state.selectedField)) {
      return false;
    }

    if (state.selectedDirection !== "ALL" && !paper.directionLabels.has(state.selectedDirection)) {
      return false;
    }

    if (state.selectedYear !== "ALL" && paper.year !== state.selectedYear) {
      return false;
    }

    if (state.selectedType !== "ALL" && paper.type !== state.selectedType) {
      return false;
    }

    return !query || paper.searchText.includes(query);
  }

  function hasActiveCriteria() {
    return (
      rankings.some(({ key }) => state[key] !== "ALL") ||
      state.selectedCCF !== "ALL" ||
      state.selectedCORE !== "ALL" ||
      state.selectedTHCPL !== "ALL" ||
      state.selectedNCS !== "ALL" ||
      state.selectedSCI !== "ALL" ||
      state.selectedField !== "ALL" ||
      state.selectedDirection !== "ALL" ||
      state.selectedYear !== "ALL" ||
      state.selectedType !== "ALL" ||
      state.searchQuery.trim() !== ""
    );
  }

  function buildActiveSummary(filteredCount) {
    const parts = [];
    let summary = "";

    if (state.selectedCCF !== "ALL") {
      parts.push(state.selectedCCF === "N" ? "非 CCF" : "CCF " + state.selectedCCF);
    }

    if (state.selectedCORE !== "ALL") {
      parts.push(state.selectedCORE === "N" ? "非 CORE" : "CORE " + state.selectedCORE);
    }

    if (state.selectedTHCPL !== "ALL") {
      parts.push(state.selectedTHCPL === "N" ? "非 THCPL" : "THCPL " + state.selectedTHCPL);
    }

    if (state.selectedNCS !== "ALL") {
      parts.push(getNCSLabel(state.selectedNCS));
    }

    if (state.selectedSCI !== "ALL") {
      parts.push(getSCILabel(state.selectedSCI) + "（原标）");
    }

    for (const { key, name } of rankings) {
      if (state[key] !== "ALL") parts.push(name + " " + state[key]);
    }

    if (state.selectedField !== "ALL") {
      parts.push(state.selectedField);
    }

    if (state.selectedDirection !== "ALL") {
      parts.push(state.selectedDirection);
    }

    if (state.selectedYear !== "ALL") {
      parts.push(String(state.selectedYear));
    }

    if (state.selectedType !== "ALL") {
      parts.push(state.selectedType === "journal" ? "期刊" : "会议");
    }

    if (state.searchQuery.trim()) {
      parts.push('搜索 "' + state.searchQuery.trim() + '"');
    }

    if (!parts.length) {
      summary = "当前展示全部论文";
    } else {
      summary = "当前条件：" + parts.join(" · ");
    }

    summary += " · 命中 " + filteredCount + " 篇";
    summary += state.yearSortOrder === "ASC" ? " · 年份升序" : " · 年份降序";

    return summary;
  }

  function renderPaperCard(paper) {
    const badges = [];
    const abstractText = paper.abstract.trim() || "暂无摘要";
    const figureFile = paper.id + ".png";
    const abstractClass = paper.abstract.trim() ? "paper-abstract" : "paper-abstract is-placeholder";

    if (paper.ccf && paper.ccf !== "N") {
      badges.push(renderBadge("CCF " + paper.ccf, BADGE_CLASSES.ccf[paper.ccf] || "badge--ccf-none"));
    }

    if (paper.core && paper.core !== "N") {
      badges.push(renderBadge("CORE " + paper.core, BADGE_CLASSES.core[paper.core] || "badge--ccf-none"));
    }

    if (paper.thcpl && paper.thcpl !== "N") {
      badges.push(renderBadge("THCPL " + paper.thcpl, BADGE_CLASSES.thcpl[paper.thcpl] || "badge--ccf-none"));
    }

    for (const { key, name, style, note } of rankings) {
      const values = rankValues(paper, key).filter(value => value !== "N/A");
      if (!values.length) continue;
      badges.push(renderBadge(name + " " + values.join(" / "), "badge--" + style, note || paper.cieEdition));
    }

    if (paper.type === "journal" && paper.ncsCategory !== "NONE") {
      badges.push(renderBadge(getNCSLabel(paper.ncsCategory), BADGE_CLASSES.ncs[paper.ncsCategory] || "badge--soft"));
    }

    if (paper.type === "journal" && paper.sciZone !== "NONE") {
      badges.push(renderBadge(getSCILabel(paper.sciZone) + "（原标）", BADGE_CLASSES.sci[paper.sciZone] || "badge--soft"));
    }

    badges.push(renderBadge(paper.type === "journal" ? "期刊" : "会议", "badge--muted"));

    paper.researchDirections.forEach(function (direction) {
      badges.push(renderBadge(direction, DIRECTION_BADGES[directionIndex.get(direction).path[0]] || "badge--soft"));
    });

    if (paper.accepted) {
      badges.push(renderBadge("已录用", "badge--accepted"));
    }

    const metaItems = [
      '<span class="paper-card__venue">' + escapeHtml(paper.venue) + "</span>",
      "<span>" + paper.year + "</span>",
    ]
      .concat(
        paper.fields.map(function (field) {
          return '<span class="field-tag">' + escapeHtml(field) + "</span>";
        }),
      )
      .concat(
        [paper.link ? { label: "原文链接", kind: "link", href: paper.link } : null, paper.pdf ? { label: "PDF", kind: "pdf", href: paper.pdf } : null, paper.doi ? { label: "DOI", kind: "doi", href: paper.doi } : null]
          .filter(Boolean)
          .map(function (link) {
            return '<a class="paper-card__meta-link" data-paper-id="' + escapeAttribute(paper.id) + '" data-kind="' + link.kind + '" href="' + escapeAttribute(link.href) + '" target="_blank" rel="noreferrer">' + escapeHtml(link.label) + "</a>";
          }),
      )
      .join("");

    return (
      '<article class="paper-card">' +
      '<div class="paper-card__body">' +
      '<div class="paper-card__badges">' +
      badges.join("") +
      "</div>" +
      '<h3 class="paper-card__title">' +
      escapeHtml(paper.title) +
      "</h3>" +
      '<p class="paper-card__authors">' +
      escapeHtml(paper.authors) +
      "</p>" +
      '<div class="paper-card__meta">' +
      metaItems +
      "</div>" +
      renderJournalRanks(paper) +
      '<div class="paper-card__content">' +
      '<section class="paper-card__panel paper-card__panel--abstract">' +
      '<div class="paper-card__panel-head"><span>摘要</span></div>' +
      '<p class="' +
      abstractClass +
      '">' +
      escapeHtml(abstractText) +
      "</p>" +
      "</section>" +
      '<figure class="paper-card__panel paper-card__figure" data-figure-file="' +
      escapeAttribute(figureFile) +
      '">' +
      '<div class="paper-card__panel-head"><span>图片</span></div>' +
      '<div class="paper-card__figure-media">' +
      '<img src="' +
      escapeAttribute(paper.figurePath) +
      '" alt="' +
      escapeAttribute(paper.title + " 本地图") +
      '" loading="lazy" decoding="async">' +
      "</div>" +
      "</figure>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderJournalRanks(paper) {
    if (paper.type !== "journal") return "";
    const rows = [];
    if (paper.issn) rows.push(["ISSN / eISSN", paper.issn]);
    if (paper.cie !== "N") rows.push(["CIE " + paper.cieEdition, paper.cie]);
    if (paper.casZone !== "NONE") rows.push(["中科院 2025", [paper.casCategory, paper.casZone].filter(Boolean).join(" · ")]);
    if (paper.xrZone !== "NONE") rows.push(["新锐 2026", [paper.xrCategory, paper.xrZone].filter(Boolean).join(" · ")]);
    for (const [subject, grade] of Object.entries(paper.jcrQuartiles)) {
      rows.push(["JCR " + grade, subject]);
    }
    if (!rows.length) return "";
    return '<details class="journal-ranks"><summary>期刊分级与学科明细</summary><dl>' +
      rows.map(([label, text]) => "<dt>" + escapeHtml(label) + "</dt><dd>" + escapeHtml(text) + "</dd>").join("") +
      "</dl></details>";
  }

  function renderBadge(label, className, note) {
    const title = note ? ' title="' + escapeAttribute(note) + '"' : "";
    return '<span class="badge ' + className + '"' + title + '>' + escapeHtml(label) + "</span>";
  }

  function renderSortControls() {
    if (!elements.sortControls) {
      return;
    }

    const buttons = elements.sortControls.querySelectorAll("[data-sort-order]");

    buttons.forEach(function (button) {
      const isActive = button.dataset.sortOrder === state.yearSortOrder;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function normalizePaper(paper, fileId) {
    const researchDirections = normalizeResearchDirections(paper);

    return {
      id: paper.id || fileId,
      title: paper.title || fileId,
      authors: paper.authors || "",
      year: Number(paper.year) || 0,
      venue: paper.venue || "",
      ccf: normalizeRank(paper.ccf, "N"),
      core: normalizeRank(paper.core, "N"),
      thcpl: normalizeRank(paper.thcpl, "N"),
      ncsCategory: normalizeJournalTag(paper.ncsCategory, ["NCS", "NCS_SUB"], "NONE"),
      sciZone: normalizeJournalTag(paper.sciZone, dataset.sciZones, "NONE"),
      caai: paper.caai || "N",
      cie: paper.cie || "N",
      cieEdition: paper.cieEdition || "",
      issn: paper.issn || "",
      casZone: paper.casZone || "NONE",
      casCategory: paper.casCategory || "",
      xrZone: paper.xrZone || "NONE",
      xrCategory: paper.xrCategory || "",
      jcrQuartiles: paper.jcrQuartiles || {},
      type: paper.type === "journal" ? "journal" : "conference",
      accepted: Boolean(paper.accepted),
      fields: Array.isArray(paper.fields) ? [...new Set(paper.fields)] : [],
      researchDirections: researchDirections,
      abstract: paper.abstract || "",
      link: paper.link || "",
      pdf: paper.pdf || "",
      doi: paper.doi || "",
      figurePath: "./figures/" + fileId + ".png",
    };
  }

  function normalizeResearchDirections(paper) {
    const source = paper.researchDirections ?? paper.researchDirection ?? [];
    const directions = [source].flat(Infinity).map(value => String(value ?? "").trim()).filter(Boolean);
    return Array.from(new Set(directions));
  }

  function normalizeRank(value, fallback) {
    const normalized = String(value || fallback).trim();

    if (!normalized || normalized.toUpperCase() === "NONE") {
      return fallback;
    }

    return normalized;
  }

  function normalizeJournalTag(value, allowedValues, fallback) {
    const normalized = String(value || fallback).trim().toUpperCase();

    if (!normalized || normalized === "NONE") {
      return fallback;
    }

    return allowedValues.indexOf(normalized) >= 0 ? normalized : fallback;
  }

  function getNCSLabel(value) {
    if (value === "NCS_SUB") {
      return "NCS子刊";
    }

    if (value === "NCS") {
      return "NCS";
    }

    return "";
  }

  function getSCILabel(value) {
    return dataset.sciZones.includes(value) ? "SCI " + value.slice(3) + "区" : "";
  }

  function renderFatalState(error) {
    const message = error && error.message ? error.message : "页面初始化失败。";
    elements.resultsCount.textContent = "数据加载失败";
    elements.activeSummary.textContent = message;

    elements.papersList.innerHTML =
      '<div class="empty-state">' +
      "<h3>页面初始化失败</h3>" +
      "<p>" +
      escapeHtml(message) +
      "</p>" +
      "<p>请确认 papers-data.js 已生成且可正常加载。</p>" +
      "</div>";
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function escapeAttribute(value) {
    return escapeHtml(value);
  }
})();
