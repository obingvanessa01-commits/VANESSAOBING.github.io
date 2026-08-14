/* ============================================================
   VANESSA OBING — Portfolio Scripts
   Custom cursor • Mobile menu • Reveals • Galleries • Form
   ============================================================ */

(function () {
  "use strict";

  /* -------------------- Custom Cursor -------------------- */
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");

  if (cursorDot && cursorRing && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.left = mouseX + "px";
      cursorDot.style.top = mouseY + "px";
    });

    // Smooth ring follow
    function animateRing() {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      cursorRing.style.left = ringX + "px";
      cursorRing.style.top = ringY + "px";
      requestAnimationFrame(animateRing);
    }
    animateRing();

    // Expand on interactive elements
    const interactive = document.querySelectorAll("a, button, .clickable-gallery, .service, input, textarea");
    interactive.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursorRing.style.width = "56px";
        cursorRing.style.height = "56px";
        cursorRing.style.background = "rgba(212, 165, 116, 0.12)";
      });
      el.addEventListener("mouseleave", () => {
        cursorRing.style.width = "40px";
        cursorRing.style.height = "40px";
        cursorRing.style.background = "transparent";
      });
    });
  }

  /* -------------------- Header scroll effect -------------------- */
  const header = document.getElementById("header");
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 40) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* -------------------- Mobile Menu -------------------- */
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      navLinks.classList.toggle("open");
      document.body.classList.toggle("menu-open");
    });

    // Close menu when a link is clicked
    navLinks.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("open");
        document.body.classList.remove("menu-open");
      });
    });
  }

  /* -------------------- Active nav link on scroll -------------------- */
  const sections = document.querySelectorAll("section[id]");
  const navItems = document.querySelectorAll(".nav-link");

  function updateActiveNav() {
    const scrollPos = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((item) => {
          item.classList.remove("active");
          if (item.getAttribute("href") === `#${id}`) {
            item.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  /* -------------------- Reveal on scroll -------------------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    revealEls.forEach((el, i) => {
      // slight stagger via transition-delay
      el.style.transitionDelay = `${(i % 6) * 0.06}s`;
      revealObserver.observe(el);
    });
  } else {
    // Fallback
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* -------------------- Clickable Image Galleries -------------------- */
  const galleries = document.querySelectorAll(".clickable-gallery");

  galleries.forEach((gallery) => {
    const images = gallery.querySelectorAll(".gallery-image");
    const currentEl = gallery.querySelector(".current-slide");
    const totalEl = gallery.querySelector(".total-slides");

    if (images.length === 0) return;

    let index = 0;
    const total = images.length;

    // Set initial total
    if (totalEl) totalEl.textContent = String(total).padStart(2, "0");

    function showSlide(i) {
      images.forEach((img, idx) => {
        img.classList.toggle("active", idx === i);
      });
      if (currentEl) {
        currentEl.textContent = String(i + 1).padStart(2, "0");
      }
    }

    // Ensure first image is active
    showSlide(0);

    gallery.addEventListener("click", () => {
      index = (index + 1) % total;
      showSlide(index);
    });

    // Keyboard support when focused
    gallery.setAttribute("tabindex", "0");
    gallery.setAttribute("role", "button");
    gallery.setAttribute("aria-label", "Click to cycle project images");

    gallery.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        index = (index + 1) % total;
        showSlide(index);
      }
    });
  });

  /* -------------------- Contact Form -------------------- */
  const form = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const message = form.message.value.trim();

      // Basic validation
      if (!name || !email || !subject || !message) {
        setStatus("Please fill in all fields.", "error");
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setStatus("Please enter a valid email address.", "error");
        return;
      }

      // Simulate success (replace with real endpoint / Formspree / Netlify later)
      setStatus("Thank you! Your message has been sent.", "success");
      form.reset();

      // Optional: open mailto as fallback
      // const mailto = `mailto:obingvan@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`From: ${name} <${email}>\n\n${message}`)}`;
      // window.location.href = mailto;
    });
  }

  function setStatus(text, type) {
    if (!formStatus) return;
    formStatus.textContent = text;
    formStatus.className = "form-status " + type;

    // Clear after a few seconds on success
    if (type === "success") {
      setTimeout(() => {
        formStatus.textContent = "";
        formStatus.className = "form-status";
      }, 5000);
    }
  }

  /* -------------------- Back to top -------------------- */
  const backTop = document.getElementById("backTop");
  if (backTop) {
    backTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* -------------------- Subtle parallax on hero decor -------------------- */
  const decorOne = document.querySelector(".decor-one");
  const decorTwo = document.querySelector(".decor-two");

  if (decorOne || decorTwo) {
    window.addEventListener(
      "scroll",
      () => {
        const scrolled = window.scrollY;
        if (decorOne) {
          const speed = parseFloat(decorOne.dataset.speed) || 0.1;
          decorOne.style.transform = `translateY(${scrolled * speed}px)`;
        }
        if (decorTwo) {
          const speed = parseFloat(decorTwo.dataset.speed) || -0.08;
          decorTwo.style.transform = `translateY(${scrolled * speed}px)`;
        }
      },
      { passive: true }
    );
  }

  /* -------------------- Smooth scroll for anchor links (extra safety) -------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (targetId === "#" || targetId === "#home") {
        // already handled or top
        return;
      }
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
        window.scrollTo({ top, behavior: "smooth" });
      }
    });
  });
})();