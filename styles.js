const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join("");

export const DEFAULT_STYLE = "requiem";

function renderGear(cx, cy, rOuter, rInner, teeth, fill, stroke = "#1e1610") {
  const step = (Math.PI * 2) / teeth;
  const pts = [];
  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.48;
    const a3 = a0 + step * 0.72;
    pts.push(
      `${(cx + Math.cos(a0) * rInner).toFixed(1)},${(cy + Math.sin(a0) * rInner).toFixed(1)}`,
      `${(cx + Math.cos(a1) * rOuter).toFixed(1)},${(cy + Math.sin(a1) * rOuter).toFixed(1)}`,
      `${(cx + Math.cos(a2) * rOuter).toFixed(1)},${(cy + Math.sin(a2) * rOuter).toFixed(1)}`,
      `${(cx + Math.cos(a3) * rInner).toFixed(1)},${(cy + Math.sin(a3) * rInner).toFixed(1)}`
    );
  }
  const holeR = rInner * 0.62;
  const hubR = rInner * 0.24;
  return `<g>
    <polygon points="${pts.join(" ")}" fill="${fill}" stroke="${stroke}" stroke-width="1"/>
    <circle cx="${cx}" cy="${cy}" r="${holeR.toFixed(1)}" fill="#0c0a0d" stroke="${stroke}" stroke-width="1"/>
    ${repeat(5, k => {
      const a = (k * 72 * Math.PI) / 180;
      return `<line x1="${cx}" y1="${cy}" x2="${(cx + Math.cos(a) * holeR).toFixed(1)}" y2="${(cy + Math.sin(a) * holeR).toFixed(1)}" stroke="${fill}" stroke-width="3.2"/>`;
    })}
    <circle cx="${cx}" cy="${cy}" r="${hubR.toFixed(1)}" fill="${fill}" stroke="${stroke}" stroke-width="1"/>
    <circle cx="${cx}" cy="${cy}" r="${(hubR * 0.45).toFixed(1)}" fill="#a3152c"/>
  </g>`;
}

function buildHorlogerieSvg(s) {
  return `
<defs>
<linearGradient id="metal" x2="85%" y2="100%">
${s.metal.map((c, i) => `<stop offset="${i / (s.metal.length - 1)}" stop-color="${c}"/>`).join("")}
</linearGradient>
<linearGradient id="copper" x2="100%" y2="100%">
<stop stop-color="#4d2614"/><stop offset=".35" stop-color="#d48857"/><stop offset=".65" stop-color="#783d1e"/><stop offset="1" stop-color="#e3a678"/>
</linearGradient>
<linearGradient id="steel" x2="0" y2="100%">
<stop stop-color="#3a4554"/><stop offset=".4" stop-color="#b8c7d9"/><stop offset=".7" stop-color="#4c5a6e"/><stop offset="1" stop-color="#d5e2f0"/>
</linearGradient>
<radialGradient id="ruby" cx=".35" cy=".28" r=".7">
<stop stop-color="#ffb8a8"/><stop offset=".25" stop-color="#d91834"/><stop offset=".75" stop-color="#610516"/><stop offset="1" stop-color="#1c050a"/>
</radialGradient>
<radialGradient id="moon" cx=".34" cy=".27" r=".75">
<stop stop-color="#fff8e3"/><stop offset=".7" stop-color="#ccb88e"/><stop offset="1" stop-color="#735f42"/>
</radialGradient>
<radialGradient id="core">
<stop stop-color="#1d2436"/><stop offset=".78" stop-color="#0d111a"/><stop offset="1" stop-color="#2b2118"/>
</radialGradient>
</defs>

<!-- Pocket Watch Pendant Bow & Knurled Crown -->
<g stroke="#291d12" stroke-width="1.4">
  <ellipse cx="200" cy="18" rx="22" ry="14" fill="none" stroke="url(#metal)" stroke-width="5.5"/>
  <rect x="188" y="19" width="24" height="14" rx="3" fill="url(#metal)"/>
  ${repeat(5, i => `<line x1="${192 + i * 4}" y1="20" x2="${192 + i * 4}" y2="32" stroke="#3b2917" stroke-width="1.2"/>`)}
  <path d="M182 32H218L212 44H188Z" fill="url(#metal)"/>
</g>

<!-- Outer Case Back & Exposed Skeleton Mechanism -->
<circle cx="200" cy="200" r="168" fill="#0d0b0e" stroke="url(#metal)" stroke-width="8"/>
<g opacity=".82">
  ${renderGear(118, 128, 38, 31, 14, "url(#copper)")}
  ${renderGear(282, 134, 34, 27, 12, "url(#steel)")}
  ${renderGear(124, 278, 32, 26, 12, "url(#steel)")}
  ${renderGear(276, 274, 40, 33, 15, "url(#copper)")}
  ${renderGear(200, 102, 26, 20, 10, "url(#metal)")}
</g>

<g id="wheel">
  <!-- Day & Night Skeleton Arcs -->
  <path d="M40 200A160 160 0 0 0 360 200Z" fill="#e6b35c" fill-opacity=".14"/>
  ${["#9e233b", "#2a4173", "#6d3b75"].map((color, i) => `<g transform="rotate(${i * 60 - 60} 200 200)">
    <path d="M200 200L120 61.4A160 160 0 0 1 280 61.4Z" fill="${color}" fill-opacity=".22"/>
    <circle cx="200" cy="70" r="17" fill="#121014" stroke="url(#metal)" stroke-width="2"/>
    <g stroke="#2b1e16" stroke-width=".9" fill="url(#moon)">
      ${i === 1 ? `<circle cx="200" cy="70" r="12"/>` : `<path transform="translate(200 70) scale(${1 - i} 1)" d="M4 -12A12 12 0 1 0 4 12A13 13 0 0 1 4 -12"/>`}
    </g>
    <text x="200" y="102" fill="#f7e3b2" font-family="Georgia,serif" font-size="14" stroke="#140e0a" stroke-width="2" paint-order="stroke" text-anchor="middle">${"I".repeat(i + 1)}</text>
  </g>`).join("")}

  <!-- Sun Medallion at Bottom -->
  <g transform="translate(200 326)">
    <circle r="21" fill="#141010" stroke="url(#metal)" stroke-width="2"/>
    ${repeat(16, i => `<path transform="rotate(${i * 22.5})" d="M-2 -11L0 -19L2 -11Z" fill="url(#metal)"/>`)}
    <circle r="10" fill="url(#moon)" stroke="#402b18" stroke-width="1"/>
  </g>

  <!-- Gear-Tooth Chapter Ring -->
  <circle cx="200" cy="200" r="160" fill="none" stroke="#181312" stroke-width="14"/>
  <circle cx="200" cy="200" r="153" fill="none" stroke="url(#metal)" stroke-width="2.2"/>
  <circle cx="200" cy="200" r="167" fill="none" stroke="url(#metal)" stroke-width="2.4"/>
  ${repeat(60, i => `<path transform="rotate(${i * 6} 200 200)" stroke="${i % 5 ? "#c7ab7c" : "#fff1cc"}" stroke-width="${i % 5 ? 1 : 2.5}" d="M200 34v${i % 5 ? 5 : 11}"/>`)}
  ${[90, 30, 330, 270].map(a => `<g transform="rotate(${a} 200 200)">
    <path d="M198 46H202L201 104H199Z" fill="url(#metal)" stroke="#241810" stroke-width=".8"/>
    <circle cx="200" cy="70" r="4.5" fill="url(#ruby)" stroke="url(#metal)" stroke-width="1.2"/>
  </g>`).join("")}
</g>

<!-- Center Guilloché Dial -->
<circle cx="200" cy="200" r="99" fill="url(#core)" stroke="url(#metal)" stroke-width="5"/>
<circle cx="200" cy="200" r="90" fill="none" stroke="url(#metal)" stroke-width="1.5" stroke-dasharray="2 3"/>
${repeat(12, i => `<circle transform="rotate(${i * 30} 200 200)" cx="200" cy="105" r="2.2" fill="url(#ruby)"/>`)}

<!-- Blued-Steel & Ruby Watchmaker Pointer -->
<g stroke="#1c140e" stroke-width="1.4">
  <path d="M188 32H212L206 46L200 64L194 46Z" fill="url(#metal)"/>
  <circle cx="200" cy="43" r="6" fill="url(#ruby)" stroke="url(#metal)" stroke-width="1.5"/>
</g>
`;
}

function buildGrimoireSvg(s) {
  return `
<defs>
<radialGradient id="parchment" cx=".45" cy=".4" r=".65">
  <stop stop-color="#f5e9cc"/><stop offset=".68" stop-color="#dcc496"/><stop offset=".92" stop-color="#b89866"/><stop offset="1" stop-color="#7a5b38"/>
</radialGradient>
<radialGradient id="core" cx=".45" cy=".42" r=".62">
  <stop stop-color="#faf1db"/><stop offset=".8" stop-color="#e3cea3"/><stop offset="1" stop-color="#b39262"/>
</radialGradient>
<radialGradient id="wax" cx=".34" cy=".3" r=".72">
  <stop stop-color="#eb5e6a"/><stop offset=".28" stop-color="#b51629"/><stop offset=".75" stop-color="#690814"/><stop offset="1" stop-color="#33040a"/>
</radialGradient>
</defs>

<!-- Parchment Medallion Base -->
<circle cx="200" cy="200" r="192" fill="url(#parchment)" stroke="#3d2718" stroke-width="3"/>
<circle cx="200" cy="200" r="186" fill="none" stroke="#523522" stroke-width="1.2" stroke-dasharray="8 3 2 3"/>

<g id="wheel">
  <!-- Subtle Ink-Wash Day & Night Halves -->
  <path d="M24 200A176 176 0 0 0 376 200Z" fill="#c78a32" fill-opacity=".14"/>
  ${["#8c1d2c", "#262b4a", "#5c2b59"].map((color, i) => `<g transform="rotate(${i * 60 - 60} 200 200)">
    <path d="M200 200L112 47.6A176 176 0 0 1 288 47.6Z" fill="${color}" fill-opacity=".16"/>
    <!-- Woodcut Stars -->
    <g fill="#2e1b10" opacity=".75">
      ${repeat(9, j => `<path transform="translate(${156 + (j * 41) % 88} ${52 + (j * 23) % 34}) scale(${0.42 + (j % 3) * 0.14})" d="M0 -4L1 -1L4 0L1 1L0 4L-1 1L-4 0L-1 -1Z"/>`)}
    </g>
    <!-- Inked Woodcut Moons -->
    <g stroke="#24140c" stroke-width="1.6" fill="#f7edd6">
      ${i === 1
        ? `<circle cx="200" cy="62" r="14"/><path d="M192 56Q200 62 208 56M191 66Q200 71 209 66" fill="none" stroke="#6b4a33" stroke-width=".9"/>`
        : `<path transform="translate(200 62) scale(${1 - i} 1)" d="M5 -14A15 15 0 1 0 5 14A16 16 0 0 1 5 -14" fill="#2b1910"/>`}
    </g>
    <text x="200" y="95" fill="#24130b" font-family="Georgia,serif" font-weight="bold" font-size="16" text-anchor="middle">${"I".repeat(i + 1)}</text>
  </g>`).join("")}

  <!-- Alchemical 12-Point Geometric Web -->
  <g stroke="#4a2e1d" stroke-width=".9" fill="none" opacity=".45">
    ${repeat(3, i => `<polygon transform="rotate(${i * 30} 200 200)" points="200,28 349,114 349,286 200,372 51,286 51,114"/>`)}
  </g>

  <!-- Woodcut Sun at Bottom -->
  <g transform="translate(200 334)" stroke="#2b170c" stroke-width="1.2">
    ${repeat(16, i => `<path transform="rotate(${i * 22.5})" d="${i % 2 ? "M-2.2 -13Q2 -21 -1 -28Q4 -20 2.2 -13Z" : "M-2.4 -13L0 -30L2.4 -13Z"}" fill="${i % 2 ? "#8c1d2c" : "#2b170c"}"/>`)}
    <circle r="14" fill="#f2deb0"/>
    <circle r="10" fill="none" stroke="#69452a" stroke-width=".8" stroke-dasharray="2 2"/>
  </g>

  <!-- Hand-Inked Sector Lines -->
  ${[90, 30, 330, 270].map(a => `<g transform="rotate(${a} 200 200)" stroke="#2b170c" fill="#8c1d2c">
    <line x1="200" y1="24" x2="200" y2="104" stroke-width="1.8"/>
    <path d="M200 44L205 58L200 72L195 58Z" stroke-width="1.1"/>
  </g>`).join("")}

  <!-- Outer Engraved Rune/Tick Ring -->
  <circle cx="200" cy="200" r="176" fill="none" stroke="#2e1b10" stroke-width="2"/>
  <circle cx="200" cy="200" r="164" fill="none" stroke="#2e1b10" stroke-width="1.2"/>
  ${repeat(72, i => `<path transform="rotate(${i * 5} 200 200)" stroke="#2e1b10" stroke-width="${i % 6 ? 0.9 : 2.1}" d="M200 24v${i % 6 ? 5 : 11}"/>`)}
</g>

<!-- Inner Parchment Medallion -->
<circle cx="200" cy="200" r="103" fill="url(#core)" stroke="#2e1b10" stroke-width="3"/>
<circle cx="200" cy="200" r="96" fill="none" stroke="#7d1c26" stroke-width="1.3"/>
<circle cx="200" cy="200" r="92" fill="none" stroke="#2e1b10" stroke-width=".9" stroke-dasharray="3 3"/>

<!-- Crimson Wax Seal Pointer -->
<g>
  <path d="M196 32L200 50L204 32Z" fill="#2b170c"/>
  <path d="M200 4C209 3 216 9 218 17C221 25 215 33 207 35C201 38 193 36 188 31C181 26 181 17 185 10C189 4 195 5 200 4Z" fill="url(#wax)" stroke="#3b050b" stroke-width="1.2"/>
  <circle cx="200" cy="20" r="10.5" fill="none" stroke="#f0999e" stroke-width="1" opacity=".65"/>
  <path d="M200 13L204 20L200 27L196 20Z" fill="#f5c6c9" opacity=".7"/>
</g>
`;
}

function buildManoirSvg(s) {
  return `
<defs>
<linearGradient id="wood" x1="0" y1="0" x2="100%" y2="100%">
  <stop stop-color="#3d271c"/><stop offset=".35" stop-color="#21140f"/><stop offset=".7" stop-color="#140c0a"/><stop offset="1" stop-color="#331f16"/>
</linearGradient>
<linearGradient id="metal" x2="85%" y2="100%">
${s.metal.map((c, i) => `<stop offset="${i / (s.metal.length - 1)}" stop-color="${c}"/>`).join("")}
</linearGradient>
<radialGradient id="enamel" cx=".45" cy=".38" r=".65">
  <stop stop-color="#fbf5e6"/><stop offset=".72" stop-color="#e8d8b7"/><stop offset="1" stop-color="#bfa87e"/>
</radialGradient>
<radialGradient id="moon" cx=".34" cy=".27" r=".75">
  <stop stop-color="#fffdf2"/><stop offset=".7" stop-color="#d4c094"/><stop offset="1" stop-color="#87704a"/>
</radialGradient>
<radialGradient id="ruby" cx=".35" cy=".28" r=".7">
  <stop stop-color="#ffbfa8"/><stop offset=".25" stop-color="#bd1e33"/><stop offset=".75" stop-color="#570815"/><stop offset="1" stop-color="#1f0409"/>
</radialGradient>
</defs>

<!-- Arched Victorian Mantel Clock Case -->
<path d="M40 388 L40 198 C40 66 112 16 200 12 C288 16 360 66 360 198 L360 388 Z" fill="url(#wood)" stroke="url(#metal)" stroke-width="4.5"/>
<path d="M52 376 L52 200 C52 78 118 29 200 25 C282 29 348 78 348 200 L348 376 Z" fill="none" stroke="url(#metal)" stroke-width="1.6" opacity=".75"/>
<!-- Stepped Base Plinth -->
<rect x="26" y="376" width="348" height="14" rx="3" fill="url(#wood)" stroke="url(#metal)" stroke-width="2.5"/>
<!-- Brass Corner Spandrels -->
<g fill="url(#metal)" opacity=".72">
  <path d="M62 366 Q62 326 102 366 Z"/>
  <path d="M338 366 Q338 326 298 366 Z"/>
  <circle cx="74" cy="354" r="3" fill="#21140f"/>
  <circle cx="326" cy="354" r="3" fill="#21140f"/>
</g>

<!-- Outer Enamel Chapter Ring -->
<circle cx="200" cy="200" r="154" fill="url(#enamel)" stroke="url(#metal)" stroke-width="5"/>
<circle cx="200" cy="200" r="147" fill="none" stroke="#2b1e14" stroke-width="1.2"/>
${repeat(60, i => `<path transform="rotate(${i * 6} 200 200)" stroke="#2b1e14" stroke-width="${i % 5 ? 0.8 : 2}" d="M200 53v${i % 5 ? 4 : 8}"/>`)}
${["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"].map((num, i) => {
  const a = (i * 30 - 90) * Math.PI / 180;
  const x = 200 + Math.cos(a) * 134;
  const y = 205 + Math.sin(a) * 134;
  return `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" fill="#1f150e" font-family="Georgia,serif" font-weight="bold" font-size="13" text-anchor="middle">${num}</text>`;
}).join("")}

<!-- Recessed Celestial Phase Wheel -->
<circle cx="200" cy="200" r="121" fill="#131929" stroke="url(#metal)" stroke-width="3.5"/>
<g id="wheel">
  <path d="M82 200A118 118 0 0 0 318 200Z" fill="#d9a44e" fill-opacity=".22"/>
  ${["#96243b", "#203363", "#69356e"].map((color, i) => `<g transform="rotate(${i * 60 - 60} 200 200)">
    <path d="M200 200L141 97.8A118 118 0 0 1 259 97.8Z" fill="${color}" fill-opacity=".35"/>
    <g fill="#f7e2a8">
      ${repeat(6, j => `<circle cx="${174 + (j * 23) % 52}" cy="${94 + (j * 13) % 18}" r="${0.9 + (j % 2) * 0.7}"/>`)}
    </g>
    <g stroke="#1b1410" stroke-width=".8" fill="url(#moon)">
      ${i === 1 ? `<circle cx="200" cy="100" r="10"/>` : `<path transform="translate(200 100) scale(${1 - i} 1)" d="M4 -10A10 10 0 1 0 4 10A11 11 0 0 1 4 -10"/>`}
    </g>
  </g>`).join("")}
  <g transform="translate(200 299)" fill="url(#metal)">
    ${repeat(12, i => `<path transform="rotate(${i * 30})" d="M-2 -8L0 -15L2 -8Z"/>`)}
    <circle r="8" fill="url(#moon)"/>
  </g>
  ${[90, 30, 330, 270].map(a => `<line transform="rotate(${a} 200 200)" x1="200" y1="82" x2="200" y2="116" stroke="url(#metal)" stroke-width="2"/>`).join("")}
</g>

<!-- Center Ivory Enamel Medallion -->
<circle cx="200" cy="200" r="85" fill="url(#enamel)" stroke="url(#metal)" stroke-width="4"/>
<circle cx="200" cy="200" r="79" fill="none" stroke="#362417" stroke-width="1"/>

<!-- Top Finial & Ruby Pointer -->
<g stroke="#21140d" stroke-width="1.3">
  <path d="M186 24Q200 6 214 24L206 44L200 84L194 44Z" fill="url(#metal)"/>
  <path d="M200 22L207 33L200 48L193 33Z" fill="url(#ruby)"/>
</g>
`;
}

function buildBoussoleSvg(s) {
  const oct = (r) => repeat(8, i => {
    const a = ((i * 45 + 22.5) * Math.PI) / 180;
    return `${(200 + Math.cos(a) * r).toFixed(1)},${(200 + Math.sin(a) * r).toFixed(1)} `;
  }).trim();

  return `
<defs>
<linearGradient id="metal" x2="85%" y2="100%">
${s.metal.map((c, i) => `<stop offset="${i / (s.metal.length - 1)}" stop-color="${c}"/>`).join("")}
</linearGradient>
<radialGradient id="ruby" cx=".35" cy=".28" r=".7">
  <stop stop-color="#ff9c8a"/><stop offset=".24" stop-color="#b81224"/><stop offset=".75" stop-color="#4f040d"/><stop offset="1" stop-color="#170306"/>
</radialGradient>
<radialGradient id="moon" cx=".34" cy=".27" r=".75">
  <stop stop-color="#f5ecd8"/><stop offset=".7" stop-color="#baa98c"/><stop offset="1" stop-color="#665946"/>
</radialGradient>
<radialGradient id="core">
  <stop stop-color="#22262b"/><stop offset=".8" stop-color="#0d0f12"/><stop offset="1" stop-color="#332022"/>
</radialGradient>
</defs>

<!-- Heavy Beveled Octagonal Iron Case -->
<polygon points="${oct(198)}" fill="#141316" stroke="url(#metal)" stroke-width="6"/>
<polygon points="${oct(184)}" fill="#1a171c" stroke="url(#metal)" stroke-width="2.2"/>
<!-- Corner Rivets -->
${repeat(8, i => {
  const a = ((i * 45 + 22.5) * Math.PI) / 180;
  const cx = (200 + Math.cos(a) * 189).toFixed(1);
  const cy = (200 + Math.sin(a) * 189).toFixed(1);
  return `<circle cx="${cx}" cy="${cy}" r="4.2" fill="url(#metal)" stroke="#0d0c0e" stroke-width="1.2"/>`;
})}

<g id="wheel">
  <!-- Compass Rose Base Circle -->
  <circle cx="200" cy="200" r="166" fill="#121116" stroke="url(#metal)" stroke-width="3"/>
  <path d="M36 200A164 164 0 0 0 364 200Z" fill="#d49a4c" fill-opacity=".14"/>
  ${["#9e172a", "#263659", "#692c5e"].map((color, i) => `<g transform="rotate(${i * 60 - 60} 200 200)">
    <path d="M200 200L118 58A164 164 0 0 1 282 58Z" fill="${color}" fill-opacity=".26"/>
    <g stroke="#1c1412" stroke-width="1" fill="url(#moon)">
      ${i === 1 ? `<circle cx="200" cy="64" r="13"/>` : `<path transform="translate(200 64) scale(${1 - i} 1)" d="M5 -13A14 14 0 1 0 5 13A15 15 0 0 1 5 -13"/>`}
    </g>
    <text x="200" y="95" fill="#edd7b2" font-family="Georgia,serif" font-size="15" stroke="#100d10" stroke-width="2" paint-order="stroke" text-anchor="middle">${"I".repeat(i + 1)}</text>
  </g>`).join("")}

  <!-- 16-Point Compass Rose Needles -->
  ${repeat(16, i => {
    const major = i % 2 === 0;
    const len = major ? 162 : 144;
    const w = major ? 8 : 4.5;
    return `<g transform="rotate(${i * 22.5} 200 200)">
      <polygon points="200,${200 - len} 200,104 ${200 - w},116" fill="url(#metal)" opacity="${major ? 0.65 : 0.35}"/>
      <polygon points="200,${200 - len} 200,104 ${200 + w},116" fill="#17141a" stroke="url(#metal)" stroke-width=".6" opacity="${major ? 0.75 : 0.45}"/>
    </g>`;
  })}

  <!-- Sun Emblem at South -->
  <g transform="translate(200 330)" fill="url(#metal)" stroke="#1f1410" stroke-width=".8">
    ${repeat(12, i => `<path transform="rotate(${i * 30})" d="M-3 -12L0 -26L3 -12Z"/>`)}
    <circle r="13"/><circle r="9" fill="url(#moon)"/>
  </g>

  <!-- Degree Ticks -->
  ${repeat(72, i => `<path transform="rotate(${i * 5} 200 200)" stroke="${i % 9 ? "#b59d7e" : "#d92b3f"}" stroke-width="${i % 3 ? 1 : 2.4}" d="M200 34v${i % 3 ? 5 : 11}"/>`)}
</g>

<!-- Octagonal Center Core -->
<polygon points="${oct(108)}" fill="url(#core)" stroke="url(#metal)" stroke-width="4.5"/>
<circle cx="200" cy="200" r="93" fill="none" stroke="#8a202d" stroke-width="1.5" stroke-dasharray="6 4"/>

<!-- Forged Iron North Arrowhead -->
<g stroke="url(#metal)" stroke-width="1.8">
  <polygon points="200,8 218,28 207,28 200,52 193,28 182,28" fill="#18151a"/>
  <polygon points="200,13 207,25 200,40 193,25" fill="url(#ruby)"/>
</g>
`;
}

function buildEstampeSvg(s) {
  return `
<defs>
<radialGradient id="core">
  <stop stop-color="#1a1717"/><stop offset=".85" stop-color="#0d0c0c"/><stop offset="1" stop-color="#261414"/>
</radialGradient>
<radialGradient id="bloodmoon" cx=".36" cy=".32" r=".72">
  <stop stop-color="#ff6b57"/><stop offset=".35" stop-color="#d41e24"/><stop offset=".85" stop-color="#7a0d12"/><stop offset="1" stop-color="#3b0608"/>
</radialGradient>
<radialGradient id="moon" cx=".35" cy=".3" r=".75">
  <stop stop-color="#fff8eb"/><stop offset=".75" stop-color="#d9ceb8"/><stop offset="1" stop-color="#8a7e6d"/>
</radialGradient>
</defs>

<!-- Deep Sumi Ink Medallion -->
<circle cx="200" cy="200" r="190" fill="#111010"/>

<!-- Organic Enso Brushstroke Outer Circle -->
<path d="M200 16 C304 16 384 96 384 200 C384 304 302 384 198 384 C96 384 16 302 16 198 C16 112 74 42 152 22"
      fill="none" stroke="#ebe2cf" stroke-width="13" stroke-linecap="round" opacity=".9"/>
<path d="M188 18 C296 15 381 95 381 200 C381 301 300 381 198 381 C100 381 21 301 21 200 C21 124 68 58 134 30"
      fill="none" stroke="#c92020" stroke-width="2.2" stroke-linecap="round" opacity=".85"/>

<g id="wheel">
  <!-- Day Wash (Warm Gold Ink) -->
  <path d="M28 200A172 172 0 0 0 372 200Z" fill="#d9a752" fill-opacity=".14"/>

  <!-- 3 Night Sectors with Woodblock Ink Clouds -->
  ${["#b81d24", "#232a3d", "#5c2238"].map((color, i) => `<g transform="rotate(${i * 60 - 60} 200 200)">
    <path d="M200 200L114 51A172 172 0 0 1 286 51Z" fill="${color}" fill-opacity=".22"/>
    <!-- Stylized Sumi Clouds -->
    <path d="M158 78 Q170 68 182 78 Q194 72 204 80 Q218 70 232 80" fill="none" stroke="#ebe2cf" stroke-width="1.6" stroke-linecap="round" opacity=".35"/>
    <g>
      ${i === 1
        ? `<circle cx="200" cy="59" r="17" fill="url(#bloodmoon)"/>`
        : `<path transform="translate(200 59) scale(${1 - i} 1)" d="M6 -15A16 16 0 1 0 6 15A17 17 0 0 1 6 -15" fill="url(#moon)"/>`}
    </g>
    <text x="200" y="96" fill="#f5ecd8" font-family="Georgia,serif" font-size="15" text-anchor="middle" opacity=".92">${"I".repeat(i + 1)}</text>
  </g>`).join("")}

  <!-- Minimalist Japanese Crest (Mon) Sun at Bottom -->
  <g transform="translate(200 332)">
    <circle r="21" fill="none" stroke="#d9a752" stroke-width="2"/>
    ${repeat(8, i => `<path transform="rotate(${i * 45})" d="M-3 -14L0 -27L3 -14Z" fill="#d9a752"/>`)}
    <circle r="12" fill="url(#bloodmoon)"/>
  </g>

  <!-- Minimalist Crimson & Cream Dividers -->
  ${[90, 30, 330, 270].map(a => `<g transform="rotate(${a} 200 200)">
    <line x1="200" y1="28" x2="200" y2="104" stroke="#ebe2cf" stroke-width="1.4" opacity=".65"/>
    <circle cx="200" cy="64" r="3.2" fill="#c92020"/>
  </g>`).join("")}

  ${repeat(24, i => `<path transform="rotate(${i * 15} 200 200)" stroke="#ebe2cf" stroke-width="${i % 2 ? 1 : 2}" opacity=".55" d="M200 26v${i % 2 ? 5 : 9}"/>`)}
</g>

<!-- Center Sumi Lacquer Circle -->
<circle cx="200" cy="200" r="102" fill="url(#core)" stroke="#ebe2cf" stroke-width="2.5"/>
<circle cx="200" cy="200" r="95" fill="none" stroke="#c92020" stroke-width="1.5"/>

<!-- Traditional Square Vermilion Hanko Stamp Pointer -->
<g>
  <rect x="186" y="4" width="28" height="28" rx="3" fill="#c91e1e" stroke="#f5ecd8" stroke-width="1.6"/>
  <rect x="190" y="8" width="20" height="20" fill="none" stroke="#f5ecd8" stroke-width="1" opacity=".85"/>
  <path d="M195 14H205M200 12V24M195 20H205" stroke="#f5ecd8" stroke-width="1.6" stroke-linecap="round"/>
  <polygon points="195,32 205,32 200,45" fill="#c91e1e" stroke="#f5ecd8" stroke-width="1"/>
</g>
`;
}

function buildTerminalSvg(s) {
  return `
<defs>
<linearGradient id="glass" x1="0" y1="0" x2="0" y2="100%">
  <stop stop-color="#141a26" stop-opacity=".95"/><stop offset=".5" stop-color="#0b0f18" stop-opacity=".97"/><stop offset="1" stop-color="#121622" stop-opacity=".96"/>
</linearGradient>
<linearGradient id="accent" x1="0" y1="0" x2="100%" y2="0">
  <stop stop-color="#ff2a6d"/><stop offset=".5" stop-color="#05d9e8"/><stop offset="1" stop-color="#b76bff"/>
</linearGradient>
</defs>

<!-- Chamfered Tactical HUD Panel -->
<polygon points="34,42 366,42 390,66 390,334 366,358 34,358 10,334 10,66" fill="url(#glass)" stroke="#2b384f" stroke-width="2.5"/>
<polygon points="40,48 360,48 383,71 383,329 360,352 40,352 17,329 17,71" fill="none" stroke="#05d9e8" stroke-width="1" opacity=".35"/>

<!-- Corner Targeting Brackets -->
<g stroke="#ff2a6d" stroke-width="2.5" fill="none">
  <path d="M22 86V68L36 54H54"/>
  <path d="M346 54H364L378 68V86"/>
  <path d="M22 314V332L36 346H54"/>
  <path d="M346 346H364L378 332V314"/>
</g>

<!-- Subtle Tactical Grid -->
<g stroke="#05d9e8" stroke-width=".6" opacity=".1">
  ${repeat(7, i => `<line x1="24" y1="${88 + i * 38}" x2="376" y2="${88 + i * 38}"/>`)}
  ${repeat(7, i => `<line x1="${56 + i * 48}" y1="56" x2="${56 + i * 48}" y2="344"/>`)}
</g>

<!-- Live 4-Phase Status Bar at Top -->
<g class="hud-phases" font-family='"Segoe UI",system-ui,sans-serif' font-size="10.5" font-weight="600" text-anchor="middle">
  <g class="phase-seg phase-0">
    <rect x="44" y="62" width="74" height="24" rx="3" fill="#181f2e" stroke="#364663" stroke-width="1.2"/>
    <text x="81" y="78" fill="#8fa3bf">I · CRÉP.</text>
  </g>
  <g class="phase-seg phase-1">
    <rect x="124" y="62" width="74" height="24" rx="3" fill="#181f2e" stroke="#364663" stroke-width="1.2"/>
    <text x="161" y="78" fill="#8fa3bf">II · NUIT</text>
  </g>
  <g class="phase-seg phase-2">
    <rect x="204" y="62" width="74" height="24" rx="3" fill="#181f2e" stroke="#364663" stroke-width="1.2"/>
    <text x="241" y="78" fill="#8fa3bf">III · AUBE</text>
  </g>
  <g class="phase-seg phase-3">
    <rect x="284" y="62" width="74" height="24" rx="3" fill="#181f2e" stroke="#364663" stroke-width="1.2"/>
    <text x="321" y="78" fill="#8fa3bf">JOUR</text>
  </g>
</g>

<!-- Rotating Orbital Telemetry Ring -->
<g id="wheel">
  <circle cx="200" cy="200" r="118" fill="none" stroke="#05d9e8" stroke-width="1.2" stroke-dasharray="28 12 6 12" opacity=".45"/>
  <circle cx="200" cy="200" r="108" fill="none" stroke="#ff2a6d" stroke-width="1.4" stroke-dasharray="14 26" opacity=".55"/>
  ${[90, 30, 330, 270].map(a => `<g transform="rotate(${a} 200 200)">
    <line x1="200" y1="80" x2="200" y2="94" stroke="#05d9e8" stroke-width="2.2"/>
  </g>`).join("")}
  <!-- Orbital Marker Pip -->
  <circle cx="200" cy="82" r="4.5" fill="#ff2a6d"/>
  <circle cx="200" cy="318" r="4.5" fill="#ffc857"/>
</g>

<!-- Center Reticle -->
<circle cx="200" cy="200" r="95" fill="#090d14" fill-opacity=".86" stroke="#2c3d59" stroke-width="1.8"/>
<path d="M105 200H116M284 200H295M200 105V116M200 284V295" stroke="#05d9e8" stroke-width="1.6" opacity=".75"/>

<!-- Bottom Telemetry Strip -->
<line x1="56" y1="334" x2="344" y2="334" stroke="url(#accent)" stroke-width="2" opacity=".7"/>
`;
}

export const STYLES = {
  requiem: {
    label: "Requiem Classique (Or & Rubis)",
    font: "Georgia, serif",
    text: "#f3dfb2",
    footerText: "#dab992",
    footerBg: "#120e14ed",
    footerBorder: "#977655",
    footerRadius: "20px",
    btnBg: "radial-gradient(circle at 35% 28%,#762438,#501022 16%,#310813 50%,#17080d 76%)",
    btnHover: "#591329",
    btnBorder: "#ab8056",
    btnInset: "#81494a",
    metal: ["#342927", "#e6cc98", "#77604a", "#f9ebc6", "#604534", "#b39873", "#3c302b", "#e6c688", "#513d32"],
    gem: ["#ffad98", "#c91631", "#5a0015", "#190812"],
    moon: ["#fffcef", "#c9baa1", "#776457"],
    core: ["#321520", "#100c12", "#40202b"],
    day: "#e1ae61",
    dayOpacity: 0.12,
    sectors: ["#91203d", "#33375d", "#704165"],
    sectorOpacity: 0.19,
    halos: ["#f07866", "#9fbfff", "#da9bfb", "#ffcf76"],
    rimBg: "#1d1719",
    tickColor: "#d7bb8c",
    starColor: "#fae5b7",
    numeralStroke: "#1b1115",
    ornamentFill: "#21181b",
    innerFill: "#21191b",
    pointerFill: "#23181a",
    ornament: "fleuron",
    innerOrnament: "petals",
    pointer: "ruby",
    divider: "blade"
  },

  horlogerie: {
    label: "Montre à Gousset & Engrenages",
    font: "Georgia, serif",
    text: "#f7e5bc",
    footerText: "#d9bc89",
    footerBg: "#110e10f0",
    footerBorder: "#b58d52",
    footerRadius: "18px",
    btnBg: "radial-gradient(circle at 35% 28%,#5e3f22,#382311 24%,#1f130a 58%,#0f0905 85%)",
    btnHover: "#4d3118",
    btnBorder: "#c49b5c",
    btnInset: "#8c6538",
    metal: ["#382818", "#e8cb8e", "#7a5b35", "#fff0c4", "#5c4123", "#c4a062", "#332315", "#e0be7c", "#4d351d"],
    halos: ["#f29b6b", "#92b8ff", "#d494ff", "#ffd578"],
    renderSvg: buildHorlogerieSvg
  },

  grimoire: {
    label: "Grimoire Occulte (Parchemin & Sceau)",
    font: '"Palatino Linotype", Georgia, serif',
    text: "#24140d",
    revealColor: "#8c101e",
    footerText: "#2b170e",
    footerBg: "#e8d6b0f5",
    footerBorder: "#5c3b24",
    footerRadius: "6px",
    btnBg: "radial-gradient(circle at 35% 28%,#c72838,#8f1120 26%,#570912 62%,#2e0409 88%)",
    btnHover: "#a81828",
    btnBorder: "#4a2c1a",
    btnInset: "#e86b77",
    halos: ["#b82838", "#3b4c80", "#7d387a", "#d49435"],
    renderSvg: buildGrimoireSvg,
    extraCss: `
      section span{font-style:italic;font-weight:bold}
      strong{font-weight:bold}
      button{color:#faf0dc}
      footer{box-shadow:0 3px 8px #0006;font-style:italic;font-weight:bold}
    `
  },

  manoir: {
    label: "Pendule de Manoir (Cadran Victorien)",
    font: "Georgia, serif",
    text: "#1e140e",
    revealColor: "#8f1526",
    footerText: "#ebd4a7",
    footerBg: "#1d120df2",
    footerBorder: "#b59154",
    footerRadius: "4px",
    btnBg: "radial-gradient(circle at 35% 28%,#4a2c1e,#2b170e 24%,#170c08 60%,#0a0503 85%)",
    btnHover: "#613824",
    btnBorder: "#b89356",
    btnInset: "#80543a",
    metal: ["#3b2c1a", "#e6c887", "#7d6038", "#faf0c8", "#5c4324", "#bda062", "#362717", "#dec07e", "#523a1f"],
    halos: ["#d95f52", "#6993d9", "#a96ec9", "#e6b450"],
    renderSvg: buildManoirSvg,
    extraCss: `
      button{color:#f5e4be}
      section{width:40%}
      section span{font-size:4cqw;font-weight:bold}
      strong{font-size:8.2cqw;font-weight:bold}
      nav button{width:8.6cqw;height:8.6cqw;font-size:6.2cqw}
      :host(.mini) section{width:44%}
      :host(.mini) section span{font-size:10px}
      :host(.mini) strong{font-size:17px}
    `
  },

  boussole: {
    label: "Relique Octogonale (Rose des Vents)",
    font: "Georgia, serif",
    text: "#f0dfc0",
    footerText: "#d4ba92",
    footerBg: "#121114f2",
    footerBorder: "#8c7253",
    footerRadius: "2px",
    btnBg: "radial-gradient(circle at 35% 28%,#5e1e26,#381016 24%,#1f080b 60%,#0f0406 85%)",
    btnHover: "#7a232e",
    btnBorder: "#9e8362",
    btnInset: "#943b46",
    metal: ["#242124", "#a89882", "#4f4742", "#d4c3aa", "#36312e", "#877968", "#1f1d20", "#baa991", "#3b3532"],
    halos: ["#e84c5c", "#7ea4e8", "#bd7ee8", "#e8b966"],
    renderSvg: buildBoussoleSvg,
    extraCss: `
      button{border-radius:4px}
      footer{letter-spacing:.05em}
    `
  },

  estampe: {
    label: "Estampe de Lune Rouge (Encre Sumi-e)",
    font: '"Palatino Linotype", Georgia, serif',
    text: "#f5efe0",
    revealColor: "#ff6b6b",
    footerText: "#f2e7d0",
    footerBg: "#111010f2",
    footerBorder: "#c92020",
    footerRadius: "2px",
    btnBg: "linear-gradient(180deg,#241212,#120a0a)",
    btnHover: "#8c1515",
    btnBorder: "#c92020",
    btnInset: "#5e1919",
    halos: ["#ff4242", "#e8d9c0", "#d4597c", "#f2b857"],
    renderSvg: buildEstampeSvg,
    extraCss: `
      button{border-radius:3px}
      footer{letter-spacing:.08em}
    `
  },

  terminal: {
    label: "Console Moderne (Interface HUD)",
    font: '"Segoe UI", system-ui, -apple-system, sans-serif',
    text: "#e6f5ff",
    revealColor: "#05d9e8",
    footerText: "#7ee8f2",
    footerBg: "#0a0e17f2",
    footerBorder: "#05d9e8",
    footerRadius: "4px",
    btnBg: "linear-gradient(180deg,#1a2438,#0d1320)",
    btnHover: "#243552",
    btnBorder: "#05d9e8",
    btnInset: "#ff2a6d",
    halos: ["#ff2a6d", "#05d9e8", "#b76bff", "#ffc857"],
    renderSvg: buildTerminalSvg,
    extraCss: `
      button{border-radius:4px;box-shadow:0 0 8px #05d9e833,inset 0 0 4px #ff2a6d44}
      section span{text-transform:uppercase;letter-spacing:.12em;font-size:3.6cqw;color:#7ee8f2}
      strong{font-weight:600;letter-spacing:.05em;text-shadow:0 0 12px #05d9e866}
      footer{box-shadow:0 0 12px #05d9e833,0 3px 8px #000b;letter-spacing:.08em}
      :host([data-phase="0"]) .phase-0 rect{fill:#471226;stroke:#ff2a6d;stroke-width:1.8}
      :host([data-phase="0"]) .phase-0 text{fill:#ff9cb8}
      :host([data-phase="1"]) .phase-1 rect{fill:#0b2f3d;stroke:#05d9e8;stroke-width:1.8}
      :host([data-phase="1"]) .phase-1 text{fill:#9ef4ff}
      :host([data-phase="2"]) .phase-2 rect{fill:#2c1742;stroke:#b76bff;stroke-width:1.8}
      :host([data-phase="2"]) .phase-2 text{fill:#e0bfff}
      :host([data-phase="3"]) .phase-3 rect{fill:#3d2b0b;stroke:#ffc857;stroke-width:1.8}
      :host([data-phase="3"]) .phase-3 text{fill:#ffe5a8}
      :host(.mini) .hud-phases{opacity:0}
    `
  },

  sabbath: {
    label: "Sang & Obsidienne",
    font: 'Georgia, "Palatino Linotype", serif',
    text: "#f5d0d0",
    footerText: "#d98a90",
    footerBg: "#0d0608f0",
    footerBorder: "#8a1c2b",
    footerRadius: "14px",
    btnBg: "radial-gradient(circle at 35% 28%,#a81429,#690816 20%,#33040a 56%,#120204 82%)",
    btnHover: "#8c0f22",
    btnBorder: "#9e2a38",
    btnInset: "#c24452",
    metal: ["#151418", "#5e5863", "#262229", "#857c88", "#1b171d", "#4c454f", "#131115", "#706673", "#221d24"],
    gem: ["#ff8b8b", "#e0112b", "#6e000e", "#1a0206"],
    moon: ["#ffd9d9", "#c46d75", "#59212a"],
    core: ["#2b070e", "#090507", "#420a14"],
    day: "#a33b2e",
    dayOpacity: 0.16,
    sectors: ["#b80f27", "#3a0c1e", "#7d1128"],
    sectorOpacity: 0.28,
    halos: ["#ff3b4e", "#d94c7a", "#ff6b6b", "#ff9452"],
    rimBg: "#120b0e",
    tickColor: "#b84a54",
    starColor: "#f7b2b7",
    numeralStroke: "#140407",
    ornamentFill: "#1a070b",
    innerFill: "#1f060a",
    pointerFill: "#170609",
    ornament: "thorns",
    innerOrnament: "spikes",
    pointer: "fang",
    divider: "blade",
    eclipseSun: true
  },

  "lune-argent": {
    label: "Clair de Lune & Argent",
    font: '"Palatino Linotype", Georgia, serif',
    text: "#e6f0fa",
    footerText: "#b5c9e3",
    footerBg: "#0e131fed",
    footerBorder: "#8ea4c2",
    footerRadius: "20px",
    btnBg: "radial-gradient(circle at 35% 28%,#3b5a8a,#1e3459 22%,#101d36 56%,#090f1c 82%)",
    btnHover: "#2d4c7a",
    btnBorder: "#9bb2cf",
    btnInset: "#6889b8",
    metal: ["#2d333d", "#e4ecf5", "#6b778a", "#ffffff", "#4a5466", "#b7c4d6", "#2e3542", "#dce6f2", "#4d5666"],
    gem: ["#d4f3ff", "#3888e8", "#10326e", "#071126"],
    moon: ["#ffffff", "#d1e0f2", "#6f829c"],
    core: ["#162238", "#0a0e17", "#223252"],
    day: "#9ec2e6",
    dayOpacity: 0.14,
    sectors: ["#3f568a", "#1f2f5c", "#5d4b8c"],
    sectorOpacity: 0.24,
    halos: ["#8cb8ff", "#b8e1ff", "#c9a8ff", "#e8f0ff"],
    rimBg: "#131824",
    tickColor: "#c4d4e8",
    starColor: "#e8f2ff",
    numeralStroke: "#0c1220",
    ornamentFill: "#161d2b",
    innerFill: "#151c29",
    pointerFill: "#141b29",
    ornament: "crescents",
    innerOrnament: "petals",
    pointer: "ruby",
    divider: "blade"
  },

  cathedrale: {
    label: "Vitrail de Cathédrale",
    font: "Georgia, serif",
    text: "#fae8c3",
    footerText: "#dec190",
    footerBg: "#140e18f0",
    footerBorder: "#a68553",
    footerRadius: "18px",
    btnBg: "radial-gradient(circle at 35% 28%,#66266e,#3d1345 22%,#210a26 56%,#110614 82%)",
    btnHover: "#521c59",
    btnBorder: "#b8945c",
    btnInset: "#8e5094",
    metal: ["#262428", "#c7ab7c", "#524844", "#e8d4a7", "#3b3432", "#9c8260", "#242024", "#cfb382", "#403632"],
    gem: ["#fff0b3", "#e68a19", "#7a2809", "#1f0a06"],
    moon: ["#fff6db", "#d9c196", "#786145"],
    core: ["#26132b", "#0f0a14", "#3b1c2e"],
    day: "#e8a838",
    dayOpacity: 0.22,
    sectors: ["#b51d43", "#1d4d8f", "#6f298a"],
    sectorOpacity: 0.34,
    halos: ["#ff6b81", "#64a8ff", "#c77dff", "#ffd166"],
    rimBg: "#17131a",
    tickColor: "#d9be8b",
    starColor: "#ffe9b3",
    numeralStroke: "#140d14",
    ornamentFill: "#1f1624",
    innerFill: "#1e1424",
    pointerFill: "#201724",
    ornament: "lancet",
    innerOrnament: "tracery",
    pointer: "lancet",
    divider: "lead",
    stainedGlass: true
  },

  "art-deco": {
    label: "Nocturne Art Déco",
    font: '"Trebuchet MS", "Segoe UI", sans-serif',
    text: "#f5e2b0",
    footerText: "#d6ba78",
    footerBg: "#0c0b09f2",
    footerBorder: "#c4a35a",
    footerRadius: "4px",
    btnBg: "radial-gradient(circle at 35% 28%,#2d5c48,#143628 24%,#0b1f17 58%,#06120d 84%)",
    btnHover: "#1d4d39",
    btnBorder: "#d1b164",
    btnInset: "#4e8a70",
    metal: ["#4a3b1f", "#f2d894", "#8f7339", "#fff2c4", "#6b5324", "#d4b366", "#45351a", "#edd18a", "#634d22"],
    gem: ["#b8ffd8", "#149c63", "#07472c", "#041c11"],
    moon: ["#fff8e0", "#d9c79c", "#82704a"],
    core: ["#1a1815", "#080808", "#292318"],
    day: "#d4b157",
    dayOpacity: 0.16,
    sectors: ["#1f5946", "#1c2b4a", "#4a2e4d"],
    sectorOpacity: 0.26,
    halos: ["#4fd1a5", "#7aa7ff", "#d291ff", "#ffe082"],
    rimBg: "#0d0c0a",
    tickColor: "#e6c87a",
    starColor: "#f7e2a6",
    numeralStroke: "#0a0907",
    ornamentFill: "#14120e",
    innerFill: "#14120e",
    pointerFill: "#14120e",
    ornament: "deco",
    innerOrnament: "deco",
    pointer: "deco",
    divider: "deco",
    extraCss: `
      section span{text-transform:uppercase;letter-spacing:.1em;font-size:3.8cqw}
      strong{letter-spacing:.05em}
      footer{letter-spacing:.08em}
    `
  },

  astrolabe: {
    label: "Astrolabe Alchimique",
    font: "Georgia, serif",
    text: "#f0d9b5",
    footerText: "#8ac7b6",
    footerBg: "#0d1716ee",
    footerBorder: "#9e6d43",
    footerRadius: "20px",
    btnBg: "radial-gradient(circle at 35% 28%,#27695b,#144037 22%,#0b241f 56%,#061411 82%)",
    btnHover: "#1d574b",
    btnBorder: "#b57f50",
    btnInset: "#4a9484",
    metal: ["#38261a", "#d99b66", "#784e30", "#f0c18d", "#593822", "#b57a4a", "#362317", "#d4955e", "#52331f"],
    gem: ["#c9ffe8", "#24a889", "#0d4f41", "#061f1a"],
    moon: ["#f5ead3", "#bfb091", "#6b5d47"],
    core: ["#142926", "#091211", "#1e3b36"],
    day: "#cf914e",
    dayOpacity: 0.17,
    sectors: ["#7d392e", "#1c4247", "#4b3b5c"],
    sectorOpacity: 0.24,
    halos: ["#e88b6b", "#5cd6c8", "#b49bf0", "#f0be73"],
    rimBg: "#141c1a",
    tickColor: "#73b8a6",
    starColor: "#ebd0a2",
    numeralStroke: "#0d1413",
    ornamentFill: "#12211e",
    innerFill: "#12211e",
    pointerFill: "#172623",
    ornament: "astrolabe",
    innerOrnament: "astrolabe",
    pointer: "ruby",
    divider: "blade"
  },

  ossuaire: {
    label: "Ivoire & Cendre",
    font: '"Palatino Linotype", Georgia, serif',
    text: "#ebe6d8",
    footerText: "#b5bfb8",
    footerBg: "#141514f0",
    footerBorder: "#999282",
    footerRadius: "16px",
    btnBg: "radial-gradient(circle at 35% 28%,#3e4d49,#242e2c 22%,#151a19 56%,#0b0d0c 82%)",
    btnHover: "#32403c",
    btnBorder: "#a8a090",
    btnInset: "#698079",
    metal: ["#423f39", "#e6dec8", "#878072", "#f7f2e4", "#5c574d", "#bfb6a0", "#3d3a34", "#dfd7c1", "#575248"],
    gem: ["#dcfff5", "#4ec4a8", "#19574b", "#0a1f1c"],
    moon: ["#f2efe6", "#bfb9aa", "#6e6a60"],
    core: ["#212423", "#0e1010", "#2c3331"],
    day: "#bfb497",
    dayOpacity: 0.14,
    sectors: ["#5e4646", "#2c3d3b", "#453c4d"],
    sectorOpacity: 0.26,
    halos: ["#d9a7a7", "#7de8ce", "#b5a4d6", "#e6dec3"],
    rimBg: "#1a1917",
    tickColor: "#c9c2b2",
    starColor: "#e8e2d1",
    numeralStroke: "#121210",
    ornamentFill: "#1c1c1a",
    innerFill: "#1b1d1c",
    pointerFill: "#1c1c1a",
    ornament: "ossuary",
    innerOrnament: "beads",
    pointer: "ossuary",
    divider: "blade"
  },

  "cyber-noir": {
    label: "Néon Nocturne (Cadran)",
    font: '"Segoe UI", system-ui, -apple-system, sans-serif',
    text: "#e8f4ff",
    footerText: "#78dcff",
    footerBg: "#0b0e17eb",
    footerBorder: "#ff2a78",
    footerRadius: "8px",
    btnBg: "radial-gradient(circle at 35% 28%,#3b1933,#210e24 26%,#120a1a 60%,#0a0812 85%)",
    btnHover: "#5c1942",
    btnBorder: "#4fd8ff",
    btnInset: "#ff2a78",
    metal: ["#1b1f29", "#5b667d", "#2a3040", "#8492b0", "#1f2430", "#465066", "#161a24", "#697691", "#252b38"],
    gem: ["#ffd6e7", "#ff1e6b", "#850836", "#1c040e"],
    moon: ["#e8f8ff", "#7cd2f5", "#286485"],
    core: ["#141926", "#090b12", "#1d1429"],
    day: "#ffb347",
    dayOpacity: 0.14,
    sectors: ["#ff1e6b", "#00c8ff", "#9d4edd"],
    sectorOpacity: 0.2,
    halos: ["#ff2a78", "#00d4ff", "#b76bff", "#ffc14d"],
    rimBg: "#0d1018",
    tickColor: "#4fd8ff",
    starColor: "#a3e8ff",
    numeralStroke: "#080a10",
    ornamentFill: "#101522",
    innerFill: "#0f1420",
    pointerFill: "#141020",
    ornament: "hud",
    innerOrnament: "hud",
    pointer: "hud",
    divider: "hud",
    extraCss: `
      section span{text-transform:uppercase;letter-spacing:.12em;font-size:3.7cqw;color:#8ae2ff}
      strong{font-weight:600;letter-spacing:.04em;text-shadow:0 0 10px #4fd8ff55}
      footer{box-shadow:0 0 12px #ff2a7844,0 3px 8px #000b;letter-spacing:.06em}
      button{box-shadow:inset 0 0 4px #ff2a7888,0 0 6px #4fd8ff44,0 2px 4px #000}
    `
  }
};

export function getStyle(id) {
  return STYLES[id] ?? STYLES[DEFAULT_STYLE];
}

export function buildThemeCss(style) {
  return `
:host{color:${style.text};font:16px ${style.font};--reveal:${style.revealColor || "white"}}
footer{background:${style.footerBg};border-color:${style.footerBorder};border-radius:${style.footerRadius};color:${style.footerText}}
button{background:${style.btnBg};box-shadow:inset 0 0 3px ${style.btnInset},0 2px 4px #000;border-color:${style.btnBorder};font-family:${style.font}}
button:hover,button:focus-visible{background:${style.btnHover};color:white}
${style.extraCss || ""}
`;
}

function renderOuterOrnament(s) {
  switch (s.ornament) {
    case "thorns":
      return repeat(24, i => `<g transform="rotate(${i * 15} 200 200)" stroke="url(#metal)" fill="${s.ornamentFill}" stroke-width="1.3">
        <path d="M187 22L200 47L213 22L204 28L200 18L196 28Z"/>
      </g>`);
    case "crescents":
      return repeat(24, i => `<g transform="rotate(${i * 15} 200 200)" stroke="url(#metal)" fill="${s.ornamentFill}" stroke-width="1.3">
        <path d="M185 26A16 16 0 0 0 215 26A19 19 0 0 1 185 26Z"/>
        <circle cx="200" cy="36" r="2.4" fill="url(#metal)" stroke="none"/>
      </g>`);
    case "lancet":
      return repeat(24, i => `<g transform="rotate(${i * 15} 200 200)" stroke="url(#metal)" fill="${s.ornamentFill}" stroke-width="1.4">
        <path d="M184 24Q194 26 200 44Q206 26 216 24L210 21Q200 31 190 21Z"/>
        <circle cx="200" cy="28" r="2" fill="${s.tickColor}" stroke="none"/>
      </g>`);
    case "deco":
      return repeat(24, i => `<g transform="rotate(${i * 15} 200 200)" stroke="url(#metal)" fill="${s.ornamentFill}" stroke-width="1.4">
        <path d="M184 23H216L208 32H204L200 40L196 32H192Z"/>
      </g>`);
    case "astrolabe":
      return `<circle cx="200" cy="200" r="168" fill="none" stroke="${s.tickColor}" stroke-width=".9" stroke-dasharray="3 4" opacity=".65"/>
        ${repeat(24, i => `<g transform="rotate(${i * 15} 200 200)" stroke="url(#metal)" fill="${s.ornamentFill}" stroke-width="1.3">
          <path d="M192 22H208L203 37L200 42L197 37Z"/>
          <circle cx="200" cy="29" r="2.2" fill="${s.tickColor}" stroke="none"/>
        </g>`)}`;
    case "ossuary":
      return repeat(24, i => `<g transform="rotate(${i * 15} 200 200)" stroke="url(#metal)" fill="${s.ornamentFill}" stroke-width="1.4">
        <path d="M190 24L200 20L210 24L204 38L200 43L196 38Z"/>
        <path d="M200 24V38" stroke-width="1"/>
      </g>`);
    case "hud":
      return `<circle cx="200" cy="200" r="169" fill="none" stroke="${s.tickColor}" stroke-width="1.2" stroke-dasharray="14 6 3 6" opacity=".6"/>
        ${repeat(24, i => `<g transform="rotate(${i * 15} 200 200)">
          <path d="M193 25H207L204 31H196Z" fill="${i % 2 ? s.tickColor : s.footerBorder}" opacity=".75"/>
        </g>`)}`;
    default:
      return repeat(24, i => `<g transform="rotate(${i * 15} 200 200)" stroke="url(#metal)" fill="${s.ornamentFill}" stroke-width="1.5">
        <path d="M177 26Q195 24 200 42Q205 24 223 26Q207 31 200 47Q193 31 177 26Z"/>
      </g>`);
  }
}

function renderInnerOrnament(s) {
  switch (s.innerOrnament) {
    case "spikes":
      return repeat(24, i => `<g transform="rotate(${15 * i} 200 200)" stroke="url(#metal)" fill="${s.innerFill}" stroke-width="1.1">
        <path d="M192 103L200 87L208 103L200 109Z"/>
      </g>`);
    case "tracery":
      return repeat(24, i => `<g transform="rotate(${15 * i} 200 200)" stroke="url(#metal)" fill="${s.innerFill}" stroke-width="1.2">
        <path d="M188 104Q194 94 200 90Q206 94 212 104Q200 100 188 104Z"/>
      </g>`);
    case "deco":
      return `<circle cx="200" cy="200" r="110" fill="none" stroke="url(#metal)" stroke-width="1.4"/>
        ${repeat(12, i => `<g transform="rotate(${30 * i} 200 200)" stroke="url(#metal)" fill="${s.innerFill}" stroke-width="1.2">
          <path d="M191 103L200 90L209 103H204L200 97L196 103Z"/>
        </g>`)}`;
    case "astrolabe":
      return `<circle cx="200" cy="200" r="111" fill="none" stroke="${s.tickColor}" stroke-width="1" stroke-dasharray="2 3" opacity=".75"/>
        ${repeat(12, i => `<g transform="rotate(${30 * i} 200 200)" stroke="url(#metal)" fill="${s.innerFill}" stroke-width="1.1">
          <path d="M195 103L200 88L205 103Z"/>
        </g>`)}`;
    case "beads":
      return repeat(24, i => `<g transform="rotate(${15 * i} 200 200)" stroke="url(#metal)" fill="${s.innerFill}" stroke-width="1.2">
        <circle cx="200" cy="96" r="3.6"/>
      </g>`);
    case "hud":
      return `<circle cx="200" cy="200" r="111" fill="none" stroke="${s.tickColor}" stroke-width="1.4" stroke-dasharray="18 8 4 8" opacity=".8"/>
        <circle cx="200" cy="200" r="97" fill="none" stroke="${s.footerBorder}" stroke-width="1.2" stroke-dasharray="6 10" opacity=".75"/>`;
    default:
      return repeat(24, i => `<g transform="rotate(${15 * i} 200 200)" stroke="url(#metal)" fill="${s.innerFill}">
        <path d="M187 101Q198 104 200 90Q202 104 213 101Q200 111 187 101Z"/>
      </g>`);
  }
}

function renderPointer(s) {
  switch (s.pointer) {
    case "fang":
      return `<g stroke="url(#metal)" stroke-width="1.8" fill="${s.pointerFill}">
        <path d="M182 4L196 12L200 2L204 12L218 4L206 19L200 48L194 19Z"/>
        <path d="M200 6L207 17L200 38L193 17Z" fill="url(#ruby)"/>
      </g>`;
    case "deco":
      return `<g stroke="url(#metal)" stroke-width="2" fill="${s.pointerFill}">
        <path d="M178 6H222L212 16H207L200 40L193 16H188Z"/>
        <path d="M200 4L209 14L200 31L191 14Z" fill="url(#ruby)"/>
      </g>`;
    case "lancet":
      return `<g stroke="url(#metal)" stroke-width="2" fill="${s.pointerFill}">
        <path d="M180 9Q193 12 200 1Q207 12 220 9Q208 20 200 43Q192 20 180 9Z"/>
        <path d="M200 5L209 15L200 33L191 15Z" fill="url(#ruby)"/>
      </g>`;
    case "ossuary":
      return `<g stroke="url(#metal)" stroke-width="2" fill="${s.pointerFill}">
        <path d="M184 6L200 2L216 6L207 19L200 42L193 19Z"/>
        <path d="M200 6L207 15L200 31L193 15Z" fill="url(#ruby)"/>
      </g>`;
    case "hud":
      return `<g>
        <path d="M182 6H218L208 16H192Z" fill="${s.pointerFill}" stroke="${s.tickColor}" stroke-width="1.6"/>
        <path d="M191 12H209L200 37Z" fill="url(#ruby)" stroke="${s.footerBorder}" stroke-width="1.4"/>
      </g>`;
    default:
      return `<g stroke="url(#metal)" stroke-width="2" fill="${s.pointerFill}">
        <path d="M177 7Q196 10 200 1Q204 10 223 7Q206 16 200 41Q194 16 177 7Z"/>
        <path d="M200 4L208 13L200 31L192 13Z" fill="url(#ruby)"/>
      </g>`;
  }
}

function renderDividers(s) {
  return [90, 30, 330, 270].map(a => {
    if (s.divider === "deco") {
      return `<g transform="rotate(${a} 200 200)" fill="url(#metal)" stroke="#141008" stroke-width=".9">
        <path d="M197 24H203L201.5 101H198.5Z"/>
        <path d="M193 48H207L204 54H196ZM195 60H205L200 84Z"/>
      </g>`;
    }
    if (s.divider === "hud") {
      return `<g transform="rotate(${a} 200 200)">
        <path d="M200 26V100" stroke="${s.tickColor}" stroke-width="1.6" opacity=".85"/>
        <path d="M195 48H205M197 66H203" stroke="${s.footerBorder}" stroke-width="1.6"/>
      </g>`;
    }
    if (s.divider === "lead") {
      return `<g transform="rotate(${a} 200 200)" fill="url(#metal)" stroke="#120c14" stroke-width="1.3">
        <path d="M197 22H203L202 101H198Z"/>
        <path d="M200 44L208 66L200 88L192 66Z"/>
        <circle cx="200" cy="66" r="4" fill="${s.gem[1]}"/>
      </g>`;
    }
    return `<g transform="rotate(${a} 200 200)" fill="url(#metal)" stroke="#24171a">
      <path d="M198 24H202L201 101H199Z"/>
      <path d="M200 45L207 66L200 87L193 66Z"/>
      <path fill="#251e1c" d="M200 54L204 66L200 78L196 66Z"/>
    </g>`;
  }).join("");
}

function renderSun(s) {
  if (s.eclipseSun) {
    return `<g transform="translate(200 338)" fill="url(#ruby)" stroke="#38080e" stroke-width=".8">
      ${repeat(24, i => `<path transform="rotate(${i * 15})" d="M-2.6 -14L0 -${i % 2 ? 24 : 33}L2.6 -14Z"/>`)}
      <circle r="16" fill="url(#ruby)"/>
      <circle r="12.5" fill="#0d0407" stroke="#ff5e6c" stroke-width="1.2"/>
    </g>`;
  }
  return `<g transform="translate(200 338)" fill="url(#metal)" stroke="#38251a" stroke-width=".8">
    ${repeat(24, i => `<path transform="rotate(${i * 15})" d="M-2.6 -14L0 -${i % 2 ? 24 : 32}L2.6 -14Z"/>`)}
    <circle r="16"/>
    <circle r="12" fill="url(#moon)"/>
  </g>`;
}

export function buildClockSvg(style) {
  if (typeof style.renderSvg === "function") return style.renderSvg(style);

  const s = style;
  const stainedLines = s.stainedGlass
    ? `<g stroke="#140d14" stroke-width="1.6" opacity=".55">
        ${repeat(12, i => `<path transform="rotate(${i * 30} 200 200)" d="M200 24V104"/>`)}
        <circle cx="200" cy="200" r="142" fill="none"/>
      </g>`
    : "";

  return `
<defs>
<linearGradient id="metal" x2="85%" y2="100%">
${s.metal.map((c, i) => `<stop offset="${i / (s.metal.length - 1)}" stop-color="${c}"/>`).join("")}
</linearGradient>
<radialGradient id="ruby" cx=".35" cy=".28" r=".7">
<stop stop-color="${s.gem[0]}"/><stop offset=".22" stop-color="${s.gem[1]}"/><stop offset=".7" stop-color="${s.gem[2]}"/><stop offset="1" stop-color="${s.gem[3]}"/>
</radialGradient>
<radialGradient id="moon" cx=".34" cy=".27" r=".75">
<stop stop-color="${s.moon[0]}"/><stop offset=".7" stop-color="${s.moon[1]}"/><stop offset="1" stop-color="${s.moon[2]}"/>
</radialGradient>
<radialGradient id="core">
<stop stop-color="${s.core[0]}"/><stop offset=".84" stop-color="${s.core[1]}"/><stop offset="1" stop-color="${s.core[2]}"/>
</radialGradient>
</defs>
<g id="wheel">
<path d="M20 200A180 180 0 0 0 380 200Z" fill="${s.day}" fill-opacity="${s.dayOpacity}"/>
${s.sectors.map((color, i) => `<g transform="rotate(${i * 60 - 60} 200 200)">
<path d="M200 200L110 44.115A180 180 0 0 1 290 44.115Z" fill="${color}" fill-opacity="${s.sectorOpacity}"/>
<g fill="${s.starColor}">${repeat(12, j => `<path transform="translate(${151 + j * 37 % 99} ${48 + j * 23 % 39}) scale(${.35 + j % 3 * .17})" d="M0 -4L1 -1L4 0L1 1L0 4L-1 1L-4 0L-1 -1Z"/>`)}
<g stroke="#312220" stroke-width="1" fill="url(#moon)">
${i === 1 ? `<circle cx="200" cy="58" r="15"/><g stroke="none" fill="#564639" opacity=".22">${repeat(20, k => `<circle cx="${191 + k * 7 % 18}" cy="${49 + k * 13 % 19}" r="${.6 + k % 4 * .53}"/>`)}</g>` : `<path transform="translate(200 58) scale(${1 - i} 1)" d="M6 -15A16 16 0 1 0 6 15A17 17 0 0 1 6 -15"/>`}
</g><text x="200" y="91" font-family="${s.font}" font-size="16" stroke="${s.numeralStroke}" stroke-width="2" paint-order="stroke" text-anchor="middle">${"I".repeat(i + 1)}</text></g></g>`).join("")}
${stainedLines}
${renderSun(s)}
${renderDividers(s)}
<circle cx="200" cy="200" r="186" fill="none" stroke="${s.rimBg}" stroke-width="19"/>
${[176, 179, 193, 196].map(r => `<circle cx="200" cy="200" r="${r}" fill="none" stroke="url(#metal)" stroke-width="2.6"/>`).join("")}
${repeat(96, i => `<path transform="rotate(${i * 3.75} 200 200)" stroke="${s.tickColor}" stroke-width="${i % 4 ? 1 : 2.6}" d="M200 9v${i % 4 ? 5 : 10}"/>`)}
${renderOuterOrnament(s)}
</g>
<circle cx="200" cy="200" r="104" fill="url(#core)" stroke="url(#metal)" stroke-width="5"/>
<circle cx="200" cy="200" r="94" fill="none" stroke="url(#metal)" stroke-width="2"/>
${renderInnerOrnament(s)}
${renderPointer(s)}
`;
}
