// Drag-to-unzip for the Racing Work Jacket. The pull rides the centre seam; dragging it down
// reveals the "open" photo from the zipper outward in a V. Past ~60% it snaps open, else shut.
const ZX = 49.6; // zipper line, % of the photo width
const Y0 = 29.5; // pull at the collar, % of the photo height
const Y1 = 88; // pull at the hem
const SNAP = 0.6;

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;

export function mountZip(wrap, { reduceMotion = false, onChange = () => {} } = {}) {
  const open = wrap.querySelector("[data-zip-open]");
  const closedImg = wrap.querySelector("[data-zip-closed]");
  const ui = wrap.querySelector("[data-zip-ui]");
  const pull = wrap.querySelector("[data-zip-pull]");
  const chip = wrap.querySelector("[data-zip-chip]");
  if (!open || !ui || !pull || !chip) return null;

  let q = 0; // how far the pull has travelled, 0..1
  let f = 0; // 0 = V reveal, 1 = whole open photo
  let isOpen = false;
  let raf = 0;
  let drag = null;

  function paint() {
    const show = q > 0.004 || f > 0.004;
    open.style.visibility = show ? "visible" : "hidden";
    const w = lerp(0.5 + q * 29.5, 100, f);
    const ay = lerp(Y0 + (Y1 - Y0) * q, 130, f);
    const vh = lerp(Math.min(w * 1.1, ay), 0, f);
    open.style.clipPath = `polygon(${ZX - w}% 0%, ${ZX + w}% 0%, ${ZX + w}% ${ay - vh}%, ${ZX}% ${ay}%, ${ZX - w}% ${ay - vh}%)`;
    if (closedImg) closedImg.style.visibility = f >= 0.999 ? "hidden" : "";
    ui.style.top = `${Y0 + (Y1 - Y0) * q}%`;
    wrap.dataset.zip = f >= 0.999 ? "open" : q > 0.004 ? "moving" : "closed";
  }

  function label() {
    chip.textContent = isOpen ? "Zip up" : "Unzip";
    chip.setAttribute("aria-label", isOpen ? "Zip the jacket back up" : "Unzip the jacket");
    pull.setAttribute("aria-valuenow", String(isOpen ? 100 : Math.round(q * 100)));
    pull.setAttribute("aria-valuetext", isOpen ? "Unzipped" : q > 0.004 ? "Partly unzipped" : "Zipped");
  }

  function go(toOpen, instant = false) {
    cancelAnimationFrame(raf);
    const wasOpen = isOpen;
    isOpen = toOpen;
    const toQ = toOpen ? 1 : 0;
    const toF = toOpen ? 1 : 0;
    const fromQ = q;
    const fromF = f;
    stopHint();
    if (instant || reduceMotion || (fromQ === toQ && fromF === toF)) {
      q = toQ;
      f = toF;
      paint();
      label();
      if (wasOpen !== isOpen) onChange(isOpen);
      return;
    }
    const start = performance.now();
    const ms = toOpen ? 460 : 380;
    const tick = (now) => {
      const t = clamp((now - start) / ms, 0, 1);
      const e = 1 - Math.pow(1 - t, 3);
      q = lerp(fromQ, toQ, e);
      f = lerp(fromF, toF, toOpen ? e * e : e);
      paint();
      if (t < 1) raf = requestAnimationFrame(tick);
      else label();
    };
    raf = requestAnimationFrame(tick);
    label();
    if (wasOpen !== isOpen) onChange(isOpen);
  }

  function stopHint() {
    pull.classList.remove("is-hint");
    chip.classList.remove("is-hint");
  }

  function yPct(clientY) {
    const rect = wrap.getBoundingClientRect();
    return ((clientY - rect.top) / rect.height) * 100;
  }

  pull.addEventListener("pointerdown", (event) => {
    if (event.button > 0) return;
    event.preventDefault();
    event.stopPropagation();
    cancelAnimationFrame(raf);
    stopHint();
    pull.setPointerCapture(event.pointerId);
    drag = {
      id: event.pointerId,
      grab: yPct(event.clientY) - (Y0 + (Y1 - Y0) * q),
      startY: event.clientY,
      wasOpen: isOpen || f > 0.5,
      moved: false,
    };
    pull.classList.add("is-drag");
  });

  pull.addEventListener("pointermove", (event) => {
    if (!drag || event.pointerId !== drag.id) return;
    if (Math.abs(event.clientY - drag.startY) > 4) drag.moved = true;
    if (!drag.moved) return;
    q = clamp((yPct(event.clientY) - drag.grab - Y0) / (Y1 - Y0), 0, 1);
    f = drag.wasOpen ? clamp((q - 0.7) / 0.3, 0, 1) : 0;
    paint();
    pull.setAttribute("aria-valuenow", String(Math.round(q * 100)));
  });

  function release(event) {
    if (!drag || event.pointerId !== drag.id) return;
    const d = drag;
    drag = null;
    pull.classList.remove("is-drag");
    if (!d.moved) {
      go(!isOpen);
      return;
    }
    go(q >= SNAP);
  }
  pull.addEventListener("pointerup", release);
  pull.addEventListener("pointercancel", release);
  // Keep a drag on the pull from also flipping the photo or stepping to the next item.
  pull.addEventListener("touchstart", (event) => event.stopPropagation(), { passive: true });
  pull.addEventListener("touchend", (event) => event.stopPropagation(), { passive: true });

  pull.addEventListener("keydown", (event) => {
    const k = event.key;
    if (["ArrowDown", "ArrowRight", "PageDown", "End"].includes(k)) go(true);
    else if (["ArrowUp", "ArrowLeft", "PageUp", "Home"].includes(k)) go(false);
    else if (k === "Enter" || k === " ") go(!isOpen);
    else return;
    event.preventDefault();
    event.stopPropagation();
  });

  chip.addEventListener("click", (event) => {
    event.stopPropagation();
    go(!isOpen);
  });

  if (reduceMotion) stopHint();
  paint();
  label();
  return { go, get isOpen() { return isOpen; } };
}
