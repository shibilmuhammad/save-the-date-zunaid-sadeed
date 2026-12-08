/**
 * Wedding Invitation App
 * ----------------------
 * Binds configuration data, mounts SVG artwork, manages couple photo placeholders,
 * handles scroll reveals, and renders subtle falling burgundy petals.
 */
(function () {
  function getNestedValue(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), obj);
  }

  function bindDataFromConfig(config) {
    if (config.pageTitle) {
      document.title = config.pageTitle;
    }

    const enrichedConfig = {
      ...config,
      venue: {
        ...config.venue,
        addressUpper: (config.venue.address || "").toUpperCase(),
      },
    };

    document.querySelectorAll("[data-bind]").forEach((el) => {
      const value = getNestedValue(enrichedConfig, el.getAttribute("data-bind"));
      if (typeof value === "string") {
        el.textContent = value;
      }
    });

    document.querySelectorAll("[data-bind-href]").forEach((el) => {
      const value = getNestedValue(enrichedConfig, el.getAttribute("data-bind-href"));
      if (typeof value === "string" && value.trim()) {
        el.setAttribute("href", value);
      }
    });

    document.querySelectorAll("[data-bind-src]").forEach((el) => {
      const value = getNestedValue(enrichedConfig, el.getAttribute("data-bind-src"));
      if (typeof value === "string" && value.trim()) {
        el.setAttribute("src", value);
      }
    });

    const closingGroom = document.querySelector("[data-closing-groom]");
    if (closingGroom && Array.isArray(config.couple.groomNames)) {
      closingGroom.textContent = config.couple.groomNames.join(" · ");
    }
    const closingBride = document.querySelector("[data-closing-bride]");
    if (closingBride && Array.isArray(config.couple.brideNames)) {
      closingBride.textContent = config.couple.brideNames.join(" · ");
    }

    document.querySelectorAll("[data-bind-list]").forEach((container) => {
      const list = getNestedValue(enrichedConfig, container.getAttribute("data-bind-list"));
      if (Array.isArray(list) && list.length > 0) {
        container.innerHTML = "";
        list.forEach((name) => {
          const span = document.createElement("span");
          span.className = "name-item";
          span.textContent = name;
          container.appendChild(span);
        });
      }
    });
  }

  function renderCoupleSlots(config) {
    const mode = config.photos && config.photos.mode === "cutout" ? "cutout" : "framed";

    document.querySelectorAll("[data-couple-slot]").forEach((slot) => {
      const key = slot.getAttribute("data-couple-slot");
      const photoCfg = config.photos && config.photos[key];

      if (photoCfg && photoCfg.src && photoCfg.src.trim()) {
        slot.classList.toggle("couple-slot--cutout", mode === "cutout");
        const img = document.createElement("img");
        img.src = encodeURI(photoCfg.src);
        img.alt = photoCfg.alt || "Couple photo";
        img.loading = "eager";
        img.decoding = "async";
        img.className = `couple-photo couple-photo--${mode}`;
        slot.innerHTML = "";
        slot.appendChild(img);
        return;
      }

      const label = (photoCfg && photoCfg.placeholderLabel) || "Couple Photo";
      const hint = (photoCfg && photoCfg.placeholderHint) || "Add image in config.js";

      slot.innerHTML = `
        <div class="couple-placeholder" role="img" aria-label="${label} placeholder">
          <svg class="couple-placeholder__icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="4" width="18" height="16" rx="2.5" stroke="currentColor" stroke-width="1.35" />
            <circle cx="9" cy="10" r="1.8" stroke="currentColor" stroke-width="1.25" />
            <path d="M5.5 17.5L10.5 13L14 16L16.5 14L19 17.5" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          <span class="couple-placeholder__title">${label}</span>
          <span class="couple-placeholder__hint">${hint}</span>
        </div>
      `;
    });
  }

  function setupScrollInteractions() {
    document.querySelectorAll("[data-scroll-to]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.querySelector(btn.getAttribute("data-scroll-to"));
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    const pages = document.querySelectorAll(".page");
    const cards = document.querySelectorAll(".reveal-card");
    if (!("IntersectionObserver" in window)) {
      pages.forEach((p) => p.classList.add("is-visible"));
      cards.forEach((c) => c.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.25 }
    );

    pages.forEach((page) => observer.observe(page));

    const cardObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            cardObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    cards.forEach((card) => cardObserver.observe(card));

    // Reveal initial page immediately when no opening intro is active
    if (pages[0] && !document.body.classList.contains("is-intro-active")) {
      pages[0].classList.add("is-visible");
    }
  }

  function initPetals() {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const canvases = Array.from(document.querySelectorAll("[data-petals]"));
    if (canvases.length === 0) return;

    const palette = [
      "rgba(130, 24, 34, 0.58)",
      "rgba(160, 42, 52, 0.50)",
      "rgba(110, 18, 26, 0.62)",
      "rgba(182, 74, 78, 0.44)",
    ];

    const instances = canvases.map((canvas) => {
      const ctx = canvas.getContext("2d");
      const petals = Array.from({ length: 10 }, (_, idx) => ({
        x: Math.random(),
        y: Math.random(),
        rx: 3.5 + (idx % 3) * 1.3,
        ry: 6.5 + (idx % 4) * 1.6,
        vy: 0.00022 + Math.random() * 0.00022,
        vx: (Math.random() - 0.5) * 0.00012,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.015,
        swayPhase: Math.random() * Math.PI * 2,
        color: palette[idx % palette.length],
      }));
      return { canvas, ctx, petals, active: false };
    });

    function resizeAll() {
      instances.forEach(({ canvas }) => {
        const rect = canvas.getBoundingClientRect();
        canvas.width = Math.max(1, Math.floor(rect.width));
        canvas.height = Math.max(1, Math.floor(rect.height));
      });
    }

    resizeAll();
    window.addEventListener("resize", resizeAll, { passive: true });

    const cardsFlow = document.querySelector(".cards-flow");
    if ("IntersectionObserver" in window) {
      const visObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.target === cardsFlow) {
              const fixedStageMatch = instances.find((i) =>
                i.canvas.parentElement.classList.contains("fixed-stage")
              );
              if (fixedStageMatch) {
                fixedStageMatch.active = entry.isIntersecting;
              }
              return;
            }
            const match = instances.find((i) => i.canvas.parentElement === entry.target);
            if (match) {
              match.active = entry.isIntersecting;
            }
          });
        },
        { threshold: 0.02 }
      );
      instances.forEach((i) => {
        if (!i.canvas.parentElement.classList.contains("fixed-stage")) {
          visObserver.observe(i.canvas.parentElement);
        }
      });
      if (cardsFlow) {
        visObserver.observe(cardsFlow);
      }
    } else {
      instances.forEach((i) => {
        i.active = true;
      });
    }

    let lastTime = performance.now();
    function tick(now) {
      if (document.hidden) {
        lastTime = now;
        requestAnimationFrame(tick);
        return;
      }

      const dt = Math.min(now - lastTime, 50);
      lastTime = now;

      instances.forEach(({ canvas, ctx, petals, active }) => {
        if (!active || !ctx) return;
        const w = canvas.width;
        const h = canvas.height;
        ctx.clearRect(0, 0, w, h);

        for (const p of petals) {
          p.y += p.vy * dt;
          p.swayPhase += 0.0018 * dt;
          p.x += (p.vx + Math.sin(p.swayPhase) * 0.00008) * dt;
          p.rot += p.vrot * (dt / 16);

          if (p.y > 1.06) {
            p.y = -0.05;
            p.x = Math.random();
          }
          if (p.x < -0.05) p.x = 1.05;
          if (p.x > 1.05) p.x = -0.05;

          ctx.save();
          ctx.translate(p.x * w, p.y * h);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  }

  function setupScratchCard() {
    const box = document.querySelector("[data-scratch-box]");
    const canvas = document.querySelector("[data-scratch-canvas]");
    const trigger = document.querySelector("[data-scratch-trigger]");
    if (!box || !canvas) return;

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    let drawing = false;
    let revealed = false;
    let strokeCount = 0;

    function paintFoil() {
      if (revealed) return;
      const rect = box.getBoundingClientRect();
      const w = Math.max(1, Math.floor(rect.width));
      const h = Math.max(1, Math.floor(rect.height));
      canvas.width = w;
      canvas.height = h;

      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, "#ede1d2");
      grad.addColorStop(0.5, "#f5ece0");
      grad.addColorStop(1, "#e6d6c3");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Subtle parchment stipple texture
      ctx.fillStyle = "rgba(181, 141, 71, 0.12)";
      for (let i = 0; i < 90; i++) {
        const x = ((i * 73) % 97) / 97 * w;
        const y = ((i * 41) % 89) / 89 * h;
        ctx.fillRect(x, y, 2, 2);
      }
    }

    function revealAll() {
      if (revealed) return;
      revealed = true;
      box.classList.add("is-revealed");
    }

    function checkRevealProgress() {
      if (revealed) return;
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      let cleared = 0;
      const step = 16;
      const totalSamples = Math.floor(pixels.length / (4 * step));
      for (let i = 3; i < pixels.length; i += 4 * step) {
        if (pixels[i] < 128) cleared++;
      }
      if (totalSamples > 0 && cleared / totalSamples >= 0.42) {
        revealAll();
      }
    }

    function scratchAt(clientX, clientY) {
      if (revealed) return;
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      box.classList.add("is-scratched");

      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();

      strokeCount++;
      if (strokeCount % 10 === 0) {
        checkRevealProgress();
      }
    }

    paintFoil();
    window.addEventListener("resize", paintFoil, { passive: true });

    canvas.addEventListener("pointerdown", (e) => {
      drawing = true;
      canvas.setPointerCapture(e.pointerId);
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointermove", (e) => {
      if (!drawing) return;
      scratchAt(e.clientX, e.clientY);
    });
    canvas.addEventListener("pointerup", () => {
      drawing = false;
      checkRevealProgress();
    });
    canvas.addEventListener("pointercancel", () => {
      drawing = false;
    });

    if (trigger) {
      trigger.addEventListener("click", revealAll);
    }
  }

  function setupCountdown(config) {
    const container = document.querySelector("[data-countdown]");
    if (!container || !config.event || !config.event.isoDateTime) return;

    const targetTime = new Date(config.event.isoDateTime).getTime();
    if (Number.isNaN(targetTime)) return;

    const fields = {
      days: container.querySelector('[data-cd="days"]'),
      hours: container.querySelector('[data-cd="hours"]'),
      minutes: container.querySelector('[data-cd="minutes"]'),
      seconds: container.querySelector('[data-cd="seconds"]'),
    };

    const pad = (n) => String(Math.max(0, Math.floor(n))).padStart(2, "0");

    function update() {
      const diff = Math.max(0, targetTime - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      const seconds = Math.floor((diff % 60000) / 1000);

      if (fields.days) fields.days.textContent = String(days).padStart(2, "0");
      if (fields.hours) fields.hours.textContent = pad(hours);
      if (fields.minutes) fields.minutes.textContent = pad(minutes);
      if (fields.seconds) fields.seconds.textContent = pad(seconds);
    }

    update();
    setInterval(update, 1000);
  }

  function setupCalendarButton(config) {
    const btn = document.querySelector("[data-add-calendar]");
    if (!btn || !config.event || !config.event.isoDateTime) return;

    btn.addEventListener("click", () => {
      const start = new Date(config.event.isoDateTime);
      const hours = config.event.durationHours || 4;
      const end = new Date(start.getTime() + hours * 3600000);

      const toICSDate = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

      const title = `${config.couple.groomNames.join(" & ")} and ${config.couple.brideNames.join(" & ")} — Wedding`;
      const location = `${config.venue.name}, ${config.venue.address}`;
      const description = `Wedding Ceremony\\nVenue: ${location}\\nMaps: ${config.venue.mapsUrl}`;

      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//SaveTheDate//Wedding//EN",
        "BEGIN:VEVENT",
        `UID:wedding-${start.getTime()}@savethedate`,
        `DTSTAMP:${toICSDate(new Date())}`,
        `DTSTART:${toICSDate(start)}`,
        `DTEND:${toICSDate(end)}`,
        `SUMMARY:${title}`,
        `LOCATION:${location}`,
        `DESCRIPTION:${description}`,
        "END:VEVENT",
        "END:VCALENDAR",
      ].join("\r\n");

      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "wedding-save-the-date.ics";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
  }

  function setupShareButton(config) {
    const btn = document.querySelector("[data-share-invite]");
    const status = document.querySelector("[data-share-status]");
    if (!btn) return;

    function setStatus(msg) {
      if (!status) return;
      status.textContent = msg;
      setTimeout(() => {
        if (status.textContent === msg) status.textContent = "";
      }, 3000);
    }

    btn.addEventListener("click", async () => {
      const shareData = {
        title: config.pageTitle || document.title,
        text: `${config.couple.groomNames.join(", ")} & ${config.couple.brideNames.join(", ")} — ${config.event.dateFull} at ${config.venue.name}`,
        url: window.location.href,
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setStatus("Invitation link copied");
          return;
        } catch (_) {
          // Fall through
        }
      }

      setStatus("Ready to share from your browser bar");
    });
  }

  function setupBackgroundAudio(config) {
    const audioEl = document.querySelector("[data-bg-audio]");
    const musicBtn = document.querySelector("[data-music-btn]");
    const introMuteBtn = document.querySelector("[data-intro-mute]");
    const audioCfg = config && config.audio;

    if (!audioEl || !audioCfg || !audioCfg.enabled || !audioCfg.src) {
      return {
        start: () => {},
        toggle: () => {},
        showButton: () => {},
      };
    }

    audioEl.src = encodeURI(audioCfg.src);
    audioEl.loop = audioCfg.loop !== false;
    audioEl.volume = 0.85;

    let userMuted = false;

    function syncUI() {
      const isPlaying = !audioEl.paused && !audioEl.muted;

      if (musicBtn) {
        musicBtn.classList.toggle("is-playing", isPlaying);
        musicBtn.classList.toggle("is-muted", !isPlaying);
        musicBtn.setAttribute("aria-pressed", String(isPlaying));
        musicBtn.setAttribute("aria-label", isPlaying ? "Pause background music" : "Play background music");
      }

      if (introMuteBtn) {
        introMuteBtn.setAttribute("aria-pressed", String(isPlaying));
        introMuteBtn.setAttribute("aria-label", isPlaying ? "Mute background music" : "Unmute background music");
        introMuteBtn.innerHTML = isPlaying
          ? `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
               <path d="M11 5L6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
               <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
             </svg>`
          : `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" aria-hidden="true">
               <path d="M11 5L6 9H3v6h3l5 4V5Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
               <path d="M16.5 9.5L21 14M21 9.5L16.5 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
             </svg>`;
      }
    }

    function start() {
      if (userMuted) {
        syncUI();
        return;
      }
      audioEl.muted = false;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(syncUI).catch(syncUI);
      } else {
        syncUI();
      }
    }

    function toggle() {
      if (audioEl.paused || audioEl.muted) {
        userMuted = false;
        audioEl.muted = false;
        const playPromise = audioEl.play();
        if (playPromise && typeof playPromise.then === "function") {
          playPromise.then(syncUI).catch(syncUI);
        } else {
          syncUI();
        }
      } else {
        userMuted = true;
        audioEl.pause();
        syncUI();
      }
    }

    function showButton() {
      if (musicBtn) {
        musicBtn.hidden = false;
        syncUI();
      }
    }

    if (musicBtn) {
      musicBtn.addEventListener("click", toggle);
    }

    audioEl.addEventListener("play", syncUI);
    audioEl.addEventListener("pause", syncUI);
    syncUI();

    return { start, toggle, showButton };
  }

  function setupIntroVideo(config, bgAudio) {
    const overlay = document.querySelector("[data-intro-overlay]");
    const video = document.querySelector("[data-intro-video]");
    const cover = document.querySelector("[data-intro-cover]");
    const poster = document.querySelector("[data-intro-poster]");
    const controls = document.querySelector("[data-intro-controls]");
    const skipBtn = document.querySelector("[data-intro-skip]");
    const muteBtn = document.querySelector("[data-intro-mute]");
    const firstPage = document.getElementById("page1");

    const introCfg = config && config.introVideo;
    const prefersReducedMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let entered = false;
    let started = false;

    function enterSite(immediate = false) {
      if (entered) return;
      entered = true;

      document.body.classList.remove("is-intro-active");
      if (firstPage) {
        firstPage.classList.add("is-visible");
      }
      if (bgAudio) {
        bgAudio.showButton();
      }

      if (!overlay) return;
      if (immediate) {
        if (video) video.pause();
        overlay.hidden = true;
        return;
      }

      overlay.classList.add("is-fading");
      setTimeout(() => {
        if (video) video.pause();
        overlay.hidden = true;
      }, 1200);
    }

    if (!overlay || !video || !cover || !introCfg || !introCfg.enabled || !introCfg.src) {
      enterSite(true);
      return;
    }

    if (poster && introCfg.posterSrc) {
      poster.src = encodeURI(introCfg.posterSrc);
    }

    const fadeLead = Number(introCfg.fadeBeforeEndSeconds) || 1.15;
    video.muted = true;
    video.defaultMuted = true;
    video.src = encodeURI(introCfg.src);
    video.load();

    function startOpeningVideo() {
      if (started || entered) return;
      started = true;

      if (prefersReducedMotion) {
        if (bgAudio) bgAudio.start();
        enterSite(true);
        return;
      }

      cover.classList.add("is-hidden");
      if (controls) controls.hidden = false;

      // Keep video audio muted and play the background MP3 track instead
      video.muted = true;
      if (bgAudio) bgAudio.start();

      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => enterSite(true));
      }
    }

    cover.addEventListener("click", startOpeningVideo);
    cover.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        startOpeningVideo();
      }
    });

    video.addEventListener("timeupdate", () => {
      if (entered) return;
      if (Number.isFinite(video.duration) && video.duration > fadeLead) {
        if (video.currentTime >= video.duration - fadeLead) {
          enterSite(false);
        }
      }
    });

    video.addEventListener("ended", () => enterSite(false));
    video.addEventListener("error", () => {
      if (started) enterSite(true);
    });

    if (skipBtn) {
      skipBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        enterSite(false);
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (bgAudio) bgAudio.toggle();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (typeof WEDDING_CONFIG !== "undefined") {
      bindDataFromConfig(WEDDING_CONFIG);
      renderCoupleSlots(WEDDING_CONFIG);
      setupCountdown(WEDDING_CONFIG);
      setupCalendarButton(WEDDING_CONFIG);
      setupShareButton(WEDDING_CONFIG);
      const bgAudio = setupBackgroundAudio(WEDDING_CONFIG);
      setupIntroVideo(WEDDING_CONFIG, bgAudio);
    } else {
      document.body.classList.remove("is-intro-active");
    }
    if (window.WeddingArtwork) {
      window.WeddingArtwork.init();
    }
    document.querySelectorAll(".map-frame").forEach((frame) => {
      frame.addEventListener("click", () => frame.classList.add("is-interactive"));
      frame.addEventListener("mouseleave", () => frame.classList.remove("is-interactive"));
    });

    setupScrollInteractions();
    setupScratchCard();
    initPetals();
  });
})();
