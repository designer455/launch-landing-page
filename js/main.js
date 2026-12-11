/**
 * Kairali Ayurvedic Products — New Arrivals Landing Page
 * Pure Vanilla JavaScript (zero dependencies)
 *
 * Includes:
 * 1. Central Shopify URL & launch configuration object
 * 2. UTM parameter passthrough for email & ad campaigns
 * 3. Sticky header & accessible mobile navigation drawer
 * 4. Smooth anchor scrolling
 * 5. Accessible FAQ accordion
 * 6. Scroll reveal animations (progressive enhancement)
 * 7. GA4 / GTM analytics event dispatcher (non-duplicating)
 */
(function () {
  "use strict";

  document.documentElement.classList.add("js-enabled");

  /* ========================================================================
     1. CENTRAL SHOPIFY PRODUCT & COLLECTION CONFIGURATION
     Update URLs or toggle `productsPublished: true` once draft products go live.
     NEVER place temporary `*.shopifypreview.com` URLs here.
     ======================================================================== */
  const SHOPIFY_LAUNCH_CONFIG = Object.freeze({
    storeBaseUrl: "https://www.kairaliproducts.in",
    productsPublished: false, // Set to true after publishing the 4 draft products
    collectionUrl: "https://www.kairaliproducts.in/collections/all",
    /**
     * Configurable Business Enquiry backend / CRM webhook endpoint.
     * Leave empty ("") until your server-side API / CRM proxy endpoint is live.
     * NEVER place private API keys or CRM secrets in frontend JavaScript.
     */
    leadEndpoint: {
      url: "", // e.g. "https://api.kairaliproducts.in/v1/business-enquiries"
      supportEmail: "support@kairaliproducts.com",
      supportPhone: "+91-9555156156",
    },
    products: {
      vedaFresh: {
        handle: "veda-fresh-ayurvedic-oral-care-tablets-60",
        url: "https://www.kairaliproducts.in/products/veda-fresh-ayurvedic-oral-care-tablets-60",
        name: "Kairali Veda Fresh Ayurvedic Oral Care Tablets",
        shortName: "Veda Fresh",
        price: 285.0,
        currency: "INR",
        eventName: "click_veda_fresh",
      },
      vaaOil: {
        handle: "vaa-oil-ayurvedic-oral-care-50ml",
        url: "https://www.kairaliproducts.in/products/vaa-oil-ayurvedic-oral-care-50ml",
        name: "Kairali Vaa Oil Ayurvedic Oral Care Oil",
        shortName: "Vaa Oil",
        price: 270.0,
        currency: "INR",
        eventName: "click_vaa_oil",
      },
      triphalaTablets: {
        handle: "triphala-tablets-60",
        url: "https://www.kairaliproducts.in/products/triphala-tablets-60",
        name: "Kairali Triphala Tablets for Digestive Wellness",
        shortName: "Triphala Tablets",
        price: 280.0,
        currency: "INR",
        eventName: "click_triphala_tablets",
      },
      kizhiPotli: {
        handle: "kizhi-potli-50g-free-kairtis-oil-10ml",
        url: "https://www.kairaliproducts.in/products/kizhi-potli-50g-free-kairtis-oil-10ml",
        name: "Kairali Kizhi Potli and Free Kairtis Oil",
        shortName: "Kizhi Potli with Kairtis Oil",
        price: 210.0,
        currency: "INR",
        eventName: "click_kizhi_potli",
      },
    },
  });

  // Expose read-only config for QA inspection if needed
  window.KAIRALI_LAUNCH_CONFIG = SHOPIFY_LAUNCH_CONFIG;

  /* ========================================================================
     2. UTM EXTRACTION & PASSTHROUGH
     ======================================================================== */
  const UTM_KEYS = [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
  ];

  const incomingUtms = {};
  const urlParams = new URLSearchParams(window.location.search);
  UTM_KEYS.forEach((key) => {
    const val = urlParams.get(key);
    if (val) incomingUtms[key] = val;
  });

  function withUtms(rawUrl) {
    if (
      !rawUrl ||
      rawUrl.startsWith("#") ||
      rawUrl.startsWith("mailto:") ||
      rawUrl.startsWith("tel:") ||
      Object.keys(incomingUtms).length === 0
    ) {
      return rawUrl;
    }
    try {
      const parsed = new URL(rawUrl, window.location.origin);
      Object.entries(incomingUtms).forEach(([k, v]) => {
        if (!parsed.searchParams.has(k)) parsed.searchParams.set(k, v);
      });
      return parsed.toString();
    } catch {
      return rawUrl;
    }
  }

  /* ========================================================================
     3. ANALYTICS TRACKING (reuses existing GA4 gtag / GTM dataLayer)
     ======================================================================== */
  function trackEvent(eventName, extraParams) {
    if (!eventName) return;
    const payload = Object.assign(
      {
        page_slug: "new-arrivals",
        campaign: "kairali_new_arrivals_launch",
      },
      incomingUtms,
      extraParams || {}
    );

    if (typeof window.gtag === "function") {
      window.gtag("event", eventName, payload);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push(Object.assign({ event: eventName }, payload));
    }
  }

  trackEvent("view_new_arrivals", {
    products_published: SHOPIFY_LAUNCH_CONFIG.productsPublished,
    traffic_channel: incomingUtms.utm_source || "direct",
  });

  if (incomingUtms.utm_source === "email") {
    trackEvent("email_landing_page_visit", {
      utm_content: incomingUtms.utm_content || "unspecified",
    });
  }

  /* ========================================================================
     4. HYDRATE PRODUCT & COLLECTION CTA DESTINATIONS
     ======================================================================== */
  document.querySelectorAll("[data-product-key]").forEach((el) => {
    const key = el.getAttribute("data-product-key");
    const product = SHOPIFY_LAUNCH_CONFIG.products[key];
    if (!product) return;

    if (el.tagName === "A") {
      el.setAttribute("href", withUtms(product.url));
    }

    el.addEventListener("click", () => {
      trackEvent(product.eventName, {
        product_name: product.shortName,
        product_handle: product.handle,
        value: product.price,
        currency: product.currency,
      });
    });
  });

  document.querySelectorAll("[data-collection-cta]").forEach((el) => {
    if (el.tagName === "A" && SHOPIFY_LAUNCH_CONFIG.collectionUrl) {
      el.setAttribute("href", withUtms(SHOPIFY_LAUNCH_CONFIG.collectionUrl));
    }
    el.addEventListener("click", () => {
      trackEvent("click_shop_collection", {
        cta_location: el.getAttribute("data-cta-location") || "page",
      });
    });
  });

  document.querySelectorAll("[data-track-event]").forEach((el) => {
    el.addEventListener("click", () => {
      trackEvent(el.getAttribute("data-track-event"), {
        cta_location: el.getAttribute("data-cta-location") || "hero",
      });
    });
  });

  /* ========================================================================
     5. STICKY HEADER & ACCESSIBLE MOBILE NAVIGATION
     ======================================================================== */
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");

  function syncHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  window.addEventListener("scroll", syncHeaderState, { passive: true });
  syncHeaderState();

  function setDrawerOpen(open) {
    if (!navToggle || !mobileDrawer) return;
    navToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => setDrawerOpen(false));
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileDrawer.classList.contains("is-open")) {
        setDrawerOpen(false);
        navToggle.focus();
      }
    });
  }

  /* ========================================================================
     6. ACCESSIBLE FAQ ACCORDION
     ======================================================================== */
  document.querySelectorAll(".faq-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.contains("is-open");

      document.querySelectorAll(".faq-item.is-open").forEach((other) => {
        if (other !== item) {
          other.classList.remove("is-open");
          const otherBtn = other.querySelector(".faq-trigger");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
        }
      });

      item.classList.toggle("is-open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  /* ========================================================================
     7. SCROLL REVEAL, PRODUCT ENGAGEMENT & MOBILE STICKY BAR
     ======================================================================== */
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if ("IntersectionObserver" in window) {
    // Scroll reveal animations
    const revealEls = document.querySelectorAll("[data-reveal]");
    if (prefersReducedMotion) {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-revealed");
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    }

    // Product section engagement analytics (fired once per product)
    const engagedProducts = new Set();
    const productObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const key = entry.target.getAttribute("data-product-section");
            if (key && !engagedProducts.has(key)) {
              engagedProducts.add(key);
              trackEvent("engage_product_section", { product_key: key });
            }
          }
        });
      },
      { threshold: 0.4 }
    );
    document.querySelectorAll("[data-product-section]").forEach((sec) => {
      productObserver.observe(sec);
    });

    // Mobile sticky CTA bar visibility after scrolling past Hero
    const hero = document.getElementById("hero");
    const stickyBar = document.getElementById("mobile-sticky-bar");
    if (hero && stickyBar) {
      const stickyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            stickyBar.classList.toggle("is-visible", !entry.isIntersecting);
          });
        },
        { threshold: 0.1 }
      );
      stickyObserver.observe(hero);
    }
  } else {
    document.querySelectorAll("[data-reveal]").forEach((el) => {
      el.classList.add("is-revealed");
    });
  }

  /* ========================================================================
     8. BUSINESS ENQUIRY FORM — PRESELECTION, VALIDATION & SUBMISSION
     ======================================================================== */
  const enquiryForm = document.getElementById("business-enquiry-form");
  const enquiryTypeSelect = document.getElementById("enquiry-type");
  const enquiryProductSelect = document.getElementById("enquiry-product");
  const preselectBanner = document.getElementById("enquiry-preselect-banner");
  const submitBtn = document.getElementById("enquiry-submit-btn");
  const submitLabel = submitBtn ? submitBtn.querySelector(".enquiry-submit__label") : null;
  const statusBox = document.getElementById("enquiry-status");

  // 8a. URL query parameter preselection (?type=retailer|distributor & ?product=<slug>)
  const PRODUCT_LABELS = {
    "veda-fresh": "Veda Fresh",
    "vaa-oil": "Vaa Oil",
    "triphala-tablets": "Triphala Tablets",
    "kizhi-potli": "Kizhi Potli with Kairtis Oil",
    "all-products": "All Four New Products",
  };
  const preselectedParts = [];

  const rawTypeParam = (urlParams.get("type") || "").trim().toLowerCase();
  if (enquiryTypeSelect && (rawTypeParam === "retailer" || rawTypeParam === "distributor")) {
    enquiryTypeSelect.value = rawTypeParam;
    preselectedParts.push(rawTypeParam === "retailer" ? "Retailer Enquiry" : "Distributor Enquiry");
    trackEvent("preselect_enquiry_type", { enquiry_type: rawTypeParam });
  }

  const rawProductParam = (urlParams.get("product") || "").trim().toLowerCase();
  if (enquiryProductSelect && PRODUCT_LABELS[rawProductParam]) {
    enquiryProductSelect.value = rawProductParam;
    preselectedParts.push(`Product: ${PRODUCT_LABELS[rawProductParam]}`);
    trackEvent("preselect_enquiry_product", { product_slug: rawProductParam });
  }

  // Also hydrate optional fields if submitted via native GET form from a supported email client
  const prefillMap = {
    fullName: "enquiry-name",
    companyName: "enquiry-company",
    email: "enquiry-email",
    mobile: "enquiry-mobile",
    city: "enquiry-city",
    state: "enquiry-state",
    businessType: "enquiry-business-type",
    message: "enquiry-message",
  };
  Object.entries(prefillMap).forEach(([param, elId]) => {
    const val = urlParams.get(param);
    const el = document.getElementById(elId);
    if (val && el) el.value = val;
  });

  if (preselectBanner && preselectedParts.length > 0) {
    preselectBanner.textContent = `Preselected: ${preselectedParts.join(" · ")} (you can adjust your selection below at any time).`;
    preselectBanner.hidden = false;
  }

  // 8b. In-page "Enquire Now" buttons preselect the clicked product and scroll smoothly to #enquiry-form
  document.querySelectorAll("[data-enquire-product]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const slug = (btn.getAttribute("data-enquire-product") || "").toLowerCase();
      if (enquiryProductSelect && PRODUCT_LABELS[slug]) {
        enquiryProductSelect.value = slug;
        if (preselectBanner) {
          preselectBanner.textContent = `Selected Product: ${PRODUCT_LABELS[slug]} (you can adjust your selection below at any time).`;
          preselectBanner.hidden = false;
        }
      }
    });
  });

  if (enquiryForm) {
    let isSubmitting = false;
    let lastSubmittedFingerprint = "";

    const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    // Indian mobile number: optional +91 / 91 / 0 prefix + 10 digits starting with 6-9
    const INDIAN_MOBILE_REGEX = /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/;

    function setFieldError(inputId, errorId, message) {
      const input = document.getElementById(inputId);
      const err = document.getElementById(errorId);
      if (input) {
        input.classList.toggle("is-invalid", Boolean(message));
        input.setAttribute("aria-invalid", message ? "true" : "false");
      }
      if (err) err.textContent = message || "";
    }

    function normalizeMobile(raw) {
      return raw.replace(/[\s()-]/g, "");
    }

    function validateForm() {
      let firstInvalid = null;
      const markInvalid = (id) => {
        if (!firstInvalid) firstInvalid = document.getElementById(id);
      };

      const enquiryType = document.getElementById("enquiry-type").value.trim();
      if (!enquiryType) {
        setFieldError("enquiry-type", "error-enquiry-type", "Please select Retailer or Distributor.");
        markInvalid("enquiry-type");
      } else {
        setFieldError("enquiry-type", "error-enquiry-type", "");
      }

      const fullName = document.getElementById("enquiry-name").value.trim();
      if (fullName.length < 2) {
        setFieldError("enquiry-name", "error-enquiry-name", "Please enter your full name.");
        markInvalid("enquiry-name");
      } else {
        setFieldError("enquiry-name", "error-enquiry-name", "");
      }

      const email = document.getElementById("enquiry-email").value.trim();
      if (!EMAIL_REGEX.test(email)) {
        setFieldError("enquiry-email", "error-enquiry-email", "Please enter a valid email address.");
        markInvalid("enquiry-email");
      } else {
        setFieldError("enquiry-email", "error-enquiry-email", "");
      }

      const mobileRaw = document.getElementById("enquiry-mobile").value.trim();
      const mobileNormalized = normalizeMobile(mobileRaw);
      if (!INDIAN_MOBILE_REGEX.test(mobileNormalized)) {
        setFieldError(
          "enquiry-mobile",
          "error-enquiry-mobile",
          "Please enter a valid 10-digit Indian mobile number (starting with 6–9)."
        );
        markInvalid("enquiry-mobile");
      } else {
        setFieldError("enquiry-mobile", "error-enquiry-mobile", "");
      }

      const city = document.getElementById("enquiry-city").value.trim();
      if (city.length < 2) {
        setFieldError("enquiry-city", "error-enquiry-city", "Please enter your city.");
        markInvalid("enquiry-city");
      } else {
        setFieldError("enquiry-city", "error-enquiry-city", "");
      }

      const state = document.getElementById("enquiry-state").value.trim();
      if (!state) {
        setFieldError("enquiry-state", "error-enquiry-state", "Please select your state.");
        markInvalid("enquiry-state");
      } else {
        setFieldError("enquiry-state", "error-enquiry-state", "");
      }

      const consent = document.getElementById("enquiry-consent").checked;
      if (!consent) {
        setFieldError(
          "enquiry-consent",
          "error-enquiry-consent",
          "Please confirm your consent so our team may contact you."
        );
        markInvalid("enquiry-consent");
      } else {
        setFieldError("enquiry-consent", "error-enquiry-consent", "");
      }

      if (firstInvalid) {
        firstInvalid.focus();
        return null;
      }

      return {
        enquiryType,
        selectedProduct: enquiryProductSelect ? enquiryProductSelect.value : "all-products",
        fullName,
        companyName: document.getElementById("enquiry-company").value.trim(),
        email,
        mobile: mobileNormalized,
        city,
        state,
        businessType: document.getElementById("enquiry-business-type").value.trim(),
        message: document.getElementById("enquiry-message").value.trim(),
        consent: true,
        landingPageUrl: window.location.href,
        utms: incomingUtms,
        submittedAt: new Date().toISOString(),
      };
    }

    // Clear field errors live as the user corrects input
    enquiryForm.querySelectorAll("input, select, textarea").forEach((field) => {
      const clearEvt = field.tagName === "SELECT" || field.type === "checkbox" ? "change" : "input";
      field.addEventListener(clearEvt, () => {
        if (field.classList.contains("is-invalid")) {
          field.classList.remove("is-invalid");
          field.setAttribute("aria-invalid", "false");
          const errEl = document.getElementById(`error-${field.id}`);
          if (errEl) errEl.textContent = "";
        }
      });
    });

    function showStatus(variant, htmlContent) {
      if (!statusBox) return;
      statusBox.className = `enquiry-status enquiry-status--${variant}`;
      statusBox.innerHTML = htmlContent;
      statusBox.hidden = false;
    }

    function setLoading(loading) {
      isSubmitting = loading;
      if (!submitBtn) return;
      submitBtn.disabled = loading;
      submitBtn.classList.toggle("is-loading", loading);
      if (submitLabel) {
        submitLabel.textContent = loading ? "Submitting..." : "Submit Enquiry";
      }
    }

    function buildMailtoFallback(payload) {
      const subject = encodeURIComponent(
        `Kairali ${payload.enquiryType === "retailer" ? "Retailer" : "Distributor"} Enquiry — ${payload.fullName}`
      );
      const lines = [
        `Enquiry Type: ${payload.enquiryType.toUpperCase()}`,
        payload.selectedProduct ? `Product Interest: ${PRODUCT_LABELS[payload.selectedProduct] || payload.selectedProduct}` : null,
        `Full Name: ${payload.fullName}`,
        payload.companyName ? `Business / Company: ${payload.companyName}` : null,
        `Email: ${payload.email}`,
        `Mobile: ${payload.mobile}`,
        `City / State: ${payload.city}, ${payload.state}`,
        payload.businessType ? `Business Type: ${payload.businessType}` : null,
        payload.message ? `Message: ${payload.message}` : null,
        `Landing Page: ${payload.landingPageUrl}`,
      ].filter(Boolean);
      const body = encodeURIComponent(lines.join("\n"));
      return `mailto:${SHOPIFY_LAUNCH_CONFIG.leadEndpoint.supportEmail}?subject=${subject}&body=${body}`;
    }

    enquiryForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (isSubmitting) return;

      const payload = validateForm();
      if (!payload) return;

      const fingerprint = `${payload.enquiryType}|${payload.email.toLowerCase()}|${payload.mobile}`;
      if (fingerprint === lastSubmittedFingerprint) {
        showStatus(
          "notice",
          "<strong>Enquiry already submitted.</strong> We have received your details for this enquiry. Please modify your details if you wish to send a new request."
        );
        return;
      }

      const endpointUrl =
        SHOPIFY_LAUNCH_CONFIG.leadEndpoint && SHOPIFY_LAUNCH_CONFIG.leadEndpoint.url
          ? SHOPIFY_LAUNCH_CONFIG.leadEndpoint.url.trim()
          : "";

      // Honest handling when no backend / CRM endpoint is connected yet
      if (!endpointUrl) {
        trackEvent("submit_business_enquiry_unconfigured", {
          enquiry_type: payload.enquiryType,
        });
        const mailtoHref = buildMailtoFallback(payload);
        showStatus(
          "notice",
          `<strong>Form validated — backend lead endpoint not yet connected.</strong><br>
          Your enquiry details have been verified, but this standalone build does not have a live CRM/API endpoint configured yet so your submission was <strong>not</strong> automatically stored.<br>
          You can send your pre-filled enquiry directly to our business team right now:
          <div class="enquiry-status__actions">
            <a class="btn btn--primary btn--sm" href="${mailtoHref}">Send Enquiry via Email</a>
            <a class="btn btn--secondary btn--sm" href="tel:${SHOPIFY_LAUNCH_CONFIG.leadEndpoint.supportPhone}">Call ${SHOPIFY_LAUNCH_CONFIG.leadEndpoint.supportPhone}</a>
          </div>`
        );
        return;
      }

      // Live backend / CRM endpoint submission
      setLoading(true);
      try {
        const response = await fetch(endpointUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        lastSubmittedFingerprint = fingerprint;
        trackEvent("submit_business_enquiry", {
          enquiry_type: payload.enquiryType,
          state: payload.state,
          business_type: payload.businessType || "not_specified",
        });

        showStatus(
          "success",
          `<strong>Thank you, ${payload.fullName.replace(/</g, "&lt;")}.</strong> Your ${payload.enquiryType} enquiry has been submitted successfully. Our Kairali business partnerships team will contact you shortly.`
        );
        enquiryForm.reset();
        if (preselectBanner) preselectBanner.hidden = true;
      } catch (err) {
        const mailtoHref = buildMailtoFallback(payload);
        showStatus(
          "error",
          `<strong>Unable to submit online right now.</strong> Please try again or email your pre-filled enquiry directly to our team.
          <div class="enquiry-status__actions">
            <a class="btn btn--primary btn--sm" href="${mailtoHref}">Send via Email</a>
          </div>`
        );
      } finally {
        setLoading(false);
      }
    });
  }
})();
