const templateKey = "blmp-email-templates";

const defaultTemplates = [
  {
    name: "SMB Growth Loan",
    subject: "Pre-approved funding options for your business",
    body: "Hi {{name}},\n\nYour company, {{company}}, may qualify for flexible working capital designed for growing businesses. CapitalFlow can help you compare options for inventory, payroll, expansion, or short-term cash flow needs.\n\nIf you are planning your next growth move, reply to this email and our loan advisor will share available options.\n\nRegards,\nCapitalFlow Business Loans"
  },
  {
    name: "Invoice Financing",
    subject: "Unlock cash flow from unpaid invoices",
    body: "Hi {{name}},\n\nMany businesses wait weeks for customer payments. Our invoice financing options can help {{company}} access cash sooner while keeping operations moving.\n\nWould you like a quick eligibility review this week?\n\nRegards,\nCapitalFlow Business Loans"
  },
  {
    name: "Equipment Loan",
    subject: "Finance new equipment without slowing cash flow",
    body: "Hi {{name}},\n\nIf {{company}} is planning to buy machinery, vehicles, or business equipment, CapitalFlow can help structure an equipment loan with predictable repayment options.\n\nReply to this email to request a demo quote.\n\nRegards,\nCapitalFlow Business Loans"
  },
  {
    name: "Renewal Offer",
    subject: "Updated funding offer for your business",
    body: "Hi {{name}},\n\nWe reviewed your previous funding profile and {{company}} may be eligible for an updated business loan offer. This can support expansion, supplier payments, or seasonal demand.\n\nLet us know if you would like the latest offer details.\n\nRegards,\nCapitalFlow Business Loans"
  }
];

function getTemplates() {
  return JSON.parse(localStorage.getItem(templateKey) || JSON.stringify(defaultTemplates));
}

function saveTemplates(templates) {
  localStorage.setItem(templateKey, JSON.stringify(templates));
}

function populateTemplateSelect(selectedName) {
  const select = document.querySelector("#template");
  const templates = getTemplates();
  select.innerHTML = templates.map((template) => `<option value="${template.name}">${template.name}</option>`).join("");
  select.value = selectedName || templates[0].name;
  loadTemplateIntoEditor(select.value);
}

function loadTemplateIntoEditor(templateName) {
  const template = getTemplates().find((item) => item.name === templateName) || getTemplates()[0];
  document.querySelector("#templateName").value = template.name;
  document.querySelector("#templateSubject").value = template.subject;
  document.querySelector("#templateBody").value = template.body;
  document.querySelector("#emailSubject").value = template.subject;
}

function setupTemplates() {
  const select = document.querySelector("#template");
  const name = document.querySelector("#templateName");
  const subject = document.querySelector("#templateSubject");
  const body = document.querySelector("#templateBody");

  populateTemplateSelect();

  select.addEventListener("change", () => loadTemplateIntoEditor(select.value));
  subject.addEventListener("input", () => {
    document.querySelector("#emailSubject").value = subject.value;
  });

  document.querySelector("#saveTemplate").addEventListener("click", () => {
    const templates = getTemplates();
    const nextTemplate = {
      name: name.value.trim() || "Untitled Template",
      subject: subject.value.trim(),
      body: body.value.trim()
    };
    const existingIndex = templates.findIndex((template) => template.name === select.value);

    if (existingIndex >= 0) {
      templates[existingIndex] = nextTemplate;
    } else {
      templates.push(nextTemplate);
    }

    saveTemplates(templates);
    populateTemplateSelect(nextTemplate.name);
    showToast("Template saved");
  });

  document.querySelector("#newTemplate").addEventListener("click", () => {
    const templates = getTemplates();
    const newTemplate = {
      name: `New Loan Template ${templates.length + 1}`,
      subject: "Business funding options tailored for {{company}}",
      body: "Hi {{name}},\n\nWe prepared a business loan offer that may fit {{company}} based on your growth profile.\n\nReply to this email to review available options.\n\nRegards,\nCapitalFlow Business Loans"
    };
    templates.push(newTemplate);
    saveTemplates(templates);
    populateTemplateSelect(newTemplate.name);
    showToast("New template created", "info");
  });

  document.querySelector("#resetTemplate").addEventListener("click", () => {
    localStorage.removeItem(templateKey);
    populateTemplateSelect();
    showToast("Demo templates reset", "info");
  });
}

function renderPreview() {
  const previewRows = document.querySelector("#previewRows");
  const previewEmpty = document.querySelector("#previewEmpty");
  const previewTableWrap = document.querySelector("#previewTableWrap");
  const validationSummary = document.querySelector("#validationSummary");

  previewRows.innerHTML = BLMP.sampleContacts.slice(0, 6).map((contact) => `
    <tr>
      <td><strong>${contact[0]}</strong></td>
      <td>${contact[1]}</td>
      <td>${contact[2]}</td>
      <td>${contact[4]}</td>
    </tr>
  `).join("");

  previewEmpty.hidden = true;
  previewTableWrap.hidden = false;
  validationSummary.hidden = false;
}

function setupContactUpload() {
  const dropZone = document.querySelector("#dropZone");
  const fileInput = document.querySelector("#fileInput");

  ["dragenter", "dragover"].forEach((eventName) => {
    dropZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropZone.classList.add("dragover");
    });
  });

  ["dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(eventName, (event) => {
      event.preventDefault();
      dropZone.classList.remove("dragover");
    });
  });

  dropZone.addEventListener("drop", (event) => {
    fileInput.files = event.dataTransfer.files;
    renderPreview();
    showToast("Contacts uploaded and validated");
  });

  fileInput.addEventListener("change", () => {
    renderPreview();
    showToast("Contacts uploaded and validated");
  });
}

function setupSampleDownload() {
  document.querySelector("#downloadSample").addEventListener("click", () => {
    downloadCSV(
      "business-loan-sample-contacts.csv",
      ["Name", "Company", "Email", "Phone", "Business Type"],
      BLMP.sampleContacts
    );
    showToast("Sample CSV downloaded", "info");
  });
}

function setupSendSimulation() {
  const form = document.querySelector("#createCampaignForm");
  const progress = document.querySelector("#sendProgress");
  const label = document.querySelector("#sendProgressLabel");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    renderPreview();
    let value = 0;
    progress.style.width = "0%";
    label.textContent = "0%";

    const timer = window.setInterval(() => {
      value += Math.floor(Math.random() * 14) + 9;
      const nextValue = Math.min(value, 100);
      progress.style.width = `${nextValue}%`;
      label.textContent = `${nextValue}%`;

      if (nextValue === 100) {
        window.clearInterval(timer);
        showToast("Campaign sent successfully");
        localStorage.setItem("blmp-last-campaign", document.querySelector("#campaignName").value);
      }
    }, 240);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupTemplates();
  setupContactUpload();
  setupSampleDownload();
  setupSendSimulation();
});
