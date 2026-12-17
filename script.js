const root = document.documentElement;
const nav = document.querySelector("header nav");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const translations = {
  en: {
    brand: "Askalemariam Aman Dessie",
    footer_name: "Askalemariam",
    title: "Askalemariam Aman Dessie | Web Developer",
    description: "Portfolio of Askalemariam Aman Dessie, a web developer creating responsive, user-friendly websites.",
    portrait_alt: "Portrait of Askalemariam Aman",
    n_home: "Home",
    n_services: "Services",
    n_skills: "Skills",
    n_education: "Education",
    n_projects: "Projects",
    n_contact: "Contact",
    h1: "Hi, I'm Askalemariam",
    lead: "I’m a passionate Web Developer who loves building modern, responsive, and user-friendly websites. I turn creative ideas into engaging digital experiences using clean code and innovative design. I enjoy learning new technologies and developing websites that combine creativity, functionality, and performance. Explore my portfolio to discover my skills, projects, and what I can create for you.",
    b2: "Hire Me",
    services_h: "My Services"
  },
  am: {
    brand: "አስካለማርያም Aman Dessie",
    footer_name: "አስካለማርያም",
    title: "አስካለማርያም Aman Dessie | Web Developer",
    description: "Portfolio of አስካለማርያም Aman Dessie, a web developer creating responsive, user-friendly websites.",
    portrait_alt: "Portrait of አስካለማርያም Aman",
    n_home: "መነሻ",
    n_services: "አገልግሎቶች",
    n_skills: "ክህሎቶች",
    n_education: "ትምህርት",
    n_projects: "ፕሮጀክቶች",
    n_contact: "አግኙኝ",
    h1: "ሰላም፣ አስካለማርያም ነኝ",
    lead: "ዘመናዊ፣ ምላሽ ሰጪ እና ለተጠቃሚ ምቹ ድረ-ገጾችን መገንባት የሚወድ የድር ገንቢ ነኝ። ንጹህ ኮድና ፈጠራዊ ንድፍ በመጠቀም ሀሳቦችን ወደ ማራኪ ዲጂታል ተሞክሮዎች እቀይራለሁ።",
    b2: "ያግኙኝ",
    services_h: "አገልግሎቶቼ"
  }
};

const translatableElements = Array.from(document.querySelectorAll("[data-i]"));
let language = "en";
let phrases;
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;
const typeElement = document.getElementById("type");
const phrasesByLanguage = {
  en: ["Web Developer", "UI/UX Enthusiast", "Creative Problem Solver"],
  am: ["የድር ገንቢ", "የUI/UX ንድፍ ወዳድ", "ፈጠራዊ ችግር ፈቺ"]
};

function setLanguage(nextLanguage) {
  language = nextLanguage;
  translatableElements.forEach((element) => {
    const translatedText = translations[nextLanguage][element.dataset.i];
    if (translatedText) element.textContent = translatedText;
  });
  document.title = translations[nextLanguage].title;
  document.querySelector('meta[name="description"]').content = translations[nextLanguage].description;
  document.querySelector(".photo img").alt = translations[nextLanguage].portrait_alt;
  root.lang = nextLanguage;
  const button = document.getElementById("lang");
  button.textContent = nextLanguage === "am" ? "EN" : "አማ";
  button.setAttribute("aria-label", nextLanguage === "am" ? "Switch to English" : "Switch to Amharic");
  phrases = phrasesByLanguage[nextLanguage];
  phraseIndex = 0;
  characterIndex = 0;
  deleting = false;
}

document.getElementById("lang").addEventListener("click", () => {
  setLanguage(language === "en" ? "am" : "en");
});

const storedTheme = localStorage.getItem("portfolio-theme");
if (storedTheme === "light" || storedTheme === "dark") {
  root.dataset.theme = storedTheme;
}
document.getElementById("theme").addEventListener("click", () => {
  const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const currentlyDark = root.dataset.theme === "dark" || (!root.dataset.theme && systemPrefersDark);
  root.dataset.theme = currentlyDark ? "light" : "dark";
  localStorage.setItem("portfolio-theme", root.dataset.theme);
});

function closeMenu() {
  nav.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  menuToggle.textContent = "☰";
}

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
  menuToggle.textContent = isOpen ? "✕" : "☰";
});
navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
window.addEventListener("resize", () => {
  if (window.innerWidth > 900) closeMenu();
});

phrases = phrasesByLanguage.en;
function typeNextCharacter() {
  const phrase = phrases[phraseIndex];
  characterIndex += deleting ? -1 : 1;
  typeElement.textContent = phrase.slice(0, characterIndex);
  let delay = deleting ? 45 : 95;

  if (!deleting && characterIndex === phrase.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 350;
  }

  window.setTimeout(typeNextCharacter, delay);
}
typeNextCharacter();

(function animateNetwork() {
  const canvas = document.getElementById("net");
  const context = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width;
  let height;
  let points = [];

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(70, Math.round(width * height / 22000));
    points = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4
    }));
  }

  function drawNetwork() {
    context.clearRect(0, 0, width, height);
    const color = getComputedStyle(root).getPropertyValue("--brand").trim();
    context.fillStyle = color;
    context.strokeStyle = color;

    points.forEach((point, index) => {
      if (!reducedMotion) {
        point.x += point.vx;
        point.y += point.vy;
        if (point.x < 0 || point.x > width) point.vx *= -1;
        if (point.y < 0 || point.y > height) point.vy *= -1;
      }

      context.globalAlpha = 0.7;
      context.beginPath();
      context.arc(point.x, point.y, 2, 0, Math.PI * 2);
      context.fill();

      for (let otherIndex = index + 1; otherIndex < points.length; otherIndex++) {
        const other = points[otherIndex];
        const distance = Math.hypot(point.x - other.x, point.y - other.y);
        if (distance < 130) {
          context.globalAlpha = (1 - distance / 130) * 0.35;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }
    });

    if (!reducedMotion) window.requestAnimationFrame(drawNetwork);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  drawNetwork();
})();

document.getElementById("cf").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const submitButton = form.querySelector('button[type="submit"]');
  const status = document.getElementById("contactStatus");
  const formData = new FormData(form);
  const senderName = formData.get("name");
  const senderEmail = formData.get("email");
  const subject = formData.get("subject") || "Portfolio message";
  const message = formData.get("message");

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";
  status.textContent = "";
  status.dataset.state = "";

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 15000);

  fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify({
      name: senderName,
      email: senderEmail,
      subject,
      message
    }),
    signal: controller.signal
  })
    .then(async (response) => {
      const contentType = response.headers.get("content-type") || "";
      const result = contentType.includes("application/json")
        ? await response.json()
        : null;

      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Email service unavailable. This site must be deployed with a serverless API enabled.");
        }
        if (response.status === 405) {
          throw new Error("This hosting provider does not support the contact form API.");
        }
        throw new Error(result?.error || "Unable to send message.");
      }
      status.dataset.state = "success";
      status.textContent = "Your message has been sent.";
      form.reset();
    })
    .catch((error) => {
      status.dataset.state = "error";
      if (error.name === "AbortError") {
        status.textContent = "The email service timed out. Please try again.";
      } else if (error instanceof TypeError) {
        status.textContent = "Could not reach the email service. Please check your connection.";
      } else {
        status.textContent = error.message || "Unable to send message.";
      }
    })
    .finally(() => {
      window.clearTimeout(timeoutId);
      submitButton.disabled = false;
      submitButton.textContent = "Send Message";
    });
});

const backToTop = document.getElementById("up");
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 500 ? "block" : "none";
});
