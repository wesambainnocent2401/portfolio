/* =========================================================
   WESAMBA INNOCENT - PORTFOLIO SCRIPT
========================================================= */


/* ---------- SUPABASE (contact form) ----------
   The publishable key is meant for frontend use.
   Keep Row Level Security enabled on the "messages" table. */

const SUPABASE_URL = "https://ifewunkywpkaikhbobbv.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_a4a59bPWDdw8DexIQ6VpKw_QNb-MVAy";

let db = null;

try {
  if (window.supabase) {
    db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  } else {
    console.error("Supabase library was not loaded.");
  }
} catch (error) {
  console.error("Supabase initialization failed:", error);
}


/* ---------- FOOTER YEAR ---------- */

const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();


/* ---------- THEME ---------- */

const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

function updateThemeButton() {
  if (!themeToggle) return;
  const isLight = root.getAttribute("data-theme") === "light";
  themeToggle.textContent = isLight ? "Dark mode" : "Light mode";
  themeToggle.setAttribute(
    "aria-label",
    isLight ? "Switch to dark mode" : "Switch to light mode"
  );
}

updateThemeButton();

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch (error) {
      // Storage blocked (private mode): the theme still switches.
    }
    updateThemeButton();
  });
}


/* ---------- MOBILE NAVIGATION ---------- */

const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");
const navLinks = document.querySelectorAll(".site-nav a");

function closeMenu() {
  if (!siteNav || !menuToggle) return;
  siteNav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("click", (event) => {
    if (!siteNav.contains(event.target) && !menuToggle.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}


/* ---------- ACTIVE NAV LINK ---------- */

const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + entry.target.id
          );
        });
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}


/* ---------- HERO TERMINAL (types once on load) ---------- */

const terminal = document.getElementById("terminal");

const terminalLines = [
  { cls: "t-prompt", text: "$ ", then: "whoami" },
  { cls: "t-out", text: "wesamba-innocent" },
  { cls: "t-prompt", text: "$ ", then: "focus" },
  { cls: "t-out", text: "cybersecurity, python, linux" },
  { cls: "t-prompt", text: "$ ", then: "building --now" },
  { cls: "t-out", text: "port-scanner (python, termux)   in progress" }
];

function addSpan(parent, cls, text) {
  const span = document.createElement("span");
  span.className = cls;
  span.textContent = text;
  parent.appendChild(span);
  return span;
}

function renderTerminalInstantly() {
  terminal.textContent = "";
  terminalLines.forEach((line) => {
    addSpan(terminal, line.cls, line.text);
    if (line.then) addSpan(terminal, "t-out", line.then);
    terminal.appendChild(document.createTextNode("\n"));
  });
  addSpan(terminal, "t-prompt", "$ ");
  addSpan(terminal, "t-cursor", "");
}

function typeTerminal() {
  terminal.textContent = "";

  const cursor = document.createElement("span");
  cursor.className = "t-cursor";

  let lineIndex = 0;

  function nextLine() {
    if (lineIndex >= terminalLines.length) {
      terminal.insertBefore(document.createTextNode("\n"), cursor);
      addSpan(terminal, "t-prompt", "$ ");
      terminal.appendChild(cursor);
      return;
    }

    const line = terminalLines[lineIndex];
    lineIndex += 1;

    terminal.appendChild(cursor);

    if (line.then) {
      // A typed command
      const prompt = document.createElement("span");
      prompt.className = line.cls;
      prompt.textContent = line.text;
      terminal.insertBefore(prompt, cursor);

      const typed = document.createElement("span");
      typed.className = "t-out";
      terminal.insertBefore(typed, cursor);

      let i = 0;
      const timer = setInterval(() => {
        typed.textContent += line.then[i];
        i += 1;
        if (i >= line.then.length) {
          clearInterval(timer);
          terminal.insertBefore(document.createTextNode("\n"), cursor);
          setTimeout(nextLine, 220);
        }
      }, 55);
    } else {
      // Instant output line
      const out = document.createElement("span");
      out.className = line.cls;
      out.textContent = line.text;
      terminal.insertBefore(out, cursor);
      terminal.insertBefore(document.createTextNode("\n"), cursor);
      setTimeout(nextLine, 260);
    }
  }

  nextLine();
}

if (terminal) {
  const reduceMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion) {
    renderTerminalInstantly();
  } else {
    typeTerminal();
  }
}


/* ---------- ACHIEVEMENTS ---------- */

const achGrid = document.getElementById("achievements-grid");
const achEmpty = document.getElementById("achievements-empty");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxClose = document.getElementById("lightbox-close");

function formatDate(value) {
  const date = new Date(value);
  if (isNaN(date.getTime())) return value || "";
  return date.toLocaleDateString("en-GB", { year: "numeric", month: "long" });
}

function openLightbox(item) {
  if (!lightbox || typeof lightbox.showModal !== "function") {
    window.open(item.image, "_blank", "noopener");
    return;
  }
  lightboxImg.src = item.image;
  lightboxImg.alt = item.title;
  lightboxCaption.textContent = item.title;
  lightbox.showModal();
}

function renderAchievements() {
  if (!achGrid || !achEmpty) return;

  const list = Array.isArray(window.ACHIEVEMENTS)
    ? window.ACHIEVEMENTS.slice()
    : typeof ACHIEVEMENTS !== "undefined"
      ? ACHIEVEMENTS.slice()
      : [];

  if (list.length === 0) {
    achEmpty.hidden = false;
    return;
  }

  achEmpty.hidden = true;

  // Newest first
  list.sort((a, b) => new Date(b.date) - new Date(a.date));

  list.forEach((item) => {
    const card = document.createElement("article");
    card.className = "ach-card";

    if (item.image) {
      const photoButton = document.createElement("button");
      photoButton.type = "button";
      photoButton.className = "ach-photo";
      photoButton.setAttribute("aria-label", "View photo: " + item.title);

      const img = document.createElement("img");
      img.src = item.image;
      img.alt = item.title;
      img.loading = "lazy";

      photoButton.appendChild(img);
      photoButton.addEventListener("click", () => openLightbox(item));
      card.appendChild(photoButton);
    }

    const body = document.createElement("div");
    body.className = "ach-body";

    const title = document.createElement("h3");
    title.textContent = item.title;
    body.appendChild(title);

    if (item.date) {
      const date = document.createElement("p");
      date.className = "ach-date";
      date.textContent = formatDate(item.date);
      body.appendChild(date);
    }

    if (item.description) {
      const desc = document.createElement("p");
      desc.textContent = item.description;
      body.appendChild(desc);
    }

    card.appendChild(body);
    achGrid.appendChild(card);
  });
}

renderAchievements();

if (lightbox && lightboxClose) {
  lightboxClose.addEventListener("click", () => lightbox.close());
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) lightbox.close();
  });
}


/* ---------- COPY PAYMENT NUMBER ---------- */

const copyButton = document.getElementById("copy-number");
const copyStatus = document.getElementById("copy-status");

if (copyButton && copyStatus) {
  copyButton.addEventListener("click", async () => {
    const number = copyButton.getAttribute("data-copy");

    try {
      await navigator.clipboard.writeText(number);
      copyStatus.textContent = "Number copied.";
    } catch (error) {
      copyStatus.textContent = "Could not copy. Please type the number shown above.";
    }

    setTimeout(() => { copyStatus.textContent = ""; }, 3000);
  });
}


/* ---------- CONTACT FORM ---------- */

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const sendButton = document.getElementById("send-btn");
const sendLabel = sendButton ? sendButton.textContent : "";

function showStatus(message, type) {
  if (!formStatus) return;
  formStatus.textContent = message;
  formStatus.className = type || "";
}

function setSubmitting(isSubmitting) {
  if (!sendButton) return;
  sendButton.disabled = isSubmitting;
  sendButton.textContent = isSubmitting ? "Sending..." : sendLabel;
}

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    showStatus("", "");

    // Spam trap: real people leave this empty.
    const trap = contactForm.elements["website"];
    if (trap && trap.value.trim() !== "") {
      showStatus("Unable to send this message.", "err");
      return;
    }

    const name = contactForm.elements["name"].value.trim();
    const email = contactForm.elements["email"].value.trim();
    const message = contactForm.elements["message"].value.trim();

    if (!name || !email || !message) {
      showStatus("Please fill in your name, email and message.", "err");
      return;
    }

    if (name.length > 100 || email.length > 254 || message.length > 3000) {
      showStatus("One of the fields is too long.", "err");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus("Enter a valid email address, for example name@example.com.", "err");
      return;
    }

    if (!db) {
      showStatus("The message service is unavailable. Please email me directly.", "err");
      return;
    }

    setSubmitting(true);

    try {
      const { error } = await db
        .from("messages")
        .insert([{ name: name, email: email, message: message }]);

      if (error) throw error;

      showStatus("Message sent. Thank you, I'll reply soon.", "ok");
      contactForm.reset();
    } catch (error) {
      console.error("Contact form error:", error);
      showStatus("Your message could not be sent. Please try again or email me directly.", "err");
    } finally {
      setSubmitting(false);
    }
  });
}
