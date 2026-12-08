
/* =========================================
   WESAMBA INNOCENT — PORTFOLIO JAVASCRIPT
========================================= */

// SUPABASE CONFIGURATION
const SUPABASE_URL = "https://ifewunkywpkaikhbobbv.supabase.co";
const SUPABASE_KEY = "sb_publishable_a4a59bPWDdw8DexIQ6VpKw_QNb-MVAy";

// Initialize Supabase
let supabaseClient = null;

if (window.supabase && SUPABASE_KEY !== "YOUR_SUPABASE_PUBLISHABLE_KEY") {
    supabaseClient = window.supabase.createClient(
        SUPABASE_URL,
        SUPABASE_KEY
    );
}

// FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// THEME SWITCHING
const themeButton = document.querySelector(".theme-icon");

function setTheme(theme) {
    document.body.classList.toggle("light-theme", theme === "light");

    document.documentElement.setAttribute("data-theme", theme);

    localStorage.setItem("portfolio-theme", theme);

    if (themeButton) {
        themeButton.textContent = theme === "light" ? "☀️" : "🌙";
    }
}

const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
setTheme(savedTheme);

if (themeButton) {
    themeButton.addEventListener("click", () => {
        const currentTheme = document.body.classList.contains("light-theme")
            ? "light"
            : "dark";

        setTheme(currentTheme === "dark" ? "light" : "dark");
    });
}

// MOBILE NAVIGATION
const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");
        menuButton.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("open");
            menuButton.setAttribute("aria-expanded", "false");
        });
    });
}

// ACTIVE NAVIGATION
const sections = document.querySelectorAll("main section[id]");
const navigationItems = document.querySelectorAll(".nav-links a");

if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navigationItems.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${entry.target.id}`
                    );
                });
            }
        });
    }, {
        threshold: 0.3
    });

    sections.forEach(section => sectionObserver.observe(section));
}

// M-PESA NUMBER COPY
const copyButton = document.getElementById("copy-mpesa");
const mpesaNumber = document.querySelector(".pay-number");
const copyStatus = document.getElementById("pay-status");

if (copyButton && mpesaNumber) {
    copyButton.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(mpesaNumber.textContent.trim());

            if (copyStatus) {
                copyStatus.textContent = "Number copied successfully.";
            }
        } catch (error) {
            if (copyStatus) {
                copyStatus.textContent = "Please copy the number manually.";
            }
        }
    });
}

// CONTACT FORM
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm) {
    contactForm.addEventListener("submit", async event => {
        event.preventDefault();

        if (!supabaseClient) {
            formStatus.textContent =
                "Contact form is not connected yet. Please email me directly.";
            return;
        }

        const formData = new FormData(contactForm);

        const name = formData.get("name")?.trim();
        const email = formData.get("email")?.trim();
        const subject = formData.get("subject")?.trim();
        const message = formData.get("message")?.trim();

        if (!name || !email || !message) {
            formStatus.textContent = "Please complete all required fields.";
            return;
        }

        formStatus.textContent = "Sending your message...";

        const { error } = await supabaseClient
            .from("messages")
            .insert([{
                name,
                email,
                subject,
                message
            }]);

        if (error) {
            console.error("Contact form error:", error);
            formStatus.textContent =
                "Message could not be sent. Please try again later.";
            return;
        }

        formStatus.textContent = "Your message has been sent successfully!";
        contactForm.reset();
    });
}

// ACHIEVEMENTS
const achievementsGrid = document.getElementById("achievements-grid");
const achievementsEmpty = document.getElementById("achievements-empty");

if (typeof ACHIEVEMENTS !== "undefined" && achievementsGrid) {
    if (ACHIEVEMENTS.length > 0) {
        if (achievementsEmpty) {
            achievementsEmpty.style.display = "none";
        }

        ACHIEVEMENTS.forEach(achievement => {
            const card = document.createElement("article");
            card.className = "achievement-card";

            const title = document.createElement("h3");
            title.textContent = achievement.title || "Achievement";

            const description = document.createElement("p");
            description.textContent = achievement.description || "";

            card.appendChild(title);
            card.appendChild(description);

            if (achievement.image) {
                const image = document.createElement("img");
                image.src = achievement.image;
                image.alt = achievement.title || "Achievement image";
                image.loading = "lazy";

                image.addEventListener("click", () => {
                    openLightbox(achievement.image);
                });

                card.insertBefore(image, title);
            }

            achievementsGrid.appendChild(card);
        });
    }
}

// IMAGE LIGHTBOX
const lightbox = document.getElementById("achievement-lightbox");
const lightboxImage = document.getElementById("lightbox-image");
const lightboxClose = document.getElementById("lightbox-close");

function openLightbox(imageSource) {
    if (!lightbox || !lightboxImage) return;

    lightboxImage.src = imageSource;
    lightbox.classList.add("active");
    lightbox.setAttribute("aria-hidden", "false");
}

function closeLightbox() {
    if (!lightbox || !lightboxImage) return;

    lightbox.classList.remove("active");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
}

if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
    lightbox.addEventListener("click", event => {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });
}

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeLightbox();
    }
});

// WELCOME MESSAGE
console.log(
    "%cWelcome to Wesamba Innocent's Portfolio",
    "color:#4d9fff;font-size:16px;font-weight:bold;"
);
