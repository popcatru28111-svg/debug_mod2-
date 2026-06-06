const REPORT_EMAIL = "popcatru28111@gmail.com";

const form = document.querySelector("#reportForm");
const output = document.querySelector("#reportOutput");
const copyButton = document.querySelector("#copyButton");
const emailButton = document.querySelector("#emailButton");

function valueOf(name) {
  return new FormData(form).get(name)?.toString().trim() || "Not provided";
}

function buildReport() {
  return [
    "# World of Chaotic Blocks Bug Report",
    "",
    `## Title`,
    valueOf("title"),
    "",
    "## Reporter",
    `Name: ${valueOf("name")}`,
    `Contact: ${valueOf("contact")}`,
    "",
    "## Environment",
    `Mod version: ${valueOf("modVersion")}`,
    `Minecraft version: ${valueOf("minecraftVersion")}`,
    `Loader: ${valueOf("loader")}`,
    `Issue type: ${valueOf("issueType")}`,
    "",
    "## What happened?",
    valueOf("description"),
    "",
    "## Steps to reproduce",
    valueOf("steps"),
    "",
    "## Installed mods or modpack",
    valueOf("mods"),
    "",
    "## Log or crash report",
    valueOf("log"),
  ].join("\n");
}

function refreshReport() {
  output.value = buildReport();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  refreshReport();
  output.focus();
});

form.addEventListener("input", refreshReport);

copyButton.addEventListener("click", async () => {
  refreshReport();
  await navigator.clipboard.writeText(output.value);
  copyButton.textContent = "Copied";
  setTimeout(() => {
    copyButton.textContent = "Copy Report";
  }, 1200);
});

emailButton.addEventListener("click", () => {
  refreshReport();
  const subject = encodeURIComponent(`[World of Chaotic Blocks] ${valueOf("title")}`);
  const body = encodeURIComponent(output.value);
  window.location.href = `mailto:${REPORT_EMAIL}?subject=${subject}&body=${body}`;
});

refreshReport();
