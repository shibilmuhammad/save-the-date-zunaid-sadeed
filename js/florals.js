/**
 * Reusable Editorial SVG Artwork
 * ------------------------------
 * Generates the Mughal scalloped arch, filigree crest, diamond divider,
 * and layered burgundy/cream botanical framing matching the reference designs.
 */
(function () {
  const SVG_NS = "http://www.w3.org/2000/svg";

  function buildArchMarkup(idx) {
    const gradId = `goldBorderGrad-${idx}`;
    return `
      <svg class="arch-svg" viewBox="0 0 400 720" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#c9a563" />
            <stop offset="50%" stop-color="#b58d47" />
            <stop offset="100%" stop-color="#d2b174" />
          </linearGradient>
        </defs>

        <!-- Outer Mughal scalloped/ogee arch -->
        <path
          d="M 200 18
             C 188 38, 160 44, 146 60
             C 138 69, 136 80, 126 88
             C 108 102, 72 108, 52 134
             C 38 152, 34 176, 34 204
             L 34 696
             Q 34 702, 40 702
             L 360 702
             Q 366 702, 366 696
             L 366 204
             C 366 176, 362 152, 348 134
             C 328 108, 292 102, 274 88
             C 264 80, 262 69, 254 60
             C 240 44, 212 38, 200 18 Z"
          fill="none"
          stroke="url(#${gradId})"
          stroke-width="1.25"
          vector-effect="non-scaling-stroke"
        />

        <!-- Inner parallel hairline arch -->
        <path
          d="M 200 26
             C 189 44, 163 50, 150 65
             C 143 73, 141 83, 131 91
             C 113 105, 78 112, 59 137
             C 45 155, 41 178, 41 205
             L 41 689
             Q 41 695, 47 695
             L 353 695
             Q 359 695, 359 689
             L 359 205
             C 359 178, 355 155, 341 137
             C 322 112, 287 105, 269 91
             C 259 83, 257 73, 250 65
             C 237 50, 211 44, 200 26 Z"
          fill="none"
          stroke="#c59f5b"
          stroke-opacity="0.72"
          stroke-width="0.8"
          vector-effect="non-scaling-stroke"
        />
      </svg>
    `;
  }

  function buildCrestMarkup(idx) {
    const gradId = `crestGold-${idx}`;
    return `
      <svg class="crest-svg" viewBox="0 0 120 38" width="94" height="30" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="${gradId}" x1="0" y1="0" x2="120" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#c49d56" />
            <stop offset="50%" stop-color="#dfb973" />
            <stop offset="100%" stop-color="#b48b44" />
          </linearGradient>
        </defs>
        <!-- Central finial lotus -->
        <path d="M60 4C63 10 66 15 60 22C54 15 57 10 60 4Z" fill="url(#${gradId})" />
        <circle cx="60" cy="2" r="1.4" fill="#c9a25c" />
        <!-- Inner petals -->
        <path d="M60 21C53 16 49 12 45 14C42 16 45 22 54 24" stroke="url(#${gradId})" stroke-width="1.35" stroke-linecap="round" />
        <path d="M60 21C67 16 71 12 75 14C78 16 75 22 66 24" stroke="url(#${gradId})" stroke-width="1.35" stroke-linecap="round" />
        <!-- Outer filigree scrolls -->
        <path d="M55 25C46 25 40 19 33 20C27 21 25 26 29 29C32 31 36 29 35 26" stroke="url(#${gradId})" stroke-width="1.2" stroke-linecap="round" />
        <path d="M65 25C74 25 80 19 87 20C93 21 95 26 91 29C88 31 84 29 85 26" stroke="url(#${gradId})" stroke-width="1.2" stroke-linecap="round" />
        <!-- Delicate outer leaves -->
        <path d="M27 28C21 28 16 26 12 29" stroke="url(#${gradId})" stroke-width="1" stroke-linecap="round" />
        <path d="M93 28C99 28 104 26 108 29" stroke="url(#${gradId})" stroke-width="1" stroke-linecap="round" />
        <circle cx="49" cy="9" r="1.1" fill="#c9a25c" />
        <circle cx="71" cy="9" r="1.1" fill="#c9a25c" />
        <circle cx="20" cy="24" r="1" fill="#c9a25c" />
        <circle cx="100" cy="24" r="1" fill="#c9a25c" />
        <!-- Base hairline -->
        <line x1="6" y1="33" x2="114" y2="33" stroke="#c59f5b" stroke-width="0.85" stroke-opacity="0.7" />
        <circle cx="60" cy="33" r="1.6" fill="#c59f5b" />
      </svg>
    `;
  }

  function buildDiamondsMarkup() {
    return `
      <svg class="diamonds-svg" viewBox="0 0 180 18" width="150" height="15" fill="none" aria-hidden="true">
        <line x1="8" y1="9" x2="64" y2="9" stroke="#c59f5b" stroke-width="0.8" stroke-opacity="0.65" />
        <line x1="116" y1="9" x2="172" y2="9" stroke="#c59f5b" stroke-width="0.8" stroke-opacity="0.65" />
        <circle cx="68" cy="9" r="1.5" fill="#8b2630" fill-opacity="0.75" />
        <path d="M77 9L80 5.8L83 9L80 12.2Z" fill="#c59f5b" />
        <path d="M90 3.5L95 9L90 14.5L85 9Z" fill="#7d1620" />
        <path d="M97 9L100 5.8L103 9L100 12.2Z" fill="#c59f5b" />
        <circle cx="112" cy="9" r="1.5" fill="#8b2630" fill-opacity="0.75" />
      </svg>
    `;
  }

  // Deterministic pseudo-random helper so florals render identically across pages
  function mulberry32(seed) {
    let a = seed;
    return function () {
      let t = (a += 0x6d2b79f5);
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeBlossom(cx, cy, radius, petals, palette, angleOffset) {
    const [outerColor, midColor, innerColor, centerColor] = palette;
    let out = `<g transform="translate(${cx.toFixed(1)}, ${cy.toFixed(1)}) rotate(${angleOffset.toFixed(1)})">`;

    // Outer petal ring
    for (let i = 0; i < petals; i++) {
      const a = (360 / petals) * i;
      const rx = radius * 0.44;
      const ry = radius * 0.78;
      out += `<ellipse cx="0" cy="${(-radius * 0.45).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${a.toFixed(1)})" fill="${outerColor}" />`;
    }

    // Inner shifted petal ring
    for (let i = 0; i < petals; i++) {
      const a = (360 / petals) * i + 180 / petals;
      const rx = radius * 0.34;
      const ry = radius * 0.56;
      out += `<ellipse cx="0" cy="${(-radius * 0.3).toFixed(1)}" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${a.toFixed(1)})" fill="${midColor}" />`;
    }

    // Center rose bud swirl & golden stamen dots
    out += `<circle cx="0" cy="0" r="${(radius * 0.28).toFixed(1)}" fill="${innerColor}" />`;
    out += `<circle cx="0" cy="0" r="${(radius * 0.13).toFixed(1)}" fill="${centerColor}" />`;
    out += `</g>`;
    return out;
  }

  function makeLeaf(x, y, len, width, rot, fill, opacity = 0.92) {
    return `<path d="M 0 0 C ${(-width).toFixed(1)} ${(-len * 0.35).toFixed(1)}, ${(-width * 0.7).toFixed(1)} ${(-len * 0.8).toFixed(1)}, 0 ${(-len).toFixed(1)} C ${(width * 0.7).toFixed(1)} ${(-len * 0.8).toFixed(1)}, ${width.toFixed(1)} ${(-len * 0.35).toFixed(1)}, 0 0 Z" transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(1)})" fill="${fill}" fill-opacity="${opacity}" />`;
  }

  function makeTinyStarFlower(cx, cy, r, fill) {
    let d = "";
    for (let i = 0; i < 5; i++) {
      const a = i * 72;
      d += `<ellipse cx="0" cy="${(-r * 0.52).toFixed(1)}" rx="${(r * 0.28).toFixed(1)}" ry="${(r * 0.52).toFixed(1)}" transform="rotate(${a})" fill="${fill}" />`;
    }
    return `<g transform="translate(${cx.toFixed(1)}, ${cy.toFixed(1)})">${d}<circle cx="0" cy="0" r="${(r * 0.22).toFixed(1)}" fill="#d8b26e" /></g>`;
  }

  function makePalmFrond(x, y, scale, rot, shadowId) {
    // Cream/champagne dried palm fan matching the top-left corner of the screenshots
    let blades = "";
    const count = 13;
    for (let i = 0; i < count; i++) {
      const t = i / (count - 1) - 0.5;
      const angle = t * 95;
      const len = (58 - Math.abs(t) * 26) * scale;
      const shade = i % 2 === 0 ? "#f3e6d8" : "#e3ceb8";
      blades += `<path d="M 0 0 Q ${(-4 * scale).toFixed(1)} ${(-len * 0.55).toFixed(1)} 0 ${(-len).toFixed(1)} Q ${(4 * scale).toFixed(1)} ${(-len * 0.55).toFixed(1)} 0 0 Z" transform="rotate(${angle.toFixed(1)})" fill="${shade}" stroke="#cdb194" stroke-width="0.4" />`;
    }
    return `<g transform="translate(${x.toFixed(1)}, ${y.toFixed(1)}) rotate(${rot.toFixed(1)})" filter="url(#${shadowId})">${blades}</g>`;
  }

  function makeSparkle(x, y, size) {
    return `<path d="M ${x} ${y - size} Q ${x} ${y} ${x + size} ${y} Q ${x} ${y} ${x} ${y + size} Q ${x} ${y} ${x - size} ${y} Q ${x} ${y} ${x} ${y - size} Z" fill="#d9b468" opacity="0.8" />`;
  }

  function buildFloralsMarkup(variant) {
    const seedMap = { cover: 101, ceremony: 202, venue: 303 };
    const rand = mulberry32(seedMap[variant] || 101);
    const shadowId = `softFloralShadow-${variant}`;

    const burgundyDeep = ["#3e060b", "#5c0c14", "#7e1822", "#c89f5d"];
    const burgundyRich = ["#520911", "#73131d", "#96242f", "#d2aa65"];
    const burgundySoft = ["#69111a", "#8e202b", "#ae3842", "#e0be7d"];
    const creamBlossom = ["#ebd8c5", "#f6eadc", "#fff8f0", "#c49c59"];

    let leaves = "";
    let florals = "";
    let accents = "";

    // 1. TOP-LEFT: Dried champagne palm fronds + cream leaves + dark burgundy mini-clusters
    leaves += makePalmFrond(18, 86, 1.15, 118, shadowId);
    leaves += makePalmFrond(52, 24, 1.0, 145, shadowId);
    leaves += makeLeaf(8, 128, 34, 9, 132, "#e8d3bd", 0.92);
    leaves += makeLeaf(28, 145, 28, 7, 148, "#dec3a8", 0.85);
    leaves += makeLeaf(18, 22, 42, 11, 138, "#35060a", 0.88);
    leaves += makeLeaf(66, 14, 34, 9, 165, "#4a0a10", 0.85);

    // Top-left deep burgundy mini blossoms tucked over the palm edge
    const tlClusters = [
      [16, 14, 15], [38, 18, 13], [60, 14, 11], [84, 10, 9],
      [14, 36, 14], [32, 38, 11], [12, 60, 12], [26, 62, 9],
      [98, 24, 7], [116, 14, 8], [76, 36, 7],
    ];
    tlClusters.forEach(([x, y, r], idx) => {
      const pal = idx % 3 === 0 ? burgundyDeep : burgundyRich;
      florals += makeBlossom(x, y, r, 6, pal, rand() * 60);
    });
    // Scattered cream mini blossoms in top-left
    florals += makeBlossom(46, 56, 11, 6, creamBlossom, 15);
    florals += makeBlossom(24, 88, 10, 5, creamBlossom, 42);
    florals += makeTinyStarFlower(68, 52, 5.5, "#6b1118");
    florals += makeTinyStarFlower(44, 108, 4.8, "#7e1822");

    // 2. TOP-RIGHT: Dense dark burgundy floral cascade (matching screenshot 1/2/3 top-right)
    const trLeaves = [
      [345, 14, 38, 10, -145], [372, 28, 44, 11, -130], [388, 68, 40, 10, -110],
      [388, 112, 36, 8, -95], [325, 16, 30, 8, -162], [382, 150, 32, 7, -86],
    ];
    trLeaves.forEach(([x, y, l, w, rot], i) => {
      leaves += makeLeaf(x, y, l, w, rot, i % 2 === 0 ? "#2e0408" : "#49090f", 0.9);
    });

    const trClusters = [
      [384, 14, 18], [362, 18, 16], [338, 14, 14], [312, 12, 11],
      [386, 40, 17], [366, 42, 14], [344, 36, 12], [324, 30, 9],
      [388, 66, 15], [370, 68, 12], [350, 58, 9], [386, 94, 13],
      [370, 96, 10], [388, 122, 11], [374, 128, 8], [388, 148, 9],
      [292, 18, 8], [308, 42, 7],
    ];
    trClusters.forEach(([x, y, r], idx) => {
      const pal = idx % 3 === 0 ? burgundyDeep : idx % 3 === 1 ? burgundyRich : burgundySoft;
      florals += makeBlossom(x, y, r, 6, pal, rand() * 60);
    });
    // Tiny stray star-blossoms floating inward near top-right arch shoulder
    accents += makeTinyStarFlower(334, 62, 6, "#6b1118");
    accents += makeTinyStarFlower(316, 76, 5, "#7d1922");
    accents += makeTinyStarFlower(356, 84, 5.2, "#5c0c14");
    accents += makeTinyStarFlower(282, 38, 4.5, "#7d1922");

    // 3. LEFT & RIGHT SLENDER SIDE SPRIGS (mid-page framing)
    // Left vertical stems & buds
    leaves += `<path d="M 6 390 Q 24 350 18 308" stroke="#4f0a10" stroke-width="1.1" fill="none" stroke-opacity="0.75" />`;
    leaves += `<path d="M 8 440 Q 22 415 16 385" stroke="#4f0a10" stroke-width="0.9" fill="none" stroke-opacity="0.7" />`;
    leaves += makeLeaf(18, 345, 16, 4, 24, "#4b090f", 0.8);
    leaves += makeLeaf(15, 326, 14, 3.5, -20, "#661018", 0.8);
    accents += makeTinyStarFlower(18, 308, 5.5, "#6e131b");
    accents += makeTinyStarFlower(24, 338, 4.5, "#821822");
    accents += makeTinyStarFlower(14, 368, 5, "#5c0c14");

    // Right vertical stems & buds
    leaves += `<path d="M 394 370 Q 374 328 380 282" stroke="#4f0a10" stroke-width="1.1" fill="none" stroke-opacity="0.75" />`;
    leaves += `<path d="M 392 435 Q 376 405 384 374" stroke="#4f0a10" stroke-width="0.9" fill="none" stroke-opacity="0.7" />`;
    leaves += makeLeaf(381, 326, 16, 4, -22, "#4b090f", 0.8);
    leaves += makeLeaf(384, 304, 14, 3.5, 18, "#661018", 0.8);
    accents += makeTinyStarFlower(380, 282, 5.5, "#6e131b");
    accents += makeTinyStarFlower(374, 314, 4.5, "#821822");
    accents += makeTinyStarFlower(386, 352, 5, "#5c0c14");

    // 4. BOTTOM-LEFT: Lush crimson & wine floral cluster
    const blLeaves = [
      [14, 620, 42, 10, 26], [30, 646, 38, 9, 44], [58, 678, 36, 9, 66],
      [90, 704, 34, 8, 82], [10, 580, 30, 7, 15],
    ];
    blLeaves.forEach(([x, y, l, w, rot], i) => {
      leaves += makeLeaf(x, y, l, w, rot, i % 2 === 0 ? "#2e0408" : "#4b0a10", 0.9);
    });

    const blClusters = [
      [16, 704, 18], [40, 706, 16], [66, 708, 14], [94, 710, 11],
      [14, 678, 16], [36, 682, 14], [58, 690, 11], [14, 650, 14],
      [34, 658, 11], [12, 624, 11], [28, 634, 8], [14, 598, 8],
    ];
    blClusters.forEach(([x, y, r], idx) => {
      const pal = idx % 3 === 0 ? burgundyDeep : idx % 3 === 1 ? burgundyRich : burgundySoft;
      florals += makeBlossom(x, y, r, 6, pal, rand() * 60);
    });
    accents += makeTinyStarFlower(50, 654, 5.2, "#6e131b");
    accents += makeTinyStarFlower(78, 686, 4.6, "#871b25");
    accents += makeTinyStarFlower(22, 566, 4.5, "#6e131b");

    // 5. BOTTOM-RIGHT: Rich foliage & floral base behind couple placeholder
    const brLeaves = [
      [386, 640, 42, 10, -24], [364, 668, 38, 9, -45], [336, 694, 34, 8, -72],
    ];
    brLeaves.forEach(([x, y, l, w, rot], i) => {
      leaves += makeLeaf(x, y, l, w, rot, i % 2 === 0 ? "#2e0408" : "#49090f", 0.9);
    });
    const brClusters = [
      [386, 706, 17], [362, 708, 14], [338, 710, 11],
      [388, 680, 15], [368, 686, 12], [388, 656, 12],
    ];
    brClusters.forEach(([x, y, r], idx) => {
      florals += makeBlossom(x, y, r, 6, idx % 2 === 0 ? burgundyDeep : burgundyRich, rand() * 60);
    });

    // Subtle 4-point gold sparkles matching screenshots
    accents += makeSparkle(248, 642, 6);
    accents += makeSparkle(354, 562, 4.5);
    accents += makeSparkle(88, 166, 4.5);

    return `
      <svg class="florals-svg" viewBox="0 0 400 720" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <filter id="${shadowId}" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="1" dy="2" stdDeviation="2.5" flood-color="#2a0609" flood-opacity="0.22" />
          </filter>
        </defs>
        <g class="florals-leaves">${leaves}</g>
        <g class="florals-blossoms" filter="url(#${shadowId})">${florals}</g>
        <g class="florals-accents">${accents}</g>
      </svg>
    `;
  }

  function initArtwork() {
    document.querySelectorAll("[data-arch]").forEach((el, idx) => {
      el.innerHTML = buildArchMarkup(idx);
    });
    document.querySelectorAll("[data-crest]").forEach((el, idx) => {
      el.innerHTML = buildCrestMarkup(idx);
    });
    document.querySelectorAll("[data-diamonds]").forEach((el) => {
      el.innerHTML = buildDiamondsMarkup();
    });
    document.querySelectorAll("[data-florals]").forEach((el) => {
      const variant = el.getAttribute("data-florals") || "cover";
      el.innerHTML = buildFloralsMarkup(variant);
    });
  }

  window.WeddingArtwork = { init: initArtwork };
})();
