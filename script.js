(function () {
  "use strict";

  const navToggle = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  const copyButtons = Array.from(document.querySelectorAll(".copy-btn"));
  const copyStatus = document.getElementById("copy-status");
  const yearEl = document.getElementById("current-year");

  // 1. Dynamic copyright year
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // 2. Mobile navigation toggle
  function setMenuOpen(isOpen) {
    if (!navToggle || !navMenu) return;
    navMenu.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  }

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const currentlyOpen = navMenu.classList.contains("is-open");
      setMenuOpen(!currentlyOpen);
    });

    for (const link of navLinks) {
      link.addEventListener("click", () => setMenuOpen(false));
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    });
  }

  // 3. Highlight active navigation link while scrolling
  function updateActiveNav() {
    if (sections.length === 0) return;
    const scrollMarker = window.scrollY + 140;
    let activeId = sections[0].id;

    for (const section of sections) {
      if (section.offsetTop <= scrollMarker) {
        activeId = section.id;
      }
    }

    if (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4
    ) {
      activeId = sections[sections.length - 1].id;
    }

    for (const link of navLinks) {
      const matches = link.getAttribute("href") === `#${activeId}`;
      link.classList.toggle("is-active", matches);
    }
  }

  window.addEventListener("scroll", updateActiveNav, { passive: true });
  updateActiveNav();

  // 4. Subtle scroll-reveal animation
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12 }
    );

    for (const item of revealItems) {
      observer.observe(item);
    }
  } else {
    for (const item of revealItems) {
      item.classList.add("is-visible");
    }
  }

  // 5. Copy contact details buttons
  if (copyButtons.length > 0 && copyStatus) {
    let statusTimer = null;

    for (const btn of copyButtons) {
      btn.addEventListener("click", async () => {
        const value = btn.dataset.copy?.trim();
        if (!value) return;

        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(value);
          } else {
            const tempInput = document.createElement("input");
            tempInput.value = value;
            document.body.appendChild(tempInput);
            tempInput.select();
            document.execCommand("copy");
            tempInput.remove();
          }
          copyStatus.textContent = `Copied: ${value}`;
        } catch {
          copyStatus.textContent = `Value: ${value}`;
        }

        if (statusTimer) {
          clearTimeout(statusTimer);
        }
        statusTimer = setTimeout(() => {
          copyStatus.textContent = "";
        }, 3000);
      });
    }
  }
})();
