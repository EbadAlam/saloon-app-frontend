"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = useHomeV2Effects;
var _react = require("react");
const pad = value => String(value).padStart(2, "0");
function useHomeV2Effects(rootRef, ready) {
  (0, _react.useEffect)(() => {
    const root = rootRef.current;
    if (!ready || !root) return undefined;
    const all = selector => Array.from(root.querySelectorAll(selector));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const cleanups = [];
    const listen = (node, event, handler) => {
      if (!node) return;
      node.addEventListener(event, handler);
      cleanups.push(() => node.removeEventListener(event, handler));
    };
    const every = (callback, delay) => {
      const id = setInterval(callback, delay);
      cleanups.push(() => clearInterval(id));
    };
    const slides = all(".hv2-hero-slide");
    const dots = all(".hv2-hero-dot");
    const label = root.querySelector(".hv2-hero-service-label");
    let slide = 0;
    if (!reduced && slides.length > 1) {
      every(() => {
        slides[slide].classList.remove("hv2-is-active");
        slide = (slide + 1) % slides.length;
        slides[slide].classList.add("hv2-is-active");
        if (label) label.textContent = slides[slide].dataset.serviceLabel;
        dots.forEach((dot, i) => dot.classList.toggle("hv2-dot-on", i === slide));
      }, 4000);
    }
    const revealNodes = all(".hv2-reveal");
    const counters = all("[data-count]");
    const showCount = (node, progress) => {
      const value = Math.round(Number(node.dataset.count) * (1 - (1 - progress) ** 3));
      node.textContent = `${value.toLocaleString()}${node.dataset.suffix || ""}`;
    };
    const runCounter = node => {
      const start = performance.now();
      const frame = now => {
        const progress = Math.min(Math.max((now - start) / 1500, 0), 1);
        showCount(node, progress);
        if (progress < 1) requestAnimationFrame(frame);
      };
      requestAnimationFrame(frame);
    };
    if (reduced || !("IntersectionObserver" in window)) {
      revealNodes.forEach(node => node.classList.add("hv2-is-visible"));
    } else {
      const observer = new IntersectionObserver(entries => {
        entries.forEach(({
          isIntersecting,
          target
        }) => {
          if (!isIntersecting) return;
          target.classList.add("hv2-is-visible");
          if (target.dataset.count) runCounter(target);
          observer.unobserve(target);
        });
      }, {
        threshold: 0.12
      });
      [...revealNodes, ...counters].forEach(node => observer.observe(node));
      cleanups.push(() => observer.disconnect());
    }
    const promos = all(".hv2-promo-card");
    const promoDots = all("[data-promo-dot]");
    let promo = 0;
    const showPromo = next => {
      if (!promos.length) return;
      promo = (next + promos.length) % promos.length;
      promos.forEach((card, i) => {
        card.classList.remove("hidden");
        card.classList.toggle("hv2-promo-off", i !== promo);
        card.setAttribute("aria-hidden", String(i !== promo));
      });
      promoDots.forEach((dot, i) => {
        dot.classList.toggle("hv2-pdot-on", i === promo);
        dot.setAttribute("aria-current", String(i === promo));
      });
    };
    showPromo(0);
    listen(root.querySelector("#promo-prev"), "click", () => showPromo(promo - 1));
    listen(root.querySelector("#promo-next"), "click", () => showPromo(promo + 1));
    promoDots.forEach((dot, i) => listen(dot, "click", () => showPromo(i)));
    if (!reduced) every(() => showPromo(promo + 1), 6500);
    const countdown = root.querySelector("#offer-countdown");
    let seconds = 2 * 86400 + 14 * 3600 + 38 * 60 + 19;
    if (countdown) {
      every(() => {
        seconds = seconds > 0 ? seconds - 1 : 0;
        countdown.textContent = `${pad(Math.floor(seconds / 86400))}d : ${pad(Math.floor(seconds % 86400 / 3600))}h : ${pad(Math.floor(seconds % 3600 / 60))}m : ${pad(seconds % 60)}s`;
      }, 1000);
    }
    all("[data-copy-code]").forEach(button => {
      const original = button.textContent;
      listen(button, "click", () => {
        navigator.clipboard?.writeText(button.dataset.copyCode).catch(() => {});
        button.textContent = `Copied: ${button.dataset.copyCode}`;
        setTimeout(() => {
          button.textContent = original;
        }, 2200);
      });
    });
    const triggers = all("[data-faq-trigger]");
    triggers.forEach(trigger => {
      listen(trigger, "click", () => {
        const item = trigger.closest(".hv2-faq-item");
        const open = item.getAttribute("data-open") !== "true";
        triggers.forEach(other => {
          other.closest(".hv2-faq-item").setAttribute("data-open", "false");
          other.setAttribute("aria-expanded", "false");
        });
        item.setAttribute("data-open", String(open));
        trigger.setAttribute("aria-expanded", String(open));
      });
    });
    return () => cleanups.forEach(cleanup => cleanup());
  }, [rootRef, ready]);
}