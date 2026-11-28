// Paper details live in the configuration. These interactions enhance the sections present on the page.
function setupRelatedWorks() {
  const works = document.getElementById("more-works");
  if (!works) return;

  const trigger = works.querySelector("summary");
  const close = works.querySelector("#close-works");
  function closePanel() {
    works.open = false;
    trigger.focus();
  }
  close.hidden = false;
  close.addEventListener("click", closePanel);
  document.addEventListener("click", (event) => {
    if (works.open && !works.contains(event.target)) works.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && works.open) {
      event.preventDefault();
      closePanel();
    }
  });
  works.addEventListener("focusout", (event) => {
    if (event.relatedTarget && !works.contains(event.relatedTarget)) works.open = false;
  });
}

function setupExamples() {
  for (const switcher of document.querySelectorAll("[data-switcher]")) {
    const group = switcher.closest("[data-panel-group]");
    const panels = [...group.querySelectorAll("[data-panel]")].filter(panel => panel.closest("[data-panel-group]") === group);
    function showSelected() {
      const choice = switcher.querySelector("input:checked");
      if (!choice) return;
      for (const panel of panels) panel.hidden = panel.id !== choice.value;
    }
    switcher.addEventListener("change", showSelected);
    showSelected();
  }
}

// Keep highlighting separate from the source text copied to the clipboard.
function highlightEntry(element, entry) {
  const parts = document.createDocumentFragment();
  const tokens = /(@[a-zA-Z]+)(\s*[({]\s*)([^,\s{}()]+)(?=\s*,)|^([ \t]*[a-zA-Z][\w-]*)(?=[ \t]*=)|"/gm;
  function addToken(kind, text) {
    const token = document.createElement("span");
    token.className = "token-" + kind;
    token.textContent = text;
    parts.append(token);
  }
  let last = 0;
  for (const match of entry.matchAll(tokens)) {
    parts.append(entry.slice(last, match.index));
    if (match[1]) {
      addToken("kind", match[1]);
      parts.append(match[2]);
      addToken("key", match[3]);
    } else {
      addToken(match[4] ? "field" : "quote", match[0]);
    }
    last = match.index + match[0].length;
  }
  parts.append(entry.slice(last));
  element.replaceChildren(parts);
}

function setupCitation() {
  const code = document.getElementById("bibtex");
  const button = document.getElementById("copy-cite");
  if (!code || !button) return;
  const entry = code.textContent.trim();
  const feedback = document.getElementById("copy-status");
  highlightEntry(code, entry);
  button.hidden = false;
  let feedbackTimer;
  button.addEventListener("click", async () => {
    clearTimeout(feedbackTimer);
    let copied = false;
    try {
      await navigator.clipboard.writeText(entry);
      copied = true;
    } catch {
      // Local-file previews or browsers without Clipboard API support.
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      try { copied = document.execCommand("copy"); } catch { /* Leave the entry selected for manual copying. */ }
      if (copied) selection.removeAllRanges();
    }
    feedback.textContent = copied ? "BibTeX copied." : "BibTeX selected. Press Ctrl+C or ⌘C to copy.";
    feedbackTimer = setTimeout(() => { feedback.textContent = ""; }, 5000);
  });
}

function setupComparisonPlayback(slider, button, updateSplit) {
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const halfCycle = 4500;
  let playing = !motionPreference.matches;
  let visible = false;
  let dragging = false;
  let returning = false;
  let frame = 0;
  let resumeTimer = 0;

  function sync() {
    cancelAnimationFrame(frame);
    button.setAttribute("aria-label", playing ? "Pause automatic comparison" : "Play automatic comparison");
    button.firstElementChild.textContent = playing ? "Ⅱ" : "▶";
    if (!playing || !visible || document.hidden || slider.closest("[hidden]") || dragging || resumeTimer) return;

    // Resume on the same side of the cosine wave, including after a manual drag.
    const angle = Math.acos(slider.valueAsNumber / 50 - 1);
    const start = performance.now() - (returning ? 2 * Math.PI - angle : angle) * halfCycle / Math.PI;
    function tick(now) {
      const phase = (now - start) * Math.PI / halfCycle;
      returning = Math.sin(phase) < 0;
      slider.value = (50 + 50 * Math.cos(phase)).toFixed(1);
      updateSplit();
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }

  function resumeAfterInput() {
    clearTimeout(resumeTimer);
    cancelAnimationFrame(frame);
    resumeTimer = setTimeout(() => { resumeTimer = 0; sync(); }, 1500);
  }
  slider.addEventListener("pointerdown", () => { dragging = true; sync(); });
  function endDrag() {
    if (!dragging) return;
    dragging = false;
    resumeAfterInput();
  }
  window.addEventListener("pointerup", endDrag);
  window.addEventListener("pointercancel", endDrag);
  slider.addEventListener("input", () => { if (!dragging) resumeAfterInput(); });
  button.addEventListener("click", () => { playing = !playing; sync(); });
  motionPreference.addEventListener("change", () => { playing = !motionPreference.matches; sync(); });
  document.addEventListener("visibilitychange", sync);
  slider.closest("[data-panel-group]")?.addEventListener("change", event => {
    if (event.target.closest("[data-switcher]")) sync();
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  }).observe(slider);
  sync();
}

function setupComparisons() {
  for (const slider of document.querySelectorAll(".comparison-range")) {
    const stage = slider.closest(".comparison-stage");
    const figure = stage.closest("figure");
    const answer = figure.querySelector(".comparison-answer");
    const caption = figure.querySelector(".comparison-caption");
    const sharedCaption = caption?.textContent || "";
    function updateSplit() {
      const split = slider.valueAsNumber;
      stage.style.setProperty("--split", slider.value + "%");
      let side;
      if (answer) side = split >= 50 ? "left" : "right";
      else if (split >= 65) side = "left";
      else if (split <= 35) side = "right";
      let valueText = `${split}% ${slider.dataset.leftLabel}`;
      if (answer) {
        const value = answer.dataset[side];
        if (answer.textContent !== value) answer.textContent = value;
        valueText += `, answer: ${value}`;
      }
      slider.setAttribute("aria-valuetext", valueText);
      if (caption) {
        const message = (side && caption.dataset[side]) || sharedCaption;
        if (caption.textContent !== message) caption.textContent = message;
      }
    }
    slider.addEventListener("input", updateSplit);
    slider.addEventListener("change", updateSplit);
    updateSplit();
    const playback = stage.querySelector(".comparison-playback");
    if (playback) setupComparisonPlayback(slider, playback, updateSplit);
  }
}

function setupFigureViewer() {
  const triggers = document.querySelectorAll(".figure-trigger");
  if (!triggers.length) return;

  const viewer = document.createElement("dialog");
  viewer.className = "figure-viewer";
  viewer.setAttribute("aria-label", "Enlarged figure");
  viewer.innerHTML = `<div class="viewer-toolbar">
    <button type="button" class="viewer-zoom" aria-pressed="false">Actual size</button>
    <button type="button" class="viewer-close" autofocus><span aria-hidden="true">×</span> Close</button>
  </div><div class="viewer-stage" tabindex="0" aria-label="Figure"><img alt=""></div><p class="viewer-caption"></p>`;
  document.body.append(viewer);

  const stage = viewer.querySelector(".viewer-stage");
  const image = stage.querySelector("img");
  const caption = viewer.querySelector(".viewer-caption");
  const close = viewer.querySelector(".viewer-close");
  const zoom = viewer.querySelector(".viewer-zoom");
  let opener;

  function setActualSize(actual) {
    stage.classList.toggle("actual-size", actual);
    zoom.setAttribute("aria-pressed", String(actual));
    stage.scrollTo(0, 0);
  }

  for (const trigger of triggers) {
    trigger.addEventListener("click", () => {
      const preview = trigger.querySelector("img");
      opener = trigger;
      image.src = preview.currentSrc || preview.src;
      image.alt = preview.alt;
      const labels = trigger.closest("figure")?.querySelector("figcaption");
      caption.textContent = labels?.innerText.trim() || "";
      caption.hidden = !caption.textContent;
      setActualSize(false);
      viewer.showModal();
      close.focus({ preventScroll: true });
    });
  }
  zoom.addEventListener("click", () => setActualSize(!stage.classList.contains("actual-size")));
  close.addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => {
    if (event.target === viewer || event.target === stage) viewer.close();
  });
  viewer.addEventListener("close", () => opener?.focus({ preventScroll: true }));
}

async function startPaperPage() {
  renderPaper(await loadPaperSections(window.PAPER));
  setupFigureViewer();
  setupRelatedWorks();
  setupExamples();
  setupComparisons();
  setupCitation();
  document.dispatchEvent(new Event("paper-ready"));
}

startPaperPage();
