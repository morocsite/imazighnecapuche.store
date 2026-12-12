
/* ============================================================
   IMAZIGHN STORE
   Main JavaScript
   GSAP + ScrollTrigger + Product Selection + Order Form
   ============================================================ */

"use strict";


/* ============================================================
   01. GLOBAL CONFIGURATION
   ============================================================ */

const IMAZIGHN = {
  name: "IMAZIGHN",

  currency: "MAD",

  price: 350,

  shipping: 0,

  sizes: ["S", "M", "L", "XL", "XXL"],

  products: {
    "black-white": {
      name: "Black Hoodie — White Amazigh Logo",
      color: "Black",
      logo: "White Amazigh Logo",
      front: "images/black-white-front.webp",
      back: "images/black-white-back.webp"
    },

    "white-black": {
      name: "White Hoodie — Black Amazigh Logo",
      color: "White",
      logo: "Black Amazigh Logo",
      front: "images/white-black-front.webp",
      back: "images/white-black-back.webp"
    },

    "black-color": {
      name: "Black Hoodie — Amazigh Colors",
      color: "Black",
      logo: "Multicolor Amazigh Logo",
      front: "images/black-color-front.webp",
      back: "images/black-color-back.webp"
    },

    "white-color": {
      name: "White Hoodie — Amazigh Colors",
      color: "White",
      logo: "Multicolor Amazigh Logo",
      front: "images/white-color-front.webp",
      back: "images/white-color-back.webp"
    }
  }
};


/* ============================================================
   02. DOM ELEMENTS
   ============================================================ */

const $ = (selector, parent = document) =>
  parent.querySelector(selector);

const $$ = (selector, parent = document) =>
  Array.from(parent.querySelectorAll(selector));

const elements = {
  nav: $("#nav"),
  smallTeam: $("#smallTeam"),
  bigResults: $("#bigResults"),
  cardsRow: $("#cardsRow"),
  subline: $("#subline"),

  teamGrid: $("#teamGrid"),

  productSelect: $("#productSelect"),

  preview: $("#selectedProductPreview"),
  frontImage: $("#selectedFrontImage"),
  backImage: $("#selectedBackImage"),

  sizeSelect: $("#sizeSelect"),
  genderSelect: $("#genderSelect"),

  orderForm: $("#orderForm"),

  customerName: $("#customerName"),
  customerPhone: $("#customerPhone"),
  customerCity: $("#customerCity"),
  customerAddress: $("#customerAddress"),
  customerNote: $("#customerNote"),

  orderSummary: $("#orderSummary"),
  submitOrder: $("#submitOrder"),

  menuToggle: $("#menuToggle")
};


/* ============================================================
   03. GENERAL HELPERS
   ============================================================ */

function formatPrice(value) {
  return `${Number(value).toLocaleString("fr-MA")} DH`;
}

function getProduct(key) {
  return IMAZIGHN.products[key] || null;
}

function getSelectedProduct() {
  if (!elements.productSelect) return null;

  return getProduct(elements.productSelect.value);
}

function setText(selector, value) {
  const element = $(selector);

  if (element) {
    element.textContent = value;
  }
}

function safeScrollTo(selector) {
  const target = $(selector);

  if (!target) return;

  target.scrollIntoView({
    behavior: "smooth",
    block: "start"
  });
}


/* ============================================================
   04. INITIAL PAGE SETUP
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  initializeNavigation();

  initializeHeroAnimations();

  initializeHeroCards();

  initializeProductCards();

  initializeProductSelection();

  initializeOrderForm();

  initializeScrollAnimations();

  initializeCounters();

  initializeButtons();

  initializeImageFallbacks();

  updateOrderSummary();

});


/* ============================================================
   05. NAVIGATION
   ============================================================ */

function initializeNavigation() {

  const nav = elements.nav;
  const menu = elements.menuToggle;
  const links = $(".nav-links");

  if (menu && links) {

    menu.addEventListener("click", () => {

      const isOpen = links.classList.toggle("active");

      menu.classList.toggle("active", isOpen);

      menu.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    });

    $$(".nav-links a").forEach(link => {

      link.addEventListener("click", () => {

        links.classList.remove("active");

        menu.classList.remove("active");

        menu.setAttribute("aria-expanded", "false");

      });

    });

  }

  if (nav) {

    let lastScroll = 0;

    window.addEventListener("scroll", () => {

      const currentScroll = window.scrollY;

      if (currentScroll > 30) {

        nav.classList.add("scrolled");

      } else {

        nav.classList.remove("scrolled");

      }

      lastScroll = currentScroll;

    }, { passive: true });

  }

}


/* ============================================================
   06. HERO INTRO ANIMATIONS
   ============================================================ */

function initializeHeroAnimations() {

  if (!window.gsap) {

    console.warn("GSAP is not loaded.");

    return;

  }

  if (window.gsap && window.ScrollTrigger) {

    gsap.registerPlugin(ScrollTrigger);

  }

  const prefersReducedMotion =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (prefersReducedMotion) {

    gsap.set(
      [
        "#nav",
        ".small-team .word > span",
        ".big-results .letter",
        "#subline",
        ".card",
        ".t-card"
      ],
      {
        opacity: 1,
        y: 0,
        scale: 1
      }
    );

    return;

  }

  gsap.set("#nav", {
    opacity: 0,
    y: -20
  });

  gsap.set(".small-team .word > span", {
    y: "105%"
  });

  gsap.set(".big-results .letter", {
    y: 80,
    opacity: 0
  });

  gsap.set("#subline", {
    opacity: 0,
    y: 20
  });

  gsap.set(".t-card", {
    opacity: 0
  });

  gsap.set(".stats-inner", {
    opacity: 0
  });

  $$(".card").forEach(card => {

    const rotation =
      parseFloat(card.dataset.rot) || 0;

    card.dataset.restRot = rotation;

    gsap.set(card, {

      y: -500,

      rotation: rotation + 25,

      opacity: 0,

      scale: 0.7

    });

  });

  const intro = gsap.timeline({

    defaults: {
      ease: "power3.out"
    }

  });

  intro

    .to("#nav", {

      opacity: 1,

      y: 0,

      duration: 0.8

    }, 0.1)

    .to(".small-team .word > span", {

      y: "0%",

      duration: 0.9,

      stagger: 0.08,

      ease: "power3.out"

    }, 0.3)

    .to(".big-results .letter", {

      y: 0,

      opacity: 1,

      duration: 0.9,

      stagger: 0.05,

      ease: "back.out(1.6)"

    }, 0.55)

    .to(".card", {

      y: 0,

      opacity: 1,

      scale: 1,

      rotation: (i, el) =>
        parseFloat(el.dataset.restRot) || 0,

      duration: 1.1,

      stagger: {
        each: 0.08,
        from: "center"
      },

      ease: "back.out(1.4)"

    }, 0.8)

    .to("#subline", {

      opacity: 1,

      y: 0,

      duration: 0.8

    }, 1.6);

}


/* ============================================================
   07. FLOATING HERO CARDS
   ============================================================ */

function initializeHeroCards() {

  if (!window.gsap) return;

  const cards = $$(".card");

  if (window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches) return;

  cards.forEach((card, i) => {

    const rotation =
      parseFloat(card.dataset.restRot) || 0;

    gsap.to(card, {

      y: `+=${8 + (i % 3) * 5}`,

      rotation:
        rotation + (i % 2 === 0 ? 1.5 : -1.5),

      duration: 3 + (i % 4) * 0.5,

      delay: 1.8 + i * 0.1,

      ease: "sine.inOut",

      yoyo: true,

      repeat: -1

    });

  });


  /* MOUSE PARALLAX */

  const hero = $(".hero");

  if (!hero || window.matchMedia(
    "(hover: none)"
  ).matches) return;

  let mx = 0;
  let my = 0;

  let tx = 0;
  let ty = 0;

  let frameRequested = false;

  hero.addEventListener("mousemove", event => {

    const rect = hero.getBoundingClientRect();

    mx = (
      (event.clientX - rect.left) / rect.width - 0.5
    ) * 2;

    my = (
      (event.clientY - rect.top) / rect.height - 0.5
    ) * 2;

    if (!frameRequested) {

      frameRequested = true;

      requestAnimationFrame(updateParallax);

    }

  });

  hero.addEventListener("mouseleave", () => {

    mx = 0;
    my = 0;

    if (!frameRequested) {

      frameRequested = true;

      requestAnimationFrame(updateParallax);

    }

  });

  function updateParallax() {

    tx += (mx - tx) * 0.08;

    ty += (my - ty) * 0.08;

    cards.forEach(card => {

      const depth =
        parseFloat(card.dataset.depth) || 8;

      card.style.translate =
        `${tx * depth}px ${ty * depth * 0.5}px`;

    });

    frameRequested = false;

    if (
      Math.abs(mx - tx) > 0.001 ||
      Math.abs(my - ty) > 0.001
    ) {

      frameRequested = true;

      requestAnimationFrame(updateParallax);

    }

  }


  /* 3D HOVER */

  if (!window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  ).matches) return;

  cards.forEach(card => {

    card.addEventListener("mousemove", event => {

      const rect = card.getBoundingClientRect();

      const px =
        (event.clientX - rect.left) / rect.width - 0.5;

      const py =
        (event.clientY - rect.top) / rect.height - 0.5;

      gsap.to(card, {

        rotateX: -py * 16,

        rotateY: px * 16,

        scale: 1.1,

        zIndex: 20,

        duration: 0.4,

        ease: "power2.out",

        transformPerspective: 700,

        overwrite: "auto"

      });

    });

    card.addEventListener("mouseleave", () => {

      gsap.to(card, {

        rotateX: 0,

        rotateY: 0,

        scale: 1,

        duration: 0.8,

        ease: "elastic.out(1, 0.6)",

        overwrite: "auto"

      });

    });

  });

}


/* ============================================================
   08. HERO SCROLL TRANSFORMATION
   ============================================================ */

function initializeScrollAnimations() {

  if (!window.gsap || !window.ScrollTrigger) return;

  if (window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches) return;

  gsap.registerPlugin(ScrollTrigger);

  ScrollTrigger.create({

    trigger: ".hero",

    start: "top top",

    end: "bottom top",

    scrub: 0.8,

    onUpdate: self => {

      const progress = self.progress;

      gsap.set(".big-results", {

        scale: 1 + 0.15 * progress,

        opacity: 1 - 0.4 * progress

      });

      gsap.set(".small-team", {

        y: -60 * progress,

        opacity: Math.max(0, 1 - progress * 1.5)

      });

      const moves = [

        { x: -260, y: -40, rot: -25 },

        { x: -200, y: 20, rot: -18 },

        { x: -120, y: 80, rot: -10 },

        { x: -40, y: 120, rot: -4 },

        { x: 40, y: 120, rot: 4 },

        { x: 120, y: 80, rot: 12 },

        { x: 200, y: 20, rot: 22 },

        { x: 260, y: -40, rot: 28 }

      ];

      $$(".card").forEach((card, i) => {

        const move = moves[i];

        if (!move) return;

        const rest =
          parseFloat(card.dataset.restRot) || 0;

        gsap.set(card, {

          x: move.x * progress,

          y: move.y * progress,

          rotation: rest + move.rot * progress

        });

      });

      gsap.set("#subline", {

        opacity: Math.max(0, 1 - progress * 2)

      });

    }

  });


  /* SECTION HEADINGS */

  gsap.from(
    ".eyebrow, .team-head h2, .team-head p",
    {

      opacity: 0,

      y: 30,

      duration: 0.9,

      stagger: 0.1,

      ease: "power3.out",

      scrollTrigger: {

        trigger: ".team-head",

        start: "top 80%"

      }

    }
  );


  /* PRODUCT CARDS */

  gsap.from(".t-card", {

    opacity: 0,

    y: 80,

    scale: 0.92,

    rotation: (i) =>
      i % 2 === 0 ? -3 : 3,

    duration: 1,

    stagger: 0.08,

    ease: "back.out(1.3)",

    scrollTrigger: {

      trigger: ".team-grid",

      start: "top 82%"

    }

  });


  /* STORY REVEAL */

  if ($(".story-section")) {

    gsap.from(".story-section", {

      opacity: 0,

      y: 60,

      duration: 1,

      ease: "power3.out",

      scrollTrigger: {

        trigger: ".story-section",

        start: "top 85%"

      }

    });

  }


  /* STATS REVEAL */

  gsap.from(".stats-inner", {

    opacity: 0,

    y: 60,

    scale: 0.97,

    duration: 1.2,

    ease: "power3.out",

    scrollTrigger: {

      trigger: ".stats",

      start: "top 80%"

    }

  });


  /* ORDER SECTION */

  if ($(".order-section")) {

    gsap.from(".order-form, .order-aside", {

      opacity: 0,

      y: 45,

      duration: 0.9,

      stagger: 0.15,

      ease: "power3.out",

      scrollTrigger: {

        trigger: ".order-section",

        start: "top 80%"

      }

    });

  }

}


/* ============================================================
   09. ANIMATED COUNTERS
   ============================================================ */

function initializeCounters() {

  if (!window.gsap) return;

  const counters = $$(".stat-block .num");

  if (!counters.length) return;

  const animateCounter = el => {

    const target =
      parseFloat(el.dataset.count);

    const span = $("span", el);

    if (!span || !Number.isFinite(target)) return;

    const counter = { value: 0 };

    gsap.to(counter, {

      value: target,

      duration: 2,

      ease: "power2.out",

      onUpdate: () => {

        span.textContent =
          Math.floor(counter.value).toLocaleString();

      }

    });

  };

  if (window.ScrollTrigger) {

    ScrollTrigger.create({

      trigger: ".stats",

      start: "top 75%",

      once: true,

      onEnter: () => {

        counters.forEach(animateCounter);

      }

    });

  } else {

    counters.forEach(animateCounter);

  }

}


/* ============================================================
   10. PRODUCT CARDS
   ============================================================ */

function initializeProductCards() {

  const cards = $$(".product-card");

  cards.forEach((card, index) => {

    const button = $(".product-button", card);

    if (!button) return;

    button.addEventListener("click", () => {

      const productKey =
        card.dataset.product ||
        Object.keys(IMAZIGHN.products)[index];

      selectProduct(productKey);

      safeScrollTo("#order");

    });

  });

}


/* ============================================================
   11. PRODUCT SELECTION
   ============================================================ */

function initializeProductSelection() {

  const select = elements.productSelect;

  if (!select) return;

  select.addEventListener("change", () => {

    selectProduct(select.value);

  });

  if (select.value && getProduct(select.value)) {

    selectProduct(select.value);

  } else {

    const firstProduct =
      Object.keys(IMAZIGHN.products)[0];

    selectProduct(firstProduct);

  }

}


function selectProduct(productKey) {

  const product = getProduct(productKey);

  if (!product) {

    console.warn("Unknown IMAZIGHN product:", productKey);

    return;

  }

  if (elements.productSelect) {

    elements.productSelect.value = productKey;

  }

  updateProductPreview(product);

  updateOrderSummary();

  updateSelectedProductCard(productKey);

  document.dispatchEvent(

    new CustomEvent("imazighn:product-change", {

      detail: {

        key: productKey,

        product: product

      }

    })

  );

}


/* ============================================================
   12. PRODUCT PREVIEW
   ============================================================ */

function updateProductPreview(product) {

  if (elements.frontImage) {

    elements.frontImage.src = product.front;

    elements.frontImage.alt =
      `${product.name} - Front`;

  }

  if (elements.backImage) {

    elements.backImage.src = product.back;

    elements.backImage.alt =
      `${product.name} - Back`;

  }

  const frontLabel =
    $(".preview-front-label");

  const backLabel =
    $(".preview-back-label");

  if (frontLabel) {

    frontLabel.textContent = "FRONT VIEW";

  }

  if (backLabel) {

    backLabel.textContent = "BACK VIEW";

  }

  const preview = elements.preview;

  if (preview) {

    preview.dataset.product = product.name;

  }

}


/* ============================================================
   13. SELECTED PRODUCT CARD STATE
   ============================================================ */

function updateSelectedProductCard(productKey) {

  $$(".product-card").forEach((card, index) => {

    const key =
      card.dataset.product ||
      Object.keys(IMAZIGHN.products)[index];

    const selected = key === productKey;

    card.classList.toggle("selected", selected);

    const button = $(".product-button", card);

    if (button) {

      button.setAttribute(
        "aria-pressed",
        String(selected)
      );

    }

  });

}


/* ============================================================
   14. IMAGE FALLBACKS
   ============================================================ */

function initializeImageFallbacks() {

  $$("img").forEach(img => {

    img.addEventListener("error", () => {

      img.classList.add("image-unavailable");

      console.warn(
        "Image not found:",
        img.getAttribute("src")
      );

    });

  });

}


/* ============================================================
   15. ORDER FORM INITIALIZATION
   ============================================================ */

function initializeOrderForm() {

  const form = elements.orderForm;

  if (!form) return;

  const fields = [

    elements.productSelect,

    elements.sizeSelect,

    elements.genderSelect,

    elements.customerName,

    elements.customerPhone,

    elements.customerCity,

    elements.customerAddress,

    elements.customerNote

  ];

  fields.filter(Boolean).forEach(field => {

    field.addEventListener("change", updateOrderSummary);

    field.addEventListener("input", updateOrderSummary);

  });


  if (elements.customerPhone) {

    elements.customerPhone.addEventListener(
      "input",
      validateMoroccanPhone
    );

  }


  form.addEventListener("submit", event => {

    event.preventDefault();

    handleOrderSubmission();

  });

}


/* ============================================================
   16. MOROCCAN PHONE VALIDATION
   ============================================================ */

function validateMoroccanPhone() {

  const field = elements.customerPhone;

  if (!field) return false;

  const digits = field.value.replace(/\D/g, "");

  const valid =
    /^(0[5-7]\d{8}|212[5-7]\d{8})$/.test(digits);

  field.setCustomValidity(

    valid || digits.length === 0
      ? ""
      : "أدخل رقم هاتف مغربي صحيحاً."

  );

  return valid;

}


/* ============================================================
   17. ORDER SUMMARY
   ============================================================ */

function updateOrderSummary() {

  const product = getSelectedProduct();

  const summary = elements.orderSummary;

  if (!summary) return;

  const productName =
    product ? product.name : "لم يتم اختيار المنتج";

  const size =
    elements.sizeSelect?.value || "—";

  const gender =
    elements.genderSelect?.value || "—";

  const productNameElement =
    $("#summaryProduct", summary);

  const sizeElement =
    $("#summarySize", summary);

  const genderElement =
    $("#summaryGender", summary);

  const priceElement =
    $("#summaryPrice", summary);

  const shippingElement =
    $("#summaryShipping", summary);

  const totalElement =
    $("#summaryTotal", summary);

  if (productNameElement) {

    productNameElement.textContent = productName;

  }

  if (sizeElement) {

    sizeElement.textContent = size;

  }

  if (genderElement) {

    genderElement.textContent = gender;

  }

  if (priceElement) {

    priceElement.textContent =
      formatPrice(IMAZIGHN.price);

  }

  if (shippingElement) {

    shippingElement.textContent =
      "Included";

  }

  if (totalElement) {

    totalElement.textContent =
      formatPrice(
        IMAZIGHN.price + IMAZIGHN.shipping
      );

  }

  const total = $("#summaryTotal");

  if (total) {

    total.textContent =
      formatPrice(IMAZIGHN.price);

  }

}


/* ============================================================
   18. ORDER DATA
   ============================================================ */

function collectOrderData() {

  const productKey =
    elements.productSelect?.value || "";

  const product = getProduct(productKey);

  return {

    store: IMAZIGHN.name,

    product_key: productKey,

    product_name: product?.name || "",

    color: product?.color || "",

    logo: product?.logo || "",

    size: elements.sizeSelect?.value || "",

    gender: elements.genderSelect?.value || "",

    customer: {

      name: elements.customerName?.value.trim() || "",

      phone: elements.customerPhone?.value.trim() || "",

      city: elements.customerCity?.value.trim() || "",

      address:
        elements.customerAddress?.value.trim() || "",

      note: elements.customerNote?.value.trim() || ""

    },

    price: IMAZIGHN.price,

    shipping: IMAZIGHN.shipping,

    total: IMAZIGHN.price + IMAZIGHN.shipping,

    currency: IMAZIGHN.currency,

    created_at: new Date().toISOString()

  };

}


/* ============================================================
   19. ORDER VALIDATION
   ============================================================ */

function validateOrder(data) {

  const errors = [];

  if (!data.product_key) {

    errors.push("يرجى اختيار تصميم الهودي.");

  }

  if (!IMAZIGHN.sizes.includes(data.size)) {

    errors.push("يرجى اختيار المقاس.");

  }

  if (!["men", "women"].includes(data.gender)) {

    errors.push("يرجى اختيار الفئة.");

  }

  if (data.customer.name.length < 3) {

    errors.push("يرجى إدخال الاسم الكامل.");

  }

  const phone =
    data.customer.phone.replace(/\D/g, "");

  if (!/^(0[5-7]\d{8}|212[5-7]\d{8})$/.test(phone)) {

    errors.push("يرجى إدخال رقم هاتف مغربي صحيح.");

  }

  if (data.customer.city.length < 2) {

    errors.push("يرجى إدخال المدينة.");

  }

  if (data.customer.address.length < 5) {

    errors.push("يرجى إدخال عنوان التوصيل بالتفصيل.");

  }

  return errors;

}


/* ============================================================
   20. ORDER SUBMISSION
   ============================================================ */

/*
  IMPORTANT:

  This function validates and prepares the order.

  It does NOT send orders to Todify yet.

  A secure backend and an official Todify API or
  supported order-integration endpoint are required.

  Never place a private API key in this JavaScript file.
*/

async function handleOrderSubmission() {

  const form = elements.orderForm;

  if (!form) return;

  if (!form.reportValidity()) return;

  const data = collectOrderData();

  const errors = validateOrder(data);

  if (errors.length) {

    alert(errors.join("\n"));

    return;

  }

  const submitButton = elements.submitOrder;

  if (submitButton) {

    submitButton.disabled = true;

    submitButton.textContent =
      "جاري تجهيز الطلب...";

  }

  try {

    /*
      Todify connection will be added here after
      confirming the official API or integration method.
    */

    console.info(
      "IMAZIGHN order prepared:",
      data
    );

    alert(
      "تم التحقق من معلومات طلبك بنجاح.\n\n" +
      "لكن إرسال الطلب إلى Todify لم يتم تفعيله بعد.\n" +
      "سنفعّل الإرسال بعد إعداد الربط الآمن."
    );

  } catch (error) {

    console.error("Order error:", error);

    alert(
      "حدث خطأ أثناء تجهيز الطلب. حاول مرة أخرى."
    );

  } finally {

    if (submitButton) {

      submitButton.disabled = false;

      submitButton.textContent =
        "تأكيد الطلب";

    }

  }

}


/* ============================================================
   21. BUTTON INTERACTIONS
   ============================================================ */

function initializeButtons() {

  $$(".nav-cta, .arrow-pill, .product-button, .story-button")
    .forEach(button => {

      button.addEventListener("click", () => {

        if (
          !window.gsap ||
          window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches
        ) return;

        gsap.fromTo(

          button,

          { scale: 1 },

          {

            scale: 0.96,

            duration: 0.12,

            yoyo: true,

            repeat: 1,

            ease: "power2.inOut"

          }

        );

      });

    });


  /* HERO CTA */

  const heroButton = $(".arrow-pill");

  if (heroButton) {

    heroButton.addEventListener("click", () => {

      safeScrollTo("#collection");

    });

  }


  /* NAV CTA */

  const navButton = $(".nav-cta");

  if (navButton) {

    navButton.addEventListener("click", () => {

      safeScrollTo("#collection");

    });

  }


  /* STORY BUTTON */

  const storyButton = $(".story-button");

  if (storyButton) {

    storyButton.addEventListener("click", () => {

      safeScrollTo("#order");

    });

  }


  /* BIG RESULTS LETTER ANIMATION */

  const bigResultsWrap =
    $(".big-results-wrap");

  if (bigResultsWrap && window.gsap) {

    bigResultsWrap.addEventListener(
      "mouseenter",
      () => {

        gsap.to(".big-results .letter", {

          y: -8,

          duration: 0.5,

          stagger: 0.03,

          ease: "back.out(1.6)"

        });

      }
    );

    bigResultsWrap.addEventListener(
      "mouseleave",
      () => {

        gsap.to(".big-results .letter", {

          y: 0,

          duration: 0.6,

          stagger: 0.03,

          ease: "elastic.out(1, 0.6)"

        });

      }
    );

  }

}


/* ============================================================
   22. FORM FIELD VISUAL FEEDBACK
   ============================================================ */

$$(".form-group input, .form-group select, .form-group textarea")
  .forEach(field => {

    field.addEventListener("focus", () => {

      field.closest(".form-group")?.classList.add("focused");

    });

    field.addEventListener("blur", () => {

      field.closest(".form-group")?.classList.remove("focused");

    });

  });


/* ============================================================
   23. GLOBAL PRODUCT API
   ============================================================ */

window.IMAZIGHNStore = {

  products: IMAZIGHN.products,

  price: IMAZIGHN.price,

  selectProduct,

  getSelectedProduct,

  collectOrderData,

  updateOrderSummary

};


/* ============================================================
   24. INITIALIZATION COMPLETE
   ============================================================ */

console.info(
  "%c IMAZIGHN STORE ",
  "background:#111;color:#fff;padding:8px 14px;font-weight:bold;"
);

console.info(
  "Store interface initialized successfully."
);
