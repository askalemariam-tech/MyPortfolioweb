// Edit these values with your real contact and profile links.
const CONFIG = {
  email: "your.email@example.com",
  github: "https://github.com/your-username",
  linkedin: "https://www.linkedin.com/in/your-username"
};

const translations = {
  en: {},
  am: {
    n_home: "መነሻ",
    n_about: "ስለ እኔ",
    n_skills: "ክህሎቶች",
    n_projects: "ፕሮጀክቶች",
    n_contact: "አግኙኝ",
    h1: "እኔ አስቀልማርያም አማን ነኝ።",
    lead: "በደብረ ማርቆስ ዩኒቨርሲቲ የአራተኛ ዓመት የሶፍትዌር ምህንድስና ተማሪ ነኝ። ተግባራዊ የድር እና የሞባይል ሶፍትዌሮችን እሠራለሁ፤ ከእውነተኛ ቡድን ጋር ለመማር የልምምድ ሥራ እፈልጋለሁ።",
    b1: "ፕሮጀክቶቼን ይመልከቱ",
    b2: "ያግኙኝ",
    f1: "የሚማረው",
    f2: "ዩኒቨርሲቲ",
    f3: "የሚኖረው",
    f4: "አሁን የምማረው",
    f5: "የምፈልገው",
    f5v: "የልምምድ እና የፍሪላንስ ሥራ",
    a_h: "ስለ እኔ",
    a_p: "ለድር ልማት፣ ለሞባይል መተግበሪያዎች፣ ለሰው ሠራሽ አስተሳሰብ፣ ለማሽን ለርኒንግ እና ለሳይበር ደህንነት ፍላጎት አለኝ።",
    a1h: "ትምህርት",
    a2h: "አሠራሬ",
    a2p: "ደረጃ በደረጃ እማራለሁ፣ ተግባራዊ ምሳሌዎችን እሠራለሁ፣ ኮዴንም በGitHub ላይ አስቀምጣለሁ።",
    a3h: "ቋንቋዎች",
    s_h: "ክህሎቶች",
    s_p: "በትምህርት እና በግል ፕሮጀክቶቼ የምጠቀማቸው መሣሪያዎች።",
    s_learn: "አሁን የምማረው",
    p_h: "ፕሮጀክቶች",
    p_p: "ዝርዝር ለማየት ካርዱን ይጫኑ።",
    c_h: "አግኙኝ",
    c_p: "መልእክት ይጻፉ፤ የኢሜል መተግበሪያዎ ተዘጋጅቶ ይከፈታል።",
    c_b: "መልእክት ላክ"
  }
};

const root = document.documentElement;
const translatedElements = Array.from(document.querySelectorAll("[data-i]"));
translatedElements.forEach((element) => {
  translations.en[element.dataset.i] = element.textContent;
});

let language = "en";
function setLanguage(nextLanguage) {
  language = nextLanguage;
  translatedElements.forEach((element) => {
    const value = translations[nextLanguage][element.dataset.i];
    if (value) element.textContent = value;
  });
  root.lang = nextLanguage === "am" ? "am" : "en";
  const languageButton = document.getElementById("lang");
  languageButton.textContent = nextLanguage === "am" ? "EN" : "አማ";
  languageButton.setAttribute("aria-label", nextLanguage === "am" ? "Switch to English" : "Switch to Amharic");
  phrases = phrasesByLanguage[nextLanguage];
  phraseIndex = 0;
  characterIndex = 0;
  deleting = false;
}

document.getElementById("lang").addEventListener("click", () => {
  setLanguage(language === "en" ? "am" : "en");
});

document.getElementById("theme").addEventListener("click", () => {
  const darkBySystem = window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = root.dataset.theme === "dark" || (!root.dataset.theme && darkBySystem);
  root.dataset.theme = isDark ? "light" : "dark";
  localStorage.setItem("portfolio-theme", root.dataset.theme);
});

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "dark" || savedTheme === "light") root.dataset.theme = savedTheme;

const nav = document.querySelector("header nav");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  nav.classList.remove("menu-open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  menuToggle.textContent = "☰";
}

menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(opened));
  menuToggle.setAttribute("aria-label", opened ? "Close navigation menu" : "Open navigation menu");
  menuToggle.textContent = opened ? "✕" : "☰";
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 760) closeMenu();
});

const phrasesByLanguage = {
  en: ["Aspiring software developer", "Web and mobile builder", "Learning Machine Learning"],
  am: ["ተመራማሪ የሶፍትዌር ገንቢ", "የድር እና የሞባይል ገንቢ", "ማሽን ለርኒንግ እየተማርኩ"]
};
let phrases = phrasesByLanguage.en;
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;
const typeElement = document.getElementById("type");

function tickTyping() {
  const phrase = phrases[phraseIndex];
  characterIndex += deleting ? -1 : 1;
  typeElement.textContent = phrase.slice(0, characterIndex);
  let delay = 95;

  if (!deleting && characterIndex === phrase.length) {
    deleting = true;
    delay = 1400;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 350;
  } else if (deleting) {
    delay = 45;
  }

  window.setTimeout(tickTyping, delay);
}
tickTyping();

document.querySelectorAll(".filters button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filters button").forEach((item) => {
      item.setAttribute("aria-pressed", item === button ? "true" : "false");
    });

    const filter = button.dataset.f;
    document.querySelectorAll("#plist > .box").forEach((card) => {
      const categories = card.dataset.c.split(" ");
      card.hidden = filter !== "all" && !categories.includes(filter);
    });
  });
});

document.querySelectorAll(".proj").forEach((project) => {
  project.addEventListener("click", () => {
    const expanded = project.getAttribute("aria-expanded") !== "true";
    project.setAttribute("aria-expanded", String(expanded));
  });
});

(function animateNetwork() {
  const canvas = document.getElementById("net");
  const context = canvas.getContext("2d");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width;
  let height;
  let pointCount;
  let points = [];

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    pointCount = Math.min(70, Math.round(width * height / 22000));
    points = [];
    for (let i = 0; i < pointCount; i++) {
      points.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4
      });
    }
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    const color = getComputedStyle(root).getPropertyValue("--brand").trim();
    context.fillStyle = color;
    context.strokeStyle = color;

    for (let i = 0; i < pointCount; i++) {
      const point = points[i];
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

      for (let j = i + 1; j < pointCount; j++) {
        const other = points[j];
        const distance = Math.hypot(point.x - other.x, point.y - other.y);
        if (distance < 130) {
          context.globalAlpha = (1 - distance / 130) * 0.35;
          context.beginPath();
          context.moveTo(point.x, point.y);
          context.lineTo(other.x, other.y);
          context.stroke();
        }
      }
    }

    if (!reducedMotion) window.requestAnimationFrame(draw);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  draw();
})();

document.getElementById("cf").addEventListener("submit", (event) => {
  event.preventDefault();
  const name = document.getElementById("n").value;
  const message = document.getElementById("m").value;
  window.location.href = "mailto:" + CONFIG.email
    + "?subject=" + encodeURIComponent("Portfolio message from " + name)
    + "&body=" + encodeURIComponent(message);
});

document.getElementById("gh").href = CONFIG.github;
document.getElementById("li").href = CONFIG.linkedin;
document.getElementById("em").href = "mailto:" + CONFIG.email;
document.getElementById("y").textContent = new Date().getFullYear();

const backToTop = document.getElementById("up");
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
window.addEventListener("scroll", () => {
  backToTop.style.display = window.scrollY > 500 ? "block" : "none";
});
