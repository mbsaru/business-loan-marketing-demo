const settingsKey = "blmp-email-settings";

function loadSettings() {
  const saved = JSON.parse(localStorage.getItem(settingsKey) || "{}");
  Object.entries(saved).forEach(([key, value]) => {
    const field = document.querySelector(`#${key}`);
    if (field) field.value = value;
  });
}

function collectSettings() {
  return {
    awsRegion: document.querySelector("#awsRegion").value,
    smtpHost: document.querySelector("#smtpHost").value,
    smtpPort: document.querySelector("#smtpPort").value,
    smtpUsername: document.querySelector("#smtpUsername").value,
    smtpPassword: document.querySelector("#smtpPassword").value,
    senderName: document.querySelector("#senderName").value,
    senderEmail: document.querySelector("#senderEmail").value
  };
}

function setupSettingsForm() {
  document.querySelector("#settingsForm").addEventListener("submit", (event) => {
    event.preventDefault();
    localStorage.setItem(settingsKey, JSON.stringify(collectSettings()));
    showToast("Configuration saved locally");
  });

  document.querySelector("#testConnection").addEventListener("click", () => {
    showToast("Demo connection test successful", "info");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadSettings();
  setupSettingsForm();
});
