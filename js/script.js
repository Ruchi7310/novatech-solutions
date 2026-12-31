/**
 * NovaTech Solutions: front-end interactions.
 * Each feature is one init function that does nothing if its markup is absent,
 * so the same file is safely shared by every page.
 */
(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /** Run a callback once for each element when it scrolls into view. */
  function onceVisible(elements, callback, options) {
    if (!("IntersectionObserver" in window)) {
      elements.forEach(callback);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        observer.unobserve(entry.target);
        callback(entry.target);
      });
    }, options);
    elements.forEach((element) => observer.observe(element));
  }

  /** Mobile menu: toggle button, Escape key, outside click, resize. */
  function initMobileMenu() {
    const toggle = $(".nav-toggle");
    const menu = $("#nav-menu");
    if (!toggle || !menu) return;

    const setOpen = (open) => {
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "Close" : "Menu";
    };
    const isOpen = () => toggle.getAttribute("aria-expanded") === "true";

    toggle.addEventListener("click", () => setOpen(!isOpen()));
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", (event) => {
      if (isOpen() && !event.target.closest(".nav")) setOpen(false);
    });
    window.matchMedia("(min-width: 48.01rem)").addEventListener("change", () => setOpen(false));
  }

  /** Mark the nav link that matches the current file name. */
  function initActiveNav() {
    const current = window.location.pathname.split("/").pop() || "index.html";
    $$(".nav-list a").forEach((link) => {
      // Some hosts serve "/about" for "/about.html", so compare without extension.
      const name = (path) => path.replace(/\.html$/, "");
      if (name(link.getAttribute("href")) === name(current)) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  /** Smooth scroll for same-page links, moving keyboard focus with the view. */
  function initSmoothScroll() {
    document.addEventListener("click", (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const hash = link.getAttribute("href");
      const target = hash.length > 1 && document.getElementById(hash.slice(1));
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: reducedMotion.matches ? "auto" : "smooth" });
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      history.pushState(null, "", hash);
    });
  }

  /** Accordion. Panels are visible in the HTML and collapsed here. */
  function initFaq() {
    $$(".faq-button").forEach((button) => {
      const panel = document.getElementById(button.getAttribute("aria-controls"));
      const setOpen = (open) => {
        button.setAttribute("aria-expanded", String(open));
        panel.hidden = !open;
      };
      setOpen(false);
      button.addEventListener("click", () => {
        setOpen(button.getAttribute("aria-expanded") !== "true");
      });
    });
  }

  /** Testimonial slider: buttons, arrow keys and swipe. No autoplay. */
  function initSlider() {
    const slider = $(".slider");
    if (!slider) return;
    const slides = $$(".slide", slider);
    const controls = $(".slider-controls", slider);
    const status = $(".slider-status", slider);
    let index = 0;

    const show = (next) => {
      index = (next + slides.length) % slides.length; // wraps both ways
      slides.forEach((slide, i) => { slide.hidden = i !== index; });
      status.textContent = `${index + 1} of ${slides.length}`;
    };
    const step = (direction) => show(index + direction);

    controls.hidden = false;
    $("[data-slide='prev']", slider).addEventListener("click", () => step(-1));
    $("[data-slide='next']", slider).addEventListener("click", () => step(1));
    slider.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    });

    let startX = null;
    slider.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    slider.addEventListener("touchend", (e) => {
      if (startX === null) return;
      const distance = e.changedTouches[0].clientX - startX;
      if (Math.abs(distance) > 50) step(distance < 0 ? 1 : -1);
      startX = null;
    }, { passive: true });

    show(0);
  }

  /** Count up to data-count when a statistic becomes visible. */
  function initCounters() {
    const counters = $$("[data-count]");
    if (!counters.length || reducedMotion.matches) return; // HTML holds final values

    onceVisible(counters, (element) => {
      const target = Number(element.dataset.count);
      const suffix = element.dataset.suffix || "";
      const duration = 1400;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min(Math.max((now - start) / duration, 0), 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        element.textContent = Math.round(target * eased) + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
  }

  /** Fade sections in the first time they are seen. */
  function initReveal() {
    onceVisible($$(".reveal"), (element) => element.classList.add("is-visible"), {
      rootMargin: "0px 0px -8% 0px",
    });
  }

  function initScrollTop() {
    const button = $(".to-top");
    if (!button) return;
    const update = () => { button.hidden = window.scrollY < 500; };

    window.addEventListener("scroll", update, { passive: true });
    button.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: reducedMotion.matches ? "auto" : "smooth" });
      $(".logo").focus({ preventScroll: true }); // the button is about to hide
    });
    update();
  }

  /**
   * Contact form validation. There is no backend: a valid form shows a
   * confirmation that says plainly that nothing was sent.
   */
  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;
    const status = $(".form-status", form);
    const fields = $$("input, textarea", form);

    // Each rule returns an error message, or "" when the value is fine.
    const rules = {
      name: (v) => (v.length < 2 ? "Enter your name (at least 2 characters)." : ""),
      email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "Enter an email address like name@example.com."),
      subject: (v) => (v.length < 3 ? "Enter a subject (at least 3 characters)." : ""),
      message: (v) => (v.length < 20 ? `Write at least 20 characters (${v.length} so far).` : ""),
    };

    const validate = (field) => {
      const message = rules[field.name](field.value.trim());
      field.setAttribute("aria-invalid", String(Boolean(message)));
      $(`#${field.id}-error`).textContent = message;
      return !message;
    };

    const setStatus = (text, state = "success") => {
      status.dataset.state = state;
      status.textContent = text;
    };

    fields.forEach((field) => {
      // Validate on leaving a field, then live while the person corrects it.
      field.addEventListener("blur", () => { if (field.value) validate(field); });
      field.addEventListener("input", () => {
        setStatus("");
        if (field.getAttribute("aria-invalid") === "true") validate(field);
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const invalid = fields.filter((field) => !validate(field));
      if (invalid.length) {
        setStatus(`Please fix ${invalid.length} field${invalid.length > 1 ? "s" : ""} above.`, "error");
        invalid[0].focus();
        return;
      }
      form.reset();
      fields.forEach((field) => field.removeAttribute("aria-invalid"));
      setStatus("Your message passed all checks. This is a demo site, so nothing was sent or stored.");
    });

    // The button is disabled in HTML so details are never put in the URL without JS.
    $("[type='submit']", form).disabled = false;
  }

  [initMobileMenu, initActiveNav, initSmoothScroll, initFaq, initSlider,
    initCounters, initReveal, initScrollTop, initContactForm].forEach((init) => init());

  $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
})();
