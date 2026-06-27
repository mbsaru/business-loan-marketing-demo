function getCssVariable(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function createGradient(ctx, colorA, colorB) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 320);
  gradient.addColorStop(0, colorA);
  gradient.addColorStop(1, colorB);
  return gradient;
}

function initCharts() {
  if (!window.Chart) return;

  const textColor = getCssVariable("--muted");
  const borderColor = getCssVariable("--border");

  Chart.defaults.font.family = "Poppins";
  Chart.defaults.color = textColor;

  const emailCanvas = document.querySelector("#emailActivityChart");
  const campaignCanvas = document.querySelector("#campaignPerformanceChart");
  const successCanvas = document.querySelector("#successFailureChart");

  if (emailCanvas) {
    const ctx = emailCanvas.getContext("2d");
    new Chart(ctx, {
      type: "line",
      data: {
        labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        datasets: [
          {
            label: "Sent",
            data: [3800, 5200, 4700, 6900, 8100, 5900, 7300],
            borderColor: "#2563eb",
            backgroundColor: createGradient(ctx, "rgba(37,99,235,0.28)", "rgba(37,99,235,0.02)"),
            tension: 0.42,
            fill: true,
            pointRadius: 4,
            pointBackgroundColor: "#2563eb"
          },
          {
            label: "Opened",
            data: [2100, 3300, 2900, 4300, 5200, 3800, 4900],
            borderColor: "#22c55e",
            backgroundColor: "rgba(34,197,94,0.06)",
            tension: 0.42,
            fill: false,
            pointRadius: 4,
            pointBackgroundColor: "#22c55e"
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { usePointStyle: true, boxWidth: 8 } } },
        scales: {
          x: { grid: { display: false }, border: { color: borderColor } },
          y: { beginAtZero: true, grid: { color: borderColor }, border: { display: false } }
        }
      }
    });
  }

  if (campaignCanvas) {
    new Chart(campaignCanvas, {
      type: "bar",
      data: {
        labels: ["Working Capital", "Retail Expansion", "Invoice Finance", "Equipment Loan", "Renewal Offer"],
        datasets: [
          {
            label: "Delivered Emails",
            data: [4742, 5980, 3881, 2226, 8066],
            backgroundColor: ["#2563eb", "#06b6d4", "#22c55e", "#f59e0b", "#7c3aed"],
            borderRadius: 12
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { display: false }, border: { color: borderColor } },
          y: { beginAtZero: true, grid: { color: borderColor }, border: { display: false } }
        }
      }
    });
  }

  if (successCanvas) {
    new Chart(successCanvas, {
      type: "doughnut",
      data: {
        labels: ["Success", "Failure"],
        datasets: [
          {
            data: [98.3, 1.7],
            backgroundColor: ["#22c55e", "#ef4444"],
            borderWidth: 0,
            hoverOffset: 8
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "72%",
        plugins: { legend: { position: "bottom", labels: { usePointStyle: true, boxWidth: 8 } } }
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", initCharts);
