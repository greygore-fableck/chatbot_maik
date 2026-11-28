const translations = JSON.parse(document.getElementById("portfolio-translations").textContent);
const languageButtons = [...document.querySelectorAll("[data-language]")];
const translatedText = document.querySelectorAll("[data-i18n]");
const translatedLabels = document.querySelectorAll("[data-i18n-label]");
const languageStorageKey = "portfolio-language";
let language = document.documentElement.lang;
let requestedLanguage = language;
let switchingLanguage = false;

const contactToggle = document.getElementById("contact-widget-button");
const contactWidget = document.getElementById("contact-widget");
const contactClose = document.getElementById("contact-widget-close-button");
const contactTitle = document.getElementById("contact-title");
const contactDetails = document.getElementById("contact-details");
const legalPanel = document.getElementById("contact-legal");
const legalBody = document.getElementById("contact-legal-body");
const legalBack = document.getElementById("contact-legal-back");
const legalLinks = contactDetails.querySelectorAll(".contact-legal-links a");
const copyButton = document.getElementById("contact-copy-mail");
const copyControl = copyButton.parentElement;
const copyStatus = document.getElementById("contact-copy-status");
let copyResetTimer;
let copyMessage;
let activeLegalView;

function setContactOpen(open) {
  contactWidget.hidden = !open;
  contactToggle.setAttribute("aria-expanded", String(open));
  if (!open && activeLegalView) showContactDetails();
}

function showContactDetails() {
  const { link, title, content } = activeLegalView;
  activeLegalView = undefined;
  title.hidden = true;
  content.hidden = true;
  legalPanel.hidden = true;
  contactWidget.classList.remove("is-legal-open");
  contactWidget.setAttribute("aria-labelledby", contactTitle.id);
  contactTitle.hidden = false;
  contactDetails.hidden = false;
  if (!contactWidget.hidden) link.focus({ preventScroll: true });
}

for (const link of legalLinks) {
  const content = document.getElementById(link.hash.slice(1));
  const title = document.getElementById(`${content.id}-title`);
  link.addEventListener("click", event => {
    event.preventDefault();
    activeLegalView = { link, title, content };
    contactTitle.hidden = true;
    contactDetails.hidden = true;
    title.hidden = false;
    content.hidden = false;
    legalPanel.hidden = false;
    contactWidget.classList.add("is-legal-open");
    contactWidget.setAttribute("aria-labelledby", title.id);
    legalBody.scrollTop = 0;
    title.focus({ preventScroll: true });
  });
}

legalBack.addEventListener("click", showContactDetails);

function showCopyFeedback(copied) {
  window.clearTimeout(copyResetTimer);
  copyMessage = copied ? "contact.copied" : "contact.copy_error";
  copyStatus.textContent = translations[language][copyMessage];
  copyButton.classList.toggle("is-copied", copied);
  copyResetTimer = window.setTimeout(() => {
    copyMessage = undefined;
    copyStatus.textContent = "";
    copyButton.classList.remove("is-copied");
  }, 2200);
}

async function copyEmail() {
  const value = copyButton.dataset.copyValue;
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fall back when the Clipboard API is blocked.
    }
  }

  const helper = document.createElement("textarea");
  helper.value = value;
  helper.readOnly = true;
  helper.className = "clipboard-helper";
  document.body.append(helper);
  helper.select();
  try {
    return document.execCommand("copy");
  } finally {
    helper.remove();
    if (!contactWidget.hidden && !contactDetails.hidden) copyButton.focus({ preventScroll: true });
  }
}

copyButton.addEventListener("click", async () => {
  try {
    showCopyFeedback(await copyEmail());
  } catch {
    showCopyFeedback(false);
  }
});

copyButton.addEventListener("focus", () => copyControl.classList.remove("is-tooltip-dismissed"));
copyControl.addEventListener("pointerenter", () => copyControl.classList.remove("is-tooltip-dismissed"));
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  copyControl.classList.add("is-tooltip-dismissed");
  if (activeLegalView) showContactDetails();
});

contactToggle.addEventListener("click", () => {
  setContactOpen(contactWidget.hidden);
  if (!contactWidget.hidden) contactTitle.focus({ preventScroll: true });
});
contactClose.addEventListener("click", () => {
  setContactOpen(false);
  contactToggle.focus({ preventScroll: true });
});

const projectToggle = document.getElementById("project-toggle");
const projectToggleLabel = projectToggle.querySelector(".project-toggle-label");
const projectToggleArrow = projectToggle.querySelector(".project-toggle-arrow");
const aboutToggle = document.getElementById("about-toggle");
const aboutToggleLabel = aboutToggle.querySelector("span");
const intro = document.getElementById("intro-view");
const projects = document.getElementById("projects-view");
const about = document.getElementById("about-view");
const stage = intro.parentElement;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let currentView = intro;
let switchingView = false;

function updateNavigation() {
  const messages = translations[language];
  projectToggleLabel.textContent = messages[currentView === projects ? "nav.home" : "nav.projects"];
  projectToggleArrow.hidden = currentView !== projects;
  aboutToggleLabel.textContent = messages[currentView === about ? "nav.home" : "nav.about"];
}

function applyLanguage(nextLanguage) {
  const messages = translations[nextLanguage];
  language = nextLanguage;
  document.documentElement.lang = nextLanguage;
  for (const element of translatedText) {
    const value = messages[element.dataset.i18n];
    const attribute = element.dataset.i18nAttribute;
    if (attribute) {
      element.setAttribute(attribute, value);
    } else {
      element.textContent = value;
    }
  }
  for (const element of translatedLabels) {
    element.setAttribute("aria-label", messages[element.dataset.i18nLabel]);
  }
  for (const button of languageButtons) {
    button.setAttribute("aria-pressed", String(button.dataset.language === nextLanguage));
  }
  updateNavigation();
  if (copyMessage) copyStatus.textContent = messages[copyMessage];
}

try {
  const storedLanguage = window.localStorage.getItem(languageStorageKey);
  if (languageButtons.some(button => button.dataset.language === storedLanguage)) {
    applyLanguage(storedLanguage);
    requestedLanguage = storedLanguage;
  }
} catch {
  // Keep the default language when storage is unavailable.
}

async function switchLanguage(nextLanguage) {
  requestedLanguage = nextLanguage;
  if (switchingLanguage || language === nextLanguage) return;
  switchingLanguage = true;

  const regions = [stage, projectToggleLabel, aboutToggleLabel, contactToggle.querySelector("span")];
  if (!contactWidget.hidden) regions.push(contactWidget);
  const animate = !reducedMotion.matches && typeof stage.animate === "function";
  const outgoing = animate ? regions.map(region => region.animate(
    [{ opacity: 1 }, { opacity: 0.25 }],
    { duration: 100, easing: "ease-in", fill: "forwards" }
  )) : [];
  if (animate) await Promise.all(outgoing.map(animation => animation.finished));

  intro.classList.add("is-revisited");
  applyLanguage(requestedLanguage);
  try {
    window.localStorage.setItem(languageStorageKey, language);
  } catch {
    // Language switching works for the current page without storage.
  }

  outgoing.forEach(animation => animation.cancel());
  if (animate) {
    await Promise.all(regions.map(region => region.animate(
      [{ opacity: 0.25 }, { opacity: 1 }],
      { duration: 160, easing: "ease-out" }
    ).finished));
  }
  switchingLanguage = false;
  if (language !== requestedLanguage) switchLanguage(requestedLanguage);
}

for (const button of languageButtons) {
  button.addEventListener("click", () => switchLanguage(button.dataset.language));
}

function pulseProjectToggle() {
  if (reducedMotion.matches || intro.classList.contains("is-revisited")) return;
  contactToggle.classList.add("is-emphasis");
  projectToggle.classList.add("is-emphasis", "is-pulse");
  window.setTimeout(() => projectToggle.classList.remove("is-pulse"), 1450);
}

intro.querySelector(".subtext-line-1").addEventListener(
  "animationend",
  () => window.setTimeout(pulseProjectToggle, 2200),
  { once: true }
);
window.setTimeout(pulseProjectToggle, 10800);

async function switchView(incoming) {
  if (switchingView || incoming === currentView) return;
  switchingView = true;

  const outgoing = currentView;
  const animate = !reducedMotion.matches && typeof outgoing.animate === "function";

  setContactOpen(false);
  projectToggle.classList.remove("is-pulse");
  if (animate) {
    const exit = outgoing.animate(
      [
        { opacity: 1, transform: "translateY(0)", filter: "blur(0)" },
        { opacity: 0, transform: "translateY(-10px)", filter: "blur(3px)" },
      ],
      { duration: 280, easing: "cubic-bezier(0.4, 0, 0.7, 0.4)", fill: "forwards" }
    );
    await exit.finished;
    outgoing.hidden = true;
    exit.cancel();
  } else {
    outgoing.hidden = true;
  }

  intro.classList.add("is-revisited");
  incoming.hidden = false;
  currentView = incoming;
  updateNavigation();

  if (animate) {
    const elements = incoming === projects ? projects.querySelectorAll(".project > *") : incoming.children;
    await Promise.all(Array.from(elements, (element, index) => element.animate(
      [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      {
        delay: Math.min(index, 5) * 75,
        duration: 480,
        easing: "cubic-bezier(0.16, 1, 0.3, 1)",
        fill: "backwards",
      }
    ).finished));
  }

  incoming.querySelector('[tabindex="-1"]')?.focus();
  switchingView = false;
}

projectToggle.addEventListener("click", () => switchView(currentView === projects ? intro : projects));
aboutToggle.addEventListener("click", () => switchView(currentView === about ? intro : about));
