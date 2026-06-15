/* ==========================================================================
   ABAYPARTAP SINGH — PORTFOLIO SCRIPT
   Handles: loader, custom cursor, particles, typing effect, scroll reveal,
   skill bar animation, counters, navbar, mobile menu, scroll progress,
   scroll-to-top, magnetic buttons, contact form validation, music toggle.
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ------------------------------------------------------------------ */
  /* 1. LOADER                                                            */
  /* ------------------------------------------------------------------ */
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("hidden");
    }, 600);
  });
  // Fallback in case load event already fired / takes too long
  setTimeout(() => loader.classList.add("hidden"), 2500);

  /* ------------------------------------------------------------------ */
  /* 2. CUSTOM CURSOR (mouse-follow glow)                                 */
  /* ------------------------------------------------------------------ */
  const cursorDot = document.getElementById("cursorDot");
  const cursorGlow = document.getElementById("cursorGlow");

  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    let glowX = 0, glowY = 0, targetX = 0, targetY = 0;

    window.addEventListener("mousemove", (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      cursorDot.style.left = `${e.clientX}px`;
      cursorDot.style.top = `${e.clientY}px`;
    });

    // Smooth lag for the glow circle
    function animateGlow() {
      glowX += (targetX - glowX) * 0.12;
      glowY += (targetY - glowY) * 0.12;
      cursorGlow.style.left = `${glowX}px`;
      cursorGlow.style.top = `${glowY}px`;
      requestAnimationFrame(animateGlow);
    }
    animateGlow();

    // Scale cursor on interactive elements
    document.querySelectorAll("a, button, .skill-card, .project-card").forEach((el) => {
      el.addEventListener("mouseenter", () => {
        cursorDot.style.transform = "translate(-50%, -50%) scale(2.5)";
      });
      el.addEventListener("mouseleave", () => {
        cursorDot.style.transform = "translate(-50%, -50%) scale(1)";
      });
    });
  } else {
    cursorDot.style.display = "none";
    cursorGlow.style.display = "none";
  }

  /* ------------------------------------------------------------------ */
  /* 3. FLOATING PARTICLES (hero background)                             */
  /* ------------------------------------------------------------------ */
  const particlesContainer = document.getElementById("particles");
  if (particlesContainer && !prefersReducedMotion) {
    const PARTICLE_COUNT = window.innerWidth < 768 ? 18 : 35;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const particle = document.createElement("span");
      particle.className = "particle";

      const size = Math.random() * 4 + 1; // 1px - 5px
      const startX = Math.random() * 100; // %
      const duration = Math.random() * 15 + 10; // 10s - 25s
      const delay = Math.random() * 20; // 0s - 20s
      const drift = (Math.random() - 0.5) * 200; // px

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${startX}%`;
      particle.style.bottom = `-10px`;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${delay}s`;
      particle.style.setProperty("--drift", `${drift}px`);

      particlesContainer.appendChild(particle);
    }
  }

  /* ------------------------------------------------------------------ */
  /* 4. TYPING ANIMATION (hero tagline)                                   */
  /* ------------------------------------------------------------------ */
  const typedTextEl = document.getElementById("typedText");
  const phrases = [
    "AI & ML Learner",
    "Python Developer",
    "Creative Tech Enthusiast"
  ];

  if (typedTextEl) {
    if (prefersReducedMotion) {
      typedTextEl.textContent = phrases.join(" | ");
    } else {
      let phraseIndex = 0;
      let charIndex = 0;
      let deleting = false;

      const separator = " | ";

      function typeLoop() {
        const current = phrases[phraseIndex];

        if (!deleting) {
          charIndex++;
          typedTextEl.textContent = current.substring(0, charIndex);

          if (charIndex === current.length) {
            // Pause then start deleting, but show separator + next phrase preview logic
            setTimeout(() => {
              deleting = true;
              typeLoop();
            }, 1400);
            return;
          }
        } else {
          charIndex--;
          typedTextEl.textContent = current.substring(0, charIndex);

          if (charIndex === 0) {
            deleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
          }
        }

        const speed = deleting ? 35 : 65;
        setTimeout(typeLoop, speed);
      }

      typeLoop();
    }
  }

  /* ------------------------------------------------------------------ */
  /* 5. SCROLL REVEAL ANIMATIONS (data-aos)                               */
  /* ------------------------------------------------------------------ */
  const aosElements = document.querySelectorAll("[data-aos]");

  if (prefersReducedMotion) {
    aosElements.forEach((el) => el.classList.add("aos-animate"));
  } else {
    const aosObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const delay = el.getAttribute("data-aos-delay");
            if (delay) {
              el.style.setProperty("--aos-delay", `${delay}ms`);
            }
            el.classList.add("aos-animate");
            aosObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    aosElements.forEach((el) => aosObserver.observe(el));
  }

  /* ------------------------------------------------------------------ */
  /* 6. SKILL BAR ANIMATION (animate on scroll into view)                 */
  /* ------------------------------------------------------------------ */
  const skillBars = document.querySelectorAll(".skill-bar-fill");

  const skillObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("animate");
          skillObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  skillBars.forEach((bar) => skillObserver.observe(bar));

  /* ------------------------------------------------------------------ */
  /* 7. ANIMATED COUNTERS (about section stats)                          */
  /* ------------------------------------------------------------------ */
  const counters = document.querySelectorAll(".stat-number");

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.getAttribute("data-count"), 10);
          let current = 0;
          const duration = 1200;
          const stepTime = Math.max(Math.floor(duration / target), 30);

          const tick = () => {
            current++;
            el.textContent = current;
            if (current < target) {
              setTimeout(tick, stepTime);
            } else {
              el.textContent = target;
            }
          };

          if (target > 0) {
            tick();
          }
          counterObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((el) => counterObserver.observe(el));

  /* ------------------------------------------------------------------ */
  /* 8. NAVBAR SCROLL STATE + ACTIVE LINK HIGHLIGHTING                    */
  /* ------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 40);
  });

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  /* ------------------------------------------------------------------ */
  /* 9. MOBILE MENU TOGGLE                                                */
  /* ------------------------------------------------------------------ */
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");

  hamburger.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    hamburger.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    mobileMenu.setAttribute("aria-hidden", String(!isOpen));
  });

  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      hamburger.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      mobileMenu.setAttribute("aria-hidden", "true");
    });
  });

  /* ------------------------------------------------------------------ */
  /* 10. SCROLL PROGRESS BAR                                              */
  /* ------------------------------------------------------------------ */
  const scrollProgress = document.getElementById("scrollProgress");

  window.addEventListener("scroll", () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
  });

  /* ------------------------------------------------------------------ */
  /* 11. SCROLL TO TOP BUTTON                                             */
  /* ------------------------------------------------------------------ */
  const scrollTopBtn = document.getElementById("scrollTop");

  window.addEventListener("scroll", () => {
    scrollTopBtn.classList.toggle("visible", window.scrollY > 500);
  });

  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
  });

  /* ------------------------------------------------------------------ */
  /* 12. MAGNETIC BUTTONS                                                 */
  /* ------------------------------------------------------------------ */
  if (!prefersReducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document.querySelectorAll(".magnetic").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.18}px, ${y * 0.3}px)`;
      });

      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "translate(0, 0)";
      });
    });
  }

  /* ------------------------------------------------------------------ */
  /* 13. AMBIENT MUSIC TOGGLE (off by default)                            */
  /* ------------------------------------------------------------------ */
  const musicToggle = document.getElementById("musicToggle");
  const ambientAudio = document.getElementById("ambientAudio");
  let musicPlaying = false;

  musicToggle.addEventListener("click", () => {
    if (!musicPlaying) {
      ambientAudio.volume = 0.3;
      ambientAudio.play().catch(() => {
        // Autoplay restrictions or missing file — fail silently, just update UI
      });
      musicPlaying = true;
    } else {
      ambientAudio.pause();
      musicPlaying = false;
    }
    musicToggle.classList.toggle("active", musicPlaying);
    musicToggle.setAttribute("aria-pressed", String(musicPlaying));
    musicToggle.querySelector("i").className = musicPlaying
      ? "fa-solid fa-volume-high"
      : "fa-solid fa-music";
  });

  /* ------------------------------------------------------------------ */
  /* 14. CONTACT FORM VALIDATION (Vanilla JS, no backend dependency)      */
  /* ------------------------------------------------------------------ */
  const form = document.getElementById("contactForm");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const messageError = document.getElementById("messageError");
  const formStatus = document.getElementById("formStatus");
  const submitText = document.getElementById("submitText");

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function validateField(input, errorEl, condition, message) {
    if (!condition) {
      input.classList.add("error");
      errorEl.textContent = message;
      return false;
    }
    input.classList.remove("error");
    errorEl.textContent = "";
    return true;
  }

  function validateName() {
    return validateField(
      nameInput,
      nameError,
      nameInput.value.trim().length >= 2,
      "Please enter your name (at least 2 characters)."
    );
  }

  function validateEmail() {
    return validateField(
      emailInput,
      emailError,
      EMAIL_REGEX.test(emailInput.value.trim()),
      "Please enter a valid email address."
    );
  }

  function validateMessage() {
    return validateField(
      messageInput,
      messageError,
      messageInput.value.trim().length >= 10,
      "Your message should be at least 10 characters."
    );
  }

  // Real-time validation on blur
  nameInput.addEventListener("blur", validateName);
  emailInput.addEventListener("blur", validateEmail);
  messageInput.addEventListener("blur", validateMessage);

  // Clear error as user types
  [nameInput, emailInput, messageInput].forEach((input) => {
    input.addEventListener("input", () => {
      input.classList.remove("error");
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isMessageValid = validateMessage();

    if (!isNameValid || !isEmailValid || !isMessageValid) {
      formStatus.textContent = "Please fix the errors above before submitting.";
      formStatus.className = "form-status error";
      return;
    }

    const submitBtn = form.querySelector(".form-submit");
    submitBtn.disabled = true;
    submitText.textContent = "Sending...";
    formStatus.textContent = "";
    formStatus.className = "form-status";

    const formData = new FormData(form);

    fetch(form.action, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" },
    })
      .then((response) => {
        if (response.ok) {
          formStatus.textContent = "Thanks! Your message has been sent successfully.";
          formStatus.className = "form-status success";
          form.reset();
        } else {
          formStatus.textContent = "Something went wrong. Please try again or email me directly.";
          formStatus.className = "form-status error";
        }
      })
      .catch(() => {
        formStatus.textContent = "Network error — please check your connection and try again.";
        formStatus.className = "form-status error";
      })
      .finally(() => {
        submitText.textContent = "Send Message";
        submitBtn.disabled = false;
      });
  });


  /* ------------------------------------------------------------------ */
  /* 15. FOOTER YEAR                                                      */
  /* ------------------------------------------------------------------ */
  document.getElementById("year").textContent = new Date().getFullYear();
});
