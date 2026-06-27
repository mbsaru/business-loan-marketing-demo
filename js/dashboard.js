function renderDashboardCampaigns(rows = BLMP.campaigns) {
  const tableBody = document.querySelector("#campaignTable tbody");
  if (!tableBody) return;

  tableBody.innerHTML = rows.map((campaign) => `
    <tr>
      <td><strong>${campaign.name}</strong></td>
      <td>${campaign.date}</td>
      <td>${numberFormat(campaign.recipients)}</td>
      <td>${numberFormat(campaign.sent)}</td>
      <td>${numberFormat(campaign.delivered)}</td>
      <td>${numberFormat(campaign.failed)}</td>
      <td><span class="badge ${statusClass(campaign.status)}">${campaign.status}</span></td>
    </tr>
  `).join("");
}

function setupDashboardFilters() {
  const search = document.querySelector("#campaignSearch");
  const status = document.querySelector("#statusFilter");
  if (!search || !status) return;

  function applyFilters() {
    const term = search.value.toLowerCase();
    const selectedStatus = status.value;
    const rows = BLMP.campaigns.filter((campaign) => {
      const matchesTerm = Object.values(campaign).join(" ").toLowerCase().includes(term);
      const matchesStatus = selectedStatus === "All Status" || campaign.status === selectedStatus;
      return matchesTerm && matchesStatus;
    });
    renderDashboardCampaigns(rows);
  }

  search.addEventListener("input", applyFilters);
  status.addEventListener("change", applyFilters);
}

document.addEventListener("DOMContentLoaded", () => {
  renderDashboardCampaigns();
  setupDashboardFilters();
});
