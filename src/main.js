import { PRODUCT_URLS, SHOP_URL, SITE_URL } from "../site.config.js";
import { initRack } from "./rack.js";

const shopUrl = (SHOP_URL || "#shop-coming-soon").trim() || "#shop-coming-soon";
const external = /^https?:\/\//i.test(shopUrl);

document.querySelectorAll("[data-shop-link]").forEach((link) => {
  link.setAttribute("href", shopUrl);
  if (!external) return;
  link.setAttribute("target", "_blank");
  link.setAttribute("rel", "noopener noreferrer");
  if (link.querySelector(".sr-new")) return;
  const note = document.createElement("span");
  note.className = "sr-only sr-new";
  note.textContent = " (opens in a new tab)";
  link.appendChild(note);
});

if (shopUrl !== "#shop-coming-soon") {
  document.getElementById("shop-coming-soon")?.setAttribute("hidden", "");
}

initRack({ shopUrl, productUrls: PRODUCT_URLS });

if (SITE_URL) {
  const origin = SITE_URL.replace(/\/$/, "");
  const image = document.querySelector('meta[property="og:image"]');
  if (image) {
    const path = image.getAttribute("content").replace(/^\.\//, "");
    image.setAttribute("content", `${origin}/${path}`);
  }
  document.querySelectorAll('meta[property="og:url"], meta[name="twitter:image"]').forEach((node) => {
    const key = node.getAttribute("property") || node.getAttribute("name");
    if (key === "og:url") node.setAttribute("content", `${origin}/`);
    if (key === "twitter:image" && image) node.setAttribute("content", image.getAttribute("content"));
  });
}

const menu = document.querySelector(".nav-mobile");
if (menu) {
  menu.addEventListener("toggle", () => {
    document.body.classList.toggle("menu-open", menu.open);
  });
  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.open = false;
    });
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.open) menu.open = false;
  });
}

const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(pointer: fine)").matches;

if (!reduce && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.14 }
  );

  document.querySelectorAll(".reveal").forEach((el) => {
    el.classList.add("will-reveal");
    observer.observe(el);
  });
}

const parallax = document.querySelector("[data-parallax]");
const progress = document.querySelector(".progress");
let frame = 0;

function onScroll() {
  frame = 0;
  const y = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (progress) progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
  if (parallax && finePointer && !reduce) {
    const shift = Math.min(72, Math.max(0, y) * 0.12);
    parallax.style.transform = `translate3d(0, ${shift}px, 0)`;
  }
}

window.addEventListener(
  "scroll",
  () => {
    if (!frame) frame = requestAnimationFrame(onScroll);
  },
  { passive: true }
);
onScroll();

const form = document.querySelector(".note-form");
const status = document.querySelector(".form-status");

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = form.querySelector("input[type='email']");
  const email = input.value.trim();
  if (!email) {
    status.textContent = "Add an email and we'll know where to write.";
    input.setAttribute("aria-invalid", "true");
    input.focus();
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.textContent = "That email doesn't look quite right.";
    input.setAttribute("aria-invalid", "true");
    input.focus();
    return;
  }
  input.removeAttribute("aria-invalid");
  let kept = false;
  try {
    const key = "stitchlab-list";
    const list = JSON.parse(localStorage.getItem(key) || "[]");
    if (!Array.isArray(list)) throw new Error("bad list");
    if (!list.includes(email)) list.push(email);
    localStorage.setItem(key, JSON.stringify(list));
    kept = true;
  } catch {
    kept = false;
  }
  form.hidden = true;
  status.textContent = kept
    ? "Thank you. We saved this in your browser only — nothing was sent. When the shop opens, this becomes a real list."
    : "Thank you. Nothing was sent — this preview can't keep a list yet. When the shop opens, you can sign up for real.";
});
