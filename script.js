/**
 * Responsive SaaS Pricing Cards — Vanilla JavaScript
 *
 * All plan prices, billing notes, and savings strings are read from HTML
 * data-* attributes instead of being hard-coded here.
 */
(() => {
  "use strict";

  const billingSwitch = document.getElementById("billing-switch");
  const billingStatus = document.getElementById("billing-status");
  const monthlyLabel = document.querySelector('[data-billing-label="monthly"]');
  const yearlyLabel = document.querySelector('[data-billing-label="yearly"]');

  const priceEls = document.querySelectorAll("[data-price]");
  const billingNoteEls = document.querySelectorAll("[data-billing-note]");
  const savingsEls = document.querySelectorAll("[data-savings]");
  const planButtons = document.querySelectorAll("[data-select-plan]");

  const toastEl = document.getElementById("plan-toast");
  const toastTextEl = toastEl?.querySelector(".toast__text");
  const toastCloseBtn = toastEl?.querySelector(".toast__close");

  // Format numbers using Indian grouping rules (e.g., 2499 -> "2,499")
  const inrFormatter = new Intl.NumberFormat("en-IN");

  // Keep track of the user's OS reduced-motion setting dynamically
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  let isYearly = billingSwitch?.getAttribute("aria-checked") === "true";
  let swapTimerId = null;
  let toastTimerId = null;

  /**
   * Formats a raw numeric string from data-monthly / data-yearly.
   */
  function formatPrice(rawValue) {
    const numeric = Number(rawValue);
    return Number.isFinite(numeric) ? inrFormatter.format(numeric) : rawValue;
  }

  /**
   * Replaces text content with a short enter animation (unless reduced motion is on).
   */
  function applyAnimatedText(el, nextText, animate) {
    if (!animate) {
      el.classList.remove("is-changing", "is-entering");
      el.textContent = nextText;
      return;
    }

    el.textContent = nextText;
    el.classList.remove("is-changing", "is-entering");
    // Reading offsetWidth forces a reflow so the CSS animation restarts reliably
    void el.offsetWidth;
    el.classList.add("is-entering");
  }

  /**
   * Reads data-* attributes for every card and updates prices, notes, and savings.
   */
  function updateCards(yearly, animate) {
    const priceKey = yearly ? "yearly" : "monthly";
    const noteKey = yearly ? "yearlyNote" : "monthlyNote";
    const savingsKey = yearly ? "yearlySavings" : "monthlySavings";

    const commitUpdate = () => {
      priceEls.forEach((el) => {
        const raw = el.dataset[priceKey];
        if (raw !== undefined) {
          applyAnimatedText(el, formatPrice(raw), animate);
        }
      });

      billingNoteEls.forEach((el) => {
        const note = el.dataset[noteKey];
        if (note !== undefined) {
          applyAnimatedText(el, note, animate);
        }
      });

      savingsEls.forEach((el) => {
        const savings = el.dataset[savingsKey];
        if (savings !== undefined) {
          el.classList.toggle("is-saving", yearly);
          applyAnimatedText(el, savings, animate);
        }
      });
    };

    // Clear any pending timer so rapid toggling never shows stale values
    window.clearTimeout(swapTimerId);

    if (!animate) {
      commitUpdate();
      return;
    }

    const targets = [...priceEls, ...billingNoteEls, ...savingsEls];
    targets.forEach((el) => {
      el.classList.remove("is-entering");
      el.classList.add("is-changing");
    });

    // Wait for the brief exit fade before swapping the values in
    swapTimerId = window.setTimeout(commitUpdate, 110);
  }

  /**
   * Sets the billing state and syncs ARIA attributes, labels, and card values.
   */
  function setBillingMode(nextIsYearly, { animate = true } = {}) {
    isYearly = Boolean(nextIsYearly);

    if (billingSwitch) {
      billingSwitch.setAttribute("aria-checked", String(isYearly));
    }

    monthlyLabel?.classList.toggle("is-active", !isYearly);
    yearlyLabel?.classList.toggle("is-active", isYearly);

    const shouldAnimate = animate && !reducedMotionQuery.matches;
    updateCards(isYearly, shouldAnimate);

    // Announce the billing change politely for screen reader users
    if (billingStatus) {
      billingStatus.textContent = isYearly
        ? "Yearly billing selected. Prices updated with 20% savings."
        : "Monthly billing selected. Prices updated.";
    }
  }

  /**
   * Displays a non-blocking toast confirming the selected plan and current price.
   */
  function showToast(message) {
    if (!toastEl || !toastTextEl) return;

    window.clearTimeout(toastTimerId);
    toastTextEl.textContent = message;
    toastEl.hidden = false;

    // Restart the entrance animation when clicking another plan quickly
    if (!reducedMotionQuery.matches) {
      toastEl.style.animation = "none";
      void toastEl.offsetWidth;
      toastEl.style.animation = "";
    }

    toastTimerId = window.setTimeout(() => {
      toastEl.hidden = true;
    }, 4000);
  }

  function hideToast() {
    window.clearTimeout(toastTimerId);
    if (toastEl) {
      toastEl.hidden = true;
    }
  }

  // Toggle on switch click (Enter and Space trigger click natively on <button>)
  billingSwitch?.addEventListener("click", () => {
    setBillingMode(!isYearly);
  });

  // Bonus keyboard UX: Left/Right arrows set Monthly/Yearly directly
  billingSwitch?.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" && isYearly) {
      event.preventDefault();
      setBillingMode(false);
    } else if (event.key === "ArrowRight" && !isYearly) {
      event.preventDefault();
      setBillingMode(true);
    }
  });

  // Clicking the adjacent text labels switches directly to that period
  monthlyLabel?.addEventListener("click", () => {
    if (isYearly) setBillingMode(false);
  });

  yearlyLabel?.addEventListener("click", () => {
    if (!isYearly) setBillingMode(true);
  });

  // Wire up CTA buttons to read live values straight from the clicked card
  planButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".card");
      if (!card) return;

      const planName = card.dataset.planName || "Selected";
      const priceEl = card.querySelector("[data-price]");
      const noteEl = card.querySelector("[data-billing-note]");

      const activeKey = isYearly ? "yearly" : "monthly";
      const noteKey = isYearly ? "yearlyNote" : "monthlyNote";

      const formattedPrice = priceEl ? formatPrice(priceEl.dataset[activeKey]) : "";
      const note = noteEl ? noteEl.dataset[noteKey] : "";

      showToast(`Selected ${planName} plan — ₹${formattedPrice}/month (${note}).`);
    });
  });

  toastCloseBtn?.addEventListener("click", hideToast);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && toastEl && !toastEl.hidden) {
      hideToast();
    }
  });

  // Ensure initial DOM matches default state without running the swap animation
  setBillingMode(isYearly, { animate: false });
})();
