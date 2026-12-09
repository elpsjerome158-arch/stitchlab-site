import { findProduct, priceLabel, products, XL_FILES } from "./products.js";
import { mountZip } from "./zip.js";
import { createViewer } from "./detail.js";

const tabs = [
  { id: "all", label: "All" },
  { id: "shirts", label: "Shirts" },
  { id: "pants", label: "Pants" },
  { id: "jackets", label: "Jackets" },
  { id: "hats", label: "Hats" },
];

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function picture(image, alt, { eager = false, sizes = "280px" } = {}) {
  if (!image) return "";
  const load = eager ? 'fetchpriority="high"' : 'loading="lazy"';
  return `<picture>
    <source type="image/webp" srcset="images/products/${image.file}-sm.webp 480w, images/products/${image.file}.webp ${image.w}w" sizes="${sizes}">
    <img src="images/products/${image.file}.png" alt="${escapeHtml(alt)}" width="${image.w}" height="${image.h}" ${load} decoding="async">
  </picture>`;
}

function shopHref(product, shopUrl, productUrls, { size, variant } = {}) {
  const specific = (productUrls && productUrls[product.id]) || product.url || "";
  const base = specific.trim() || shopUrl;
  if (!/^https?:\/\//i.test(base)) return base;
  const url = new URL(base);
  if (size) url.searchParams.set("size", size);
  if (variant) url.searchParams.set("variant", variant);
  return url.toString();
}

export function initRack({ shopUrl, productUrls }) {
  const root = document.querySelector("[data-rack]");
  const panel = document.querySelector("#product-panel");
  if (!root || !panel) return;

  const tablist = root.querySelector("[data-tabs]");
  const row = root.querySelector("[data-row]");
  const rail = root.querySelector("[data-rail]");
  const shelf = root.querySelector("[data-shelf]");
  const focus = root.querySelector("[data-focus]");
  const stage = root.querySelector("[data-stage]");

  let filter = "all";
  let line = "all";
  let mode = "rack";
  const BTB_TAG = "By The Blood · Very limited";
  const lineSwitch = root.querySelector("[data-line-switch]");
  const btbNote = root.querySelector("[data-btb-note]");
  let index = 0;
  let variantIndex = 0;
  let view = "front";
  let size = "";
  let lastTrigger = null;
  let touchX = 0;
  let touchInPhoto = false;
  let zipState = null;
  let zipOpen = false;
  const viewer = createViewer(document.querySelector("[data-detail-viewer]"), { reduceMotion });

  // Entries are one per product; the By The Blood view lists one entry per red variant.
  function list() {
    const entries = [];
    products.forEach((product) => {
      if (filter !== "all" && product.collection !== filter) return;
      if (line === "by-the-blood") {
        product.variants.forEach((variant, i) => {
          if (variant.line === "by-the-blood") entries.push({ product, variant: i });
        });
      } else {
        entries.push({ product, variant: 0 });
      }
    });
    return entries;
  }

  function currentEntry() {
    const items = list();
    return items[index] || items[0];
  }

  function current() {
    const entry = currentEntry();
    return entry ? entry.product : undefined;
  }

  function isBtb(variant) {
    return Boolean(variant && variant.line === "by-the-blood");
  }

  function btbBadge(variant, extra = "") {
    if (!isBtb(variant)) return "";
    return `<span class="btb-badge${extra}">${BTB_TAG}</span>`;
  }

  function renderLineSwitch() {
    if (lineSwitch) {
      lineSwitch.querySelectorAll("[data-line]").forEach((btn) => {
        const on = btn.dataset.line === line;
        btn.setAttribute("aria-pressed", String(on));
        btn.classList.toggle("is-on", on);
      });
    }
    if (btbNote) btbNote.hidden = line !== "by-the-blood";
  }

  // Some pieces (the art tees) show their back print first in the rack and when opened.
  function startViewOf(product, variant) {
    const v = product && product.startView;
    return v && variant && variant.images[v] ? v : "front";
  }

  function variantOf(product) {
    return product.variants[Math.min(variantIndex, product.variants.length - 1)];
  }

  function imageOf(product) {
    const variant = variantOf(product);
    return variant.images[view] || variant.images.front;
  }

  function displayName(product) {
    return variantOf(product).label || product.name;
  }

  function renderTabs() {
    tablist.innerHTML = tabs
      .map((tab, i) => {
        const selected = tab.id === filter;
        return `<button type="button" class="rack-tab${selected ? " is-on" : ""}" role="tab" id="tab-${tab.id}" data-tab="${tab.id}" aria-selected="${selected}" aria-controls="rack-stage" tabindex="${selected ? "0" : "-1"}">${tab.label}</button>`;
      })
      .join("");
  }

  function renderRack() {
    const items = list();
    row.innerHTML = items
      .map((entry) => {
        const product = entry.product;
        const variant = product.variants[entry.variant];
        const image = variant.images[startViewOf(product, variant)] || variant.images.front;
        const name = variant.label || product.name;
        const label = `${name}, ${priceLabel(product)}${isBtb(variant) ? `, ${BTB_TAG}` : ""}`;
        return `<button type="button" class="rack-item${isBtb(variant) ? " is-btb" : ""}" data-open="${product.id}" data-variant-index="${entry.variant}" data-shape="${product.shape}" data-hang="${product.hang}" aria-label="${escapeHtml(label)}">
          <span class="rack-photo">${picture(image, "", { sizes: "(max-width: 700px) 46vw, 240px" })}</span>
          ${btbBadge(variant, " btb-badge-card")}
          <span class="rack-label"><span>${escapeHtml(name)}</span><span>${escapeHtml(priceLabel(product))}</span></span>
        </button>`;
      })
      .join("");
    const hatsOnly = items.length > 0 && items.every((product) => product.shape === "cap");
    const anyCap = items.some((product) => product.shape === "cap");
    rail.hidden = hatsOnly;
    shelf.hidden = !anyCap;
    row.classList.remove("is-in");
    if (!reduceMotion) {
      requestAnimationFrame(() => row.classList.add("is-in"));
    }
  }

  function renderFocus() {
    const product = current();
    if (!product) return;
    const variant = variantOf(product);
    if (!variant.images[view]) view = "front";
    const photo = focus.querySelector("[data-photo]");
    const sizes = "(max-width: 700px) 80vw, 460px";
    const faceIds = product.views.map((item) => item.id).filter((id) => variant.images[id]);
    const flipped = faceIds.length > 1 && view === faceIds[1];
    const faces = faceIds.slice(0, 2).map((id, i) => {
      const alt = `${displayName(product)}, ${id} view`;
      let inner = picture(variant.images[id], alt, { eager: i === 0, sizes });
      if (id === "front" && variant.images.open) {
        inner = `<div class="zip-wrap" data-zip-wrap>
          ${inner.replace("<picture>", "<picture data-zip-closed>")}
          <div class="zip-open" data-zip-open aria-hidden="true">${picture(variant.images.open, "", { eager: true, sizes })}</div>
          <div class="zip-ui" data-zip-ui>
            <div class="zip-pull is-hint" data-zip-pull role="slider" tabindex="0" aria-label="Zipper pull. Drag down to unzip" aria-orientation="vertical" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>
            <button type="button" class="zip-chip is-hint" data-zip-chip>Unzip</button>
          </div>
        </div>`;
      }
      const hidden = flipped ? i === 0 : i === 1;
      return `<div class="face${i === 1 ? " face-b" : ""}" data-face="${id}" ${hidden ? 'aria-hidden="true" inert' : ""}>${inner}</div>`;
    });
    photo.innerHTML = `<div class="flip"><div class="flip-inner${flipped ? " is-back" : ""}">${faces.join("")}</div></div>`;
    zipState = null;
    zipOpen = false;
    const zipWrap = photo.querySelector("[data-zip-wrap]");
    if (zipWrap) {
      zipState = mountZip(zipWrap, {
        reduceMotion,
        onChange: (value) => {
          zipOpen = value;
        },
      });
    }
    photo.dataset.shape = product.shape;
    focus.querySelector("[data-name]").textContent = displayName(product);
    focus.querySelector("[data-price]").textContent = priceLabel(product);
    const focusTag = focus.querySelector("[data-btb-tag]");
    if (focusTag) {
      focusTag.hidden = !isBtb(variant);
      focusTag.textContent = BTB_TAG;
    }

    const toggle = focus.querySelector("[data-views]");
    toggle.innerHTML = product.views
      .map((item) => {
        const available = Boolean(variant.images[item.id]);
        const pressed = view === item.id;
        return `<button type="button" data-view="${item.id}" aria-pressed="${pressed}" ${available ? "" : "disabled"}>${item.label}</button>`;
      })
      .join("");

    const tags = focus.querySelector("[data-tags]");
    tags.hidden = product.variants.length < 2;
    tags.innerHTML = product.variants
      .map((item, i) => {
        return `<button type="button" class="hang-tag${i === variantIndex ? " is-on" : ""}" data-variant="${i}" aria-label="${escapeHtml(item.name)}" aria-pressed="${i === variantIndex}">
          <span class="hang-string" aria-hidden="true"></span>
          <span class="hang-card" style="--swatch:${item.swatch}"><img src="images/logos/wide-caps-cream.svg" alt=""></span>
        </button>`;
      })
      .join("");
  }

  function viewIds(product, variant) {
    return product.views.map((item) => item.id).filter((id) => variant.images[id]);
  }

  // Flip to the other face without rebuilding the photo, and keep the FRONT/BACK pill in step.
  function setView(next) {
    const product = current();
    if (!product) return;
    const variant = variantOf(product);
    if (!variant.images[next] || next === view) return;
    view = next;
    const ids = viewIds(product, variant);
    const flipped = ids.length > 1 && view === ids[1];
    const inner = focus.querySelector(".flip-inner");
    if (inner) inner.classList.toggle("is-back", flipped);
    focus.querySelectorAll("[data-face]").forEach((face) => {
      const hide = face.dataset.face !== view;
      face.toggleAttribute("inert", hide);
      face.setAttribute("aria-hidden", String(hide));
    });
    focus.querySelectorAll("[data-views] [data-view]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.view === view));
    });
  }

  function openDetail() {
    const product = current();
    if (!product) return;
    const variant = variantOf(product);
    const ids = viewIds(product, variant);
    const sides = ids.map((id) => {
      const label = (product.views.find((item) => item.id === id) || {}).label || id;
      const image = id === "front" && zipOpen && variant.images.open ? variant.images.open : variant.images[id];
      return {
        id,
        label,
        file: image.file,
        w: image.w,
        h: image.h,
        xl: XL_FILES.has(image.file),
        title: `${displayName(product)} · ${label}${id === "front" && zipOpen ? " · unzipped" : ""}`,
        alt: `${displayName(product)}, ${label.toLowerCase()} view, full size`,
        hotspots: (variant.hotspots && variant.hotspots[id]) || [],
      };
    });
    const start = Math.max(0, ids.includes("back") ? ids.indexOf("back") : ids.indexOf(view));
    viewer.show({ sides, start });
  }

  function renderPanel() {
    const product = current();
    if (!product) return;
    const variant = variantOf(product);
    if (!variant.images[view]) view = "front";
    const image = imageOf(product);
    panel.querySelector("[data-photo]").innerHTML = picture(image, `${displayName(product)}, ${view}`, {
      eager: true,
      sizes: "(max-width: 800px) 92vw, 560px",
    });
    const kicker = panel.querySelector("[data-kicker]");
    kicker.textContent = isBtb(variant)
      ? "By The Blood · Very limited"
      : product.preorder
        ? "God Speed — Collection 01 · Preorder"
        : "God Speed — Collection 01";
    kicker.classList.toggle("kicker-btb", isBtb(variant));
    panel.querySelector("[data-name]").textContent = displayName(product);
    panel.querySelector("[data-price]").textContent = priceLabel(product);
    panel.querySelector("[data-desc]").textContent = product.description;

    panel.querySelector("[data-views]").innerHTML = product.views
      .map((item) => {
        const available = Boolean(variant.images[item.id]);
        return `<button type="button" data-view="${item.id}" aria-pressed="${view === item.id}" ${available ? "" : "disabled"}>${item.label}</button>`;
      })
      .join("");

    const swatches = panel.querySelector("[data-swatches]");
    swatches.hidden = product.variants.length < 2;
    swatches.innerHTML = product.variants
      .map(
        (item, i) =>
          `<button type="button" class="swatch${i === variantIndex ? " is-on" : ""}" data-variant="${i}" aria-label="${escapeHtml(item.name)}" aria-pressed="${i === variantIndex}"><span style="background:${item.swatch}"></span>${escapeHtml(item.name)}</button>`
      )
      .join("");

    const sizes = panel.querySelector("[data-sizes]");
    if (!size || !product.sizes.includes(size)) size = product.sizes[0];
    sizes.innerHTML = product.sizes
      .map(
        (item) =>
          `<label class="size-opt"><input type="radio" name="size" value="${escapeHtml(item)}" ${item === size ? "checked" : ""}><span>${escapeHtml(item)}</span></label>`
      )
      .join("");

    const href = shopHref(product, shopUrl, productUrls, { size, variant: variant.id });
    panel.querySelectorAll("[data-shop]").forEach((link) => {
      link.href = href;
      if (/^https?:\/\//i.test(href)) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      } else {
        link.removeAttribute("target");
      }
    });
  }

  function showRack() {
    mode = "rack";
    focus.hidden = true;
    row.hidden = false;
    root.querySelector(".rack-scroll").hidden = false;
    stage.classList.remove("is-focused");
    if (lastTrigger && root.contains(lastTrigger)) lastTrigger.focus();
  }

  // Put the collection tabs (and the top of the focus view) just below the fixed header.
  function scrollRackIntoView() {
    const header = document.querySelector(".site-header");
    const headerH = header ? header.getBoundingClientRect().height : 68;
    const anchor = root.querySelector("[data-collection-title]") || tablist;
    const top = anchor.getBoundingClientRect().top + window.scrollY - headerH - 12;
    window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
  }

  function showFocus(id, preferredVariant = null) {
    const items = list();
    let found = preferredVariant == null ? -1 : items.findIndex((entry) => entry.product.id === id && entry.variant === preferredVariant);
    if (found < 0) found = items.findIndex((entry) => entry.product.id === id);
    index = found >= 0 ? found : 0;
    variantIndex = items[index] ? items[index].variant : 0;
    view = items[index] ? startViewOf(items[index].product, items[index].product.variants[variantIndex]) : "front";
    size = "";
    mode = "focus";
    focus.hidden = false;
    row.hidden = true;
    root.querySelector(".rack-scroll").hidden = true;
    stage.classList.add("is-focused");
    renderFocus();
    scrollRackIntoView();
    focus.querySelector("[data-close]").focus({ preventScroll: true });
  }

  function step(direction) {
    const items = list();
    if (!items.length) return;
    const leave = direction > 0 ? "is-leave-left" : "is-leave-right";
    const frame = focus.querySelector("[data-photo]");
    const apply = () => {
      index = (index + direction + items.length) % items.length;
      variantIndex = items[index].variant;
      view = startViewOf(items[index].product, items[index].product.variants[variantIndex]);
      size = "";
      renderFocus();
      frame.classList.remove(leave);
    };
    if (reduceMotion) {
      apply();
      return;
    }
    frame.classList.add(leave);
    window.setTimeout(apply, 280);
  }

  function setFilter(next) {
    filter = next;
    mode = "rack";
    focus.hidden = true;
    row.hidden = false;
    root.querySelector(".rack-scroll").hidden = false;
    stage.classList.remove("is-focused");
    renderTabs();
    renderRack();
  }

  function openPanel() {
    renderPanel();
    if (!panel.open) panel.showModal();
  }

  tablist.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-tab]");
    if (!tab) return;
    setFilter(tab.dataset.tab);
  });

  tablist.addEventListener("keydown", (event) => {
    const currentTab = event.target.closest("[data-tab]");
    if (!currentTab) return;
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (!keys.includes(event.key)) return;
    event.preventDefault();
    const buttons = [...tablist.querySelectorAll("[data-tab]")];
    let next = buttons.indexOf(currentTab);
    if (event.key === "ArrowRight") next = (next + 1) % buttons.length;
    if (event.key === "ArrowLeft") next = (next - 1 + buttons.length) % buttons.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = buttons.length - 1;
    buttons[next].focus();
    setFilter(buttons[next].dataset.tab);
  });

  function setLine(next) {
    line = next;
    mode = "rack";
    focus.hidden = true;
    row.hidden = false;
    root.querySelector(".rack-scroll").hidden = false;
    stage.classList.remove("is-focused");
    renderLineSwitch();
    renderRack();
  }

  lineSwitch?.addEventListener("click", (event) => {
    const btn = event.target.closest("[data-line]");
    if (!btn || btn.dataset.line === line) return;
    setLine(btn.dataset.line);
  });

  row.addEventListener("click", (event) => {
    const item = event.target.closest("[data-open]");
    if (!item) return;
    lastTrigger = item;
    showFocus(item.dataset.open, Number(item.dataset.variantIndex || 0));
  });

  focus.addEventListener("click", (event) => {
    if (event.target.closest("[data-close]")) {
      showRack();
      return;
    }
    if (event.target.closest("[data-prev]")) {
      step(-1);
      return;
    }
    if (event.target.closest("[data-next]")) {
      step(1);
      return;
    }
    const viewButton = event.target.closest("[data-view]");
    if (viewButton && !viewButton.disabled) {
      setView(viewButton.dataset.view);
      return;
    }
    const tag = event.target.closest("[data-variant]");
    if (tag) {
      variantIndex = Number(tag.dataset.variant);
      const product = current();
      if (!variantOf(product).images[view]) view = "front";
      renderFocus();
      focus.querySelector(`[data-variant="${variantIndex}"]`)?.focus();
      return;
    }
    if (event.target.closest("[data-detail]")) {
      openDetail();
      return;
    }
    if (event.target.closest("[data-zoom]")) openPanel();
  });

  // Swipe on the photo flips front/back. Swipes elsewhere still step to the next item.
  const photoEl = focus.querySelector("[data-photo]");
  let swipe = null;
  photoEl.addEventListener("pointerdown", (event) => {
    if (event.target.closest("[data-zip-ui]") || (event.pointerType === "mouse" && event.button !== 0)) return;
    swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  photoEl.addEventListener("pointerup", (event) => {
    if (!swipe || swipe.id !== event.pointerId) return;
    const dx = event.clientX - swipe.x;
    const dy = event.clientY - swipe.y;
    swipe = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
    const product = current();
    if (!product) return;
    const ids = viewIds(product, variantOf(product));
    if (ids.length < 2) return;
    setView(view === ids[0] ? ids[1] : ids[0]);
  });
  photoEl.addEventListener("pointercancel", () => {
    swipe = null;
  });
  photoEl.addEventListener("dragstart", (event) => event.preventDefault());

  focus.addEventListener(
    "touchstart",
    (event) => {
      touchX = event.changedTouches[0].clientX;
      touchInPhoto = Boolean(event.target.closest && event.target.closest("[data-photo]"));
    },
    { passive: true }
  );
  focus.addEventListener(
    "touchend",
    (event) => {
      if (mode !== "focus" || touchInPhoto) return;
      const dx = event.changedTouches[0].clientX - touchX;
      if (Math.abs(dx) < 48) return;
      step(dx < 0 ? 1 : -1);
    },
    { passive: true }
  );

  panel.addEventListener("click", (event) => {
    if (event.target.closest("[data-panel-close]")) {
      panel.close();
      return;
    }
    const viewButton = event.target.closest("[data-view]");
    if (viewButton && !viewButton.disabled) {
      view = viewButton.dataset.view;
      renderPanel();
      return;
    }
    const swatch = event.target.closest("[data-variant]");
    if (swatch) {
      variantIndex = Number(swatch.dataset.variant);
      if (!variantOf(current()).images[view]) view = "front";
      renderPanel();
    }
  });

  panel.addEventListener("change", (event) => {
    if (event.target.name === "size") {
      size = event.target.value;
      renderPanel();
    }
  });

  panel.addEventListener("close", () => {
    const zoom = focus.querySelector("[data-zoom]");
    if (mode === "focus" && zoom) zoom.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (panel.open || viewer.isOpen) return;
    if (mode !== "focus") return;
    if (event.key === "Escape") {
      event.preventDefault();
      showRack();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
    }
  });

  focus.addEventListener("keydown", (event) => {
    if (event.key !== "Tab" || mode !== "focus") return;
    const nodes = [...focus.querySelectorAll("button, a")].filter((el) => !el.disabled && el.offsetParent !== null);
    if (!nodes.length) return;
    const first = nodes[0];
    const last = nodes[nodes.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  function openFromHash() {
    const id = location.hash.replace("#", "");
    if (!findProduct(id)) return;
    const product = findProduct(id);
    filter = "all";
    line = "all";
    renderTabs();
    renderLineSwitch();
    renderRack();
    document.getElementById("collections")?.scrollIntoView();
    showFocus(product.id);
  }

  document.querySelectorAll("[data-open-product]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      filter = "all";
      line = "all";
      renderTabs();
      renderLineSwitch();
      renderRack();
      showFocus(link.dataset.openProduct);
      document.getElementById("collections")?.scrollIntoView();
    });
  });

  window.addEventListener("hashchange", openFromHash);
  renderTabs();
  renderLineSwitch();
  renderRack();
  openFromHash();
}
