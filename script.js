const translations = {
  zh: {
    brand: "子玹名片",
    navAbout: "關於",
    navProfile: "亮點",
    navContact: "聯絡",
    heroEyebrow: "粉藍系電子名片 / Public Health Student",
    heroName: "蘇子玹",
    heroAlias: "Suuu, 台北夜讀派",
    heroText: "台北醫學大學公共衛生學系學生，喜歡把健康數據、K-pop 應援與城市觀察混成閃閃發光的小宇宙。",
    heroCta: "交換聯絡方式",
    heroAlt: "看我的資料卡",
    cardRibbon: "CARAT MODE ON",
    profileSchool: "台北醫學大學",
    profileDept: "公共衛生學系",
    profileTag: "Health Data / Fandom / Taipei",
    aboutEyebrow: "About Me",
    aboutTitle: "關於我",
    aboutBody: "我是蘇子玹，公共衛生新鮮人。平常會整理流行病學筆記、追蹤城市健康議題，也會在深夜做一份「偶像舞台色票」當作讀書獎勵。自稱 CARAT、ATINY、MY，擅長把安靜的研究資料做成有節奏的視覺故事。",
    badgeTaipei: "台北生活",
    statOne: "份健康傳播企劃",
    statTwo: "張演唱會靈感截圖",
    statThree: "小時可愛能量待機",
    profileEyebrow: "Shiny Data Cards",
    profileTitle: "動態資料卡",
    contactEyebrow: "Contact",
    contactTitle: "聯絡我",
    contactLocationLabel: "活動範圍",
    contactLocation: "台北 / 信義 / 雙和 / 新莊 / 中山 / 北醫附近咖啡店",
    footerText: "© 2026 蘇子玹。這是一份用假資料製作的粉藍電子名片。"
  },
  en: {
    brand: "Tzu-Hsuan Card",
    navAbout: "About",
    navProfile: "Highlights",
    navContact: "Contact",
    heroEyebrow: "Pastel-blue digital card / Public Health Student",
    heroName: "Su Tzu-Hsuan",
    heroAlias: "Suuu, Taipei late-night reader",
    heroText: "A Public Health student at Taipei Medical University who mixes health data, K-pop fandom energy, and city observations into one sparkling little universe.",
    heroCta: "Exchange contacts",
    heroAlt: "View data cards",
    cardRibbon: "CARAT MODE ON",
    profileSchool: "Taipei Medical University",
    profileDept: "Department of Public Health",
    profileTag: "Health Data / Fandom / Taipei",
    aboutEyebrow: "About Me",
    aboutTitle: "About Me",
    aboutBody: "I am Su Tzu-Hsuan, a first-year Public Health student. I collect epidemiology notes, follow urban health topics, and reward late-night study sessions with idol-stage color palettes. CARAT, ATINY, and MY by heart, I turn quiet research data into rhythmic visual stories.",
    badgeTaipei: "Taipei Life",
    statOne: "health communication plans",
    statTwo: "concert inspiration screenshots",
    statThree: "hours of cute standby power",
    profileEyebrow: "Shiny Data Cards",
    profileTitle: "Animated Data Cards",
    contactEyebrow: "Contact",
    contactTitle: "Contact Me",
    contactLocationLabel: "Usual Area",
    contactLocation: "Taipei / Xinyi / Shuanghe / Xinzhuang / Zhongshan / Cafes near TMU",
    footerText: "© 2026 Su Tzu-Hsuan. A pastel-blue digital card built with fictional content."
  }
};

const featureCards = {
  zh: [
    {
      kicker: "01 / Study",
      title: "健康資料視覺化",
      text: "喜歡把問卷、社群觀察和公共衛生指標整理成讓人一眼懂的圖表與故事。"
    },
    {
      kicker: "02 / Fandom",
      title: "CARAT ATINY MY 三棲應援",
      text: "歌單從 SEVENTEEN、ATEEZ 到 aespa，常把舞台燈光、服裝配色和應援口號整理成靈感資料庫。"
    },
    {
      kicker: "03 / Project",
      title: "粉藍城市健康企劃",
      text: "虛構專題：用短影音與互動圖卡介紹校園睡眠、壓力管理、疫苗識讀與健康平權。"
    }
  ],
  en: [
    {
      kicker: "01 / Study",
      title: "Health Data Visualization",
      text: "I enjoy turning surveys, social observations, and public health indicators into charts and stories people can understand quickly."
    },
    {
      kicker: "02 / Fandom",
      title: "CARAT ATINY MY Energy",
      text: "My playlist moves from SEVENTEEN and ATEEZ to aespa. I archive stage lighting, styling palettes, and fan chants as an inspiration library."
    },
    {
      kicker: "03 / Project",
      title: "Pastel City Health Lab",
      text: "Fictional project: short videos and interactive cards about campus sleep, stress care, vaccine literacy, and health equity."
    }
  ]
};

const root = document.documentElement;
const languageToggle = document.querySelector("#languageToggle");
const languageLabel = document.querySelector("#languageLabel");
const themeToggle = document.querySelector("#themeToggle");
const featureKicker = document.querySelector("#featureKicker");
const featureTitle = document.querySelector("#featureTitle");
const featureText = document.querySelector("#featureText");
const prevCard = document.querySelector("#prevCard");
const nextCard = document.querySelector("#nextCard");
const canvas = document.querySelector("#sparkleCanvas");
const ctx = canvas.getContext("2d");

let currentLanguage = localStorage.getItem("cardLanguage") || "zh";
let currentTheme = localStorage.getItem("cardTheme") || "light";
let currentCard = 0;
let particles = [];

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setLanguage(language) {
  currentLanguage = language;
  localStorage.setItem("cardLanguage", language);
  document.documentElement.lang = language === "zh" ? "zh-Hant" : "en";
  languageLabel.textContent = language === "zh" ? "EN" : "中";

  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = translations[language][key];
  });

  renderFeatureCard(true);
}

function setTheme(theme) {
  currentTheme = theme;
  localStorage.setItem("cardTheme", theme);
  root.dataset.theme = theme;

  if (window.gsap && !prefersReducedMotion) {
    gsap.fromTo("body", { filter: "saturate(1.45) brightness(1.12)" }, { filter: "saturate(1) brightness(1)", duration: 0.65, ease: "power2.out" });
  }
}

function renderFeatureCard(skipMotion = false) {
  const card = featureCards[currentLanguage][currentCard];
  const update = () => {
    featureKicker.textContent = card.kicker;
    featureTitle.textContent = card.title;
    featureText.textContent = card.text;
  };

  if (!window.gsap || prefersReducedMotion || skipMotion) {
    update();
    return;
  }

  gsap.to("#featureCard", {
    y: 18,
    opacity: 0,
    rotate: -1.5,
    duration: 0.22,
    ease: "power2.in",
    onComplete: () => {
      update();
      gsap.fromTo("#featureCard", { y: -22, opacity: 0, rotate: 1.5 }, { y: 0, opacity: 1, rotate: 0, duration: 0.52, ease: "elastic.out(1, 0.65)" });
    }
  });
}

function nextFeature(direction) {
  const cards = featureCards[currentLanguage];
  currentCard = (currentCard + direction + cards.length) % cards.length;
  renderFeatureCard();
}

function animateNumbers() {
  document.querySelectorAll("[data-count]").forEach((node) => {
    const target = Number(node.dataset.count);
    if (!window.gsap || prefersReducedMotion) {
      node.textContent = target;
      return;
    }

    gsap.fromTo(node, { textContent: 0 }, {
      textContent: target,
      duration: 1.8,
      ease: "power2.out",
      snap: { textContent: 1 }
    });
  });
}

function setupGsap() {
  if (!window.gsap || prefersReducedMotion) return;

  gsap.from(".site-header", { y: -22, opacity: 0, duration: 0.7, ease: "power3.out" });
  gsap.from(".hero-copy > *", { y: 26, opacity: 0, stagger: 0.08, duration: 0.72, ease: "power3.out" });
  gsap.from(".profile-card", { y: 34, opacity: 0, scale: 0.9, rotate: -4, duration: 1.1, ease: "elastic.out(1, 0.6)" });
  gsap.to(".profile-orbit", { rotate: 360, duration: 18, repeat: -1, ease: "none", stagger: 2 });
  gsap.to(".arch-lights span", { scaleY: 0.35, opacity: 0.48, repeat: -1, yoyo: true, duration: 0.72, stagger: 0.11, ease: "sine.inOut" });
  gsap.to(".portrait-spark", { scale: 1.9, rotate: 180, opacity: 0.35, repeat: -1, yoyo: true, duration: 1.15, stagger: 0.18, ease: "sine.inOut" });
  gsap.to(".interest-cloud span", { y: "random(-16, 16)", x: "random(-12, 12)", rotate: "random(-3, 3)", repeat: -1, yoyo: true, duration: "random(1.8, 3.2)", ease: "sine.inOut", stagger: 0.12 });

  document.querySelectorAll(".magnetic").forEach((button) => {
    button.addEventListener("mousemove", (event) => {
      const box = button.getBoundingClientRect();
      const x = event.clientX - box.left - box.width / 2;
      const y = event.clientY - box.top - box.height / 2;
      gsap.to(button, { x: x * 0.14, y: y * 0.22, duration: 0.28, ease: "power2.out" });
    });
    button.addEventListener("mouseleave", () => gsap.to(button, { x: 0, y: 0, duration: 0.42, ease: "elastic.out(1, 0.45)" }));
  });
}

function resizeCanvas() {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * pixelRatio);
  canvas.height = Math.floor(window.innerHeight * pixelRatio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

  const amount = Math.max(42, Math.floor((window.innerWidth * window.innerHeight) / 18000));
  particles = Array.from({ length: amount }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: Math.random() * 2.4 + 0.8,
    speed: Math.random() * 0.55 + 0.15,
    drift: Math.random() * 0.7 - 0.35,
    hue: Math.random() > 0.48 ? "blue" : "pink",
    pulse: Math.random() * Math.PI * 2
  }));
}

function drawSparkles() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((particle) => {
    particle.y -= particle.speed;
    particle.x += particle.drift;
    particle.pulse += 0.035;

    if (particle.y < -10) particle.y = window.innerHeight + 10;
    if (particle.x < -10) particle.x = window.innerWidth + 10;
    if (particle.x > window.innerWidth + 10) particle.x = -10;

    const alpha = 0.36 + Math.sin(particle.pulse) * 0.24;
    ctx.save();
    ctx.translate(particle.x, particle.y);
    ctx.rotate(particle.pulse);
    ctx.fillStyle = particle.hue === "blue" ? `rgba(120, 207, 255, ${alpha})` : `rgba(255, 158, 215, ${alpha})`;
    ctx.beginPath();
    ctx.moveTo(0, -particle.size * 2.6);
    ctx.lineTo(particle.size, -particle.size * 0.4);
    ctx.lineTo(particle.size * 2.6, 0);
    ctx.lineTo(particle.size, particle.size * 0.4);
    ctx.lineTo(0, particle.size * 2.6);
    ctx.lineTo(-particle.size, particle.size * 0.4);
    ctx.lineTo(-particle.size * 2.6, 0);
    ctx.lineTo(-particle.size, -particle.size * 0.4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  });

  requestAnimationFrame(drawSparkles);
}

languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "zh" ? "en" : "zh"));
themeToggle.addEventListener("click", () => setTheme(currentTheme === "light" ? "dark" : "light"));
prevCard.addEventListener("click", () => nextFeature(-1));
nextCard.addEventListener("click", () => nextFeature(1));

window.addEventListener("resize", resizeCanvas);

setTheme(currentTheme);
setLanguage(currentLanguage);
resizeCanvas();
drawSparkles();

window.addEventListener("load", () => {
  setupGsap();
  animateNumbers();
});
