function renderFailures(rows = BLMP.failures) {
  const body = document.querySelector("#failedTable tbody");
  body.innerHTML = rows.map((failure, index) => `
    <tr>
      <td><strong>${failure.email}</strong></td>
      <td>${failure.campaign}</td>
      <td>${failure.reason}</td>
      <td>${failure.date}</td>
      <td><span class="badge ${failure.status === "Queued" ? "sending" : "failed"}">${failure.status}</span></td>
      <td><button class="retry-button" type="button" data-index="${index}">Retry</button></td>
    </tr>
  `).join("");
}

function filteredFailures() {
  const term = document.querySelector("#failedSearch").value.toLowerCase();
  const reason = document.querySelector("#reasonFilter").value;
  return BLMP.failures.filter((failure) => {
    const matchesTerm = Object.values(failure).join(" ").toLowerCase().includes(term);
    const matchesReason = reason === "All Reasons" || failure.reason === reason;
    return matchesTerm && matchesReason;
  });
}

function applyFailureFilters() {
  renderFailures(filteredFailures());
}

function setupFailureActions() {
  document.querySelector("#failedSearch").addEventListener("input", applyFailureFilters);
  document.querySelector("#reasonFilter").addEventListener("change", applyFailureFilters);
  document.querySelector("#retryAll").addEventListener("click", () => showToast("Retry queued for all failed emails", "info"));
  document.querySelector("#exportFailed").addEventListener("click", () => {
    const rows = filteredFailures().map((failure) => [failure.email, failure.campaign, failure.reason, failure.date, failure.status]);
    downloadCSV("failed-emails.csv", ["Recipient Email", "Campaign", "Failure Reason", "Date", "Status"], rows);
    showToast("Failed email report exported", "info");
  });

  document.addEventListener("click", (event) => {
    if (event.target.closest(".retry-button")) {
      showToast("Retry queued for selected recipient", "info");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderFailures();
  setupFailureActions();
});
