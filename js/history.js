let historyRows = [...BLMP.campaigns];
let pendingDeleteName = null;
let currentPage = 1;
const pageSize = 4;

function renderHistory(rows = historyRows) {
  const body = document.querySelector("#historyTable tbody");
  const start = (currentPage - 1) * pageSize;
  const pagedRows = rows.slice(start, start + pageSize);

  body.innerHTML = pagedRows.map((campaign) => `
    <tr>
      <td><strong>${campaign.name}</strong></td>
      <td>${campaign.date}</td>
      <td>${numberFormat(campaign.recipients)}</td>
      <td>${numberFormat(campaign.sent)}</td>
      <td>${numberFormat(campaign.delivered)}</td>
      <td>${numberFormat(campaign.failed)}</td>
      <td><span class="badge ${statusClass(campaign.status)}">${campaign.status}</span></td>
      <td>
        <div class="table-actions">
          <button class="ghost-button view-button" type="button" data-name="${campaign.name}">View</button>
          <button class="ghost-button duplicate-button" type="button" data-name="${campaign.name}">Duplicate</button>
          <button class="ghost-button danger-button delete-button" type="button" data-name="${campaign.name}">Delete</button>
        </div>
      </td>
    </tr>
  `).join("");

  renderPagination(rows.length);
}

function filteredHistory() {
  const term = document.querySelector("#historySearch").value.toLowerCase();
  const status = document.querySelector("#historyFilter").value;
  return historyRows.filter((campaign) => {
    const matchesTerm = Object.values(campaign).join(" ").toLowerCase().includes(term);
    const matchesStatus = status === "All Status" || campaign.status === status;
    return matchesTerm && matchesStatus;
  });
}

function applyFilters() {
  currentPage = 1;
  renderHistory(filteredHistory());
}

function renderPagination(totalRows) {
  const pagination = document.querySelector("#historyPagination");
  const pageCount = Math.max(Math.ceil(totalRows / pageSize), 1);
  currentPage = Math.min(currentPage, pageCount);

  const pageButtons = Array.from({ length: pageCount }, (_, index) => {
    const page = index + 1;
    return `<button class="${page === currentPage ? "active" : ""}" type="button" data-page="${page}">${page}</button>`;
  }).join("");

  pagination.innerHTML = `
    <button type="button" data-page="prev" ${currentPage === 1 ? "disabled" : ""}><i class="fa-solid fa-chevron-left"></i></button>
    ${pageButtons}
    <button type="button" data-page="next" ${currentPage === pageCount ? "disabled" : ""}><i class="fa-solid fa-chevron-right"></i></button>
  `;
}

function setupHistoryActions() {
  const dialog = document.querySelector("#confirmDialog");

  document.querySelector("#historySearch").addEventListener("input", applyFilters);
  document.querySelector("#historyFilter").addEventListener("change", applyFilters);

  document.querySelector("#historyPagination").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button || button.disabled) return;

    const page = button.dataset.page;
    const totalPages = Math.max(Math.ceil(filteredHistory().length / pageSize), 1);
    if (page === "prev") currentPage = Math.max(currentPage - 1, 1);
    else if (page === "next") currentPage = Math.min(currentPage + 1, totalPages);
    else currentPage = Number(page);

    renderHistory(filteredHistory());
  });

  document.querySelector("#exportCampaigns").addEventListener("click", () => {
    const rows = filteredHistory().map((campaign) => [campaign.name, campaign.date, campaign.recipients, campaign.sent, campaign.delivered, campaign.failed, campaign.status]);
    downloadCSV("campaign-history.csv", ["Campaign Name", "Created Date", "Recipients", "Sent", "Delivered", "Failed", "Status"], rows);
    showToast("Campaign CSV exported", "info");
  });

  document.addEventListener("click", (event) => {
    const viewButton = event.target.closest(".view-button");
    const duplicateButton = event.target.closest(".duplicate-button");
    const deleteButton = event.target.closest(".delete-button");

    if (viewButton) showToast(`${viewButton.dataset.name} opened in demo mode`, "info");
    if (duplicateButton) showToast("Campaign duplicated as a draft", "info");
    if (deleteButton) {
      pendingDeleteName = deleteButton.dataset.name;
      dialog.classList.add("open");
    }
  });

  document.querySelector("#cancelDelete").addEventListener("click", () => dialog.classList.remove("open"));
  document.querySelector("#confirmDelete").addEventListener("click", () => {
    if (pendingDeleteName) {
      historyRows = historyRows.filter((campaign) => campaign.name !== pendingDeleteName);
      renderHistory(filteredHistory());
      showToast("Campaign removed from demo table", "danger");
    }
    pendingDeleteName = null;
    dialog.classList.remove("open");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderHistory();
  setupHistoryActions();
});
