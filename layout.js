const iconLibrary = `<svg xmlns="http://www.w3.org/2000/svg" class="symbols" aria-hidden="true">
    <symbol id="i-paper" viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/></symbol>
    <symbol id="i-code" viewBox="0 0 24 24"><path d="m8 7-5 5 5 5m8-10 5 5-5 5m-3-14-2 18"/></symbol>
    <symbol id="i-video" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/></symbol>
    <symbol id="i-poster" viewBox="0 0 24 24"><path d="M4 3h16M6 3v14h12V3M12 17v4m-4 0 4-4 4 4M9 8h6m-6 4h4"/></symbol>
    <symbol id="i-moon" viewBox="0 0 24 24"><path d="M20.4 14A8.7 8.7 0 0 1 10 3.6 8.7 8.7 0 1 0 20.4 14Z"/></symbol>
    <symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></symbol>
    <symbol id="i-stack" viewBox="0 0 24 24"><path d="m3 7 9-4 9 4-9 4zM3 12l9 4 9-4M3 17l9 4 9-4"/></symbol>
    <symbol id="i-down" viewBox="0 0 24 24"><path d="m7 10 5 5 5-5"/></symbol>
    <symbol id="i-close" viewBox="0 0 24 24"><path d="m6 6 12 12m0-12L6 18"/></symbol>
    <symbol id="i-copy" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3"/></symbol>
    <symbol id="i-spark" viewBox="0 0 24 24"><path d="m12 3 2.3 6.7L21 12l-6.7 2.3L12 21l-2.3-6.7L3 12l6.7-2.3z"/></symbol>
    <symbol id="i-link" viewBox="0 0 24 24"><path d="m9 15 6-6m-5 8-1 1a4 4 0 0 1-6-6l4-4a4 4 0 0 1 6 0m-2 8a4 4 0 0 0 6 0l4-4a4 4 0 0 0-6-6l-1 1"/></symbol>
  </svg>`;
function renderPaper(paper) {
  const str = value => String(value ?? "");
  const escape = value => str(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const entries = value => Array.isArray(value) ? value : [];

  // All user-editable text is escaped. Allow web links and project-relative assets.
  function url(value) {
    const path = str(value).trim();
    if (/^[a-z][\w+.-]*:/i.test(path) && !/^https?:\/\//i.test(path)) return "";
    return escape(path);
  }
  function link(href, body, className = "") {
    return url(href) ? `<a class="${className}" href="${url(href)}">${body}</a>` : `<span class="${className}">${body}</span>`;
  }
  const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${escape(name)}"/></svg>`;
  function image(src, alt, attrs = "", darkSrc = "") {
    const alternate = url(darkSrc) ? ` data-light-src="${url(src)}" data-dark-src="${url(darkSrc)}"` : "";
    return `<img src="${url(src)}" alt="${escape(alt)}"${alternate} ${attrs}>`;
  }
  function figureButton(content, label, className = "") {
    return `<button type="button" class="figure-trigger ${className}" aria-haspopup="dialog" aria-label="${escape("Enlarge " + (label || "figure"))}">${content}</button>`;
  }
  function figureVisual(block, loading = "lazy") {
    const label = block.alt || block.caption;
    const wide = image(block.image, block.alt, `loading="${loading}"`, block.imageDark);
    if (!url(block.imageNarrow)) return figureButton(wide, label);
    const narrowLabel = block.narrowAlt || label;
    const narrow = image(block.imageNarrow, narrowLabel, 'loading="lazy"', block.imageNarrowDark);
    return figureButton(wide, label, "figure-wide") + figureButton(narrow, narrowLabel, "figure-narrow");
  }

  let chartGroup = 0;
  function blockFigure(block) {
    const views = entries(block.figureViews).filter(v => v?.label && url(v.image));
    if (views.length) {
      const group = "chart-" + ++chartGroup;
      const panels = views.map((v, i) => `<div id="${group}-${i}" class="chart-view" data-panel${i ? " hidden" : ""}>${figureVisual(v, "eager")}</div>`).join("");
      const picker = panelPicker(group, block.viewLabel || "Chart view", views.map(v => v.label));
      const metrics = `<div class="chart-metrics">${picker}${panels}</div>`;
      const overview = block.narrowOverview;
      const charts = url(overview?.image)
        ? `<div class="chart-layout"><div class="chart-overview">${figureVisual(overview)}</div>${metrics}</div>`
        : metrics;
      return `<figure class="paper-figure chart-views" data-panel-group>${charts}${caption(block.caption)}</figure>`;
    }
    return url(block.image) ? `<figure class="paper-figure">${figureVisual(block)}${caption(block.caption)}</figure>` : "";
  }
  function caption(text, id = "") {
    if (!text) return "";
    const parts = str(text).match(/^((?:Supplementary )?(?:Figure|Table) [A-Z0-9]+)[. ·]+(.*)$/s);
    const body = parts ? `<strong>${escape(parts[1])}.</strong> ${escape(parts[2])}` : escape(text);
    return `<figcaption${id ? ` id="${escape(id)}"` : ""}>${body}</figcaption>`;
  }
  const paragraphs = text => str(text).trim().split(/\n\s*\n/).filter(Boolean).map(t => `<p>${escape(t)}</p>`).join("");
  const lab = paper.lab ?? {};
  const title = str(paper.title).trim() || "Paper title";

  function moreWorks() {
    const works = entries(paper.relatedWorks).filter(w => w?.title && url(w.url));
    if (!works.length) return "";
    const cards = works.map(w => {
      const thumbnail = w.thumbnail ? image(w.thumbnail, "", 'class="work-mark work-thumb"') :
        w.mark ? `<span class="work-mark" aria-hidden="true">${escape(w.mark)}</span>` : "";
      return link(w.url, `${thumbnail}<span>${w.venue ? `<small>${escape(w.venue)}</small>` : ""}<strong>${escape(w.title)}</strong>${w.description ? `<span>${escape(w.description)}</span>` : ""}</span>`, "work-card");
    }).join("");
    return `<details class="works" id="more-works"><summary aria-label="More Works" title="More Works">${icon("stack")}<span class="works-label">More Works</span>${icon("down")}</summary>
      <div class="works-panel"><div class="works-head"><h2>${escape(paper.relatedWorksHeading || "More works from our lab")}</h2><button type="button" class="icon-button" id="close-works" aria-label="Close More Works">${icon("close")}</button></div>${cards}</div></details>`;
  }

  function venueRow() {
    const v = paper.venue ?? {};
    if (!(v.name || v.logo)) return "";
    const mark = v.logo ? image(v.logo, v.name || "Conference", 'class="venue-logo"', v.logoDark) : `<b>${escape(v.name)}</b>`;
    const label = str(v.distinction).trim();
    const tone = { oral: "oral", highlight: "highlight" }[label.toLowerCase()];
    const badge = label ? `<span class="honor" data-tone="${tone === "oral" || tone === "highlight" ? tone : "neutral"}">${icon("spark")}${escape(label)}</span>` : "";
    return `<p class="venue">${link(v.url, mark + (v.year ? `<span class="venue-year">${escape(v.year)}</span>` : ""), "venue-name")}${badge}</p>`;
  }

  function panelPicker(group, legend, labels, className = "") {
    const choices = labels.map((label, i) => {
      const panel = group + "-" + i;
      return `<label><input type="radio" name="${group}" value="${panel}" aria-controls="${panel}"${i ? "" : " checked"}><span>${escape(label)}</span></label>`;
    }).join("");
    return `<fieldset class="example-switch ${className}" data-switcher><legend class="sr-only">${escape(legend)}</legend>${choices}</fieldset>`;
  }

  function heroGallery() {
    const figures = entries(paper.heroFigures).filter(f =>
      url(f?.image) || (url(f?.comparison?.left?.image) && url(f.comparison.right?.image))
    );
    if (!figures.length) return "";
    const panels = figures.map((f, i) => {
      const source = f.source ? link(f.source, "Original figure in the paper ↗", "figure-source") : "";
      const visual = comparisonFigure(f.comparison, f.heading, source) || `<figure class="hero-still">
        ${figureButton(image(f.image, f.alt, "", f.imageDark), f.label, "hero-image")}
        <figcaption>${f.heading ? `<strong>${escape(f.heading)}</strong>` : ""}${escape(f.caption)}${source}</figcaption></figure>`;
      return `<div class="hero-panel" id="hero-figure-${i}" data-panel${i ? " hidden" : ""}>${visual}</div>`;
    }).join("");
    const controls = figures.length > 1 ? panelPicker("hero-figure", "Featured figure", figures.map((f, i) => f.label || "Figure " + (i + 1)), "hero-switch") : "";
    return `<div class="hero-gallery" data-panel-group>${controls}<div class="hero-panels">${panels}</div></div>`;
  }

  function masthead() {
    const authors = entries(paper.authors).filter(a => a?.name).map(a => {
      const signs = entries(a.affiliations).join(",") + str(a.note);
      return `<span>${link(a.url, escape(a.name))}${signs ? `<sup>${escape(signs)}</sup>` : ""}</span>`;
    }).join(" ");
    // An affiliation is a name, or { name, logo, logoDark, url, round, height } to show the institution's logo beside it.
    const affiliations = entries(paper.affiliations).map((entry, i) => {
      const item = typeof entry === "string" ? { name: entry } : entry ?? {};
      if (!item.name) return "";
      const size = Number(item.height) > 0 ? ` style="--logo-h:${Number(item.height)}em"` : "";
      const logo = url(item.logo) ? image(item.logo, "", `class="affiliation-logo${item.round ? " round" : ""}"${size}`, item.logoDark) : "";
      const label = `<sup>${i + 1}</sup>${logo}<span>${escape(item.name)}</span>`;
      return url(item.url) ? link(item.url, label, logo ? "affiliation has-logo" : "affiliation") : `<span class="${logo ? "affiliation has-logo" : "affiliation"}">${label}</span>`;
    }).join(" ");
    const buttons = entries(paper.resources).filter(r => r?.label && (url(r.url) || r.pendingLabel)).map(r => {
      const symbol = ["paper", "code", "video", "poster"].includes(r.icon) ? r.icon : "link";
      const label = icon(symbol) + escape(r.label);
      if (url(r.url)) return link(r.url, label, `resource${r.primary ? " primary" : ""}`);
      return `<button class="resource" type="button" disabled>${label}<small>${escape(r.pendingLabel)}</small></button>`;
    }).join("");
    const gallery = heroGallery();
    const cover = paper.titleBackdrop ?? {};
    const research = cover.style === "research";
    const artwork = url(cover.image) ? image(cover.image, "", `class="${research ? "research-art" : "cover-art"}" aria-hidden="true"`, cover.imageDark) : "";
    const heading = `<h1>${escape(title)}</h1>`;
    const info = `${research && artwork ? `<div class="paper-heading">${artwork}${heading}</div>` : heading}
      ${paper.tagline ? `<p class="subtitle">${escape(paper.tagline)}</p>` : ""}
      ${authors ? `<p class="authors">${authors}</p>` : ""}
      ${affiliations ? `<p class="affiliations">${affiliations}</p>` : ""}
      ${paper.authorNote ? `<p class="notes">${escape(paper.authorNote)}</p>` : ""}
      ${venueRow()}${buttons ? `<nav class="resources" aria-label="Paper resources">${buttons}</nav>` : ""}`;
    const quote = cover.quote ? `<p class="cover-quote"${cover.lang ? ` lang="${escape(cover.lang)}"` : ""}>${escape(cover.quote)}</p>` : "";
    if (gallery || research || artwork || quote) {
      let coverStyle = "";
      if (research) coverStyle = " illustrated-cover research-cover";
      else if (artwork || quote) coverStyle = cover.style === "panorama" ? " illustrated-cover" : " campus-cover";
      return `<header class="masthead hero-spread${coverStyle}"><div class="hero-inner${gallery ? "" : " solo-cover"}"><div class="hero-info">${quote}${info}${research ? "" : artwork}</div>${gallery}</div></header>`;
    }
    return `<header class="masthead container">${info}</header>`;
  }

  function teaser() {
    const media = paper.teaser ?? {};
    if (media.video || media.image) {
      const visual = media.video ? `<video controls playsinline preload="metadata" aria-label="${escape(media.alt || "Teaser video")}"${media.image ? ` poster="${url(media.image)}"` : ""} src="${url(media.video)}"></video>` : figureButton(image(media.image, media.alt, "", media.imageDark), media.alt);
      return `<figure class="teaser container standard-figure">${visual}${caption(media.caption)}</figure>`;
    }
    const samples = entries(paper.examples).filter(e => e?.question && e.image);
    if (!samples.length) return "";
    const controls = samples.map((s, i) => `<label><input type="radio" name="example" value="sample-${i}"${i === 0 ? " checked" : ""}><span>${escape(s.label || i + 1)}</span></label>`).join("");
    const panels = samples.map((s, i) => `<div class="example" data-panel id="sample-${i}"${i ? " hidden" : ""}>
      <div class="example-text"><p class="micro">Input question</p><h2>${escape(s.question)}</h2>${s.answer ? `<p class="answer">Predicted answer <strong>${escape(s.answer)}</strong></p>` : ""}</div>
      ${figureButton(image(s.image, s.alt, 'class="timeline"', s.imageDark), s.label || "example")}
    </div>`).join("");
    return `<figure class="teaser container" data-panel-group><div class="teaser-box"><div class="teaser-top"><span class="fig-label">${escape(paper.exampleHeading || "Examples")}</span>
      ${samples.length > 1 ? `<fieldset class="example-switch" data-switcher><legend class="sr-only">Example question type</legend>${controls}</fieldset>` : ""}</div>${panels}</div>${caption(paper.exampleCaption)}</figure>`;
  }

  let tableNumber = 0;
  function resultTable(t) {
    if (!t?.columns?.length || !t?.rows?.length) return "";
    const headers = t.columns.map(c => `<th scope="col">${escape(c)}</th>`).join("");
    const rows = t.rows.map(r => {
      const cells = t.columns.map((column, i) => {
        const value = escape(r.cells[i]);
        if (i === 0) return `<th scope="row">${value}</th>`;
        return `<td>${entries(r.best).includes(column) ? `<strong class="best-score">${value}</strong>` : value}</td>`;
      }).join("");
      return `<tr${r.highlight ? ' class="ours"' : ""}>${cells}</tr>`;
    }).join("");
    const id = "table-caption-" + ++tableNumber;
    const label = t.caption ? `aria-labelledby="${id}"` : 'aria-label="Results table"';
    return `<figure class="result-table">${caption(t.caption, id)}<div class="table-scroller" tabindex="0" role="region" ${label}><table ${label}><thead><tr>${headers}</tr></thead><tbody>${rows}</tbody></table></div></figure>`;
  }

  function comparisonFigure(comparison, heading = "", source = "") {
    const left = comparison?.left;
    const right = comparison?.right;
    if (!url(left?.image) || !url(right?.image)) return "";
    const leftLabel = left.label || "Before";
    const rightLabel = right.label || "After";
    const title = heading ? `<strong>${escape(heading)}</strong>` : "";
    const captionHeader = left.answer && right.answer
      ? `<span class="comparison-question">${title}<span class="comparison-answer" data-left="${escape(left.answer)}" data-right="${escape(right.answer)}">${escape(left.answer)}</span></span>`
      : `<span class="comparison-labels"><span>${escape(leftLabel)}</span><span>${escape(rightLabel)}</span></span>${title}`;
    return `<figure class="comparison">
      <div class="comparison-stage"${comparison.autoplay ? ' style="--split: 100%"' : ""}>
        ${image(left.image, left.alt || leftLabel, 'loading="lazy"', left.imageDark)}
        ${image(right.image, right.alt || rightLabel, 'class="comparison-right" loading="lazy"', right.imageDark)}
        <input class="comparison-range" type="range" min="0" max="100" ${comparison.autoplay ? 'value="100" step="0.1"' : 'value="50"'}
          aria-label="${escape(`Compare ${leftLabel} and ${rightLabel}`)}" data-left-label="${escape(leftLabel)}">
        <span class="comparison-divider" aria-hidden="true"><span>‹ ›</span></span>
        ${comparison.autoplay ? '<button type="button" class="comparison-playback" aria-label="Pause automatic comparison"><span aria-hidden="true">Ⅱ</span></button>' : ""}
      </div>
      <figcaption>
        ${captionHeader}
        ${comparison.caption || left.caption || right.caption ? `<span class="comparison-caption" aria-live="${comparison.autoplay ? "off" : "polite"}" data-left="${escape(left.caption)}" data-right="${escape(right.caption)}">${escape(comparison.caption)}</span>` : ""}
        ${source}
      </figcaption>
    </figure>`;
  }

  let benchmarkGroup = 0;
  function benchmarkTables(benchmarks) {
    const views = entries(benchmarks).filter(v => v?.label && v.table?.rows?.length);
    if (!views.length) return "";
    const group = "benchmark-" + ++benchmarkGroup;
    const panels = views.map((v, i) => `<div class="benchmark-view" id="${group}-${i}" data-panel${i ? " hidden" : ""}>
      ${paragraphs(v.summary)}${resultTable(v.table)}</div>`).join("");
    return `<div class="benchmark" data-panel-group>${panelPicker(group, "Benchmark backbone", views.map(v => v.label))}${panels}</div>`;
  }

  function readingNotes(notes) {
    const items = entries(notes).filter(n => n?.heading && n.text);
    if (!items.length) return "";
    return `<dl class="reading-notes">${items.map(n => `<div><dt>${escape(n.heading)}</dt><dd>${escape(n.text)}</dd></div>`).join("")}</dl>`;
  }

  function pairedScoring(example) {
    const questions = entries(example?.observations);
    if (questions.length !== 3) return "";
    const answers = questions.map(q => {
      const correct = q.answer === q.expected;
      return `<td>${escape(q.answer)} <span class="${correct ? "sce-correct" : "sce-missed"}" aria-hidden="true">${correct ? "✓" : "×"}</span><span class="sr-only">${correct ? " (correct)" : " (incorrect)"}</span></td>`;
    }).join("");
    return `<figure class="paired-scoring">
      <table aria-label="Worked example of paired scoring from Figure 1">
        <thead><tr><th scope="col">Asked at</th><th scope="col">t₁ · Day</th><th colspan="2">t₂ · Night</th></tr></thead>
        <tbody>
          <tr><th scope="row">Question about</th>${questions.map(q => `<td>${escape(q.state)}</td>`).join("")}</tr>
          <tr><th scope="row">Ground truth</th>${questions.map(q => `<td>${escape(q.expected)}</td>`).join("")}</tr>
          <tr><th scope="row">Example answer</th>${answers}</tr>
          <tr class="sce-pair"><th scope="row" rowspan="2">Scored together</th><td colspan="2"><div class="sce-cross-time"><b>Cross-time</b><span>${escape(example.crossTime)}</span></div></td><td></td></tr>
          <tr class="sce-pair"><td></td><td colspan="2"><div class="sce-cross-state"><b>Cross-state</b><span>${escape(example.crossState)}</span></div></td></tr>
        </tbody>
      </table>
      <figcaption>${escape(example.caption)} ${example.source ? link(example.source, "Figure 1 in the paper ↗") : ""}</figcaption>
    </figure>`;
  }

  function loopMedia(clip) {
    if (!clip) return "";
    const src = url(clip.src);
    const poster = url(clip.poster);
    if (!src && !poster && !clip.placeholder) return "";
    let content;
    if (!src) {
      content = (poster ? image(clip.poster, "", 'loading="lazy"') : "")
        + (clip.placeholder ? `<span class="clip-placeholder">${icon("video")}${escape(clip.placeholder)}</span>` : "");
    } else if (/\.gif(?:[?#]|$)/i.test(clip.src)) {
      content = image(clip.src, clip.alt, 'loading="lazy"');
    } else {
      content = `<video muted autoplay loop playsinline controls preload="metadata" aria-label="${escape(clip.alt || "Motivation clip")}" src="${src}"${poster ? ` poster="${poster}"` : ""}></video>`;
    }
    return `<div class="loop-media${clip.width === "wide" ? " video-wide" : ""}">${content}</div>`;
  }

  function contentBlocks(blocks) {
    return entries(blocks).filter(Boolean).map(block => {
      const copy = (block.heading ? `<h3>${escape(block.heading)}</h3>` : "") + paragraphs(block.text);
      const frames = entries(block.frames).filter(f => url(f?.image));
      const stills = frames.map(f => `<figure>${figureButton(image(f.image, f.alt, "", f.imageDark), f.label || f.alt)}${caption(f.label)}</figure>`).join("");
      const frameStrip = stills ? `<div class="frame-strip">${stills}</div>` : "";
      const figure = blockFigure(block);
      const reference = block.link?.label && url(block.link.url) ? `<p class="block-link">${link(block.link.url, escape(block.link.label))}</p>` : "";
      const media = frameStrip + figure + comparisonFigure(block.comparison) + loopMedia(block.loopMedia) + pairedScoring(block.pairedScoring);
      const table = resultTable(block.table) + benchmarkTables(block.benchmarks);
      const notes = readingNotes(block.notes);
      if (!(copy || media || table || reference || notes)) return "";
      const split = block.layout === "split" && copy && media && block.loopMedia?.width !== "wide";
      const anchor = block.id ? ` id="${escape(block.id)}"` : "";
      return `<div class="story-block${split ? " story-split" : ""}"${anchor}>${copy || reference ? `<div class="story-copy">${copy}${reference}${split ? notes : ""}</div>` : ""}${media}${table}${split ? "" : notes}</div>`;
    }).join("");
  }

  const m = paper.method ?? {};
  const r = paper.results ?? {};
  const methodFigure = m.image ? `<figure class="method-figure">${figureButton(image(m.image, m.alt, 'loading="lazy"', m.imageDark), "method figure")}${caption(m.caption)}</figure>` : "";
  const source = r.source?.label && url(r.source.url) ? `<p class="table-note">${link(r.source.url, escape(r.source.label))}</p>` : "";
  const bib = str(paper.bibtex).trim();
  const code = bib ? `<div class="code-box"><button type="button" id="copy-cite" class="copy" title="Copy BibTeX" aria-label="Copy BibTeX">${icon("copy")}</button><pre tabindex="0"><code id="bibtex">${escape(bib)}</code></pre></div><p id="copy-status" class="copy-status" role="status"></p>` : "";
  function motivationBlock(motivation = {}) {
    const points = entries(motivation.points).filter(p => p?.title || p?.text);
    if (!points.length) return "";
    return `<div class="motivation-grid">${points.map(p => `<article class="motivation-point">
      ${p.image ? figureButton(image(p.image, p.alt, 'class="motivation-image" loading="lazy"', p.imageDark), p.title || p.alt) : ""}
      ${p.title ? `<h3>${escape(p.title)}</h3>` : ""}${paragraphs(p.text)}
    </article>`).join("")}</div>`;
  }

  function overviewVideo(video) {
    if (!video) return "";
    const wideClass = video.width === "wide" ? " video-wide" : "";
    const src = url(video.src);
    const poster = url(video.poster);
    if (src) return `<video class="overview-player${wideClass}" controls playsinline preload="metadata" aria-label="${escape(video.heading || "Project video")}" src="${src}"${poster ? ` poster="${poster}"` : ""}></video>`;
    if (!video.placeholder) return "";
    return `<div class="overview-poster${wideClass}">${poster ? image(video.poster, "", 'class="overview-cover" loading="lazy"') : ""}
      <span class="video-status">${icon("video")}${escape(video.placeholder)}</span></div>`;
  }

  function buildSections() {
    const builtIns = new Map([
      ["video", { name: "Video", heading: paper.video?.heading || "Project video", body: overviewVideo(paper.video), wide: true }],
      ["abstract", { name: "Abstract", body: paragraphs(paper.abstract) }],
      ["motivation", { name: "Motivation", heading: paper.motivation?.heading, body: motivationBlock(paper.motivation ?? {}) + contentBlocks(paper.motivation?.blocks), wide: true }],
      ["method", { name: "Method", body: paragraphs(m.text) + methodFigure + contentBlocks(m.blocks), wide: Boolean(m.image || m.blocks?.length) }],
      ["results", { name: "Results", body: paragraphs(r.text) + resultTable(r.table) + source + contentBlocks(r.blocks), wide: Boolean(r.blocks?.length) }],
      ["citation", { name: "Citation", heading: "BibTeX citation", body: code }]
    ]);
    const order = Array.isArray(paper.sections) ? paper.sections : [...builtIns.keys()];
    const sections = [];
    const used = new Set();
    for (const item of order) {
      if (typeof item === "string") {
        const section = builtIns.get(item);
        if (section?.body && !used.has(item)) {
          used.add(item);
          sections.push({ ...section, id: item });
        }
        continue;
      }
      if (!item?.title) continue;
      const body = contentBlocks([item, ...entries(item.blocks)]);
      if (!body) continue;
      const slug = str(item.id || item.title).normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-+|-+$/g, "");
      const base = `section-${slug || "topic"}`;
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      sections.push({ id, name: item.navLabel || item.title, heading: item.title, body, wide: Boolean(item.image || item.table || item.comparison || item.frames?.length || item.blocks?.length) });
    }
    return sections;
  }

  const sections = buildSections();
  const nav = sections.map(s => `<a href="#${s.id}">${escape(s.name)}</a>`).join("");
  const body = sections.map(s => `<section class="paper-section ${s.wide ? "container" : "reading"} ${s.id === "citation" ? "citation" : ""}" id="${s.id}">
    <h2 class="section-title">${escape(s.heading || s.name)}</h2>${s.body}</section>`).join("");
  const brand = lab.name ? link(lab.url, (lab.logo ? image(lab.logo, "", 'width="27" height="30"', lab.logoDark) : "") + `<span class="brand-type"><strong>${escape(lab.name)}</strong>${lab.institution ? `<span class="brand-school">${escape(lab.institution)}</span>` : ""}</span>`, "brand") : "";
  const identity = brand || (lab.institution ? `<span class="brand-school">${escape(lab.institution)}</span>` : "");
  const partnerMarks = entries(lab.partners).filter(p => url(p?.logo)).map(p => {
    const height = Number(p.height) > 0 ? ` style="--logo-h:${Number(p.height)}rem"` : "";
    const mark = image(p.logo, p.name || "", `class="partner-logo"${height}`, p.logoDark);
    return url(p.url) ? link(p.url, mark, "partner") : `<span class="partner">${mark}</span>`;
  }).join("");
  const partners = partnerMarks ? `<div class="partners">${partnerMarks}</div>` : "";
  const landmark = url(lab.landmark) ? image(lab.landmark, "", 'class="brand-landmark" aria-hidden="true" width="480" height="160"', lab.landmarkDark) : "";
  // lab.landmarkPlacement: "header" (default), "footer", or "auto" (header on wide screens, footer on narrow ones).
  const placement = ["footer", "auto"].includes(lab.landmarkPlacement) ? lab.landmarkPlacement : "header";
  const headLandmark = placement === "footer" ? "" : landmark;
  const signature = identity && (headLandmark || partners)
    ? `<div class="brand-signature">${identity}${headLandmark}${partners}</div>`
    : identity;
  const works = moreWorks();
  const themeButton = `<button type="button" id="theme-toggle" class="theme-switch" aria-label="Dark mode" aria-pressed="false"><span class="night-icon">${icon("moon")}</span><span class="day-icon">${icon("sun")}</span><span class="theme-label">Dark</span></button>`;
  const head = `<header class="site-head"><div class="bar">${signature}${nav ? `<nav class="section-nav" aria-label="Paper sections">${nav}</nav>` : ""}<div class="header-actions">${themeButton}${works}</div></div></header>`;
  const credits = entries(paper.credits).filter(c => c?.label).map(c => link(c.url, escape(c.label))).join(" · ");
  const footLandmark = placement !== "header" && landmark ? `<div class="foot-landmark">${landmark}</div>` : "";
  const footer = lab.name || credits ? `<footer${footLandmark ? ` class="has-landmark landmark-${placement}"` : ""}>${footLandmark}<div class="foot-inner">${lab.name ? link(lab.url,escape(lab.name),"footer-lab") : ""}${credits ? `<span>${credits}</span>` : ""}</div></footer>` : "";
  document.title = lab.name ? `${title} · ${lab.name}` : title;
  document.querySelector('meta[name="description"]').content = paper.tagline || title;
  if (lab.logo) {
    const favicon = document.createElement("link");
    favicon.rel = "icon";
    favicon.href = lab.logo;
    document.head.append(favicon);
  }
  document.getElementById("paper-page").innerHTML = `${iconLibrary}<a class="skip" href="#main">Skip to paper</a>${head}<main id="main">${masthead()}${teaser()}${body}</main>${footer}`;
}

// Classic scripts can also load sibling files when index.html is opened from disk.
function defineSection(content) {
  document.currentScript.paperSection = content;
}

function loadSectionFile(path, retry = true) {
  return new Promise(resolve => {
    const script = document.createElement("script");
    script.src = path;
    script.onload = () => {
      if (!script.paperSection) console.error("Missing defineSection(...) in", path);
      resolve(script.paperSection);
    };
    script.onerror = () => {
      if (retry) {
        script.remove();
        resolve(loadSectionFile(path, false));
        return;
      }
      console.error("Could not load paper section:", path);
      resolve(null);
    };
    document.head.append(script);
  });
}

async function loadPaperSections(paper) {
  if (!Array.isArray(paper.sectionFiles)) return paper;
  const files = [...new Set(paper.sectionFiles)];
  const parts = await Promise.all(files.map(loadSectionFile));
  const result = { ...paper, sections: [] };
  for (const part of parts) {
    if (!part) continue;
    switch (part.type) {
      case "abstract": result.abstract = part.text; break;
      case "citation": result.bibtex = part.bibtex; break;
      case "video":
      case "motivation":
      case "method":
      case "results": result[part.type] = part; break;
      default: result.sections.push(part); continue;
    }
    result.sections.push(part.type);
  }
  return result;
}
