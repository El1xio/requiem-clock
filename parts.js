const DAWN = 6 * 60, DUSK = 18 * 60, FULL = 24 * 60;
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

export function formatTime(minutes) {
  const m = ((Math.floor(minutes) % FULL) + FULL) % FULL;
  const rest = m % 60;
  return `${String(Math.floor(m / 60)).padStart(2, "0")} h${rest ? " " + String(rest).padStart(2, "0") : ""}`;
}

/**
 * Découpe 24 h en parties numérotées depuis le crépuscule. Jour de 6 h à 18 h, nuit de 18 h à 6 h ;
 * s'il n'y a que des parties de jour ou que des parties de nuit, elles couvrent les 24 h.
 * start et end sont en minutes et se suivent sans repasser par 0 ; minuit est en haut du cadran (0°).
 */
export function buildParts(total, day) {
  const count = Math.min(12, Math.max(1, Math.round(total) || 1));
  const days = Math.min(count, Math.max(0, Math.round(day) || 0));
  const nights = count - days;
  const length = days && nights ? FULL / 2 : FULL;
  const split = (n, base, isDay) => Array.from({ length: n }, (_, k) => {
    const start = base + Math.round(k * length / n), end = base + Math.round((k + 1) * length / n);
    const t = (k + .5) / n;
    return {
      isDay, start, end,
      from: start / 4, span: (end - start) / 4, mid: (start + end) / 8,
      tone: isDay ? 3 : Math.floor(t * 3),
      moon: Math.abs(t - .5) < 1 / 6 ? 0 : t < .5 ? 1 : -1 // 0 = pleine lune, ±1 = croissant
    };
  });
  return [...split(nights, DUSK, false), ...split(days, nights ? DAWN + FULL : DAWN, true)]
    .map((p, i) => ({ ...p, i, numeral: ROMAN[i], name: p.isDay ? "Jour" : "Nuit" }));
}

/** Partie en cours, et la même heure exprimée dans l'échelle continue des parties. */
export function locate(parts, minutes) {
  const now = minutes < parts[0].start ? minutes + FULL : minutes;
  return { now, index: parts.findLastIndex(p => p.start <= now) };
}

export function previousStart(parts, index) {
  return index ? parts[index - 1].start : parts.at(-1).start - FULL;
}
