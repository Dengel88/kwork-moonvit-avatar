(function () {
  const data = window.MOONVIT_DATA;
  if (!data) return;

  // --- Tabs ---
  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      tabBtns.forEach((b) => b.classList.toggle("active", b === btn));
      tabPanels.forEach((p) => p.classList.toggle("active", p.id === `tab-${target}`));
    });
  });

  // --- Tab 1: Avatar Character Bible ---
  let activeFrameIdx = 0;
  const avatarMainImg = document.getElementById("avatarMainImg");
  const frameBadge = document.getElementById("frameBadge");
  const frameTitle = document.getElementById("frameTitle");
  const frameSubtitle = document.getElementById("frameSubtitle");
  const frameSpecs = document.getElementById("frameSpecs");
  const frameSwitcher = document.getElementById("frameSwitcher");

  function renderAvatarFrame(idx) {
    activeFrameIdx = idx;
    const f = data.avatarFrames[idx];
    avatarMainImg.src = f.image;
    avatarMainImg.alt = f.title;
    frameBadge.textContent = f.badge;
    frameTitle.textContent = f.title;
    frameSubtitle.textContent = f.subtitle;
    frameSpecs.innerHTML = f.specs
      .map((s) => `<li><span class="spec-dot"></span><span>${s}</span></li>`)
      .join("");

    frameSwitcher.querySelectorAll(".frame-thumb").forEach((el, i) => {
      el.classList.toggle("active", i === idx);
    });
  }

  frameSwitcher.innerHTML = data.avatarFrames
    .map(
      (f, i) => `
      <button class="frame-thumb ${i === 0 ? "active" : ""}" data-idx="${i}">
        <img src="${f.image}" alt="${f.badge}" />
        <span>${f.badge}</span>
      </button>
    `
    )
    .join("");

  frameSwitcher.addEventListener("click", (e) => {
    const btn = e.target.closest(".frame-thumb");
    if (!btn) return;
    renderAvatarFrame(Number(btn.dataset.idx));
  });
  renderAvatarFrame(0);

  // --- Tab 2: 9:16 Reels Simulator ---
  let activeReelIdx = 0;
  let activeBeatIdx = 0;
  let playTimer = null;

  const reelSelector = document.getElementById("reelSelector");
  const phoneBg = document.getElementById("phoneBg");
  const phoneSkuBadge = document.getElementById("phoneSkuBadge");
  const phoneTimeBadge = document.getElementById("phoneTimeBadge");
  const phoneProgress = document.getElementById("phoneProgress");
  const phoneSubtitle = document.getElementById("phoneSubtitle");
  const reelFormatBadge = document.getElementById("reelFormatBadge");
  const reelMetricBadge = document.getElementById("reelMetricBadge");
  const reelTitle = document.getElementById("reelTitle");
  const reelFlavor = document.getElementById("reelFlavor");
  const beatsList = document.getElementById("beatsList");
  const reelPrompt = document.getElementById("reelPrompt");
  const playReelBtn = document.getElementById("playReelBtn");
  const nextBeatBtn = document.getElementById("nextBeatBtn");
  const copyScriptBtn = document.getElementById("copyScriptBtn");
  const copyPromptBtn = document.getElementById("copyPromptBtn");

  function stopAutoPlay() {
    if (playTimer) {
      clearInterval(playTimer);
      playTimer = null;
      playReelBtn.textContent = "▶ Проиграть раскадровку";
    }
  }

  function renderBeat(beatIdx) {
    const reel = data.reels[activeReelIdx];
    activeBeatIdx = beatIdx % reel.beats.length;
    const beat = reel.beats[activeBeatIdx];

    phoneBg.src = beat.scene === "product" ? reel.brollImage : reel.previewImage;
    phoneSkuBadge.textContent = reel.sku;
    phoneTimeBadge.textContent = beat.time;
    phoneSubtitle.textContent = beat.subtitle;

    phoneProgress.innerHTML = reel.beats
      .map((_, i) => `<div class="prog-seg ${i <= activeBeatIdx ? "active" : ""}"></div>`)
      .join("");

    beatsList.querySelectorAll(".beat-card").forEach((el, i) => {
      el.classList.toggle("active", i === activeBeatIdx);
    });
  }

  function renderReel(idx) {
    stopAutoPlay();
    activeReelIdx = idx;
    const reel = data.reels[idx];

    reelFormatBadge.textContent = `${reel.trendFormat} • ${reel.duration} сек`;
    reelMetricBadge.textContent = reel.hookMetric;
    reelTitle.textContent = reel.title;
    reelFlavor.textContent = `Линейка: ${reel.sku} (${reel.flavor})`;
    reelPrompt.textContent = reel.prompt;

    beatsList.innerHTML = reel.beats
      .map(
        (b, i) => `
        <div class="beat-card ${i === 0 ? "active" : ""}" data-beat="${i}">
          <div class="beat-head">
            <strong>${b.label}</strong>
            <span class="beat-time">${b.time}</span>
          </div>
          <div class="beat-vo">«${b.voiceover}»</div>
          <div class="beat-dir">Режиссура: ${b.direction}</div>
        </div>
      `
      )
      .join("");

    reelSelector.querySelectorAll(".reel-chip").forEach((el, i) => {
      el.classList.toggle("active", i === idx);
    });

    renderBeat(0);
  }

  reelSelector.innerHTML = data.reels
    .map(
      (r, i) =>
        `<button class="reel-chip ${i === 0 ? "active" : ""}" data-reel="${i}">${r.sku}</button>`
    )
    .join("");

  reelSelector.addEventListener("click", (e) => {
    const btn = e.target.closest(".reel-chip");
    if (!btn) return;
    renderReel(Number(btn.dataset.reel));
  });

  beatsList.addEventListener("click", (e) => {
    const card = e.target.closest(".beat-card");
    if (!card) return;
    stopAutoPlay();
    renderBeat(Number(card.dataset.beat));
  });

  nextBeatBtn.addEventListener("click", () => {
    stopAutoPlay();
    renderBeat(activeBeatIdx + 1);
  });

  playReelBtn.addEventListener("click", () => {
    if (playTimer) {
      stopAutoPlay();
      return;
    }
    playReelBtn.textContent = "⏸ Пауза";
    playTimer = setInterval(() => {
      renderBeat(activeBeatIdx + 1);
    }, 2800);
  });

  async function copyWithFeedback(text, btn, defaultLabel) {
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = "Скопировано ✓";
      setTimeout(() => (btn.textContent = defaultLabel), 1800);
    } catch {
      btn.textContent = "Не удалось скопировать";
      setTimeout(() => (btn.textContent = defaultLabel), 1800);
    }
  }

  copyScriptBtn.addEventListener("click", () => {
    const reel = data.reels[activeReelIdx];
    const text = [
      `MOONVIT — ${reel.sku} (${reel.flavor})`,
      `Тема: ${reel.title}`,
      "",
      ...reel.beats.map((b) => `[${b.time}] ${b.label}\nОзвучка: ${b.voiceover}\nКадр: ${b.direction}\n`),
    ].join("\n");
    copyWithFeedback(text, copyScriptBtn, "Скопировать сценарий");
  });

  copyPromptBtn.addEventListener("click", () => {
    const reel = data.reels[activeReelIdx];
    copyWithFeedback(reel.prompt, copyPromptBtn, "Копировать промпт");
  });

  renderReel(0);

  // --- Tab 3: Content Matrix ---
  const matrixFilters = document.getElementById("matrixFilters");
  const matrixBody = document.getElementById("matrixBody");
  const skus = ["Все линейки", ...new Set(data.contentMatrix.map((m) => m.sku))];
  let activeMatrixFilter = "Все линейки";

  function renderMatrix() {
    const rows =
      activeMatrixFilter === "Все линейки"
        ? data.contentMatrix
        : data.contentMatrix.filter((m) => m.sku === activeMatrixFilter);

    matrixBody.innerHTML = rows
      .map(
        (r) => `
        <tr>
          <td><strong>${r.week}</strong></td>
          <td><span class="pill" style="padding: 4px 10px;">${r.sku}</span></td>
          <td>${r.format}</td>
          <td>${r.title}</td>
          <td style="color: #6ee7b7; font-weight: 600;">${r.goal}</td>
        </tr>
      `
      )
      .join("");
  }

  matrixFilters.innerHTML = skus
    .map(
      (s) =>
        `<button class="reel-chip ${s === activeMatrixFilter ? "active" : ""}" data-sku="${s}">${s}</button>`
    )
    .join("");

  matrixFilters.addEventListener("click", (e) => {
    const btn = e.target.closest(".reel-chip");
    if (!btn) return;
    activeMatrixFilter = btn.dataset.sku;
    matrixFilters.querySelectorAll(".reel-chip").forEach((b) => {
      b.classList.toggle("active", b.dataset.sku === activeMatrixFilter);
    });
    renderMatrix();
  });
  renderMatrix();

  // --- Tab 4: Production Calculator ---
  const calcRange = document.getElementById("calcRange");
  const calcCountLabel = document.getElementById("calcCountLabel");
  const classicCost = document.getElementById("classicCost");
  const aiCost = document.getElementById("aiCost");
  const aiPerVideo = document.getElementById("aiPerVideo");

  function updateCalc() {
    const count = Number(calcRange.value);
    const classic = count * 15000;
    const ai = count <= 20 ? 80000 : 80000 + (count - 20) * 3200;
    const perVid = Math.round(ai / count);

    calcCountLabel.textContent = `${count} роликов / мес`;
    classicCost.textContent = `${classic.toLocaleString("ru-RU")} ₽`;
    aiCost.textContent = `${ai.toLocaleString("ru-RU")} ₽`;
    aiPerVideo.textContent = `~${perVid.toLocaleString("ru-RU")} ₽ / ролик • Запуск тренда за 24 часа`;
  }

  calcRange.addEventListener("input", updateCalc);
  updateCalc();

  // --- Tab 5: Roadmap & Cases ---
  const roadmapList = document.getElementById("roadmapList");
  roadmapList.innerHTML = data.pipelineSteps
    .map(
      (s) => `
      <div class="beat-card" style="cursor: default;">
        <div class="beat-head">
          <strong>${s.title}</strong>
          <span class="beat-time">${s.day}</span>
        </div>
        <div class="beat-dir">${s.desc}</div>
      </div>
    `
    )
    .join("");

  const casesList = document.getElementById("casesList");
  casesList.innerHTML = data.portfolioCases
    .map(
      (c) => `
      <a class="beat-card" href="${c.url}" target="_blank" rel="noopener" style="display: block;">
        <div class="beat-head">
          <strong>${c.title}</strong>
          <span class="pill emerald" style="padding: 3px 9px; font-size: 11px;">${c.tag}</span>
        </div>
        <div class="beat-dir">${c.desc}</div>
      </a>
    `
    )
    .join("");
})();
