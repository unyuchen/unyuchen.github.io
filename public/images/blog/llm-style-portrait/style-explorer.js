/**
 * Zero-dependency bilingual (zh/en) interactive 4D Stylometric Star Map & Kinship Explorer.
 * Mounts into <div id="llm-style-explorer" data-lang="zh|en" data-src=".../atlas_data.json"></div>
 */
(function () {
  const I18N = {
    zh: {
      title: "2024→2026 LLM 写作风格交互式星图与亲缘探索器",
      subtitle: "点击任意模型节点查看其 4D 正交散文坐标、Markdown 排版浓度与最近邻「文风亲戚」",
      sliceLabel: "任务域切片",
      viewLabel: "坐标视图",
      allFams: "全部家族",
      slices: {
        all: "全量 805 题",
        pure_prose: "纯散文 (189)",
        structured_guide: "结构指南 (546)",
        code_math: "代码/数理 (70)",
      },
      views: {
        pca: "8D 风格星图 (PCA)",
        mls_form: "句长 MLS × 正式度",
        md_inflation: "加粗密度 × 列表密度",
        len_pol: "篇幅长度 × 礼貌温度",
      },
      proseHdr: "Layer 1 · 4D 正交纯散文坐标",
      layoutHdr: "Layer 2 · Markdown 排版浓度 (每百词)",
      kinHdr: "文风亲子鉴定 · 最近邻模型 (8D)",
      metrics: {
        prose_words: "纯散文词数",
        MLS: "平均句长 (MLS)",
        formality_logit: "语域正式度 (logit)",
        polite_folded_logodds: "礼貌温度 (log-odds)",
        bullets_per_100w: "列表项 / 百词",
        headings_per_100w: "小标题 / 百词",
        bolds_per_100w: "加粗次数 / 百词",
        structured_rate: "结构化排版率 (%)",
      },
      reasoningTag: "推理/思考模型",
      nonReasoningTag: "非思考/常规模型",
      loading: "正在加载 2024→2026 风格星图数据...",
    },
    en: {
      title: "Interactive 2024→2026 LLM Style Star Map & Kinship Explorer",
      subtitle: "Click any model node to inspect its 4D orthogonal prose coordinates, Markdown layout density, and closest stylistic relatives",
      sliceLabel: "Task Slice",
      viewLabel: "Projection",
      allFams: "All Labs",
      slices: {
        all: "All 805",
        pure_prose: "Pure Prose (189)",
        structured_guide: "Structured Guide (546)",
        code_math: "Code & Math (70)",
      },
      views: {
        pca: "8D Style Star Map (PCA)",
        mls_form: "Sentence MLS × Formality",
        md_inflation: "Bold Density × Bullet Density",
        len_pol: "Length × Politeness",
      },
      proseHdr: "Layer 1 · 4D Orthogonal Prose",
      layoutHdr: "Layer 2 · Markdown Layout Density (per 100w)",
      kinHdr: "Stylometric Kinship · Nearest Neighbors (8D)",
      metrics: {
        prose_words: "Prose Words",
        MLS: "Mean Sentence Length (MLS)",
        formality_logit: "Register Formality (logit)",
        polite_folded_logodds: "Politeness (folded log-odds)",
        bullets_per_100w: "Bullets / 100w",
        headings_per_100w: "Headings / 100w",
        bolds_per_100w: "Bolds / 100w",
        structured_rate: "Structured Layout Rate (%)",
      },
      reasoningTag: "Reasoning / Thinking",
      nonReasoningTag: "Standard / Non-Thinking",
      loading: "Loading 2024→2026 stylometric atlas...",
    },
  };

  function mountExplorer(root) {
    const lang = root.dataset.lang === "en" ? "en" : "zh";
    const t = I18N[lang];
    const src = root.dataset.src || "/images/blog/llm-style-portrait/atlas_data.json";

    root.innerHTML = `<div style="padding:18px;border:1px solid #cbd5e1;border-radius:12px;font-size:14px;color:#64748b">${t.loading}</div>`;

    fetch(src)
      .then((r) => r.json())
      .then((data) => render(root, data, t))
      .catch((err) => {
        root.innerHTML = `<div style="padding:16px;border:1px solid #fca5a5;border-radius:10px;color:#b91c1c">Failed to load atlas data: ${err}</div>`;
      });
  }

  function getCoords(m, sliceKey, viewKey) {
    const s = m.slices[sliceKey] || m.slices.all;
    if (viewKey === "pca") return { x: m.pca_x, y: m.pca_y, xl: "PC1 (Verbosity & Markdown)", yl: "PC2 (Sentence Length & Formality)" };
    if (viewKey === "mls_form") return { x: s.MLS, y: s.formality_logit, xl: "MLS (words/sentence)", yl: "Formality (logit)" };
    if (viewKey === "md_inflation") return { x: s.bullets_per_100w, y: s.bolds_per_100w, xl: "Bullets / 100 words", yl: "Bolds / 100 words" };
    return { x: s.log_words, y: s.polite_folded_logodds, xl: "Length (ln words)", yl: "Politeness (folded log-odds)" };
  }

  function render(root, data, t) {
    const families = Array.from(new Set(data.models.map((m) => m.family)));
    const state = {
      slice: "all",
      view: "pca",
      family: "ALL",
      selectedId: data.models[data.models.length - 1]?.id || "",
    };

    root.innerHTML = `
      <style>
        .lsp-box{border:1px solid rgba(148,163,184,.35);border-radius:14px;padding:18px;margin:24px 0;background:rgba(15,23,42,.03);font-family:inherit}
        .dark .lsp-box{background:rgba(15,23,42,.55);border-color:rgba(148,163,184,.25)}
        .lsp-hdr{display:flex;flex-wrap:wrap;justify-content:space-between;gap:10px;margin-bottom:12px}
        .lsp-title{font-size:17px;font-weight:700;margin:0}
        .lsp-sub{font-size:12.5px;opacity:.75;margin:3px 0 0}
        .lsp-controls{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
        .lsp-btn{border:1px solid rgba(148,163,184,.45);background:transparent;color:inherit;padding:4px 10px;border-radius:999px;font-size:12px;cursor:pointer;transition:.15s}
        .lsp-btn.active{background:#0f172a;color:#f8fafc;border-color:#0f172a}
        .dark .lsp-btn.active{background:#38bdf8;color:#0f172a;border-color:#38bdf8}
        .lsp-grid{display:grid;grid-template-columns:1.45fr 1fr;gap:16px;align-items:start}
        @media(max-width:860px){.lsp-grid{grid-template-columns:1fr}}
        .lsp-svg-wrap{border:1px solid rgba(148,163,184,.25);border-radius:12px;padding:8px;background:rgba(255,255,255,.7)}
        .dark .lsp-svg-wrap{background:rgba(2,6,23,.55)}
        .lsp-panel{border:1px solid rgba(148,163,184,.25);border-radius:12px;padding:14px;font-size:12.5px}
        .lsp-bar-row{margin:6px 0}
        .lsp-bar-top{display:flex;justify-content:space-between;font-size:12px;margin-bottom:2px}
        .lsp-bar-bg{height:6px;border-radius:4px;background:rgba(148,163,184,.25);overflow:hidden}
        .lsp-bar-fg{height:100%;border-radius:4px}
        .lsp-rel{display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px dashed rgba(148,163,184,.22);font-size:12px}
        .lsp-tag{display:inline-block;font-size:11px;padding:2px 7px;border-radius:999px;margin-right:6px;font-weight:600}
      </style>
      <div class="lsp-box">
        <div class="lsp-hdr">
          <div>
            <div class="lsp-title">${t.title}</div>
            <div class="lsp-sub">${t.subtitle} (${data.n_models} models · ${data.n_passages.toLocaleString()} passages)</div>
          </div>
        </div>
        <div class="lsp-controls" data-role="slices"></div>
        <div class="lsp-controls" data-role="views"></div>
        <div class="lsp-controls" data-role="families"></div>
        <div class="lsp-grid">
          <div class="lsp-svg-wrap"><svg data-role="svg" viewBox="0 0 640 410" style="width:100%;height:auto;display:block"></svg></div>
          <div class="lsp-panel" data-role="panel"></div>
        </div>
      </div>
    `;

    const elSlices = root.querySelector('[data-role="slices"]');
    const elViews = root.querySelector('[data-role="views"]');
    const elFams = root.querySelector('[data-role="families"]');
    const elSvg = root.querySelector('[data-role="svg"]');
    const elPanel = root.querySelector('[data-role="panel"]');

    function drawControls() {
      elSlices.innerHTML = `<span style="font-size:12px;opacity:.7;margin-right:4px">${t.sliceLabel}:</span>` +
        Object.entries(t.slices).map(([k, lbl]) =>
          `<button class="lsp-btn ${state.slice === k ? "active" : ""}" data-slice="${k}">${lbl}</button>`
        ).join("");
      elViews.innerHTML = `<span style="font-size:12px;opacity:.7;margin-right:4px">${t.viewLabel}:</span>` +
        Object.entries(t.views).map(([k, lbl]) =>
          `<button class="lsp-btn ${state.view === k ? "active" : ""}" data-view="${k}">${lbl}</button>`
        ).join("");
      elFams.innerHTML =
        `<button class="lsp-btn ${state.family === "ALL" ? "active" : ""}" data-fam="ALL">${t.allFams}</button>` +
        families.map((f) => {
          const c = data.family_colors[f] || "#64748b";
          return `<button class="lsp-btn ${state.family === f ? "active" : ""}" data-fam="${f}"><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${c};margin-right:5px"></span>${f}</button>`;
        }).join("");

      elSlices.querySelectorAll("button").forEach((b) => (b.onclick = () => { state.slice = b.dataset.slice; redraw(); }));
      elViews.querySelectorAll("button").forEach((b) => (b.onclick = () => { state.view = b.dataset.view; redraw(); }));
      elFams.querySelectorAll("button").forEach((b) => (b.onclick = () => { state.family = b.dataset.fam; redraw(); }));
    }

    function drawPlot() {
      const W = 640, H = 410, padL = 56, padR = 24, padT = 22, padB = 42;
      const pts = data.models.map((m) => ({ m, ...getCoords(m, state.slice, state.view) })).filter((p) => Number.isFinite(p.x) && Number.isFinite(p.y));
      const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
      const minX = Math.min(...xs), maxX = Math.max(...xs);
      const minY = Math.min(...ys), maxY = Math.max(...ys);
      const dx = (maxX - minX) || 1, dy = (maxY - minY) || 1;
      const sx = (v) => padL + ((v - (minX - dx * 0.08)) / (dx * 1.16)) * (W - padL - padR);
      const sy = (v) => H - padB - ((v - (minY - dy * 0.08)) / (dy * 1.16)) * (H - padT - padB);

      let svg = "";
      for (let g = 0; g <= 4; g++) {
        const gx = padL + (g / 4) * (W - padL - padR);
        const gy = padT + (g / 4) * (H - padT - padB);
        const vx = (minX - dx * 0.08) + (g / 4) * (dx * 1.16);
        const vy = (maxY + dy * 0.08) - (g / 4) * (dy * 1.16);
        svg += `<line x1="${gx}" y1="${padT}" x2="${gx}" y2="${H - padB}" stroke="rgba(148,163,184,.2)" stroke-dasharray="3,3"/>`;
        svg += `<line x1="${padL}" y1="${gy}" x2="${W - padR}" y2="${gy}" stroke="rgba(148,163,184,.2)" stroke-dasharray="3,3"/>`;
        svg += `<text x="${gx}" y="${H - padB + 15}" text-anchor="middle" font-size="10" fill="#64748b">${vx.toFixed(1)}</text>`;
        svg += `<text x="${padL - 7}" y="${gy + 3}" text-anchor="end" font-size="10" fill="#64748b">${vy.toFixed(1)}</text>`;
      }
      const metaAxes = pts[0] || { xl: "", yl: "" };
      svg += `<text x="${(padL + W - padR) / 2}" y="${H - 7}" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b">${metaAxes.xl}</text>`;
      svg += `<text x="15" y="${(padT + H - padB) / 2}" text-anchor="middle" font-size="11" font-weight="600" fill="#64748b" transform="rotate(-90 15 ${(padT + H - padB) / 2})">${metaAxes.yl}</text>`;

      pts.forEach(({ m, x, y }) => {
        const cx = sx(x), cy = sy(y);
        const col = data.family_colors[m.family] || "#64748b";
        const dimmed = state.family !== "ALL" && m.family !== state.family;
        const selected = m.id === state.selectedId;
        const op = dimmed ? 0.16 : 0.92;
        const r = selected ? 9 : (m.is_reasoning ? 7.5 : 5.8);
        const stroke = selected ? "#0f172a" : (m.is_reasoning ? "#1e293b" : "#ffffff");
        const sw = selected ? 2.6 : 1.2;
        svg += `<g class="lsp-node" data-id="${m.id}" style="cursor:pointer;opacity:${op}">`;
        if (m.is_reasoning) {
          svg += `<polygon points="${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}" fill="${col}" stroke="${stroke}" stroke-width="${sw}"/>`;
        } else {
          svg += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${col}" stroke="${stroke}" stroke-width="${sw}"/>`;
        }
        if (!dimmed && (selected || m.era === "2026" || m.id.includes("gpt-4o-2024") || m.id.includes("claude-3-opus") || m.id.includes("deepseek-r1"))) {
          svg += `<text x="${cx + r + 3}" y="${cy + 3}" font-size="${selected ? 11 : 9.5}" font-weight="${selected ? 700 : 500}" fill="currentColor">${m.label}</text>`;
        }
        svg += `</g>`;
      });
      elSvg.innerHTML = svg;
      elSvg.querySelectorAll(".lsp-node").forEach((g) => {
        g.onclick = () => { state.selectedId = g.dataset.id; redraw(); };
      });
    }

    function drawPanel() {
      const m = data.models.find((x) => x.id === state.selectedId) || data.models[0];
      if (!m) return;
      const s = m.slices[state.slice] || m.slices.all;
      const col = data.family_colors[m.family] || "#3b82f6";

      const bar = (key, val, pct) => `
        <div class="lsp-bar-row">
          <div class="lsp-bar-top"><span>${t.metrics[key] || key}</span><b>${val} <span style="opacity:.6;font-weight:400">(P${Math.round(pct)})</span></b></div>
          <div class="lsp-bar-bg"><div class="lsp-bar-fg" style="width:${Math.max(4, Math.min(100, pct))}%;background:${col}"></div></div>
        </div>`;

      const p = m.percentiles || {};
      const relHtml = (m.relatives_8d || []).map((rel) => `
        <div class="lsp-rel">
          <span>#${rel.rank} <b>${rel.model}</b> <span style="opacity:.65">(${rel.family})</span></span>
          <span>${rel.affinity_pct.toFixed(1)}%</span>
        </div>
      `).join("");

      elPanel.innerHTML = `
        <div style="margin-bottom:8px">
          <div style="font-size:16px;font-weight:700">${m.label}</div>
          <div style="margin-top:4px">
            <span class="lsp-tag" style="background:${col}22;color:${col}">${m.family}</span>
            <span class="lsp-tag" style="background:rgba(148,163,184,.2)">${m.release_date}</span>
            <span class="lsp-tag" style="background:rgba(148,163,184,.2)">${m.is_reasoning ? t.reasoningTag : t.nonReasoningTag}</span>
          </div>
        </div>
        <div style="font-weight:700;margin:10px 0 4px;font-size:12px;opacity:.8">${t.proseHdr}</div>
        ${bar("prose_words", s.prose_words + " w", p.log_words ?? 50)}
        ${bar("MLS", s.MLS.toFixed(2), p.MLS ?? 50)}
        ${bar("formality_logit", s.formality_logit.toFixed(2), p.formality_logit ?? 50)}
        ${bar("polite_folded_logodds", s.polite_folded_logodds.toFixed(2), p.polite_folded_logodds ?? 50)}
        <div style="font-weight:700;margin:12px 0 4px;font-size:12px;opacity:.8">${t.layoutHdr}</div>
        ${bar("bullets_per_100w", s.bullets_per_100w.toFixed(2), p.bullets_per_100w ?? 50)}
        ${bar("headings_per_100w", s.headings_per_100w.toFixed(2), p.headings_per_100w ?? 50)}
        ${bar("bolds_per_100w", s.bolds_per_100w.toFixed(2), p.bolds_per_100w ?? 50)}
        <div style="font-size:12px;margin-top:6px;opacity:.8">${t.metrics.structured_rate}: <b>${s.structured_rate.toFixed(1)}%</b>${s.think_words > 0 ? ` · CoT avg: <b>${s.think_words}w</b>` : ""}</div>
        <div style="font-weight:700;margin:12px 0 4px;font-size:12px;opacity:.8">${t.kinHdr}</div>
        ${relHtml}
      `;
    }

    function redraw() {
      drawControls();
      drawPlot();
      drawPanel();
    }
    redraw();
  }

  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("#llm-style-explorer").forEach(mountExplorer);
  });
})();
