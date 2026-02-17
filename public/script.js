"use strict";

document.documentElement.classList.add("js-enabled");

const siteData = {
  navigationLinks: [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "About", href: "#about" },
    { name: "Location", href: "#location" },
    { name: "Contact", href: "#contact" }
  ],
  featuredProducts: [
    {
      id: 1,
      name: "Classic Espresso",
      description: "Rich, bold, and perfectly extracted from our house blend beans",
      price: "$3.50",
      image:
        "https://images.unsplash.com/photo-1583165278997-0250ea5d72e2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwzfHxlc3ByZXNzb3xlbnwwfHx8fDE3NjkyNTE3MDd8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      id: 2,
      name: "Signature Latte",
      description: "Silky smooth espresso with perfectly steamed milk and artful foam",
      price: "$4.75",
      image:
        "https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NjkyNTE3MDF8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      id: 3,
      name: "Caramel Macchiato",
      description: "Sweet caramel meets velvety espresso in this indulgent favorite",
      price: "$5.25",
      image:
        "https://images.unsplash.com/photo-1497636577773-f1231844b336?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwyfHxsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NjkyNTE3MDF8MA&ixlib=rb-4.1.0&q=85"
    },
    {
      id: 4,
      name: "Cold Brew",
      description: "Slow-steeped for 24 hours for a smooth, refreshing finish",
      price: "$4.50",
      image:
        "https://images.unsplash.com/photo-1596952954288-16862d37405b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHw0fHxlc3ByZXNzb3xlbnwwfHx8fDE3NjkyNTE3MDd8MA&ixlib=rb-4.1.0&q=85"
    }
  ],
  aboutContent: {
    paragraphs: [
      "At Aroma & Brew Cafe, we believe that every cup of coffee tells a story. Founded in 2015, our journey began with a simple passion: to craft the perfect cup of coffee that brings people together.",
      "We source our beans directly from sustainable farms across the globe, roasting them in small batches to ensure optimal freshness and flavor. Our skilled baristas are trained in the art of coffee-making, bringing years of expertise to every drink they create.",
      "More than just a coffee shop, we have created a community space where friends meet, ideas are born, and moments are savored. Welcome to our family."
    ]
  },
  menuItems: {
    coffee: [
      { name: "Espresso", description: "Pure, intense coffee essence", price: "$3.50" },
      { name: "Americano", description: "Espresso with hot water", price: "$3.75" },
      { name: "Cappuccino", description: "Equal parts espresso, steamed milk, foam", price: "$4.50" },
      { name: "Latte", description: "Espresso with steamed milk", price: "$4.75" },
      { name: "Mocha", description: "Espresso, chocolate, steamed milk", price: "$5.25" },
      { name: "Cold Brew", description: "24-hour slow-steeped perfection", price: "$4.50" }
    ],
    pastries: [
      { name: "Butter Croissant", description: "Flaky, buttery French classic", price: "$3.25" },
      { name: "Almond Danish", description: "Sweet almond cream filling", price: "$3.75" },
      { name: "Blueberry Muffin", description: "Fresh blueberries, cinnamon streusel", price: "$3.50" },
      { name: "Chocolate Eclair", description: "Cream-filled, chocolate glazed", price: "$4.25" },
      { name: "Cinnamon Roll", description: "Warm, gooey, cream cheese frosting", price: "$4.00" }
    ],
    specials: [
      { name: "Lavender Latte", description: "Calming lavender with smooth espresso", price: "$5.50" },
      { name: "Maple Bacon Cold Brew", description: "Sweet maple, smoky bacon notes", price: "$5.75" },
      { name: "Honey Oat Latte", description: "Local honey, oat milk, espresso", price: "$5.25" },
      { name: "Affogato", description: "Espresso over vanilla gelato", price: "$6.00" }
    ]
  },
  locationInfo: {
    address: "123 Coffee Lane, Brewville, CA 90210",
    phone: "(555) 123-BREW",
    email: "hello@aromaandbrew.com",
    hours: [
      { day: "Monday - Friday", time: "6:00 AM - 8:00 PM" },
      { day: "Saturday", time: "7:00 AM - 9:00 PM" },
      { day: "Sunday", time: "8:00 AM - 6:00 PM" }
    ]
  },
  galleryImages: [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NjkyNTE3MDF8MA&ixlib=rb-4.1.0&q=85",
      alt: "Latte Art"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1623334044303-241021148842?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHwxfHxwYXN0cmllc3xlbnwwfHx8fDE3NjkyNDM2NzF8MA&ixlib=rb-4.1.0&q=85",
      alt: "Fresh Pastries"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1511081692775-05d0f180a065?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2OTV8MHwxfHNlYXJjaHw0fHxjb2ZmZWUlMjBzaG9wfGVufDB8fHx8MTc2OTI1MTY4OXww&ixlib=rb-4.1.0&q=85",
      alt: "Cafe Interior"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1532713107108-dfb5d8d2fc42?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDN8MHwxfHNlYXJjaHwxfHxiYXJpc3RhfGVufDB8fHx8MTc2OTI1MTcxOXww&ixlib=rb-4.1.0&q=85",
      alt: "Barista at Work"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1534432182912-63863115e106?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHwyfHxwYXN0cmllc3xlbnwwfHx8fDE3NjkyNDM2NzF8MA&ixlib=rb-4.1.0&q=85",
      alt: "Croissants"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1579265898841-79c7890d69cf?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxsYXR0ZSUyMGFydHxlbnwwfHx8fDE3NjkyNTE3MDF8MA&ixlib=rb-4.1.0&q=85",
      alt: "Latte Art Design"
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1515823662972-da6a2e4d3002?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1MDZ8MHwxfHNlYXJjaHw0fHxwYXN0cmllc3xlbnwwfHx8fDE3NjkyNDM2NzF8MA&ixlib=rb-4.1.0&q=85",
      alt: "Bakery Display"
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1583165278997-0250ea5d72e2?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA4Mzl8MHwxfHNlYXJjaHwzfHxlc3ByZXNzb3xlbnwwfHx8fDE3NjkyNTE3MDd8MA&ixlib=rb-4.1.0&q=85",
      alt: "Espresso Shot"
    }
  ],
  testimonials: [
    {
      id: 1,
      quote:
        "The best latte I have ever had! The atmosphere is cozy and the staff makes you feel like family. My morning ritual would not be complete without Aroma & Brew.",
      author: "Sarah M.",
      rating: 5
    },
    {
      id: 2,
      quote:
        "Finally found my coffee home! Their cold brew is incredibly smooth, and the pastries are always fresh. It has become my go-to spot for remote work.",
      author: "James K.",
      rating: 5
    },
    {
      id: 3,
      quote:
        "As a coffee enthusiast, I am impressed by their attention to detail. From bean sourcing to pour technique, everything is done with care. Highly recommend!",
      author: "Emily R.",
      rating: 5
    },
    {
      id: 4,
      quote:
        "The caramel macchiato here is absolutely divine. The cafe has such a warm, welcoming vibe. Perfect for catching up with friends or just enjoying quiet time.",
      author: "Michael T.",
      rating: 5
    }
  ]
};

const state = {
  menuCategory: "coffee",
  testimonialIndex: 0,
  testimonialTimer: null,
  testimonialResumeTimer: null,
  newsletterSubmitting: false,
  newsletterSubscribed: false
};

const dom = {
  header: document.getElementById("site-header"),
  heroBgImage: document.getElementById("hero-bg-image"),
  progressBar: document.getElementById("scroll-progress-bar"),
  mobileMenu: document.getElementById("mobile-menu"),
  menuToggle: document.getElementById("menu-toggle"),
  featuredGrid: document.getElementById("featured-grid"),
  aboutParagraphs: document.getElementById("about-paragraphs"),
  menuTabs: document.getElementById("menu-tabs"),
  menuItems: document.getElementById("menu-items"),
  locationAddress: document.getElementById("location-address"),
  locationHours: document.getElementById("location-hours"),
  locationPhone: document.getElementById("location-phone"),
  locationEmail: document.getElementById("location-email"),
  galleryGrid: document.getElementById("gallery-grid"),
  galleryModal: document.getElementById("gallery-modal"),
  galleryModalImage: document.getElementById("gallery-modal-image"),
  galleryModalCaption: document.getElementById("gallery-modal-caption"),
  galleryClose: document.getElementById("gallery-close"),
  testimonialTrack: document.getElementById("testimonial-track"),
  testimonialDots: document.getElementById("testimonial-dots"),
  testimonialPrev: document.getElementById("testimonial-prev"),
  testimonialNext: document.getElementById("testimonial-next"),
  testimonialShell: document.querySelector(".testimonial-shell"),
  newsletterForm: document.getElementById("newsletter-form"),
  newsletterEmail: document.getElementById("newsletter-email"),
  newsletterButton: document.getElementById("newsletter-button"),
  newsletterButtonLabel: document.getElementById("newsletter-button-label"),
  backToTop: document.getElementById("back-to-top"),
  heroBeans: document.getElementById("hero-beans"),
  footerAddress: document.getElementById("footer-address"),
  footerPhone: document.getElementById("footer-phone"),
  footerEmail: document.getElementById("footer-email"),
  footerHours: document.getElementById("footer-hours"),
  copyrightText: document.getElementById("copyright-text")
};

init();

function init() {
  bindScrollButtons();
  initMobileMenu();
  renderFeaturedProducts();
  renderAboutContent();
  renderMenuTabs();
  renderMenuItems();
  renderLocation();
  renderGallery();
  renderTestimonials();
  renderFooterContent();
  createHeroBeans();
  initNewsletter();
  initGalleryModal();
  initTestimonialsControls();
  initBackToTop();
  initScrollEffects();
  initRevealAnimations();
}

function bindScrollButtons() {
  document.querySelectorAll("[data-scroll]").forEach((button) => {
    button.addEventListener("click", () => {
      scrollToSection(button.getAttribute("data-scroll"));
      closeMobileMenu();
    });
  });
}

function scrollToSection(selector) {
  if (!selector) {
    return;
  }
  const target = document.querySelector(selector);
  if (!target) {
    return;
  }
  target.scrollIntoView({ behavior: "smooth" });
}

function initMobileMenu() {
  dom.menuToggle.addEventListener("click", () => {
    const isOpen = dom.mobileMenu.classList.toggle("open");
    dom.menuToggle.classList.toggle("is-open", isOpen);
    dom.menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
}

function closeMobileMenu() {
  dom.mobileMenu.classList.remove("open");
  dom.menuToggle.classList.remove("is-open");
  dom.menuToggle.setAttribute("aria-expanded", "false");
}

function renderFeaturedProducts() {
  dom.featuredGrid.innerHTML = siteData.featuredProducts
    .map((product) => {
      return `
        <article class="card reveal">
          <div class="card-image-wrap">
            <img src="${product.image}" alt="${product.name}" />
          </div>
          <div class="card-body">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <div class="card-meta">
              <span class="card-price">${product.price}</span>
              <span class="card-note">Served In-Cafe</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderAboutContent() {
  dom.aboutParagraphs.innerHTML = siteData.aboutContent.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("");
}

function renderMenuTabs() {
  dom.menuTabs.innerHTML = Object.keys(siteData.menuItems)
    .map((category) => {
      const activeClass = category === state.menuCategory ? "active" : "";
      return `<button type="button" class="menu-tab ${activeClass}" data-category="${category}">${category}</button>`;
    })
    .join("");

  dom.menuTabs.querySelectorAll(".menu-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.menuCategory = tab.getAttribute("data-category");
      renderMenuTabs();
      renderMenuItems();
    });
  });
}

function renderMenuItems() {
  const items = siteData.menuItems[state.menuCategory];
  dom.menuItems.innerHTML = items
    .map((item) => {
      return `
        <div class="menu-item">
          <div>
            <h4>${item.name}</h4>
            <p>${item.description}</p>
          </div>
          <span class="menu-price">${item.price}</span>
        </div>
      `;
    })
    .join("");

  requestAnimationFrame(() => {
    dom.menuItems.querySelectorAll(".menu-item").forEach((item) => {
      item.classList.add("visible");
    });
  });
}

function renderLocation() {
  dom.locationAddress.textContent = siteData.locationInfo.address;
  dom.locationPhone.textContent = siteData.locationInfo.phone;
  dom.locationPhone.href = `tel:${siteData.locationInfo.phone}`;
  dom.locationEmail.textContent = siteData.locationInfo.email;
  dom.locationEmail.href = `mailto:${siteData.locationInfo.email}`;

  dom.locationHours.innerHTML = siteData.locationInfo.hours
    .map((schedule) => `<div class="hours-row"><span>${schedule.day}</span><strong>${schedule.time}</strong></div>`)
    .join("");
}

function renderGallery() {
  dom.galleryGrid.innerHTML = siteData.galleryImages
    .map((image) => {
      return `
        <figure class="gallery-item reveal" data-image-id="${image.id}">
          <img src="${image.src}" alt="${image.alt}" />
          <figcaption>${image.alt}</figcaption>
        </figure>
      `;
    })
    .join("");

  dom.galleryGrid.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const imageId = Number(item.getAttribute("data-image-id"));
      const image = siteData.galleryImages.find((entry) => entry.id === imageId);
      if (image) {
        openGalleryModal(image);
      }
    });
  });
}

function openGalleryModal(image) {
  dom.galleryModalImage.src = image.src;
  dom.galleryModalImage.alt = image.alt;
  dom.galleryModalCaption.textContent = image.alt;
  dom.galleryModal.classList.add("open");
  dom.galleryModal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeGalleryModal() {
  dom.galleryModal.classList.remove("open");
  dom.galleryModal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function initGalleryModal() {
  dom.galleryClose.addEventListener("click", closeGalleryModal);
  dom.galleryModal.addEventListener("click", (event) => {
    if (event.target === dom.galleryModal) {
      closeGalleryModal();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeGalleryModal();
    }
  });
}

function renderTestimonials() {
  dom.testimonialTrack.innerHTML = siteData.testimonials
    .map((testimonial) => {
      const initials = testimonial.author
        .split(" ")
        .map((token) => token.replace(".", ""))
        .slice(0, 2)
        .join("")
        .toUpperCase();
      const stars = Array.from({ length: testimonial.rating }, () => '<span class="star">&#9733;</span>').join("");
      return `
        <article class="testimonial-slide">
          <div class="testimonial-top">
            <div class="testimonial-avatar">${initials}</div>
            <div class="testimonial-meta">
              <h3 class="testimonial-author">${testimonial.author}</h3>
              <p>Cafe Guest</p>
            </div>
          </div>
          <p class="testimonial-text">"${testimonial.quote}"</p>
          <div class="testimonial-stars">${stars}</div>
        </article>
      `;
    })
    .join("");

  dom.testimonialDots.innerHTML = siteData.testimonials
    .map((testimonial, index) => {
      const activeClass = index === state.testimonialIndex ? "active" : "";
      return `<button type="button" class="dot ${activeClass}" data-dot-index="${testimonial.id - 1}" aria-label="Go to testimonial ${
        index + 1
      }"></button>`;
    })
    .join("");

  updateTestimonialSlide();
  startTestimonialsAutoplay();
}

function initTestimonialsControls() {
  dom.testimonialPrev.addEventListener("click", () => {
    goToPreviousTestimonial();
    pauseTestimonialsAutoplay();
  });
  dom.testimonialNext.addEventListener("click", () => {
    goToNextTestimonial();
    pauseTestimonialsAutoplay();
  });

  dom.testimonialDots.addEventListener("click", (event) => {
    const dot = event.target.closest("[data-dot-index]");
    if (!dot) {
      return;
    }
    state.testimonialIndex = Number(dot.getAttribute("data-dot-index"));
    updateTestimonialSlide();
    pauseTestimonialsAutoplay();
  });

  if (dom.testimonialShell) {
    dom.testimonialShell.addEventListener("mouseenter", stopTestimonialsAutoplay);
    dom.testimonialShell.addEventListener("mouseleave", startTestimonialsAutoplay);
  }
}

function updateTestimonialSlide() {
  dom.testimonialTrack.style.transform = `translate3d(-${state.testimonialIndex * 100}%, 0, 0)`;
  dom.testimonialDots.querySelectorAll(".dot").forEach((dot, index) => {
    dot.classList.toggle("active", index === state.testimonialIndex);
  });
}

function goToPreviousTestimonial() {
  const total = siteData.testimonials.length;
  state.testimonialIndex = (state.testimonialIndex - 1 + total) % total;
  updateTestimonialSlide();
}

function goToNextTestimonial() {
  const total = siteData.testimonials.length;
  state.testimonialIndex = (state.testimonialIndex + 1) % total;
  updateTestimonialSlide();
}

function startTestimonialsAutoplay() {
  stopTestimonialsAutoplay();
  state.testimonialTimer = window.setInterval(() => {
    goToNextTestimonial();
  }, 5000);
}

function stopTestimonialsAutoplay() {
  window.clearInterval(state.testimonialTimer);
  state.testimonialTimer = null;
}

function pauseTestimonialsAutoplay() {
  stopTestimonialsAutoplay();
  window.clearTimeout(state.testimonialResumeTimer);
  state.testimonialResumeTimer = window.setTimeout(() => {
    startTestimonialsAutoplay();
  }, 9000);
}

function initNewsletter() {
  dom.newsletterForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (state.newsletterSubmitting || state.newsletterSubscribed || !dom.newsletterEmail.value.trim()) {
      return;
    }

    state.newsletterSubmitting = true;
    updateNewsletterButton();
    createRipple(dom.newsletterButton);

    await wait(1500);

    state.newsletterSubmitting = false;
    state.newsletterSubscribed = true;
    dom.newsletterEmail.value = "";
    updateNewsletterButton();

    window.setTimeout(() => {
      state.newsletterSubscribed = false;
      updateNewsletterButton();
    }, 5000);
  });
}

function updateNewsletterButton() {
  dom.newsletterButton.disabled = state.newsletterSubmitting || state.newsletterSubscribed;
  dom.newsletterEmail.disabled = state.newsletterSubscribed;
  dom.newsletterButton.classList.remove("loading", "success");

  if (state.newsletterSubmitting) {
    dom.newsletterButton.classList.add("loading");
    dom.newsletterButtonLabel.textContent = "Subscribing...";
    return;
  }
  if (state.newsletterSubscribed) {
    dom.newsletterButton.classList.add("success");
    dom.newsletterButtonLabel.textContent = "Subscribed!";
    return;
  }
  dom.newsletterButtonLabel.textContent = "Subscribe";
}

function createRipple(button) {
  const rect = button.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "ripple-effect";
  ripple.style.left = `${rect.width / 2}px`;
  ripple.style.top = `${rect.height / 2}px`;
  button.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 600);
}

function renderFooterContent() {
  dom.footerAddress.textContent = siteData.locationInfo.address;
  dom.footerPhone.textContent = siteData.locationInfo.phone;
  dom.footerPhone.href = `tel:${siteData.locationInfo.phone}`;
  dom.footerEmail.textContent = siteData.locationInfo.email;
  dom.footerEmail.href = `mailto:${siteData.locationInfo.email}`;

  dom.footerHours.innerHTML = siteData.locationInfo.hours
    .map((entry) => `<li><span>${entry.day}</span><span>${entry.time}</span></li>`)
    .join("");

  dom.copyrightText.textContent = `(c) ${new Date().getFullYear()} Aroma & Brew Cafe. All rights reserved.`;
}

function initBackToTop() {
  dom.backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function initScrollEffects() {
  const applyScrollEffects = () => {
    const scrollTop = window.scrollY;
    const doc = document.documentElement;
    const totalHeight = doc.scrollHeight - doc.clientHeight;
    const progress = totalHeight <= 0 ? 0 : (scrollTop / totalHeight) * 100;

    dom.progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    dom.header.classList.toggle("is-scrolled", scrollTop > 50);
    dom.backToTop.classList.toggle("show", scrollTop > 500);
    dom.heroBgImage.style.transform = `translateY(${scrollTop * 0.35}px)`;
  };

  window.addEventListener("scroll", applyScrollEffects, { passive: true });
  applyScrollEffects();
}

function createHeroBeans() {
  for (let i = 0; i < 15; i += 1) {
    const bean = document.createElement("div");
    bean.className = "coffee-bean";
    bean.style.left = `${Math.random() * 100}%`;
    bean.style.top = `${Math.random() * 100}%`;
    bean.style.animationDelay = `${Math.random() * 5}s`;
    bean.style.animationDuration = `${8 + Math.random() * 4}s`;
    bean.innerHTML = `
      <svg width="24" height="32" viewBox="0 0 24 32" fill="currentColor" aria-hidden="true">
        <ellipse cx="12" cy="16" rx="10" ry="14"></ellipse>
        <path d="M12 4 C 8 10, 8 22, 12 28" stroke="rgba(0,0,0,0.3)" stroke-width="1.5" fill="none"></path>
      </svg>
    `;
    dom.heroBeans.appendChild(bean);
  }
}

function initRevealAnimations() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: "0px 0px 10% 0px" }
  );

  document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
}

function wait(ms) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms);
  });
}
