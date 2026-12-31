import assert from "node:assert/strict";
import test from "node:test";
import { buildParts, formatTime, locate, previousStart } from "../parts.js";
import { STYLES, buildClockSvg } from "../styles.js";

test("3 nuits + 1 jour redonnent l'horloge d'origine", () => {
  const parts = buildParts(4, 1);
  assert.deepEqual(parts.map(p => formatTime(p.start)), ["18 h", "22 h", "02 h", "06 h"]);
  assert.deepEqual(parts.map(p => (p.mid % 360)), [300, 0, 60, 180]);
  assert.deepEqual(parts.map(p => p.name), ["Nuit", "Nuit", "Nuit", "Jour"]);
  assert.deepEqual([0, 1.99, 2, 5.99, 6, 17.99, 18, 21.99, 22].map(h => locate(parts, h * 60).index), [1, 1, 2, 2, 3, 3, 0, 0, 1]);
  assert.equal(formatTime(previousStart(parts, 0)), "06 h");
});

test("toutes les combinaisons couvrent 24 h sans trou et se dessinent dans tous les styles", () => {
  for (let total = 1; total <= 12; total++) for (let day = 0; day <= total; day++) {
    const parts = buildParts(total, day);
    assert.equal(parts.length, total);
    assert.equal(parts.filter(p => p.isDay).length, day);
    assert.equal(parts.at(-1).end - parts[0].start, 1440);
    parts.slice(1).forEach((p, i) => assert.equal(p.start, parts[i].end));
    for (let m = 0; m < 1440; m++) {
      const { index, now } = locate(parts, m);
      assert.ok(now >= parts[index].start && now < parts[index].end);
    }
    for (const [id, style] of Object.entries(STYLES)) {
      const svg = buildClockSvg(style, parts);
      assert.doesNotMatch(svg, /undefined|NaN/, id);
      for (const p of parts) assert.ok(svg.includes(`>${p.numeral}<`) || svg.includes(`>${p.numeral} ·`), `${id} ${p.numeral}`);
    }
  }
});

test("réglages hors limites et minutes", () => {
  assert.equal(buildParts(99, 0).length, 12);
  assert.equal(buildParts(0, 0).length, 1);
  assert.equal(buildParts(2, 8).every(p => p.isDay), true);
  assert.equal(formatTime(18 * 60 + 144), "20 h 24");
});
