const BLMP = {
  campaigns: [
    { name: "Q3 Working Capital Leads", date: "Jun 27, 2026", recipients: 4800, sent: 4800, delivered: 4742, opened: 2910, clicked: 842, failed: 58, status: "Completed" },
    { name: "Retail Expansion Loan", date: "Jun 26, 2026", recipients: 6300, sent: 6120, delivered: 5980, opened: 3340, clicked: 920, failed: 140, status: "Sending" },
    { name: "Invoice Finance Push", date: "Jun 25, 2026", recipients: 3920, sent: 3920, delivered: 3881, opened: 2218, clicked: 611, failed: 39, status: "Completed" },
    { name: "Equipment Funding Offer", date: "Jun 24, 2026", recipients: 2440, sent: 2440, delivered: 2226, opened: 1194, clicked: 316, failed: 214, status: "Failed" },
    { name: "Renewal Nurture List", date: "Jun 23, 2026", recipients: 8100, sent: 8100, delivered: 8066, opened: 4820, clicked: 1430, failed: 34, status: "Completed" },
    { name: "Monsoon SME Campaign", date: "Jun 30, 2026", recipients: 5700, sent: 0, delivered: 0, opened: 0, clicked: 0, failed: 0, status: "Scheduled" }
  ],
  failures: [
    { email: "owner@lakeside-retail", campaign: "Q3 Working Capital Leads", reason: "Invalid Email Address", date: "Jun 27, 2026", status: "Open" },
    { email: "finance@novaexports.com", campaign: "Retail Expansion Loan", reason: "Mailbox Full", date: "Jun 27, 2026", status: "Queued" },
    { email: "ops@brightdomain.zz", campaign: "Invoice Finance Push", reason: "Domain Not Found", date: "Jun 26, 2026", status: "Open" },
    { email: "admin@urbanmakers.com", campaign: "Equipment Funding Offer", reason: "Server Rejected Connection", date: "Jun 25, 2026", status: "Open" },
    { email: "loans@metrotrade.in", campaign: "Renewal Nurture List", reason: "Mailbox Full", date: "Jun 24, 2026", status: "Queued" },
    { email: "contact@sunrisefabrication.invalid", campaign: "Equipment Funding Offer", reason: "Invalid Email Address", date: "Jun 24, 2026", status: "Open" }
  ],
  sampleContacts: [
    ["Aarav Mehta", "BluePeak Traders", "aarav.mehta@bluepeaktraders.com", "+91 98765 41021", "Retail"],
    ["Priya Nair", "Northline Logistics", "priya.nair@northlinelogistics.com", "+91 98444 12988", "Logistics"],
    ["Rohan Kapoor", "MetroFab Works", "rohan.kapoor@metrofabworks.com", "+91 98110 44372", "Manufacturing"],
    ["Ananya Rao", "FreshCart Stores", "ananya.rao@freshcartstores.com", "+91 90084 77512", "Grocery"],
    ["Vikram Shah", "UrbanFit Studios", "vikram.shah@urbanfitstudios.com", "+91 98202 33661", "Services"],
    ["Meera Iyer", "Silverline Exports", "meera.iyer@silverlineexports.com", "+91 97908 44210", "Export"],
    ["Kabir Sethi", "CloudNine Cafes", "kabir.sethi@cloudninecafes.com", "+91 99586 90144", "Hospitality"],
    ["Neha Kulkarni", "PrimeCare Clinics", "neha.kulkarni@primecareclinics.com", "+91 98867 70218", "Healthcare"],
    ["Arjun Bose", "EastBay Electronics", "arjun.bose@eastbayelectronics.com", "+91 98301 55940", "Electronics"],
    ["Sara Thomas", "GreenLeaf Interiors", "sara.thomas@greenleafinteriors.com", "+91 99450 18763", "Interior Design"]
  ]
};

function numberFormat(value) {
  return Number(value).toLocaleString();
}

function statusClass(value) {
  return String(value).toLowerCase().replace(/\s+/g, "-");
}

function showToast(message, type = "success") {
  let host = document.querySelector("#toastHost");
  if (!host) {
    host = document.createElement("div");
    host.id = "toastHost";
    host.className = "toast-host";
    host.setAttribute("aria-live", "polite");
    document.body.appendChild(host);
  }

  const icon = type === "danger" ? "fa-triangle-exclamation danger" : type === "info" ? "fa-circle-info primary" : "fa-circle-check success";
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><strong>${message}</strong>`;
  host.appendChild(toast);
  window.setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(10px)";
    window.setTimeout(() => toast.remove(), 220);
  }, 3000);
}

function downloadCSV(filename, headers, rows) {
  const escapeCell = (cell) => `"${String(cell).replaceAll('"', '""')}"`;
  const csv = [headers, ...rows].map((row) => row.map(escapeCell).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(link.href);
}

function animateCounters() {
  document.querySelectorAll(".counter").forEach((counter) => {
    const target = Number(counter.dataset.target || 0);
    const suffix = counter.dataset.suffix || "";
    const duration = 1000;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = `${Math.floor(target * eased).toLocaleString()}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    }

    requestAnimationFrame(tick);
  });
}

function addRipple(event) {
  const button = event.currentTarget;
  const ripple = document.createElement("span");
  const rect = button.getBoundingClientRect();
  ripple.className = "ripple";
  ripple.style.left = `${event.clientX - rect.left}px`;
  ripple.style.top = `${event.clientY - rect.top}px`;
  button.appendChild(ripple);
  window.setTimeout(() => ripple.remove(), 700);
}

function setupShell() {
  const toggle = document.querySelector(".sidebar-toggle");
  const themeToggle = document.querySelector(".theme-toggle");
  const storedTheme = localStorage.getItem("blmp-theme");

  if (storedTheme === "dark") {
    document.body.classList.add("dark");
    if (themeToggle) themeToggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
  }

  toggle?.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 1080px)").matches) {
      document.body.classList.toggle("sidebar-open");
    } else {
      document.body.classList.toggle("sidebar-collapsed");
    }
  });

  themeToggle?.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("blmp-theme", document.body.classList.contains("dark") ? "dark" : "light");
    themeToggle.innerHTML = `<i class="fa-solid ${document.body.classList.contains("dark") ? "fa-sun" : "fa-moon"}"></i>`;
    showToast("Theme preference updated", "info");
  });

  document.querySelectorAll(".ripple-button").forEach((button) => button.addEventListener("click", addRipple));
  animateCounters();
}

document.addEventListener("DOMContentLoaded", setupShell);
