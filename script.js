/* ============================================================
   ANOTHER YEAR, STILL YOU — Interactive Experience Script
   Soft Web Audio Music Box · Envelope Reveal · Fireworks · Micro-interactions
   ============================================================ */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------
     DOM Elements
     ---------------------------------------------------------- */
  const body = document.body;
  const openingScreen = document.getElementById("openingScreen");
  const openingStars = document.getElementById("openingStars");
  const envelopeStage = document.getElementById("envelopeStage");
  const envelopeBurst = document.getElementById("envelopeBurst");
  const waxSeal = document.getElementById("waxSeal");
  const openSurpriseBtn = document.getElementById("openSurpriseBtn");
  const mainExperience = document.getElementById("mainExperience");

  const ambientParticles = document.getElementById("ambientParticles");

  const distanceCard = document.getElementById("distanceCard");
  const sendHeartbeatBtn = document.getElementById("sendHeartbeatBtn");
  const heartbeatLabel = document.getElementById("heartbeatLabel");

  const lovePass = document.getElementById("lovePass");
  const passBurst = document.getElementById("passBurst");
  const claimPassBtn = document.getElementById("claimPassBtn");
  const claimPassLabel = document.getElementById("claimPassLabel");

  const giftBox = document.getElementById("giftBox");
  const openFinalSurpriseBtn = document.getElementById("openFinalSurpriseBtn");
  const secretOverlay = document.getElementById("secretOverlay");
  const closeSecretBtn = document.getElementById("closeSecretBtn");
  const continueToFinaleBtn = document.getElementById("continueToFinaleBtn");

  const finaleSection = document.getElementById("finale");
  const finaleHeartStage = document.getElementById("finaleHeartStage");
  const lastHugBtn = document.getElementById("lastHugBtn");
  const hugMessage = document.getElementById("hugMessage");

  /* ----------------------------------------------------------
     1. Tiny Stars for Opening Screen
     ---------------------------------------------------------- */
  function createOpeningStars() {
    if (!openingStars) return;
    const count = window.innerWidth < 600 ? 22 : 34;
    for (let i = 0; i < count; i++) {
      const star = document.createElement("span");
      star.className = "tiny-star";
      const size = (Math.random() * 2.2 + 1.4).toFixed(1);
      star.style.width = `${size}px`;
      star.style.height = `${size}px`;
      star.style.left = `${(Math.random() * 96 + 2).toFixed(1)}%`;
      star.style.top = `${(Math.random() * 96 + 2).toFixed(1)}%`;
      star.style.setProperty("--dur", `${(Math.random() * 2.8 + 2.2).toFixed(2)}s`);
      star.style.setProperty("--delay", `${(Math.random() * 3).toFixed(2)}s`);
      openingStars.appendChild(star);
    }
  }
  createOpeningStars();

  const giftBurst = document.getElementById("giftBurst");

  /* ----------------------------------------------------------
     2. Soft Bespoke SVG Burst Particles Helper
        modes: "hearts" | "gold-sparkles" | "mixed"
     ---------------------------------------------------------- */
  const SVG_HEART_PATH = "M12 20.6l-1.35-1.22C5.7 14.95 2.4 11.98 2.4 8.32 2.4 5.34 4.74 3 7.72 3c1.68 0 3.29.78 4.28 2.02C12.99 3.78 14.6 3 16.28 3 19.26 3 21.6 5.34 21.6 8.32c0 3.66-3.3 6.63-8.25 11.06L12 20.6z";
  const SVG_STAR_PATH = "M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z";

  function makeHeartSvg(color, outlined = false) {
    return outlined
      ? `<svg viewBox="0 0 24 24"><path d="${SVG_HEART_PATH}" fill="none" stroke="${color}" stroke-width="1.5"/></svg>`
      : `<svg viewBox="0 0 24 24"><path d="${SVG_HEART_PATH}" fill="${color}"/></svg>`;
  }

  function makeStarSvg(color) {
    return `<svg viewBox="0 0 24 24"><path d="${SVG_STAR_PATH}" fill="${color}"/></svg>`;
  }

  function makePetalSvg(color, vein) {
    return `<svg viewBox="0 0 24 30"><path d="M12 2 C19 6, 22 15, 16 23 C14 26, 12 28, 12 28 C12 28, 10 26, 8 23 C2 15, 5 6, 12 2 Z" fill="${color}"/><path d="M12 5 C12.5 11, 12.2 18, 12 25" stroke="${vein}" stroke-width="0.65" fill="none" opacity="0.45"/></svg>`;
  }

  function makeButterflySvg(color, accent) {
    return `<div class="butterfly-wings"><svg viewBox="0 0 36 26"><path d="M18 13 C12 3, 2 2, 3 11 C4 16, 11 16, 18 13 Z" fill="${color}" opacity="0.82"/><path d="M18 13 C24 3, 34 2, 33 11 C32 16, 25 16, 18 13 Z" fill="${color}" opacity="0.82"/><path d="M18 14 C12 15, 6 20, 10 23 C13 25, 17 20, 18 14 Z" fill="${accent}" opacity="0.72"/><path d="M18 14 C24 15, 30 20, 26 23 C23 25, 19 20, 18 14 Z" fill="${accent}" opacity="0.72"/><line x1="18" y1="8" x2="18" y2="19" stroke="#7A3445" stroke-width="0.9" stroke-linecap="round" opacity="0.7"/></svg></div>`;
  }

  function spawnBurst(container, count = 22, spreadX = 160, spreadY = 180, mode = "mixed") {
    if (!container || prefersReducedMotion) return;
    const heartColors = ["#E8B7C4", "#D88BA5", "#C2758E", "#8E4B5D"];
    const goldColors = ["#FFF5E2", "#E6CFA5", "#D4B074", "#C9A46B"];

    for (let i = 0; i < count; i++) {
      const el = document.createElement("span");
      el.className = "burst-particle";

      let isHeart;
      if (mode === "hearts") isHeart = true;
      else if (mode === "gold-sparkles") isHeart = false;
      else isHeart = Math.random() < 0.62;

      const size = isHeart ? (Math.random() * 10 + 10) : (Math.random() * 9 + 7);
      el.style.width = `${size.toFixed(0)}px`;
      el.style.height = `${size.toFixed(0)}px`;

      if (isHeart) {
        const col = heartColors[Math.floor(Math.random() * heartColors.length)];
        el.innerHTML = makeHeartSvg(col, Math.random() < 0.25);
        el.style.filter = "drop-shadow(0 0 6px rgba(216, 139, 165, 0.55))";
      } else {
        const col = goldColors[Math.floor(Math.random() * goldColors.length)];
        el.innerHTML = makeStarSvg(col);
        el.style.filter = "drop-shadow(0 0 7px rgba(230, 207, 165, 0.85))";
      }

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const distX = Math.cos(angle) * (Math.random() * spreadX + 32);
      const distY = Math.sin(angle) * (Math.random() * spreadY * 0.68 + 22) - 65;
      el.style.setProperty("--bx", `${distX.toFixed(1)}px`);
      el.style.setProperty("--by", `${distY.toFixed(1)}px`);
      el.style.setProperty("--brot", `${((Math.random() - 0.5) * 90).toFixed(0)}deg`);
      el.style.setProperty("--bdur", `${(Math.random() * 0.75 + 1.05).toFixed(2)}s`);

      container.appendChild(el);
      setTimeout(() => el.remove(), 1950);
    }
  }

  /* ----------------------------------------------------------
     3. Opening Envelope Interaction
     ---------------------------------------------------------- */
  let hasOpenedEnvelope = false;

  function openEnvelopeSurprise() {
    if (hasOpenedEnvelope) return;
    hasOpenedEnvelope = true;

    openSurpriseBtn.disabled = true;
    envelopeStage.classList.add("is-opening");

    // Burst delicate SVG hearts shortly after envelope flap opens
    setTimeout(() => {
      spawnBurst(envelopeBurst, 26, 175, 200, "hearts");
    }, 380);

    // Smoothly transition into main experience
    setTimeout(() => {
      openingScreen.classList.add("is-leaving");
      mainExperience.classList.add("is-visible");
      mainExperience.setAttribute("aria-hidden", "false");
      body.classList.remove("locked");
      window.scrollTo({ top: 0, behavior: "instant" });

      startAmbientFloatingParticles();
      observeReveals();

      // Remove opening screen from tab flow after transition finishes
      setTimeout(() => {
        openingScreen.style.display = "none";
      }, 1000);
    }, prefersReducedMotion ? 120 : 1950);
  }

  openSurpriseBtn.addEventListener("click", openEnvelopeSurprise);
  waxSeal.addEventListener("click", openEnvelopeSurprise);

  /* ----------------------------------------------------------
     4. Continuous Fixed Romantic Floating Atmosphere
        Hearts · Outlined Hearts · Rose Petals · Sparkles · Stars · Butterflies
        Stays live across EVERY section without resetting on scroll.
     ---------------------------------------------------------- */
  let ambientStarted = false;

  function startAmbientFloatingParticles() {
    if (!ambientParticles || prefersReducedMotion || ambientStarted) return;
    ambientStarted = true;
    ambientParticles.innerHTML = "";

    const isMobile = window.innerWidth < 640;
    const heartPalette = ["#ECC0CC", "#D88BA5", "#C47D92", "#9A5468"];
    const petalPalette = [
      ["#F4CFD8", "#D99AA9"],
      ["#EBBCC9", "#C98598"],
      ["#F6DCE2", "#DAA6B4"],
    ];

    const rand = (min, max) => min + Math.random() * (max - min);
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

    // 1. Floating SVG hearts (small & medium, filled & outlined, subtle glow)
    const heartCount = isMobile ? 12 : 18;
    for (let i = 0; i < heartCount; i++) {
      const el = document.createElement("span");
      const size = i % 3 === 0 ? rand(17, 23) : rand(10, 15);
      const outlined = i % 4 === 1;
      const glowing = i % 3 === 0;
      const color = pick(heartPalette);
      const dur = size > 16 ? rand(19, 27) : rand(14, 21);

      el.className = `ambient-item float-heart${glowing ? " is-glow" : ""}`;
      el.innerHTML = makeHeartSvg(color, outlined);
      el.style.width = `${size.toFixed(0)}px`;
      el.style.height = `${size.toFixed(0)}px`;
      el.style.left = `${rand(3, 94).toFixed(1)}%`;
      el.style.setProperty("--op", rand(0.32, glowing ? 0.56 : 0.44).toFixed(2));
      el.style.setProperty("--sway", `${rand(18, 44).toFixed(0)}px`);
      el.style.setProperty("--r0", `${rand(-16, -4).toFixed(0)}deg`);
      el.style.setProperty("--r1", `${rand(5, 18).toFixed(0)}deg`);
      el.style.setProperty("--dur", `${dur.toFixed(1)}s`);
      el.style.setProperty("--delay", `-${rand(0, dur).toFixed(1)}s`);
      ambientParticles.appendChild(el);
    }

    // Extra softly glowing hearts reserved exclusively for the emotional finale
    const finaleExtraCount = isMobile ? 6 : 10;
    for (let i = 0; i < finaleExtraCount; i++) {
      const el = document.createElement("span");
      const size = rand(14, 24);
      const color = pick(["#F3C2D0", "#E6A3B8", "#E6CFA5"]);
      const dur = rand(13, 21);

      el.className = "ambient-item float-heart is-glow is-finale-extra";
      el.innerHTML = makeHeartSvg(color, i % 3 === 2);
      el.style.width = `${size.toFixed(0)}px`;
      el.style.height = `${size.toFixed(0)}px`;
      el.style.left = `${rand(5, 93).toFixed(1)}%`;
      el.style.setProperty("--op", rand(0.46, 0.76).toFixed(2));
      el.style.setProperty("--sway", `${rand(20, 42).toFixed(0)}px`);
      el.style.setProperty("--r0", `${rand(-14, -3).toFixed(0)}deg`);
      el.style.setProperty("--r1", `${rand(4, 16).toFixed(0)}deg`);
      el.style.setProperty("--dur", `${dur.toFixed(1)}s`);
      el.style.setProperty("--delay", `-${rand(0, dur).toFixed(1)}s`);
      ambientParticles.appendChild(el);
    }

    // 2. Drifting blush & pale rose petals (slow downward fall + flutter)
    const petalCount = isMobile ? 8 : 14;
    for (let i = 0; i < petalCount; i++) {
      const el = document.createElement("span");
      const [col, vein] = pick(petalPalette);
      const w = rand(11, 19);
      const dur = rand(16, 25);

      el.className = "ambient-item float-petal";
      el.innerHTML = makePetalSvg(col, vein);
      el.style.width = `${w.toFixed(0)}px`;
      el.style.height = `${(w * 1.25).toFixed(0)}px`;
      el.style.left = `${rand(2, 96).toFixed(1)}%`;
      el.style.setProperty("--op", rand(0.32, 0.56).toFixed(2));
      el.style.setProperty("--sway", `${rand(24, 54).toFixed(0)}px`);
      el.style.setProperty("--r0", `${rand(0, 360).toFixed(0)}deg`);
      el.style.setProperty("--dur", `${dur.toFixed(1)}s`);
      el.style.setProperty("--delay", `-${rand(0, dur).toFixed(1)}s`);
      ambientParticles.appendChild(el);
    }

    // 3. Tiny glowing sparkles (champagne-gold dots, white dots & soft pink stars)
    const sparkleCount = isMobile ? 14 : 24;
    for (let i = 0; i < sparkleCount; i++) {
      const el = document.createElement("span");
      const kind = i % 3; // 0: gold dot, 1: white dot, 2: soft pink/gold star
      const dur = rand(3.2, 6.2);

      if (kind === 2) {
        const size = rand(8, 13);
        const col = i % 2 === 0 ? "#F2BDD0" : "#E6CFA5";
        el.className = "ambient-item float-sparkle is-pink-star";
        el.innerHTML = makeStarSvg(col);
        el.style.width = `${size.toFixed(0)}px`;
        el.style.height = `${size.toFixed(0)}px`;
      } else {
        const size = rand(4.5, 8);
        el.className = `ambient-item float-sparkle ${kind === 0 ? "is-gold" : "is-white"}`;
        el.innerHTML = `<span class="sparkle-dot"></span>`;
        el.style.width = `${size.toFixed(1)}px`;
        el.style.height = `${size.toFixed(1)}px`;
      }

      el.style.left = `${rand(3, 96).toFixed(1)}%`;
      el.style.top = `${rand(4, 94).toFixed(1)}%`;
      el.style.setProperty("--op", rand(0.5, 0.88).toFixed(2));
      el.style.setProperty("--drift-x", `${rand(-10, 10).toFixed(0)}px`);
      el.style.setProperty("--drift-y", `${rand(-16, -4).toFixed(0)}px`);
      el.style.setProperty("--dur", `${dur.toFixed(1)}s`);
      el.style.setProperty("--delay", `-${rand(0, dur).toFixed(1)}s`);
      ambientParticles.appendChild(el);
    }

    // 4. Occasional miniature butterflies (sparingly for luxury elegance)
    const butterflyCount = isMobile ? 2 : 3;
    for (let i = 0; i < butterflyCount; i++) {
      const el = document.createElement("span");
      const w = rand(20, 26);
      const dur = rand(23, 33);
      el.className = "ambient-item float-butterfly";
      el.innerHTML = makeButterflySvg("#EAC2CF", "#E6CFA5");
      el.style.width = `${w.toFixed(0)}px`;
      el.style.height = `${(w * 0.72).toFixed(0)}px`;
      el.style.top = `${rand(18, 74).toFixed(0)}%`;
      el.style.setProperty("--op", rand(0.38, 0.54).toFixed(2));
      el.style.setProperty("--dur", `${dur.toFixed(1)}s`);
      el.style.setProperty("--delay", `-${rand(0, dur).toFixed(1)}s`);
      ambientParticles.appendChild(el);
    }
  }

  // Start the continuous floating layer right away so it is alive on every section
  startAmbientFloatingParticles();

  /* ----------------------------------------------------------
     5. Gentle Twinkling Stars Canvases (Welcome & Finale)
     ---------------------------------------------------------- */
  function initStarCanvas(canvasId, options) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let stars = [];

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.floor((width * height) / options.density);
      stars = Array.from({ length: Math.min(Math.max(count, options.min), options.max) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * options.maxRadius + 0.6,
        alpha: Math.random() * 0.6 + 0.2,
        speed: Math.random() * 0.015 + 0.005,
        phase: Math.random() * Math.PI * 2,
        color: options.colors[Math.floor(Math.random() * options.colors.length)],
      }));
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);
      for (const s of stars) {
        const twinkle = prefersReducedMotion
          ? s.alpha
          : s.alpha * (0.45 + 0.55 * Math.sin(time * s.speed * 0.08 + s.phase));
        ctx.save();
        ctx.globalAlpha = twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();

        if (s.r > 1.65) {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 0.6;
          ctx.beginPath();
          ctx.moveTo(s.x - s.r * 2.4, s.y);
          ctx.lineTo(s.x + s.r * 2.4, s.y);
          ctx.moveTo(s.x, s.y - s.r * 2.4);
          ctx.lineTo(s.x, s.y + s.r * 2.4);
          ctx.stroke();
        }
        ctx.restore();
      }
      if (!prefersReducedMotion) {
        requestAnimationFrame(draw);
      }
    }

    resize();
    if (prefersReducedMotion) {
      draw(0);
    } else {
      requestAnimationFrame(draw);
    }
    window.addEventListener("resize", resize, { passive: true });
  }

  initStarCanvas("welcomeStarsCanvas", {
    density: 18000,
    min: 22,
    max: 60,
    maxRadius: 1.5,
    colors: ["#C9A46B", "#D8B987", "#C69097"],
  });

  initStarCanvas("finaleStarsCanvas", {
    density: 8500,
    min: 45,
    max: 140,
    maxRadius: 1.9,
    colors: ["#FFF8EC", "#F2E4C9", "#E6CFA5", "#E8BAC0"],
  });

  /* ----------------------------------------------------------
     6. Scroll Reveal Observer — Progressive, Staggered & Fast-Scroll Safe
     ---------------------------------------------------------- */
  const REVEAL_SELECTOR = ".reveal, .reveal-heading, .reveal-text, .reveal-btn, .reveal-card, .reveal-special";
  let revealInitialized = false;
  let revealObserver = null;

  function revealElement(el, instant = false) {
    if (el.classList.contains("in-view")) return;
    if (instant) el.classList.add("reveal-instant");
    el.classList.add("in-view");
    if (revealObserver) revealObserver.unobserve(el);
  }

  function flushPassedReveals() {
    if (body.classList.contains("locked")) return;
    const vh = window.innerHeight || document.documentElement.clientHeight;
    document.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      if (el.classList.contains("in-view")) return;
      const rect = el.getBoundingClientRect();
      // If user scrolled quickly past this element, show it promptly with no wait
      if (rect.bottom < 0) {
        revealElement(el, true);
      } else if (rect.top < vh * 0.94) {
        revealElement(el, false);
      }
    });
  }

  function observeReveals() {
    if (revealInitialized) return;
    revealInitialized = true;

    const items = Array.from(document.querySelectorAll(REVEAL_SELECTOR));
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }

    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const rect = entry.boundingClientRect;
            // Already near/above top means fast scroll — reveal smoothly without lag
            revealElement(entry.target, rect.bottom < 40);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );

    items.forEach((el) => revealObserver.observe(el));

    // Coordinate fast-scroll catch-up smoothly via passive scroll listener
    let catchUpRaf = null;
    window.addEventListener(
      "scroll",
      () => {
        if (catchUpRaf) return;
        catchUpRaf = requestAnimationFrame(() => {
          flushPassedReveals();
          catchUpRaf = null;
        });
      },
      { passive: true }
    );

    // Trigger elements already visible inside the opening Welcome viewport
    requestAnimationFrame(() => flushPassedReveals());
  }

  // Adapt music toggle tint when scrolling into the deep night-sky finale
  if ("IntersectionObserver" in window && finaleSection) {
    const finaleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (heartTimeline) {
            heartTimeline.classList.toggle("is-dark", entry.isIntersecting);
          }
          if (ambientParticles) {
            ambientParticles.classList.toggle("is-finale", entry.isIntersecting);
          }
        });
      },
      { threshold: 0.2 }
    );
    finaleObserver.observe(finaleSection);
  }

  /* ----------------------------------------------------------
     7. Distance Heartbeat Micro-Interaction
     ---------------------------------------------------------- */
  if (sendHeartbeatBtn) {
    sendHeartbeatBtn.addEventListener("click", () => {
      distanceCard.classList.add("is-pulsing");
      heartbeatLabel.textContent = "Heartbeat received ♡";
      if (navigator.vibrate) {
        try { navigator.vibrate([25, 60, 25]); } catch (_) {}
      }
      setTimeout(() => {
        distanceCard.classList.remove("is-pulsing");
        heartbeatLabel.textContent = "Send another heartbeat";
      }, 2200);
    });
  }

  /* ----------------------------------------------------------
     8. Love Pass Interactive Stamp & Subtle 3D Tilt
     ---------------------------------------------------------- */
  let passClaimed = false;

  if (claimPassBtn && lovePass) {
    claimPassBtn.addEventListener("click", () => {
      if (!passClaimed) {
        passClaimed = true;
        lovePass.classList.add("is-claimed");
        claimPassBtn.classList.add("is-claimed");
        claimPassLabel.textContent = "Love Pass Claimed ✓";
        if (navigator.vibrate) {
          try { navigator.vibrate([40, 30, 60]); } catch (_) {}
        }
      }
      spawnBurst(passBurst, 26, 210, 165, "gold-sparkles");
    });

    // Subtle luxury tilt on pointer devices
    if (!prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {
      lovePass.addEventListener("mousemove", (e) => {
        const rect = lovePass.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        lovePass.style.transform = `perspective(1000px) rotateY(${(x * 5).toFixed(2)}deg) rotateX(${(-y * 4).toFixed(2)}deg)`;
      });
      lovePass.addEventListener("mouseleave", () => {
        lovePass.style.transform = "";
      });
    }
  }

  /* ----------------------------------------------------------
     9. Secret Surprise Gift Box + Fireworks Canvas Overlay
     ---------------------------------------------------------- */
  const fwCanvas = document.getElementById("fireworksCanvas");
  const fwCtx = fwCanvas ? fwCanvas.getContext("2d") : null;
  let fwRunning = false;
  let fwParticles = [];
  let fwRockets = [];
  let fwHearts = [];
  let fwAnimId = null;
  let fwSpawnTimer = null;

  function resizeFireworks() {
    if (!fwCanvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fwCanvas.width = window.innerWidth * dpr;
    fwCanvas.height = window.innerHeight * dpr;
    fwCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function launchFirework() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const colors = ["#F2E4C9", "#E6CFA5", "#E8BAC0", "#C9A46B", "#FFF5E8"];
    fwRockets.push({
      x: w * (0.14 + Math.random() * 0.72),
      y: h + 10,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -(Math.random() * 4 + 6.5),
      targetY: h * (0.12 + Math.random() * 0.34),
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  }

  function explodeFirework(x, y, baseColor) {
    const count = window.innerWidth < 600 ? 28 : 44;
    const colors = [baseColor, "#FFF7EA", "#F2E4C9", "#E5B7BE"];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.16;
      const speed = Math.random() * 3 + 0.9;
      fwParticles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        decay: Math.random() * 0.012 + 0.008,
        r: Math.random() * 1.9 + 0.8,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }
  }

  function spawnOverlayHeart() {
    fwHearts.push({
      x: Math.random() * window.innerWidth,
      y: window.innerHeight + 20,
      vy: -(Math.random() * 0.9 + 0.55),
      vx: (Math.random() - 0.5) * 0.4,
      size: Math.random() * 8 + 7,
      alpha: Math.random() * 0.38 + 0.2,
    });
  }

  function drawHeartShape(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size * 0.3);
    ctx.bezierCurveTo(x, y, x - size, y, x - size, y + size * 0.45);
    ctx.bezierCurveTo(x - size, y + size * 0.95, x, y + size * 1.25, x, y + size * 1.45);
    ctx.bezierCurveTo(x, y + size * 1.25, x + size, y + size * 0.95, x + size, y + size * 0.45);
    ctx.bezierCurveTo(x + size, y, x, y, x, y + size * 0.3);
    ctx.closePath();
    ctx.fill();
  }

  function tickFireworks() {
    if (!fwRunning || !fwCtx) return;
    const w = window.innerWidth;
    const h = window.innerHeight;
    fwCtx.clearRect(0, 0, w, h);

    // Floating subtle hearts
    for (let i = fwHearts.length - 1; i >= 0; i--) {
      const ht = fwHearts[i];
      ht.x += ht.vx;
      ht.y += ht.vy;
      fwCtx.save();
      fwCtx.globalAlpha = ht.alpha;
      fwCtx.fillStyle = "#E8B7BD";
      drawHeartShape(fwCtx, ht.x, ht.y, ht.size * 0.55);
      fwCtx.restore();
      if (ht.y < -30) fwHearts.splice(i, 1);
    }

    // Rockets
    for (let i = fwRockets.length - 1; i >= 0; i--) {
      const r = fwRockets[i];
      r.x += r.vx;
      r.y += r.vy;
      r.vy += 0.06;
      fwCtx.save();
      fwCtx.fillStyle = r.color;
      fwCtx.beginPath();
      fwCtx.arc(r.x, r.y, 2, 0, Math.PI * 2);
      fwCtx.fill();
      fwCtx.restore();
      if (r.y <= r.targetY || r.vy >= 0) {
        explodeFirework(r.x, r.y, r.color);
        fwRockets.splice(i, 1);
      }
    }

    // Delicate champagne spark particles
    for (let i = fwParticles.length - 1; i >= 0; i--) {
      const p = fwParticles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vx *= 0.985;
      p.vy = p.vy * 0.985 + 0.032;
      p.alpha -= p.decay;
      if (p.alpha <= 0) {
        fwParticles.splice(i, 1);
        continue;
      }
      fwCtx.save();
      fwCtx.globalAlpha = p.alpha;
      fwCtx.fillStyle = p.color;
      fwCtx.beginPath();
      fwCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      fwCtx.fill();
      fwCtx.restore();
    }

    fwAnimId = requestAnimationFrame(tickFireworks);
  }

  function startFireworks() {
    if (prefersReducedMotion || fwRunning) return;
    fwRunning = true;
    resizeFireworks();
    window.addEventListener("resize", resizeFireworks, { passive: true });
    launchFirework();
    setTimeout(launchFirework, 450);
    setTimeout(launchFirework, 950);
    for (let i = 0; i < 6; i++) spawnOverlayHeart();

    fwSpawnTimer = setInterval(() => {
      if (Math.random() < 0.72) launchFirework();
      if (fwHearts.length < 18) spawnOverlayHeart();
    }, 1500);

    tickFireworks();
  }

  function stopFireworks() {
    fwRunning = false;
    clearInterval(fwSpawnTimer);
    cancelAnimationFrame(fwAnimId);
    window.removeEventListener("resize", resizeFireworks);
    fwParticles = [];
    fwRockets = [];
    fwHearts = [];
    if (fwCtx) fwCtx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  let secretRevealTimers = [];

  function resetSecretReveals() {
    secretRevealTimers.forEach((t) => clearTimeout(t));
    secretRevealTimers = [];
    document.querySelectorAll("#secretOverlay .secret-reveal").forEach((el) => {
      el.classList.remove("in-view");
    });
  }

  function playSecretReveals() {
    const items = Array.from(document.querySelectorAll("#secretOverlay .secret-reveal"));
    if (prefersReducedMotion) {
      items.forEach((el) => el.classList.add("in-view"));
      return;
    }
    items.forEach((el, idx) => {
      const delay = 180 + idx * 210;
      const t = setTimeout(() => {
        el.classList.add("in-view");
      }, delay);
      secretRevealTimers.push(t);
    });
  }

  function openSecretOverlay() {
    giftBox.classList.add("is-opening");
    spawnBurst(giftBurst, 26, 160, 170, "hearts");
    resetSecretReveals();
    setTimeout(() => {
      secretOverlay.hidden = false;
      requestAnimationFrame(() => {
        secretOverlay.classList.add("is-open");
        playSecretReveals();
      });
      body.style.overflow = "hidden";
      startFireworks();
    }, prefersReducedMotion ? 50 : 480);
  }

  function closeSecretOverlay(scrollToFinale = false) {
    secretOverlay.classList.remove("is-open");
    body.style.overflow = "";
    setTimeout(() => {
      secretOverlay.hidden = true;
      stopFireworks();
      resetSecretReveals();
      giftBox.classList.remove("is-opening");
      if (scrollToFinale && finaleSection) {
        finaleSection.scrollIntoView({ behavior: "smooth" });
      }
    }, 520);
  }

  giftBox.addEventListener("click", openSecretOverlay);
  openFinalSurpriseBtn.addEventListener("click", openSecretOverlay);
  closeSecretBtn.addEventListener("click", () => closeSecretOverlay(false));
  continueToFinaleBtn.addEventListener("click", () => closeSecretOverlay(true));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !secretOverlay.hidden) {
      closeSecretOverlay(false);
    }
  });

  /* ----------------------------------------------------------
     10. Final Section — "One last hug? ♡"
     ---------------------------------------------------------- */
  if (lastHugBtn) {
    lastHugBtn.addEventListener("click", () => {
      finaleHeartStage.classList.add("is-hugging");
      hugMessage.classList.add("is-visible");
      lastHugBtn.querySelector("span").textContent = "Sending another hug";
      if (navigator.vibrate) {
        try { navigator.vibrate([60, 40, 120]); } catch (_) {}
      }
      spawnBurst(finaleHeartStage, 26, 155, 145, "mixed");
    });
  }

  /* ----------------------------------------------------------
     11. Parallel Memory Videos — Autoplay on Scroll, Synced & 1-Min Trim
     ---------------------------------------------------------- */
  const memorySection = document.getElementById("memory");
  const memoryVideos = Array.from(document.querySelectorAll(".memory-video"));
  const videoCovers = Array.from(document.querySelectorAll(".video-cover"));
  const playBothBtn = document.getElementById("playBothBtn");
  const playBothLabel = document.getElementById("playBothLabel");
  let isSyncingVideos = false;
  let userPausedVideos = false;

  function getCoverForVideo(video) {
    return document.querySelector(`.video-cover[data-video-target="${video.id}"]`);
  }

  function hideCover(video) {
    const cover = getCoverForVideo(video);
    if (cover) cover.classList.add("is-hidden");
  }

  function showCover(video) {
    const cover = getCoverForVideo(video);
    if (cover) cover.classList.remove("is-hidden");
  }

  function updatePlayBothButton() {
    if (!playBothLabel) return;
    const anyPlaying = memoryVideos.some((v) => !v.paused && !v.ended);
    playBothLabel.textContent = anyPlaying ? "Pause both" : "Play both together";
  }

  function playAllVideos(resetIfEnded = true, forceMuted = false) {
    if (isSyncingVideos) return;
    isSyncingVideos = true;
    userPausedVideos = false;

    memoryVideos.forEach((v) => {
      const maxSeconds = Number(v.dataset.maxSeconds) || 60;
      if (forceMuted) v.muted = true;
      if (resetIfEnded && (v.ended || v.currentTime >= maxSeconds - 0.15)) {
        v.currentTime = 0;
      }
      hideCover(v);

      const p = v.play();
      if (p && typeof p.catch === "function") {
        p.catch(() => {
          v.muted = true;
          v.play().catch(() => {
            showCover(v);
          });
        });
      }
    });

    isSyncingVideos = false;
    updatePlayBothButton();
  }

  function pauseAllVideos(byUser = false) {
    if (isSyncingVideos) return;
    isSyncingVideos = true;
    if (byUser) userPausedVideos = true;
    memoryVideos.forEach((v) => {
      if (!v.paused) v.pause();
    });
    isSyncingVideos = false;
    updatePlayBothButton();
  }

  if (playBothBtn) {
    playBothBtn.addEventListener("click", () => {
      const anyPlaying = memoryVideos.some((v) => !v.paused && !v.ended);
      if (anyPlaying) {
        pauseAllVideos(true);
      } else {
        playAllVideos(true, false);
      }
    });
  }

  videoCovers.forEach((cover) => {
    cover.addEventListener("click", () => {
      playAllVideos(true, false);
    });
  });

  memoryVideos.forEach((video) => {
    const maxSeconds = Number(video.dataset.maxSeconds) || 60;

    video.addEventListener("play", () => {
      hideCover(video);
      if (!isSyncingVideos) {
        isSyncingVideos = true;
        userPausedVideos = false;
        memoryVideos.forEach((other) => {
          if (other !== video && other.paused) {
            const otherMax = Number(other.dataset.maxSeconds) || 60;
            if (other.ended || other.currentTime >= otherMax - 0.15) {
              other.currentTime = 0;
            }
            hideCover(other);
            const p = other.play();
            if (p && typeof p.catch === "function") {
              p.catch(() => {
                other.muted = true;
                other.play().catch(() => showCover(other));
              });
            }
          }
        });
        isSyncingVideos = false;
      }
      updatePlayBothButton();
    });

    video.addEventListener("pause", () => {
      updatePlayBothButton();
    });

    // Enforce the 1-minute (60s) trim on playback and scrubbing
    video.addEventListener("timeupdate", () => {
      if (video.currentTime >= maxSeconds) {
        video.pause();
        video.currentTime = 0;
        showCover(video);
        updatePlayBothButton();
      }
    });

    video.addEventListener("seeking", () => {
      if (video.currentTime > maxSeconds) {
        video.currentTime = maxSeconds;
      }
    });

    video.addEventListener("ended", () => {
      showCover(video);
      updatePlayBothButton();
    });
  });

  // Automatically start both videos together when scrolled into view
  if (memorySection && memoryVideos.length > 0 && "IntersectionObserver" in window) {
    const videoScrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (body.classList.contains("locked")) return;
          if (entry.isIntersecting) {
            if (!userPausedVideos) {
              playAllVideos(false, false);
            }
          } else {
            pauseAllVideos(false);
          }
        });
      },
      { threshold: 0.35 }
    );
    videoScrollObserver.observe(memorySection);
  }

  /* ----------------------------------------------------------
     13. Left-Side Scroll-Responsive Heart Progress Timeline
         Smooth rAF interpolation · Exact milestone alignment
     ---------------------------------------------------------- */
  const heartTimeline = document.getElementById("heartTimeline");
  const timelineTrack = document.getElementById("timelineTrack");
  const timelineProgress = document.getElementById("timelineProgress");
  const timelineHeart = document.getElementById("timelineHeart");
  const timelineMilestones = Array.from(document.querySelectorAll(".timeline-milestone"));

  let targetProgress = 0;
  let currentProgress = 0;
  let trackHeight = 0;
  let maxScroll = 1;
  let timelineRafId = null;
  let milestonePositions = [];

  function measureTimeline() {
    if (!heartTimeline || !timelineTrack) return;
    trackHeight = timelineTrack.getBoundingClientRect().height || 1;
    maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);

    milestonePositions = timelineMilestones.map((el) => {
      const sectionId = el.getAttribute("data-section");
      const section = document.getElementById(sectionId);
      if (!section) return 0;

      // Anchor first milestone cleanly at top and final milestone at bottom
      if (sectionId === "welcome") return 0;
      if (sectionId === "finale") return 1;

      const top = section.offsetTop;
      const ratio = Math.min(Math.max((top - window.innerHeight * 0.25) / maxScroll, 0), 1);
      el.style.top = `${(ratio * 100).toFixed(2)}%`;
      return ratio;
    });

    // Apply anchored positions for first & last markers
    timelineMilestones.forEach((el, idx) => {
      const id = el.getAttribute("data-section");
      if (id === "welcome") el.style.top = "0%";
      if (id === "finale") el.style.top = "100%";
      if (milestonePositions[idx] === undefined) milestonePositions[idx] = 0;
    });
  }

  function renderTimeline(progress) {
    if (!timelineProgress || !timelineHeart) return;
    const clamped = Math.min(Math.max(progress, 0), 1);
    const yPx = clamped * trackHeight;

    timelineProgress.style.transform = `scaleY(${clamped.toFixed(5)})`;
    timelineHeart.style.transform = `translate3d(-50%, calc(${yPx.toFixed(2)}px - 50%), 0)`;

    timelineMilestones.forEach((el, idx) => {
      const targetPos = milestonePositions[idx] ?? 0;
      el.classList.toggle("is-active", clamped >= targetPos - 0.015);
    });
  }

  function tickTimeline() {
    const diff = targetProgress - currentProgress;
    if (prefersReducedMotion || Math.abs(diff) < 0.0005) {
      currentProgress = targetProgress;
      renderTimeline(currentProgress);
      timelineRafId = null;
      return;
    }

    currentProgress += diff * 0.14;
    renderTimeline(currentProgress);
    timelineRafId = requestAnimationFrame(tickTimeline);
  }

  function updateTimelineTarget() {
    if (!heartTimeline) return;
    const unlocked = !body.classList.contains("locked");
    heartTimeline.classList.toggle("is-visible", unlocked);
    if (!unlocked) return;

    maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
    targetProgress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);

    if (!timelineRafId) {
      timelineRafId = requestAnimationFrame(tickTimeline);
    }
  }

  if (heartTimeline && timelineTrack) {
    // Re-measure cleanly whenever envelope opens, page resizes, or content expands
    const bodyObserver = new MutationObserver(() => {
      if (!body.classList.contains("locked")) {
        setTimeout(() => {
          measureTimeline();
          updateTimelineTarget();
        }, 80);
      }
    });
    bodyObserver.observe(body, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("scroll", updateTimelineTarget, { passive: true });
    window.addEventListener(
      "resize",
      () => {
        measureTimeline();
        updateTimelineTarget();
      },
      { passive: true }
    );
    window.addEventListener("load", () => {
      measureTimeline();
      updateTimelineTarget();
    });

    // Re-measure once video metadata loads so milestones stay exact
    memoryVideos.forEach((v) => {
      v.addEventListener("loadedmetadata", () => {
        measureTimeline();
        updateTimelineTarget();
      });
    });

    // Initial pass (in case page starts unlocked)
    measureTimeline();
    updateTimelineTarget();
  }
})();
