import { DEFAULT_STYLE, STYLES, buildClockSvg, buildThemeCss, getStyle } from "./styles.js";

const MODULE_ID = "requiem-clock";
let applyStyle = null;

Hooks.once("init", () => {
  game.settings.register(MODULE_ID, "style", {
    name: "Style graphique",
    hint: "Choisissez l’apparence du cadran de l’Horloge des Damnés.",
    scope: "client",
    config: true,
    type: String,
    choices: Object.fromEntries(Object.entries(STYLES).map(([id, style]) => [id, style.label])),
    default: DEFAULT_STYLE,
    onChange: value => applyStyle?.(value)
  });
});

Hooks.once("ready", () => {
  const host = document.createElement("requiem-clock");
  document.body.append(host);
  const root = host.attachShadow({ mode: "open" });
  const key = "requiem-clock." + game.world.id + "." + game.user.id;
  const phases = ["Crépuscule", "Cœur de nuit", "Avant l’aube", "Jour"];
  const starts = [-6, -2, 2, 6, 18, 22, 26, 30];

  root.innerHTML = `
<style id="base-style">
:host{all:initial;position:fixed;z-index:95;left:100px;top:90px;width:min(362px,94vw,80vh);user-select:none;pointer-events:auto}
article{padding:10px}
footer{border:1px solid;box-shadow:0 3px 8px #0009;padding:3px 20px 6px;width:fit-content;margin:auto;text-align:center;font-size:13px}
.reduce{position:absolute;right:9px;top:9px;z-index:2}
main{cursor:grab;touch-action:none;position:relative;display:grid;place-items:center;container-type:inline-size}
main:active{cursor:grabbing}
main:before{content:"";position:absolute;inset:1%;border-radius:50%;background:radial-gradient(closest-side,transparent 45%,var(--light) 72%,transparent);opacity:0;pointer-events:none;z-index:1}
span{display:block}
@media(prefers-reduced-motion:no-preference){
main.pulse:before{animation:halo 1.3s ease-out}
main.pulse span{animation:reveal 1.3s ease-out}
}
@keyframes halo{0%,18%{opacity:0;transform:scale(.88)}42%{opacity:.52}100%{opacity:0;transform:scale(1.05)}}
@keyframes reveal{0%{opacity:0;transform:translateY(4px)}42%{opacity:1;color:var(--reveal,white);text-shadow:0 0 10px var(--light);transform:translateY(0)}100%{text-shadow:0 0 0 transparent}}
button{color:inherit;cursor:pointer;border:1px solid;border-radius:50%;width:32px;height:32px;font-size:22px;line-height:1;padding:0}
svg{display:block;width:100%;filter:drop-shadow(0 3px 4px #000)}
#wheel{transition:transform .75s cubic-bezier(.22,.72,.24,1);transform-origin:200px 200px}
@media(prefers-reduced-motion:reduce){#wheel{transition:none}}
section{position:absolute;text-align:center;width:47%;font-size:4.7cqw}
strong{font-size:9cqw;font-weight:normal;display:block;font-variant-numeric:tabular-nums}
nav{display:flex;justify-content:center;gap:4cqw;margin-top:2cqw}
nav button{width:10cqw;height:10cqw;font-size:7cqw}
:host(.mini){width:142px}
:host(.mini) article{padding:0;background:none;border:none;box-shadow:none}
:host(.mini) :is(.reduce,nav,footer){display:none}
:host(.mini) main{cursor:pointer;touch-action:none}
:host(.mini) section{font-size:12px}
:host(.mini) section span{font-size:11px;letter-spacing:normal}
:host(.mini) strong{font-size:19px}
</style>
<style id="theme-style"></style>
<article><button class="reduce" title="Réduire" aria-label="Réduire">−</button>
<main><svg viewBox="0 0 400 400" aria-hidden="true"></svg><section aria-live="polite"><span></span><strong></strong>
${game.user.isGM ? '<nav><button title="Phase précédente · Maj pour −1 h" aria-label="Phase précédente">‹</button><button title="Phase suivante · Maj pour +1 h" aria-label="Phase suivante">›</button></nav>' : ""}
</section></main><footer></footer></article>`;

  const $ = s => root.querySelector(s);
  let angle, last, phase, busy = false;
  let currentStyle = getStyle(DEFAULT_STYLE);

  applyStyle = id => {
    currentStyle = getStyle(id);
    host.dataset.style = id in STYLES ? id : DEFAULT_STYLE;
    $("#theme-style").textContent = buildThemeCss(currentStyle);
    $("svg").innerHTML = buildClockSvg(currentStyle);
    const wheel = $("#wheel");
    if (wheel && angle !== undefined) {
      wheel.style.transition = "none";
      wheel.style.transform = "rotate(" + angle + "deg)";
      void wheel.offsetWidth;
      wheel.style.transition = "";
    }
  };

  function seconds() {
    const c = game.time.components;
    if (c && [c.hour, c.minute, c.second].every(Number.isFinite))
      return ((c.hour % 24) * 3600 + (c.minute % 60) * 60 + c.second % 60 + 86400) % 86400;
    return (game.time.worldTime % 86400 + 86400) % 86400;
  }

  function refresh() {
    const s = seconds(), h = s / 3600;
    const i = starts.findLastIndex(t => t <= h);
    const fmt = n => String(Math.floor(n)).padStart(2, "0");
    $("span").textContent = phases[i % 4];
    $("strong").textContent = fmt(h) + ":" + fmt(s / 60 % 60);
    $("footer").textContent = "✦   " + fmt((starts[i] + 24) % 24) + " h  —  " + fmt(starts[i + 1] % 24) + " h   ✦";
    const now = game.time.worldTime;
    const next = i % 4;
    const target = [60, 0, -60, -180][next];
    if (phase === undefined) angle = target;
    else if (next !== phase) {
      const forward = now >= last;
      const distance = ((target - angle) % 360 + 360) % 360;
      angle += forward ? distance - 360 : distance;
      const dial = $("main");
      dial.style.setProperty("--light", currentStyle.halos[next]);
      dial.classList.remove("pulse");
      void dial.offsetWidth;
      dial.classList.add("pulse");
    }
    phase = next;
    last = now;
    host.dataset.phase = String(next);
    const wheel = $("#wheel");
    if (wheel) wheel.style.transform = "rotate(" + angle + "deg)";
  }

  root.querySelectorAll("nav button").forEach((b, index) => b.onclick = async e => {
    if (!game.user.isGM || busy) return;
    const s = seconds(), i = starts.findLastIndex(t => t * 3600 <= s);
    const delta = e.shiftKey ? (index ? 3600 : -3600) : starts[i + (index ? 1 : -1)] * 3600 - s;
    busy = true;
    try { await game.time.advance(delta); refresh(); }
    catch (error) { console.error(error); ui.notifications.error("Impossible de modifier le temps du monde."); }
    finally { busy = false; }
  });

  const mini = () => host.classList.contains("mini");
  let prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(key)) || {}; } catch {}

  function place() {
    const [x, y] = prefs[mini() ? "small" : "large"] ?? [mini() ? innerWidth - 165 : 100, mini() ? 16 : 90];
    host.style.left = Math.max(0, Math.min(innerWidth - host.offsetWidth, x)) + "px";
    host.style.top = Math.max(0, Math.min(innerHeight - host.offsetHeight, y)) + "px";
  }

  function toggle(value) {
    prefs.mini = value;
    host.classList.toggle("mini", value);
    $("main").title = value ? "Agrandir ou faire glisser" : "";
    $("main").tabIndex = value ? 0 : -1;
    place(); save();
  }

  function save() { try { localStorage.setItem(key, JSON.stringify(prefs)); } catch {} }

  $(".reduce").onclick = () => toggle(true);
  $("main").onkeydown = e => { if (mini() && ["Enter", " "].includes(e.key)) toggle(false); };

  for (const el of [$("main")]) {
    el.onpointerdown = e => {
      if (e.button || e.target.closest("button")) return;
      el.setPointerCapture(e.pointerId);
      const x = host.offsetLeft, y = host.offsetTop;
      let moved = false;
      el.onpointermove = p => {
        const dx = p.clientX - e.clientX, dy = p.clientY - e.clientY;
        if (!moved && Math.hypot(dx, dy) < 4) return;
        moved = true;
        prefs[mini() ? "small" : "large"] = [x + dx, y + dy]; place();
      };
      el.onpointerup = el.onpointercancel = p => {
        el.onpointermove = el.onpointerup = el.onpointercancel = null;
        if (!moved && mini() && p.type === "pointerup") toggle(false);
        else save();
      };
    };
  }

  window.addEventListener("resize", place);
  Hooks.on("updateWorldTime", refresh);
  applyStyle(game.settings.get(MODULE_ID, "style"));
  toggle(!!prefs.mini);
  refresh();
});
