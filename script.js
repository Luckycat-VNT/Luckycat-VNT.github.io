const PROFILE = window.LUCKYCAT_PROFILE || {};

const ICONS = {
  facebook: `
    <path d="M14.2 21v-8.2H17l.42-3.25H14.2V7.48c0-.94.26-1.58 1.61-1.58h1.72V3.01c-.3-.04-1.32-.13-2.52-.13-2.5 0-4.21 1.52-4.21 4.31v2.36H8v3.25h2.8V21" />
  `,
  github: `
    <path d="M8.2 19.4c-4.2 1.3-4.2-2.1-5.9-2.6m11.8 5v-3.2a2.8 2.8 0 0 0-.8-2.2c2.7-.3 5.5-1.3 5.5-6.1a4.8 4.8 0 0 0-1.3-3.3 4.4 4.4 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.6 11.6 0 0 0-6.2 0C5.4 3.4 4.4 3.7 4.4 3.7a4.4 4.4 0 0 0-.1 3.3A4.8 4.8 0 0 0 3 10.3c0 4.8 2.8 5.8 5.5 6.1a2.8 2.8 0 0 0-.8 2.2v3.2" />
  `,
  discord: `
    <path d="M7.2 6.3a15.5 15.5 0 0 1 3-.9l.4.8a13.7 13.7 0 0 1 2.8 0l.4-.8a15.5 15.5 0 0 1 3 .9c1.9 2.8 2.4 5.6 2.1 8.4a15.3 15.3 0 0 1-4.6 2.3l-1-1.6a9.8 9.8 0 0 0 1.5-.7 10.7 10.7 0 0 1-8.1 0 9.8 9.8 0 0 0 1.5.7l-1 1.6a15.3 15.3 0 0 1-4.6-2.3c-.3-2.8.2-5.6 2.1-8.4Z" />
    <path d="M9.1 11.5h.01M14.9 11.5h.01" stroke-width="2.6" />
  `,
  instagram: `
    <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <path d="M17.6 6.5h.01" stroke-width="2.5" />
  `,
  youtube: `
    <path d="M21 7.2a2.5 2.5 0 0 0-1.8-1.8C17.6 5 12 5 12 5s-5.6 0-7.2.4A2.5 2.5 0 0 0 3 7.2 26 26 0 0 0 2.6 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C6.4 19 12 19 12 19s5.6 0 7.2-.4a2.5 2.5 0 0 0 1.8-1.8 26 26 0 0 0 .4-4.8 26 26 0 0 0-.4-4.8Z" />
    <path d="m10 9 5 3-5 3V9Z" />
  `,
};

const SUN_ICON = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2.1M12 19.9V22M4.93 4.93l1.48 1.48m11.18 11.18 1.48 1.48M2 12h2.1m15.8 0H22M4.93 19.07l1.48-1.48M17.59 6.41l1.48-1.48" />
  </svg>
`;

const MOON_ICON = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.2 15.2A8.5 8.5 0 0 1 8.8 3.8 8.6 8.6 0 1 0 20.2 15.2Z" />
  </svg>
`;

const themeToggle = document.querySelector("#themeToggle");
const profileName = document.querySelector("#profileName");
const profileAvatar = document.querySelector("#profileAvatar");
const bioPanel = document.querySelector("#bioPanel");
const socialLinks = document.querySelector("#socialLinks");

function readSavedTheme() {
  try {
    const savedTheme = localStorage.getItem("luckycat-theme");

    if (savedTheme === "light" || savedTheme === "dark") {
      return savedTheme;
    }
  } catch (error) {
    // The website still works when browser storage is unavailable.
  }

  return window.matchMedia("(prefers-color-scheme: light)").matches
    ? "light"
    : "dark";
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.innerHTML = theme === "dark" ? SUN_ICON : MOON_ICON;
  themeToggle.setAttribute(
    "aria-label",
    theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối",
  );

  try {
    localStorage.setItem("luckycat-theme", theme);
  } catch (error) {
    // Theme switching remains available for this page session.
  }
}

function isValidLink(value) {
  if (typeof value !== "string" || value.trim() === "") {
    return false;
  }

  try {
    const parsedUrl = new URL(value);
    return parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:";
  } catch (error) {
    return false;
  }
}

function renderProfile() {
  profileName.textContent = PROFILE.name || "Luckycat - VNT";

  if (PROFILE.avatar) {
    profileAvatar.src = PROFILE.avatar;
  }

  if (typeof PROFILE.bio === "string" && PROFILE.bio.trim() !== "") {
    const introduction = document.createElement("p");
    introduction.textContent = PROFILE.bio.trim();
    bioPanel.append(introduction);
    bioPanel.classList.add("has-content");
  }

  const links = Array.isArray(PROFILE.socials) ? PROFILE.socials : [];
  const availableLinks = links.filter(
    (item) => item && ICONS[item.id] && isValidLink(item.url),
  );

  socialLinks.replaceChildren();

  for (const item of availableLinks) {
    const link = document.createElement("a");
    link.className = "social-link";
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.title = item.label;
    link.setAttribute("aria-label", `Mở ${item.label}`);

    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("fill", "none");
    icon.setAttribute("stroke", "currentColor");
    icon.setAttribute("stroke-width", "1.65");
    icon.setAttribute("stroke-linecap", "round");
    icon.setAttribute("stroke-linejoin", "round");
    icon.setAttribute("aria-hidden", "true");
    icon.innerHTML = ICONS[item.id];

    link.append(icon);
    socialLinks.append(link);
  }
}

themeToggle.addEventListener("click", () => {
  const currentTheme = document.documentElement.dataset.theme;
  setTheme(currentTheme === "dark" ? "light" : "dark");
});

renderProfile();
setTheme(readSavedTheme());
