// Full-screen artwork viewer: pinch / double-tap / wheel zoom up to 3x, drag to pan, swipe down or Esc to close.
const MAX = 3;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

export function createViewer(dialog, { reduceMotion = false } = {}) {
  const stage = dialog.querySelector("[data-dv-stage]");
  const pan = dialog.querySelector("[data-dv-pan]");
  const titleEl = dialog.querySelector("[data-dv-title]");
  const sidesEl = dialog.querySelector("[data-dv-sides]");
  const hintEl = dialog.querySelector("[data-dv-hint]");

  let sides = [];
  let sideIndex = 0;
  let s = 1;
  let tx = 0;
  let ty = 0;
  let sw = 0;
  let sh = 0;
  let bw = 0;
  let bh = 0;
  let dismissY = 0;
  const pointers = new Map();
  let pinch = null;
  let panFrom = null;
  let lastTap = { t: 0, x: 0, y: 0 };
  let tapStart = null;

  function measure() {
    const r = stage.getBoundingClientRect();
    sw = r.width;
    sh = r.height;
    const side = sides[sideIndex];
    if (!side) return;
    const aspect = side.w / side.h;
    bw = Math.min(sw * 0.98, sh * 0.98 * aspect);
    bh = bw / aspect;
    pan.style.width = `${bw}px`;
    pan.style.height = `${bh}px`;
  }

  function clampPan() {
    const mx = Math.max(0, (bw * s - sw) / 2);
    const my = Math.max(0, (bh * s - sh) / 2);
    tx = clamp(tx, -mx, mx);
    ty = clamp(ty, -my, my);
  }

  function apply(animate = false) {
    clampPan();
    pan.classList.toggle("is-anim", animate && !reduceMotion);
    pan.style.setProperty("--z", s.toFixed(3));
    pan.style.transform = `translate(${tx}px, ${ty + dismissY}px) translate(-50%, -50%) scale(${s})`;
    dialog.dataset.zoom = s.toFixed(2);
    const zin = dialog.querySelector("[data-dv-in]");
    const zout = dialog.querySelector("[data-dv-out]");
    zin.disabled = s >= MAX - 0.01;
    zout.disabled = s <= 1.01;
  }

  function zoomAt(ns, px, py, animate = false) {
    ns = clamp(ns, 1, MAX);
    tx = px - ((px - tx) * ns) / s;
    ty = py - ((py - ty) * ns) / s;
    s = ns;
    if (s === 1) {
      tx = 0;
      ty = 0;
    }
    apply(animate);
  }

  function rel(event) {
    const r = stage.getBoundingClientRect();
    return { x: event.clientX - r.left - r.width / 2, y: event.clientY - r.top - r.height / 2 };
  }

  function srcFor(side) {
    return side.xl ? `images/products/${side.file}-xl.webp` : `images/products/${side.file}.webp`;
  }

  function tipClass(h) {
    const side = h.tip || (h.x > 58 ? "left" : "right");
    return side === "right" ? "" : ` tip-${side}`;
  }

  // Above/below labels are centred on their dot; nudge them sideways if they would run off the screen.
  function keepTipOnScreen(tip, stageEl) {
    if (!tip) return;
    tip.style.removeProperty("--tip-shift");
    const r = tip.getBoundingClientRect();
    const bounds = stageEl.getBoundingClientRect();
    const pad = 8;
    let shift = 0;
    if (r.left < bounds.left + pad) shift = bounds.left + pad - r.left;
    else if (r.right > bounds.right - pad) shift = bounds.right - pad - r.right;
    if (shift) tip.style.setProperty("--tip-shift", `${shift}px`);
  }

  function renderSide() {
    const side = sides[sideIndex];
    s = 1;
    tx = ty = dismissY = 0;
    const dots = (side.hotspots || [])
      .map(
        (h, i) =>
          `<button type="button" class="dv-dot${tipClass(h)}" style="left:${h.x}%;top:${h.y}%" aria-expanded="false" aria-label="${h.label}"><span class="dv-dot-n" aria-hidden="true">${i + 1}</span><span class="dv-tip">${h.label}</span></button>`
      )
      .join("");
    pan.innerHTML = `<img class="dv-img" src="${srcFor(side)}" alt="${side.alt}" draggable="false" decoding="async">${dots}`;
    const img = pan.querySelector("img");
    img.addEventListener("error", () => {
      const fallback = `images/products/${side.file}.webp`;
      if (!img.src.endsWith(fallback)) img.src = fallback;
    });
    sidesEl.innerHTML = sides
      .map((x, i) => `<button type="button" data-dv-side="${i}" aria-pressed="${i === sideIndex}">${x.label}</button>`)
      .join("");
    sidesEl.hidden = sides.length < 2;
    titleEl.textContent = `${side.title}`;
    hintEl.textContent = side.hotspots && side.hotspots.length
      ? "Pinch to zoom · tap a dot · swipe down to close"
      : "Pinch to zoom · drag to move · swipe down to close";
    measure();
    apply();
  }

  function show(options) {
    sides = options.sides;
    sideIndex = Math.max(0, options.start || 0);
    if (!dialog.open) dialog.showModal();
    renderSide();
    dialog.querySelector("[data-dv-close]").focus({ preventScroll: true });
  }

  stage.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".dv-dot")) return;
    stage.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, rel(event));
    tapStart = { x: event.clientX, y: event.clientY, t: performance.now() };
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s, tx, ty, mx: (a.x + b.x) / 2, my: (a.y + b.y) / 2 };
      panFrom = null;
      dismissY = 0;
    } else if (pointers.size === 1) {
      panFrom = { x: event.clientX, y: event.clientY, tx, ty };
    }
  });

  stage.addEventListener("pointermove", (event) => {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, rel(event));
    if (pinch && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      const d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const mx = (a.x + b.x) / 2;
      const my = (a.y + b.y) / 2;
      const ns = clamp(pinch.s * (d / pinch.d), 1, MAX);
      s = ns;
      tx = mx - ((pinch.mx - pinch.tx) * ns) / pinch.s;
      ty = my - ((pinch.my - pinch.ty) * ns) / pinch.s;
      if (s <= 1.001) {
        tx = ty = 0;
      }
      apply();
      return;
    }
    if (panFrom && pointers.size === 1) {
      const dx = event.clientX - panFrom.x;
      const dy = event.clientY - panFrom.y;
      if (s > 1.02) {
        tx = panFrom.tx + dx;
        ty = panFrom.ty + dy;
        apply();
      } else if (Math.abs(dy) > Math.abs(dx) && dy > 0) {
        dismissY = dy;
        pan.style.opacity = String(clamp(1 - dy / 420, 0.4, 1));
        apply();
      }
    }
  });

  function endPointer(event) {
    if (!pointers.has(event.pointerId)) return;
    pointers.delete(event.pointerId);
    if (pinch && pointers.size < 2) {
      pinch = null;
      panFrom = null;
      if (pointers.size === 1) {
        const [id] = [...pointers.keys()];
        void id;
      }
      if (s < 1.05) {
        s = 1;
        tx = ty = 0;
        apply(true);
      }
      return;
    }
    if (pointers.size > 0) return;
    panFrom = null;
    if (dismissY > 0) {
      const far = dismissY > 110;
      dismissY = 0;
      pan.style.opacity = "";
      if (far) {
        dialog.close();
        return;
      }
      apply(true);
    }
    // double-tap / double-click zoom
    if (tapStart && event.type === "pointerup") {
      const moved = Math.hypot(event.clientX - tapStart.x, event.clientY - tapStart.y);
      const now = performance.now();
      if (moved < 10 && now - tapStart.t < 350) {
        if (now - lastTap.t < 320 && Math.hypot(event.clientX - lastTap.x, event.clientY - lastTap.y) < 40) {
          const p = rel(event);
          if (s > 1.2) zoomAt(1, 0, 0, true);
          else zoomAt(2.5, p.x, p.y, true);
          lastTap = { t: 0, x: 0, y: 0 };
        } else {
          lastTap = { t: now, x: event.clientX, y: event.clientY };
        }
      }
    }
    tapStart = null;
  }
  stage.addEventListener("pointerup", endPointer);
  stage.addEventListener("pointercancel", endPointer);

  stage.addEventListener(
    "wheel",
    (event) => {
      event.preventDefault();
      const p = rel(event);
      const k = event.ctrlKey ? 0.01 : 0.002;
      zoomAt(s * Math.exp(-event.deltaY * k), p.x, p.y);
    },
    { passive: false }
  );

  dialog.addEventListener("click", (event) => {
    if (event.target.closest("[data-dv-close]")) {
      dialog.close();
      return;
    }
    if (event.target.closest("[data-dv-in]")) {
      zoomAt(Math.min(MAX, s + 0.5), 0, 0, true);
      return;
    }
    if (event.target.closest("[data-dv-out]")) {
      zoomAt(Math.max(1, s - 0.5), 0, 0, true);
      return;
    }
    const side = event.target.closest("[data-dv-side]");
    if (side) {
      sideIndex = Number(side.dataset.dvSide);
      renderSide();
      dialog.querySelector(`[data-dv-side="${sideIndex}"]`)?.focus();
      return;
    }
    const dot = event.target.closest(".dv-dot");
    if (dot) {
      const on = !dot.classList.contains("is-on");
      pan.querySelectorAll(".dv-dot").forEach((d) => {
        d.classList.remove("is-on");
        d.setAttribute("aria-expanded", "false");
      });
      if (on) {
        dot.classList.add("is-on");
        dot.setAttribute("aria-expanded", "true");
        keepTipOnScreen(dot.querySelector(".dv-tip"), stage);
      }
    }
  });

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "+" || event.key === "=") zoomAt(Math.min(MAX, s + 0.5), 0, 0, true);
    else if (event.key === "-") zoomAt(Math.max(1, s - 0.5), 0, 0, true);
    else if (s > 1.02 && event.key.startsWith("Arrow") && !event.target.closest("button")) {
      const step = 60;
      if (event.key === "ArrowLeft") tx += step;
      if (event.key === "ArrowRight") tx -= step;
      if (event.key === "ArrowUp") ty += step;
      if (event.key === "ArrowDown") ty -= step;
      apply();
      event.preventDefault();
    }
  });

  window.addEventListener("resize", () => {
    if (!dialog.open) return;
    measure();
    apply();
  });
  dialog.addEventListener("close", () => {
    pointers.clear();
    pinch = panFrom = null;
    pan.style.opacity = "";
    pan.innerHTML = "";
  });

  return { show, get isOpen() { return dialog.open; } };
}
