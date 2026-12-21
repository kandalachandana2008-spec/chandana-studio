/* Edit the CONTENT object below to personalize this portfolio. */
const CONTENT = {
  name: "K. Chandana",
  degree: "B.Tech in Artificial Intelligence and Machine Learning",
  institution: "",
  graduation: "",
  email: "",
  location: "India",
  achievements: {
    yearsExperience: 0,
    featuredProjects: 4,
    skillsExplored: 9
  },
  socials: {
    LinkedIn: "",
    GitHub: "",
    Instagram: ""
  }
};

const projects = {
  driftguard: {
    title: "DriftGuard AI",
    category: "AI / MONITORING",
    image: "assets/images/driftguard.svg",
    description: "A data drift detection dashboard concept for keeping an eye on changes in model inputs over time.",
    problem: "Machine learning models can become less reliable when the data they encounter changes. How might those changes be made easier to notice?",
    solution: "Explore a dashboard concept for comparing data distributions over time and surfacing potential drift for human review.",
    stack: ["Python", "Machine learning", "Data visualization"],
    github: "",
    demo: ""
  },
  identity: {
    title: "AI-Based Unified Identity Documentation and Social Welfare Assistance Platform",
    category: "PLATFORM / SOCIAL IMPACT",
    image: "assets/images/identity.svg",
    description: "A concept for connecting identity documentation guidance with social welfare assistance in one accessible platform.",
    problem: "Finding clear information about documents and relevant welfare support can be difficult to navigate across disconnected services.",
    solution: "Explore a unified digital service concept that organizes guidance and helps people understand potential next steps.",
    stack: ["Digital services", "Accessibility", "Platform design"],
    github: "",
    demo: ""
  },
  seismic: {
    title: "GPS Seismic Alert System",
    category: "GEO / ALERTING",
    image: "assets/images/seismic.svg",
    description: "A project concept exploring location-aware alerts and the clear communication of seismic event information.",
    problem: "Time-sensitive event information needs to be communicated clearly, with relevance to a person's location.",
    solution: "Explore a location-aware system concept for displaying seismic event information and communicating alerts.",
    stack: ["GPS", "Alert systems", "Data visualization"],
    github: "",
    demo: ""
  },
  traffic: {
    title: "Traffic Congestion Probability Prediction",
    category: "ML / MOBILITY",
    image: "assets/images/traffic.svg",
    description: "An exploration of how machine learning could estimate traffic congestion probability from relevant data.",
    problem: "Traffic conditions can change quickly, making it difficult to anticipate congestion using static information alone.",
    solution: "Explore a predictive analytics concept that studies relevant traffic data to estimate congestion probability.",
    stack: ["Machine learning", "Prediction", "Python"],
    github: "",
    demo: ""
  }
};

// Add verified certificates here. Each entry needs title, issuer, category, date, and image.
const certificates = [];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

document.addEventListener("DOMContentLoaded", () => {
  const loader = $(".page-loader");
  const hideLoader = () => window.setTimeout(() => loader?.classList.add("is-hidden"), 380);
  if (document.readyState === "complete") hideLoader();
  else window.addEventListener("load", hideLoader, { once: true });

  $("#current-year").textContent = String(new Date().getFullYear());
  setupTheme();
  setupScrollEffects();
  setupAchievements();
  setupSocials();
  setupMenu();
  setupCommandPalette();
  setupProjectFilters();
  setupProjects();
  setupEducation();
  setupSkills();
  setupAssistant();
  setupContactForm();
  setupResumeDownload();
  setupServices();
  setupCertificates();
  setupSound();
  setupMagneticButtons();
  setupProjectTilt();
  setupSphere();
  setupPointerGlow();
});

function setupTheme() {
  const button = $(".theme-toggle");
  const savedTheme = localStorage.getItem("chandana-theme");
  if (savedTheme === "light") document.documentElement.dataset.theme = "light";
  button.addEventListener("click", () => {
    const light = document.documentElement.dataset.theme !== "light";
    if (light) document.documentElement.dataset.theme = "light";
    else delete document.documentElement.dataset.theme;
    localStorage.setItem("chandana-theme", light ? "light" : "dark");
    button.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
    playSound();
  });
  button.setAttribute("aria-label", savedTheme === "light" ? "Switch to dark theme" : "Switch to light theme");
}

function setupScrollEffects() {
  const header = $(".site-header");
  const progress = $(".scroll-progress span");
  const dockLinks = $$(".floating-dock a");
  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0}%`;
    header.classList.toggle("scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", update, { passive: true });
  update();

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    $$(".reveal").forEach(element => revealObserver.observe(element));

    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          dockLinks.forEach(link => link.classList.toggle("is-current", link.hash === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-42% 0px -48% 0px" });
    ["home", "about", "work", "contact"].forEach(id => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });
  } else {
    $$(".reveal").forEach(element => element.classList.add("is-visible"));
  }

  const roleElement = $(".typed-text");
  const roles = ["AI & ML Developer", "Prompt Engineer", "Digital Marketing Specialist", "Website Developer", "Creative Technology Enthusiast"];
  let role = 0;
  let deleting = false;
  let cursor = 0;
  const type = () => {
    const current = roles[role];
    cursor += deleting ? -1 : 1;
    roleElement.textContent = current.slice(0, cursor);
    let delay = deleting ? 38 : 65;
    if (!deleting && cursor === current.length) {
      deleting = true;
      delay = 1450;
    } else if (deleting && cursor === 0) {
      deleting = false;
      role = (role + 1) % roles.length;
      delay = 300;
    }
    window.setTimeout(type, delay);
  };
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) window.setTimeout(type, 900);
}

function setupAchievements() {
  const counters = $$("[data-achievement]");
  counters.forEach(counter => {
    const key = counter.dataset.achievement;
    const target = Number(CONTENT.achievements[key]);
    if (!Number.isFinite(target) || target < 0) {
      console.warn(`Invalid achievement value for "${key}".`);
      return;
    }
    counter.textContent = String(Math.floor(target)).padStart(2, "0");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    counter.textContent = "00";
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      const start = performance.now();
      const duration = 900;
      const animate = now => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - (1 - progress) ** 3;
        counter.textContent = String(Math.round(target * eased)).padStart(2, "0");
        if (progress < 1) requestAnimationFrame(animate);
      };
      requestAnimationFrame(animate);
    }, { threshold: 0.6 });
    observer.observe(counter);
  });
}

function setupSocials() {
  const container = $("#footer-socials");
  const links = Object.entries(CONTENT.socials).filter(([, url]) => url && isSafeExternalUrl(url));
  if (!links.length) return;
  container.replaceChildren(...links.map(([label, url]) => {
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.textContent = label;
    return anchor;
  }));
}

function setupMenu() {
  const button = $(".menu-toggle");
  const menu = $(".mobile-menu");
  const setOpen = open => {
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    menu.classList.toggle("is-open", open);
  };
  button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
  $$("a", menu).forEach(link => link.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setOpen(false);
  });
}

function setupCommandPalette() {
  const dialog = $(".command-dialog");
  const search = $(".command-search input");
  const links = $$(".command-list a");
  const open = () => {
    if (!dialog.open) dialog.showModal();
    search.value = "";
    links.forEach(link => link.hidden = false);
    search.focus();
  };
  $$(".command-open").forEach(button => button.addEventListener("click", open));
  document.addEventListener("keydown", event => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      open();
    }
  });
  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    links.forEach(link => link.hidden = !link.textContent.toLowerCase().includes(query));
  });
  search.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
  links.forEach(link => link.addEventListener("click", () => dialog.close()));
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}

function setupProjectFilters() {
  const filters = $$(".filter-chip");
  const cards = $$(".project-card");
  const count = $(".project-count b");
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(filter => {
      const active = filter === button;
      filter.classList.toggle("is-active", active);
      filter.setAttribute("aria-pressed", String(active));
    });
    let visible = 0;
    cards.forEach(card => {
      const show = button.dataset.filter === "all" || card.dataset.category === button.dataset.filter;
      card.classList.toggle("is-hidden", !show);
      if (show) visible++;
    });
    count.textContent = String(visible).padStart(2, "0");
    playSound();
  }));
}

function setupProjects() {
  const dialog = $(".project-dialog");
  const close = $(".dialog-close");
  $$(".project-card").forEach(card => {
    const trigger = $(".project-open", card);
    trigger.addEventListener("click", () => {
      const project = projects[card.dataset.project];
      $(".dialog-visual img").src = project.image;
      $(".dialog-visual img").alt = `${project.title} project preview`;
      $(".dialog-category").textContent = project.category;
      $("#dialog-title").textContent = project.title;
      $(".dialog-description").textContent = project.description;
      $(".dialog-problem").textContent = project.problem;
      $(".dialog-solution").textContent = project.solution;
      const stack = $(".dialog-stack");
      stack.replaceChildren(...project.stack.map(label => {
        const tag = document.createElement("span");
        tag.textContent = label;
        return tag;
      }));
      const linkArea = $(".dialog-links");
      linkArea.replaceChildren();
      const validLinks = [["GitHub", project.github], ["Live demo", project.demo]].filter(([, url]) => url && isSafeExternalUrl(url));
      if (!validLinks.length) {
        const note = document.createElement("span");
        note.className = "link-placeholder";
        note.textContent = "Project links haven’t been added yet.";
        linkArea.append(note);
      } else {
        validLinks.forEach(([label, url]) => {
          const anchor = document.createElement("a");
          anchor.href = url;
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
          anchor.textContent = label;
          linkArea.append(anchor);
        });
      }
      dialog.showModal();
      playSound();
    });
  });
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}

function isSafeExternalUrl(value) {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function setupEducation() {
  const button = $(".education-toggle");
  const content = $("#education-content");
  if (CONTENT.institution || CONTENT.graduation) {
    const details = [
      `Currently pursuing ${CONTENT.degree}`,
      CONTENT.institution ? `at ${CONTENT.institution}` : "",
      CONTENT.graduation ? `(expected graduation: ${CONTENT.graduation})` : ""
    ].filter(Boolean).join(" ");
    $("p", content).textContent = `${details}.`;
  }
  button.addEventListener("click", () => {
    const expanded = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!expanded));
    content.hidden = expanded;
    $(".education-chevron", button).textContent = expanded ? "+" : "−";
    playSound();
  });
}

function setupSkills() {
  const caption = $(".skill-caption span:last-child");
  $$(".skill-node").forEach(node => node.addEventListener("click", () => {
    $$(".skill-node").forEach(item => item.classList.toggle("is-selected", item === node));
    caption.textContent = node.dataset.description;
    playSound();
  }));
}

function setupAssistant() {
  const launcher = $(".assistant-launcher");
  const panel = $(".assistant-panel");
  const messages = $(".assistant-messages");
  const setOpen = open => {
    launcher.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
    panel.classList.toggle("is-open", open);
    if (open) $("#assistant-question").focus();
  };
  launcher.addEventListener("click", () => setOpen(launcher.getAttribute("aria-expanded") !== "true"));
  $(".assistant-close").addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") setOpen(false);
  });
  $$(".assistant-prompts button").forEach(button => button.addEventListener("click", () => respond(button.dataset.question, true)));
  $(".assistant-input").addEventListener("submit", event => {
    event.preventDefault();
    const input = $("#assistant-question");
    const question = input.value.trim();
    if (!question) return;
    respond(question, true);
    input.value = "";
  });

  function respond(question, showQuestion) {
    if (!launcher.classList.contains("is-open")) setOpen(true);
    if (showQuestion) addMessage(question, "user-message");
    const q = question.toLowerCase();
    let answer;
    if (/skill|learn|interest|technology/.test(q)) {
      answer = "Chandana is exploring AI, machine learning, Python, prompt engineering, digital marketing, SEO, affiliate marketing, website development, and data analysis. These are current learning and service interests—not proficiency ratings.";
    } else if (/project|work|portfolio|drift|traffic|seismic|identity/.test(q)) {
      answer = "There are four featured project concepts: DriftGuard AI, a unified identity and welfare assistance platform, a GPS seismic alert system, and traffic congestion probability prediction. Open the Work section for details; verified project links can be added when available.";
    } else if (/service|hire|freelance|price|cost/.test(q)) {
      answer = "Services include AI tools assistance, prompt engineering, SEO, digital marketing, website development, and affiliate marketing support. Use a service enquiry button or the contact form to discuss scope and availability.";
    } else if (/contact|email|reach|touch|message|connect/.test(q)) {
      answer = CONTENT.email ? `You can reach Chandana at ${CONTENT.email}, or use the enquiry form in the Contact section.` : "Use the enquiry form in the Contact section to prepare a message. Add a verified email address to the CONTENT object in script.js to publish direct contact details.";
    } else if (/about|education|degree|study|student/.test(q)) {
      answer = "Chandana is pursuing a B.Tech in Artificial Intelligence and Machine Learning. The About section has more context; institution and graduation details can be added when she chooses to share them.";
    } else {
      answer = "I can help with skills, projects, services, education, or contact details. Try one of the suggested questions below.";
    }
    window.setTimeout(() => addMessage(answer, "bot-message"), 180);
  }

  function addMessage(text, className) {
    const message = document.createElement("div");
    message.className = `chat-message ${className}`;
    message.textContent = text;
    messages.append(message);
    messages.scrollTop = messages.scrollHeight;
  }
}

function setupContactForm() {
  const form = $(".contact-form");
  const feedback = $(".form-feedback");
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const values = new FormData(form);
    const body = [
      `Name: ${values.get("name")}`,
      `Email: ${values.get("email")}`,
      `Service: ${values.get("service") || "Not specified"}`,
      "",
      String(values.get("message"))
    ].join("\n");
    if (CONTENT.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(CONTENT.email)) {
      const subject = encodeURIComponent(`Portfolio enquiry — ${values.get("name")}`);
      window.location.href = `mailto:${encodeURIComponent(CONTENT.email)}?subject=${subject}&body=${encodeURIComponent(body)}`;
      feedback.textContent = "Your email app is opening with the enquiry ready to send.";
    } else {
      const blob = new Blob([`To: Chandana (add email address in script.js)\n\n${body}\n`], { type: "text/plain;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "chandana-project-enquiry.txt";
      document.body.append(anchor);
      anchor.click();
      anchor.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      feedback.textContent = "Enquiry prepared and downloaded. Add your email in script.js to enable email-app handoff.";
    }
    playSound();
  });
  $("#contact-email").addEventListener("input", () => {
    if (feedback.textContent) feedback.textContent = "";
  });
}

function setupResumeDownload() {
  $(".resume-trigger").addEventListener("click", () => {
    const resume = [
      CONTENT.name,
      "AI & DIGITAL STUDIO",
      "",
      `Location: ${CONTENT.location}`,
      `Education: ${CONTENT.degree}`,
      CONTENT.institution ? `Institution: ${CONTENT.institution}` : "",
      CONTENT.graduation ? `Expected graduation: ${CONTENT.graduation}` : "",
      CONTENT.email ? `Email: ${CONTENT.email}` : "",
      "",
      "PROFILE",
      "B.Tech Artificial Intelligence and Machine Learning student, aspiring AI developer, and digital marketing freelancer.",
      "",
      "AREAS OF INTEREST",
      "Artificial Intelligence · Machine Learning · Python · Prompt Engineering · Digital Marketing · SEO · Affiliate Marketing · Website Development · Data Analysis",
      "",
      "FEATURED PROJECT EXPLORATIONS",
      ...Object.values(projects).map(project => `• ${project.title} — ${project.description}`),
      "",
      "This editable starter resume contains only information currently supplied. Add verified details before sharing professionally."
    ].filter(Boolean).join("\n");
    const blob = new Blob([resume], { type: "text/plain;charset=utf-8" });
    downloadBlob(blob, "K-Chandana-resume.txt");
  });
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function setupServices() {
  $$(".service-enquire").forEach(button => button.addEventListener("click", () => {
    const select = $("#contact-service");
    const option = [...select.options].find(item => item.text === button.dataset.service);
    if (option) select.value = option.value;
    $("#contact").scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    window.setTimeout(() => $("#contact-name").focus({ preventScroll: true }), 500);
  }));
}

function setupCertificates() {
  const filters = $$(".cert-filter");
  const empty = $(".certificate-empty");
  const grid = document.createElement("div");
  grid.className = "certificate-grid";
  grid.setAttribute("aria-live", "polite");
  empty.before(grid);
  const render = category => {
    grid.replaceChildren();
    const filtered = certificates.filter(certificate => category === "all" || certificate.category === category);
    empty.hidden = filtered.length > 0;
    filtered.forEach(certificate => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "certificate-card";
      card.innerHTML = `<img src="${escapeAttribute(certificate.image)}" alt=""><span>${escapeHtml(certificate.category)}</span><strong>${escapeHtml(certificate.title)}</strong><small>${escapeHtml(certificate.issuer)}${certificate.date ? ` · ${escapeHtml(certificate.date)}` : ""}</small>`;
      card.addEventListener("click", () => showCertificate(certificate));
      grid.append(card);
    });
    if (!filtered.length && certificates.length) {
      $(".certificate-empty h3").innerHTML = "No certificates<br>in this category yet.";
      $(".certificate-empty p").textContent = "Choose another filter, or add a verified credential in script.js.";
    } else if (!certificates.length) {
      $(".certificate-empty h3").innerHTML = "Your next achievement<br>belongs here.";
      $(".certificate-empty p").innerHTML = "Add certificate images and details to <code>certificates</code> in <code>script.js</code>. Preview tiles and category filters will populate automatically.";
    }
  };
  filters.forEach(button => button.addEventListener("click", () => {
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    render(button.dataset.filter);
  }));
  render("all");
}

function showCertificate(certificate) {
  const dialog = document.createElement("dialog");
  dialog.className = "certificate-dialog";
  const image = document.createElement("img");
  image.src = certificate.image;
  image.alt = `${certificate.title} certificate`;
  const title = document.createElement("h2");
  title.textContent = certificate.title;
  const info = document.createElement("p");
  info.textContent = `${certificate.issuer}${certificate.date ? ` · ${certificate.date}` : ""}`;
  const close = document.createElement("button");
  close.type = "button";
  close.className = "dialog-close";
  close.setAttribute("aria-label", "Close certificate preview");
  close.textContent = "×";
  close.addEventListener("click", () => dialog.close());
  dialog.append(close, image, title, info);
  document.body.append(dialog);
  dialog.addEventListener("close", () => dialog.remove(), { once: true });
  dialog.showModal();
}

function escapeHtml(value) {
  const node = document.createElement("span");
  node.textContent = String(value ?? "");
  return node.innerHTML;
}

function escapeAttribute(value) {
  return escapeHtml(value).replaceAll('"', "&quot;");
}

let soundEnabled = false;
let audioContext;
function setupSound() {
  const button = $(".sound-toggle");
  button.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    button.setAttribute("aria-pressed", String(soundEnabled));
    $("span", button).textContent = soundEnabled ? "ON" : "OFF";
    if (soundEnabled) playSound();
  });
}

function playSound() {
  if (!soundEnabled) return;
  try {
    audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
    if (audioContext.state === "suspended") audioContext.resume();
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(660, audioContext.currentTime);
    oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.035);
    gain.gain.setValueAtTime(0.035, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.065);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.07);
  } catch (error) {
    console.warn("Optional interface sound could not be played.", error);
    soundEnabled = false;
    $(".sound-toggle").setAttribute("aria-pressed", "false");
    $("span", $(".sound-toggle")).textContent = "OFF";
  }
}

function setupMagneticButtons() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  $$(".magnetic").forEach(button => {
    button.addEventListener("pointermove", event => {
      const rect = button.getBoundingClientRect();
      const x = (event.clientX - rect.left - rect.width / 2) * 0.08;
      const y = (event.clientY - rect.top - rect.height / 2) * 0.12;
      button.style.transform = `translate(${x}px, ${y}px)`;
    });
    button.addEventListener("pointerleave", () => button.style.transform = "");
  });
}

function setupProjectTilt() {
  if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  $$(".project-open").forEach(card => {
    card.addEventListener("pointermove", event => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty("--tilt-x", `${-y * 5}deg`);
      card.style.setProperty("--tilt-y", `${x * 5}deg`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
    });
  });
}

function setupSphere() {
  if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const art = $(".hero-art");
  const sphere = $(".ai-sphere");
  art.addEventListener("pointermove", event => {
    const rect = art.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    sphere.style.setProperty("--sphere-x", `${-y * 12}deg`);
    sphere.style.setProperty("--sphere-y", `${x * 12}deg`);
  });
  art.addEventListener("pointerleave", () => {
    sphere.style.removeProperty("--sphere-x");
    sphere.style.removeProperty("--sphere-y");
  });
}

function setupPointerGlow() {
  if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const glow = $(".pointer-glow");
  document.body.classList.add("has-pointer");
  window.addEventListener("pointermove", event => {
    glow.style.left = `${event.clientX}px`;
    glow.style.top = `${event.clientY}px`;
  }, { passive: true });
}
