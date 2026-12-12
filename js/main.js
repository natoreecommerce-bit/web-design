document.addEventListener("DOMContentLoaded", () => {

    // Smooth scrolling for Hire Me button
    const hireButton = document.querySelector(".hero-btn");

    if (hireButton) {
        hireButton.addEventListener("click", function (e) {

            const target = document.querySelector(
                this.getAttribute("href")
            );

            if (target) {
                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    }

});

// Footer Functionality
document.addEventListener("DOMContentLoaded", () => {
    // 1. Set Dynamic Copyright Year
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. One-Click Email Copy
    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
        copyBtn.addEventListener("click", () => {
            const email = copyBtn.getAttribute("data-email");
            navigator.clipboard.writeText(email).then(() => {
                const originalText = copyBtn.textContent;
                copyBtn.textContent = "Copied to Clipboard!";
                copyBtn.classList.add("copied");

                setTimeout(() => {
                    copyBtn.textContent = originalText;
                    copyBtn.classList.remove("copied");
                }, 2500);
            });
        });
    }

    // 3. Smooth Scroll Back to Top
    const backToTopBtn = document.getElementById("backToTopBtn");
    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }
});

// about section code
// About Section Scroll Reveal & Counter Animation
document.addEventListener("DOMContentLoaded", () => {
    const aboutSection = document.querySelector(".about-section");
    const statNumbers = document.querySelectorAll(".stat-number");
    let hasAnimatedStats = false;

    const animateCounters = () => {
        if (hasAnimatedStats) return;
        hasAnimatedStats = true;

        statNumbers.forEach((stat) => {
            const target = Number(stat.getAttribute("data-target")) || 0;
            const duration = 1200;
            const startTime = performance.now();

            const updateCount = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                stat.textContent = Math.round(target * easedProgress);

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                }
            };

            requestAnimationFrame(updateCount);
        });
    };

    if (aboutSection && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        aboutSection.classList.add("in-view");
                        animateCounters();
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.2 }
        );

        observer.observe(aboutSection);
    } else if (aboutSection) {
        aboutSection.classList.add("in-view");
        animateCounters();
    }
});

// project section code
// Projects Filtering & Scroll Reveal
document.addEventListener("DOMContentLoaded", () => {
    const projectsSection = document.querySelector(".projects-section");
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projectCards = document.querySelectorAll(".project-card");

    // 1. Scroll Reveal
    if (projectsSection && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        projectsSection.classList.add("in-view");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        observer.observe(projectsSection);
    } else if (projectsSection) {
        projectsSection.classList.add("in-view");
    }

    // 2. Category Filter Tabs
    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const selectedFilter = button.getAttribute("data-filter");

            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            projectCards.forEach((card) => {
                const category = card.getAttribute("data-category");
                const shouldShow = selectedFilter === "all" || category === selectedFilter;
                card.classList.toggle("is-hidden", !shouldShow);
            });
        });
    });
});

// services section code
// Services Scroll Reveal
document.addEventListener("DOMContentLoaded", () => {
    const servicesSection = document.querySelector(".services-section");

    if (servicesSection && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        servicesSection.classList.add("in-view");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        observer.observe(servicesSection);
    } else if (servicesSection) {
        servicesSection.classList.add("in-view");
    }
});

// portpolio code
// Portfolio Scroll Reveal & Lightbox Modal
document.addEventListener("DOMContentLoaded", () => {
    const portfolioSection = document.querySelector(".portfolio-section");
    const portfolioItems = document.querySelectorAll(".portfolio-item");
    const modal = document.getElementById("portfolioModal");
    const modalBackdrop = document.getElementById("modalBackdrop");
    const modalClose = document.getElementById("modalClose");
    const modalVisual = document.getElementById("modalVisual");
    const modalRole = document.getElementById("modalRole");
    const modalTitle = document.getElementById("modalTitle");
    const modalCta = document.getElementById("modalCta");

    // 1. Scroll Reveal
    if (portfolioSection && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        portfolioSection.classList.add("in-view");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        observer.observe(portfolioSection);
    } else if (portfolioSection) {
        portfolioSection.classList.add("in-view");
    }

    // 2. Open Lightbox Preview
    const closeModal = () => {
        if (!modal) return;
        modal.classList.remove("open");
        modal.setAttribute("aria-hidden", "true");
    };

    portfolioItems.forEach((item) => {
        const previewBtn = item.querySelector(".preview-btn");
        if (!previewBtn || !modal) return;

        previewBtn.addEventListener("click", () => {
            const title = item.getAttribute("data-title") || "";
            const role = item.getAttribute("data-role") || "";
            const media = item.querySelector(".portfolio-media");
            const img = media ? media.querySelector("img") : null;

            modalTitle.textContent = title;
            modalRole.textContent = role;
            modalVisual.innerHTML = "";

            if (img && img.style.display !== "none" && img.getAttribute("src")) {
                const clone = document.createElement("img");
                clone.src = img.src;
                clone.alt = title;
                modalVisual.appendChild(clone);
            } else if (media) {
                modalVisual.className = "modal-visual " + Array.from(media.classList).filter((c) => c.startsWith("media-tone-")).join(" ");
            }

            modal.classList.add("open");
            modal.setAttribute("aria-hidden", "false");
        });
    });

    // 3. Close Modal Listeners
    if (modalClose) modalClose.addEventListener("click", closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
    if (modalCta) modalCta.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal && modal.classList.contains("open")) {
            closeModal();
        }
    });
});

// contact section code
// Contact Section Scroll Reveal & Form Handling
document.addEventListener("DOMContentLoaded", () => {
    const contactSection = document.querySelector(".contact-section");
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    // 1. Scroll Reveal
    if (contactSection && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        contactSection.classList.add("in-view");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        observer.observe(contactSection);
    } else if (contactSection) {
        contactSection.classList.add("in-view");
    }

    // 2. Client-Side Validation & Submission Feedback
    if (contactForm && formStatus) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();

            const name = document.getElementById("senderName").value.trim();
            const email = document.getElementById("senderEmail").value.trim();
            const message = document.getElementById("senderMessage").value.trim();
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            formStatus.className = "form-status";

            if (!name || !email || !message) {
                formStatus.textContent = "Please fill in your name, email, and project details.";
                formStatus.classList.add("error");
                return;
            }

            if (!emailPattern.test(email)) {
                formStatus.textContent = "Please enter a valid email address.";
                formStatus.classList.add("error");
                return;
            }

            formStatus.textContent = `Thank you, ${name}! Your message has been received.`;
            formStatus.classList.add("success");
            contactForm.reset();
        });
    }
});

// gallery section 
// Gallery Scroll Reveal
document.addEventListener("DOMContentLoaded", () => {
    const gallerySection = document.querySelector(".gallery-section");

    if (gallerySection && "IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        gallerySection.classList.add("in-view");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        observer.observe(gallerySection);
    } else if (gallerySection) {
        gallerySection.classList.add("in-view");
    }
});

// siklls
// Skills Section Scroll Reveal & Progress Bars
const skillCards = document.querySelectorAll('.skill-card');
const skillProgressBars = document.querySelectorAll('.skill-progress');

const animateSkills = () => {
  skillCards.forEach((card, index) => {
    setTimeout(() => {
      card.classList.add('visible');
    }, index * 100);
  });

  skillProgressBars.forEach((bar) => {
    const targetWidth = bar.getAttribute('data-progress');
    if (targetWidth) {
      bar.style.width = `${targetWidth}%`;
    }
  });
};

const skillsSection = document.getElementById('skills');

if (skillsSection && 'IntersectionObserver' in window) {
  const skillsObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateSkills();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  skillsObserver.observe(skillsSection);
} else {
  animateSkills();
}
