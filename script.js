// Edit this list to show your own work.
const PROJECTS = [
  {
    title: "Amarah's Catering Management System",
    tagline: "Marketing management system for a catering business",
    year: "2026",
    role: "Full stack",
    color: "#c99a3f",
    images: [
      {
        src: "images/amarahs-dashboard.jpg",
        caption: "Dashboard",
      },
      {
        src: "images/amarahs-calendar.jpg",
        caption: "Calendar",
      },
      {
        src: "images/amarahs-inventory.jpg",
        caption: "Inventory",
      },
      {
        src: "images/amarahs-addons.jpg",
        caption: "Add-ons",
      },
    ],
    description:
      "The staff tool of Amarah's Creation & Catering Services. Marketing coordinators record each client's catering contract, track downpayments and commissions, and time in by scanning a QR code at the office. Admins approve changes, manage staff accounts and follow the business from a dashboard. A contract can be filled in from a pasted text template or a photo of the paper copy, read by AI. Roles are enforced by Firestore security rules on Google's servers, not just by hiding menus.",
    stack: ["HTML", "CSS", "JavaScript", "Firebase"],
    liveUrl: "https://amarah-s-management-system.web.app/",
    codeUrl: null,
  },
  {
    title: "Portfolio Website",
    tagline: "This site: a portfolio of my work",
    year: "2026",
    role: "Design & development",
    color: "#1b1a17",
    images: [
      {
        src: "images/portfolio-home.jpg",
        caption: "Home",
      },
      {
        src: "images/portfolio-work.jpg",
        caption: "Project cards",
      },
      {
        src: "images/portfolio-details.jpg",
        caption: "Project details",
      },
    ],
    description:
      "The site you're on, written in plain HTML, CSS and JavaScript with no framework. Each project is a card with a screenshot carousel that plays on hover. Clicking a card opens its details: what it does, the tech stack with icons, and a link to the live site. It has a light and dark mode, and the nav bar scrolls smoothly to each section.",
    stack: ["HTML", "CSS", "JavaScript"],
    liveUrl: null,
    codeUrl: null,
  },
];

const SKILLS = ["HTML", "CSS", "JavaScript", "Firebase", "Git", "GitHub", "Claude"];

// Icons come from Devicon (devicon.dev). Add a line here for each new technology.
const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/";

const TECH_ICONS = {
  HTML: DEVICON + "html5/html5-original.svg",
  CSS: DEVICON + "css/css-original.svg",
  JavaScript: DEVICON + "javascript/javascript-original.svg",
  Firebase: DEVICON + "firebase/firebase-original.svg",
  Git: DEVICON + "git/git-original.svg",
  GitHub: DEVICON + "github/github-original.svg",
  Claude: "https://cdn.simpleicons.org/claude",
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Creates an element with an optional class and text.
function el(tag, className, text) {
  const node = document.createElement(tag);

  if (className) {
    node.className = className;
  }

  if (text) {
    node.textContent = text;
  }

  return node;
}

function techIcon(tech) {
  const src = TECH_ICONS[tech];

  if (!src) {
    return null;
  }

  const img = el("img", tech === "GitHub" ? "invert-dark" : "");
  img.src = src;
  img.alt = "";
  return img;
}

// A screenshot carousel. It slides every 2 seconds while playing; clicking a dot restarts the wait.
function createPreview(project, large) {
  const preview = el("div", large ? "preview large" : "preview");
  preview.style.backgroundColor = project.color;

  const frame = el("div", "frame");
  const track = el("div", "track");
  const dots = el("div", "dots");
  const captionTag = el("span", "caption-tag");
  const images = project.images;
  let current = 0;
  let playing = false;
  let timer = null;

  images.forEach((image, index) => {
    const img = el("img");
    img.src = image.src;
    img.alt = project.title + ": " + image.caption;
    track.appendChild(img);

    const dot = el("button", "dot");
    dot.type = "button";
    dot.setAttribute("aria-label", "Show " + image.caption);
    dot.addEventListener("click", (event) => {
      event.stopPropagation();
      show(index);
    });
    dots.appendChild(dot);
  });

  frame.appendChild(track);
  preview.appendChild(frame);

  if (images.length > 1) {
    preview.appendChild(dots);

    if (large) {
      preview.appendChild(captionTag);
    }
  }

  function schedule() {
    clearTimeout(timer);

    if (playing && images.length > 1 && !reduceMotion) {
      timer = setTimeout(() => {
        show((current + 1) % images.length);
      }, 2000);
    }
  }

  function show(index) {
    current = index;
    track.style.transform = "translateX(-" + current * 100 + "%)";
    captionTag.textContent = images[current].caption;

    [...dots.children].forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });

    schedule();
  }

  show(0);

  return {
    element: preview,
    play() {
      playing = true;
      schedule();
    },
    stop() {
      playing = false;
      clearTimeout(timer);
    },
  };
}

function renderCards() {
  const grid = document.getElementById("card-grid");
  const count = PROJECTS.length;

  document.getElementById("project-count").textContent =
    String(count).padStart(2, "0") + (count === 1 ? " project" : " projects");

  PROJECTS.forEach((project, index) => {
    const card = el("article", "card rise");
    card.style.animationDelay = index * 60 + "ms";

    const open = el("button", "card-open");
    open.type = "button";
    open.setAttribute("aria-label", "Open details for " + project.title);
    open.addEventListener("click", () => {
      openModal(project);
    });

    const preview = createPreview(project, false);
    card.addEventListener("mouseenter", preview.play);
    card.addEventListener("mouseleave", preview.stop);

    const body = el("div", "card-body");
    const text = el("div");
    text.appendChild(el("h3", "", project.title));
    text.appendChild(el("p", "", project.tagline));
    body.appendChild(text);
    body.appendChild(el("span", "card-year", project.year));

    const foot = el("div", "card-foot");
    const icons = el("ul", "card-icons");

    project.stack.forEach((tech) => {
      const item = el("li");
      item.title = tech;
      const icon = techIcon(tech);

      if (icon) {
        item.appendChild(icon);
      }

      item.appendChild(el("span", "sr-only", tech));
      icons.appendChild(item);
    });

    foot.appendChild(icons);
    foot.appendChild(el("span", "details-link", "Details →"));

    card.appendChild(open);
    card.appendChild(preview.element);
    card.appendChild(body);
    card.appendChild(foot);
    grid.appendChild(card);
  });
}

function renderSkills() {
  const grid = document.getElementById("skill-grid");

  SKILLS.forEach((skill) => {
    const item = el("li", "skill");
    const icon = techIcon(skill);

    if (icon) {
      item.appendChild(icon);
    }

    item.appendChild(document.createTextNode(skill));
    grid.appendChild(item);
  });
}

// Project details, shown in a native <dialog> (it handles Escape and focus by itself).
const modal = document.getElementById("modal");
let modalPreview = null;

function openModal(project) {
  const inner = el("div", "modal-inner");

  modalPreview = createPreview(project, true);
  inner.appendChild(modalPreview.element);

  const body = el("div", "modal-body");
  const head = el("div", "modal-head");
  const titles = el("div");
  titles.appendChild(el("p", "modal-meta", project.year + " · " + project.role));
  const title = el("h2", "", project.title);
  title.id = "modal-title";
  titles.appendChild(title);
  head.appendChild(titles);

  const close = el("button", "close-btn", "Close");
  close.type = "button";
  close.addEventListener("click", () => {
    modal.close();
  });
  head.appendChild(close);
  body.appendChild(head);

  body.appendChild(el("h3", "", "About the project"));
  body.appendChild(el("p", "modal-desc", project.description));

  body.appendChild(el("h3", "", "Tech stack"));
  const chips = el("ul", "chips");

  project.stack.forEach((tech) => {
    const chip = el("li", "chip");
    const icon = techIcon(tech);

    if (icon) {
      chip.appendChild(icon);
    }

    chip.appendChild(document.createTextNode(tech));
    chips.appendChild(chip);
  });

  body.appendChild(chips);

  const actions = el("div", "modal-actions");

  if (project.liveUrl) {
    actions.appendChild(linkButton("Visit site", project.liveUrl, "btn btn-primary"));
  }

  if (project.codeUrl) {
    actions.appendChild(linkButton("View code", project.codeUrl, "btn btn-secondary"));
  }

  body.appendChild(actions);
  inner.appendChild(body);

  modal.replaceChildren(inner);
  modal.setAttribute("aria-labelledby", "modal-title");
  modal.showModal();
  document.body.style.overflow = "hidden";
  modalPreview.play();
}

function linkButton(label, href, className) {
  const link = el("a", className, label);
  link.href = href;
  link.target = "_blank";
  link.rel = "noreferrer";
  return link;
}

modal.addEventListener("close", () => {
  modalPreview.stop();
  document.body.style.overflow = "";
});

// A click on the backdrop lands on the <dialog> itself; clicks inside land on its content.
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
  }
});

// Light and dark mode. The choice is saved; the first visit follows the device.
const themeToggle = document.getElementById("theme-toggle");

function updateThemeLabel() {
  const dark = document.documentElement.classList.contains("dark");
  themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeToggle.title = dark ? "Light mode" : "Dark mode";
}

themeToggle.addEventListener("click", () => {
  const dark = document.documentElement.classList.toggle("dark");
  localStorage.theme = dark ? "dark" : "light";
  updateThemeLabel();
});

// Menu for phones and tablets. It closes on a link click or Escape.
const siteHeader = document.querySelector(".site-header");
const menuToggle = document.getElementById("menu-toggle");

function setMenu(open) {
  siteHeader.classList.toggle("menu-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

menuToggle.addEventListener("click", () => {
  setMenu(!siteHeader.classList.contains("menu-open"));
});

document.querySelectorAll("#nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    setMenu(false);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && siteHeader.classList.contains("menu-open")) {
    setMenu(false);
    menuToggle.focus();
  }
});

updateThemeLabel();
document.getElementById("year").textContent = new Date().getFullYear();
renderCards();
renderSkills();
